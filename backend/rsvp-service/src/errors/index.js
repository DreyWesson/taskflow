// /**
//  * Error modules index
//  */
// const ApplicationError = require('./application-error');
// const DatabaseError = require('./database-error');
// const ValidationError = require('./validation-error');

// module.exports = {
//   ApplicationError,
//   DatabaseError,
//   ValidationError,
// };
// src/errors/index.js
/**
 * Error modules index
 */
const ApplicationError = require('./application-error');
const DatabaseError = require('./database-error');
const ValidationError = require('./validation-error');
const BadRequestError = require('./bad-request-error');
const UnauthorizedError = require('./unauthorized-error');
const ForbiddenError = require('./forbidden-error');
const NotFoundError = require('./not-found-error');
const ConflictError = require('./conflict-error');
const RateLimitError = require('./rate-limit-error');
const InternalServerError = require('./internal-server-error');
const ServiceUnavailableError = require('./service-unavailable-error');

module.exports = {
  ApplicationError,
  DatabaseError,
  ValidationError,
  BadRequestError,
  UnauthorizedError,
  ForbiddenError,
  NotFoundError,
  ConflictError,
  RateLimitError,
  InternalServerError,
  ServiceUnavailableError
};