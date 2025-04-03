// src/services/auth/socialAuthHelper.js
const crypto = require('crypto');
const config = require('../../config');
const db = require('../../db/postgres');
const User = require('../../models/User');
const Token = require('../../models/Token');
const { ApiError } = require('../../utils/apiError');
const { sanitizeUser } = require('../../utils/security/userUtils');
const tokenHelper = require('./tokenHelper');
const activityHelper = require('./activityHelper');
const deviceUtils = require('../../utils/security/deviceUtils');
const { generateUsername } = require('../../utils/security/userUtils');

/**
 * Handle social login (Google/Facebook)
 * @param {string} provider - Social provider (google, facebook)
 * @param {Object} profile - User profile from social provider
 * @param {Object} reqInfo - Request information
 * @returns {Promise<Object>} Authentication result with tokens and user data
 */
async function handleSocialLogin(provider, profile, reqInfo) {
  try {
    // Validate provider
    if (!['google', 'facebook', 'apple', 'github'].includes(provider)) {
      throw new ApiError(400, 'Invalid authentication provider');
    }
    
    // Validate profile data
    if (!profile || !profile.email) {
      throw new ApiError(400, 'Invalid profile data');
    }
    
    // Format profile data for consistency
    const normalizedProfile = normalizeProfileData(provider, profile);
    
    // Check if user exists or needs to be created
    const { user, isNewUser } = await findOrCreateUser(normalizedProfile, provider);
    
    // Generate auth tokens
    const tokenResult = await tokenHelper.generateAuthTokens(user, reqInfo);
    
    // Record login activity
    await activityHelper.recordLoginAttempt(user.id, {
      ipAddress: reqInfo.ipAddress,
      userAgent: reqInfo.userAgent,
      deviceInfo: deviceUtils.parseDeviceInfo(reqInfo.userAgent),
      location: deviceUtils.getLocationFromIp(reqInfo.ipAddress),
      status: 'success'
    });
    
    // Check if this is a new device or location
    const deviceInfo = deviceUtils.parseDeviceInfo(reqInfo.userAgent);
    const location = deviceUtils.getLocationFromIp(reqInfo.ipAddress);
    
    const isNewDevice = await deviceUtils.isNewDeviceOrLocation(
      user.id, deviceInfo, location, db
    );
    
    // Log security event for new user or new device
    if (isNewUser || isNewDevice) {
      await activityHelper.logSecurityEvent(user.id, 'social_login', {
        provider,
        isNewUser,
        isNewDevice,
        ipAddress: reqInfo.ipAddress,
        deviceInfo,
        location
      });
    }
    
    return {
      success: true,
      accessToken: tokenResult.accessToken,
      refreshToken: tokenResult.refreshToken,
      user: sanitizeUser(user),
      isNewUser,
      newDevice: isNewDevice,
      expiresIn: tokenResult.expiresIn
    };
  } catch (error) {
    console.error('Error handling social login:', error);
    throw error;
  }
}

/**
 * Normalize profile data from different providers
 * @param {string} provider - Social provider
 * @param {Object} profile - Raw profile data
 * @returns {Object} Normalized profile data
 */
function normalizeProfileData(provider, profile) {
  const normalized = {
    id: null,
    email: null,
    firstName: null,
    lastName: null,
    displayName: null,
    profileUrl: null,
    picture: null
  };
  
  switch (provider) {
    case 'google':
      normalized.id = profile.sub || profile.id;
      normalized.email = profile.email;
      normalized.firstName = profile.given_name || profile.firstName;
      normalized.lastName = profile.family_name || profile.lastName;
      normalized.displayName = profile.name || `${normalized.firstName} ${normalized.lastName}`.trim();
      normalized.picture = profile.picture;
      break;
      
    case 'facebook':
      normalized.id = profile.id;
      normalized.email = profile.email;
      normalized.firstName = profile.first_name || profile.firstName;
      normalized.lastName = profile.last_name || profile.lastName;
      normalized.displayName = profile.name || `${normalized.firstName} ${normalized.lastName}`.trim();
      normalized.picture = profile.picture?.data?.url;
      break;
      
    case 'apple':
      normalized.id = profile.sub || profile.id;
      normalized.email = profile.email;
      normalized.firstName = profile.firstName || profile.given_name;
      normalized.lastName = profile.lastName || profile.family_name;
      normalized.displayName = profile.name || `${normalized.firstName} ${normalized.lastName}`.trim();
      break;
      
    case 'github':
      normalized.id = profile.id.toString();
      normalized.email = profile.email;
      normalized.displayName = profile.name || profile.login;
      normalized.profileUrl = profile.html_url;
      normalized.picture = profile.avatar_url;
      
      // GitHub doesn't always provide first/last name
      if (profile.name && profile.name.includes(' ')) {
        const nameParts = profile.name.split(' ');
        normalized.firstName = nameParts[0];
        normalized.lastName = nameParts.slice(1).join(' ');
      } else {
        normalized.firstName = profile.name || profile.login;
      }
      break;
  }
  
  return normalized;
}

/**
 * Find existing user or create a new one
 * @param {Object} profile - Normalized profile data
 * @param {string} provider - Social provider
 * @returns {Promise<Object>} User and new user flag
 */
async function findOrCreateUser(profile, provider) {
  let user = null;
  let isNewUser = false;
  
  // Try to find user by email
  user = await User.findByEmail(profile.email);
  
  if (user) {
    // Update user info if needed
    if (!user.first_name || !user.last_name) {
      await User.update(user.id, {
        first_name: user.first_name || profile.firstName,
        last_name: user.last_name || profile.lastName
      });
      
      // Get updated user
      user = await User.findById(user.id);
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
          user_id, provider, provider_user_id, email, name, profile_data
        ) VALUES ($1, $2, $3, $4, $5, $6)`,
        [
          user.id,
          provider,
          profile.id,
          profile.email,
          profile.displayName,
          JSON.stringify({
            picture: profile.picture,
            profileUrl: profile.profileUrl
          })
        ]
      );
    } else {
      // Update social account data
      await db.query(
        `UPDATE social_accounts
         SET name = $1, profile_data = $2, updated_at = NOW()
         WHERE user_id = $3 AND provider = $4`,
        [
          profile.displayName,
          JSON.stringify({
            picture: profile.picture,
            profileUrl: profile.profileUrl
          }),
          user.id,
          provider
        ]
      );
    }
  } else {
    // Create new user
    isNewUser = true;
    const password = crypto.randomBytes(16).toString('hex');
    const username = generateUsername(profile.email);
    
    try {
      user = await db.transaction(async (client) => {
        // Create user
        const userResult = await client.query(
          `INSERT INTO users (
            email, username, password_hash, first_name, last_name, is_verified
          ) VALUES ($1, $2, $3, $4, $5, $6)
          RETURNING id, email, username, first_name, last_name, is_verified, roles`,
          [
            profile.email.toLowerCase(),
            username,
            await require('bcrypt').hash(password, 12),
            profile.firstName,
            profile.lastName,
            true // Social logins are pre-verified
          ]
        );
        
        const newUser = userResult.rows[0];
        
        // Create social account
        await client.query(
          `INSERT INTO social_accounts (
            user_id, provider, provider_user_id, email, name, profile_data
          ) VALUES ($1, $2, $3, $4, $5, $6)`,
          [
            newUser.id,
            provider,
            profile.id,
            profile.email,
            profile.displayName,
            JSON.stringify({
              picture: profile.picture,
              profileUrl: profile.profileUrl
            })
          ]
        );
        
        return newUser;
      });
    } catch (error) {
      console.error('Error creating user from social login:', error);
      throw new ApiError(500, 'Error creating user account');
    }
  }
  
  return { user, isNewUser };
}

/**
 * Link social account to existing user
 * @param {string|number} userId - User ID
 * @param {string} provider - Social provider
 * @param {Object} profile - User profile from provider
 * @returns {Promise<boolean>} Success indicator
 */
async function linkSocialAccount(userId, provider, profile) {
  try {
    // Validate user
    const user = await User.findById(userId);
    if (!user) {
      throw new ApiError(404, 'User not found');
    }
    
    // Check if this social account is already linked to another user
    const existingAccount = await db.query(
      `SELECT user_id FROM social_accounts
       WHERE provider = $1 AND provider_user_id = $2`,
      [provider, profile.id]
    );
    
    if (existingAccount.rows.length > 0 && existingAccount.rows[0].user_id !== userId) {
      throw new ApiError(409, 'This social account is already linked to another user');
    }
    
    // Normalize profile data
    const normalizedProfile = normalizeProfileData(provider, profile);
    
    // Check if already linked to this user
    const alreadyLinked = await db.query(
      `SELECT 1 FROM social_accounts
       WHERE user_id = $1 AND provider = $2`,
      [userId, provider]
    );
    
    if (alreadyLinked.rows.length > 0) {
      // Update existing link
      await db.query(
        `UPDATE social_accounts
         SET name = $1, profile_data = $2, updated_at = NOW()
         WHERE user_id = $3 AND provider = $4`,
        [
          normalizedProfile.displayName,
          JSON.stringify({
            picture: normalizedProfile.picture,
            profileUrl: normalizedProfile.profileUrl
          }),
          userId,
          provider
        ]
      );
    } else {
      // Create new link
      await db.query(
        `INSERT INTO social_accounts (
          user_id, provider, provider_user_id, email, name, profile_data
        ) VALUES ($1, $2, $3, $4, $5, $6)`,
        [
          userId,
          provider,
          normalizedProfile.id,
          normalizedProfile.email,
          normalizedProfile.displayName,
          JSON.stringify({
            picture: normalizedProfile.picture,
            profileUrl: normalizedProfile.profileUrl
          })
        ]
      );
    }
    
    // Log security event
    await activityHelper.logSecurityEvent(userId, 'social_account_linked', {
      provider
    });
    
    return true;
  } catch (error) {
    console.error('Error linking social account:', error);
    throw error;
  }
}

/**
 * Unlink social account from user
 * @param {string|number} userId - User ID
 * @param {string} provider - Social provider
 * @returns {Promise<boolean>} Success indicator
 */
async function unlinkSocialAccount(userId, provider) {
  try {
    // Validate user
    const user = await User.findById(userId);
    if (!user) {
      throw new ApiError(404, 'User not found');
    }
    
    // Get all social accounts for this user
    const socialAccounts = await db.query(
      `SELECT provider FROM social_accounts
       WHERE user_id = $1`,
      [userId]
    );
    
    // Check if user has a password (needed after unlinking)
    const passwordCheck = await db.query(
      `SELECT 1 FROM users 
       WHERE id = $1 AND password_hash IS NOT NULL AND LENGTH(password_hash) > 0`,
      [userId]
    );
    
    const hasPassword = passwordCheck.rows.length > 0;
    
    // If this is the only social account and user has no password, don't allow unlinking
    if (socialAccounts.rows.length === 1 && 
        socialAccounts.rows[0].provider === provider && 
        !hasPassword) {
      throw new ApiError(400, 'Cannot unlink the only social account without setting a password first');
    }
    
    // Unlink the account
    const result = await db.query(
      `DELETE FROM social_accounts
       WHERE user_id = $1 AND provider = $2
       RETURNING id`,
      [userId, provider]
    );
    
    if (result.rows.length === 0) {
      throw new ApiError(404, 'Social account not found');
    }
    
    // Log security event
    await activityHelper.logSecurityEvent(userId, 'social_account_unlinked', {
      provider
    });
    
    return true;
  } catch (error) {
    console.error('Error unlinking social account:', error);
    throw error;
  }
}

/**
 * Get user's linked social accounts
 * @param {string|number} userId - User ID
 * @returns {Promise<Array>} Linked social accounts
 */
async function getLinkedSocialAccounts(userId) {
  try {
    const result = await db.query(
      `SELECT provider, name, email, created_at, updated_at, 
              profile_data::jsonb->'picture' as picture
       FROM social_accounts
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [userId]
    );
    
    return result.rows.map(row => ({
      provider: row.provider,
      name: row.name,
      email: row.email,
      picture: row.picture,
      linkedAt: row.created_at,
      updatedAt: row.updated_at
    }));
  } catch (error) {
    console.error('Error getting linked social accounts:', error);
    return [];
  }
}

module.exports = {
  handleSocialLogin,
  linkSocialAccount,
  unlinkSocialAccount,
  getLinkedSocialAccounts
};