// src/errors/bad-request-error.js
const ApplicationError = require('./application-error');

/**
 * 400 Bad Request - Invalid input or parameters
 */
class BadRequestError extends ApplicationError {
  /**
   * Create a new bad request error
   * @param {string} message - Error message
   * @param {Object} [metadata={}] - Additional error metadata
   */
  constructor(message = 'Bad request', metadata = {}) {
    super(message, 400, metadata);
  }
}

module.exports = BadRequestError;