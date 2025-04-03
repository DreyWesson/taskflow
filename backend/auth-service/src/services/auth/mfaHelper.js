// src/services/auth/mfaHelper.js
const speakeasy = require('speakeasy');
const qrcode = require('qrcode');
const config = require('../../config');
const db = require('../../db/postgres');
const User = require('../../models/User');
const { ApiError } = require('../../utils/apiError');

/**
 * Set up MFA for user
 * @param {string} userId - User ID
 * @returns {Promise<Object>} MFA secret, QR code, and backup codes
 */
async function setupMfa(userId) {
  try {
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
    
    // Generate backup codes for recovery
    const backupCodes = await User.generateMfaBackupCodes(userId);
    
    // Generate QR code for the secret
    const qrCodeDataUrl = await qrcode.toDataURL(secret.otpauth_url);
    
    // Store the secret in a temporary field, not directly in mfa_secret
    // This way the secret isn't stored permanently until verified
    await User.update(userId, {
      temp_mfa_secret: secret.base32,
      mfa_enabled: false
    });
    
    return {
      secret: secret.base32,
      qrCode: qrCodeDataUrl,
      backupCodes
    };
  } catch (error) {
    console.error('Error setting up MFA:', error);
    throw error;
  }
}

/**
 * Verify MFA code and enable MFA
 * @param {string} userId - User ID
 * @param {string} code - MFA verification code
 * @returns {Promise<boolean>} Success indicator
 */
async function verifyAndEnableMfa(userId, code) {
  try {
    if (!code) {
      throw new ApiError(400, 'MFA code is required');
    }
    
    // Get user
    const user = await User.findById(userId);
    
    if (!user) {
      throw new ApiError(404, 'User not found');
    }
    
    if (!user.temp_mfa_secret) {
      throw new ApiError(400, 'MFA setup not initiated');
    }
    
    // Verify the code against temporary secret
    const verified = speakeasy.totp.verify({
      secret: user.temp_mfa_secret,
      encoding: 'base32',
      token: code,
      window: 1 // Allow 30 seconds clock skew
    });
    
    if (!verified) {
      throw new ApiError(400, 'Invalid MFA code');
    }
    
    // Move secret from temporary field to permanent and enable MFA
    await db.query(
      `UPDATE users SET 
        mfa_secret = temp_mfa_secret,
        temp_mfa_secret = NULL,
        mfa_enabled = true,
        updated_at = NOW()
      WHERE id = $1`,
      [userId]
    );
    
    return true;
  } catch (error) {
    console.error('Error verifying MFA code:', error);
    throw error;
  }
}

/**
 * Disable MFA for user
 * @param {string} userId - User ID
 * @param {string} code - MFA verification code
 * @param {boolean} useBackupCode - Whether the provided code is a backup code
 * @returns {Promise<boolean>} Success indicator
 */
async function disableMfa(userId, code, useBackupCode = false) {
  try {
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
    
    let verified = false;
    
    if (useBackupCode) {
      // Verify with backup code
      verified = await User.verifyMfaBackupCode(userId, code);
    } else {
      // Verify with regular MFA code
      verified = speakeasy.totp.verify({
        secret: user.mfa_secret,
        encoding: 'base32',
        token: code,
        window: 1 // Allow 30 seconds clock skew
      });
    }
    
    if (!verified) {
      throw new ApiError(400, useBackupCode ? 'Invalid backup code' : 'Invalid MFA code');
    }
    
    // Disable MFA and clear all MFA-related data
    await db.query(
      `UPDATE users SET 
        mfa_enabled = false,
        mfa_secret = NULL,
        temp_mfa_secret = NULL,
        mfa_backup_codes = NULL,
        updated_at = NOW()
      WHERE id = $1`,
      [userId]
    );
    
    return true;
  } catch (error) {
    console.error('Error disabling MFA:', error);
    throw error;
  }
}

/**
 * Verify MFA code for authentication
 * @param {Object} user - User object
 * @param {string} mfaCode - MFA code
 * @param {boolean} useBackupCode - Whether to use backup code
 * @returns {Promise<boolean>} Verification result
 */
async function verifyMfaCode(user, mfaCode, useBackupCode = false) {
  try {
    if (!user.mfa_enabled || !user.mfa_secret) {
      return true; // MFA not enabled, consider it verified
    }
    
    if (!mfaCode) {
      return false;
    }
    
    if (useBackupCode) {
      return await User.verifyMfaBackupCode(user.id, mfaCode);
    }
    
    // Verify with TOTP
    return speakeasy.totp.verify({
      secret: user.mfa_secret,
      encoding: 'base32',
      token: mfaCode,
      window: 1 // Allow 30 seconds clock skew
    });
  } catch (error) {
    console.error('Error verifying MFA code:', error);
    return false;
  }
}

/**
 * Recover MFA access using backup code
 * @param {string} userId - User ID
 * @param {string} backupCode - MFA backup code
 * @returns {Promise<boolean>} Success indicator
 */
async function recoverWithBackupCode(userId, backupCode) {
  try {
    if (!backupCode) {
      throw new ApiError(400, 'Backup code is required');
    }
    
    // Get user
    const user = await User.findById(userId);
    
    if (!user) {
      throw new ApiError(404, 'User not found');
    }
    
    if (!user.mfa_enabled) {
      throw new ApiError(400, 'MFA is not enabled');
    }
    
    // Verify backup code
    const verified = await User.verifyMfaBackupCode(userId, backupCode);
    
    if (!verified) {
      throw new ApiError(400, 'Invalid backup code');
    }
    
    return true;
  } catch (error) {
    console.error('Error recovering with backup code:', error);
    throw error;
  }
}

/**
 * Generate new MFA backup codes
 * @param {string} userId - User ID
 * @param {string} mfaCode - MFA verification code
 * @returns {Promise<string[]>} New backup codes
 */
async function regenerateBackupCodes(userId, mfaCode) {
  try {
    if (!mfaCode) {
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
    
    // Verify the MFA code
    const verified = speakeasy.totp.verify({
      secret: user.mfa_secret,
      encoding: 'base32',
      token: mfaCode,
      window: 1 // Allow 30 seconds clock skew
    });
    
    if (!verified) {
      throw new ApiError(400, 'Invalid MFA code');
    }
    
    // Generate new backup codes
    const backupCodes = await User.generateMfaBackupCodes(userId);
    
    return backupCodes;
  } catch (error) {
    console.error('Error regenerating backup codes:', error);
    throw error;
  }
}

module.exports = {
  setupMfa,
  verifyAndEnableMfa,
  disableMfa,
  verifyMfaCode,
  recoverWithBackupCode,
  regenerateBackupCodes
};