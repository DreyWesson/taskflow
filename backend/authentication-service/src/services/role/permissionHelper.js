/**
 * Permission Helper Service
 * Provides utility functions for permission management
 */

const Role = require('../../models/Role');
const config = require('../../config');
const redis = require('../../db/redis');
const { ApiError } = require('../../utils/apiError');

// Logger (replace with actual logger when implemented)
const logger = console;

/**
 * Check if a permission is valid
 * @param {string} permission - Permission string to check
 * @returns {boolean} True if valid
 */
const isValidPermission = (permission) => {
  if (!permission || typeof permission !== 'string') {
    return false;
  }
  
  // Format should be resource:action (e.g., users:read)
  const permRegex = /^[a-zA-Z0-9_\-]+:[a-zA-Z0-9_\-]+$|^\*:\*$/;
  return permRegex.test(permission);
};

/**
 * Get all available permissions in the system
 * @returns {Promise<Object>} Categorized permissions
 */
const getAllPermissions = async () => {
  try {
    return await Role.getAllPermissions();
  } catch (error) {
    logger.error('Error getting all permissions:', error);
    throw new ApiError('Failed to get permissions', 500);
  }
};

/**
 * Get permissions for a role with caching
 * @param {string} roleId - Role ID
 * @returns {Promise<Array>} Array of permissions
 */
const getRolePermissions = async (roleId) => {
  try {
    return await Role.getRolePermissions(roleId);
  } catch (error) {
    logger.error(`Error getting permissions for role ${roleId}:`, error);
    throw new ApiError('Failed to get role permissions', 500);
  }
};

/**
 * Add permissions to a role
 * @param {string} roleId - Role ID
 * @param {Array<string>} permissions - Permissions to add
 * @returns {Promise<Object>} Updated role
 */
const addPermissionsToRole = async (roleId, permissions) => {
  try {
    // Validate permissions
    if (!Array.isArray(permissions) || permissions.length === 0) {
      throw new ApiError('Invalid permissions format', 400);
    }
    
    // Filter out invalid permissions
    const validPermissions = permissions.filter(isValidPermission);
    
    if (validPermissions.length === 0) {
      throw new ApiError('No valid permissions provided', 400);
    }
    
    return await Role.addPermissionsToRole(roleId, validPermissions);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error adding permissions to role ${roleId}:`, error);
    throw new ApiError('Failed to add permissions to role', 500);
  }
};

/**
 * Remove permissions from a role
 * @param {string} roleId - Role ID
 * @param {Array<string>} permissions - Permissions to remove
 * @returns {Promise<Object>} Updated role
 */
const removePermissionsFromRole = async (roleId, permissions) => {
  try {
    // Validate permissions
    if (!Array.isArray(permissions) || permissions.length === 0) {
      throw new ApiError('Invalid permissions format', 400);
    }
    
    return await Role.removePermissionsFromRole(roleId, permissions);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error removing permissions from role ${roleId}:`, error);
    throw new ApiError('Failed to remove permissions from role', 500);
  }
};

/**
 * Check if a role has a specific permission
 * @param {string} roleId - Role ID
 * @param {string} permission - Permission to check
 * @returns {Promise<boolean>} True if role has permission
 */
const checkRolePermission = async (roleId, permission) => {
  try {
    return await Role.roleHasPermission(roleId, permission);
  } catch (error) {
    logger.error(`Error checking permission for role ${roleId}:`, error);
    throw new ApiError('Failed to check role permission', 500);
  }
};

/**
 * Check if a user has a specific permission
 * @param {Object} user - User object with roles
 * @param {string} permission - Permission to check
 * @returns {Promise<boolean>} True if user has permission
 */
const checkUserPermission = async (user, permission) => {
  try {
    if (!user || !user.roles || !Array.isArray(user.roles)) {
      return false;
    }
    
    // Extract role IDs from user
    const roleIds = user.roles.map(role => {
      return typeof role === 'object' ? role.id : role;
    });
    
    // Special case for superadmin role
    const superadminRoleName = config.security?.superadminRole || 'admin';
    const isSuperAdmin = user.roles.some(role => {
      const roleName = typeof role === 'object' ? role.name : role;
      return roleName === superadminRoleName;
    });
    
    // Superadmin has all permissions
    if (isSuperAdmin) {
      return true;
    }
    
    // Check each role for the permission
    for (const roleId of roleIds) {
      const hasPermission = await checkRolePermission(roleId, permission);
      if (hasPermission) {
        return true;
      }
    }
    
    return false;
  } catch (error) {
    logger.error(`Error checking user permission ${permission}:`, error);
    throw new ApiError('Failed to check user permission', 500);
  }
};

/**
 * Check if user has all specified permissions
 * @param {Object} user - User object with roles
 * @param {Array<string>} permissions - Permissions to check
 * @returns {Promise<boolean>} True if user has all permissions
 */
const checkUserPermissions = async (user, permissions) => {
  try {
    if (!user || !Array.isArray(permissions) || permissions.length === 0) {
      return false;
    }
    
    // Check each permission
    for (const permission of permissions) {
      const hasPermission = await checkUserPermission(user, permission);
      if (!hasPermission) {
        return false;
      }
    }
    
    return true;
  } catch (error) {
    logger.error('Error checking user permissions:', error);
    throw new ApiError('Failed to check user permissions', 500);
  }
};

/**
 * Verify a specific action is allowed for a resource
 * @param {Object} user - User object with roles
 * @param {string} resource - Resource type (e.g., 'users')
 * @param {string} action - Action type (e.g., 'read')
 * @returns {Promise<boolean>} True if action is allowed
 */
const canPerformAction = async (user, resource, action) => {
  try {
    if (!user || !resource || !action) {
      return false;
    }
    
    // Normalize inputs
    const resourceName = resource.toLowerCase();
    const actionName = action.toLowerCase();
    
    // Format permission string
    const permission = `${resourceName}:${actionName}`;
    
    return await checkUserPermission(user, permission);
  } catch (error) {
    logger.error(`Error checking permission ${resource}:${action}:`, error);
    throw new ApiError('Failed to verify permission', 500);
  }
};

/**
 * Get all permissions a user has
 * @param {Object} user - User object with roles
 * @returns {Promise<Array>} Array of user's permissions
 */
const getUserPermissions = async (user) => {
  try {
    if (!user || !user.roles || !Array.isArray(user.roles)) {
      return [];
    }
    
    // Extract role IDs
    const roleIds = user.roles.map(role => {
      return typeof role === 'object' ? role.id : role;
    });
    
    // Get permissions for each role
    const permissionSets = await Promise.all(
      roleIds.map(roleId => getRolePermissions(roleId))
    );
    
    // Combine and deduplicate permissions
    return [...new Set(permissionSets.flat())];
  } catch (error) {
    logger.error(`Error getting permissions for user:`, error);
    throw new ApiError('Failed to get user permissions', 500);
  }
};

/**
 * Clear permission cache for a role
 * @param {string} roleId - Role ID
 * @returns {Promise<boolean>} Success status
 */
const clearPermissionCache = async (roleId) => {
  if (!redis.isConnected && !redis.isFallbackActive) {
    return false;
  }
  
  try {
    await redis.del(`role:${roleId}:permissions`);
    return true;
  } catch (error) {
    logger.error(`Error clearing permission cache for role ${roleId}:`, error);
    return false;
  }
};

module.exports = {
  isValidPermission,
  getAllPermissions,
  getRolePermissions,
  addPermissionsToRole,
  removePermissionsFromRole,
  checkRolePermission,
  checkUserPermission,
  checkUserPermissions,
  canPerformAction,
  getUserPermissions,
  clearPermissionCache
};