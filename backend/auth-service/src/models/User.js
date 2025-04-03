const bcrypt = require('bcrypt');
const crypto = require('crypto');
const db = require('../db/postgres');
const config = require('../config');

/**
 * User model for handling user-related operations
 */
class User {
  /**
   * Create a new user
   * @param {Object} userData - User data
   * @returns {Promise<Object>} Created user
   */
  static async create(userData) {
    // Hash password
    const passwordHash = await bcrypt.hash(userData.password, 12);
    
    // Generate verification token if email verification required
    let verificationToken = null;
    if (config.EMAIL_VERIFICATION_REQUIRED) {
      verificationToken = crypto.randomBytes(32).toString('hex');
    }
    
    return await db.transaction(async (client) => {
      // Create user in database
      const result = await client.query(
        `INSERT INTO users (
          email,
          username,
          password_hash,
          first_name,
          last_name,
          verification_token,
          is_verified
        ) VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING id, email, username, first_name, last_name, is_verified, roles, verification_token`,
        [
          userData.email.toLowerCase(),
          userData.username || null,
          passwordHash,
          userData.first_name || null,
          userData.last_name || null,
          verificationToken,
          !config.EMAIL_VERIFICATION_REQUIRED // verified if no verification required
        ]
      );
      
      const user = result.rows[0];
      
      // Add password to password history
      await client.query(
        `INSERT INTO password_history (user_id, password_hash)
         VALUES ($1, $2)`,
        [user.id, passwordHash]
      );
      
      return user;
    });
  }
  
  /**
   * Find user by ID
   * @param {string|number} id - User ID
   * @returns {Promise<Object|null>} User or null if not found
   */
  static async findById(id) {
    try {
      const result = await db.query(
        `SELECT id, email, username, first_name, last_name, 
         is_verified, is_active, mfa_secret, temp_mfa_secret, mfa_enabled, mfa_backup_codes,
         roles, failed_login_attempts, account_locked_until,
         last_login, created_at, updated_at
         FROM users
         WHERE id = $1`,
        [id]
      );
      
      return result.rows.length > 0 ? result.rows[0] : null;
    } catch (error) {
      console.error('Error finding user by ID:', error);
      return null;
    }
  }
  
  /**
   * Find user by email
   * @param {string} email - User email
   * @returns {Promise<Object|null>} User or null if not found
   */
  static async findByEmail(email) {
    try {
      const result = await db.query(
        `SELECT id, email, username, first_name, last_name, 
         is_verified, is_active, mfa_secret, temp_mfa_secret, mfa_enabled, mfa_backup_codes,
         roles, failed_login_attempts, account_locked_until,
         last_login, created_at, updated_at
         FROM users
         WHERE email = $1`,
        [email.toLowerCase()]
      );
      
      return result.rows.length > 0 ? result.rows[0] : null;
    } catch (error) {
      console.error('Error finding user by email:', error);
      return null;
    }
  }
  
  /**
   * Find user by username
   * @param {string} username - Username
   * @returns {Promise<Object|null>} User or null if not found
   */
  static async findByUsername(username) {
    try {
      const result = await db.query(
        `SELECT id, email, username, first_name, last_name, 
         is_verified, is_active, mfa_secret, temp_mfa_secret, mfa_enabled, mfa_backup_codes,
         roles, failed_login_attempts, account_locked_until,
         last_login, created_at, updated_at
         FROM users
         WHERE username = $1`,
        [username]
      );
      
      return result.rows.length > 0 ? result.rows[0] : null;
    } catch (error) {
      console.error('Error finding user by username:', error);
      return null;
    }
  }
  
  /**
   * Check if account is locked
   * @param {Object} user - User object
   * @returns {boolean} True if account is locked
   */
  static isAccountLocked(user) {
    if (!user.account_locked_until) {
      return false;
    }
    
    // Check if the lockout period has expired
    const now = new Date();
    const lockedUntil = new Date(user.account_locked_until);
    
    return now < lockedUntil;
  }
  
  /**
   * Record failed login attempt and handle account lockout
   * @param {string|number} userId - User ID
   * @returns {Promise<boolean>} True if account was locked
   */
  static async recordFailedLogin(userId) {
    try {
      // Get current failed login count
      const user = await this.findById(userId);
      if (!user) return false;
      
      const failedAttempts = (user.failed_login_attempts || 0) + 1;
      const maxAttempts = config.MAX_LOGIN_ATTEMPTS;
      
      // Calculate lockout time if needed
      let lockedUntil = null;
      if (failedAttempts >= maxAttempts) {
        lockedUntil = new Date();
        lockedUntil.setMinutes(lockedUntil.getMinutes() + config.LOGIN_LOCKOUT_MINUTES);
      }
      
      // Update user record
      await db.query(
        `UPDATE users 
         SET failed_login_attempts = $1, 
             last_failed_login = NOW(),
             account_locked_until = $2,
             updated_at = NOW()
         WHERE id = $3`,
        [failedAttempts, lockedUntil, userId]
      );
      
      return lockedUntil !== null;
    } catch (error) {
      console.error('Error recording failed login:', error);
      return false;
    }
  }
  
  /**
   * Reset failed login attempts counter
   * @param {string|number} userId - User ID
   */
  static async resetFailedLoginAttempts(userId) {
    try {
      await db.query(
        `UPDATE users 
         SET failed_login_attempts = 0, 
             account_locked_until = NULL,
             updated_at = NOW()
         WHERE id = $1`,
        [userId]
      );
    } catch (error) {
      console.error('Error resetting failed login attempts:', error);
    }
  }
  
  /**
   * Validate user credentials
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Promise<Object|boolean>} User object if valid, false otherwise
   */
  static async validateCredentials(email, password) {
    try {
      // Get user with password hash
      const result = await db.query(
        `SELECT id, email, username, password_hash, first_name, last_name, 
         is_verified, is_active, mfa_secret, temp_mfa_secret, mfa_enabled, mfa_backup_codes, roles,
         failed_login_attempts, account_locked_until
         FROM users
         WHERE email = $1`,
        [email.toLowerCase()]
      );
      
      if (result.rows.length === 0) {
        return false;
      }
      
      const user = result.rows[0];
      
      // Check if account is locked
      if (this.isAccountLocked(user)) {
        return {
          id: user.id,
          error: 'Account is temporarily locked due to too many failed login attempts'
        };
      }
      
      // Check if account is disabled
      if (!user.is_active) {
        return {
          id: user.id,
          error: 'Account is disabled'
        };
      }
      
      // Check if email is verified (if required)
      if (config.EMAIL_VERIFICATION_REQUIRED && !user.is_verified) {
        return {
          id: user.id,
          error: 'Email not verified'
        };
      }
      
      // Compare password
      const passwordMatch = await bcrypt.compare(password, user.password_hash);
      
      if (!passwordMatch) {
        // Record failed login attempt
        await this.recordFailedLogin(user.id);
        return false;
      }
      
      // Reset failed login attempts on successful login
      await this.resetFailedLoginAttempts(user.id);
      
      // Remove sensitive data
      delete user.password_hash;
      delete user.failed_login_attempts;
      delete user.account_locked_until;
      
      return user;
    } catch (error) {
      console.error('Error validating credentials:', error);
      return false;
    }
  }
  
  /**
   * Check if password exists in user's password history
   * @param {string|number} userId - User ID
   * @param {string} password - Password to check
   * @returns {Promise<boolean>} True if password exists in history
   */
  static async isPasswordInHistory(userId, password) {
    try {
      // Get password history
      const result = await db.query(
        `SELECT password_hash FROM password_history
         WHERE user_id = $1
         ORDER BY created_at DESC
         LIMIT $2`,
        [userId, config.PASSWORD_HISTORY_COUNT]
      );
      
      // Check each password hash
      for (const row of result.rows) {
        const match = await bcrypt.compare(password, row.password_hash);
        if (match) return true;
      }
      
      return false;
    } catch (error) {
      console.error('Error checking password history:', error);
      return false;
    }
  }

  /**
   * Update user data
   * @param {string|number} id - User ID
   * @param {Object} userData - User data to update
   * @returns {Promise<Object|null>} Updated user
   */
  static async update(id, userData) {
    // Build the SET clause and parameters for the update query
    const allowedFields = [
      'email', 'username', 'first_name', 'last_name', 
      'is_verified', 'is_active', 'roles', 'mfa_secret', 'temp_mfa_secret', 
      'mfa_enabled', 'mfa_backup_codes'
    ];
    
    const updates = [];
    const values = [];
    let paramIndex = 1;
    
    // Add updated_at timestamp
    updates.push(`updated_at = NOW()`);
    
    // Build the SET clause for each provided field
    for (const [field, value] of Object.entries(userData)) {
      if (allowedFields.includes(field) && value !== undefined) {
        updates.push(`${field} = $${paramIndex}`);
        values.push(field === 'email' ? value.toLowerCase() : value);
        paramIndex++;
      }
    }
    
    if (updates.length === 1) {
      // Only the updated_at field was included, nothing to update
      return this.findById(id);
    }
    
    // Add the user ID as the last parameter
    values.push(id);
    
    // Execute the update query
    const result = await db.query(
      `UPDATE users 
       SET ${updates.join(', ')} 
       WHERE id = $${paramIndex}
       RETURNING id, email, username, first_name, last_name, 
       is_verified, is_active, mfa_enabled, roles, created_at, updated_at`,
      values
    );
    
    return result.rows.length > 0 ? result.rows[0] : null;
  }
  
  /**
   * Change user password
   * @param {string|number} id - User ID
   * @param {string} newPassword - New password
   * @param {boolean} [checkHistory=true] - Whether to check password history
   * @returns {Promise<boolean>} Success indicator
   */
  static async changePassword(id, newPassword, checkHistory = true) {
    try {
      // Check if password is in history
      if (checkHistory) {
        const isInHistory = await this.isPasswordInHistory(id, newPassword);
        if (isInHistory) {
          throw new Error(`Password has been used recently. Please choose a different password.`);
        }
      }
      
      return await db.transaction(async (client) => {
        // Hash the new password
        const passwordHash = await bcrypt.hash(newPassword, 12);
        
        // Update the password
        await client.query(
          `UPDATE users 
           SET password_hash = $1, updated_at = NOW() 
           WHERE id = $2`,
          [passwordHash, id]
        );
        
        // Add to password history
        await client.query(
          `INSERT INTO password_history (user_id, password_hash)
           VALUES ($1, $2)`,
          [id, passwordHash]
        );
        
        // Delete oldest password history entries if exceeding the limit
        await client.query(
          `DELETE FROM password_history 
           WHERE id IN (
             SELECT id FROM password_history
             WHERE user_id = $1
             ORDER BY created_at DESC
             OFFSET $2
           )`,
          [id, config.PASSWORD_HISTORY_COUNT]
        );
        
        return true;
      });
    } catch (error) {
      console.error('Error changing password:', error);
      return false;
    }
  }
  
  /**
   * Verify user email
   * @param {string} token - Verification token
   * @returns {Promise<Object|null>} User object or null
   */
  static async verifyEmail(token) {
    try {
      // Find user by verification token
      const result = await db.query(
        `UPDATE users 
         SET is_verified = true, verification_token = NULL, updated_at = NOW() 
         WHERE verification_token = $1 AND is_verified = false
         RETURNING id, email, username, roles`,
        [token]
      );
      
      return result.rows.length > 0 ? result.rows[0] : null;
    } catch (error) {
      console.error('Error verifying email:', error);
      return null;
    }
  }
  
  /**
   * Generate password reset token
   * @param {string} email - User email
   * @returns {Promise<Object|null>} Result with user and reset token
   */
  static async generatePasswordResetToken(email) {
    try {
      // Find user by email
      const user = await this.findByEmail(email);
      
      if (!user) {
        return null;
      }
      
      // Generate token
      const resetToken = crypto.randomBytes(32).toString('hex');
      
      // Set expiry (1 hour from now)
      const resetTokenExpiresAt = new Date();
      resetTokenExpiresAt.setHours(resetTokenExpiresAt.getHours() + 1);
      
      // Store in database
      await db.query(
        `UPDATE users 
         SET reset_token = $1, reset_token_expires_at = $2, updated_at = NOW() 
         WHERE id = $3`,
        [resetToken, resetTokenExpiresAt, user.id]
      );
      
      return {
        user,
        resetToken
      };
    } catch (error) {
      console.error('Error generating reset token:', error);
      return null;
    }
  }
  
  /**
   * Reset password with token
   * @param {string} token - Reset token
   * @param {string} newPassword - New password
   * @returns {Promise<boolean>} Success indicator
   */
  static async resetPassword(token, newPassword) {
    try {
      // Find user by reset token
      const result = await db.query(
        `SELECT id FROM users 
         WHERE reset_token = $1 AND reset_token_expires_at > NOW()`,
        [token]
      );
      
      if (result.rows.length === 0) {
        return false;
      }
      
      const userId = result.rows[0].id;
      
      // Change password (don't check history for password reset)
      const success = await this.changePassword(userId, newPassword, false);
      
      if (success) {
        // Clear reset token
        await db.query(
          `UPDATE users 
           SET reset_token = NULL, reset_token_expires_at = NULL, updated_at = NOW() 
           WHERE id = $1`,
          [userId]
        );
      }
      
      return success;
    } catch (error) {
      console.error('Error resetting password:', error);
      return false;
    }
  }
  
  /**
   * Record login attempt
   * @param {string|number} userId - User ID
   * @param {Object} data - Login attempt data
   * @returns {Promise<boolean>} Success indicator
   */
  static async recordLoginAttempt(userId, data) {
    try {
      // Insert login attempt
      await db.query(
        `INSERT INTO login_attempts (
          user_id, ip_address, user_agent, device_info, location, status
        ) VALUES ($1, $2, $3, $4, $5, $6)`,
        [
          userId,
          data.ipAddress,
          data.userAgent,
          JSON.stringify(data.deviceInfo || {}),
          JSON.stringify(data.location || {}),
          data.status
        ]
      );
      
      // If successful login, update last login timestamp
      if (data.status === 'success') {
        await db.query(
          `UPDATE users SET last_login = NOW() WHERE id = $1`,
          [userId]
        );
      }
      
      return true;
    } catch (error) {
      console.error('Error recording login attempt:', error);
      return false;
    }
  }
  
  /**
   * Generate MFA backup codes
   * @param {string|number} userId - User ID
   * @returns {Promise<string[]>} Array of backup codes
   */
  static async generateMfaBackupCodes(userId) {
    try {
      const codes = [];
      const codeCount = config.MFA_BACKUP_CODES_COUNT;
      
      // Generate random backup codes
      for (let i = 0; i < codeCount; i++) {
        // Format: 4 groups of 4 alphanumeric characters
        const code = [...Array(4)]
          .map(() => crypto.randomBytes(2).toString('hex'))
          .join('-');
        codes.push(code);
      }
      
      // Hash each code before storing
      const hashedCodes = await Promise.all(
        codes.map(async (code) => {
          const hash = await bcrypt.hash(code, 10);
          return { hash, used: false };
        })
      );
      
      // Store codes in database
      await db.query(
        `UPDATE users 
         SET mfa_backup_codes = $1, updated_at = NOW() 
         WHERE id = $2`,
        [JSON.stringify(hashedCodes), userId]
      );
      
      // Return plaintext codes to show to user
      return codes;
    } catch (error) {
      console.error('Error generating MFA backup codes:', error);
      throw error;
    }
  }
  
  /**
   * Verify MFA backup code
   * @param {string|number} userId - User ID
   * @param {string} backupCode - Backup code to verify
   * @returns {Promise<boolean>} True if code is valid
   */
  static async verifyMfaBackupCode(userId, backupCode) {
    try {
      // Get user's backup codes
      const result = await db.query(
        `SELECT mfa_backup_codes FROM users WHERE id = $1`,
        [userId]
      );
      
      if (result.rows.length === 0 || !result.rows[0].mfa_backup_codes) {
        return false;
      }
      
      const backupCodes = result.rows[0].mfa_backup_codes;
      
      // Find a matching code that hasn't been used
      let matchIndex = -1;
      
      for (let i = 0; i < backupCodes.length; i++) {
        if (backupCodes[i].used) continue;
        
        const isMatch = await bcrypt.compare(backupCode, backupCodes[i].hash);
        if (isMatch) {
          matchIndex = i;
          break;
        }
      }
      
      if (matchIndex === -1) {
        return false;
      }
      
      // Mark code as used
      backupCodes[matchIndex].used = true;
      
      // Update database
      await db.query(
        `UPDATE users 
         SET mfa_backup_codes = $1, updated_at = NOW() 
         WHERE id = $2`,
        [JSON.stringify(backupCodes), userId]
      );
      
      return true;
    } catch (error) {
      console.error('Error verifying MFA backup code:', error);
      return false;
    }
  }
}

module.exports = User;