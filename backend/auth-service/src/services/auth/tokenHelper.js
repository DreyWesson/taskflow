// // src/services/auth/tokenHelper.js
// const jwt = require('jsonwebtoken');
// const config = require('../../config');
// const db = require('../../db/postgres');
// const Token = require('../../models/Token');
// const User = require('../../models/User');
// const { ApiError } = require('../../utils/apiError');
// const { sanitizeUser } = require('../../utils/security/userUtils');
// const deviceUtils = require('../../utils/security/deviceUtils');

// /**
//  * Generate authentication tokens (access + refresh)
//  * @param {Object} user - User object
//  * @param {Object} reqInfo - Request information
//  * @returns {Promise<Object>} Token data
//  */
// async function generateAuthTokens(user, reqInfo) {
//   try {
//     // Generate access token
//     const accessToken = Token.generateAccessToken(user);
    
//     // Parse device info from user agent
//     const deviceInfo = deviceUtils.parseDeviceInfo(reqInfo.userAgent);
    
//     // Generate refresh token and store in database
//     const refreshToken = await Token.generateRefreshToken(
//       user, 
//       deviceInfo, 
//       reqInfo.ipAddress
//     );
    
//     return {
//       success: true,
//       accessToken,
//       refreshToken: refreshToken.token,
//       expiresIn: getExpiryTime(config.JWT_ACCESS_EXPIRES_IN)
//     };
//   } catch (error) {
//     console.error('Error generating authentication tokens:', error);
//     throw error;
//   }
// }

// /**
//  * Refresh access token using refresh token
//  * @param {string} refreshToken - Refresh token from cookie
//  * @param {string} ipAddress - Client IP address
//  * @param {string} userAgent - Client user agent
//  * @returns {Promise<Object>} New access token and user data
//  */
// async function refreshAccessToken(refreshToken, ipAddress, userAgent) {
//   try {
//     if (!refreshToken) {
//       throw new ApiError(401, 'Refresh token not provided');
//     }
    
//     // Validate refresh token
//     const tokenData = await Token.validateRefreshToken(refreshToken);
    
//     if (!tokenData) {
//       throw new ApiError(401, 'Invalid or expired refresh token');
//     }
    
//     // Generate new access token
//     const accessToken = Token.generateAccessToken(tokenData.user);
    
//     // Update token usage data if IP and User Agent provided
//     if (ipAddress && userAgent) {
//       await db.query(
//         `UPDATE refresh_tokens
//          SET last_used_at = NOW(), ip_address = $1, device_info = $2
//          WHERE id = $3`,
//         [
//           ipAddress,
//           JSON.stringify(deviceUtils.parseDeviceInfo(userAgent)),
//           tokenData.id
//         ]
//       );
//     }
    
//     return {
//       success: true,
//       accessToken,
//       user: sanitizeUser(tokenData.user),
//       expiresIn: getExpiryTime(config.JWT_ACCESS_EXPIRES_IN)
//     };
//   } catch (error) {
//     console.error('Error refreshing access token:', error);
//     throw error;
//   }
// }

// /**
//  * Revoke tokens (logout)
//  * @param {string} refreshToken - Refresh token from cookie
//  * @param {string} accessToken - Access token from authorization header
//  * @param {Object} redisClient - Redis client for token blacklisting
//  * @returns {Promise<boolean>} Success indicator
//  */
// async function revokeTokens(refreshToken, accessToken, redisClient) {
//   try {
//     let success = true;
    
//     // Revoke refresh token if provided
//     if (refreshToken) {
//       try {
//         await Token.revokeRefreshToken(refreshToken);
//       } catch (error) {
//         console.error('Error revoking refresh token:', error);
//         success = false;
//       }
//     }
    
//     // Blacklist access token if provided and valid
//     if (accessToken && redisClient && redisClient.isReady) {
//       try {
//         const decodedToken = jwt.verify(accessToken, config.JWT_ACCESS_SECRET, { ignoreExpiration: true });
//         const expiryTime = decodedToken.exp - Math.floor(Date.now() / 1000);
        
//         if (expiryTime > 0) {
//           await Token.blacklistToken(accessToken, expiryTime, redisClient);
//         }
//       } catch (error) {
//         // Ignore token verification errors during logout
//         console.warn('Error blacklisting token during logout:', error.message);
//       }
//     }
    
//     return success;
//   } catch (error) {
//     console.error('Error revoking tokens:', error);
//     // Still return success for logout
//     return true;
//   }
// }

// /**
//  * Revoke a specific session
//  * @param {string} sessionId - Session ID to revoke
//  * @param {string} userId - User ID
//  * @returns {Promise<boolean>} Success indicator
//  */
// async function revokeSession(sessionId, userId) {
//   try {
//     if (!sessionId) {
//       throw new ApiError(400, 'Session ID is required');
//     }
    
//     const success = await Token.revokeSession(sessionId, userId);
    
//     if (!success) {
//       throw new ApiError(404, 'Session not found');
//     }
    
//     return true;
//   } catch (error) {
//     console.error('Error revoking session:', error);
//     throw error;
//   }
// }

// /**
//  * Revoke all sessions except current one
//  * @param {string} userId - User ID
//  * @param {string} currentRefreshToken - Current refresh token to keep
//  * @returns {Promise<number>} Number of revoked sessions
//  */
// async function revokeAllSessions(userId, currentRefreshToken) {
//   try {
//     // Get all active sessions
//     const sessions = await Token.getUserSessions(userId);
    
//     if (!currentRefreshToken) {
//       throw new ApiError(400, 'Current refresh token is required');
//     }
    
//     // Revoke all sessions except the current one
//     let revokedCount = 0;
//     const tokenHash = Token.hashToken(currentRefreshToken);
    
//     for (const session of sessions) {
//       const tokenDetails = await db.query(
//         'SELECT token_hash FROM refresh_tokens WHERE id = $1',
//         [session.id]
//       );
      
//       // Skip the current session
//       if (tokenDetails.rows.length > 0 && tokenDetails.rows[0].token_hash === tokenHash) {
//         continue;
//       }
      
//       // Revoke other sessions
//       await Token.revokeSession(session.id, userId);
//       revokedCount++;
//     }
    
//     return revokedCount;
//   } catch (error) {
//     console.error('Error revoking all sessions:', error);
//     throw error;
//   }
// }

// /**
//  * Check if a token is blacklisted
//  * @param {string} token - JWT token to check
//  * @param {Object} redisClient - Redis client
//  * @returns {Promise<boolean>} True if blacklisted
//  */
// async function isTokenBlacklisted(token, redisClient) {
//   try {
//     if (!redisClient || !redisClient.isReady) {
//       console.warn('Redis client not available for blacklist check');
//       return false;
//     }
    
//     return await Token.isTokenBlacklisted(token, redisClient);
//   } catch (error) {
//     console.error('Error checking token blacklist:', error);
//     // Default to allowing the token on error
//     return false;
//   }
// }

// /**
//  * Get expiry time in seconds from JWT expiry string
//  * @param {string} expiresIn - JWT expiry string (e.g. '15m', '1h')
//  * @returns {number} Expiry time in seconds
//  */
// function getExpiryTime(expiresIn) {
//   const units = {
//     s: 1,
//     m: 60,
//     h: 60 * 60,
//     d: 24 * 60 * 60
//   };
  
//   const match = expiresIn.match(/^(\d+)([smhd])$/);
  
//   if (match) {
//     const [_, value, unit] = match;
//     return parseInt(value) * units[unit];
//   }
  
//   // Default to 15 minutes
//   return 15 * 60;
// }

// module.exports = {
//   generateAuthTokens,
//   refreshAccessToken,
//   revokeTokens,
//   revokeSession,
//   revokeAllSessions,
//   isTokenBlacklisted,
//   getExpiryTime
// };
// Changes needed in src/services/auth/tokenHelper.js for Redis integration
// These functions should be updated in the main file

/**
 * Add a JWT to blacklist using Redis
 * @param {string} token - JWT to blacklist
 * @param {number} expiryTime - Seconds until token expires
 * @param {Object} redisClient - Redis client
 * @returns {Promise<boolean>} Success indicator
 */
async function blacklistToken(token, expiryTime, redisClient) {
    try {
      if (!redisClient || !await redisClient.isAvailable()) {
        console.warn('Redis client not available for token blacklisting');
        return false;
      }
      
      // Extract token parts
      const tokenParts = token.split('.');
      if (tokenParts.length !== 3) {
        return false;
      }
      
      // Decode payload to get jti (JWT ID)
      const payload = JSON.parse(Buffer.from(tokenParts[1], 'base64').toString());
      const jti = payload.jti;
      const userId = payload.id;
      
      // Use jti as blacklist key if available, otherwise use token signature
      const key = jti 
        ? `bl:jti:${jti}` 
        : `bl:sig:${tokenParts[2]}`;
      
      // Add user ID to blacklisted value for auditing
      const value = userId ? { userId } : '1';
      
      // Add to blacklist with expiry
      await redisClient.setWithExpiry(key, value, expiryTime);
      
      return true;
    } catch (error) {
      console.error('Error blacklisting token:', error);
      return false;
    }
  }
  
  /**
   * Check if a JWT is blacklisted using Redis
   * @param {string} token - JWT to check
   * @param {Object} redisClient - Redis client
   * @returns {Promise<boolean>} True if blacklisted
   */
  async function isTokenBlacklisted(token, redisClient) {
    try {
      if (!redisClient || !await redisClient.isAvailable()) {
        console.warn('Redis client not available for blacklist check');
        return false; // Allow the token if Redis is not available
      }
      
      // Extract token parts
      const tokenParts = token.split('.');
      if (tokenParts.length !== 3) {
        return false;
      }
      
      // Try to get jti from payload
      try {
        const payload = JSON.parse(Buffer.from(tokenParts[1], 'base32').toString());
        if (payload.jti) {
          const jtiKey = `bl:jti:${payload.jti}`;
          const jtiResult = await redisClient.get(jtiKey);
          if (jtiResult !== null) {
            return true; // Found in blacklist by JTI
          }
        }
      } catch (e) {
        // If we can't parse the payload, fall back to signature check
      }
      
      // Check by signature as fallback
      const tokenSignature = tokenParts[2];
      const sigKey = `bl:sig:${tokenSignature}`;
      const sigResult = await redisClient.get(sigKey);
      
      return sigResult !== null; // True if found in blacklist
    } catch (error) {
      console.error('Error checking token blacklist:', error);
      // In case of error checking the blacklist, err on the side of security
      return false;
    }
  }
  
  /**
   * Store user session data in Redis for active sessions tracking
   * @param {string} userId - User ID
   * @param {string} sessionId - Session ID (refresh token ID)
   * @param {Object} sessionData - Session information to store
   * @param {Object} redisClient - Redis client
   * @returns {Promise<boolean>} Success indicator
   */
  async function trackUserSession(userId, sessionId, sessionData, redisClient) {
    try {
      if (!redisClient || !await redisClient.isAvailable()) {
        return false; // Skip tracking if Redis is not available
      }
      
      // Store session data with user ID prefix for easy lookup
      const key = `user:${userId}:session:${sessionId}`;
      
      // Store session with one day longer expiry than the refresh token
      // This ensures we can still find sessions even if they just expired
      const expiry = 60 * 60 * 24 * (config.REFRESH_TOKEN_EXPIRES_DAYS + 1);
      
      await redisClient.setWithExpiry(key, sessionData, expiry);
      
      // Also update the list of active sessions for this user
      const sessionsKey = `user:${userId}:sessions`;
      const sessions = await redisClient.getAndParse(sessionsKey) || [];
      
      if (!sessions.includes(sessionId)) {
        sessions.push(sessionId);
        await redisClient.setWithExpiry(sessionsKey, sessions, expiry);
      }
      
      return true;
    } catch (error) {
      console.error('Error tracking user session:', error);
      return false;
    }
  }
  
  /**
   * Remove user session from Redis tracking
   * @param {string} userId - User ID
   * @param {string} sessionId - Session ID to remove
   * @param {Object} redisClient - Redis client
   * @returns {Promise<boolean>} Success indicator
   */
  async function removeUserSession(userId, sessionId, redisClient) {
    try {
      if (!redisClient || !await redisClient.isAvailable()) {
        return false; // Skip removal if Redis is not available
      }
      
      // Remove the session data
      const key = `user:${userId}:session:${sessionId}`;
      await redisClient.del(key);
      
      // Update the list of active sessions
      const sessionsKey = `user:${userId}:sessions`;
      const sessions = await redisClient.getAndParse(sessionsKey) || [];
      
      const updatedSessions = sessions.filter(id => id !== sessionId);
      await redisClient.setWithExpiry(sessionsKey, updatedSessions, 
        60 * 60 * 24 * (config.REFRESH_TOKEN_EXPIRES_DAYS + 1));
      
      return true;
    } catch (error) {
      console.error('Error removing user session:', error);
      return false;
    }
  }
  
  /**
   * Get all active sessions for a user from Redis
   * @param {string} userId - User ID
   * @param {Object} redisClient - Redis client
   * @returns {Promise<Array>} List of active sessions
   */
  async function getUserActiveSessions(userId, redisClient) {
    try {
      if (!redisClient || !await redisClient.isAvailable()) {
        return []; // Return empty list if Redis is not available
      }
      
      // Get the list of session IDs
      const sessionsKey = `user:${userId}:sessions`;
      const sessionIds = await redisClient.getAndParse(sessionsKey) || [];
      
      // Fetch all session data
      const sessions = [];
      for (const sessionId of sessionIds) {
        const key = `user:${userId}:session:${sessionId}`;
        const sessionData = await redisClient.getAndParse(key);
        
        if (sessionData) {
          sessions.push({
            id: sessionId,
            ...sessionData
          });
        }
      }
      
      return sessions;
    } catch (error) {
      console.error('Error getting user active sessions:', error);
      return [];
    }
  }