/**
 * CSRF Protection Middleware
 * Defends against Cross-Site Request Forgery attacks
 */

const crypto = require('crypto');
const { ApiError } = require('../../utils/apiError');
const config = require('../../config');
const redis = require('../../db/redis');

// Logger (replace with actual logger when implemented)
const logger = console;

/**
 * Generate a random CSRF token
 * @returns {string} Random CSRF token
 */
const generateToken = () => {
  return crypto.randomBytes(32).toString('hex');
};

/**
 * Create token storage factory
 * @returns {Object} Token storage implementation
 */
const createTokenStorage = () => {
  // Use Redis if available, otherwise fall back to memory
  if (config.server.isProduction && redis.isConnected) {
    // Redis-backed token storage
    return {
      async save(token, userId) {
        const key = `csrf:${userId || 'anonymous'}:${token}`;
        await redis.set(key, { created: Date.now() }, 3600); // 1 hour expiry
      },
      
      async verify(token, userId) {
        const key = `csrf:${userId || 'anonymous'}:${token}`;
        const result = await redis.get(key);
        return !!result;
      },
      
      async remove(token, userId) {
        const key = `csrf:${userId || 'anonymous'}:${token}`;
        await redis.del(key);
      }
    };
  } else {
    // In-memory token storage (less secure but works without Redis)
    const tokens = new Map();
    
    // Clean up expired tokens periodically
    const EXPIRY_TIME = 60 * 60 * 1000; // 1 hour in milliseconds
    
    setInterval(() => {
      const now = Date.now();
      for (const [key, value] of tokens.entries()) {
        if (now - value.created > EXPIRY_TIME) {
          tokens.delete(key);
        }
      }
    }, 15 * 60 * 1000); // Clean up every 15 minutes
    
    return {
      async save(token, userId) {
        const key = `${userId || 'anonymous'}:${token}`;
        tokens.set(key, { created: Date.now() });
      },
      
      async verify(token, userId) {
        const key = `${userId || 'anonymous'}:${token}`;
        return tokens.has(key);
      },
      
      async remove(token, userId) {
        const key = `${userId || 'anonymous'}:${token}`;
        tokens.delete(key);
      }
    };
  }
};

// Initialize token storage
const tokenStorage = createTokenStorage();

/**
 * Generate and store a CSRF token
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @returns {string} Generated CSRF token
 */
const createCsrfToken = async (req, res) => {
  const token = generateToken();
  const userId = req.user?.id;
  
  // Store the token
  await tokenStorage.save(token, userId);
  
  // Set the CSRF cookie
  res.cookie(config.security.csrf.cookieName, token, {
    httpOnly: true,
    secure: config.cookies.secure,
    sameSite: config.cookies.sameSite,
    signed: true,
    maxAge: 60 * 60 * 1000 // 1 hour
  });
  
  return token;
};

/**
 * Validate CSRF token from request
 * @param {Object} req - Express request object
 * @returns {Promise<boolean>} True if token is valid
 */
const validateCsrfToken = async (req) => {
  // Get token from header or form input
  const headerToken = req.get(config.security.csrf.headerName);
  const bodyToken = req.body?._csrf;
  const token = headerToken || bodyToken;
  
  if (!token) {
    return false;
  }
  
  // Get the cookie token
  const cookieToken = req.signedCookies?.[config.security.csrf.cookieName];
  
  if (!cookieToken || cookieToken !== token) {
    return false;
  }
  
  // Verify token in storage
  const userId = req.user?.id;
  return await tokenStorage.verify(token, userId);
};

/**
 * Middleware to protect against CSRF attacks
 * @returns {Function} Express middleware
 */
const csrfProtection = () => {
  return async (req, res, next) => {
    if (!config.security.csrf.enabled) {
      return next();
    }
    
    try {
      // Generate token for GET requests
      if (req.method === 'GET') {
        const token = await createCsrfToken(req, res);
        
        // Add CSRF token to response locals for template rendering
        res.locals.csrfToken = token;
        
        // Add a function to get the token to req for programmatic access
        req.getCsrfToken = () => token;
        
        return next();
      }
      
      // Skip CSRF check for exempt paths
      const exemptPaths = config.security.csrf.exemptPaths || [];
      if (exemptPaths.some(path => req.path.startsWith(path))) {
        return next();
      }
      
      // Validate token for non-GET requests (POST, PUT, DELETE, etc.)
      const isValid = await validateCsrfToken(req);
      
      if (!isValid) {
        return next(ApiError.forbidden('CSRF token validation failed'));
      }
      
      // Token is valid, continue
      next();
    } catch (error) {
      logger.error('CSRF validation error:', error);
      next(ApiError.internal('CSRF validation error', error));
    }
  };
};

/**
 * Middleware that only applies CSRF protection to mutating requests
 * This is useful when you want to selectively apply CSRF protection
 * @returns {Function} Express middleware
 */
const csrfProtectionForMutatingRequests = () => {
  return async (req, res, next) => {
    // Skip for non-mutating methods
    const nonMutatingMethods = ['GET', 'HEAD', 'OPTIONS'];
    if (nonMutatingMethods.includes(req.method)) {
      // For GET requests, still generate a token
      if (req.method === 'GET') {
        const token = await createCsrfToken(req, res);
        res.locals.csrfToken = token;
        req.getCsrfToken = () => token;
      }
      return next();
    }
    
    // For mutating methods, apply full CSRF protection
    return csrfProtection()(req, res, next);
  };
};

/**
 * Get CSRF token for the current request (useful for API responses)
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @returns {Promise<string>} CSRF token
 */
const getCsrfToken = async (req, res) => {
  // If token already exists on request, return it
  if (typeof req.getCsrfToken === 'function') {
    return req.getCsrfToken();
  }
  
  // Otherwise, create a new token
  return await createCsrfToken(req, res);
};

module.exports = {
  csrfProtection,
  csrfProtectionForMutatingRequests,
  getCsrfToken
};