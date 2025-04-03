// src/middlewares/auth/authMiddleware.js
const jwt = require('jsonwebtoken');
const { ApiError } = require('../../utils/apiError');
const config = require('../../config');
const Token = require('../../models/Token');
const redisClient = require('../../db/redis');
const db = require('../../db/postgres');

/**
 * Extract JWT token from request
 * Checks Authorization header, cookies, and query parameters
 * @param {Object} req - Express request object
 * @returns {string|null} Extracted token or null
 */
const extractToken = (req) => {
  // Check Authorization header (Bearer token)
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }
  
  // Check cookies
  if (req.cookies && req.cookies.accessToken) {
    return req.cookies.accessToken;
  }
  
  // Check query parameters (least preferred)
  if (req.query && req.query.token) {
    return req.query.token;
  }
  
  return null;
};

/**
 * JWT Authentication middleware
 * Verifies JWT tokens and attaches user data to request
 * Supports token blacklisting with Redis
 */
const authenticate = async (req, res, next) => {
  try {
    // Extract token
    const token = extractToken(req);
    
    // Allow requests without token to proceed (will be handled by route protection)
    if (!token) {
      return next();
    }
    
    // Check if token is blacklisted
    if (config.REDIS_ENABLED && redisClient.isReady) {
      const isBlacklisted = await Token.isTokenBlacklisted(token);
      if (isBlacklisted) {
        return next(new ApiError(401, 'Invalid token - token has been revoked'));
      }
    }
    
    // Verify token
    const decoded = Token.verifyAccessToken(token);
    if (!decoded) {
      return next(new ApiError(401, 'Invalid or expired token'));
    }
    
    // Check if user exists and is active
    const result = await db.query(
      `SELECT id, email, username, roles, is_active, is_verified
       FROM users 
       WHERE id = $1`,
      [decoded.id]
    );
    
    if (result.rows.length === 0) {
      return next(new ApiError(401, 'User no longer exists'));
    }
    
    const user = result.rows[0];
    
    // Check if user is active
    if (!user.is_active) {
      return next(new ApiError(401, 'User account is disabled'));
    }
    
    // Check if account requires verification
    if (config.EMAIL_VERIFICATION_REQUIRED && !user.is_verified) {
      return next(new ApiError(401, 'Email verification required'));
    }
    
    // Attach user info to request
    req.user = {
      id: user.id,
      email: user.email,
      username: user.username,
      roles: user.roles
    };
    
    // Attach token for possible revocation on logout
    req.token = token;
    
    // Attach JWT expiry to check for refresh
    req.tokenExpiry = decoded.exp;
    
    next();
  } catch (error) {
    console.error('Authentication error:', error);
    next(new ApiError(401, 'Authentication failed'));
  }
};

/**
 * Require authentication middleware
 * Ensures the user is authenticated before proceeding
 */
const requireAuth = (req, res, next) => {
  if (!req.user) {
    return next(new ApiError(401, 'Authentication required'));
  }
  next();
};

/**
 * Optional authentication middleware
 * Attempts to authenticate but continues either way
 * Useful for routes that work differently for authenticated/unauthenticated users
 */
const optionalAuth = async (req, res, next) => {
  try {
    // Extract token
    const token = extractToken(req);
    
    // No token, proceed as unauthenticated
    if (!token) {
      return next();
    }
    
    // Check for blacklisted token
    if (config.REDIS_ENABLED && redisClient.isReady) {
      const isBlacklisted = await Token.isTokenBlacklisted(token);
      if (isBlacklisted) {
        return next();
      }
    }
    
    // Try to verify token
    const decoded = Token.verifyAccessToken(token);
    if (!decoded) {
      return next();
    }
    
    // Check if user exists
    const result = await db.query(
      `SELECT id, email, username, roles, is_active
       FROM users 
       WHERE id = $1 AND is_active = true`,
      [decoded.id]
    );
    
    if (result.rows.length === 0) {
      return next();
    }
    
    const user = result.rows[0];
    
    // Attach user info to request
    req.user = {
      id: user.id,
      email: user.email,
      username: user.username,
      roles: user.roles
    };
    
    // Attach token for possible operations
    req.token = token;
    
    next();
  } catch (error) {
    // In optional auth, we just proceed if authentication fails
    console.warn('Optional authentication failed:', error.message);
    next();
  }
};

/**
 * Refresh token middleware
 * Handles automatic token refresh if the token is about to expire
 * Depends on authenticate middleware running first
 */
const refreshToken = async (req, res, next) => {
  // Skip if not authenticated
  if (!req.user || !req.token || !req.tokenExpiry) {
    return next();
  }
  
  try {
    // Check if token is close to expiry (within 5 minutes)
    const now = Math.floor(Date.now() / 1000);
    const timeToExpiry = req.tokenExpiry - now;
    
    // If token is not about to expire, continue
    if (timeToExpiry > 300) { // 5 minutes
      return next();
    }
    
    // Generate a new access token
    const newToken = Token.generateAccessToken(req.user);
    
    // Update the token in the response
    res.cookie('accessToken', newToken, {
      httpOnly: true,
      secure: config.COOKIE_SECURE,
      sameSite: config.COOKIE_SAME_SITE,
      domain: config.COOKIE_DOMAIN || undefined,
      maxAge: config.COOKIE_MAX_AGE
    });
    
    // Add header for API clients
    res.setHeader('X-New-Access-Token', newToken);
    
    // Update the request with the new token
    req.token = newToken;
    
    next();
  } catch (error) {
    // If refresh fails, simply continue with the current token
    console.error('Token refresh error:', error);
    next();
  }
};

/**
 * Account activity middleware
 * Updates the user's last activity timestamp
 * Useful for tracking active users and session management
 */
const trackUserActivity = async (req, res, next) => {
  if (!req.user) {
    return next();
  }
  
  try {
    // Update last activity in Redis to avoid database writes
    if (config.REDIS_ENABLED && redisClient.isReady) {
      const key = `user:activity:${req.user.id}`;
      const now = new Date().toISOString();
      
      // Store activity timestamp
      await redisClient.setWithExpiry(key, now, 24 * 60 * 60); // 24 hours
    } else {
      // Fall back to database update, but only update once per hour to reduce writes
      await db.query(
        `UPDATE users
         SET last_activity = NOW()
         WHERE id = $1 AND (last_activity IS NULL OR last_activity < NOW() - INTERVAL '1 hour')`,
        [req.user.id]
      );
    }
    
    next();
  } catch (error) {
    // Don't fail requests if activity tracking fails
    console.error('Activity tracking error:', error);
    next();
  }
};

/**
 * Rate limit by authentication status middleware
 * Applies different rate limits for authenticated and unauthenticated users
 * @param {Object} options - Rate limiting options
 */
const authBasedRateLimit = (options = {}) => {
  const createRateLimiter = require('../security/rateLimitMiddleware').createRateLimiter;
  
  // Create two different limiters
  const unauthenticatedLimiter = createRateLimiter({
    windowMs: options.unauthWindowMs || 15 * 60 * 1000, // 15 minutes default
    max: options.unauthMax || 30, // 30 requests default
    message: 'Too many requests from unauthenticated user'
  });
  
  const authenticatedLimiter = createRateLimiter({
    windowMs: options.authWindowMs || 15 * 60 * 1000, // 15 minutes default
    max: options.authMax || 100, // 100 requests default
    message: 'Too many requests from authenticated user'
  });
  
  // Return middleware that selects the appropriate limiter
  return (req, res, next) => {
    if (req.user) {
      authenticatedLimiter(req, res, next);
    } else {
      unauthenticatedLimiter(req, res, next);
    }
  };
};

/**
 * Set password last changed cookie for SPA security
 * Helps front-end detect if credentials have changed
 */
const setCredentialsCookie = async (req, res, next) => {
  if (!req.user) {
    return next();
  }
  
  try {
    // Get password last changed timestamp
    const result = await db.query(
      `SELECT 
         EXTRACT(EPOCH FROM last_password_change)::bigint as pwd_timestamp
       FROM users 
       WHERE id = $1`,
      [req.user.id]
    );
    
    if (result.rows.length > 0) {
      const timestamp = result.rows[0].pwd_timestamp || 0;
      
      // Set cookie with password change timestamp
      // This is used by the frontend to detect if credentials have changed
      res.cookie('creds_timestamp', timestamp, {
        httpOnly: false, // Accessible to JavaScript
        secure: config.COOKIE_SECURE,
        sameSite: config.COOKIE_SAME_SITE,
        domain: config.COOKIE_DOMAIN || undefined,
        maxAge: config.COOKIE_MAX_AGE
      });
    }
    
    next();
  } catch (error) {
    // Don't fail requests if setting cookie fails
    console.error('Error setting credentials cookie:', error);
    next();
  }
};

module.exports = {
  authenticate,
  requireAuth,
  optionalAuth,
  refreshToken,
  trackUserActivity,
  authBasedRateLimit,
  setCredentialsCookie,
  extractToken
};