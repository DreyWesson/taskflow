// src/services/authService.js
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const crypto = require('crypto');
const speakeasy = require('speakeasy');
const qrcode = require('qrcode');
const UAParser = require('ua-parser-js');
const geoip = require('geoip-lite');
const config = require('../config');
const db = require('../db/postgres');
const User = require('../models/User');
const Token = require('../models/Token');
const { ApiError } = require('../utils/apiError');
const { sendVerificationEmail, sendPasswordResetEmail, sendWelcomeEmail } = require('../utils/emailService');

/**
 * Authentication Service
 * Handles all authentication-related operations
 */
class AuthService {
  /**
   * Register a new user
   * @param {Object} userData - User registration data
   * @param {string} userData.email - User email
   * @param {string} userData.username - Username (optional)
   * @param {string} userData.password - User password
   * @param {string} userData.first_name - User first name (optional)
   * @param {string} userData.last_name - User last name (optional)
   * @returns {Promise<Object>} Created user object
   */
  async registerUser(userData) {
    const { email, username, password, first_name, last_name } = userData;
    
    // Validate email
    if (!email || !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      throw new ApiError(400, 'Valid email is required');
    }
    
    // Check if email already exists
    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      throw new ApiError(409, 'Email already registered');
    }
    
    // Check if username already exists (if provided)
    if (username) {
      const existingUsername = await User.findByUsername(username);
      if (existingUsername) {
        throw new ApiError(409, 'Username already taken');
      }
    }
    
    // Validate password strength
    this._validatePassword(password);
    
    // Create user
    const user = await User.create({
      email,
      username,
      password, // Will be hashed in the User model
      first_name,
      last_name
    });
    
    // Send verification email if required
    if (config.EMAIL_VERIFICATION_REQUIRED && user.verificationToken) {
      const verificationUrl = `${config.FRONTEND_URL}${config.VERIFY_EMAIL_URL}?token=${user.verificationToken}`;
      await sendVerificationEmail(user.email, verificationUrl);
    } else {
      // Send welcome email if verification not required
      await sendWelcomeEmail(user.email, user.first_name || user.username || 'there');
    }
    
    // Return user data without sensitive information
    return this._sanitizeUser(user);
  }
  
  /**
   * Authenticate a user and generate tokens
   * @param {string} email - User email
   * @param {string} password - User password
   * @param {string} mfaCode - MFA code (if enabled)
   * @param {Object} reqInfo - Request information
   * @param {string} reqInfo.ipAddress - Client IP address
   * @param {string} reqInfo.userAgent - Client user agent
   * @returns {Promise<Object>} Authentication result with tokens and user data
   */
  async authenticateUser(email, password, mfaCode, reqInfo) {
    // Validate input
    if (!email || !password) {
      throw new ApiError(400, 'Email and password are required');
    }
    
    // Validate credentials
    const result = await User.validateCredentials(email, password);
    
    // Handle validation errors
    if (!result) {
      // Record failed login attempt
      const existingUser = await User.findByEmail(email);
      if (existingUser) {
        await this._recordLoginAttempt(existingUser.id, {
          ipAddress: reqInfo.ipAddress,
          userAgent: reqInfo.userAgent,
          deviceInfo: this._parseDeviceInfo(reqInfo.userAgent),
          location: this._getLocationFromIp(reqInfo.ipAddress),
          status: 'failed'
        });
      }
      
      throw new ApiError(400, 'Invalid email or password');
    }
    
    // Check for specific account issues
    if (result.error) {
      const status = result.error === 'Account is disabled' ? 'blocked' : 'unverified';
      
      await this._recordLoginAttempt(result.id, {
        ipAddress: reqInfo.ipAddress,
        userAgent: reqInfo.userAgent,
        deviceInfo: this._parseDeviceInfo(reqInfo.userAgent),
        location: this._getLocationFromIp(reqInfo.ipAddress),
        status
      });
      
      throw new ApiError(403, result.error);
    }
    
    // Check if MFA is enabled and required
    if (result.mfa_enabled) {
      // If no MFA code provided, return MFA required response
      if (!mfaCode) {
        return {
          success: false,
          mfaRequired: true
        };
      }
      
      // Verify MFA code
      const verified = speakeasy.totp.verify({
        secret: result.mfa_secret,
        encoding: 'base32',
        token: mfaCode
      });
      
      if (!verified) {
        await this._recordLoginAttempt(result.id, {
          ipAddress: reqInfo.ipAddress,
          userAgent: reqInfo.userAgent,
          deviceInfo: this._parseDeviceInfo(reqInfo.userAgent),
          location: this._getLocationFromIp(reqInfo.ipAddress),
          status: 'mfa_failed'
        });
        
        throw new ApiError(400, 'Invalid MFA code');
      }
    }
    
    // Generate tokens
    const accessToken = Token.generateAccessToken(result);
    
    // Parse device info from user agent
    const deviceInfo = this._parseDeviceInfo(reqInfo.userAgent);
    
    // Generate refresh token and store in database
    const refreshToken = await Token.generateRefreshToken(
      result, 
      deviceInfo, 
      reqInfo.ipAddress
    );
    
    // Record successful login
    await this._recordLoginAttempt(result.id, {
      ipAddress: reqInfo.ipAddress,
      userAgent: reqInfo.userAgent,
      deviceInfo,
      location: this._getLocationFromIp(reqInfo.ipAddress),
      status: 'success'
    });
    
    // Return tokens and user info
    return {
      success: true,
      accessToken,
      refreshToken: refreshToken.token,
      user: this._sanitizeUser(result),
      expiresIn: this._getExpiryTime(config.JWT_ACCESS_EXPIRES_IN)
    };
  }
  
  /**
   * Refresh access token using refresh token
   * @param {string} refreshToken - Refresh token from cookie
   * @returns {Promise<Object>} New access token and user data
   */
  async refreshAccessToken(refreshToken) {
    if (!refreshToken) {
      throw new ApiError(401, 'Refresh token not provided');
    }
    
    // Validate refresh token
    const tokenData = await Token.validateRefreshToken(refreshToken);
    
    if (!tokenData) {
      throw new ApiError(401, 'Invalid or expired refresh token');
    }
    
    // Generate new access token
    const accessToken = Token.generateAccessToken(tokenData.user);
    
    // Return new access token
    return {
      success: true,
      accessToken,
      user: this._sanitizeUser(tokenData.user),
      expiresIn: this._getExpiryTime(config.JWT_ACCESS_EXPIRES_IN)
    };
  }
  
  /**
   * Log out a user
   * @param {string} refreshToken - Refresh token from cookie
   * @param {string} accessToken - Access token from authorization header
   * @param {Object} redisClient - Redis client for token blacklisting
   * @returns {Promise<boolean>} Success indicator
   */
  async logoutUser(refreshToken, accessToken, redisClient) {
    let success = true;
    
    // Revoke refresh token if provided
    if (refreshToken) {
      try {
        await Token.revokeRefreshToken(refreshToken);
      } catch (error) {
        console.error('Error revoking refresh token:', error);
        success = false;
      }
    }
    
    // Blacklist access token if provided and valid
    if (accessToken) {
      try {
        const decodedToken = jwt.verify(accessToken, config.JWT_ACCESS_SECRET, { ignoreExpiration: true });
        const expiryTime = decodedToken.exp - Math.floor(Date.now() / 1000);
        
        if (expiryTime > 0) {
          await Token.blacklistToken(accessToken, expiryTime, redisClient);
        }
      } catch (error) {
        // Ignore token verification errors during logout
        console.warn('Error blacklisting token during logout:', error.message);
      }
    }
    
    return success;
  }
  
  /**
   * Verify a user's email
   * @param {string} token - Email verification token
   * @returns {Promise<Object>} Verified user data
   */
  async verifyEmail(token) {
    if (!token) {
      throw new ApiError(400, 'Verification token is required');
    }
    
    const user = await User.verifyEmail(token);
    
    if (!user) {
      throw new ApiError(400, 'Invalid or expired verification token');
    }
    
    // Send welcome email after successful verification
    await sendWelcomeEmail(user.email, user.first_name || user.username || 'there');
    
    return this._sanitizeUser(user);
  }
  
  /**
   * Request password reset
   * @param {string} email - User email
   * @returns {Promise<boolean>} Success indicator
   */
  async requestPasswordReset(email) {
    if (!email) {
      throw new ApiError(400, 'Email is required');
    }
    
    // Generate reset token
    const result = await User.generatePasswordResetToken(email);
    
    if (!result) {
      // For security reasons, don't reveal if email exists or not
      return true;
    }
    
    // Send password reset email
    const resetUrl = `${config.FRONTEND_URL}${config.RESET_PASSWORD_URL}?token=${result.resetToken}`;
    await sendPasswordResetEmail(result.user.email, resetUrl);
    
    return true;
  }
  
  /**
   * Reset password using token
   * @param {string} token - Password reset token
   * @param {string} password - New password
   * @returns {Promise<boolean>} Success indicator
   */
  async resetPassword(token, password) {
    if (!token || !password) {
      throw new ApiError(400, 'Token and password are required');
    }
    
    // Validate password strength
    this._validatePassword(password);
    
    // Reset password
    const success = await User.resetPassword(token, password);
    
    if (!success) {
      throw new ApiError(400, 'Invalid or expired token');
    }
    
    return true;
  }
  
  /**
   * Get current user profile with sessions
   * @param {string} userId - User ID
   * @returns {Promise<Object>} User profile and active sessions
   */
  async getUserProfile(userId) {
    // Get user details
    const user = await User.findById(userId);
    
    if (!user) {
      throw new ApiError(404, 'User not found');
    }
    
    // Get active sessions
    const sessions = await Token.getUserSessions(userId);
    
    return {
      user: {
        ...this._sanitizeUser(user),
        created_at: user.created_at,
        last_login: user.last_login
      },
      sessions: sessions.map(session => ({
        id: session.id,
        device: session.device_info.device,
        browser: session.device_info.browser,
        os: session.device_info.os,
        ip_address: session.ip_address,
        created_at: session.created_at,
        last_used_at: session.last_used_at
      }))
    };
  }
  
  /**
   * Revoke a specific session
   * @param {string} sessionId - Session ID to revoke
   * @param {string} userId - User ID
   * @returns {Promise<boolean>} Success indicator
   */
  async revokeSession(sessionId, userId) {
    if (!sessionId) {
      throw new ApiError(400, 'Session ID is required');
    }
    
    const success = await Token.revokeSession(sessionId, userId);
    
    if (!success) {
      throw new ApiError(404, 'Session not found');
    }
    
    return true;
  }
  
  /**
   * Revoke all sessions except current one
   * @param {string} userId - User ID
   * @param {string} currentRefreshToken - Current refresh token to keep
   * @returns {Promise<number>} Number of revoked sessions
   */
  async revokeAllSessions(userId, currentRefreshToken) {
    // Get all active sessions
    const sessions = await Token.getUserSessions(userId);
    
    // Revoke all sessions except the current one
    let revokedCount = 0;
    for (const session of sessions) {
      const tokenDetails = await db.query(
        'SELECT token FROM refresh_tokens WHERE id = $1',
        [session.id]
      );
      
      if (tokenDetails.rows.length > 0 && tokenDetails.rows[0].token !== currentRefreshToken) {
        await Token.revokeSession(session.id, userId);
        revokedCount++;
      }
    }
    
    return revokedCount;
  }
  
  /**
   * Change user password
   * @param {string} userId - User ID
   * @param {string} currentPassword - Current password
   * @param {string} newPassword - New password
   * @param {string} currentRefreshToken - Current refresh token to keep
   * @returns {Promise<boolean>} Success indicator
   */
  async changePassword(userId, currentPassword, newPassword, currentRefreshToken) {
    if (!currentPassword || !newPassword) {
      throw new ApiError(400, 'Current password and new password are required');
    }
    
    // Get user
    const user = await User.findById(userId);
    
    if (!user) {
      throw new ApiError(404, 'User not found');
    }
    
    // Validate current password
    const validCredentials = await User.validateCredentials(user.email, currentPassword);
    
    if (!validCredentials) {
      throw new ApiError(400, 'Current password is incorrect');
    }
    
    // Validate new password strength
    this._validatePassword(newPassword);
    
    // Change password
    await User.changePassword(userId, newPassword);
    
    // Revoke all refresh tokens except current one
    const sessions = await Token.getUserSessions(userId);
    
    for (const session of sessions) {
      const tokenDetails = await db.query(
        'SELECT token FROM refresh_tokens WHERE id = $1',
        [session.id]
      );
      
      if (tokenDetails.rows.length > 0 && tokenDetails.rows[0].token !== currentRefreshToken) {
        await Token.revokeSession(session.id, userId);
      }
    }
    
    return true;
  }
  
  /**
   * Set up MFA for user
   * @param {string} userId - User ID
   * @returns {Promise<Object>} MFA secret and QR code
   */
  async setupMfa(userId) {
    // Get user
    const user = await User.findById(userId);
    
    if (!user) {
      throw new ApiError(404, 'User not found');
    }
    
    // Generate new secret
    const secret = speakeasy.generateSecret({
      length: 20,
      name: `${config.MFA_ISSUER}:${user.email}`
    });
    
    // Generate QR code for the secret
    const qrCodeDataUrl = await qrcode.toDataURL(secret.otpauth_url);
    
    // Store the secret temporarily (will be confirmed in verify-mfa)
    await User.update(userId, {
      mfa_secret: secret.base32,
      mfa_enabled: false
    });
    
    return {
      secret: secret.base32,
      qrCode: qrCodeDataUrl
    };
  }
  
  /**
   * Verify MFA code and enable MFA
   * @param {string} userId - User ID
   * @param {string} code - MFA verification code
   * @returns {Promise<boolean>} Success indicator
   */
  async verifyAndEnableMfa(userId, code) {
    if (!code) {
      throw new ApiError(400, 'MFA code is required');
    }
    
    // Get user
    const user = await User.findById(userId);
    
    if (!user) {
      throw new ApiError(404, 'User not found');
    }
    
    if (!user.mfa_secret) {
      throw new ApiError(400, 'MFA setup not initiated');
    }
    
    // Verify the code
    const verified = speakeasy.totp.verify({
      secret: user.mfa_secret,
      encoding: 'base32',
      token: code
    });
    
    if (!verified) {
      throw new ApiError(400, 'Invalid MFA code');
    }
    
    // Enable MFA
    await User.update(userId, {
      mfa_enabled: true
    });
    
    return true;
  }
  
  /**
   * Disable MFA for user
   * @param {string} userId - User ID
   * @param {string} code - MFA verification code
   * @returns {Promise<boolean>} Success indicator
   */
  async disableMfa(userId, code) {
    if (!code) {
      throw new ApiError(400, 'MFA code is required');
    }
    
    // Get user
    const user = await User.findById(userId);
    
    if (!user) {
      throw new ApiError(404, 'User not found');
    }
    
    if (!user.mfa_enabled || !user.mfa_secret) {
      throw new ApiError(400, 'MFA is not enabled');
    }
    
    // Verify the code
    const verified = speakeasy.totp.verify({
      secret: user.mfa_secret,
      encoding: 'base32',
      token: code
    });
    
    if (!verified) {
      throw new ApiError(400, 'Invalid MFA code');
    }
    
    // Disable MFA
    await User.update(userId, {
      mfa_enabled: false,
      mfa_secret: null
    });
    
    return true;
  }
  
  /**
   * Handle social login (Google/Facebook)
   * @param {string} provider - Social provider (google, facebook)
   * @param {Object} profile - User profile from social provider
   * @param {Object} reqInfo - Request information
   * @returns {Promise<Object>} Authentication result with tokens and user data
   */
  async handleSocialLogin(provider, profile, reqInfo) {
    let user = null;
    
    // Check if user exists by email
    user = await User.findByEmail(profile.email);
    
    if (user) {
      // Update user info if needed
      if (!user.first_name || !user.last_name) {
        await User.update(user.id, {
          first_name: user.first_name || profile.first_name,
          last_name: user.last_name || profile.last_name
        });
      }
      
      // Check if social account exists
      const socialResult = await db.query(
        `SELECT * FROM social_accounts 
         WHERE user_id = $1 AND provider = $2`,
        [user.id, provider]
      );
      
      if (socialResult.rows.length === 0) {
        // Link social account
        await db.query(
          `INSERT INTO social_accounts (
            user_id, provider, provider_user_id, email, name
          ) VALUES ($1, $2, $3, $4, $5)`,
          [
            user.id,
            provider,
            profile.id,
            profile.email,
            `${profile.first_name} ${profile.last_name}`
          ]
        );
      }
    } else {
      // Create new user
      const password = crypto.randomBytes(16).toString('hex');
      
      user = await User.create({
        email: profile.email,
        password,
        first_name: profile.first_name,
        last_name: profile.last_name,
        username: profile.email.split('@')[0]
      });
      
      // Set as verified since email comes from social provider
      await db.query(
        `UPDATE users 
         SET is_verified = true 
         WHERE id = $1`,
        [user.id]
      );
      
      // Create social account
      await db.query(
        `INSERT INTO social_accounts (
          user_id, provider, provider_user_id, email, name
        ) VALUES ($1, $2, $3, $4, $5)`,
        [
          user.id,
          provider,
          profile.id,
          profile.email,
          `${profile.first_name} ${profile.last_name}`
        ]
      );
    }
    
    // Generate tokens
    const accessToken = Token.generateAccessToken(user);
    
    // Parse device info from user agent
    const deviceInfo = this._parseDeviceInfo(reqInfo.userAgent);
    
    // Generate refresh token
    const refreshToken = await Token.generateRefreshToken(
      user, 
      deviceInfo, 
      reqInfo.ipAddress
    );
    
    // Record login
    await this._recordLoginAttempt(user.id, {
      ipAddress: reqInfo.ipAddress,
      userAgent: reqInfo.userAgent,
      deviceInfo,
      location: this._getLocationFromIp(reqInfo.ipAddress),
      status: 'success'
    });
    
    return {
      success: true,
      accessToken,
      refreshToken: refreshToken.token,
      user: this._sanitizeUser(user)
    };
  }
  
  /* Helper methods */
  
  /**
   * Validate password strength
   * @param {string} password - Password to validate
   * @private
   */
  _validatePassword(password) {
    if (!password || password.length < config.PASSWORD_MIN_LENGTH) {
      throw new ApiError(400, `Password must be at least ${config.PASSWORD_MIN_LENGTH} characters`);
    }
    
    // Password complexity check
    const passwordChecks = {
      uppercase: config.PASSWORD_REQUIRE_UPPERCASE ? /[A-Z]/.test(password) : true,
      lowercase: config.PASSWORD_REQUIRE_LOWERCASE ? /[a-z]/.test(password) : true,
      number: config.PASSWORD_REQUIRE_NUMBER ? /\d/.test(password) : true,
      symbol: config.PASSWORD_REQUIRE_SYMBOL ? /[!@#$%^&*(),.?":{}|<>]/.test(password) : true
    };
    
    const failedChecks = Object.entries(passwordChecks)
      .filter(([_, passed]) => !passed)
      .map(([check]) => check);
    
    if (failedChecks.length > 0) {
      throw new ApiError(400, `Password must include: ${failedChecks.join(', ')}`);
    }
  }
  
  /**
   * Record login attempt
   * @param {string} userId - User ID
   * @param {Object} data - Login attempt data
   * @private
   */
  async _recordLoginAttempt(userId, data) {
    return User.recordLoginAttempt(userId, data);
  }
  
  /**
   * Parse device info from user agent
   * @param {string} userAgent - User agent string
   * @returns {Object} Parsed device info
   * @private
   */
  _parseDeviceInfo(userAgent) {
    const parser = new UAParser(userAgent);
    return {
      browser: parser.getBrowser().name || 'Unknown',
      device: parser.getDevice().model ? `${parser.getDevice().vendor || ''} ${parser.getDevice().model || ''}`.trim() : 'Unknown',
      os: parser.getOS().name || 'Unknown'
    };
  }
  
  /**
   * Get location from IP address
   * @param {string} ip - IP address
   * @returns {Object} Location data
   * @private
   */
  _getLocationFromIp(ip) {
    try {
      // Remove localhost special cases
      if (ip === '127.0.0.1' || ip === '::1' || ip.startsWith('::ffff:127.0.0.1')) {
        return { country: 'Local', region: 'Local', city: 'Local' };
      }
      
      const geo = geoip.lookup(ip);
      
      if (!geo) {
        return { country: 'Unknown', region: 'Unknown', city: 'Unknown' };
      }
      
      return {
        country: geo.country || 'Unknown',
        region: geo.region || 'Unknown',
        city: geo.city || 'Unknown'
      };
    } catch (error) {
      console.error('Error getting location from IP:', error);
      return { country: 'Unknown', region: 'Unknown', city: 'Unknown' };
    }
  }
  
  /**
   * Get expiry time in seconds from JWT expiry string
   * @param {string} expiresIn - JWT expiry string (e.g. '15m', '1h')
   * @returns {number} Expiry time in seconds
   * @private
   */
  _getExpiryTime(expiresIn) {
    const units = {
      s: 1,
      m: 60,
      h: 60 * 60,
      d: 24 * 60 * 60
    };
    
    const match = expiresIn.match(/^(\d+)([smhd])$/);
    
    if (match) {
      const [_, value, unit] = match;
      return parseInt(value) * units[unit];
    }
    
    // Default to 15 minutes
    return 15 * 60;
  }
  
  /**
   * Sanitize user object for safe return
   * @param {Object} user - User object
   * @returns {Object} Sanitized user object
   * @private
   */
  _sanitizeUser(user) {
    return {
      id: user.id,
      email: user.email,
      username: user.username,
      first_name: user.first_name,
      last_name: user.last_name,
      is_verified: user.is_verified,
      mfa_enabled: user.mfa_enabled,
      roles: user.roles
    };
  }
}

module.exports = new AuthService();