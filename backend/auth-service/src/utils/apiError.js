// src/utils/apiError.js

/**
 * Custom API Error class for consistent error handling
 * @extends Error
 */
class ApiError extends Error {
    /**
     * Create a new API error
     * @param {number} statusCode - HTTP status code
     * @param {string} message - Error message
     * @param {Object} [data=null] - Additional error data
     * @param {boolean} [isOperational=true] - Is this an operational error
     */
    constructor(statusCode, message, data = null, isOperational = true) {
      super(message);
      this.statusCode = statusCode;
      this.isOperational = isOperational;
      this.data = data;
      
      // Capture stack trace
      Error.captureStackTrace(this, this.constructor);
    }
  }
  
  /**
   * Error handler middleware for Express
   * @param {Error} err - Error object
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  const errorHandler = (err, req, res, next) => {
    // Log error
    console.error('Error:', err);
    
    // Default error values
    let statusCode = 500;
    let message = 'Internal Server Error';
    let data = null;
    let errorCode = 'INTERNAL_SERVER_ERROR';
    
    // If it's an API error, use its properties
    if (err instanceof ApiError) {
      statusCode = err.statusCode;
      message = err.message;
      data = err.data;
      
      // Generate error code from status and message
      const prefix = statusCode >= 500 ? 'SERVER' : 'CLIENT';
      errorCode = `${prefix}_${message.toUpperCase().replace(/[^A-Z0-9]/g, '_')}`;
    } else if (err.name === 'ValidationError') {
      // Handle validation errors (e.g., from Joi or Mongoose)
      statusCode = 400;
      message = 'Validation Error';
      data = err.details || err.errors;
      errorCode = 'VALIDATION_ERROR';
    } else if (err.name === 'JsonWebTokenError') {
      // Handle JWT errors
      statusCode = 401;
      message = 'Invalid token';
      errorCode = 'INVALID_TOKEN';
    } else if (err.name === 'TokenExpiredError') {
      // Handle JWT expiration
      statusCode = 401;
      message = 'Token expired';
      errorCode = 'TOKEN_EXPIRED';
    }
    
    // Send error response
    res.status(statusCode).json({
      success: false,
      error: {
        statusCode,
        message,
        errorCode,
        data
      }
    });
  };
  
  module.exports = {
    ApiError,
    errorHandler
  };