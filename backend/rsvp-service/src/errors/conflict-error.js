// src/errors/conflict-error.js
const ApplicationError = require('./application-error');

/**
 * 409 Conflict - Resource conflict (e.g., duplicate entry)
 */
class ConflictError extends ApplicationError {
  /**
   * Create a new conflict error
   * @param {string} message - Error message
   * @param {Object} [metadata={}] - Additional error metadata
   */
  constructor(message = 'Resource conflict', metadata = {}) {
    super(message, 409, metadata);
  }
}

module.exports = ConflictError;