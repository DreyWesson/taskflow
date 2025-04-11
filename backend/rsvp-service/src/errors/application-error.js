// /**
//  * Base application error class
//  * Extends the native Error class to include a status code and additional metadata
//  */
// class ApplicationError extends Error {
//     /**
//      * Create a new application error
//      * @param {string} message - Error message
//      * @param {number} statusCode - HTTP status code
//      * @param {Object} [metadata={}] - Additional error metadata
//      */
//     constructor(message, statusCode = 500, metadata = {}) {
//       super(message);
//       this.name = this.constructor.name;
//       this.statusCode = statusCode;
//       this.metadata = metadata;
      
//       // Ensures proper stack trace for debugging
//       Error.captureStackTrace(this, this.constructor);
//     }
    
//     /**
//      * Get the error response object
//      * @returns {Object} Error response object
//      */
//     toJSON() {
//       return {
//         error: {
//           name: this.name,
//           message: this.message,
//           statusCode: this.statusCode,
//           ...(Object.keys(this.metadata).length > 0 && { metadata: this.metadata }),
//         },
//       };
//     }
//   }
  
//   module.exports = ApplicationError;
// src/errors/application-error.js
/**
 * Base application error class
 * Extends the native Error class to include a status code and additional metadata
 */
class ApplicationError extends Error {
  /**
   * Create a new application error
   * @param {string} message - Error message
   * @param {number} statusCode - HTTP status code
   * @param {Object} [metadata={}] - Additional error metadata
   */
  constructor(message, statusCode = 500, metadata = {}) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.metadata = metadata;
    // Ensures proper stack trace for debugging
    Error.captureStackTrace(this, this.constructor);
  }

  /**
   * Get the error response object
   * @returns {Object} Error response object
   */
  toJSON() {
    return {
      error: {
        name: this.name,
        message: this.message,
        statusCode: this.statusCode,
        ...(Object.keys(this.metadata).length > 0 && { metadata: this.metadata }),
      },
    };
  }
}

module.exports = ApplicationError;