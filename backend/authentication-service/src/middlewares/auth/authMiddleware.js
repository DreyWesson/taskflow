/**
 * Authentication Middleware
 * Handles JWT token verification, user data attachment, and session management
 */

const jwt = require('jsonwebtoken');
const { ApiError } = require('../../utils/apiError');
const config = require('../../config');
const redis = require('../../db/redis');

// Logger (replace with actual logger when implemented)
const logger = console;

// Will be initialized later with the actual user service
let userService = null;

/**
 * Set the user service for user data retrieval
 * @param {Object} service - User service implementation
 */
const setUserService = (service) => {
  userService = service;
};

/**
 * Extract JWT token from request
 * @param {Object} req - Express request object
 * @returns {string|null} Extracted token or null
 */
const extractToken = (req) => {
  // Check Authorization header first
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }
  
  // Check cookies if available
  if (req.cookies && req.cookies[config.cookies.accessTokenName]) {
    return req.cookies[config.cookies.accessTokenName];
  }
  
  // Check query parameter (less secure)
  if (req.query && req.query.token) {
    return req.query.token;
  }
  
  // No token found
  return null;
};

/**
 * Verify and decode JWT token
 * @param {string} token - JWT token to verify
 * @param {string} secret - Secret to use for verification
 * @returns {Object} Decoded token payload
 * @throws {Error} If token is invalid or expired
 */
const verifyToken = (token, secret) => {
  try {
    return jwt.verify(token, secret, {
      issuer: config.jwt.issuer,
      audience: config.jwt.audience,
      algorithms: [config.jwt.algorithm]
    });
  } catch (error) {
    // Rethrow with more context
    if (error.name === 'TokenExpiredError') {
      throw new Error('Token has expired');
    } else if (error.name === 'JsonWebTokenError') {
      throw new Error(`Invalid token: ${error.message}`);
    } else {
      throw error;
    }
  }
};

/**
 * Check if a token is blacklisted
 * @param {string} token - Token to check
 * @param {string} userId - User ID associated with the token
 * @returns {Promise<boolean>} True if token is blacklisted
 */
const isTokenBlacklisted = async (token, userId) => {
  // If Redis is not available, assume token is valid
  if (!redis.isConnected && !redis.isFallbackActive) {
    return false;
  }
  
  try {
    // Check if token is in the blacklist
    const blacklisted = await redis.exists(`auth:blacklist:${userId}:${token}`);
    return blacklisted;
  } catch (error) {
    logger.error('Error checking token blacklist:', error);
    // Fail open or closed based on environment
    return config.server.isProduction;
  }
};

/**
 * Retrieve user data from database or cache
 * @param {string} userId - User ID to retrieve
 * @returns {Promise<Object>} User data
 */
const getUserData = async (userId) => {
  // If user service not set, we can't fetch user data
  if (!userService) {
    throw new Error('User service not initialized');
  }
  
  try {
    // Try to get from cache first
    let userData = null;
    
    if (redis.isConnected || redis.isFallbackActive) {
      userData = await redis.get(`auth:user:${userId}`);
    }
    
    // If not in cache, fetch from database
    if (!userData) {
      userData = await userService.getUserById(userId);
      
      // Cache the result
      if (userData && (redis.isConnected || redis.isFallbackActive)) {
        await redis.set(`auth:user:${userId}`, userData, config.redis.ttl.session);
      }
    }
    
    return userData;
  } catch (error) {
    logger.error(`Error fetching user data for ID ${userId}:`, error);
    throw error;
  }
};

/**
 * Record user activity for session management
 * @param {string} userId - User ID
 * @param {string} sessionId - Session ID
 * @returns {Promise<void>}
 */
const recordActivity = async (userId, sessionId) => {
  if (!redis.isConnected && !redis.isFallbackActive) {
    return;
  }
  
  try {
    const now = Date.now();
    
    // Update last activity timestamp
    await redis.set(`auth:activity:${userId}:${sessionId}`, { 
      timestamp: now,
      lastIp: req.ip,
      userAgent: req.get('User-Agent')
    }, config.redis.ttl.session);
    
    // Update session list for this user
    await redis.set(`auth:sessions:${userId}:${sessionId}`, {
      timestamp: now,
      active: true
    }, config.redis.ttl.session);
  } catch (error) {
    logger.error('Error recording user activity:', error);
  }
};

/**
 * Generate new access token from refresh token
 * @param {string} refreshToken - Refresh token
 * @returns {Promise<Object>} New tokens and user data
 */
const refreshTokens = async (refreshToken) => {
  try {
    // Verify refresh token
    const decoded = verifyToken(refreshToken, config.jwt.refreshTokenSecret);
    
    // Check if refresh token is blacklisted
    const isBlacklisted = await isTokenBlacklisted(refreshToken, decoded.sub);
    if (isBlacklisted) {
      throw new Error('Refresh token has been revoked');
    }
    
    // Get user data
    const userData = await getUserData(decoded.sub);
    if (!userData) {
      throw new Error('User not found');
    }
    
    if (!userData.isActive) {
      throw new Error('User account is inactive');
    }
    
    // Generate new tokens
    const accessToken = jwt.sign(
      {
        sub: userData.id,
        email: userData.email,
        ...(config.jwt.includeRoles && { roles: userData.roles || [] }),
        ...(config.jwt.includePermissions && { permissions: userData.permissions || [] })
      },
      config.jwt.accessTokenSecret,
      {
        expiresIn: config.jwt.accessTokenExpiry,
        issuer: config.jwt.issuer,
        audience: config.jwt.audience,
        algorithm: config.jwt.algorithm
      }
    );
    
    // Return new tokens and user data
    return {
      accessToken,
      refreshToken, // Refresh token is still valid
      user: userData
    };
  } catch (error) {
    logger.error('Error refreshing tokens:', error);
    throw error;
  }
};

/**
 * Required authentication middleware
 * @returns {Function} Express middleware
 */
const requireAuth = () => {
  return async (req, res, next) => {
    try {
      // Extract the token
      const token = extractToken(req);
      
      if (!token) {
        return next(ApiError.unauthorized('Authentication required'));
      }
      
      // Verify the token
      const decoded = verifyToken(token, config.jwt.accessTokenSecret);
      
      // Check if token is blacklisted
      const isBlacklisted = await isTokenBlacklisted(token, decoded.sub);
      if (isBlacklisted) {
        return next(ApiError.unauthorized('Token has been revoked'));
      }
      
      // Get user data
      const userData = await getUserData(decoded.sub);
      if (!userData) {
        return next(ApiError.unauthorized('User not found'));
      }
      
      if (!userData.isActive) {
        return next(ApiError.unauthorized('User account is inactive'));
      }
      
      // Attach user data to request
      req.user = userData;
      req.token = token;
      req.tokenData = decoded;
      
      // If session tracking is enabled, record activity
      if (req.session && req.session.id) {
        recordActivity(userData.id, req.session.id).catch(err => 
          logger.error('Failed to record user activity:', err)
        );
      }
      
      next();
    } catch (error) {
      logger.error('Authentication error:', error);
      
      if (error.message === 'Token has expired') {
        return next(ApiError.unauthorized('Token has expired', { expired: true }));
      } else {
        return next(ApiError.unauthorized('Invalid authentication token'));
      }
    }
  };
};

/**
 * Optional authentication middleware
 * Authenticates the user if token is present, but doesn't require it
 * @returns {Function} Express middleware
 */
const optionalAuth = () => {
  return async (req, res, next) => {
    try {
      // Extract the token
      const token = extractToken(req);
      
      // Skip if no token
      if (!token) {
        return next();
      }
      
      // Verify the token
      const decoded = verifyToken(token, config.jwt.accessTokenSecret);
      
      // Check if token is blacklisted
      const isBlacklisted = await isTokenBlacklisted(token, decoded.sub);
      if (isBlacklisted) {
        return next();
      }
      
      // Get user data
      const userData = await getUserData(decoded.sub);
      if (!userData || !userData.isActive) {
        return next();
      }
      
      // Attach user data to request
      req.user = userData;
      req.token = token;
      req.tokenData = decoded;
      
      // If session tracking is enabled, record activity
      if (req.session && req.session.id) {
        recordActivity(userData.id, req.session.id).catch(err => 
          logger.error('Failed to record user activity:', err)
        );
      }
      
      next();
    } catch (error) {
      // Any errors mean we just continue without authentication
      next();
    }
  };
};

/**
 * Middleware to refresh token if the access token is expired
 * @returns {Function} Express middleware
 */
const tokenRefresher = () => {
  return async (req, res, next) => {
    try {
      // Extract the tokens
      const accessToken = extractToken(req);
      const refreshToken = req.cookies?.[config.cookies.refreshTokenName];
      
      // Skip if no tokens
      if (!accessToken || !refreshToken) {
        return next();
      }
      
      try {
        // Try to verify the access token
        verifyToken(accessToken, config.jwt.accessTokenSecret);
        
        // Token is valid, continue
        return next();
      } catch (error) {
        // Only refresh if token is expired
        if (error.message !== 'Token has expired') {
          return next();
        }
        
        // Refresh the tokens
        const { accessToken: newAccessToken, user } = await refreshTokens(refreshToken);
        
        // Set new access token in cookie
        res.cookie(config.cookies.accessTokenName, newAccessToken, {
          httpOnly: config.cookies.httpOnly,
          secure: config.cookies.secure,
          sameSite: config.cookies.sameSite,
          maxAge: config.cookies.maxAge
        });
        
        // Attach user data to request
        req.user = user;
        req.token = newAccessToken;
        
        // Parse the new token
        req.tokenData = jwt.decode(newAccessToken);
        
        // Continue with the request
        next();
      }
    } catch (error) {
      // Any refresh errors mean we just continue without refreshing
      // This will likely result in 401 from the requireAuth middleware
      next();
    }
  };
};

/**
 * Middleware to ensure email is verified
 * @returns {Function} Express middleware
 */
const requireVerifiedEmail = () => {
  return (req, res, next) => {
    if (!req.user) {
      return next(ApiError.unauthorized('Authentication required'));
    }
    
    if (!req.user.isEmailVerified) {
      return next(ApiError.forbidden('Email verification required'));
    }
    
    next();
  };
};

/**
 * Middleware to check for multi-factor authentication
 * @returns {Function} Express middleware
 */
const requireMFA = () => {
  return (req, res, next) => {
    if (!config.security.mfa.enabled) {
      return next();
    }
    
    if (!req.user) {
      return next(ApiError.unauthorized('Authentication required'));
    }
    
    if (req.user.mfaEnabled && !req.session?.mfaVerified) {
      return next(ApiError.forbidden('MFA verification required', {
        mfaRequired: true
      }));
    }
    
    next();
  };
};

/**
 * Middleware to attach session information
 * @returns {Function} Express middleware
 */
const sessionInfo = () => {
  return async (req, res, next) => {
    if (!req.user || !req.session) {
      return next();
    }
    
    try {
      // Get active sessions for user
      if (redis.isConnected || redis.isFallbackActive) {
        const sessionPattern = `auth:sessions:${req.user.id}:*`;
        const sessions = await redis.client.keys(sessionPattern);
        
        // Attach session count to user object
        req.user.activeSessions = sessions.length || 1;
        
        // Attach current session ID
        req.user.currentSessionId = req.session.id;
      }
      
      next();
    } catch (error) {
      logger.error('Error retrieving session info:', error);
      next();
    }
  };
};

/**
 * Revoke a specific token
 * @param {string} token - Token to revoke
 * @param {string} userId - User ID associated with the token
 * @param {string} type - Token type ('access' or 'refresh')
 * @returns {Promise<boolean>} True if revoked successfully
 */
const revokeToken = async (token, userId, type = 'access') => {
  if (!redis.isConnected && !redis.isFallbackActive) {
    return false;
  }
  
  try {
    // Decode token to get expiration
    const decoded = jwt.decode(token);
    
    if (!decoded || !decoded.exp) {
      return false;
    }
    
    // Calculate TTL in seconds
    const now = Math.floor(Date.now() / 1000);
    const ttl = Math.max(0, decoded.exp - now);
    
    // Add to blacklist with same expiry as token
    await redis.set(
      `auth:blacklist:${userId}:${token}`,
      { type, revokedAt: now },
      ttl
    );
    
    return true;
  } catch (error) {
    logger.error('Error revoking token:', error);
    return false;
  }
};

/**
 * Revoke all tokens for a user
 * @param {string} userId - User ID
 * @returns {Promise<boolean>} True if operation was successful
 */
const revokeAllUserTokens = async (userId) => {
  if (!redis.isConnected && !redis.isFallbackActive) {
    return false;
  }
  
  try {
    // Set a flag that all tokens before this time are invalid
    const timestamp = Date.now();
    
    await redis.set(
      `auth:user:${userId}:tokens_invalidated_at`,
      { timestamp },
      config.redis.ttl.session
    );
    
    // Clear user data cache to force refresh
    await redis.del(`auth:user:${userId}`);
    
    return true;
  } catch (error) {
    logger.error('Error revoking all user tokens:', error);
    return false;
  }
};

module.exports = {
  setUserService,
  extractToken,
  verifyToken,
  isTokenBlacklisted,
  getUserData,
  recordActivity,
  refreshTokens,
  requireAuth,
  optionalAuth,
  tokenRefresher,
  requireVerifiedEmail,
  requireMFA,
  sessionInfo,
  revokeToken,
  revokeAllUserTokens
};