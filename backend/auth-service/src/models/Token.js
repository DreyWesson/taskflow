const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const crypto = require('crypto');
const db = require('../db/postgres');
const redisClient = require('../db/redis');
const config = require('../config');

/**
 * Token model for handling JWT and refresh tokens
 */
class Token {
  /**
   * Generate access token (JWT)
   * @param {Object} user - User object
   * @param {Object} options - Additional options
   * @returns {string} JWT access token
   */
  static generateAccessToken(user, options = {}) {
    // Generate payload
    const payload = {
      id: user.id,
      email: user.email,
      roles: user.roles || ['user'],
      // Add jti (JWT ID) for additional security
      jti: options.jti || uuidv4(),
      iat: Math.floor(Date.now() / 1000)
    };
    
    // Add optional data to payload if provided
    if (options.deviceId) {
      payload.dev = options.deviceId;
    }
    
    if (options.customClaims && typeof options.customClaims === 'object') {
      Object.assign(payload, options.customClaims);
    }
    
    // Generate token
    return jwt.sign(
      payload,
      config.JWT_ACCESS_SECRET,
      { expiresIn: options.expiresIn || config.JWT_ACCESS_EXPIRES_IN }
    );
  }
  
  /**
   * Verify and decode a JWT
   * @param {string} token - JWT to verify
   * @returns {Object|null} Decoded payload or null if invalid
   */
  static verifyAccessToken(token) {
    try {
      return jwt.verify(token, config.JWT_ACCESS_SECRET);
    } catch (error) {
      console.error('JWT verification error:', error.message);
      return null;
    }
  }
  
  /**
   * Extract JWT expiration time in seconds
   * @param {string} token - JWT token
   * @returns {number|null} Expiration time in seconds or null if invalid
   */
  static getTokenExpiryTime(token) {
    try {
      const decoded = jwt.decode(token);
      if (!decoded || !decoded.exp) {
        return null;
      }
      
      // Calculate remaining time
      const expiryTime = decoded.exp - Math.floor(Date.now() / 1000);
      return expiryTime > 0 ? expiryTime : 0;
    } catch (error) {
      console.error('Error extracting token expiry:', error);
      return null;
    }
  }
  
  /**
   * Hash a token for secure storage
   * @param {string} token - Token to hash
   * @returns {string} Hashed token
   */
  static hashToken(token) {
    return crypto
      .createHash('sha256')
      .update(token)
      .digest('hex');
  }
  
  /**
   * Generate refresh token and store in database
   * @param {Object} user - User object
   * @param {Object} deviceInfo - User device information
   * @param {string} ipAddress - User IP address
   * @returns {Promise<Object>} Refresh token object
   */
  static async generateRefreshToken(user, deviceInfo, ipAddress) {
    // Generate token
    const token = uuidv4();
    const tokenHash = this.hashToken(token);
    
    // Calculate expiry date
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + config.REFRESH_TOKEN_EXPIRES_DAYS);
    
    try {
      // Use transaction for data integrity
      return await db.transaction(async (client) => {
        // Store in database
        const result = await client.query(
          `INSERT INTO refresh_tokens(
            user_id,
            token_hash,
            device_info,
            ip_address,
            expires_at
          ) VALUES($1, $2, $3, $4, $5) RETURNING id, created_at, expires_at`,
          [
            user.id,
            tokenHash,
            JSON.stringify(deviceInfo),
            ipAddress,
            expiresAt
          ]
        );
        
        // Return token with data but don't expose hash
        return {
          id: result.rows[0].id,
          token: token, // Original token for client
          created_at: result.rows[0].created_at,
          expires_at: result.rows[0].expires_at
        };
      });
    } catch (error) {
      console.error('Error generating refresh token:', error);
      throw new Error('Failed to generate refresh token');
    }
  }
  
  /**
   * Validate refresh token
   * @param {string} token - Refresh token
   * @returns {Promise<Object|null>} Token data with user or null
   */
  static async validateRefreshToken(token) {
    try {
      if (!token) return null;
      
      // Hash the token for comparison
      const tokenHash = this.hashToken(token);
      
      // Find token in database
      const result = await db.query(
        `SELECT rt.id, rt.user_id, rt.is_revoked, rt.expires_at, rt.device_info,
                u.id as "userId", u.email, u.username, u.roles, u.is_active
         FROM refresh_tokens rt
         JOIN users u ON rt.user_id = u.id
         WHERE rt.token_hash = $1 AND rt.is_revoked = false AND rt.expires_at > NOW()`,
        [tokenHash]
      );
      
      if (result.rows.length === 0) {
        return null;
      }
      
      const tokenData = result.rows[0];
      
      // Check if user is active
      if (!tokenData.is_active) {
        await this.revokeRefreshToken(token);
        return null;
      }
      
      // Update last used timestamp
      await db.query(
        `UPDATE refresh_tokens
         SET last_used_at = NOW()
         WHERE id = $1`,
        [tokenData.id]
      );
      
      // Parse device info
      let deviceInfo;
      try {
        deviceInfo = typeof tokenData.device_info === 'string'
          ? JSON.parse(tokenData.device_info)
          : tokenData.device_info;
      } catch (e) {
        deviceInfo = {};
      }
      
      // Extract and return user data
      return {
        id: tokenData.id,
        token: token, // Return original token
        user: {
          id: tokenData.userId,
          email: tokenData.email,
          username: tokenData.username,
          roles: tokenData.roles
        },
        deviceInfo
      };
    } catch (error) {
      console.error('Error validating refresh token:', error);
      return null;
    }
  }
  
  /**
   * Revoke a refresh token
   * @param {string} token - Refresh token
   * @returns {Promise<boolean>} Success indicator
   */
  static async revokeRefreshToken(token) {
    try {
      if (!token) return false;
      
      // Hash the token for comparison
      const tokenHash = this.hashToken(token);
      
      const result = await db.query(
        `UPDATE refresh_tokens
         SET is_revoked = true
         WHERE token_hash = $1
         RETURNING id`,
        [tokenHash]
      );
      
      return result.rows.length > 0;
    } catch (error) {
      console.error('Error revoking refresh token:', error);
      return false;
    }
  }
  
  /**
   * Revoke a specific session
   * @param {string} sessionId - Session ID
   * @param {string} userId - User ID (for security)
   * @returns {Promise<boolean>} Success indicator
   */
  static async revokeSession(sessionId, userId) {
    try {
      const result = await db.query(
        `UPDATE refresh_tokens
         SET is_revoked = true
         WHERE id = $1 AND user_id = $2
         RETURNING id`,
        [sessionId, userId]
      );
      
      return result.rows.length > 0;
    } catch (error) {
      console.error('Error revoking session:', error);
      return false;
    }
  }
  
  /**
   * Get all active sessions for a user
   * @param {string} userId - User ID
   * @returns {Promise<Array>} List of active sessions
   */
  static async getUserSessions(userId) {
    try {
      const result = await db.query(
        `SELECT id, device_info, ip_address, created_at, last_used_at
         FROM refresh_tokens
         WHERE user_id = $1 AND is_revoked = false AND expires_at > NOW()
         ORDER BY last_used_at DESC`,
        [userId]
      );
      
      return result.rows.map(row => ({
        ...row,
        device_info: typeof row.device_info === 'string'
          ? JSON.parse(row.device_info)
          : row.device_info
      }));
    } catch (error) {
      console.error('Error getting user sessions:', error);
      return [];
    }
  }
  
  /**
   * Add a JWT to blacklist
   * @param {string} token - JWT to blacklist
   * @param {number} [expiryTime] - Seconds until token expires (optional, will be calculated if not provided)
   * @returns {Promise<boolean>} Success indicator
   */
  static async blacklistToken(token, expiryTime) {
    if (!redisClient.isReady) {
      console.warn('Redis client not available for token blacklisting');
      return false;
    }
    
    try {
      // Extract token signature and jti if available
      const tokenParts = token.split('.');
      if (tokenParts.length !== 3) {
        return false;
      }
      
      // Decode payload to get jti (JWT ID) and expiry
      const payload = JSON.parse(Buffer.from(tokenParts[1], 'base64').toString());
      const jti = payload.jti;
      
      // Calculate expiry time if not provided
      if (!expiryTime && payload.exp) {
        const currentTime = Math.floor(Date.now() / 1000);
        expiryTime = payload.exp - currentTime;
        
        // If token is already expired, no need to blacklist
        if (expiryTime <= 0) {
          return true;
        }
        
        // Add a small buffer to ensure coverage
        expiryTime += 60; // 1 minute buffer
      }
      
      // Default to 1 hour if we can't determine expiry
      if (!expiryTime) {
        expiryTime = 3600;
      }
      
      // Use jti as blacklist key if available, otherwise use token signature
      const key = jti 
        ? `bl:jti:${jti}` 
        : `bl:sig:${tokenParts[2]}`;
      
      // Add to blacklist with expiry using helper method
      return await redisClient.setWithExpiry(key, '1', expiryTime);
    } catch (error) {
      console.error('Error blacklisting token:', error);
      return false;
    }
  }
  
  /**
   * Check if a JWT is blacklisted
   * @param {string} token - JWT to check
   * @returns {Promise<boolean>} True if blacklisted
   */
  static async isTokenBlacklisted(token) {
    if (!redisClient.isReady) {
      console.warn('Redis client not available for blacklist check, allowing token');
      return false;
    }
    
    try {
      // Extract token parts
      const tokenParts = token.split('.');
      if (tokenParts.length !== 3) {
        return true; // Invalid token format, consider as blacklisted
      }
      
      // Try to get jti from payload
      try {
        const payload = JSON.parse(Buffer.from(tokenParts[1], 'base64').toString());
        if (payload.jti) {
          const jtiKey = `bl:jti:${payload.jti}`;
          const jtiResult = await redisClient.get(jtiKey);
          if (jtiResult !== null) {
            return true;
          }
        }
      } catch (e) {
        // If we can't parse the payload, fall back to signature check
      }
      
      // Check by signature as fallback
      const tokenSignature = tokenParts[2];
      const sigKey = `bl:sig:${tokenSignature}`;
      const sigResult = await redisClient.get(sigKey);
      
      return sigResult !== null;
    } catch (error) {
      console.error('Error checking token blacklist:', error);
      // In case of error, err on the side of caution
      return true;
    }
  }
  
  /**
   * Clean up expired tokens from database
   * @returns {Promise<number>} Number of deleted tokens
   */
  static async cleanupExpiredTokens() {
    try {
      const result = await db.query(
        `DELETE FROM refresh_tokens
         WHERE expires_at < NOW()
         RETURNING id`
      );
      
      return result.rows.length;
    } catch (error) {
      console.error('Error cleaning up expired tokens:', error);
      return 0;
    }
  }
  
  /**
   * Logout a user by invalidating all active sessions
   * @param {string} userId - User ID
   * @param {string} [currentToken] - Current token to exclude (optional)
   * @returns {Promise<number>} Number of revoked sessions
   */
  static async logoutAllSessions(userId, currentToken = null) {
    try {
      // First, get active sessions
      const sessions = await this.getUserSessions(userId);
      
      // If current token is provided, we'll exclude it from revocation
      let currentTokenHash = null;
      if (currentToken) {
        currentTokenHash = this.hashToken(currentToken);
      }
      
      // Revoke each session
      let revokedCount = 0;
      for (const session of sessions) {
        // Skip current session if requested
        if (currentTokenHash && session.token_hash === currentTokenHash) {
          continue;
        }
        
        const result = await db.query(
          `UPDATE refresh_tokens
           SET is_revoked = true
           WHERE id = $1 AND user_id = $2
           RETURNING id`,
          [session.id, userId]
        );
        
        if (result.rows.length > 0) {
          revokedCount++;
        }
      }
      
      return revokedCount;
    } catch (error) {
      console.error('Error logging out all sessions:', error);
      return 0;
    }
  }
}

module.exports = Token;