// /**
//  * Database error class
//  * Extends ApplicationError for database-specific errors
//  */
// const ApplicationError = require('./application-error');

// class DatabaseError extends ApplicationError {
//   /**
//    * Create a new database error
//    * @param {string} message - Error message
//    * @param {Object} [originalError=null] - Original database error
//    * @param {Object} [metadata={}] - Additional error metadata
//    */
//   constructor(message, originalError = null, metadata = {}) {
//     super(message, 500, metadata);
//     this.name = this.constructor.name;
//     this.originalError = originalError;
    
//     // Add additional context from the original error
//     if (originalError) {
//       this.metadata.originalError = {
//         message: originalError.message,
//         code: originalError.code || originalError.parent?.code,
//         sql: originalError.sql,
//       };
//     }
//   }
// }

// module.exports = DatabaseError;
// src/errors/database-error.js
/**
 * Database error class
 * Extends ApplicationError for database-specific errors
 */
const ApplicationError = require('./application-error');

class DatabaseError extends ApplicationError {
  /**
   * Create a new database error
   * @param {string} message - Error message
   * @param {Object} [originalError=null] - Original database error
   * @param {Object} [metadata={}] - Additional error metadata
   */
  constructor(message, originalError = null, metadata = {}) {
    super(message, 500, metadata);
    this.name = this.constructor.name;
    this.originalError = originalError;
    // Add additional context from the original error
    if (originalError) {
      this.metadata.originalError = {
        message: originalError.message,
        code: originalError.code || originalError.parent?.code,
        sql: originalError.sql,
      };
    }
  }
}

module.exports = DatabaseError;