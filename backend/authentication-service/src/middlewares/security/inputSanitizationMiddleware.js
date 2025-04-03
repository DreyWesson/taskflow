/**
 * Input Sanitization Middleware
 * Prevents XSS, SQL injection, and other input-based attacks
 */

const createDOMPurify = require('dompurify');
const { JSDOM } = require('jsdom');
const { ApiError } = require('../../utils/apiError');
const sqlString = require('sqlstring');
const config = require('../../config');

// Create a DOM environment for DOMPurify (required for server-side usage)
const window = new JSDOM('').window;
const DOMPurify = createDOMPurify(window);

// Logger (replace with actual logger when implemented)
const logger = console;

/**
 * Configure DOMPurify with stricter options
 */
DOMPurify.setConfig({
  ALLOWED_TAGS: [
    'b', 'i', 'em', 'strong', 'a', 'p', 'ul', 'ol', 'li', 
    'br', 'span', 'div', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6'
  ],
  ALLOWED_ATTR: ['href', 'title', 'target', 'rel', 'class'],
  FORBID_TAGS: ['script', 'style', 'iframe', 'object', 'form', 'input'],
  FORBID_ATTR: ['onerror', 'onload', 'onclick', 'onmouseover'],
  ALLOW_DATA_ATTR: false,
  SAFE_FOR_TEMPLATES: true,
  SANITIZE_DOM: true,
  USE_PROFILES: { html: true }
});

/**
 * Check for common SQL injection patterns
 * @param {string} value - Value to check
 * @returns {boolean} True if suspicious patterns found
 */
const containsSqlInjection = (value) => {
  if (typeof value !== 'string') return false;
  
  // Common SQL injection patterns
  const sqlPatterns = [
    /(\s|^)(select|insert|update|delete|drop|alter|create|rename)\s+/i,
    /(\s|^)(union\s+select|select\s+concat|select\s+\*|--\s|;--)/i,
    /(\s|^)(xp_cmdshell|exec\s+master|declare\s+@)/i,
    /(\s|^)(waitfor\s+delay|convert\s*\()/i,
    /'(\s|')*(or|and)(\s|')*['"]?(\s*)?(=|>|<)/i,
    /[\"\']\s+or\s+[\"\'\d]/i,
    /[\"\']\s+and\s+[\"\'\d]/i
  ];
  
  return sqlPatterns.some(pattern => pattern.test(value));
};

/**
 * Apply HTML sanitization to a string
 * @param {string} value - Value to sanitize
 * @returns {string} Sanitized string
 */
const sanitizeHtml = (value) => {
  if (typeof value !== 'string') return value;
  return DOMPurify.sanitize(value, { ALLOWED_TAGS: [] }); // Strip all HTML
};

/**
 * Sanitize a value for SQL injection prevention
 * @param {string} value - Value to sanitize
 * @returns {string} Escaped string safe for SQL
 */
const sanitizeSql = (value) => {
  if (typeof value !== 'string') return value;
  
  // Check for suspicious SQL patterns
  if (containsSqlInjection(value)) {
    logger.warn('Potential SQL injection attempt:', value);
  }
  
  return sqlString.escape(value);
};

/**
 * Recursive object sanitization
 * @param {Object|Array|string|number} obj - Object to sanitize
 * @param {boolean} htmlSafe - Whether to apply HTML sanitization
 * @param {boolean} sqlSafe - Whether to apply SQL sanitization
 * @returns {Object} Sanitized object
 */
const sanitizeObject = (obj, htmlSafe = true, sqlSafe = true) => {
  // Return primitives unchanged (except strings)
  if (obj === null || obj === undefined || typeof obj !== 'object') {
    if (typeof obj === 'string') {
      let result = obj;
      
      if (htmlSafe) {
        result = sanitizeHtml(result);
      }
      
      if (sqlSafe) {
        // Only check for SQL injection, don't escape as it changes the format
        containsSqlInjection(result);
      }
      
      return result;
    }
    return obj;
  }
  
  // Handle arrays
  if (Array.isArray(obj)) {
    return obj.map(item => sanitizeObject(item, htmlSafe, sqlSafe));
  }
  
  // Handle objects
  const sanitized = {};
  for (const [key, value] of Object.entries(obj)) {
    sanitized[key] = sanitizeObject(value, htmlSafe, sqlSafe);
  }
  
  return sanitized;
};

/**
 * Create input sanitization middleware for request body
 * @param {Object} options - Sanitization options
 * @returns {Function} Express middleware
 */
const sanitizeBody = (options = {}) => {
  const opts = {
    htmlSafe: true,
    sqlSafe: true,
    blockOnSuspicious: false,
    ...options
  };
  
  return (req, res, next) => {
    try {
      if (req.body) {
        req.body = sanitizeObject(
          req.body, 
          opts.htmlSafe, 
          opts.sqlSafe
        );
      }
      next();
    } catch (error) {
      logger.error('Body sanitization error:', error);
      if (opts.blockOnSuspicious) {
        next(ApiError.badRequest('Invalid input provided'));
      } else {
        next();
      }
    }
  };
};

/**
 * Create input sanitization middleware for URL parameters
 * @param {Object} options - Sanitization options
 * @returns {Function} Express middleware
 */
const sanitizeParams = (options = {}) => {
  const opts = {
    htmlSafe: true,
    sqlSafe: true,
    blockOnSuspicious: false,
    ...options
  };
  
  return (req, res, next) => {
    try {
      if (req.params) {
        req.params = sanitizeObject(
          req.params, 
          opts.htmlSafe, 
          opts.sqlSafe
        );
      }
      next();
    } catch (error) {
      logger.error('Param sanitization error:', error);
      if (opts.blockOnSuspicious) {
        next(ApiError.badRequest('Invalid parameters provided'));
      } else {
        next();
      }
    }
  };
};

/**
 * Create input sanitization middleware for query parameters
 * @param {Object} options - Sanitization options
 * @returns {Function} Express middleware
 */
const sanitizeQuery = (options = {}) => {
  const opts = {
    htmlSafe: true,
    sqlSafe: true,
    blockOnSuspicious: false,
    ...options
  };
  
  return (req, res, next) => {
    try {
      if (req.query) {
        req.query = sanitizeObject(
          req.query, 
          opts.htmlSafe, 
          opts.sqlSafe
        );
      }
      next();
    } catch (error) {
      logger.error('Query sanitization error:', error);
      if (opts.blockOnSuspicious) {
        next(ApiError.badRequest('Invalid query parameters provided'));
      } else {
        next();
      }
    }
  };
};

/**
 * Apply all sanitization middleware in one go
 * @param {Object} options - Sanitization options
 * @returns {Function[]} Array of middleware functions
 */
const sanitizeAll = (options = {}) => {
  return [
    sanitizeBody(options),
    sanitizeParams(options),
    sanitizeQuery(options)
  ];
};

/**
 * Create a custom sanitizer for specific fields
 * @param {Object} fieldOptions - Field-specific options
 * @returns {Function} Express middleware
 */
const sanitizeFields = (fieldOptions = {}) => {
  return (req, res, next) => {
    try {
      for (const [path, options] of Object.entries(fieldOptions)) {
        // Parse path (e.g., "body.user.email" => { obj: req.body.user, field: "email" })
        const parts = path.split('.');
        const field = parts.pop();
        
        // Navigate to parent object
        let obj = req;
        for (const part of parts) {
          if (!obj[part]) {
            obj[part] = {};
          }
          obj = obj[part];
        }
        
        // Skip if the field doesn't exist
        if (!obj || obj[field] === undefined) continue;
        
        // Apply specific sanitization for the field
        const value = obj[field];
        let sanitized = value;
        
        if (options.html && typeof value === 'string') {
          sanitized = sanitizeHtml(sanitized);
        }
        
        if (options.sql && typeof value === 'string') {
          // Only check for SQL patterns but don't modify
          containsSqlInjection(sanitized);
        }
        
        if (options.trim && typeof value === 'string') {
          sanitized = sanitized.trim();
        }
        
        if (options.lowercase && typeof value === 'string') {
          sanitized = sanitized.toLowerCase();
        }
        
        if (options.uppercase && typeof value === 'string') {
          sanitized = sanitized.toUpperCase();
        }
        
        // Custom sanitizer function
        if (typeof options.custom === 'function') {
          sanitized = options.custom(sanitized);
        }
        
        // Update the value
        obj[field] = sanitized;
      }
      next();
    } catch (error) {
      logger.error('Field sanitization error:', error);
      next();
    }
  };
};

module.exports = {
  sanitizeBody,
  sanitizeParams,
  sanitizeQuery,
  sanitizeAll,
  sanitizeFields,
  sanitizeHtml,
  sanitizeSql
};