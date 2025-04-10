/**
 * Error modules index
 */
const ApplicationError = require('./application-error');
const DatabaseError = require('./database-error');
const ValidationError = require('./validation-error');

module.exports = {
  ApplicationError,
  DatabaseError,
  ValidationError,
};