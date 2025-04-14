const requestIdMiddleware = require('../../../src/middleware/requestIdMiddleware');
const { v4: uuidv4 } = require('uuid');

jest.mock('uuid', () => ({
  v4: jest.fn().mockReturnValue('generated-uuid')
}));

describe('requestIdMiddleware', () => {
  let req, res, next;
  
  beforeEach(() => {
    req = {
      headers: {}
    };
    res = {
      setHeader: jest.fn()
    };
    next = jest.fn();
  });

  it('should generate and assign a request ID if not provided', () => {
    requestIdMiddleware(req, res, next);
    
    expect(uuidv4).toHaveBeenCalled();
    expect(req.requestId).toBe('generated-uuid');
    expect(res.setHeader).toHaveBeenCalledWith('X-Request-Id', 'generated-uuid');
    expect(next).toHaveBeenCalled();
  });

  it('should use existing request ID from headers if available', () => {
    const existingId = 'existing-request-id';
    req.headers['x-request-id'] = existingId;
    
    requestIdMiddleware(req, res, next);
    
    expect(uuidv4).not.toHaveBeenCalled();
    expect(req.requestId).toBe(existingId);
    expect(res.setHeader).toHaveBeenCalledWith('X-Request-Id', existingId);
    expect(next).toHaveBeenCalled();
  });
});