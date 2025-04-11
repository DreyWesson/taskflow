// src/errors/rate-limit-error.js
const ApplicationError = require('./application-error');

/**
 * 429 Too Many Requests - Rate limit exceeded
 */
class RateLimitError extends ApplicationError {
  /**
   * Create a new rate limit error
   * @param {string} message - Error message
   * @param {Object} [metadata={}] - Additional error metadata
   */
  constructor(message = 'Rate limit exceeded', metadata = {}) {
    super(message, 429, metadata);
  }
}

module.exports = RateLimitError;