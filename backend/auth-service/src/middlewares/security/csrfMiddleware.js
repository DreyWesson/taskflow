// src/middlewares/security/csrfMiddleware.js
const crypto = require('crypto');
const { ApiError } = require('../../utils/apiError');
const config = require('../../config');
const redisClient = require('../../db/redis');

/**
 * Generate CSRF token and add to session
 */
const generateCsrfToken = (req, res, next) => {
  // Only generate new token if one doesn't already exist or force refresh is enabled
  if (!req.session.csrfToken || req.query.refresh_csrf === 'true') {
    // Generate token with crypto for improved security
    req.session.csrfToken = crypto.randomBytes(32).toString('hex');
  }
  
  // Set CSRF token cookie for client-side access (not HTTP-only - meant to be read by JS)
  res.cookie(config.CSRF_COOKIE_NAME, req.session.csrfToken, {
    httpOnly: false,
    secure: config.COOKIE_SECURE,
    sameSite: config.COOKIE_SAME_SITE,
    domain: config.COOKIE_DOMAIN || undefined,
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  });
  
  next();
};

/**
 * CSRF protection middleware
 * Validates CSRF tokens for mutating requests
 * Requires session middleware to be set up
 */
const csrfProtection = (req, res, next) => {
  // Skip for GET, HEAD, OPTIONS requests
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
    return next();
  }
  
  // Get CSRF token from header, body, or query param (in order of preference)
  const csrfToken = req.headers['x-csrf-token'] || 
                    (req.body && req.body._csrf) || 
                    req.query._csrf;
  
  // Get CSRF token from session
  const sessionCsrfToken = req.session && req.session.csrfToken;
  
  // Validate token exists
  if (!csrfToken || !sessionCsrfToken) {
    return next(new ApiError(403, 'CSRF token is missing'));
  }
  
  // Use crypto.timingSafeEqual for constant-time comparison to prevent timing attacks
  let isValid = false;
  try {
    const a = Buffer.from(csrfToken);
    const b = Buffer.from(sessionCsrfToken);
    isValid = a.length === b.length && crypto.timingSafeEqual(a, b);
  } catch (error) {
    isValid = false;
  }
  
  if (!isValid) {
    return next(new ApiError(403, 'Invalid CSRF token'));
  }
  
  next();
};

/**
 * Check if CSRF token is needed for request
 * Helps avoid unnecessary token generation
 * @param {Object} req - Express request object
 * @returns {boolean} True if the request needs CSRF protection
 */
function requiresCsrfToken(req) {
  // Only mutating requests need CSRF protection
  return !['GET', 'HEAD', 'OPTIONS'].includes(req.method);
}

/**
 * Conditional CSRF token generation
 * Only generates token if needed for the request
 */
const conditionalCsrfToken = (req, res, next) => {
  if (requiresCsrfToken(req)) {
    return generateCsrfToken(req, res, next);
  }
  next();
};

/**
 * Double submit cookie pattern for CSRF protection
 * Does not require server-side session state
 */
const doubleSubmitCookieProtection = (req, res, next) => {
  // For non-mutating requests, generate a new token if needed
  if (!requiresCsrfToken(req)) {
    const csrfToken = crypto.randomBytes(32).toString('hex');
    
    res.cookie(config.CSRF_COOKIE_NAME, csrfToken, {
      httpOnly: false, // Accessible to JavaScript
      secure: config.COOKIE_SECURE,
      sameSite: config.COOKIE_SAME_SITE,
      domain: config.COOKIE_DOMAIN || undefined,
      maxAge: 24 * 60 * 60 * 1000 // 24 hours
    });
    
    return next();
  }
  
  // For mutating requests, validate the token
  const cookieToken = req.cookies[config.CSRF_COOKIE_NAME];
  const requestToken = req.headers['x-csrf-token'] || 
                       (req.body && req.body._csrf) || 
                       req.query._csrf;
  
  if (!cookieToken || !requestToken) {
    return next(new ApiError(403, 'CSRF token is missing'));
  }
  
  // Compare tokens using constant-time comparison
  let isValid = false;
  try {
    const a = Buffer.from(cookieToken);
    const b = Buffer.from(requestToken);
    isValid = a.length === b.length && crypto.timingSafeEqual(a, b);
  } catch (error) {
    isValid = false;
  }
  
  if (!isValid) {
    return next(new ApiError(403, 'Invalid CSRF token'));
  }
  
  // Generate a new token after each successful validation
  const newCsrfToken = crypto.randomBytes(32).toString('hex');
  res.cookie(config.CSRF_COOKIE_NAME, newCsrfToken, {
    httpOnly: false,
    secure: config.COOKIE_SECURE,
    sameSite: config.COOKIE_SAME_SITE,
    domain: config.COOKIE_DOMAIN || undefined,
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  });
  
  next();
};

/**
 * Redis-backed CSRF protection for clustered environments
 * Stores tokens in Redis rather than session for better scaling
 */
const redisBackedCsrfProtection = () => {
  return async (req, res, next) => {
    // Generate token for GET requests
    if (!requiresCsrfToken(req)) {
      if (config.REDIS_ENABLED && redisClient.isReady) {
        // Generate a new token and store in Redis
        const csrfToken = crypto.randomBytes(32).toString('hex');
        const tokenKey = `csrf:${csrfToken}`;
        
        // Store token in Redis with 24 hour expiry
        await redisClient.setWithExpiry(tokenKey, '1', 24 * 60 * 60);
        
        // Set cookie with the token
        res.cookie(config.CSRF_COOKIE_NAME, csrfToken, {
          httpOnly: false,
          secure: config.COOKIE_SECURE,
          sameSite: config.COOKIE_SAME_SITE,
          domain: config.COOKIE_DOMAIN || undefined,
          maxAge: 24 * 60 * 60 * 1000 // 24 hours
        });
      } else {
        // Fallback to session-based token if Redis is not available
        return generateCsrfToken(req, res, next);
      }
      
      return next();
    }
    
    // For mutating requests, validate the token
    const csrfToken = req.headers['x-csrf-token'] || 
                      (req.body && req.body._csrf) || 
                      req.query._csrf;
    
    if (!csrfToken) {
      return next(new ApiError(403, 'CSRF token is missing'));
    }
    
    // Verify token exists in Redis
    if (config.REDIS_ENABLED && redisClient.isReady) {
      const tokenKey = `csrf:${csrfToken}`;
      const isValid = await redisClient.get(tokenKey);
      
      if (!isValid) {
        return next(new ApiError(403, 'Invalid or expired CSRF token'));
      }
      
      // Delete the token from Redis to enforce one-time use
      await redisClient.del(tokenKey);
      
      // Generate a new token for the next request
      const newCsrfToken = crypto.randomBytes(32).toString('hex');
      const newTokenKey = `csrf:${newCsrfToken}`;
      
      // Store new token in Redis
      await redisClient.setWithExpiry(newTokenKey, '1', 24 * 60 * 60);
      
      // Set cookie with the new token
      res.cookie(config.CSRF_COOKIE_NAME, newCsrfToken, {
        httpOnly: false,
        secure: config.COOKIE_SECURE,
        sameSite: config.COOKIE_SAME_SITE,
        domain: config.COOKIE_DOMAIN || undefined,
        maxAge: 24 * 60 * 60 * 1000 // 24 hours
      });
    } else {
      // Fallback to session-based validation if Redis is not available
      return csrfProtection(req, res, next);
    }
    
    next();
  };
};

/**
 * Factory function to create CSRF middleware based on configuration
 * @returns {Function} The appropriate CSRF middleware based on configuration
 */
const createCsrfMiddleware = () => {
  // Use Redis-backed CSRF protection if Redis is enabled
  if (config.REDIS_ENABLED) {
    return redisBackedCsrfProtection();
  }
  
  // Use double submit cookie pattern if sessions are disabled
  if (!config.USE_SESSIONS) {
    return doubleSubmitCookieProtection;
  }
  
  // Default to session-based CSRF protection
  return csrfProtection;
};

module.exports = {
  generateCsrfToken,
  csrfProtection,
  conditionalCsrfToken,
  requiresCsrfToken,
  doubleSubmitCookieProtection,
  redisBackedCsrfProtection,
  createCsrfMiddleware
};