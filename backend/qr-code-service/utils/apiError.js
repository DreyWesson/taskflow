// utils/apiError.js

/**
 * Custom API Error class for consistent error handling
 */
class ApiError extends Error {
    /**
     * Create a new API Error
     * @param {number} statusCode - HTTP status code
     * @param {string} message - Error message
     * @param {Array} errors - Optional array of specific errors
     * @param {boolean} isOperational - Whether this is an operational error
     */
    constructor(statusCode, message, errors = [], isOperational = true) {
      super(message);
      this.statusCode = statusCode;
      this.errors = errors;
      this.isOperational = isOperational;
      this.name = this.constructor.name;
      
      Error.captureStackTrace(this, this.constructor);
    }
  }
  
  module.exports = {
    ApiError
  };