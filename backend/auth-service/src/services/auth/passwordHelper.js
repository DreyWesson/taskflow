// src/services/auth/passwordHelper.js
const crypto = require('crypto');
const config = require('../../config');
const db = require('../../db/postgres');
const User = require('../../models/User');
const Token = require('../../models/Token');
const { ApiError } = require('../../utils/apiError');
const emailService = require('../../utils/emailService');
const { sanitizeUser } = require('../../utils/security/userUtils');

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @throws {ApiError} If validation fails
 */
function validatePasswordStrength(password) {
  if (!password || password.length < config.PASSWORD_MIN_LENGTH) {
    throw new ApiError(400, `Password must be at least ${config.PASSWORD_MIN_LENGTH} characters`);
  }
  
  // Check for common passwords
  const commonPasswords = [
    'password', 'password123', '123456', '12345678', 'qwerty', 
    'admin', 'welcome', 'letmein', 'abc123', '123abc', 
    'admin123', 'test123', 'password1', 'qwerty123', 'football'
  ];
  
  if (commonPasswords.includes(password.toLowerCase())) {
    throw new ApiError(400, 'Password is too common. Please choose a stronger password.');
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
  
  // Check for repeating patterns
  if (/(.)\1{2,}/.test(password)) { // Same character repeated 3+ times
    throw new ApiError(400, 'Password contains repeating characters. Please choose a stronger password.');
  }
  
  // Check for sequential characters
  const sequences = ['abcdefghijklmnopqrstuvwxyz', '01234567890', 'qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
  const lowercasePassword = password.toLowerCase();
  
  for (const seq of sequences) {
    for (let i = 0; i < seq.length - 2; i++) {
      const fragment = seq.substring(i, i + 3);
      if (lowercasePassword.includes(fragment)) {
        throw new ApiError(400, 'Password contains sequential characters. Please choose a stronger password.');
      }
    }
  }
}

/**
 * Request password reset
 * @param {string} email - User email
 * @returns {Promise<boolean>} Success indicator
 */
async function requestPasswordReset(email) {
  try {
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
    await emailService.sendPasswordResetEmail(result.user.email, resetUrl);
    
    return true;
  } catch (error) {
    console.error('Error requesting password reset:', error);
    // For security, continue to return success even if there was an error
    return true;
  }
}

/**
 * Reset password using token
 * @param {string} token - Password reset token
 * @param {string} password - New password
 * @returns {Promise<boolean>} Success indicator
 */
async function resetPassword(token, password) {
  try {
    if (!token || !password) {
      throw new ApiError(400, 'Token and password are required');
    }
    
    // Validate password strength
    validatePasswordStrength(password);
    
    // Reset password
    const success = await User.resetPassword(token, password);
    
    if (!success) {
      throw new ApiError(400, 'Invalid or expired token');
    }
    
    return true;
  } catch (error) {
    console.error('Error resetting password:', error);
    throw error;
  }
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
async function changePassword(
  userId, currentPassword, newPassword, currentRefreshToken, reqInfo = null
) {
  try {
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
    validatePasswordStrength(newPassword);
    
    // Check if password exists in history
    const isInHistory = await User.isPasswordInHistory(userId, newPassword);
    if (isInHistory) {
      throw new ApiError(400, 'Password has been used recently. Please choose a different password.');
    }
    
    // Change password
    const passwordChanged = await User.changePassword(userId, newPassword);
    
    if (!passwordChanged) {
      throw new ApiError(500, 'Failed to change password');
    }
    
    // Revoke all refresh tokens except current one
    let revokedCount = 0;
    
    if (currentRefreshToken) {
      revokedCount = await revokeOtherSessions(userId, currentRefreshToken);
    }
    
    // Send security alert if request info is provided
    if (reqInfo && user.email) {
      try {
        const deviceUtils = require('../../utils/security/deviceUtils');
        const now = new Date();
        const deviceInfo = reqInfo.userAgent 
          ? deviceUtils.parseDeviceInfo(reqInfo.userAgent) 
          : { device: 'Unknown', browser: 'Unknown', os: 'Unknown' };
        
        const location = reqInfo.ipAddress 
          ? deviceUtils.getLocationFromIp(reqInfo.ipAddress) 
          : { city: 'Unknown', region: 'Unknown', country: 'Unknown' };
        
        const alertInfo = {
          title: 'Password Changed',
          description: `Your password was recently changed. ${revokedCount > 0 ? `All other sessions (${revokedCount}) have been logged out.` : ''}`,
          time: now.toISOString(),
          device: `${deviceInfo.device} (${deviceInfo.browser} on ${deviceInfo.os})`,
          location: deviceUtils.formatLocation(location),
          ipAddress: reqInfo.ipAddress || 'Unknown',
          securityUrl: `${config.FRONTEND_URL}/account/security`
        };
        
        await emailService.sendSecurityAlertEmail(user.email, alertInfo);
      } catch (error) {
        console.error('Error sending password change alert:', error);
        // Don't throw error - password change was successful
      }
    }
    
    return true;
  } catch (error) {
    console.error('Error changing password:', error);
    throw error;
  }
}

/**
 * Revoke all sessions except current one
 * @param {string} userId - User ID
 * @param {string} currentRefreshToken - Current refresh token to keep
 * @returns {Promise<number>} Number of revoked sessions
 */
async function revokeOtherSessions(userId, currentRefreshToken) {
  try {
    // Get all active sessions
    const sessions = await Token.getUserSessions(userId);
    
    if (!currentRefreshToken) {
      throw new ApiError(400, 'Current refresh token is required');
    }
    
    // Revoke all sessions except the current one
    let revokedCount = 0;
    const tokenHash = Token.hashToken(currentRefreshToken);
    
    for (const session of sessions) {
      const tokenDetails = await db.query(
        'SELECT token_hash FROM refresh_tokens WHERE id = $1',
        [session.id]
      );
      
      // Skip the current session
      if (tokenDetails.rows.length > 0 && tokenDetails.rows[0].token_hash === tokenHash) {
        continue;
      }
      
      // Revoke other sessions
      await Token.revokeSession(session.id, userId);
      revokedCount++;
    }
    
    return revokedCount;
  } catch (error) {
    console.error('Error revoking other sessions:', error);
    throw error;
  }
}

/**
 * Check if user's password needs to be changed (too old)
 * @param {string} userId - User ID
 * @param {number} maxAgeDays - Maximum password age in days
 * @returns {Promise<boolean>} True if password change is recommended
 */
async function isPasswordChangeRecommended(userId, maxAgeDays = 90) {
  try {
    // Get last password change date
    const result = await db.query(
      `SELECT created_at FROM password_history
       WHERE user_id = $1
       ORDER BY created_at DESC
       LIMIT 1`,
      [userId]
    );
    
    if (result.rows.length === 0) {
      return false; // No password history found
    }
    
    const lastChanged = new Date(result.rows[0].created_at);
    const now = new Date();
    const daysDifference = Math.floor((now - lastChanged) / (1000 * 60 * 60 * 24));
    
    return daysDifference > maxAgeDays;
  } catch (error) {
    console.error('Error checking password age:', error);
    return false;
  }
}

module.exports = {
  validatePasswordStrength,
  requestPasswordReset,
  resetPassword,
  changePassword,
  revokeOtherSessions,
  isPasswordChangeRecommended
};