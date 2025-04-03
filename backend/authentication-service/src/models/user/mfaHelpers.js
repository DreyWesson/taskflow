/**
 * Multi-Factor Authentication Helper Functions
 * Handles MFA setup, verification, and management
 */

const crypto = require('crypto');
const speakeasy = require('speakeasy');
const QRCode = require('qrcode');
const postgres = require('../../db/postgres');
const redis = require('../../db/redis');
const config = require('../../config');
const { ApiError } = require('../../utils/apiError');
const Token = require('../Token');
const { validatePassword } = require('./passwordHelpers');

// Logger (replace with actual logger when implemented)
const logger = console;

/**
 * Generate a new MFA secret
 * @param {string} email - User email for secret label
 * @returns {Object} MFA secret info
 */
const generateMfaSecret = (email) => {
  try {
    // Generate a new secret
    const secret = speakeasy.generateSecret({
      length: 20,
      name: `${config.security.mfa.issuer}:${email}`,
      issuer: config.security.mfa.issuer
    });
    
    return {
      base32: secret.base32,
      otpauth_url: secret.otpauth_url
    };
  } catch (error) {
    logger.error('Error generating MFA secret:', error);
    throw new ApiError('Failed to generate MFA secret', 500);
  }
};

/**
 * Generate a QR code for MFA setup
 * @param {string} otpauthUrl - OTP Auth URL
 * @returns {Promise<string>} QR code data URL
 */
const generateQrCode = async (otpauthUrl) => {
  try {
    return await QRCode.toDataURL(otpauthUrl);
  } catch (error) {
    logger.error('Error generating QR code:', error);
    throw new ApiError('Failed to generate QR code', 500);
  }
};

/**
 * Start MFA setup process
 * @param {string} userId - User ID
 * @param {string} email - User email
 * @returns {Promise<Object>} MFA setup data
 */
const initiateMfaSetup = async (userId, email) => {
  try {
    // Generate a new secret
    const secret = generateMfaSecret(email);
    
    // Store the secret temporarily
    const secretKey = `mfa:setup:${userId}`;
    if (redis.isConnected || redis.isFallbackActive) {
      // Use Redis if available
      await redis.set(secretKey, { secret: secret.base32 }, 600); // 10 minutes
    } else {
      // Otherwise, store in the database temporarily
      await postgres.query(
        `UPDATE users 
         SET mfa_temp_secret = $1,
             mfa_temp_secret_expires_at = NOW() + INTERVAL '10 minutes',
             updated_at = NOW()
         WHERE id = $2`,
        [secret.base32, userId]
      );
    }
    
    // Generate QR code
    const qrCode = await generateQrCode(secret.otpauth_url);
    
    return {
      secret: secret.base32,
      qrCode,
      otpauthUrl: secret.otpauth_url
    };
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error initiating MFA setup for user ${userId}:`, error);
    throw new ApiError('Failed to initiate MFA setup', 500);
  }
};

/**
 * Verify MFA token during setup
 * @param {string} userId - User ID
 * @param {string} token - MFA token/code
 * @returns {Promise<boolean>} Success status
 */
const verifyMfaSetup = async (userId, token) => {
  try {
    let secret = null;
    
    // Get the secret
    if (redis.isConnected || redis.isFallbackActive) {
      // Try Redis first
      const savedData = await redis.get(`mfa:setup:${userId}`);
      if (savedData && savedData.secret) {
        secret = savedData.secret;
      }
    }
    
    // If not in Redis, check the database
    if (!secret) {
      const userData = await postgres.queryOne(
        `SELECT mfa_temp_secret
         FROM users
         WHERE id = $1 AND mfa_temp_secret_expires_at > NOW()`,
        [userId]
      );
      
      if (userData && userData.mfa_temp_secret) {
        secret = userData.mfa_temp_secret;
      }
    }
    
    if (!secret) {
      throw new ApiError('MFA setup session expired or not found', 400, 'INVALID_MFA_SETUP');
    }
    
    // Verify the token
    const verified = speakeasy.totp.verify({
      secret: secret,
      encoding: config.security.mfa.totpEncoding,
      token: token,
      window: config.security.mfa.totpWindowPast
    });
    
    if (!verified) {
      throw new ApiError('Invalid MFA token', 400, 'INVALID_MFA_TOKEN');
    }
    
    // Successfully verified, save the secret permanently
    await postgres.query(
      `UPDATE users 
       SET mfa_secret = $1, 
           mfa_temp_secret = NULL,
           mfa_temp_secret_expires_at = NULL,
           updated_at = NOW()
       WHERE id = $2`,
      [secret, userId]
    );
    
    // Clean up Redis if used
    if (redis.isConnected || redis.isFallbackActive) {
      await redis.del(`mfa:setup:${userId}`);
    }
    
    // Clear user cache
    if (redis.isConnected) {
      await redis.del(`user:${userId}`);
    }
    
    return true;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error verifying MFA setup for user ${userId}:`, error);
    throw new ApiError('Failed to verify MFA setup', 500);
  }
};

/**
 * Enable MFA for a user after setup is verified
 * @param {string} userId - User ID
 * @returns {Promise<boolean>} Success status
 */
const enableMfa = async (userId) => {
  try {
    // Check if MFA secret is set
    const user = await postgres.queryOne(
      'SELECT mfa_secret FROM users WHERE id = $1',
      [userId]
    );
    
    if (!user || !user.mfa_secret) {
      throw new ApiError('MFA not set up', 400, 'MFA_NOT_SETUP');
    }
    
    // Enable MFA
    await postgres.query(
      `UPDATE users 
       SET mfa_enabled = true, 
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
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error enabling MFA for user ${userId}:`, error);
    throw new ApiError('Failed to enable MFA', 500);
  }
};

/**
 * Verify MFA token during login
 * @param {string} userId - User ID
 * @param {string} token - MFA token/code
 * @returns {Promise<boolean>} True if token is valid
 */
const verifyMfaToken = async (userId, token) => {
  try {
    // Get user's MFA secret
    const user = await postgres.queryOne(
      'SELECT mfa_secret, mfa_enabled FROM users WHERE id = $1',
      [userId]
    );
    
    if (!user) {
      throw new ApiError('User not found', 404);
    }
    
    if (!user.mfa_enabled || !user.mfa_secret) {
      throw new ApiError('MFA not enabled for this user', 400, 'MFA_NOT_ENABLED');
    }
    
    // Verify the token
    const verified = speakeasy.totp.verify({
      secret: user.mfa_secret,
      encoding: config.security.mfa.totpEncoding,
      token: token,
      window: Math.max(
        config.security.mfa.totpWindowPast,
        config.security.mfa.totpWindowFuture
      )
    });
    
    if (!verified) {
      throw new ApiError('Invalid MFA token', 400, 'INVALID_MFA_TOKEN');
    }
    
    return true;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error verifying MFA token for user ${userId}:`, error);
    throw new ApiError('Failed to verify MFA token', 500);
  }
};

/**
 * Disable MFA for a user
 * @param {string} userId - User ID
 * @param {string} password - Password for verification
 * @returns {Promise<boolean>} Success status
 */
const disableMfa = async (userId, password) => {
  try {
    // Verify password
    const user = await postgres.queryOne(
      'SELECT password FROM users WHERE id = $1',
      [userId]
    );
    
    if (!user) {
      throw new ApiError('User not found', 404);
    }
    
    const isValid = await validatePassword(password, user.password);
    if (!isValid) {
      throw new ApiError('Password is incorrect', 400, 'INVALID_PASSWORD');
    }
    
    // Disable MFA
    await postgres.query(
      `UPDATE users 
       SET mfa_enabled = false, 
           mfa_secret = NULL,
           updated_at = NOW()
       WHERE id = $1`,
      [userId]
    );
    
    // Clear user cache
    if (redis.isConnected) {
      await redis.del(`user:${userId}`);
    }
    
    // Revoke all refresh tokens for security
    if (config.security.revokeTokensOnMFAChange) {
      await Token.revokeRefreshToken(null, {
        userId,
        revokeAll: true,
        reason: 'MFA disabled'
      });
    }
    
    return true;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error disabling MFA for user ${userId}:`, error);
    throw new ApiError('Failed to disable MFA', 500);
  }
};

/**
 * Generate backup codes for MFA
 * @param {string} userId - User ID
 * @param {number} count - Number of backup codes to generate
 * @returns {Promise<Array<string>>} Generated backup codes
 */
const generateMfaBackupCodes = async (userId, count = 10) => {
  try {
    // Generate random codes
    const codes = [];
    for (let i = 0; i < count; i++) {
      // Format: XXXX-XXXX-XXXX (12 alphanumeric chars in groups of 4)
      const code = [
        crypto.randomBytes(2).toString('hex').toUpperCase(),
        crypto.randomBytes(2).toString('hex').toUpperCase(),
        crypto.randomBytes(2).toString('hex').toUpperCase()
      ].join('-');
      
      codes.push(code);
    }
    
    // Hash the codes for storage
    const hashedCodes = codes.map(code => {
      return crypto.createHash('sha256').update(code).digest('hex');
    });
    
    // Store the hashed codes
    await postgres.query(
      `UPDATE users 
       SET mfa_backup_codes = $1,
           updated_at = NOW()
       WHERE id = $2`,
      [JSON.stringify(hashedCodes), userId]
    );
    
    // Clear user cache
    if (redis.isConnected) {
      await redis.del(`user:${userId}`);
    }
    
    // Return plain text codes to be shown to the user
    return codes;
  } catch (error) {
    logger.error(`Error generating MFA backup codes for user ${userId}:`, error);
    throw new ApiError('Failed to generate backup codes', 500);
  }
};

/**
 * Verify MFA backup code
 * @param {string} userId - User ID
 * @param {string} backupCode - Backup code to verify
 * @returns {Promise<boolean>} True if backup code is valid
 */
const verifyMfaBackupCode = async (userId, backupCode) => {
  try {
    // Normalize the backup code (remove spaces, dashes, etc.)
    const normalizedCode = backupCode.replace(/[^A-Z0-9]/gi, '').toUpperCase();
    
    // Re-format the code to match the stored format
    const formattedCode = [
      normalizedCode.substring(0, 4),
      normalizedCode.substring(4, 8),
      normalizedCode.substring(8, 12)
    ].join('-');
    
    // Hash the code for comparison
    const hashedCode = crypto.createHash('sha256').update(formattedCode).digest('hex');
    
    // Get user's backup codes
    const user = await postgres.queryOne(
      'SELECT mfa_backup_codes FROM users WHERE id = $1',
      [userId]
    );
    
    if (!user || !user.mfa_backup_codes) {
      return false;
    }
    
    // Parse backup codes
    const backupCodes = JSON.parse(user.mfa_backup_codes);
    if (!Array.isArray(backupCodes)) {
      return false;
    }
    
    // Check if the code exists
    const codeIndex = backupCodes.indexOf(hashedCode);
    if (codeIndex === -1) {
      return false;
    }
    
    // Remove the used code
    backupCodes.splice(codeIndex, 1);
    
    // Update the backup codes
    await postgres.query(
      `UPDATE users 
       SET mfa_backup_codes = $1,
           updated_at = NOW()
       WHERE id = $2`,
      [JSON.stringify(backupCodes), userId]
    );
    
    // Clear user cache
    if (redis.isConnected) {
      await redis.del(`user:${userId}`);
    }
    
    return true;
  } catch (error) {
    logger.error(`Error verifying MFA backup code for user ${userId}:`, error);
    throw new ApiError('Failed to verify backup code', 500);
  }
};

module.exports = {
  generateMfaSecret,
  generateQrCode,
  initiateMfaSetup,
  verifyMfaSetup,
  enableMfa,
  verifyMfaToken,
  disableMfa,
  generateMfaBackupCodes,
  verifyMfaBackupCode
};