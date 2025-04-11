// src/errors/internal-server-error.js
const ApplicationError = require('./application-error');

/**
 * 500 Internal Server Error - Unexpected server error
 */
class InternalServerError extends ApplicationError {
  /**
   * Create a new internal server error
   * @param {string} message - Error message
   * @param {Object} [metadata={}] - Additional error metadata
   */
  constructor(message = 'Internal server error', metadata = {}) {
    super(message, 500, metadata);
  }
}

module.exports = InternalServerError;