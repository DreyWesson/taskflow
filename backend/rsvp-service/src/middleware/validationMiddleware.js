// src/middleware/validationMiddleware.js
const { ValidationError } = require('../errors');

/**
 * Middleware factory for request validation using Joi schemas
 * @param {Object} schema - Joi schema for validation
 * @param {string} source - Request property to validate ('body', 'query', 'params')
 * @returns {Function} Express middleware function
 */
function validate(schema, source = 'body') {
  return (req, res, next) => {
    if (!schema) {
      return next();
    }

    const data = req[source];
    const { error, value } = schema.validate(data, {
      abortEarly: false,
      stripUnknown: true,
      allowUnknown: true
    });

    if (error) {
      // Format validation errors
      const details = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));

      return next(new ValidationError('Validation error', details));
    }

    // Replace the request data with the validated data
    req[source] = value;
    return next();
  };
}

module.exports = validate;