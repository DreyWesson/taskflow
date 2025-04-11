// src/errors/forbidden-error.js
const ApplicationError = require('./application-error');

/**
 * 403 Forbidden - Authorization failed
 */
class ForbiddenError extends ApplicationError {
  /**
   * Create a new forbidden error
   * @param {string} message - Error message
   * @param {Object} [metadata={}] - Additional error metadata
   */
  constructor(message = 'Access denied', metadata = {}) {
    super(message, 403, metadata);
  }
}

module.exports = ForbiddenError;