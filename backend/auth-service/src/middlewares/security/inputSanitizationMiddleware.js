// src/middlewares/security/inputSanitizationMiddleware.js
const sanitizeHtml = require('sanitize-html');
const { ApiError } = require('../../utils/apiError');
const config = require('../../config');

/**
 * Default HTML sanitization options
 * Restricts HTML to prevent XSS attacks while allowing basic formatting
 */
const DEFAULT_SANITIZE_OPTIONS = {
  allowedTags: [
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote', 'p', 'a', 'ul', 'ol',
    'nl', 'li', 'b', 'i', 'strong', 'em', 'strike', 'code', 'hr', 'br', 'div',
    'table', 'thead', 'caption', 'tbody', 'tr', 'th', 'td', 'pre', 'span'
  ],
  allowedAttributes: {
    a: ['href', 'name', 'target'],
    img: ['src', 'alt', 'title', 'width', 'height'],
    '*': ['class', 'id', 'style']
  },
  allowedStyles: {
    '*': {
      // Allow basic text styling
      'color': [/^#(0x)?[0-9a-f]+$/i, /^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/i],
      'text-align': [/^left$/, /^right$/, /^center$/, /^justify$/],
      'font-weight': [/^\d+$/],
      'font-size': [/^(\d+(px|em|rem|%))?$/]
    }
  },
  selfClosing: ['img', 'br', 'hr', 'area', 'base', 'input'],
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {},
  allowedSchemesAppliedToAttributes: ['href', 'src'],
  allowProtocolRelative: true
};

/**
 * Strict sanitization options that strip all HTML
 */
const STRICT_SANITIZE_OPTIONS = {
  allowedTags: [],
  allowedAttributes: {},
  textFilter: function(text) {
    return text.replace(/&[^;]*;/g, ''); // Remove HTML entities
  }
};

/**
 * SQL injection patterns to check against
 */
const SQL_INJECTION_PATTERNS = [
  /(\%27)|(\')|(\-\-)|(\%23)|(#)/i, // Basic single quotes, comments
  /((\%3D)|(=))[^\n]*((\%27)|(\')|(\-\-)|(\%3B)|(;))/i, // Basic equality with quotes/comments
  /\w*((\%27)|(\'))((\%6F)|o|(\%4F))((\%72)|r|(\%52))/i, // OR statements
  /((\%27)|(\'))union/i, // UNION
  /exec(\s|\+)+(s|x)p\w+/i, // exec sp syntax
  /UNION(\s+)ALL(\s+)SELECT/i, // UNION SELECT
  /INSERT(\s+)INTO/i, // INSERT INTO
  /DROP(\s+)TABLE/i, // DROP TABLE
  /ALTER(\s+)TABLE/i, // ALTER TABLE
  /DELETE(\s+)FROM/i, // DELETE FROM
  /UPDATE(\s+).+(\s+)SET/i, // UPDATE SET
  /SELECT(\s+).+(\s+)FROM/i, // SELECT FROM
  /WAITFOR(\s+)DELAY/i, // WAITFOR DELAY
  /CAST\(/i, // CAST(
  /CONVERT\(/i, // CONVERT(
  /DECLARE(\s+)@/i, // Variables
  /INFORMATION_SCHEMA/i, // Information schema
  /SLEEP\(/i, // SLEEP()
  /BENCHMARK\(/i, // BENCHMARK()
  /DBMS_PIPE.RECEIVE_MESSAGE/i, // Oracle specific
  /UTL_HTTP/i  // Oracle specific
];

/**
 * XSS attack patterns to check against
 */
const XSS_PATTERNS = [
  /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/i,
  /javascript:/i,
  /on\w+\s*=/i,
  /data:\s*[^,]+\s*;base64/i,
  /<iframe/i,
  /<embed/i,
  /<object/i,
  /<form/i,
  /expression\s*\(/i,
  /document\.cookie/i,
  /document\.location/i,
  /document\.referrer/i,
  /window\.location/i,
  /eval\s*\(/i,
  /setInterval\s*\(/i,
  /setTimeout\s*\(/i,
  /alert\s*\(/i
];

/**
 * NoSQL injection patterns to check against
 */
const NOSQL_INJECTION_PATTERNS = [
  /\$ne\s*:/,
  /\$gt\s*:/,
  /\$lt\s*:/,
  /\$where\s*:/,
  /\$exists\s*:/,
  /\$elemMatch\s*:/,
  /\$regex\s*:/,
  /\$nin\s*:/,
  /\$in\s*:/,
  /\$and\s*:/,
  /\$or\s*:/,
  /\$not\s*:/
];

/**
 * Check if a string contains SQL injection patterns
 * @param {string} value - String to check
 * @returns {boolean} True if potential SQL injection found
 */
const containsSqlInjection = (value) => {
  if (typeof value !== 'string') return false;
  return SQL_INJECTION_PATTERNS.some(pattern => pattern.test(value));
};

/**
 * Check if a string contains XSS patterns
 * @param {string} value - String to check
 * @returns {boolean} True if potential XSS found
 */
const containsXss = (value) => {
  if (typeof value !== 'string') return false;
  return XSS_PATTERNS.some(pattern => pattern.test(value));
};

/**
 * Check if a string contains NoSQL injection patterns
 * @param {string} value - String to check
 * @returns {boolean} True if potential NoSQL injection found
 */
const containsNoSqlInjection = (value) => {
  if (typeof value !== 'string') return false;
  return NOSQL_INJECTION_PATTERNS.some(pattern => pattern.test(value));
};

/**
 * Sanitize a value based on its type
 * @param {*} value - Value to sanitize
 * @param {Object} options - Sanitization options
 * @param {boolean} strictMode - Whether to use strict sanitization
 * @returns {*} Sanitized value
 */
const sanitizeValue = (value, options, strictMode = false) => {
  // Skip null/undefined values
  if (value === null || value === undefined) {
    return value;
  }
  
  // Use appropriate sanitization based on data type
  if (typeof value === 'string') {
    // Check for SQL injection patterns
    if (containsSqlInjection(value)) {
      throw new Error('Potential SQL injection detected');
    }
    
    // Check for XSS patterns
    if (containsXss(value)) {
      throw new Error('Potential XSS attack detected');
    }
    
    // Check for NoSQL injection patterns
    if (containsNoSqlInjection(value)) {
      throw new Error('Potential NoSQL injection detected');
    }
    
    // For strings, sanitize HTML
    const sanitizeOptions = strictMode ? STRICT_SANITIZE_OPTIONS : options;
    return sanitizeHtml(value, sanitizeOptions);
  } else if (Array.isArray(value)) {
    // For arrays, sanitize each element
    return value.map(item => sanitizeValue(item, options, strictMode));
  } else if (typeof value === 'object') {
    // For objects, sanitize each property
    const sanitized = {};
    for (const [key, val] of Object.entries(value)) {
      sanitized[key] = sanitizeValue(val, options, strictMode);
    }
    return sanitized;
  }
  
  // Return primitive values as is
  return value;
};

/**
 * Middleware to sanitize HTML in request body
 * @param {Object} options - HTML sanitization options
 * @returns {Function} Express middleware
 */
const sanitizeBody = (options = DEFAULT_SANITIZE_OPTIONS) => {
  return (req, res, next) => {
    if (req.body) {
      try {
        req.body = sanitizeValue(req.body, options);
      } catch (error) {
        console.error('Error sanitizing request body:', error);
      }
    }
    next();
  };
};

/**
 * Middleware to sanitize HTML in URL query parameters
 * @param {Object} options - HTML sanitization options
 * @returns {Function} Express middleware
 */
const sanitizeQuery = (options = DEFAULT_SANITIZE_OPTIONS) => {
  return (req, res, next) => {
    if (req.query) {
      try {
        req.query = sanitizeValue(req.query, options, true); // Use strict mode for query params
      } catch (error) {
        console.error('Error sanitizing query parameters:', error);
      }
    }
    next();
  };
};

/**
 * Middleware to sanitize HTML in URL parameters
 * @param {Object} options - HTML sanitization options
 * @returns {Function} Express middleware
 */
const sanitizeParams = (options = DEFAULT_SANITIZE_OPTIONS) => {
  return (req, res, next) => {
    if (req.params) {
      try {
        req.params = sanitizeValue(req.params, options, true); // Use strict mode for URL params
      } catch (error) {
        console.error('Error sanitizing URL parameters:', error);
      }
    }
    next();
  };
};

/**
 * Combined middleware to sanitize all user input
 * @param {Object} options - Configuration options
 * @returns {Function} Express middleware
 */
const sanitizeUserInput = (options = {}) => {
  const {
    sanitizeBodyOpts = DEFAULT_SANITIZE_OPTIONS,
    sanitizeQueryOpts = STRICT_SANITIZE_OPTIONS,
    sanitizeParamsOpts = STRICT_SANITIZE_OPTIONS
  } = options;
  
  return (req, res, next) => {
    // Sanitize body
    if (req.body) {
      try {
        req.body = sanitizeValue(req.body, sanitizeBodyOpts);
      } catch (error) {
        console.error('Error sanitizing request body:', error);
      }
    }
    
    // Sanitize query parameters
    if (req.query) {
      try {
        req.query = sanitizeValue(req.query, sanitizeQueryOpts, true);
      } catch (error) {
        console.error('Error sanitizing query parameters:', error);
      }
    }
    
    // Sanitize URL parameters
    if (req.params) {
      try {
        req.params = sanitizeValue(req.params, sanitizeParamsOpts, true);
      } catch (error) {
        console.error('Error sanitizing URL parameters:', error);
      }
    }
    
    next();
  };
};

/**
 * Middleware to validate and sanitize specific fields
 * @param {Object} schema - Validation/sanitization schema
 * @returns {Function} Express middleware
 */
const validateFields = (schema) => {
  return (req, res, next) => {
    const errors = [];
    const sanitized = {};
    
    // Process each field in the schema
    for (const [field, rules] of Object.entries(schema)) {
      const value = req.body[field];
      
      // Check required fields
      if (rules.required && (value === undefined || value === null || value === '')) {
        errors.push({ field, message: rules.errorMessage || `${field} is required` });
        continue;
      }
      
      // Skip validation for undefined optional fields
      if (value === undefined) {
        continue;
      }
      
      // Apply type validation
      if (rules.type) {
        let valid = false;
        switch (rules.type) {
          case 'string':
            valid = typeof value === 'string';
            break;
          case 'number':
            valid = !isNaN(Number(value));
            break;
          case 'boolean':
            valid = typeof value === 'boolean' || value === 'true' || value === 'false';
            break;
          case 'array':
            valid = Array.isArray(value);
            break;
          case 'object':
            valid = typeof value === 'object' && value !== null && !Array.isArray(value);
            break;
          case 'email':
            valid = typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
            break;
        }
        
        if (!valid) {
          errors.push({ 
            field, 
            message: rules.typeError || `${field} must be a valid ${rules.type}` 
          });
          continue;
        }
      }
      
      // Apply pattern validation
      if (rules.pattern && typeof value === 'string') {
        const regex = new RegExp(rules.pattern);
        if (!regex.test(value)) {
          errors.push({ 
            field, 
            message: rules.patternError || `${field} has an invalid format` 
          });
          continue;
        }
      }
      
      // Apply length validation for strings
      if (typeof value === 'string') {
        if (rules.minLength !== undefined && value.length < rules.minLength) {
          errors.push({ 
            field, 
            message: rules.minLengthError || `${field} must be at least ${rules.minLength} characters` 
          });
          continue;
        }
        
        if (rules.maxLength !== undefined && value.length > rules.maxLength) {
          errors.push({ 
            field, 
            message: rules.maxLengthError || `${field} must be at most ${rules.maxLength} characters` 
          });
          continue;
        }
      }
      
      // Apply range validation for numbers
      if (rules.type === 'number' || !isNaN(Number(value))) {
        const numValue = Number(value);
        
        if (rules.min !== undefined && numValue < rules.min) {
          errors.push({ 
            field, 
            message: rules.minError || `${field} must be at least ${rules.min}` 
          });
          continue;
        }
        
        if (rules.max !== undefined && numValue > rules.max) {
          errors.push({ 
            field, 
            message: rules.maxError || `${field} must be at most ${rules.max}` 
          });
          continue;
        }
      }
      
      // Apply custom validation
      if (rules.validate && typeof rules.validate === 'function') {
        try {
          const result = rules.validate(value, req);
          if (result !== true) {
            errors.push({ 
              field, 
              message: typeof result === 'string' ? result : (rules.validateError || `${field} is invalid`) 
            });
            continue;
          }
        } catch (error) {
          errors.push({ field, message: error.message || `${field} validation failed` });
          continue;
        }
      }
      
      // If all validations passed, apply sanitization
      let sanitizedValue = value;
      
      // Apply HTML sanitization if specified
      if (rules.sanitize && typeof value === 'string') {
        sanitizedValue = sanitizeHtml(
          value, 
          rules.sanitizeOptions || DEFAULT_SANITIZE_OPTIONS
        );
      }
      
      // Apply transformation if specified
      if (rules.transform && typeof rules.transform === 'function') {
        try {
          sanitizedValue = rules.transform(sanitizedValue);
        } catch (error) {
          console.error(`Error transforming ${field}:`, error);
        }
      }
      
      // Store sanitized value
      sanitized[field] = sanitizedValue;
    }
    
    // If there are validation errors, return them
    if (errors.length > 0) {
      return next(new ApiError(400, 'Validation failed', { errors }));
    }
    
    // Replace the validated fields in the request body
    for (const [field, value] of Object.entries(sanitized)) {
      req.body[field] = value;
    }
    
    next();
  };
};

/**
 * Factory function to create appropriate sanitization middleware
 * @param {Object} options - Configuration options
 * @returns {Function} Express middleware
 */
const createSanitizationMiddleware = (options = {}) => {
  // Default to full sanitization in production, body-only in development
  if (config.NODE_ENV === 'production') {
    return sanitizeUserInput(options);
  } else {
    return sanitizeBody(options.sanitizeBodyOpts || DEFAULT_SANITIZE_OPTIONS);
  }
};

module.exports = {
  sanitizeBody,
  sanitizeQuery,
  sanitizeParams,
  sanitizeUserInput,
  validateFields,
  createSanitizationMiddleware,
  DEFAULT_SANITIZE_OPTIONS,
  STRICT_SANITIZE_OPTIONS
};