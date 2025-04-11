// src/errors/service-unavailable-error.js
const ApplicationError = require('./application-error');

/**
 * 503 Service Unavailable - Service temporarily unavailable
 */
class ServiceUnavailableError extends ApplicationError {
  /**
   * Create a new service unavailable error
   * @param {string} message - Error message
   * @param {Object} [metadata={}] - Additional error metadata
   */
  constructor(message = 'Service temporarily unavailable', metadata = {}) {
    super(message, 503, metadata);
  }
}

module.exports = ServiceUnavailableError;