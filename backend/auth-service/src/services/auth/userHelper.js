// src/services/auth/userHelper.js
const User = require('../../models/User');
const Token = require('../../models/Token');
const { ApiError } = require('../../utils/apiError');
const config = require('../../config');
const { sanitizeUser } = require('../../utils/security/userUtils');
const deviceUtils = require('../../utils/security/deviceUtils');
const mfaHelper = require('./mfaHelper');
const emailService = require('../../utils/emailService');
const activityHelper = require('./activityHelper');

/**
 * Create a new user
 * @param {Object} userData - User registration data
 * @returns {Promise<Object>} Created user object
 */
async function createUser(userData) {
  try {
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
      await emailService.sendVerificationEmail(user.email, verificationUrl);
    } else {
      // Send welcome email if verification not required
      await emailService.sendWelcomeEmail(user.email, user.first_name || user.username || 'there');
    }
    
    // Return user data without sensitive information
    return sanitizeUser(user);
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
}

/**
 * Authenticate a user
 * @param {string} email - User email
 * @param {string} password - User password
 * @param {string} mfaCode - MFA code (if enabled)
 * @param {boolean} useBackupCode - Whether to use backup code for MFA
 * @param {Object} reqInfo - Request information
 * @returns {Promise<Object>} Authentication result
 */
async function authenticateUser(
  email, password, mfaCode, useBackupCode = false, reqInfo = {}
) {
  try {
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
        await activityHelper.recordLoginAttempt(existingUser.id, {
          ...reqInfo,
          deviceInfo: deviceUtils.parseDeviceInfo(reqInfo.userAgent),
          location: deviceUtils.getLocationFromIp(reqInfo.ipAddress),
          status: 'failed'
        });
      }
      
      throw new ApiError(400, 'Invalid email or password');
    }
    
    // Check for specific account issues
    if (result.error) {
      const status = result.error.includes('locked') ? 'locked' : 
                     result.error === 'Account is disabled' ? 'disabled' : 'unverified';
      
      await activityHelper.recordLoginAttempt(result.id, {
        ...reqInfo,
        deviceInfo: deviceUtils.parseDeviceInfo(reqInfo.userAgent),
        location: deviceUtils.getLocationFromIp(reqInfo.ipAddress),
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
      const verified = await mfaHelper.verifyMfaCode(
        result, mfaCode, useBackupCode
      );
      
      if (!verified) {
        await activityHelper.recordLoginAttempt(result.id, {
          ...reqInfo,
          deviceInfo: deviceUtils.parseDeviceInfo(reqInfo.userAgent),
          location: deviceUtils.getLocationFromIp(reqInfo.ipAddress),
          status: 'mfa_failed'
        });
        
        throw new ApiError(400, useBackupCode ? 'Invalid backup code' : 'Invalid MFA code');
      }
    }
    
    // Check if this is a new device or location
    const deviceInfo = deviceUtils.parseDeviceInfo(reqInfo.userAgent);
    const location = deviceUtils.getLocationFromIp(reqInfo.ipAddress);
    
    const isNewDevice = await deviceUtils.isNewDeviceOrLocation(
      result.id, deviceInfo, location, require('../../db/postgres')
    );
    
    // Record successful login
    await activityHelper.recordLoginAttempt(result.id, {
      ...reqInfo,
      deviceInfo,
      location,
      status: 'success'
    });
    
    // Return success with user info
    return {
      success: true,
      user: result,
      newDevice: isNewDevice
    };
  } catch (error) {
    console.error('Error authenticating user:', error);
    throw error;
  }
}

/**
 * Verify a user's email
 * @param {string} token - Email verification token
 * @returns {Promise<Object>} Verified user data
 */
async function verifyEmail(token) {
  try {
    if (!token) {
      throw new ApiError(400, 'Verification token is required');
    }
    
    const user = await User.verifyEmail(token);
    
    if (!user) {
      throw new ApiError(400, 'Invalid or expired verification token');
    }
    
    // Send welcome email after successful verification
    await emailService.sendWelcomeEmail(user.email, user.first_name || user.username || 'there');
    
    return sanitizeUser(user);
  } catch (error) {
    console.error('Error verifying email:', error);
    throw error;
  }
}

/**
 * Get current user profile with sessions
 * @param {string} userId - User ID
 * @returns {Promise<Object>} User profile and active sessions
 */
async function getUserProfile(userId) {
  try {
    // Get user details
    const user = await User.findById(userId);
    
    if (!user) {
      throw new ApiError(404, 'User not found');
    }
    
    // Get active sessions
    const sessions = await Token.getUserSessions(userId);
    
    // Format sessions for response
    const formattedSessions = sessions.map(session => ({
      id: session.id,
      device: session.device_info.device,
      browser: session.device_info.browser,
      os: session.device_info.os,
      ip_address: session.ip_address,
      created_at: session.created_at,
      last_used_at: session.last_used_at,
      location: session.location ? deviceUtils.formatLocation(session.location) : 'Unknown'
    }));
    
    // Get recent activity
    const recentActivity = await activityHelper.getRecentActivity(userId, 10);
    
    return {
      user: {
        ...sanitizeUser(user),
        created_at: user.created_at,
        last_login: user.last_login
      },
      sessions: formattedSessions,
      recentActivity
    };
  } catch (error) {
    console.error('Error getting user profile:', error);
    throw error;
  }
}

/**
 * Update user profile information
 * @param {string} userId - User ID
 * @param {Object} updateData - Data to update
 * @returns {Promise<Object>} Updated user
 */
async function updateUserProfile(userId, updateData) {
  try {
    // Get current user data
    const user = await User.findById(userId);
    
    if (!user) {
      throw new ApiError(404, 'User not found');
    }
    
    // Check for email change and if it's already in use
    if (updateData.email && updateData.email !== user.email) {
      const existingUser = await User.findByEmail(updateData.email);
      if (existingUser) {
        throw new ApiError(409, 'Email already in use');
      }
    }
    
    // Check for username change and if it's already in use
    if (updateData.username && updateData.username !== user.username) {
      const existingUser = await User.findByUsername(updateData.username);
      if (existingUser) {
        throw new ApiError(409, 'Username already taken');
      }
    }
    
    // Only allow updating certain fields
    const allowedFields = ['email', 'username', 'first_name', 'last_name'];
    const updates = {};
    
    for (const field of allowedFields) {
      if (updateData[field] !== undefined) {
        updates[field] = updateData[field];
      }
    }
    
    // If email is changing, set verified to false and generate new token
    if (updates.email && updates.email !== user.email && config.EMAIL_VERIFICATION_REQUIRED) {
      updates.is_verified = false;
      updates.verification_token = crypto.randomBytes(32).toString('hex');
      
      // Send verification email for new address
      const verificationUrl = `${config.FRONTEND_URL}${config.VERIFY_EMAIL_URL}?token=${updates.verification_token}`;
      await emailService.sendVerificationEmail(updates.email, verificationUrl);
    }
    
    // Update user
    const updatedUser = await User.update(userId, updates);
    
    return sanitizeUser(updatedUser);
  } catch (error) {
    console.error('Error updating user profile:', error);
    throw error;
  }
}

/**
 * Delete user account
 * @param {string} userId - User ID
 * @param {string} password - User's current password for confirmation
 * @returns {Promise<boolean>} Success indicator
 */
async function deleteUserAccount(userId, password) {
  try {
    // Get user
    const user = await User.findById(userId);
    
    if (!user) {
      throw new ApiError(404, 'User not found');
    }
    
    // Verify password
    const validCredentials = await User.validateCredentials(user.email, password);
    
    if (!validCredentials) {
      throw new ApiError(400, 'Incorrect password');
    }
    
    // Delete user account (implement this method in User model)
    const success = await User.deleteAccount(userId);
    
    if (!success) {
      throw new ApiError(500, 'Failed to delete account');
    }
    
    return true;
  } catch (error) {
    console.error('Error deleting user account:', error);
    throw error;
  }
}

module.exports = {
  createUser,
  authenticateUser,
  verifyEmail,
  getUserProfile,
  updateUserProfile,
  deleteUserAccount
};