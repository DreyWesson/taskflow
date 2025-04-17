/**
 * API components including security schemes, schemas, and responses
 */

// Import sub-components
const schemas = require('./schemas');
const responses = require('./responses');

module.exports = {
  securitySchemes: {
    bearerAuth: {
      type: 'http',
      scheme: 'bearer',
      bearerFormat: 'JWT',
      description: 'Enter JWT Bearer token'
    }
  },
  schemas: schemas,
  responses: responses
};