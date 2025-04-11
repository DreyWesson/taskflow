// /**
//  * Validation error class
//  * Extends ApplicationError for validation-specific errors
//  */
// const ApplicationError = require('./application-error');

// class ValidationError extends ApplicationError {
//   /**
//    * Create a new validation error
//    * @param {string} message - Error message
//    * @param {Object} [validationErrors=null] - Validation errors
//    * @param {Object} [metadata={}] - Additional error metadata
//    */
//   constructor(message, validationErrors = null, metadata = {}) {
//     super(message, 400, metadata);
//     this.name = this.constructor.name;
    
//     // Add validation errors to metadata
//     if (validationErrors) {
//       this.metadata.validationErrors = validationErrors;
//     }
//   }
// }

// module.exports = ValidationError;

// src/errors/validation-error.js
/**
 * Validation error class
 * Extends ApplicationError for validation-specific errors
 */
const ApplicationError = require('./application-error');

class ValidationError extends ApplicationError {
  /**
   * Create a new validation error
   * @param {string} message - Error message
   * @param {Array|Object} [errors=[]] - Validation errors
   * @param {Object} [metadata={}] - Additional error metadata
   */
  constructor(message = 'Validation failed', errors = [], metadata = {}) {
    super(message, 422, metadata);
    this.name = this.constructor.name;
    this.errors = errors;

    // Add validation errors to metadata for backward compatibility
    if (errors && !metadata.validationErrors) {
      this.metadata.validationErrors = errors;
    }
  }
}

module.exports = ValidationError;