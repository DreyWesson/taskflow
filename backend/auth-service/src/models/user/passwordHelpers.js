/**
 * Password Management Helper Functions
 * Handles secure password operations and reset functionality
 */

const bcrypt = require('bcrypt');
const crypto = require('crypto');
const postgres = require('../../db/postgres');
const redis = require('../../db/redis');
const config = require('../../config');
const { ApiError } = require('../../utils/apiError');
const Token = require('../Token');

// Logger (replace with actual logger when implemented)
const logger = console;

/**
 * Hash a password with bcrypt
 * @param {string} password - Plain text password
 * @returns {Promise<string>} Hashed password
 */
const hashPassword = async (password) => {
  return await bcrypt.hash(password, config.password.saltRounds);
};

/**
 * Validate a password against a hash
 * @param {string} password - Plain text password
 * @param {string} hash - Hashed password
 * @returns {Promise<boolean>} True if password matches
 */
const validatePassword = async (password, hash) => {
  return await bcrypt.compare(password, hash);
};

/**
 * Check if a password meets complexity requirements
 * @param {string} password - Password to check
 * @returns {Object} Validation result with status and message
 */
const validatePasswordComplexity = (password) => {
  const result = {
    isValid: true,
    message: 'Password meets all requirements',
    issues: []
  };

  // Check length
  if (password.length < config.password.minLength) {
    result.isValid = false;
    result.issues.push(`Must be at least ${config.password.minLength} characters long`);
  }

  // Check for lowercase letters
  if (config.password.requireLowercase && !/[a-z]/.test(password)) {
    result.isValid = false;
    result.issues.push('Must contain at least one lowercase letter');
  }

  // Check for uppercase letters
  if (config.password.requireUppercase && !/[A-Z]/.test(password)) {
    result.isValid = false;
    result.issues.push('Must contain at least one uppercase letter');
  }

  // Check for numbers
  if (config.password.requireNumbers && !/\d/.test(password)) {
    result.isValid = false;
    result.issues.push('Must contain at least one number');
  }

  // Check for symbols
  if (config.password.requireSymbols && !/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    result.isValid = false;
    result.issues.push('Must contain at least one special character');
  }

  // Generate message if invalid
  if (!result.isValid) {
    result.message = `Password doesn't meet requirements: ${result.issues.join(', ')}`;
  }

  return result;
};

/**
 * Check if password is in the user's password history
 * @param {string} password - New password
 * @param {Object} user - User object with password and history
 * @returns {Promise<boolean>} True if password exists in history
 */
const isPasswordInHistory = async (password, user) => {
  if (!user || !password) return false;

  // Check current password
  const matchesCurrent = await validatePassword(password, user.password);
  if (matchesCurrent) return true;

  // Check password history if available
  if (config.password.maxHistory > 0 && user.password_history) {
    const history = Array.isArray(user.password_history) ? user.password_history : [];

    // Check against each historical password
    for (const historicalPassword of history) {
      const matchesHistory = await validatePassword(password, historicalPassword);
      if (matchesHistory) {
        return true;
      }
    }
  }

  return false;
};

/**
 * Update user's password history
 * @param {string} userId - User ID
 * @param {string} currentPassword - Current password hash
 * @param {Array} currentHistory - Current password history
 * @returns {Promise<Array>} Updated password history
 */
const updatePasswordHistory = async (userId, currentPassword, currentHistory = []) => {
  // Ensure history is an array
  let history = Array.isArray(currentHistory) ? [...currentHistory] : [];

  // Add current password to history
  history.unshift(currentPassword);

  // Keep only the max number of historical passwords
  if (history.length > config.password.maxHistory) {
    history = history.slice(0, config.password.maxHistory);
  }

  // Update the database
  await postgres.query(
    `UPDATE users 
     SET password_history = $1
     WHERE id = $2`,
    [JSON.stringify(history), userId]
  );

  return history;
};

/**
 * Change user's password with current password verification
 * @param {string} userId - User ID
 * @param {string} currentPassword - Current password
 * @param {string} newPassword - New password
 * @returns {Promise<boolean>} Success status
 */
const changePassword = async (userId, currentPassword, newPassword) => {
  try {
    // Get user with password and history
    const user = await postgres.queryOne(
      'SELECT password, password_history FROM users WHERE id = $1',
      [userId]
    );
    
    if (!user) {
      throw new ApiError('User not found', 404);
    }
    
    // Validate current password
    const isValid = await validatePassword(currentPassword, user.password);
    if (!isValid) {
      throw new ApiError('Current password is incorrect', 400, 'INVALID_PASSWORD');
    }
    
    // Check password complexity
    const complexityResult = validatePasswordComplexity(newPassword);
    if (!complexityResult.isValid) {
      throw new ApiError(complexityResult.message, 400, 'INVALID_PASSWORD');
    }
    
    // Check against password history
    const isInHistory = await isPasswordInHistory(newPassword, user);
    if (isInHistory) {
      throw new ApiError(
        `Cannot reuse any of your last ${config.password.maxHistory} passwords`, 
        400, 
        'PASSWORD_REUSE'
      );
    }
    
    // Hash new password
    const hashedPassword = await hashPassword(newPassword);
    
    // Update password, history, and reset attempts
    await postgres.transaction(async (client) => {
      // Update password
      await client.query(
        `UPDATE users 
         SET password = $1, 
             password_changed_at = NOW(),
             login_attempts = 0,
             account_locked_until = NULL,
             updated_at = NOW()
         WHERE id = $2`,
        [hashedPassword, userId]
      );
      
      // Update password history
      await updatePasswordHistory(userId, user.password, user.password_history);
      
      // Revoke all refresh tokens for security if configured
      if (config.security.revokeTokensOnPasswordChange) {
        await Token.revokeRefreshToken(null, {
          userId,
          revokeAll: true,
          reason: 'Password changed'
        });
      }
    });
    
    // Clear user cache
    if (redis.isConnected) {
      await redis.del(`user:${userId}`);
    }
    
    return true;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error changing password for user ${userId}:`, error);
    throw new ApiError('Failed to change password', 500);
  }
};

/**
 * Generate a password reset token
 * @returns {string} Random token
 */
const generateResetToken = () => {
  return crypto.randomBytes(32).toString('hex');
};

/**
 * Create a password reset token for a user
 * @param {string} email - User email
 * @returns {Promise<Object>} Reset token info or null if user not found
 */
const createPasswordResetToken = async (email) => {
  try {
    // Check if user exists
    const user = await postgres.queryOne(
      'SELECT id, email, is_active FROM users WHERE email = $1',
      [email.toLowerCase()]
    );
    
    if (!user || !user.is_active) {
      return null;
    }
    
    // Generate reset token
    const resetToken = generateResetToken();
    const tokenExpiry = new Date(Date.now() + (config.email.resetPasswordTokenExpiry * 1000));
    
    // Hash token for secure storage
    const hashedToken = crypto
      .createHash('sha256')
      .update(resetToken)
      .digest('hex');
    
    // Store token in database
    await postgres.query(
      `UPDATE users 
       SET reset_token = $1, 
           reset_token_expires_at = $2,
           updated_at = NOW()
       WHERE id = $3`,
      [hashedToken, tokenExpiry, user.id]
    );
    
    return {
      userId: user.id,
      email: user.email,
      resetToken, // Return unhashed token to be sent via email
      expiresAt: tokenExpiry
    };
  } catch (error) {
    logger.error(`Error creating password reset token for ${email}:`, error);
    throw new ApiError('Failed to create password reset token', 500);
  }
};

/**
 * Reset password using reset token
 * @param {string} resetToken - Reset token
 * @param {string} newPassword - New password
 * @returns {Promise<boolean>} Success status
 */
const resetPassword = async (resetToken, newPassword) => {
  try {
    // Check password complexity
    const complexityResult = validatePasswordComplexity(newPassword);
    if (!complexityResult.isValid) {
      throw new ApiError(complexityResult.message, 400, 'INVALID_PASSWORD');
    }
    
    // Hash token for lookup
    const hashedToken = crypto
      .createHash('sha256')
      .update(resetToken)
      .digest('hex');
    
    // Find user with valid token
    const user = await postgres.queryOne(
      `SELECT id, password, password_history 
       FROM users 
       WHERE reset_token = $1 AND reset_token_expires_at > NOW()`,
      [hashedToken]
    );
    
    if (!user) {
      throw new ApiError('Invalid or expired reset token', 400, 'INVALID_TOKEN');
    }
    
    // Check against password history
    const isInHistory = await isPasswordInHistory(newPassword, user);
    if (isInHistory) {
      throw new ApiError(
        `Cannot reuse any of your last ${config.password.maxHistory} passwords`, 
        400, 
        'PASSWORD_REUSE'
      );
    }
    
    // Hash new password
    const hashedPassword = await hashPassword(newPassword);
    
    // Update password, clear token, and update history
    await postgres.transaction(async (client) => {
      // Update password
      await client.query(
        `UPDATE users 
         SET password = $1, 
             reset_token = NULL, 
             reset_token_expires_at = NULL,
             login_attempts = 0,
             account_locked_until = NULL,
             password_changed_at = NOW(),
             updated_at = NOW()
         WHERE id = $2`,
        [hashedPassword, user.id]
      );
      
      // Update password history
      await updatePasswordHistory(user.id, user.password, user.password_history);
      
      // Revoke all refresh tokens for security
      await Token.revokeRefreshToken(null, {
        userId: user.id,
        revokeAll: true,
        reason: 'Password reset'
      });
    });
    
    // Clear user cache
    if (redis.isConnected) {
      await redis.del(`user:${user.id}`);
    }
    
    return true;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error('Error resetting password:', error);
    throw new ApiError('Failed to reset password', 500);
  }
};

module.exports = {
  hashPassword,
  validatePassword,
  validatePasswordComplexity,
  isPasswordInHistory,
  updatePasswordHistory,
  changePassword,
  generateResetToken,
  createPasswordResetToken,
  resetPassword
};