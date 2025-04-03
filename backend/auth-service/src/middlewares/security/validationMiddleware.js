// src/middlewares/validation/validationMiddleware.js
const { ApiError } = require('../../utils/apiError');
const Joi = require('joi');
const sanitizeHtml = require('sanitize-html');
const config = require('../../config');
const { 
  DEFAULT_SANITIZE_OPTIONS, 
  STRICT_SANITIZE_OPTIONS 
} = require('../security/inputSanitizationMiddleware');

/**
 * Custom Joi extensions for additional validation features
 */
const joiExtensions = {
  type: 'string',
  base: Joi.string(),
  messages: {
    'string.sanitized': '{{#label}} contains disallowed HTML',
    'string.noXss': '{{#label}} contains potential XSS attack',
    'string.noSql': '{{#label}} contains potential NoSQL injection'
  },
  rules: {
    sanitizeHtml: {
      method(options = DEFAULT_SANITIZE_OPTIONS) {
        return this.$_addRule({ name: 'sanitizeHtml', args: { options } });
      },
      validate(value, helpers, args) {
        const sanitized = sanitizeHtml(value, args.options);
        // If the sanitized value differs, it contained disallowed HTML
        if (sanitized !== value) {
          return helpers.error('string.sanitized');
        }
        return sanitized;
      }
    },
    noXss: {
      method() {
        return this.$_addRule({ name: 'noXss' });
      },
      validate(value, helpers) {
        // Check for common XSS patterns
        const xssPatterns = [
          /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/i,
          /javascript:/i,
          /on\w+\s*=/i,
          /data:\s*[^,]+\s*;base64/i
        ];
        
        if (xssPatterns.some(pattern => pattern.test(value))) {
          return helpers.error('string.noXss');
        }
        return value;
      }
    },
    noSql: {
      method() {
        return this.$_addRule({ name: 'noSql' });
      },
      validate(value, helpers) {
        // Check for NoSQL injection patterns
        const noSqlPatterns = [
          /\$ne\s*:/,
          /\$gt\s*:/,
          /\$lt\s*:/,
          /\$where\s*:/,
          /\$exists\s*:/
        ];
        
        if (noSqlPatterns.some(pattern => pattern.test(value))) {
          return helpers.error('string.noSql');
        }
        return value;
      }
    }
  }
};

// Create extended Joi with custom validations
const CustomJoi = Joi.extend(joiExtensions);

/**
 * Apply automatic sanitization to schema
 * @param {Object} schema - Joi schema
 * @returns {Object} Schema with sanitization
 */
const applySanitization = (schema) => {
  const applyToSchema = (current) => {
    if (!current) return current;
    
    // If it's a string schema, add sanitization
    if (current.type === 'string') {
      return current.sanitizeHtml();
    }
    
    // If it's an object schema, process each key
    if (current.type === 'object' && current.$_terms && current.$_terms.keys) {
      const keys = current.$_terms.keys.map(key => {
        return { 
          key: key.key, 
          schema: applyToSchema(key.schema) 
        };
      });
      return current.keys(keys.reduce((acc, { key, schema }) => {
        acc[key] = schema;
        return acc;
      }, {}));
    }
    
    // If it's an array schema, process items
    if (current.type === 'array' && current.$_terms && current.$_terms.items) {
      return current.items(current.$_terms.items.map(applyToSchema));
    }
    
    // Other schema types remain unchanged
    return current;
  };
  
  return applyToSchema(schema);
};

/**
 * Validate request body against a schema with options
 * @param {Object} schema - Joi schema for validation
 * @param {Object} options - Validation options
 * @returns {function} Middleware function
 */
const validateBody = (schema, options = {}) => {
  const {
    sanitize = config.NODE_ENV === 'production',
    abortEarly = false,
    stripUnknown = true,
    allowUnknown = true,
    sanitizeOptions = DEFAULT_SANITIZE_OPTIONS
  } = options;
  
  // Apply sanitization if enabled
  const validationSchema = sanitize 
    ? applySanitization(schema) 
    : schema;
    
  return (req, res, next) => {
    // Skip validation if no body
    if (!req.body) {
      return next();
    }
    
    const validationOptions = {
      abortEarly,
      stripUnknown,
      allowUnknown
    };
    
    const { error, value } = validationSchema.validate(req.body, validationOptions);
    
    if (error) {
      const errorDetails = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message,
        type: detail.type
      }));
      
      return next(new ApiError(400, 'Validation Error', errorDetails));
    }
    
    // Replace req.body with validated and sanitized values
    req.body = value;
    
    next();
  };
};

/**
 * Validate request query parameters against a schema with options
 * @param {Object} schema - Joi schema for validation
 * @param {Object} options - Validation options
 * @returns {function} Middleware function
 */
const validateQuery = (schema, options = {}) => {
  const {
    sanitize = true, // Always sanitize query params
    abortEarly = false,
    stripUnknown = true,
    allowUnknown = true,
    sanitizeOptions = STRICT_SANITIZE_OPTIONS
  } = options;
  
  // Apply strict sanitization to query params
  const validationSchema = sanitize 
    ? applySanitization(schema) 
    : schema;
    
  return (req, res, next) => {
    const validationOptions = {
      abortEarly,
      stripUnknown,
      allowUnknown
    };
    
    const { error, value } = validationSchema.validate(req.query, validationOptions);
    
    if (error) {
      const errorDetails = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message,
        type: detail.type
      }));
      
      return next(new ApiError(400, 'Validation Error', errorDetails));
    }
    
    // Replace req.query with validated and sanitized values
    req.query = value;
    
    next();
  };
};

/**
 * Validate request parameters against a schema with options
 * @param {Object} schema - Joi schema for validation
 * @param {Object} options - Validation options
 * @returns {function} Middleware function
 */
const validateParams = (schema, options = {}) => {
  const {
    sanitize = true, // Always sanitize URL params
    abortEarly = false,
    stripUnknown = false, // Don't strip unknown params to avoid route issues
    allowUnknown = true,
    sanitizeOptions = STRICT_SANITIZE_OPTIONS
  } = options;
  
  // Apply strict sanitization to URL params
  const validationSchema = sanitize 
    ? applySanitization(schema) 
    : schema;
    
  return (req, res, next) => {
    const validationOptions = {
      abortEarly,
      stripUnknown,
      allowUnknown
    };
    
    const { error, value } = validationSchema.validate(req.params, validationOptions);
    
    if (error) {
      const errorDetails = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message,
        type: detail.type
      }));
      
      return next(new ApiError(400, 'Validation Error', errorDetails));
    }
    
    // Replace req.params with validated and sanitized values
    req.params = value;
    
    next();
  };
};

/**
 * Validate file uploads
 * @param {Object} options - Validation options
 * @returns {function} Middleware function
 */
const validateFiles = (options = {}) => {
  const {
    maxFiles = 5,
    maxFileSize = 5 * 1024 * 1024, // 5MB default
    allowedMimeTypes = [],
    requiredFiles = false
  } = options;
  
  return (req, res, next) => {
    // Skip if no files
    if (!req.files) {
      if (requiredFiles) {
        return next(new ApiError(400, 'No files uploaded'));
      }
      return next();
    }
    
    // Check file count
    const fileCount = Object.keys(req.files).length;
    if (fileCount > maxFiles) {
      return next(new ApiError(400, `Too many files. Maximum allowed: ${maxFiles}`));
    }
    
    // Validate each file
    const errors = [];
    
    for (const [fieldName, fileArray] of Object.entries(req.files)) {
      const files = Array.isArray(fileArray) ? fileArray : [fileArray];
      
      for (const file of files) {
        // Check file size
        if (file.size > maxFileSize) {
          errors.push({
            field: fieldName,
            file: file.name,
            message: `File exceeds maximum size of ${maxFileSize / 1024 / 1024}MB`
          });
        }
        
        // Check mime type if allowedMimeTypes is specified
        if (allowedMimeTypes.length > 0 && !allowedMimeTypes.includes(file.mimetype)) {
          errors.push({
            field: fieldName,
            file: file.name,
            message: `Invalid file type. Allowed types: ${allowedMimeTypes.join(', ')}`
          });
        }
      }
    }
    
    if (errors.length > 0) {
      return next(new ApiError(400, 'File validation failed', errors));
    }
    
    next();
  };
};

/**
 * Validate request headers
 * @param {Object} schema - Joi schema for validation
 * @returns {function} Middleware function
 */
const validateHeaders = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.headers, { 
      allowUnknown: true,
      abortEarly: false 
    });
    
    if (error) {
      const errorDetails = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));
      
      return next(new ApiError(400, 'Invalid Headers', errorDetails));
    }
    
    next();
  };
};

/**
 * Validate the entire request (body, query, params)
 * @param {Object} schemas - Object containing schemas for different parts of the request
 * @param {Object} options - Validation options
 * @returns {function} Middleware function
 */
const validateRequest = (schemas = {}, options = {}) => {
  const { body, query, params, headers } = schemas;
  
  return (req, res, next) => {
    // Create a chain of validation middleware
    const middleware = [];
    
    if (body) {
      middleware.push(validateBody(body, options.body));
    }
    
    if (query) {
      middleware.push(validateQuery(query, options.query));
    }
    
    if (params) {
      middleware.push(validateParams(params, options.params));
    }
    
    if (headers) {
      middleware.push(validateHeaders(headers));
    }
    
    // Execute middleware chain
    const executeMiddleware = (index) => {
      if (index >= middleware.length) {
        return next();
      }
      
      middleware[index](req, res, (err) => {
        if (err) return next(err);
        executeMiddleware(index + 1);
      });
    };
    
    executeMiddleware(0);
  };
};

/**
 * Common validation schemas
 */
const schemas = {
  // Authentication schemas
  auth: {
    register: Joi.object({
      email: CustomJoi.string().email().noXss().required().messages({
        'string.email': 'Please provide a valid email address',
        'any.required': 'Email is required'
      }),
      password: Joi.string().min(8).required().messages({
        'string.min': 'Password must be at least 8 characters long',
        'any.required': 'Password is required'
      }),
      username: CustomJoi.string().alphanum().min(3).max(30).noXss().messages({
        'string.alphanum': 'Username must only contain alphanumeric characters',
        'string.min': 'Username must be at least 3 characters long',
        'string.max': 'Username cannot exceed 30 characters'
      }),
      first_name: CustomJoi.string().max(50).noXss(),
      last_name: CustomJoi.string().max(50).noXss()
    }),
    
    login: Joi.object({
      email: CustomJoi.string().email().noXss().required().messages({
        'string.email': 'Please provide a valid email address',
        'any.required': 'Email is required'
      }),
      password: Joi.string().required().messages({
        'any.required': 'Password is required'
      }),
      mfa_code: Joi.string().pattern(/^[0-9]{6}$/).messages({
        'string.pattern.base': 'MFA code must be 6 digits'
      }),
      use_backup_code: Joi.boolean().default(false)
    }),
    
    forgotPassword: Joi.object({
      email: CustomJoi.string().email().noXss().required().messages({
        'string.email': 'Please provide a valid email address',
        'any.required': 'Email is required'
      })
    }),
    
    resetPassword: Joi.object({
      token: Joi.string().required().messages({
        'any.required': 'Token is required'
      }),
      password: Joi.string().min(8).required().messages({
        'string.min': 'Password must be at least 8 characters long',
        'any.required': 'Password is required'
      }),
      confirmPassword: Joi.string().valid(Joi.ref('password')).required().messages({
        'any.only': 'Passwords must match',
        'any.required': 'Password confirmation is required'
      })
    }),
    
    changePassword: Joi.object({
      currentPassword: Joi.string().required().messages({
        'any.required': 'Current password is required'
      }),
      newPassword: Joi.string().min(8).required().messages({
        'string.min': 'New password must be at least 8 characters long',
        'any.required': 'New password is required'
      }),
      confirmPassword: Joi.string().valid(Joi.ref('newPassword')).required().messages({
        'any.only': 'Passwords must match',
        'any.required': 'Password confirmation is required'
      })
    }),
    
    verifyEmail: Joi.object({
      token: Joi.string().required().messages({
        'any.required': 'Verification token is required'
      })
    }),
    
    mfaSetup: Joi.object({
      code: Joi.string().pattern(/^[0-9]{6}$/).required().messages({
        'string.pattern.base': 'MFA code must be 6 digits',
        'any.required': 'MFA code is required'
      })
    }),
    
    mfaDisable: Joi.object({
      code: Joi.string().required().messages({
        'any.required': 'Code is required'
      }),
      use_backup_code: Joi.boolean().default(false)
    })
  },
  
  // Role schemas
  role: {
    createRole: Joi.object({
      name: CustomJoi.string().pattern(/^[a-z0-9_]{2,50}$/).noXss().required().messages({
        'string.pattern.base': 'Role name must contain only lowercase letters, numbers, and underscores (2-50 characters)',
        'any.required': 'Role name is required'
      }),
      description: CustomJoi.string().max(200).noXss().messages({
        'string.max': 'Description cannot exceed 200 characters'
      }),
      permissions: Joi.array().items(
        CustomJoi.string().pattern(/^[a-z_]+:[a-z_]+$/).noXss()
      ).messages({
        'string.pattern.base': 'Permissions must be in format resource:action'
      })
    }),
    
    assignRole: Joi.object({
      userId: Joi.number().integer().required().messages({
        'number.base': 'User ID must be a number',
        'any.required': 'User ID is required'
      }),
      roleName: CustomJoi.string().noXss().required().messages({
        'any.required': 'Role name is required'
      })
    }),
    
    assignPermission: Joi.object({
      permission: CustomJoi.string().pattern(/^[a-z_]+:[a-z_]+$/).noXss().required().messages({
        'string.pattern.base': 'Permission must be in format resource:action',
        'any.required': 'Permission is required'
      })
    })
  },
  
  // User schemas
  user: {
    updateProfile: Joi.object({
      email: CustomJoi.string().email().noXss().messages({
        'string.email': 'Please provide a valid email address'
      }),
      username: CustomJoi.string().alphanum().min(3).max(30).noXss().messages({
        'string.alphanum': 'Username must only contain alphanumeric characters',
        'string.min': 'Username must be at least 3 characters long',
        'string.max': 'Username cannot exceed 30 characters'
      }),
      first_name: CustomJoi.string().max(50).noXss(),
      last_name: CustomJoi.string().max(50).noXss(),
      bio: CustomJoi.string().max(500).sanitizeHtml(),
      profile_image: Joi.string().uri().messages({
        'string.uri': 'Profile image must be a valid URL'
      })
    }).min(1).messages({
      'object.min': 'At least one field is required for update'
    }),
    
    deleteAccount: Joi.object({
      password: Joi.string().required().messages({
        'any.required': 'Password is required to confirm account deletion'
      }),
      confirmation: Joi.string().valid('DELETE').required().messages({
        'any.required': 'Confirmation is required',
        'any.only': 'Confirmation must be "DELETE"'
      })
    }),
    
    uploadAvatar: Joi.object({
      file: Joi.any().required().messages({
        'any.required': 'Image file is required'
      })
    })
  },
  
  // Pagination and filtering schema
  common: {
    pagination: Joi.object({
      page: Joi.number().integer().min(1).default(1).messages({
        'number.base': 'Page must be a number',
        'number.min': 'Page must be greater than or equal to 1'
      }),
      limit: Joi.number().integer().min(1).max(100).default(20).messages({
        'number.base': 'Limit must be a number',
        'number.min': 'Limit must be greater than or equal to 1',
        'number.max': 'Limit cannot exceed 100 items per page'
      }),
      sort: Joi.string().pattern(/^[a-zA-Z0-9_]+:(asc|desc)$/).messages({
        'string.pattern.base': 'Sort must be in format field:(asc|desc)'
      })
    }),
    
    search: Joi.object({
      q: CustomJoi.string().min(2).max(50).noXss().messages({
        'string.min': 'Search query must be at least 2 characters',
        'string.max': 'Search query cannot exceed 50 characters'
      }),
      fields: Joi.string().pattern(/^[a-zA-Z0-9_]+(,[a-zA-Z0-9_]+)*$/).messages({
        'string.pattern.base': 'Fields must be comma-separated field names'
      })
    }),
    
    idParam: Joi.object({
      id: Joi.number().integer().required().messages({
        'number.base': 'ID must be a number',
        'number.integer': 'ID must be an integer',
        'any.required': 'ID is required'
      })
    }),
    
    uuidParam: Joi.object({
      id: Joi.string().guid({ version: 'uuidv4' }).required().messages({
        'string.guid': 'ID must be a valid UUID v4',
        'any.required': 'ID is required'
      })
    })
  },
  
  // Security schemas
  security: {
    apiKey: Joi.object({
      name: CustomJoi.string().min(3).max(50).noXss().required().messages({
        'string.min': 'API key name must be at least 3 characters',
        'string.max': 'API key name cannot exceed 50 characters',
        'any.required': 'API key name is required'
      }),
      scopes: Joi.array().items(
        CustomJoi.string().noXss()
      ).default([])
    }),
    
    requestLog: Joi.object({
      startDate: Joi.date().iso().messages({
        'date.base': 'Start date must be a valid date',
        'date.iso': 'Start date must be in ISO format'
      }),
      endDate: Joi.date().iso().min(Joi.ref('startDate')).messages({
        'date.base': 'End date must be a valid date',
        'date.iso': 'End date must be in ISO format',
        'date.min': 'End date must be after start date'
      }),
      status: Joi.number().integer().messages({
        'number.base': 'Status must be a number',
        'number.integer': 'Status must be an integer'
      }),
      method: Joi.string().valid('GET', 'POST', 'PUT', 'DELETE', 'PATCH').messages({
        'any.only': 'Method must be one of GET, POST, PUT, DELETE, PATCH'
      }),
      path: CustomJoi.string().noXss().max(100).messages({
        'string.max': 'Path cannot exceed 100 characters'
      })
    })
  }
};

// Extend Joi for common use
schemas.Joi = Joi;
schemas.CustomJoi = CustomJoi;

module.exports = {
  validateBody,
  validateQuery,
  validateParams,
  validateFiles,
  validateHeaders,
  validateRequest,
  schemas,
  CustomJoi,
  applySanitization
};