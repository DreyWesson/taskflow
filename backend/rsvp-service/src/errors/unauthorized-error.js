// src/errors/unauthorized-error.js
const ApplicationError = require('./application-error');

/**
 * 401 Unauthorized - Authentication needed
 */
class UnauthorizedError extends ApplicationError {
  /**
   * Create a new unauthorized error
   * @param {string} message - Error message
   * @param {Object} [metadata={}] - Additional error metadata
   */
  constructor(message = 'Authentication required', metadata = {}) {
    super(message, 401, metadata);
  }
}

module.exports = UnauthorizedError;