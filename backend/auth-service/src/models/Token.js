/**
 * Token Model
 * Handles JWT token generation, validation, and management
 */

const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { v4: uuidv4 } = require('uuid');
const config = require('../config');
const redis = require('../db/redis');
const postgres = require('../db/postgres');

// Logger (replace with actual logger when implemented)
const logger = console;

/**
 * Generate a JWT access token
 * @param {Object} user - User object
 * @param {Object} options - Token options
 * @returns {string} JWT access token
 */
const generateAccessToken = (user, options = {}) => {
  if (!user || !user.id) {
    throw new Error('User is required to generate token');
  }

  // Default options
  const opts = {
    includePermissions: config.jwt.includePermissions,
    includeRoles: config.jwt.includeRoles,
    expiresIn: config.jwt.accessTokenExpiry,
    ...options
  };

  // Create token payload
  const payload = {
    sub: user.id,
    email: user.email
  };

  // Include roles if requested and available
  if (opts.includeRoles && user.roles) {
    payload.roles = Array.isArray(user.roles) ? user.roles : [];
  }

  // Include permissions if requested and available
  if (opts.includePermissions && user.permissions) {
    payload.permissions = Array.isArray(user.permissions) ? user.permissions : [];
  }

  // Additional claims
  if (options.additionalClaims) {
    Object.assign(payload, options.additionalClaims);
  }

  // Sign the token
  return jwt.sign(
    payload,
    config.jwt.accessTokenSecret,
    {
      expiresIn: opts.expiresIn,
      issuer: config.jwt.issuer,
      audience: config.jwt.audience,
      algorithm: config.jwt.algorithm
    }
  );
};

/**
 * Generate a JWT refresh token and store it in the database
 * @param {Object} user - User object
 * @param {Object} options - Token options
 * @returns {Promise<{token: string, id: string}>} Refresh token and ID
 */
const generateRefreshToken = async (user, options = {}) => {
  if (!user || !user.id) {
    throw new Error('User is required to generate refresh token');
  }

  // Default options
  const opts = {
    expiresIn: config.jwt.refreshTokenExpiry,
    deviceInfo: null,
    ipAddress: null,
    ...options
  };

  // Create a unique token ID
  const tokenId = uuidv4();

  // Create token payload
  const payload = {
    sub: user.id,
    jti: tokenId, // JWT ID claim for token identification
    type: 'refresh'
  };

  // Sign the token
  const token = jwt.sign(
    payload,
    config.jwt.refreshTokenSecret,
    {
      expiresIn: opts.expiresIn,
      issuer: config.jwt.issuer,
      audience: config.jwt.audience,
      algorithm: config.jwt.algorithm
    }
  );

  // Calculate the expiry date
  const decoded = jwt.decode(token);
  const expiresAt = new Date(decoded.exp * 1000);

  // Store the token in the database
  const tokenRecord = {
    id: tokenId,
    userId: user.id,
    token: config.server.isProduction ? crypto.createHash('sha256').update(token).digest('hex') : token,
    expiresAt,
    isRevoked: false,
    createdByIp: opts.ipAddress,
    deviceInfo: opts.deviceInfo ? JSON.stringify(opts.deviceInfo) : null
  };

  // Insert token into database
  await postgres.query(
    `INSERT INTO refresh_tokens (
      id, user_id, token, expires_at, is_revoked, created_by_ip, device_info
    ) VALUES ($1, $2, $3, $4, $5, $6, $7)`,
    [
      tokenRecord.id,
      tokenRecord.userId,
      tokenRecord.token,
      tokenRecord.expiresAt,
      tokenRecord.isRevoked,
      tokenRecord.createdByIp,
      tokenRecord.deviceInfo
    ]
  );

  return {
    token,
    id: tokenId
  };
};

/**
 * Verify a JWT token
 * @param {string} token - Token to verify
 * @param {string} secret - Secret to use for verification
 * @param {Object} options - Verification options
 * @returns {Object} Decoded token payload
 */
const verifyToken = (token, secret, options = {}) => {
  const opts = {
    ignoreExpiration: false,
    ...options
  };

  return jwt.verify(token, secret, {
    issuer: config.jwt.issuer,
    audience: config.jwt.audience,
    algorithms: [config.jwt.algorithm],
    ignoreExpiration: opts.ignoreExpiration
  });
};

/**
 * Check if a token is blacklisted
 * @param {string} token - Token to check
 * @param {string} userId - User ID associated with the token
 * @returns {Promise<boolean>} True if token is blacklisted
 */
const isTokenBlacklisted = async (token, userId) => {
  if (!redis.isConnected && !redis.isFallbackActive) {
    // Fall back to database check if Redis is not available
    return isTokenRevokedInDB(token);
  }

  try {
    // Get token fingerprint
    const tokenHash = getTokenHash(token);
    
    // Check if token is in the blacklist
    const blacklisted = await redis.exists(`auth:blacklist:${userId}:${tokenHash}`);
    return blacklisted;
  } catch (error) {
    logger.error('Error checking token blacklist:', error);
    // Fail open or closed based on environment
    return config.server.isProduction;
  }
};

/**
 * Check if a refresh token is revoked in the database
 * @param {string} token - Token to check
 * @returns {Promise<boolean>} True if token is revoked
 */
const isTokenRevokedInDB = async (token) => {
  try {
    // Get token ID from JWT
    const decoded = jwt.decode(token);
    if (!decoded || !decoded.jti) {
      return true; // If we can't verify, assume revoked
    }

    // Get token from database
    const tokenRecord = await postgres.queryOne(
      'SELECT is_revoked FROM refresh_tokens WHERE id = $1',
      [decoded.jti]
    );

    // If token not found or is revoked, return true
    return !tokenRecord || tokenRecord.is_revoked;
  } catch (error) {
    logger.error('Error checking token revocation in DB:', error);
    return true; // Fail closed - if we can't verify, assume revoked
  }
};

/**
 * Revoke a refresh token
 * @param {string} tokenId - Token ID to revoke
 * @param {Object} options - Revocation options
 * @returns {Promise<boolean>} True if revoked successfully
 */
const revokeRefreshToken = async (tokenId, options = {}) => {
  const opts = {
    reason: 'User logout',
    revokedByIp: null,
    revokeAll: false,
    userId: null,
    ...options
  };

  try {
    // Start a transaction to ensure data consistency
    return await postgres.transaction(async (client) => {
      if (opts.revokeAll && opts.userId) {
        // Revoke all tokens for this user
        await client.query(
          `UPDATE refresh_tokens 
           SET is_revoked = true, 
               revoked_at = NOW(), 
               revoked_by_ip = $1, 
               revocation_reason = $2
           WHERE user_id = $3 AND is_revoked = false`,
          [opts.revokedByIp, opts.reason, opts.userId]
        );

        // Blacklist all tokens in Redis if available
        if (redis.isConnected || redis.isFallbackActive) {
          await redis.set(
            `auth:user:${opts.userId}:tokens_invalidated_at`,
            { timestamp: Date.now() },
            config.redis.ttl.session
          );
        }

        return true;
      } else if (tokenId) {
        // Get token to revoke
        const tokenRecord = await client.queryOne(
          'SELECT user_id, token FROM refresh_tokens WHERE id = $1',
          [tokenId]
        );

        if (!tokenRecord) {
          return false; // Token not found
        }

        // Revoke the specific token
        await client.query(
          `UPDATE refresh_tokens 
           SET is_revoked = true, 
               revoked_at = NOW(), 
               revoked_by_ip = $1, 
               revocation_reason = $2
           WHERE id = $3`,
          [opts.revokedByIp, opts.reason, tokenId]
        );

        // Add to Redis blacklist if available
        if (redis.isConnected || redis.isFallbackActive) {
          const userId = tokenRecord.user_id;
          const tokenHash = typeof tokenRecord.token === 'string' && tokenRecord.token.length === 64
            ? tokenRecord.token // Already hashed in production
            : getTokenHash(tokenRecord.token);

          await blacklistToken(tokenHash, userId);
        }

        return true;
      }

      return false;
    });
  } catch (error) {
    logger.error('Error revoking refresh token:', error);
    return false;
  }
};

/**
 * Add a token to the blacklist
 * @param {string} token - Token to blacklist (or token hash)
 * @param {string} userId - User ID associated with the token
 * @param {number} [ttl] - Time to live in seconds
 * @returns {Promise<boolean>} True if successful
 */
const blacklistToken = async (token, userId, ttl = null) => {
  if (!redis.isConnected && !redis.isFallbackActive) {
    logger.warn('Redis not available for token blacklisting');
    return false;
  }

  try {
    // Get token hash if it's a full token
    const tokenHash = token.length > 64 ? getTokenHash(token) : token;
    
    // Get token expiry if not provided
    let tokenTTL = ttl;
    if (!tokenTTL) {
      try {
        // Try to decode to get expiry
        const decoded = jwt.decode(token);
        if (decoded && decoded.exp) {
          const now = Math.floor(Date.now() / 1000);
          tokenTTL = Math.max(0, decoded.exp - now);
        } else {
          // Default to session TTL if can't decode
          tokenTTL = config.redis.ttl.session;
        }
      } catch (error) {
        // Use default TTL if decode fails
        tokenTTL = config.redis.ttl.session;
      }
    }

    // Add to blacklist with expiry
    await redis.set(
      `auth:blacklist:${userId}:${tokenHash}`,
      { blacklistedAt: Date.now() },
      tokenTTL
    );

    return true;
  } catch (error) {
    logger.error('Error blacklisting token:', error);
    return false;
  }
};

/**
 * Get token hash for storage and comparison
 * @param {string} token - Token to hash
 * @returns {string} Token hash
 */
const getTokenHash = (token) => {
  return crypto.createHash('sha256').update(token).digest('hex');
};

/**
 * Get a refresh token by ID
 * @param {string} tokenId - Token ID
 * @returns {Promise<Object>} Token record
 */
const getRefreshTokenById = async (tokenId) => {
  try {
    return await postgres.queryOne(
      `SELECT id, user_id, is_revoked, expires_at, created_at, 
              created_by_ip, device_info, revoked_at, revoked_by_ip
       FROM refresh_tokens WHERE id = $1`,
      [tokenId]
    );
  } catch (error) {
    logger.error('Error getting refresh token:', error);
    return null;
  }
};

/**
 * Validate a refresh token and get associated user ID
 * @param {string} refreshToken - Refresh token to validate
 * @returns {Promise<string>} User ID if valid, null otherwise
 */
const validateRefreshToken = async (refreshToken) => {
  try {
    // Verify token signature and format
    const decoded = verifyToken(refreshToken, config.jwt.refreshTokenSecret);

    // Check token type
    if (decoded.type !== 'refresh') {
      logger.warn('Invalid token type for refresh token');
      return null;
    }

    // Get token ID
    const tokenId = decoded.jti;
    if (!tokenId) {
      logger.warn('Missing JTI claim in refresh token');
      return null;
    }

    // Check if token is in database and not revoked
    const tokenRecord = await getRefreshTokenById(tokenId);
    if (!tokenRecord) {
      logger.warn(`Refresh token not found: ${tokenId}`);
      return null;
    }

    if (tokenRecord.is_revoked) {
      logger.warn(`Attempt to use revoked refresh token: ${tokenId}`);
      return null;
    }

    // Check expiration
    const now = new Date();
    if (new Date(tokenRecord.expires_at) < now) {
      logger.warn(`Attempt to use expired refresh token: ${tokenId}`);
      return null;
    }

    // Check blacklist
    const isBlacklisted = await isTokenBlacklisted(refreshToken, tokenRecord.user_id);
    if (isBlacklisted) {
      logger.warn(`Attempt to use blacklisted refresh token: ${tokenId}`);
      return null;
    }

    // Token is valid
    return tokenRecord.user_id;
  } catch (error) {
    logger.error('Error validating refresh token:', error);
    return null;
  }
};

/**
 * Rotate a refresh token (revoke old and generate new)
 * @param {string} refreshToken - Current refresh token
 * @param {Object} user - User object
 * @param {Object} options - New token options
 * @returns {Promise<Object>} New token data or null if invalid
 */
const rotateRefreshToken = async (refreshToken, user, options = {}) => {
  try {
    // Verify token signature and format
    const decoded = verifyToken(refreshToken, config.jwt.refreshTokenSecret);

    // Get token ID
    const tokenId = decoded.jti;
    if (!tokenId) {
      return null;
    }

    // Revoke the old token
    const revoked = await revokeRefreshToken(tokenId, {
      reason: 'Token rotation',
      revokedByIp: options.ipAddress,
    });

    if (!revoked) {
      return null;
    }

    // Generate a new token
    return await generateRefreshToken(user, options);
  } catch (error) {
    logger.error('Error rotating refresh token:', error);
    return null;
  }
};

/**
 * Clean up expired tokens from the database
 * @returns {Promise<number>} Number of tokens removed
 */
const removeExpiredTokens = async () => {
  try {
    const result = await postgres.query(
      `DELETE FROM refresh_tokens 
       WHERE expires_at < NOW() 
       RETURNING id`,
      []
    );

    const count = result.rowCount;
    if (count > 0) {
      logger.info(`Removed ${count} expired tokens`);
    }

    return count;
  } catch (error) {
    logger.error('Error removing expired tokens:', error);
    return 0;
  }
};

/**
 * Get active refresh tokens for a user
 * @param {string} userId - User ID
 * @returns {Promise<Array>} Active token records
 */
const getActiveTokensForUser = async (userId) => {
  try {
    return await postgres.queryMany(
      `SELECT id, created_at, expires_at, created_by_ip, device_info
       FROM refresh_tokens 
       WHERE user_id = $1 AND is_revoked = false AND expires_at > NOW()
       ORDER BY created_at DESC`,
      [userId]
    );
  } catch (error) {
    logger.error('Error getting active tokens for user:', error);
    return [];
  }
};

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  verifyToken,
  isTokenBlacklisted,
  revokeRefreshToken,
  blacklistToken,
  getTokenHash,
  getRefreshTokenById,
  validateRefreshToken,
  rotateRefreshToken,
  removeExpiredTokens,
  getActiveTokensForUser
};