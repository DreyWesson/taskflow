/**
 * User Role Helper Service
 * Provides utility functions for user-role associations
 */

const Role = require('../../models/Role');
const redis = require('../../db/redis');
const { ApiError } = require('../../utils/apiError');

// Logger (replace with actual logger when implemented)
const logger = console;

/**
 * Assign a role to a user
 * @param {string} userId - User ID
 * @param {string} roleId - Role ID
 * @returns {Promise<boolean>} Success status
 */
const assignRoleToUser = async (userId, roleId) => {
  try {
    return await Role.assignRoleToUser(userId, roleId);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error assigning role ${roleId} to user ${userId}:`, error);
    throw new ApiError('Failed to assign role to user', 500);
  }
};

/**
 * Remove a role from a user
 * @param {string} userId - User ID
 * @param {string} roleId - Role ID
 * @returns {Promise<boolean>} Success status
 */
const removeRoleFromUser = async (userId, roleId) => {
  try {
    return await Role.removeRoleFromUser(userId, roleId);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error removing role ${roleId} from user ${userId}:`, error);
    throw new ApiError('Failed to remove role from user', 500);
  }
};

/**
 * Check if a user has a specific role
 * @param {Object} user - User object with roles
 * @param {string} roleName - Role name to check
 * @returns {boolean} True if user has the role
 */
const userHasRole = (user, roleName) => {
  if (!user || !user.roles || !Array.isArray(user.roles) || !roleName) {
    return false;
  }
  
  // Normalize role name for comparison
  const normalizedRoleName = roleName.toLowerCase();
  
  // Check if user has the role
  return user.roles.some(role => {
    const roleNameToCheck = typeof role === 'object' ? role.name : role;
    return roleNameToCheck.toLowerCase() === normalizedRoleName;
  });
};

/**
 * Check if a user has any of the specified roles
 * @param {Object} user - User object with roles
 * @param {Array<string>} roleNames - Role names to check
 * @returns {boolean} True if user has any of the roles
 */
const userHasAnyRole = (user, roleNames) => {
  if (!user || !user.roles || !Array.isArray(user.roles) || !Array.isArray(roleNames) || roleNames.length === 0) {
    return false;
  }
  
  // Normalize role names for comparison
  const normalizedRoleNames = roleNames.map(name => name.toLowerCase());
  
  // Check if user has any of the roles
  return user.roles.some(role => {
    const roleNameToCheck = typeof role === 'object' ? role.name : role;
    return normalizedRoleNames.includes(roleNameToCheck.toLowerCase());
  });
};

/**
 * Get all roles for a user
 * @param {string} userId - User ID
 * @returns {Promise<Array>} Array of user roles
 */
const getUserRoles = async (userId) => {
  try {
    return await Role.getUserRoles(userId);
  } catch (error) {
    logger.error(`Error getting roles for user ${userId}:`, error);
    throw new ApiError('Failed to get user roles', 500);
  }
};

/**
 * Assign multiple roles to a user
 * @param {string} userId - User ID
 * @param {Array<string>} roleIds - Array of role IDs
 * @returns {Promise<boolean>} Success status
 */
const assignRolesToUser = async (userId, roleIds) => {
  try {
    if (!Array.isArray(roleIds) || roleIds.length === 0) {
      throw new ApiError('No roles provided', 400);
    }
    
    // Assign each role
    const results = await Promise.all(
      roleIds.map(roleId => assignRoleToUser(userId, roleId))
    );
    
    // Return true if all assignments succeeded
    return results.every(result => result === true);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error assigning roles to user ${userId}:`, error);
    throw new ApiError('Failed to assign roles to user', 500);
  }
};

/**
 * Remove multiple roles from a user
 * @param {string} userId - User ID
 * @param {Array<string>} roleIds - Array of role IDs
 * @returns {Promise<boolean>} Success status
 */
const removeRolesFromUser = async (userId, roleIds) => {
  try {
    if (!Array.isArray(roleIds) || roleIds.length === 0) {
      throw new ApiError('No roles provided', 400);
    }
    
    // Remove each role
    const results = await Promise.all(
      roleIds.map(roleId => removeRoleFromUser(userId, roleId))
    );
    
    // Return true if all removals succeeded
    return results.every(result => result === true);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error removing roles from user ${userId}:`, error);
    throw new ApiError('Failed to remove roles from user', 500);
  }
};

/**
 * Set roles for a user (replace all existing roles)
 * @param {string} userId - User ID
 * @param {Array<string>} roleIds - Array of role IDs
 * @returns {Promise<boolean>} Success status
 */
const setUserRoles = async (userId, roleIds) => {
  try {
    if (!Array.isArray(roleIds)) {
      throw new ApiError('Roles must be an array', 400);
    }
    
    // Get current user roles
    const currentRoles = await getUserRoles(userId);
    const currentRoleIds = currentRoles.map(role => role.id);
    
    // Find roles to add and remove
    const rolesToAdd = roleIds.filter(id => !currentRoleIds.includes(id));
    const rolesToRemove = currentRoleIds.filter(id => !roleIds.includes(id));
    
    // Remove roles that are not in the new set
    if (rolesToRemove.length > 0) {
      await removeRolesFromUser(userId, rolesToRemove);
    }
    
    // Add new roles
    if (rolesToAdd.length > 0) {
      await assignRolesToUser(userId, rolesToAdd);
    }
    
    return true;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error setting roles for user ${userId}:`, error);
    throw new ApiError('Failed to set user roles', 500);
  }
};

/**
 * Get all users with a specific role
 * @param {string} roleId - Role ID
 * @param {Object} pagination - Pagination options
 * @returns {Promise<Object>} Users with pagination info
 */
const getUsersWithRole = async (roleId, pagination = {}) => {
  try {
    return await Role.getUsersWithRole(roleId, pagination);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error getting users with role ${roleId}:`, error);
    throw new ApiError('Failed to get users with role', 500);
  }
};

/**
 * Assign default role to a user
 * @param {string} userId - User ID
 * @returns {Promise<boolean>} Success status
 */
const assignDefaultRoleToUser = async (userId) => {
  try {
    // Get default role
    const { roles } = await Role.getAllRoles({ isDefault: true });
    
    if (!roles || roles.length === 0) {
      logger.warn('No default role found for assignment');
      return false;
    }
    
    // Assign the first default role
    return await assignRoleToUser(userId, roles[0].id);
  } catch (error) {
    logger.error(`Error assigning default role to user ${userId}:`, error);
    throw new ApiError('Failed to assign default role', 500);
  }
};

/**
 * Check if a user is a superadmin
 * @param {Object} user - User object with roles
 * @returns {boolean} True if user is a superadmin
 */
const isSuperAdmin = (user) => {
  if (!user || !user.roles || !Array.isArray(user.roles)) {
    return false;
  }
  
  // Check if user has the superadmin role
  return userHasRole(user, 'admin');
};

/**
 * Clear user roles cache
 * @param {string} userId - User ID
 * @returns {Promise<boolean>} Success status
 */
const clearUserRolesCache = async (userId) => {
  if (!redis.isConnected && !redis.isFallbackActive) {
    return false;
  }
  
  try {
    await redis.del(`user:${userId}`);
    return true;
  } catch (error) {
    logger.error(`Error clearing roles cache for user ${userId}:`, error);
    return false;
  }
};

module.exports = {
  assignRoleToUser,
  removeRoleFromUser,
  userHasRole,
  userHasAnyRole,
  getUserRoles,
  assignRolesToUser,
  removeRolesFromUser,
  setUserRoles,
  getUsersWithRole,
  assignDefaultRoleToUser,
  isSuperAdmin,
  clearUserRolesCache
};