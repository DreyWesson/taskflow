/**
 * Email Management Helper Functions
 * Handles email verification and change operations
 */

const crypto = require('crypto');
const postgres = require('../../db/postgres');
const redis = require('../../db/redis');
const config = require('../../config');
const { ApiError } = require('../../utils/apiError');
const Token = require('../Token');
const { validatePassword } = require('./passwordHelpers');

// Logger (replace with actual logger when implemented)
const logger = console;

/**
 * Generate a random verification token
 * @returns {string} Verification token
 */
const generateVerificationToken = () => {
  return crypto.randomBytes(32).toString('hex');
};

/**
 * Create a verification token for a new user
 * @param {string} userId - User ID
 * @returns {Promise<string>} Verification token
 */
const createVerificationToken = async (userId) => {
  try {
    const token = generateVerificationToken();
    
    await postgres.query(
      `UPDATE users 
       SET verification_token = $1,
           updated_at = NOW()
       WHERE id = $2`,
      [token, userId]
    );
    
    return token;
  } catch (error) {
    logger.error(`Error creating verification token for user ${userId}:`, error);
    throw new ApiError('Failed to create verification token', 500);
  }
};

/**
 * Verify user's email with verification token
 * @param {string} token - Verification token
 * @returns {Promise<Object>} User data if verified
 */
const verifyEmail = async (token) => {
  try {
    // Find user with this verification token
    const user = await postgres.queryOne(
      `SELECT id 
       FROM users 
       WHERE verification_token = $1 AND is_email_verified = false`,
      [token]
    );
    
    if (!user) {
      throw new ApiError('Invalid verification token', 400, 'INVALID_TOKEN');
    }
    
    // Update user as verified
    await postgres.query(
      `UPDATE users 
       SET is_email_verified = true, 
           verification_token = NULL,
           updated_at = NOW()
       WHERE id = $1`,
      [user.id]
    );
    
    // Clear user cache
    if (redis.isConnected) {
      await redis.del(`user:${user.id}`);
    }
    
    return { userId: user.id, verified: true };
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error verifying email with token ${token}:`, error);
    throw new ApiError('Failed to verify email', 500);
  }
};

/**
 * Request a new verification email
 * @param {string} email - User email address
 * @returns {Promise<Object>} Verification token info or null if user not found/already verified
 */
const requestVerificationEmail = async (email) => {
  try {
    // Check if user exists and needs verification
    const user = await postgres.queryOne(
      `SELECT id, email, is_email_verified 
       FROM users 
       WHERE email = $1`,
      [email.toLowerCase()]
    );
    
    if (!user) {
      return null;
    }
    
    // If already verified, nothing to do
    if (user.is_email_verified) {
      return { alreadyVerified: true };
    }
    
    // Generate a new token
    const token = generateVerificationToken();
    
    // Store new token
    await postgres.query(
      `UPDATE users 
       SET verification_token = $1,
           updated_at = NOW()
       WHERE id = $2`,
      [token, user.id]
    );
    
    return {
      userId: user.id,
      email: user.email,
      verificationToken: token
    };
  } catch (error) {
    logger.error(`Error requesting verification email for ${email}:`, error);
    throw new ApiError('Failed to request verification email', 500);
  }
};

/**
 * Initiate email change process
 * @param {string} userId - User ID
 * @param {string} newEmail - New email address
 * @param {string} password - Current password for verification
 * @returns {Promise<Object>} Email change info
 */
const initiateEmailChange = async (userId, newEmail, password) => {
  try {
    // Check if new email is valid
    if (!newEmail || !newEmail.includes('@')) {
      throw new ApiError('Invalid email address', 400, 'INVALID_EMAIL');
    }
    
    // Verify user exists and password is correct
    const user = await postgres.queryOne(
      'SELECT id, email, password FROM users WHERE id = $1',
      [userId]
    );
    
    if (!user) {
      throw new ApiError('User not found', 404);
    }
    
    // Validate password
    const isValid = await validatePassword(password, user.password);
    if (!isValid) {
      throw new ApiError('Current password is incorrect', 400, 'INVALID_PASSWORD');
    }
    
    // Check if new email is already in use
    const existingUser = await postgres.queryOne(
      'SELECT id FROM users WHERE email = $1 AND id != $2',
      [newEmail.toLowerCase(), userId]
    );
    
    if (existingUser) {
      throw new ApiError('Email already in use', 409, 'EMAIL_IN_USE');
    }
    
    // Generate verification token
    const verificationToken = generateVerificationToken();
    const tokenExpiry = new Date(Date.now() + (config.email.verificationTokenExpiry * 1000));
    
    // Store pending email change
    await postgres.query(
      `UPDATE users 
       SET new_email = $1, 
           new_email_token = $2,
           new_email_token_expires_at = $3,
           updated_at = NOW()
       WHERE id = $4`,
      [newEmail.toLowerCase(), verificationToken, tokenExpiry, userId]
    );
    
    return {
      userId,
      currentEmail: user.email,
      newEmail,
      verificationToken,
      expiresAt: tokenExpiry
    };
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error initiating email change for user ${userId}:`, error);
    throw new ApiError('Failed to initiate email change', 500);
  }
};

/**
 * Complete email change with verification token
 * @param {string} token - Verification token
 * @returns {Promise<Object>} Updated user info
 */
const completeEmailChange = async (token) => {
  try {
    // Find user with valid email change token
    const user = await postgres.queryOne(
      `SELECT id, email, new_email 
       FROM users 
       WHERE new_email_token = $1 AND new_email_token_expires_at > NOW()`,
      [token]
    );
    
    if (!user || !user.new_email) {
      throw new ApiError('Invalid or expired token', 400, 'INVALID_TOKEN');
    }
    
    // Update email and clear pending email change
    await postgres.query(
      `UPDATE users 
       SET email = $1, 
           new_email = NULL, 
           new_email_token = NULL,
           new_email_token_expires_at = NULL,
           is_email_verified = true,
           updated_at = NOW()
       WHERE id = $2`,
      [user.new_email, user.id]
    );
    
    // Clear user cache
    if (redis.isConnected) {
      await redis.del(`user:${user.id}`);
    }
    
    // Revoke all refresh tokens for security
    if (config.security.revokeTokensOnEmailChange) {
      await Token.revokeRefreshToken(null, {
        userId: user.id,
        revokeAll: true,
        reason: 'Email changed'
      });
    }
    
    return {
      userId: user.id,
      oldEmail: user.email,
      newEmail: user.new_email,
      success: true
    };
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error completing email change with token ${token}:`, error);
    throw new ApiError('Failed to complete email change', 500);
  }
};

/**
 * Cancel a pending email change
 * @param {string} userId - User ID
 * @returns {Promise<boolean>} Success status
 */
const cancelEmailChange = async (userId) => {
  try {
    // Clear pending email change
    await postgres.query(
      `UPDATE users 
       SET new_email = NULL, 
           new_email_token = NULL,
           new_email_token_expires_at = NULL,
           updated_at = NOW()
       WHERE id = $1`,
      [userId]
    );
    
    // Clear user cache
    if (redis.isConnected) {
      await redis.del(`user:${userId}`);
    }
    
    return true;
  } catch (error) {
    logger.error(`Error canceling email change for user ${userId}:`, error);
    throw new ApiError('Failed to cancel email change', 500);
  }
};

module.exports = {
  generateVerificationToken,
  createVerificationToken,
  verifyEmail,
  requestVerificationEmail,
  initiateEmailChange,
  completeEmailChange,
  cancelEmailChange
};