/**
 * API Schemas for request and response objects
 */

// Import schema categories
const userSchemas = require('./schemas/userSchemas');
const roleSchemas = require('./schemas/roleSchemas');
const authSchemas = require('./schemas/authSchemas');
const mfaSchemas = require('./schemas/mfaSchemas');
const sessionSchemas = require('./schemas/sessionSchemas');
const responseSchemas = require('./schemas/responseSchemas');

// Combine all schemas
module.exports = {
  ...userSchemas,
  ...roleSchemas,
  ...authSchemas,
  ...mfaSchemas,
  ...sessionSchemas,
  ...responseSchemas
};