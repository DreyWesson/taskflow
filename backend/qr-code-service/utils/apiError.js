/**
 * Custom API Error class
 */
class ApiError extends Error {
  /**
   * Create a formatted API error
   * @param {number} statusCode - HTTP status code
   * @param {string} message - Error message
   * @param {Array|Object} errors - Validation errors (optional)
   * @param {string} stack - Error stack trace (optional)
   */
  constructor(statusCode, message, errors = null, stack = '') {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
    
    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

module.exports = {
  ApiError
};