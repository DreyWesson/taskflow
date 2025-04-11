// src/errors/not-found-error.js
const ApplicationError = require('./application-error');

/**
 * 404 Not Found - Resource not found
 */
class NotFoundError extends ApplicationError {
  /**
   * Create a new not found error
   * @param {string} message - Error message
   * @param {Object} [metadata={}] - Additional error metadata
   */
  constructor(message = 'Resource not found', metadata = {}) {
    super(message, 404, metadata);
  }
}

module.exports = NotFoundError;