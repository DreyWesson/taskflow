/**
 * Authentication Service
 * Handles the complete authentication pipeline, session management,
 * and security features.
 */

const userService = require('../user');
const roleService = require('../role');
const Token = require('../../models/Token');
const config = require('../../config');
const redis = require('../../db/redis');
const { ApiError } = require('../../utils/apiError');
const postgres = require('../../db/postgres');
const { v4: uuidv4 } = require('uuid');

// Logger (replace with actual logger when implemented)
const logger = console;

/**
 * Register a new user
 * @param {Object} userData - User registration data
 * @param {Object} context - Request context information
 * @returns {Promise<Object>} Registration result
 */
const register = async (userData, context = {}) => {
  try {
    // Validate registration data
    if (!userData.email || !userData.password) {
      throw new ApiError('Email and password are required', 400);
    }

    // Register the user without generating tokens initially
    const result = await userService.registerUser(userData, {
      generateTokens: false
    });

    // Record IP for security tracking
    await recordAuthActivity('registration', {
      userId: result.user.id,
      email: result.user.email,
      success: true,
      ipAddress: context.ip,
      userAgent: context.userAgent,
      device: context.device
    });

    return {
      user: result.user,
      requireEmailVerification: config.auth?.requireEmailVerification ?? true
    };
  } catch (error) {
    // Record failed registration attempt
    if (userData.email) {
      await recordAuthActivity('registration', {
        email: userData.email,
        success: false,
        error: error.message,
        ipAddress: context.ip,
        userAgent: context.userAgent
      });
    }

    if (error instanceof ApiError) {
      throw error;
    }
    logger.error('Registration error:', error);
    throw new ApiError('Registration failed', 500);
  }
};

/**
 * Authenticate a user and generate tokens
 * @param {Object} credentials - Login credentials
 * @param {Object} context - Request context information
 * @returns {Promise<Object>} Authentication result
 */
const login = async (credentials, context = {}) => {
  try {
    // Validate credentials
    if (!credentials.email || !credentials.password) {
      throw new ApiError('Email and password are required', 400);
    }

    // Check if email needs to be verified
    if (config.auth?.requireEmailVerification) {
      // Get user without authenticating
      const user = await userService.getUserByEmail(credentials.email)
        .catch(() => null); // Suppress error if user not found

      if (user && !user.isEmailVerified) {
        // Record failed login attempt for security tracking
        await recordAuthActivity('login', {
          userId: user.id,
          email: user.email,
          success: false,
          reason: 'EMAIL_NOT_VERIFIED',
          ipAddress: context.ip,
          userAgent: context.userAgent
        });

        throw new ApiError('Email not verified', 403, 'EMAIL_NOT_VERIFIED');
      }
    }

    // Check rate limiting
    await checkLoginRateLimit(credentials.email, context.ip);

    // Authenticate the user
    const authResult = await userService.authenticateUser(
      credentials.email,
      credentials.password,
      {
        ip: context.ip,
        userAgent: context.userAgent,
        device: context.device
      }
    );

    // Record successful login
    await recordAuthActivity('login', {
      userId: authResult.user.id,
      email: authResult.user.email,
      success: true,
      mfaRequired: authResult.requiresMfa,
      ipAddress: context.ip,
      userAgent: context.userAgent,
      device: context.device
    });

    // Create session if MFA not required
    if (!authResult.requiresMfa && authResult.tokens) {
      await createSession(
        authResult.user.id,
        authResult.tokens.refreshToken,
        context
      );
    }

    return authResult;
  } catch (error) {
    // Record failed login attempt
    if (credentials.email) {
      await recordAuthActivity('login', {
        email: credentials.email,
        success: false,
        error: error.message,
        ipAddress: context.ip,
        userAgent: context.userAgent
      });
    }

    if (error instanceof ApiError) {
      throw error;
    }
    logger.error('Login error:', error);
    throw new ApiError('Authentication failed', 500);
  }
};

/**
 * Verify MFA token during login
 * @param {string} userId - User ID
 * @param {string} token - MFA token
 * @param {Object} context - Request context information
 * @returns {Promise<Object>} Authentication result with tokens
 */
const verifyMfa = async (userId, token, context = {}) => {
  try {
    // Verify MFA token
    const result = await userService.verifyMfaLogin(userId, token, {
      ip: context.ip,
      userAgent: context.userAgent,
      device: context.device
    });

    // Record successful MFA verification
    await recordAuthActivity('mfa_verification', {
      userId,
      success: true,
      method: 'totp',
      ipAddress: context.ip,
      userAgent: context.userAgent
    });

    // Create session
    await createSession(
      userId,
      result.tokens.refreshToken,
      context
    );

    return result;
  } catch (error) {
    // Record failed MFA attempt
    await recordAuthActivity('mfa_verification', {
      userId,
      success: false,
      method: 'totp',
      error: error.message,
      ipAddress: context.ip,
      userAgent: context.userAgent
    });

    if (error instanceof ApiError) {
      throw error;
    }
    logger.error('MFA verification error:', error);
    throw new ApiError('MFA verification failed', 500);
  }
};

/**
 * Verify MFA backup code during login
 * @param {string} userId - User ID
 * @param {string} backupCode - Backup code
 * @param {Object} context - Request context information
 * @returns {Promise<Object>} Authentication result with tokens
 */
const verifyBackupCode = async (userId, backupCode, context = {}) => {
  try {
    // Verify backup code
    const result = await userService.verifyBackupCodeLogin(userId, backupCode, {
      ip: context.ip,
      userAgent: context.userAgent,
      device: context.device
    });

    // Record successful backup code usage
    await recordAuthActivity('mfa_verification', {
      userId,
      success: true,
      method: 'backup_code',
      ipAddress: context.ip,
      userAgent: context.userAgent
    });

    // Create session
    await createSession(
      userId,
      result.tokens.refreshToken,
      context
    );

    return result;
  } catch (error) {
    // Record failed backup code attempt
    await recordAuthActivity('mfa_verification', {
      userId,
      success: false,
      method: 'backup_code',
      error: error.message,
      ipAddress: context.ip,
      userAgent: context.userAgent
    });

    if (error instanceof ApiError) {
      throw error;
    }
    logger.error('Backup code verification error:', error);
    throw new ApiError('Backup code verification failed', 500);
  }
};

/**
 * Refresh access token
 * @param {string} refreshToken - Refresh token
 * @param {Object} context - Request context information
 * @returns {Promise<Object>} New tokens
 */
const refreshToken = async (refreshToken, context = {}) => {
  try {
    // Refresh the tokens
    const tokens = await userService.refreshTokens(refreshToken, {
      ip: context.ip,
      userAgent: context.userAgent,
      device: context.device
    });

    // Extract user ID from refresh token
    const decodedRefresh = Token.verifyToken(refreshToken, config.jwt.refreshTokenSecret, {
      ignoreExpiration: true
    });

    // Record token refresh
    if (decodedRefresh && decodedRefresh.sub) {
      await recordAuthActivity('token_refresh', {
        userId: decodedRefresh.sub,
        success: true,
        ipAddress: context.ip,
        userAgent: context.userAgent
      });

      // Update session last activity
      await updateSessionActivity(decodedRefresh.sub, refreshToken, context);
    }

    return tokens;
  } catch (error) {
    // Extract user ID from refresh token if possible
    let userId = null;
    try {
      const decodedRefresh = Token.verifyToken(refreshToken, config.jwt.refreshTokenSecret, {
        ignoreExpiration: true
      });
      userId = decodedRefresh.sub;
    } catch (e) {
      // Ignore token verification errors
    }

    // Record failed refresh attempt
    await recordAuthActivity('token_refresh', {
      userId,
      success: false,
      error: error.message,
      ipAddress: context.ip,
      userAgent: context.userAgent
    });

    if (error instanceof ApiError) {
      throw error;
    }
    logger.error('Token refresh error:', error);
    throw new ApiError('Failed to refresh token', 500);
  }
};

/**
 * Logout user
 * @param {string} userId - User ID
 * @param {string} refreshToken - Refresh token
 * @param {boolean} allDevices - Whether to logout from all devices
 * @param {Object} context - Request context information
 * @returns {Promise<boolean>} Success status
 */
const logout = async (userId, refreshToken, allDevices = false, context = {}) => {
  try {
    // Logout the user
    const success = await userService.logoutUser(userId, refreshToken, allDevices);

    // End session(s)
    if (allDevices) {
      await endAllSessions(userId);
    } else if (refreshToken) {
      await endSession(userId, refreshToken);
    }

    // Record logout
    await recordAuthActivity('logout', {
      userId,
      success: true,
      allDevices,
      ipAddress: context.ip,
      userAgent: context.userAgent
    });

    return success;
  } catch (error) {
    // Record failed logout
    await recordAuthActivity('logout', {
      userId,
      success: false,
      error: error.message,
      ipAddress: context.ip,
      userAgent: context.userAgent
    });

    logger.error(`Logout error for user ${userId}:`, error);
    return false;
  }
};

/**
 * Create a new session
 * @param {string} userId - User ID
 * @param {string} refreshToken - Refresh token
 * @param {Object} context - Session context
 * @returns {Promise<string>} Session ID
 */
const createSession = async (userId, refreshToken, context = {}) => {
  try {
    // Extract token ID from refresh token
    const decoded = Token.verifyToken(refreshToken, config.jwt.refreshTokenSecret, {
      ignoreExpiration: true
    });

    if (!decoded || !decoded.jti) {
      logger.error('Failed to extract token ID from refresh token');
      return null;
    }

    const sessionId = uuidv4();
    const tokenId = decoded.jti;

    // Store session information
    await postgres.query(
      `INSERT INTO user_sessions (
         id, user_id, token_id, ip_address, user_agent,
         device_info, last_activity, expires_at
       ) VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW() + INTERVAL '${config.auth?.sessionExpiryDays || 30} days')`,
      [
        sessionId,
        userId,
        tokenId,
        context.ip,
        context.userAgent,
        JSON.stringify(context.device || {})
      ]
    );

    return sessionId;
  } catch (error) {
    logger.error(`Error creating session for user ${userId}:`, error);
    return null;
  }
};

/**
 * End a specific session
 * @param {string} userId - User ID
 * @param {string} refreshToken - Refresh token
 * @returns {Promise<boolean>} Success status
 */
const endSession = async (userId, refreshToken) => {
  try {
    // Extract token ID from refresh token
    const decoded = Token.verifyToken(refreshToken, config.jwt.refreshTokenSecret, {
      ignoreExpiration: true
    });

    if (!decoded || !decoded.jti) {
      return false;
    }

    const tokenId = decoded.jti;

    // Remove session
    await postgres.query(
      'DELETE FROM user_sessions WHERE user_id = $1 AND token_id = $2',
      [userId, tokenId]
    );

    return true;
  } catch (error) {
    logger.error(`Error ending session for user ${userId}:`, error);
    return false;
  }
};

/**
 * End all sessions for a user
 * @param {string} userId - User ID
 * @returns {Promise<boolean>} Success status
 */
const endAllSessions = async (userId) => {
  try {
    // Remove all sessions
    await postgres.query(
      'DELETE FROM user_sessions WHERE user_id = $1',
      [userId]
    );

    return true;
  } catch (error) {
    logger.error(`Error ending all sessions for user ${userId}:`, error);
    return false;
  }
};

/**
 * Update session last activity timestamp
 * @param {string} userId - User ID
 * @param {string} refreshToken - Refresh token
 * @param {Object} context - Session context
 * @returns {Promise<boolean>} Success status
 */
const updateSessionActivity = async (userId, refreshToken, context = {}) => {
  try {
    // Extract token ID from refresh token
    const decoded = Token.verifyToken(refreshToken, config.jwt.refreshTokenSecret, {
      ignoreExpiration: true
    });

    if (!decoded || !decoded.jti) {
      return false;
    }

    const tokenId = decoded.jti;

    // Update session
    await postgres.query(
      `UPDATE user_sessions 
       SET last_activity = NOW(),
           ip_address = $1,
           user_agent = $2,
           device_info = $3
       WHERE user_id = $4 AND token_id = $5`,
      [
        context.ip,
        context.userAgent,
        JSON.stringify(context.device || {}),
        userId,
        tokenId
      ]
    );

    return true;
  } catch (error) {
    logger.error(`Error updating session activity for user ${userId}:`, error);
    return false;
  }
};

/**
 * Get active sessions for a user
 * @param {string} userId - User ID
 * @returns {Promise<Array>} Active sessions
 */
const getActiveSessions = async (userId) => {
  try {
    // Get active sessions
    const sessions = await postgres.queryMany(
      `SELECT id, ip_address, user_agent, device_info, 
              last_activity, created_at, expires_at
       FROM user_sessions
       WHERE user_id = $1 AND expires_at > NOW()
       ORDER BY last_activity DESC`,
      [userId]
    );

    return sessions.map(session => ({
      id: session.id,
      ipAddress: session.ip_address,
      userAgent: session.user_agent,
      device: session.device_info,
      lastActivity: session.last_activity,
      createdAt: session.created_at,
      expiresAt: session.expires_at
    }));
  } catch (error) {
    logger.error(`Error getting active sessions for user ${userId}:`, error);
    throw new ApiError('Failed to get active sessions', 500);
  }
};

/**
 * Terminate a specific session
 * @param {string} userId - User ID
 * @param {string} sessionId - Session ID
 * @returns {Promise<boolean>} Success status
 */
const terminateSession = async (userId, sessionId) => {
  try {
    // Verify session belongs to user
    const session = await postgres.queryOne(
      'SELECT token_id FROM user_sessions WHERE id = $1 AND user_id = $2',
      [sessionId, userId]
    );

    if (!session) {
      throw new ApiError('Session not found', 404);
    }

    // Revoke the refresh token
    if (session.token_id) {
      await Token.revokeRefreshToken(session.token_id, {
        reason: 'Session terminated by user'
      });
    }

    // Delete the session
    await postgres.query(
      'DELETE FROM user_sessions WHERE id = $1',
      [sessionId]
    );

    return true;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error terminating session ${sessionId} for user ${userId}:`, error);
    throw new ApiError('Failed to terminate session', 500);
  }
};

/**
 * Record authentication activity for audit and security
 * @param {string} activity - Activity type
 * @param {Object} details - Activity details
 * @returns {Promise<boolean>} Success status
 */
const recordAuthActivity = async (activity, details = {}) => {
  try {
    await postgres.query(
      `INSERT INTO auth_activities (
         id, activity_type, user_id, email, success,
         ip_address, user_agent, details, created_at
       ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW())`,
      [
        uuidv4(),
        activity,
        details.userId || null,
        details.email || null,
        details.success || false,
        details.ipAddress || null,
        details.userAgent || null,
        JSON.stringify({
          ...details,
          userId: undefined,
          email: undefined,
          success: undefined,
          ipAddress: undefined,
          userAgent: undefined
        })
      ]
    );

    return true;
  } catch (error) {
    logger.error('Error recording auth activity:', error);
    return false;
  }
};

/**
 * Check login rate limiting
 * @param {string} email - User email
 * @param {string} ipAddress - IP address
 * @returns {Promise<void>}
 * @throws {ApiError} If rate limit exceeded
 */
const checkLoginRateLimit = async (email, ipAddress) => {
  // Skip in development if configured
  if (config.server.isDevelopment && !config.security.rateLimit.enabledInDevelopment) {
    return;
  }

  if (!redis.isConnected && !redis.isFallbackActive) {
    // Can't enforce rate limit without Redis
    logger.warn('Rate limiting skipped: Redis not available');
    return;
  }

  try {
    const now = Date.now();
    const emailKey = `ratelimit:login:email:${email}`;
    const ipKey = `ratelimit:login:ip:${ipAddress}`;

    // Check email-based rate limit
    const emailHits = await redis.increment(emailKey, 1, config.security.rateLimit.loginWindow / 1000);

    if (emailHits > config.security.rateLimit.loginMax) {
      throw new ApiError(
        'Too many login attempts. Please try again later.',
        429,
        'RATE_LIMIT_EXCEEDED'
      );
    }

    // Check IP-based rate limit
    const ipHits = await redis.increment(ipKey, 1, config.security.rateLimit.loginWindow / 1000);

    if (ipHits > config.security.rateLimit.loginMax * 2) { // Higher threshold for IP
      throw new ApiError(
        'Too many login attempts from this IP. Please try again later.',
        429,
        'RATE_LIMIT_EXCEEDED'
      );
    }
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    // Log error but continue if rate limiting fails
    logger.error('Rate limiting error:', error);
  }
};

/**
 * Get security events for a user
 * @param {string} userId - User ID
 * @param {Object} options - Query options
 * @returns {Promise<Array>} Security events
 */
const getSecurityEvents = async (userId, options = {}) => {
  try {
    // Default options
    const limit = Math.min(options.limit || 50, 100);
    const offset = options.offset || 0;

    // Get security events
    const events = await postgres.queryMany(
      `SELECT id, activity_type, ip_address, user_agent, 
              success, details, created_at
       FROM auth_activities
       WHERE user_id = $1
       ORDER BY created_at DESC
       LIMIT $2 OFFSET $3`,
      [userId, limit, offset]
    );

    return events;
  } catch (error) {
    logger.error(`Error getting security events for user ${userId}:`, error);
    throw new ApiError('Failed to get security events', 500);
  }
};

/**
 * Get authenticated user from token
 * @param {string} token - Access token
 * @returns {Promise<Object>} User data
 */
const getUserFromToken = async (token) => {
  try {
    // Verify token
    const decoded = Token.verifyToken(token, config.jwt.accessTokenSecret);

    // Check if token is blacklisted
    const isBlacklisted = await Token.isTokenBlacklisted(token, decoded.sub);
    if (isBlacklisted) {
      throw new ApiError('Token has been revoked', 401);
    }

    // Get user
    const user = await userService.getUserById(decoded.sub);

    // Ensure user is active
    if (!user.isActive) {
      throw new ApiError('User account is inactive', 403);
    }

    return user;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    // Handle JWT errors
    if (error.name === 'TokenExpiredError') {
      throw new ApiError('Token has expired', 401, 'TOKEN_EXPIRED');
    } else if (error.name === 'JsonWebTokenError') {
      throw new ApiError('Invalid token', 401, 'INVALID_TOKEN');
    }

    logger.error('Error getting user from token:', error);
    throw new ApiError('Authentication failed', 500);
  }
};

/**
 * Check if a token is valid
 * @param {string} token - Access token
 * @returns {Promise<boolean>} True if token is valid
 */
const isValidToken = async (token) => {
  try {
    await getUserFromToken(token);
    return true;
  } catch (error) {
    return false;
  }
};

/**
 * Check if user has permission
 * @param {string} userId - User ID
 * @param {string} permission - Permission to check
 * @returns {Promise<boolean>} True if user has permission
 */
const hasPermission = async (userId, permission) => {
  try {
    // Get user
    const user = await userService.getUserById(userId);

    // Check permission
    return await roleService.checkUserPermission(user, permission);
  } catch (error) {
    logger.error(`Error checking permission for user ${userId}:`, error);
    return false;
  }
};

/**
 * Clean up expired sessions
 * @returns {Promise<number>} Number of removed sessions
 */
const cleanupExpiredSessions = async () => {
  try {
    const result = await postgres.query(
      'DELETE FROM user_sessions WHERE expires_at < NOW() RETURNING id'
    );

    return result.rowCount || 0;
  } catch (error) {
    logger.error('Error cleaning up expired sessions:', error);
    return 0;
  }
};

module.exports = {
  // Authentication
  register,
  login,
  verifyMfa,
  verifyBackupCode,
  refreshToken,
  logout,

  // Session Management
  getActiveSessions,
  terminateSession,
  cleanupExpiredSessions,

  // Security
  getSecurityEvents,
  recordAuthActivity,

  // Token Management
  getUserFromToken,
  isValidToken,

  // Authorization
  hasPermission
};