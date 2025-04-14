const requestContext = require('../../../src/utils/RequestContext');

describe('RequestContext', () => {
  const mockReq = {};
  const mockRes = {};
  let mockNext;

  beforeEach(() => {
    mockNext = jest.fn();
  });

  describe('middleware', () => {
    it('should create a new store and call next', () => {
      requestContext.middleware(mockReq, mockRes, mockNext);
      expect(mockNext).toHaveBeenCalled();
    });
  });

  describe('context operations', () => {
    beforeEach(() => {
      // Reset any mocks from previous tests
      jest.clearAllMocks();
    });

    it('should store and retrieve values in the context', async () => {
      await new Promise(resolve => {
        requestContext.middleware(mockReq, mockRes, () => {
          requestContext.set('testKey', 'testValue');
          expect(requestContext.get('testKey')).toBe('testValue');
          expect(requestContext.has('testKey')).toBe(true);
          expect(requestContext.has('nonExistentKey')).toBe(false);
          resolve();
        });
      });
    });

    it('should throw error when accessing context outside request lifecycle', () => {
      expect(() => requestContext.set('key', 'value')).toThrow('RequestContext.set called outside of a request context');
      expect(() => requestContext.get('key')).toThrow('RequestContext.get called outside of a request context');
      expect(() => requestContext.has('key')).toThrow('RequestContext.has called outside of a request context');
    });
  });

  describe('tenant context', () => {
    it('should store and retrieve organization data', async () => {
      const organization = { id: 'org-123', name: 'Test Org' };
      
      await new Promise(resolve => {
        requestContext.middleware(mockReq, mockRes, () => {
          requestContext.setOrganization(organization);
          
          expect(requestContext.getOrganization()).toEqual(organization);
          expect(requestContext.getOrganizationId()).toBe('org-123');
          resolve();
        });
      });
    });

    it('should store and retrieve event data', async () => {
      const event = { id: 'evt-123', title: 'Test Event' };
      
      await new Promise(resolve => {
        requestContext.middleware(mockReq, mockRes, () => {
          requestContext.setEvent(event);
          
          expect(requestContext.getEvent()).toEqual(event);
          expect(requestContext.getEventId()).toBe('evt-123');
          resolve();
        });
      });
    });

    it('should store and retrieve user data', async () => {
      const user = { id: 'usr-123', name: 'Test User' };
      
      await new Promise(resolve => {
        requestContext.middleware(mockReq, mockRes, () => {
          requestContext.setUser(user);
          
          expect(requestContext.getUser()).toEqual(user);
          expect(requestContext.getUserId()).toBe('usr-123');
          resolve();
        });
      });
    });
  });
});