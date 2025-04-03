// src/services/auth/index.js
const { ApiError } = require('../../utils/apiError');
const userHelper = require('./userHelper');
const tokenHelper = require('./tokenHelper');
const mfaHelper = require('./mfaHelper');
const passwordHelper = require('./passwordHelper');
const socialAuthHelper = require('./socialAuthHelper');
const { sanitizeUser } = require('../../utils/security/userUtils');
const { recordLoginAttempt } = require('./activityHelper');

/**
 * Authentication Service
 * Main service for handling authentication-related operations
 * Delegates to specialized helper modules for better organization
 */
class AuthService {
  /**
   * Register a new user
   * @param {Object} userData - User registration data
   * @returns {Promise<Object>} Created user object
   */
  async registerUser(userData) {
    return await userHelper.createUser(userData);
  }
  
  /**
   * Authenticate a user and generate tokens
   * @param {string} email - User email
   * @param {string} password - User password
   * @param {string} mfaCode - MFA code (if enabled)
   * @param {Object} reqInfo - Request information
   * @param {boolean} useBackupCode - Whether to use backup code for MFA
   * @returns {Promise<Object>} Authentication result with tokens and user data
   */
  async authenticateUser(email, password, mfaCode, reqInfo, useBackupCode = false) {
    // Authenticate user
    const authResult = await userHelper.authenticateUser(
      email, password, mfaCode, useBackupCode, reqInfo
    );
    
    // If MFA is required, return early
    if (authResult.mfaRequired) {
      return authResult;
    }
    
    // Generate tokens for authenticated user
    const tokenResult = await tokenHelper.generateAuthTokens(
      authResult.user, reqInfo
    );
    
    // Return complete authentication result
    return {
      ...authResult,
      ...tokenResult
    };
  }
  
  /**
   * Refresh access token using refresh token
   * @param {string} refreshToken - Refresh token from cookie
   * @param {string} ipAddress - Client IP address
   * @param {string} userAgent - Client user agent
   * @returns {Promise<Object>} New access token and user data
   */
  async refreshAccessToken(refreshToken, ipAddress, userAgent) {
    return await tokenHelper.refreshAccessToken(refreshToken, ipAddress, userAgent);
  }
  
  /**
   * Log out a user
   * @param {string} refreshToken - Refresh token from cookie
   * @param {string} accessToken - Access token from authorization header
   * @param {Object} redisClient - Redis client for token blacklisting
   * @returns {Promise<boolean>} Success indicator
   */
  async logoutUser(refreshToken, accessToken, redisClient) {
    return await tokenHelper.revokeTokens(refreshToken, accessToken, redisClient);
  }
  
  /**
   * Verify a user's email
   * @param {string} token - Email verification token
   * @returns {Promise<Object>} Verified user data
   */
  async verifyEmail(token) {
    return await userHelper.verifyEmail(token);
  }
  
  /**
   * Request password reset
   * @param {string} email - User email
   * @returns {Promise<boolean>} Success indicator
   */
  async requestPasswordReset(email) {
    return await passwordHelper.requestPasswordReset(email);
  }
  
  /**
   * Reset password using token
   * @param {string} token - Password reset token
   * @param {string} password - New password
   * @returns {Promise<boolean>} Success indicator
   */
  async resetPassword(token, password) {
    return await passwordHelper.resetPassword(token, password);
  }
  
  /**
   * Get current user profile with sessions
   * @param {string} userId - User ID
   * @returns {Promise<Object>} User profile and active sessions
   */
  async getUserProfile(userId) {
    return await userHelper.getUserProfile(userId);
  }
  
  /**
   * Revoke a specific session
   * @param {string} sessionId - Session ID to revoke
   * @param {string} userId - User ID
   * @returns {Promise<boolean>} Success indicator
   */
  async revokeSession(sessionId, userId) {
    return await tokenHelper.revokeSession(sessionId, userId);
  }
  
  /**
   * Revoke all sessions except current one
   * @param {string} userId - User ID
   * @param {string} currentRefreshToken - Current refresh token to keep
   * @returns {Promise<number>} Number of revoked sessions
   */
  async revokeAllSessions(userId, currentRefreshToken) {
    return await tokenHelper.revokeAllSessions(userId, currentRefreshToken);
  }
  
  /**
   * Change user password
   * @param {string} userId - User ID
   * @param {string} currentPassword - Current password
   * @param {string} newPassword - New password
   * @param {string} currentRefreshToken - Current refresh token to keep
   * @param {Object} reqInfo - Request information for security alerts
   * @returns {Promise<boolean>} Success indicator
   */
  async changePassword(userId, currentPassword, newPassword, currentRefreshToken, reqInfo) {
    return await passwordHelper.changePassword(
      userId, currentPassword, newPassword, currentRefreshToken, reqInfo
    );
  }
  
  /**
   * Set up MFA for user
   * @param {string} userId - User ID
   * @returns {Promise<Object>} MFA secret and QR code
   */
  async setupMfa(userId) {
    return await mfaHelper.setupMfa(userId);
  }
  
  /**
   * Verify MFA code and enable MFA
   * @param {string} userId - User ID
   * @param {string} code - MFA verification code
   * @returns {Promise<boolean>} Success indicator
   */
  async verifyAndEnableMfa(userId, code) {
    return await mfaHelper.verifyAndEnableMfa(userId, code);
  }
  
  /**
   * Disable MFA for user
   * @param {string} userId - User ID
   * @param {string} code - MFA verification code or backup code
   * @param {boolean} useBackupCode - Whether using backup code
   * @returns {Promise<boolean>} Success indicator
   */
  async disableMfa(userId, code, useBackupCode = false) {
    return await mfaHelper.disableMfa(userId, code, useBackupCode);
  }
  
  /**
   * Recover MFA access using backup code
   * @param {string} userId - User ID
   * @param {string} backupCode - MFA backup code
   * @returns {Promise<boolean>} Success indicator
   */
  async recoverMfaWithBackupCode(userId, backupCode) {
    return await mfaHelper.recoverWithBackupCode(userId, backupCode);
  }
  
  /**
   * Generate new MFA backup codes
   * @param {string} userId - User ID
   * @param {string} mfaCode - MFA verification code
   * @returns {Promise<string[]>} New backup codes
   */
  async regenerateMfaBackupCodes(userId, mfaCode) {
    return await mfaHelper.regenerateBackupCodes(userId, mfaCode);
  }
  
  /**
   * Handle social login (Google/Facebook)
   * @param {string} provider - Social provider (google, facebook)
   * @param {Object} profile - User profile from social provider
   * @param {Object} reqInfo - Request information
   * @returns {Promise<Object>} Authentication result with tokens and user data
   */
  async handleSocialLogin(provider, profile, reqInfo) {
    return await socialAuthHelper.handleSocialLogin(provider, profile, reqInfo);
  }
}

// Export singleton instance
module.exports = new AuthService();