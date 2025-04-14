// const mockAuth = require('../../../src/middleware/mockAuthMiddleware');
// const { UnauthorizedError } = require('../../../src/errors');

// describe('mockAuthMiddleware', () => {
//   let req, res, next;
  
//   beforeEach(() => {
//     req = {
//       headers: {},
//       query: {},
//       path: '/api/v1/organizations'
//     };
//     res = {
//       status: jest.fn().mockReturnThis(),
//       json: jest.fn()
//     };
//     next = jest.fn();
//   });

//   it('should set user object for valid token in Authorization header', () => {
//     req.headers.authorization = 'Bearer mock-token';
//     req.params = { organizationId: 'test-org-id' };
    
//     mockAuth(req, res, next);
    
//     expect(req.user).toBeDefined();
//     expect(req.user.id).toBe('mock-user-id');
//     expect(req.user.email).toBe('mock-user@example.com');
//     expect(req.user.role).toBe('admin');
//     expect(req.user.organizationId).toBe('test-org-id');
//     expect(next).toHaveBeenCalledWith();
//   });

//   it('should set user object for valid token in query parameter', () => {
//     req.query.bearer_token = 'mock-token';
    
//     mockAuth(req, res, next);
    
//     expect(req.user).toBeDefined();
//     expect(req.user.email).toBe('mock-user@example.com');
//     expect(next).toHaveBeenCalledWith();
//   });

//   it('should use default organization ID if not in params', () => {
//     req.headers.authorization = 'Bearer mock-token';
//     // No organizationId in params
    
//     mockAuth(req, res, next);
    
//     expect(req.user.organizationId).toBe('mock-org-id');
//     expect(next).toHaveBeenCalledWith();
//   });

//   it('should throw UnauthorizedError for invalid token', () => {
//     req.headers.authorization = 'Bearer invalid-token';
    
//     mockAuth(req, res, next);
    
//     expect(req.user).toBeUndefined();
//     expect(next).toHaveBeenCalledWith(expect.any(UnauthorizedError));
//   });

//   it('should skip authentication for public routes', () => {
//     req.path = '/api/v1/public/events/test-event';
    
//     mockAuth(req, res, next);
    
//     expect(req.user).toBeUndefined();
//     expect(next).toHaveBeenCalledWith();
//   });

//   it('should skip authentication for health check routes', () => {
//     req.path = '/health';
    
//     mockAuth(req, res, next);
    
//     expect(req.user).toBeUndefined();
//     expect(next).toHaveBeenCalledWith();
//   });

//   it('should skip authentication for API docs routes', () => {
//     req.path = '/api-docs/swagger-ui.css';
    
//     mockAuth(req, res, next);
    
//     expect(req.user).toBeUndefined();
//     expect(next).toHaveBeenCalledWith();
//   });
// });
const mockAuth = require('../../../src/middleware/mockAuthMiddleware');
const { UnauthorizedError } = require('../../../src/errors');

describe('mockAuthMiddleware', () => {
  let req, res, next;

  beforeEach(() => {
    req = {
      headers: {},
      query: {},
      params: {}, // Explicitly initialize params
      path: '/api/v1/organizations'
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    next = jest.fn();
  });

  it('should set user object for valid token in Authorization header', () => {
    req.headers.authorization = 'Bearer mock-token';
    req.params = { organizationId: 'test-org-id' };
    mockAuth(req, res, next);
    expect(req.user).toBeDefined();
    expect(req.user.id).toBe('mock-user-id');
    expect(req.user.email).toBe('mock-user@example.com');
    expect(req.user.role).toBe('admin');
    expect(req.user.organizationId).toBe('test-org-id');
    expect(next).toHaveBeenCalledWith();
  });

  it('should set user object for valid token in query parameter', () => {
    req.query.bearer_token = 'mock-token';
    mockAuth(req, res, next);
    expect(req.user).toBeDefined();
    expect(req.user.email).toBe('mock-user@example.com');
    expect(req.user.organizationId).toBe('mock-org-id');
    expect(next).toHaveBeenCalledWith();
  });

  it('should use default organization ID if not in params', () => {
    req.headers.authorization = 'Bearer mock-token';
    // No organizationId in params
    mockAuth(req, res, next);
    expect(req.user.organizationId).toBe('mock-org-id');
    expect(next).toHaveBeenCalledWith();
  });

  it('should throw UnauthorizedError for invalid token', () => {
    req.headers.authorization = 'Bearer invalid-token';
    mockAuth(req, res, next);
    expect(req.user).toBeUndefined();
    expect(next).toHaveBeenCalledWith(expect.any(UnauthorizedError));
  });

  it('should skip authentication for public routes', () => {
    req.path = '/api/v1/public/events/test-event';
    mockAuth(req, res, next);
    expect(req.user).toBeUndefined();
    expect(next).toHaveBeenCalledWith();
  });

  it('should skip authentication for health check routes', () => {
    req.path = '/health';
    mockAuth(req, res, next);
    expect(req.user).toBeUndefined();
    expect(next).toHaveBeenCalledWith();
  });

  it('should skip authentication for API docs routes', () => {
    req.path = '/api-docs/swagger-ui.css';
    mockAuth(req, res, next);
    expect(req.user).toBeUndefined();
    expect(next).toHaveBeenCalledWith();
  });
});