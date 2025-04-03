// src/middlewares/authMiddleware.js
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { ApiError } = require('../utils/apiError');
const config = require('../config');
const Token = require('../models/Token');

/**
 * Authentication middleware
 * Verifies JWT token and attaches user to request
 */
const authenticate = async (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;
    let token;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1];
    }
    
    // Check if token exists
    if (!token) {
      return next(new ApiError(401, 'Access denied. No token provided'));
    }
    
    // Check if token is blacklisted (if Redis is available)
    if (req.redisClient && req.redisClient.isReady) {
      try {
        const isBlacklisted = await Token.isTokenBlacklisted(token, req.redisClient);
        if (isBlacklisted) {
          return next(new ApiError(401, 'Token has been revoked'));
        }
      } catch (error) {
        console.error('Error checking token blacklist:', error);
        // Continue without blacklist check if Redis fails
      }
    }
    
    // Verify token
    let decoded;
    try {
      decoded = jwt.verify(token, config.JWT_ACCESS_SECRET);
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        return next(new ApiError(401, 'Token expired'));
      }
      return next(new ApiError(401, 'Invalid token'));
    }
    
    // Attach user to request
    req.user = {
      id: decoded.id,
      email: decoded.email,
      roles: decoded.roles || [],
      jti: decoded.jti || null
    };
    
    next();
  } catch (error) {
    next(error);
  }
};

/**
 * Role-based authorization middleware
 * @param {string|string[]} roles - Required roles (single role or array of roles)
 * @returns {function} Middleware function
 */
const authorize = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(new ApiError(401, 'Unauthorized - authentication required'));
    }
    
    // Convert single role to array
    const requiredRoles = Array.isArray(roles) ? roles : [roles];
    
    // Check if user has at least one of the required roles
    const hasRequiredRole = req.user.roles &&
      requiredRoles.some(role => req.user.roles.includes(role));
    
    if (!hasRequiredRole) {
      return next(new ApiError(403, 'Forbidden - insufficient permissions'));
    }
    
    next();
  };
};

/**
 * Permission-based authorization middleware
 * @param {string|string[]} permissions - Required permissions
 * @returns {function} Middleware function
 */
const requirePermission = (permissions) => {
  return async (req, res, next) => {
    if (!req.user) {
      return next(new ApiError(401, 'Unauthorized - authentication required'));
    }
    
    try {
      const roleService = require('../services/roleService');
      
      // Convert single permission to array
      const requiredPermissions = Array.isArray(permissions) ? permissions : [permissions];
      
      // Check if user has all the required permissions
      for (const permission of requiredPermissions) {
        const hasPermission = await roleService.userHasPermission(req.user.id, permission);
        if (!hasPermission) {
          return next(new ApiError(403, `Forbidden - missing required permission: ${permission}`));
        }
      }
      
      next();
    } catch (error) {
      next(error);
    }
  };
};

/**
 * Refresh token middleware
 * Extracts refresh token from cookie
 */
const refreshTokenMiddleware = (req, res, next) => {
  // Get refresh token from cookie
  const refreshToken = req.cookies.refreshToken;
  
  // Attach to request
  if (refreshToken) {
    req.refreshToken = refreshToken;
  }
  
  next();
};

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
 * API Rate limiter middleware factory
 * Creates a rate limiter for specific routes
 * @param {number} maxRequests - Maximum requests allowed in the time window
 * @param {number} windowMs - Time window in milliseconds
 * @returns {function} Middleware function
 */
const createRateLimiter = (maxRequests, windowMs) => {
  const rateLimit = require('express-rate-limit');
  
  return rateLimit({
    windowMs,
    max: maxRequests,
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req) => {
      // Use both IP and user ID (if authenticated) to prevent shared IP abuse
      const userId = req.user ? req.user.id : 'anonymous';
      return `${req.ip}-${userId}`;
    },
    handler: (req, res) => {
      res.status(429).json({
        success: false,
        error: {
          statusCode: 429,
          message: 'Too many requests, please try again later',
          errorCode: 'RATE_LIMIT_EXCEEDED'
        }
      });
    }
  });
};

/**
 * Validate request body against a schema
 * @param {Object} schema - Joi schema for validation
 * @returns {function} Middleware function
 */
const validateSchema = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    
    if (error) {
      const errorDetails = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));
      
      return next(new ApiError(400, 'Validation Error', errorDetails));
    }
    
    next();
  };
};

/**
 * Clean request data by sanitizing inputs
 * @param {Array<string>} fields - Fields to sanitize
 */
const sanitizeInputs = (fields) => {
  return (req, res, next) => {
    const sanitizer = require('validator').escape;
    
    fields.forEach(field => {
      if (req.body && req.body[field] && typeof req.body[field] === 'string') {
        req.body[field] = sanitizer(req.body[field]);
      }
      
      if (req.query && req.query[field] && typeof req.query[field] === 'string') {
        req.query[field] = sanitizer(req.query[field]);
      }
    });
    
    next();
  };
};

module.exports = {
  authenticate,
  authorize,
  requirePermission,
  refreshTokenMiddleware,
  generateCsrfToken,
  csrfProtection,
  createRateLimiter,
  validateSchema,
  sanitizeInputs
};