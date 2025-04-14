const errorHandler = require('../../../src/middleware/errorHandler');
const { ApplicationError, ValidationError, NotFoundError } = require('../../../src/errors');
const { Sequelize } = require('sequelize');
const logger = require('../../../src/utils/logger');

jest.mock('../../../src/utils/logger', () => ({
  error: jest.fn()
}));

describe('errorHandler middleware', () => {
  let req, res, next;
  
  beforeEach(() => {
    req = {
      path: '/test',
      method: 'GET',
      requestId: 'test-request-id'
    };
    
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    
    next = jest.fn();
    
    jest.clearAllMocks();
  });

  it('should log error details', () => {
    const error = new Error('Test error');
    error.stack = 'Error: Test error\n    at <anonymous>:1:1';
    
    errorHandler(error, req, res, next);
    
    expect(logger.error).toHaveBeenCalledWith({
      message: error.message,
      stack: error.stack,
      path: req.path,
      method: req.method,
      requestId: req.requestId
    });
  });

  it('should handle Sequelize ValidationError', () => {
    const error = new Sequelize.ValidationError('Validation error', [
      {
        path: 'email',
        message: 'Email is required'
      }
    ]);
    
    errorHandler(error, req, res, next);
    
    expect(res.status).toHaveBeenCalledWith(422);
    expect(res.json).toHaveBeenCalledWith({
      status: 'error',
      message: 'Validation failed',
      errors: [
        {
          field: 'email',
          message: 'Email is required'
        }
      ]
    });
  });

  it('should handle Sequelize UniqueConstraintError', () => {
    const error = new Sequelize.UniqueConstraintError({
      errors: [
        {
          path: 'email',
          message: 'Email already in use'
        }
      ]
    });
    
    errorHandler(error, req, res, next);
    
    expect(res.status).toHaveBeenCalledWith(409);
    expect(res.json).toHaveBeenCalledWith({
      status: 'error',
      message: 'Resource already exists',
      errors: [
        {
          field: 'email',
          message: 'Email already in use'
        }
      ]
    });
  });

  it('should handle ApplicationError with correct status code', () => {
    const error = new ApplicationError('Test application error', 418);
    
    errorHandler(error, req, res, next);
    
    expect(res.status).toHaveBeenCalledWith(418);
    expect(res.json).toHaveBeenCalledWith({
      status: 'error',
      message: 'Test application error'
    });
  });

  it('should handle ValidationError with validation details', () => {
    const errors = [
      { field: 'name', message: 'Name is required' },
      { field: 'email', message: 'Invalid email format' }
    ];
    
    const error = new ValidationError('Validation failed', errors);
    
    errorHandler(error, req, res, next);
    
    expect(res.status).toHaveBeenCalledWith(422);
    expect(res.json).toHaveBeenCalledWith({
      status: 'error',
      message: 'Validation failed',
      errors
    });
  });

  it('should handle NotFoundError', () => {
    const error = new NotFoundError('Resource not found');
    
    errorHandler(error, req, res, next);
    
    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({
      status: 'error',
      message: 'Resource not found'
    });
  });

  it('should handle generic errors in development mode', () => {
    process.env.NODE_ENV = 'development';
    
    const error = new Error('Generic error');
    error.stack = 'Error stack trace';
    
    errorHandler(error, req, res, next);
    
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({
      status: 'error',
      message: 'Generic error',
      stack: 'Error stack trace'
    });
  });

  it('should hide error details in production mode', () => {
    process.env.NODE_ENV = 'production';
    
    const error = new Error('Sensitive error details');
    error.stack = 'Error stack trace';
    
    errorHandler(error, req, res, next);
    
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({
      status: 'error',
      message: 'Internal server error'
    });
    expect(res.json.mock.calls[0][0]).not.toHaveProperty('stack');
  });
});