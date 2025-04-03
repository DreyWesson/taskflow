/**
 * Validation Middleware
 * Provides request data validation using Joi
 */

const Joi = require('joi');
const { ApiError } = require('../../utils/apiError');
const config = require('../../config');

// Logger (replace with actual logger when implemented)
const logger = console;

/**
 * Create validation middleware for request data
 * @param {Object} schema - Joi schema object with body, params, query definitions
 * @param {Object} options - Validation options
 * @returns {Function} Express middleware function
 */
const validate = (schema, options = {}) => {
  // Default validation options
  const validationOptions = {
    abortEarly: false, // Return all errors
    stripUnknown: true, // Remove unknown properties
    errors: {
      wrap: {
        label: ''
      }
    },
    ...options
  };

  // Return middleware function
  return (req, res, next) => {
    // Skip validation if no schema
    if (!schema) return next();

    // Create a container for validation errors
    const validationErrors = {};

    // Validate request body if schema exists
    if (schema.body && req.body) {
      const { error, value } = schema.body.validate(req.body, validationOptions);
      if (error) {
        validationErrors.body = formatJoiErrors(error);
      } else {
        // Replace req.body with validated and sanitized data
        req.body = value;
      }
    }

    // Validate URL parameters if schema exists
    if (schema.params && req.params) {
      const { error, value } = schema.params.validate(req.params, validationOptions);
      if (error) {
        validationErrors.params = formatJoiErrors(error);
      } else {
        // Replace req.params with validated and sanitized data
        req.params = value;
      }
    }

    // Validate query string if schema exists
    if (schema.query && req.query) {
      const { error, value } = schema.query.validate(req.query, validationOptions);
      if (error) {
        validationErrors.query = formatJoiErrors(error);
      } else {
        // Replace req.query with validated and sanitized data
        req.query = value;
      }
    }

    // Validate headers if schema exists
    if (schema.headers) {
      const { error, value } = schema.headers.validate(req.headers, validationOptions);
      if (error) {
        validationErrors.headers = formatJoiErrors(error);
      }
    }

    // If any validation errors, return 422 error
    if (Object.keys(validationErrors).length > 0) {
      return next(ApiError.validation('Validation failed', validationErrors));
    }

    // All validations passed
    next();
  };
};

/**
 * Format Joi validation errors for API response
 * @param {Object} joiError - Joi validation error object
 * @returns {Object} Formatted errors object
 */
const formatJoiErrors = (joiError) => {
  const errors = {};

  if (joiError.details && Array.isArray(joiError.details)) {
    joiError.details.forEach((error) => {
      const path = error.path.join('.');
      errors[path] = error.message;
    });
  }

  return errors;
};

/**
 * Common reusable validation schemas
 */
const schemas = {
  id: Joi.object({
    id: Joi.string()
      .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
      .message('Must be a valid UUID')
      .required()
  }),

  pagination: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(20),
    sort: Joi.string().default('createdAt:desc')
  }),

  auth: {
    register: Joi.object({
      email: Joi.string()
        .email()
        .required()
        .messages({
          'string.email': 'Email must be a valid email address',
          'any.required': 'Email is required'
        }),
      
      password: Joi.string()
        .min(config.password.minLength)
        .pattern(new RegExp('^(?=.*[a-z])')) // At least one lowercase
        .pattern(new RegExp('^(?=.*[A-Z])')) // At least one uppercase
        .pattern(new RegExp('^(?=.*[0-9])')) // At least one number
        .pattern(new RegExp('^(?=.*[!@#$%^&*])')) // At least one special character
        .required()
        .messages({
          'string.min': `Password must be at least ${config.password.minLength} characters`,
          'string.pattern.base': 'Password must contain at least one lowercase letter, one uppercase letter, one number, and one special character',
          'any.required': 'Password is required'
        }),
      
      confirmPassword: Joi.string()
        .valid(Joi.ref('password'))
        .required()
        .messages({
          'any.only': 'Passwords do not match',
          'any.required': 'Password confirmation is required'
        }),
      
      firstName: Joi.string()
        .min(2)
        .max(50)
        .required()
        .messages({
          'string.min': 'First name must be at least 2 characters',
          'string.max': 'First name cannot exceed 50 characters',
          'any.required': 'First name is required'
        }),
      
      lastName: Joi.string()
        .min(2)
        .max(50)
        .required()
        .messages({
          'string.min': 'Last name must be at least 2 characters',
          'string.max': 'Last name cannot exceed 50 characters',
          'any.required': 'Last name is required'
        })
    }),

    login: Joi.object({
      email: Joi.string()
        .email()
        .required()
        .messages({
          'string.email': 'Email must be a valid email address',
          'any.required': 'Email is required'
        }),
      
      password: Joi.string()
        .required()
        .messages({
          'any.required': 'Password is required'
        }),
      
      rememberMe: Joi.boolean().default(false)
    }),

    resetPassword: Joi.object({
      token: Joi.string()
        .required()
        .messages({
          'any.required': 'Reset token is required'
        }),
      
      password: Joi.string()
        .min(config.password.minLength)
        .pattern(new RegExp('^(?=.*[a-z])'))
        .pattern(new RegExp('^(?=.*[A-Z])'))
        .pattern(new RegExp('^(?=.*[0-9])'))
        .pattern(new RegExp('^(?=.*[!@#$%^&*])'))
        .required()
        .messages({
          'string.min': `Password must be at least ${config.password.minLength} characters`,
          'string.pattern.base': 'Password must contain at least one lowercase letter, one uppercase letter, one number, and one special character',
          'any.required': 'Password is required'
        }),
      
      confirmPassword: Joi.string()
        .valid(Joi.ref('password'))
        .required()
        .messages({
          'any.only': 'Passwords do not match',
          'any.required': 'Password confirmation is required'
        })
    }),

    changePassword: Joi.object({
      currentPassword: Joi.string()
        .required()
        .messages({
          'any.required': 'Current password is required'
        }),
      
      newPassword: Joi.string()
        .min(config.password.minLength)
        .pattern(new RegExp('^(?=.*[a-z])'))
        .pattern(new RegExp('^(?=.*[A-Z])'))
        .pattern(new RegExp('^(?=.*[0-9])'))
        .pattern(new RegExp('^(?=.*[!@#$%^&*])'))
        .disallow(Joi.ref('currentPassword'))
        .required()
        .messages({
          'string.min': `Password must be at least ${config.password.minLength} characters`,
          'string.pattern.base': 'Password must contain at least one lowercase letter, one uppercase letter, one number, and one special character',
          'any.required': 'New password is required',
          'any.invalid': 'New password must be different from current password'
        }),
      
      confirmPassword: Joi.string()
        .valid(Joi.ref('newPassword'))
        .required()
        .messages({
          'any.only': 'Passwords do not match',
          'any.required': 'Password confirmation is required'
        })
    }),

    refreshToken: Joi.object({
      refreshToken: Joi.string()
        .required()
        .messages({
          'any.required': 'Refresh token is required'
        })
    }),

    verifyEmail: Joi.object({
      token: Joi.string()
        .required()
        .messages({
          'any.required': 'Verification token is required'
        })
    })
  },

  user: {
    create: Joi.object({
      email: Joi.string()
        .email()
        .required()
        .messages({
          'string.email': 'Email must be a valid email address',
          'any.required': 'Email is required'
        }),
      
      password: Joi.string()
        .min(config.password.minLength)
        .pattern(new RegExp('^(?=.*[a-z])'))
        .pattern(new RegExp('^(?=.*[A-Z])'))
        .pattern(new RegExp('^(?=.*[0-9])'))
        .pattern(new RegExp('^(?=.*[!@#$%^&*])'))
        .required()
        .messages({
          'string.min': `Password must be at least ${config.password.minLength} characters`,
          'string.pattern.base': 'Password must contain at least one lowercase letter, one uppercase letter, one number, and one special character',
          'any.required': 'Password is required'
        }),
      
      firstName: Joi.string()
        .min(2)
        .max(50)
        .required()
        .messages({
          'string.min': 'First name must be at least 2 characters',
          'string.max': 'First name cannot exceed 50 characters',
          'any.required': 'First name is required'
        }),
      
      lastName: Joi.string()
        .min(2)
        .max(50)
        .required()
        .messages({
          'string.min': 'Last name must be at least 2 characters',
          'string.max': 'Last name cannot exceed 50 characters',
          'any.required': 'Last name is required'
        }),
      
      roleIds: Joi.array()
        .items(Joi.string()
          .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
          .message('Role ID must be a valid UUID'))
        .default([]),
      
      isActive: Joi.boolean().default(true),
      
      isEmailVerified: Joi.boolean().default(false),
      
      metadata: Joi.object().default({})
    }),

    update: Joi.object({
      firstName: Joi.string()
        .min(2)
        .max(50)
        .messages({
          'string.min': 'First name must be at least 2 characters',
          'string.max': 'First name cannot exceed 50 characters'
        }),
      
      lastName: Joi.string()
        .min(2)
        .max(50)
        .messages({
          'string.min': 'Last name must be at least 2 characters',
          'string.max': 'Last name cannot exceed 50 characters'
        }),
      
      roleIds: Joi.array()
        .items(Joi.string()
          .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
          .message('Role ID must be a valid UUID')),
      
      isActive: Joi.boolean(),
      
      isEmailVerified: Joi.boolean(),
      
      metadata: Joi.object()
    }).min(1).message('At least one field is required for update'),

    search: Joi.object({
      email: Joi.string(),
      firstName: Joi.string(),
      lastName: Joi.string(),
      isActive: Joi.boolean(),
      isEmailVerified: Joi.boolean(),
      roleId: Joi.string()
        .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
        .message('Role ID must be a valid UUID'),
      createdAfter: Joi.date().iso(),
      createdBefore: Joi.date().iso(),
      updatedAfter: Joi.date().iso(),
      updatedBefore: Joi.date().iso()
    })
  },

  role: {
    create: Joi.object({
      name: Joi.string()
        .min(3)
        .max(50)
        .required()
        .messages({
          'string.min': 'Role name must be at least 3 characters',
          'string.max': 'Role name cannot exceed 50 characters',
          'any.required': 'Role name is required'
        }),
      
      description: Joi.string()
        .max(200)
        .messages({
          'string.max': 'Description cannot exceed 200 characters'
        }),
      
      permissions: Joi.array()
        .items(Joi.string().min(3).max(50))
        .default([]),
      
      isDefault: Joi.boolean().default(false),
      
      metadata: Joi.object().default({})
    }),

    update: Joi.object({
      name: Joi.string()
        .min(3)
        .max(50)
        .messages({
          'string.min': 'Role name must be at least 3 characters',
          'string.max': 'Role name cannot exceed 50 characters'
        }),
      
      description: Joi.string()
        .max(200)
        .messages({
          'string.max': 'Description cannot exceed 200 characters'
        }),
      
      permissions: Joi.array()
        .items(Joi.string().min(3).max(50)),
      
      isDefault: Joi.boolean(),
      
      metadata: Joi.object()
    }).min(1).message('At least one field is required for update')
  }
};

/**
 * Custom validators for security checks
 */
const customValidators = {
  /**
   * Custom validator for checking potential XSS attacks
   * @param {string} value - The value to check
   * @returns {boolean} True if the value is safe
   */
  noXss: (value) => {
    if (typeof value !== 'string') return true;
    
    // Check for common XSS patterns
    const xssPatterns = [
      /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
      /javascript:/gi,
      /on\w+=/gi,
      /data:text\/html/gi
    ];
    
    return !xssPatterns.some(pattern => pattern.test(value));
  },
  
  /**
   * Custom validator for checking potential SQL injection
   * @param {string} value - The value to check
   * @returns {boolean} True if the value is safe
   */
  noSqlInjection: (value) => {
    if (typeof value !== 'string') return true;
    
    // Check for common SQL injection patterns
    const sqlPatterns = [
      /(\s|^)(select|insert|update|delete|drop|alter|create|rename)\s+/i,
      /(\s|^)(union\s+select|select\s+concat|select\s+\*|--\s|;--)/i,
      /(\s|^)(xp_cmdshell|exec\s+master|declare\s+@)/i,
      /(\s|^)(waitfor\s+delay|convert\s*\()/i,
      /'(\s|')*(or|and)(\s|')*['"]?(\s*)?(=|>|<)/i,
      /[\"\']\s+or\s+[\"\'\d]/i,
      /[\"\']\s+and\s+[\"\'\d]/i
    ];
    
    return !sqlPatterns.some(pattern => pattern.test(value));
  }
};

// Add custom validators to Joi
Joi.extend((joi) => ({
  type: 'string',
  base: joi.string(),
  messages: {
    'string.noXss': '{{#label}} contains potential XSS attack vectors',
    'string.noSqlInjection': '{{#label}} contains potential SQL injection attack vectors'
  },
  rules: {
    noXss: {
      validate(value, helpers) {
        if (!customValidators.noXss(value)) {
          return helpers.error('string.noXss');
        }
        return value;
      }
    },
    noSqlInjection: {
      validate(value, helpers) {
        if (!customValidators.noSqlInjection(value)) {
          return helpers.error('string.noSqlInjection');
        }
        return value;
      }
    }
  }
}));

module.exports = {
  validate,
  schemas,
  customValidators
};