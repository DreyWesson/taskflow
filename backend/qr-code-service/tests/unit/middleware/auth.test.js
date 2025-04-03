// tests/unit/middleware/auth.test.js
const { authMiddleware, checkRole } = require('../../../middleware/authMiddleware');
const jwt = require('jsonwebtoken');
const axios = require('axios');
const { ApiError } = require('../../../utils/apiError');

// Mock dependencies
jest.mock('jsonwebtoken');
jest.mock('axios');

describe('Auth Middleware', () => {
  let req;
  let res;
  let next;

  beforeEach(() => {
    req = {
      headers: {},
      logger: {
        error: jest.fn()
      }
    };
    res = {};
    next = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('authMiddleware', () => {
    it('should set user object if valid token provided', async () => {
      // Arrange
      req.headers.authorization = 'Bearer valid-token';
      const mockDecodedToken = {
        id: 'user-123',
        email: 'user@example.com',
        roles: ['user', 'event-staff']
      };
      jwt.verify.mockReturnValue(mockDecodedToken);

      // Act
      await authMiddleware(req, res, next);

      // Assert
      expect(jwt.verify).toHaveBeenCalledWith('valid-token', expect.any(String));
      expect(req.user).toEqual(mockDecodedToken);
      expect(next).toHaveBeenCalledTimes(1);
      expect(next).toHaveBeenCalledWith();
    });

    it('should call next with error if no token provided', async () => {
      // Arrange
      req.headers.authorization = undefined;

      // Act
      await authMiddleware(req, res, next);

      // Assert
      expect(jwt.verify).not.toHaveBeenCalled();
      expect(next).toHaveBeenCalledTimes(1);
      expect(next).toHaveBeenCalledWith(expect.any(ApiError));
      expect(next.mock.calls[0][0].statusCode).toBe(401);
      expect(next.mock.calls[0][0].message).toContain('No token provided');
    });

    it('should call next with error if malformed authorization header', async () => {
      // Arrange
      req.headers.authorization = 'NotBearer token';

      // Act
      await authMiddleware(req, res, next);

      // Assert
      expect(jwt.verify).not.toHaveBeenCalled();
      expect(next).toHaveBeenCalledTimes(1);
      expect(next).toHaveBeenCalledWith(expect.any(ApiError));
      expect(next.mock.calls[0][0].statusCode).toBe(401);
    });

    it('should call next with error if token expired', async () => {
      // Arrange
      req.headers.authorization = 'Bearer expired-token';
      jwt.verify.mockImplementation(() => {
        const error = new Error('Token expired');
        error.name = 'TokenExpiredError';
        throw error;
      });

      // Act
      await authMiddleware(req, res, next);

      // Assert
      expect(jwt.verify).toHaveBeenCalled();
      expect(next).toHaveBeenCalledTimes(1);
      expect(next).toHaveBeenCalledWith(expect.any(ApiError));
      expect(next.mock.calls[0][0].statusCode).toBe(401);
      expect(next.mock.calls[0][0].message).toBe('Token expired');
    });

    it('should call next with error if token is invalid', async () => {
      // Arrange
      req.headers.authorization = 'Bearer invalid-token';
      jwt.verify.mockImplementation(() => {
        throw new Error('Invalid signature');
      });

      // Act
      await authMiddleware(req, res, next);

      // Assert
      expect(jwt.verify).toHaveBeenCalled();
      expect(next).toHaveBeenCalledTimes(1);
      expect(next).toHaveBeenCalledWith(expect.any(ApiError));
      expect(next.mock.calls[0][0].statusCode).toBe(401);
      expect(next.mock.calls[0][0].message).toBe('Invalid token');
    });
  });

  describe('checkRole', () => {
    beforeEach(() => {
      // Set up authenticated user
      req.user = {
        id: 'user-123',
        roles: ['user']
      };
    });

    it('should call next if user has required role', async () => {
      // Arrange
      const middleware = checkRole('user');

      // Act
      await middleware(req, res, next);

      // Assert
      expect(next).toHaveBeenCalledTimes(1);
      expect(next).toHaveBeenCalledWith();
    });

    it('should call next if user has one of the required roles', async () => {
      // Arrange
      req.user.roles = ['user', 'guest'];
      const middleware = checkRole(['admin', 'user', 'staff']);

      // Act
      await middleware(req, res, next);

      // Assert
      expect(next).toHaveBeenCalledTimes(1);
      expect(next).toHaveBeenCalledWith();
    });

    it('should call next with error if user does not have required role', async () => {
      // Arrange
      const middleware = checkRole('admin');

      // Act
      await middleware(req, res, next);

      // Assert
      expect(next).toHaveBeenCalledTimes(1);
      expect(next).toHaveBeenCalledWith(expect.any(ApiError));
      expect(next.mock.calls[0][0].statusCode).toBe(403);
      expect(next.mock.calls[0][0].message).toContain('Insufficient permissions');
    });

    it('should call next with error if no roles provided but authentication required', async () => {
      // Arrange
      req.user = undefined; // User not authenticated
      const middleware = checkRole([]);

      // Act
      await middleware(req, res, next);

      // Assert
      expect(next).toHaveBeenCalledTimes(1);
      expect(next).toHaveBeenCalledWith(expect.any(ApiError));
      expect(next.mock.calls[0][0].statusCode).toBe(401);
      expect(next.mock.calls[0][0].message).toContain('Authentication required');
    });

    it('should check with User Service for event-specific roles', async () => {
      // Arrange
      req.user.roles = ['user']; // Not event-owner
      req.params = { eventId: 'event-123' };
      req.headers = { authorization: 'Bearer test-token' };
      
      const middleware = checkRole('event-owner');
      
      // Mock User Service response
      axios.get.mockResolvedValue({
        data: {
          roles: ['event-owner']
        }
      });

      // Act
      await middleware(req, res, next);

      // Assert
      expect(axios.get).toHaveBeenCalled();
      expect(next).toHaveBeenCalledTimes(1);
      expect(next).toHaveBeenCalledWith();
    });

    it('should handle User Service errors gracefully', async () => {
      // Arrange
      req.user.roles = ['user']; // Not event-owner
      req.params = { eventId: 'event-123' };
      req.headers = { authorization: 'Bearer test-token' };
      
      const middleware = checkRole('event-owner');
      
      // Mock User Service error
      axios.get.mockRejectedValue(new Error('Service unavailable'));

      // Act
      await middleware(req, res, next);

      // Assert
      expect(axios.get).toHaveBeenCalled();
      expect(req.logger.error).toHaveBeenCalled();
      expect(next).toHaveBeenCalledTimes(1);
      expect(next).toHaveBeenCalledWith(expect.any(ApiError));
      expect(next.mock.calls[0][0].statusCode).toBe(403);
    });
  });
});