/**
 * User Service
 * Handles all user-related operations including registration, authentication, 
 * and profile management.
 */

const User = require('../../models/User');
const Token = require('../../models/Token');
const Role = require('../../models/Role');
const roleService = require('../role');
const mailer = require('../../utils/mailer');
const config = require('../../config');
const redis = require('../../db/redis');
const { ApiError } = require('../../utils/apiError');
const speakeasy = require('speakeasy');
const QRCode = require('qrcode');

// Logger (replace with actual logger when implemented)
const logger = console;

/**
 * Register a new user
 * @param {Object} userData - User registration data
 * @param {Object} options - Registration options
 * @returns {Promise<Object>} Registered user and tokens
 */
const registerUser = async (userData, options = {}) => {
  try {
    // Check if user already exists
    const existingUser = await User.getUserByEmail(userData.email);
    if (existingUser) {
      throw new ApiError('Email already in use', 409, 'EMAIL_IN_USE');
    }

    // Create user with verification token
    const { user, verificationToken } = await User.createUser({
      ...userData,
      isEmailVerified: false
    });

    // Assign default role if not specified
    if (!userData.roles || !userData.roles.length) {
      const defaultRole = await roleService.getDefaultRole();
      if (defaultRole) {
        await roleService.assignRoleToUser(user.id, defaultRole.id, 'system');
      }
    }

    // Send verification email if enabled
    if (config.email.enabled && verificationToken) {
      await sendVerificationEmail(user.email, user.firstName, verificationToken);
    }

    // Generate auth tokens if requested
    let tokens = null;
    if (options.generateTokens) {
      tokens = await generateAuthTokens(user);
    }

    // Return user and optional tokens
    return {
      user,
      ...(tokens && { tokens })
    };
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error('Error registering user:', error);
    throw new ApiError('Failed to register user', 500);
  }
};

/**
 * Authenticate a user with email and password
 * @param {string} email - User email
 * @param {string} password - User password
 * @param {Object} options - Authentication options
 * @returns {Promise<Object>} User and tokens
 */
const authenticateUser = async (email, password, options = {}) => {
  try {
    // Authenticate user
    const authResult = await User.authenticateUser(email, password);
    
    if (!authResult) {
      throw new ApiError('Invalid email or password', 401, 'INVALID_CREDENTIALS');
    }
    
    const { user, requiresMfa } = authResult;
    
    // Update last login timestamp
    await User.updateLoginTimestamp(user.id, {
      ip: options.ip,
      userAgent: options.userAgent
    });
    
    // If MFA is required, don't generate tokens yet
    if (requiresMfa) {
      return {
        user,
        requiresMfa: true
      };
    }
    
    // Generate auth tokens
    const tokens = await generateAuthTokens(user, options);
    
    return {
      user,
      tokens,
      requiresMfa: false
    };
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error('Error authenticating user:', error);
    throw new ApiError('Authentication failed', 500);
  }
};

/**
 * Verify MFA token during login
 * @param {string} userId - User ID
 * @param {string} token - MFA token
 * @param {Object} options - Authentication options
 * @returns {Promise<Object>} User and tokens
 */
const verifyMfaLogin = async (userId, token, options = {}) => {
  try {
    // Get user
    const user = await User.getUserById(userId);
    if (!user) {
      throw new ApiError('User not found', 404);
    }
    
    // Verify MFA token
    const isValid = await User.verifyMfaToken(userId, token);
    if (!isValid) {
      throw new ApiError('Invalid MFA token', 401, 'INVALID_MFA_TOKEN');
    }
    
    // Generate auth tokens
    const tokens = await generateAuthTokens(user, options);
    
    return {
      user,
      tokens
    };
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error verifying MFA for user ${userId}:`, error);
    throw new ApiError('MFA verification failed', 500);
  }
};

/**
 * Verify backup code during login
 * @param {string} userId - User ID
 * @param {string} backupCode - Backup code
 * @param {Object} options - Authentication options
 * @returns {Promise<Object>} User and tokens
 */
const verifyBackupCodeLogin = async (userId, backupCode, options = {}) => {
  try {
    // Get user
    const user = await User.getUserById(userId);
    if (!user) {
      throw new ApiError('User not found', 404);
    }
    
    // Verify backup code
    const isValid = await User.verifyMfaBackupCode(userId, backupCode);
    if (!isValid) {
      throw new ApiError('Invalid backup code', 401, 'INVALID_BACKUP_CODE');
    }
    
    // Generate auth tokens
    const tokens = await generateAuthTokens(user, options);
    
    return {
      user,
      tokens
    };
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error verifying backup code for user ${userId}:`, error);
    throw new ApiError('Backup code verification failed', 500);
  }
};

/**
 * Generate authentication tokens for a user
 * @param {Object} user - User object
 * @param {Object} options - Token options
 * @returns {Promise<Object>} Access and refresh tokens
 */
const generateAuthTokens = async (user, options = {}) => {
  try {
    // Load user permissions if not already included
    let userWithPermissions = user;
    if (!user.permissions || !Array.isArray(user.permissions)) {
      const permissions = await roleService.getUserPermissions(user);
      userWithPermissions = {
        ...user,
        permissions
      };
    }
    
    // Generate access token
    const accessToken = Token.generateAccessToken(userWithPermissions, {
      expiresIn: options.accessTokenExpiry || config.jwt.accessTokenExpiry
    });
    
    // Generate refresh token
    const { token: refreshToken } = await Token.generateRefreshToken(user, {
      expiresIn: options.refreshTokenExpiry || config.jwt.refreshTokenExpiry,
      ipAddress: options.ip,
      deviceInfo: {
        userAgent: options.userAgent,
        device: options.device
      }
    });
    
    return {
      accessToken,
      refreshToken
    };
  } catch (error) {
    logger.error('Error generating auth tokens:', error);
    throw new ApiError('Failed to generate tokens', 500);
  }
};

/**
 * Refresh access token using refresh token
 * @param {string} refreshToken - Refresh token
 * @param {Object} options - Token options
 * @returns {Promise<Object>} New tokens
 */
const refreshTokens = async (refreshToken, options = {}) => {
  try {
    // Validate refresh token
    const userId = await Token.validateRefreshToken(refreshToken);
    if (!userId) {
      throw new ApiError('Invalid refresh token', 401, 'INVALID_REFRESH_TOKEN');
    }
    
    // Get user
    const user = await User.getUserById(userId);
    if (!user) {
      throw new ApiError('User not found', 404);
    }
    
    // Ensure user is active
    if (!user.isActive) {
      throw new ApiError('User account is inactive', 403, 'ACCOUNT_INACTIVE');
    }
    
    // Rotate refresh token
    const { token: newRefreshToken } = await Token.rotateRefreshToken(refreshToken, user, {
      ipAddress: options.ip,
      deviceInfo: {
        userAgent: options.userAgent,
        device: options.device
      }
    });
    
    // Generate new access token
    const permissions = await roleService.getUserPermissions(user);
    const accessToken = Token.generateAccessToken({
      ...user,
      permissions
    });
    
    return {
      accessToken,
      refreshToken: newRefreshToken
    };
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error('Error refreshing tokens:', error);
    throw new ApiError('Failed to refresh tokens', 500);
  }
};

/**
 * Send email verification link
 * @param {string} email - User email
 * @param {string} name - User name
 * @param {string} token - Verification token
 * @returns {Promise<boolean>} Success status
 */
const sendVerificationEmail = async (email, name, token) => {
  try {
    if (!config.email.enabled) {
      logger.warn('Attempted to send verification email with email service disabled');
      return false;
    }
    
    // Generate verification URL
    const verificationUrl = `${config.server.clientUrl}/verify-email`;
    
    // Send email
    await mailer.sendVerificationEmail({
      to: email,
      name,
      token,
      verificationUrl
    });
    
    return true;
  } catch (error) {
    logger.error('Error sending verification email:', error);
    return false;
  }
};

/**
 * Verify user's email with token
 * @param {string} token - Verification token
 * @returns {Promise<Object>} Verification result
 */
const verifyEmail = async (token) => {
  try {
    // Verify email
    const result = await User.verifyEmail(token);
    
    // Return verification result
    return result;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error('Error verifying email:', error);
    throw new ApiError('Failed to verify email', 500);
  }
};

/**
 * Request email verification link
 * @param {string} email - User email
 * @returns {Promise<boolean>} Success status
 */
const requestEmailVerification = async (email) => {
  try {
    // Request new verification token
    const result = await User.requestVerificationEmail(email);
    
    if (!result) {
      // Don't reveal if email exists
      return true;
    }
    
    // If already verified, no need to send
    if (result.alreadyVerified) {
      return true;
    }
    
    // Send verification email
    if (config.email.enabled) {
      await sendVerificationEmail(result.email, result.email.split('@')[0], result.verificationToken);
    }
    
    return true;
  } catch (error) {
    logger.error('Error requesting email verification:', error);
    throw new ApiError('Failed to request email verification', 500);
  }
};

/**
 * Request password reset
 * @param {string} email - User email
 * @returns {Promise<boolean>} Success status
 */
const requestPasswordReset = async (email) => {
  try {
    // Generate reset token
    const resetInfo = await User.createPasswordResetToken(email);
    
    // If email not found, pretend success for security
    if (!resetInfo) {
      return true;
    }
    
    // Send password reset email
    if (config.email.enabled) {
      const resetUrl = `${config.server.clientUrl}/reset-password`;
      
      await mailer.sendPasswordResetEmail({
        to: resetInfo.email,
        name: resetInfo.email.split('@')[0],
        token: resetInfo.resetToken,
        resetUrl
      });
    }
    
    return true;
  } catch (error) {
    logger.error('Error requesting password reset:', error);
    throw new ApiError('Failed to request password reset', 500);
  }
};

/**
 * Reset password with token
 * @param {string} token - Reset token
 * @param {string} newPassword - New password
 * @returns {Promise<boolean>} Success status
 */
const resetPassword = async (token, newPassword) => {
  try {
    // Reset password
    return await User.resetPassword(token, newPassword);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error('Error resetting password:', error);
    throw new ApiError('Failed to reset password', 500);
  }
};

/**
 * Change user's password
 * @param {string} userId - User ID
 * @param {string} currentPassword - Current password
 * @param {string} newPassword - New password
 * @returns {Promise<boolean>} Success status
 */
const changePassword = async (userId, currentPassword, newPassword) => {
  try {
    // Change password
    return await User.changePassword(userId, currentPassword, newPassword);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error changing password for user ${userId}:`, error);
    throw new ApiError('Failed to change password', 500);
  }
};

/**
 * Initialize MFA setup
 * @param {string} userId - User ID
 * @returns {Promise<Object>} MFA setup info
 */
const initiateMfaSetup = async (userId) => {
  try {
    // Get user
    const user = await User.getUserById(userId);
    if (!user) {
      throw new ApiError('User not found', 404);
    }
    
    // Initialize MFA setup
    return await User.initiateMfaSetup(userId, user.email);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error initiating MFA setup for user ${userId}:`, error);
    throw new ApiError('Failed to initiate MFA setup', 500);
  }
};

/**
 * Verify and complete MFA setup
 * @param {string} userId - User ID
 * @param {string} token - Verification token
 * @returns {Promise<Object>} MFA setup result with backup codes
 */
const completeMfaSetup = async (userId, token) => {
  try {
    // Verify MFA setup
    const verified = await User.verifyMfaSetup(userId, token);
    if (!verified) {
      throw new ApiError('Failed to verify MFA token', 400);
    }
    
    // Enable MFA
    await User.enableMfa(userId);
    
    // Generate backup codes
    const backupCodes = await User.generateMfaBackupCodes(userId);
    
    return {
      enabled: true,
      backupCodes
    };
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error completing MFA setup for user ${userId}:`, error);
    throw new ApiError('Failed to complete MFA setup', 500);
  }
};

/**
 * Disable MFA for a user
 * @param {string} userId - User ID
 * @param {string} password - User's password for verification
 * @returns {Promise<boolean>} Success status
 */
const disableMfa = async (userId, password) => {
  try {
    // Disable MFA
    return await User.disableMfa(userId, password);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error disabling MFA for user ${userId}:`, error);
    throw new ApiError('Failed to disable MFA', 500);
  }
};

/**
 * Get user by ID
 * @param {string} userId - User ID
 * @returns {Promise<Object>} User object
 */
const getUserById = async (userId) => {
  try {
    const user = await User.getUserById(userId);
    if (!user) {
      throw new ApiError('User not found', 404);
    }
    return user;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error getting user ${userId}:`, error);
    throw new ApiError('Failed to get user', 500);
  }
};

/**
 * Get user by email
 * @param {string} email - User email
 * @returns {Promise<Object>} User object
 */
const getUserByEmail = async (email) => {
  try {
    const user = await User.getUserByEmail(email);
    if (!user) {
      throw new ApiError('User not found', 404);
    }
    return user;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error getting user by email ${email}:`, error);
    throw new ApiError('Failed to get user', 500);
  }
};

/**
 * Update user profile
 * @param {string} userId - User ID
 * @param {Object} updateData - Data to update
 * @returns {Promise<Object>} Updated user
 */
const updateUserProfile = async (userId, updateData) => {
  try {
    // Update user
    return await User.updateUser(userId, updateData);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error updating user ${userId}:`, error);
    throw new ApiError('Failed to update user', 500);
  }
};

/**
 * Search for users
 * @param {Object} filters - Search filters
 * @param {Object} pagination - Pagination options
 * @returns {Promise<Object>} Search results with pagination
 */
const searchUsers = async (filters = {}, pagination = {}) => {
  try {
    return await User.searchUsers(filters, pagination);
  } catch (error) {
    logger.error('Error searching users:', error);
    throw new ApiError('Failed to search users', 500);
  }
};

/**
 * Delete a user
 * @param {string} userId - User ID
 * @param {boolean} hardDelete - Whether to permanently delete
 * @returns {Promise<boolean>} Success status
 */
const deleteUser = async (userId, hardDelete = false) => {
  try {
    return await User.deleteUser(userId, hardDelete);
  } catch (error) {
    logger.error(`Error deleting user ${userId}:`, error);
    throw new ApiError('Failed to delete user', 500);
  }
};

/**
 * Initiate email change process
 * @param {string} userId - User ID
 * @param {string} newEmail - New email address
 * @param {string} password - Current password for verification
 * @returns {Promise<boolean>} Success status
 */
const initiateEmailChange = async (userId, newEmail, password) => {
  try {
    // Initiate email change
    const changeInfo = await User.initiateEmailChange(userId, newEmail, password);
    
    // Send verification email to new address
    if (config.email.enabled) {
      const verificationUrl = `${config.server.clientUrl}/verify-email-change`;
      
      await mailer.sendEmailChangeEmail({
        to: changeInfo.newEmail,
        oldEmail: changeInfo.currentEmail,
        name: changeInfo.currentEmail.split('@')[0],
        token: changeInfo.verificationToken,
        verificationUrl
      });
    }
    
    return true;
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
 * @returns {Promise<Object>} Email change result
 */
const completeEmailChange = async (token) => {
  try {
    return await User.completeEmailChange(token);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error('Error completing email change:', error);
    throw new ApiError('Failed to complete email change', 500);
  }
};

/**
 * Get user roles
 * @param {string} userId - User ID
 * @returns {Promise<Array>} User roles
 */
const getUserRoles = async (userId) => {
  try {
    return await roleService.getUserRoles(userId);
  } catch (error) {
    logger.error(`Error getting roles for user ${userId}:`, error);
    throw new ApiError('Failed to get user roles', 500);
  }
};

/**
 * Get user statistics
 * @returns {Promise<Object>} User statistics
 */
const getUserStats = async () => {
  try {
    return await User.getUserStats();
  } catch (error) {
    logger.error('Error getting user statistics:', error);
    throw new ApiError('Failed to get user statistics', 500);
  }
};

/**
 * Logout user
 * @param {string} userId - User ID
 * @param {string} refreshToken - Refresh token to revoke
 * @param {boolean} [allDevices=false] - Whether to log out from all devices
 * @returns {Promise<boolean>} Success status
 */
const logoutUser = async (userId, refreshToken, allDevices = false) => {
  try {
    if (allDevices) {
      // Revoke all tokens for this user
      await Token.revokeRefreshToken(null, {
        userId,
        revokeAll: true,
        reason: 'User logout from all devices'
      });
    } else if (refreshToken) {
      // Get token ID from JWT
      const decoded = Token.verifyToken(refreshToken, config.jwt.refreshTokenSecret, { ignoreExpiration: true });
      
      if (decoded && decoded.jti) {
        // Revoke specific token
        await Token.revokeRefreshToken(decoded.jti, {
          reason: 'User logout'
        });
      }
    }
    
    return true;
  } catch (error) {
    logger.error(`Error logging out user ${userId}:`, error);
    // Don't throw error on logout failures
    return false;
  }
};

module.exports = {
  // Registration and Authentication
  registerUser,
  authenticateUser,
  verifyMfaLogin,
  verifyBackupCodeLogin,
  generateAuthTokens,
  refreshTokens,
  logoutUser,
  
  // Email Verification
  verifyEmail,
  requestEmailVerification,
  
  // Password Management
  requestPasswordReset,
  resetPassword,
  changePassword,
  
  // MFA
  initiateMfaSetup,
  completeMfaSetup,
  disableMfa,
  
  // User Management
  getUserById,
  getUserByEmail,
  updateUserProfile,
  searchUsers,
  deleteUser,
  
  // Email Management
  initiateEmailChange,
  completeEmailChange,
  
  // Role Management
  getUserRoles,
  
  // Stats
  getUserStats
};