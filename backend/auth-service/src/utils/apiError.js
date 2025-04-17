/**
 * API Error handling utilities
 * Provides standardized error handling across the application
 */

const config = require('../config');

/**
 * Error codes mapping
 * Maps error types to standard error codes
 */
const ERROR_CODES = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  AUTHENTICATION_ERROR: 'AUTHENTICATION_ERROR',
  AUTHORIZATION_ERROR: 'AUTHORIZATION_ERROR',
  RESOURCE_NOT_FOUND: 'RESOURCE_NOT_FOUND',
  RESOURCE_CONFLICT: 'RESOURCE_CONFLICT',
  INVALID_INPUT: 'INVALID_INPUT',
  DATABASE_ERROR: 'DATABASE_ERROR',
  RATE_LIMIT_EXCEEDED: 'RATE_LIMIT_EXCEEDED',
  INTERNAL_SERVER_ERROR: 'INTERNAL_SERVER_ERROR',
  SERVICE_UNAVAILABLE: 'SERVICE_UNAVAILABLE',
  BAD_REQUEST: 'BAD_REQUEST',
  FORBIDDEN: 'FORBIDDEN'
};

/**
 * HTTP status code to error code mapping
 */
const HTTP_STATUS_CODES = {
  400: ERROR_CODES.BAD_REQUEST,
  401: ERROR_CODES.AUTHENTICATION_ERROR,
  403: ERROR_CODES.AUTHORIZATION_ERROR,
  404: ERROR_CODES.RESOURCE_NOT_FOUND,
  409: ERROR_CODES.RESOURCE_CONFLICT,
  422: ERROR_CODES.VALIDATION_ERROR,
  429: ERROR_CODES.RATE_LIMIT_EXCEEDED,
  500: ERROR_CODES.INTERNAL_SERVER_ERROR,
  503: ERROR_CODES.SERVICE_UNAVAILABLE
};

/**
 * Custom API Error class
 * @extends Error
 */
class ApiError extends Error {
  /**
   * Create a new API error
   * @param {string} message - Error message
   * @param {number} statusCode - HTTP status code
   * @param {string} [code] - Error code for the client
   * @param {Array|Object} [details] - Additional error details
   * @param {Error} [originalError] - Original error if this is a wrapped error
   */
  constructor(message, statusCode = 500, code = null, details = null, originalError = null) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.code = code || HTTP_STATUS_CODES[statusCode] || ERROR_CODES.INTERNAL_SERVER_ERROR;
    this.details = details;
    this.originalError = originalError;

    // Capture stack trace
    Error.captureStackTrace(this, this.constructor);

    // If we're wrapping another error, append its stack
    if (originalError && originalError.stack) {
      this.stack += `\nCaused by: ${originalError.stack}`;
    }
  }

  /**
   * Create an error response object for API consumption
   * @returns {Object} Error response object
   */
  toResponse() {
    const response = {
      error: {
        code: this.code,
        message: this.message
      }
    };

    // Add details if available
    if (this.details) {
      response.error.details = this.details;
    }

    // Only add stack trace in development
    if (config.server.isDevelopment && this.stack) {
      response.error.stack = this.stack.split('\n');
    }

    return response;
  }

  /**
   * Create a 400 Bad Request error
   * @param {string} message - Error message
   * @param {Array|Object} [details] - Additional error details
   * @returns {ApiError} Api error instance
   */
  static badRequest(message = 'Bad request', details = null) {
    return new ApiError(message, 400, ERROR_CODES.BAD_REQUEST, details);
  }

  /**
   * Create a 401 Authentication error
   * @param {string} message - Error message
   * @param {Array|Object} [details] - Additional error details
   * @returns {ApiError} Api error instance
   */
  static unauthorized(message = 'Authentication required', details = null) {
    return new ApiError(message, 401, ERROR_CODES.AUTHENTICATION_ERROR, details);
  }

  /**
   * Create a 403 Authorization error
   * @param {string} message - Error message
   * @param {Array|Object} [details] - Additional error details
   * @returns {ApiError} Api error instance
   */
  static forbidden(message = 'Access forbidden', details = null) {
    return new ApiError(message, 403, ERROR_CODES.AUTHORIZATION_ERROR, details);
  }

  /**
   * Create a 404 Not Found error
   * @param {string} message - Error message
   * @param {Array|Object} [details] - Additional error details
   * @returns {ApiError} Api error instance
   */
  static notFound(message = 'Resource not found', details = null) {
    return new ApiError(message, 404, ERROR_CODES.RESOURCE_NOT_FOUND, details);
  }

  /**
   * Create a 409 Conflict error
   * @param {string} message - Error message
   * @param {Array|Object} [details] - Additional error details
   * @returns {ApiError} Api error instance
   */
  static conflict(message = 'Resource already exists', details = null) {
    return new ApiError(message, 409, ERROR_CODES.RESOURCE_CONFLICT, details);
  }

  /**
   * Create a 422 Validation error
   * @param {string} message - Error message
   * @param {Array|Object} [details] - Validation errors
   * @returns {ApiError} Api error instance
   */
  static validation(message = 'Validation failed', details = null) {
    return new ApiError(message, 422, ERROR_CODES.VALIDATION_ERROR, details);
  }

  /**
   * Create a 429 Rate Limit error
   * @param {string} message - Error message
   * @param {Array|Object} [details] - Additional error details
   * @returns {ApiError} Api error instance
   */
  static rateLimit(message = 'Rate limit exceeded', details = null) {
    return new ApiError(message, 429, ERROR_CODES.RATE_LIMIT_EXCEEDED, details);
  }

  /**
   * Create a 500 Internal Server error
   * @param {string} message - Error message
   * @param {Error} [originalError] - Original error to wrap
   * @returns {ApiError} Api error instance
   */
  static internal(message = 'Internal server error', originalError = null) {
    return new ApiError(
      message,
      500,
      ERROR_CODES.INTERNAL_SERVER_ERROR,
      null,
      originalError
    );
  }

  /**
   * Create a 503 Service Unavailable error
   * @param {string} message - Error message
   * @param {Array|Object} [details] - Additional error details
   * @returns {ApiError} Api error instance
   */
  static serviceUnavailable(message = 'Service temporarily unavailable', details = null) {
    return new ApiError(message, 503, ERROR_CODES.SERVICE_UNAVAILABLE, details);
  }

  /**
   * Create a Database error
   * @param {string} message - Error message
   * @param {Error} [originalError] - Original database error
   * @returns {ApiError} Api error instance
   */
  static database(message = 'Database operation failed', originalError = null) {
    return new ApiError(
      message,
      500,
      ERROR_CODES.DATABASE_ERROR,
      null,
      originalError
    );
  }

  /**
   * Convert various error types to ApiError
   * @param {Error} error - Error to convert
   * @returns {ApiError} Converted API error
   */
  static from(error) {
    if (error instanceof ApiError) {
      return error;
    }

    // Handle different error types
    if (error.name === 'ValidationError') {
      // Handle validation library errors
      return ApiError.validation(error.message, error.errors);
    }

    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return ApiError.unauthorized(error.message, { tokenError: error.name });
    }

    if (error.code === '23505') {
      // PostgreSQL unique violation
      return ApiError.conflict('Resource already exists', {
        constraint: error.constraint
      });
    }

    if (error.code === '23503') {
      // PostgreSQL foreign key violation
      return ApiError.badRequest('Related resource not found', {
        constraint: error.constraint
      });
    }

    // Generic error handling
    return ApiError.internal('An unexpected error occurred', error);
  }
}

/**
 * Global error handler middleware for Express
 * @param {boolean} logErrors - Whether to log errors
 * @returns {Function} Express middleware function
 */
const errorHandler = (logErrors = true) => {
  // Return middleware function
  return (err, req, res, next) => {
    // Convert error to ApiError if it's not already
    const apiError = ApiError.from(err);

    // Log error if enabled
    if (logErrors) {
      const logger = req.logger || console;
      logger.error('API Error:', {
        url: req.originalUrl,
        method: req.method,
        statusCode: apiError.statusCode,
        errorCode: apiError.code,
        message: apiError.message,
        stack: config.server.isDevelopment ? apiError.stack : undefined,
        userId: req.user?.id
      });
    }

    // Send error response
    res.status(apiError.statusCode).json(apiError.toResponse());
  };
};

/**
 * Async handler to avoid try/catch blocks in route handlers
 * @param {Function} fn - Async route handler function
 * @returns {Function} Express middleware function
 */
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

module.exports = {
  ApiError,
  errorHandler,
  asyncHandler,
  ERROR_CODES
};