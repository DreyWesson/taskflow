/**
 * Role Helper Service
 * Provides utility functions for role management
 */

const Role = require('../../models/Role');
const config = require('../../config');
const redis = require('../../db/redis');
const { ApiError } = require('../../utils/apiError');

// Logger (replace with actual logger when implemented)
const logger = console;

/**
 * Initialize system roles
 * @returns {Promise<boolean>} Success status
 */
const initializeSystemRoles = async () => {
  try {
    logger.info('Initializing system roles');
    return await Role.setupDefaultRoles();
  } catch (error) {
    logger.error('Error initializing system roles:', error);
    throw new ApiError('Failed to initialize system roles', 500);
  }
};

/**
 * Get role by ID with caching
 * @param {string} roleId - Role ID
 * @returns {Promise<Object>} Role object
 */
const getRoleById = async (roleId) => {
  try {
    return await Role.getRoleById(roleId);
  } catch (error) {
    logger.error(`Error getting role ${roleId}:`, error);
    throw new ApiError('Failed to get role', 500);
  }
};

/**
 * Get role by name with caching
 * @param {string} roleName - Role name
 * @returns {Promise<Object>} Role object
 */
const getRoleByName = async (roleName) => {
  try {
    return await Role.getRoleByName(roleName);
  } catch (error) {
    logger.error(`Error getting role by name ${roleName}:`, error);
    throw new ApiError('Failed to get role', 500);
  }
};

/**
 * Create a new role
 * @param {Object} roleData - Role data
 * @returns {Promise<Object>} Created role
 */
const createRole = async (roleData) => {
  try {
    return await Role.createRole(roleData);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error('Error creating role:', error);
    throw new ApiError('Failed to create role', 500);
  }
};

/**
 * Update role properties
 * @param {string} roleId - Role ID
 * @param {Object} updateData - Data to update
 * @returns {Promise<Object>} Updated role
 */
const updateRole = async (roleId, updateData) => {
  try {
    return await Role.updateRole(roleId, updateData);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error updating role ${roleId}:`, error);
    throw new ApiError('Failed to update role', 500);
  }
};

/**
 * Delete a role
 * @param {string} roleId - Role ID
 * @returns {Promise<boolean>} Success status
 */
const deleteRole = async (roleId) => {
  try {
    return await Role.deleteRole(roleId);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error deleting role ${roleId}:`, error);
    throw new ApiError('Failed to delete role', 500);
  }
};

/**
 * List all roles with pagination and filtering
 * @param {Object} filters - Filter options
 * @param {Object} pagination - Pagination options
 * @returns {Promise<Object>} Roles with pagination info
 */
const listRoles = async (filters = {}, pagination = {}) => {
  try {
    return await Role.getAllRoles(filters, pagination);
  } catch (error) {
    logger.error('Error listing roles:', error);
    throw new ApiError('Failed to list roles', 500);
  }
};

/**
 * Get role's parent
 * @param {string} roleId - Role ID
 * @returns {Promise<Object>} Parent role or null
 */
const getRoleParent = async (roleId) => {
  try {
    const role = await Role.getRoleById(roleId);
    
    if (!role || !role.parentRoleId) {
      return null;
    }
    
    return await Role.getRoleById(role.parentRoleId);
  } catch (error) {
    logger.error(`Error getting parent role for ${roleId}:`, error);
    throw new ApiError('Failed to get parent role', 500);
  }
};

/**
 * Get role hierarchy for a role
 * @param {string} roleId - Role ID
 * @returns {Promise<Array>} Role hierarchy
 */
const getRoleHierarchy = async (roleId) => {
  try {
    return await Role.getRoleHierarchy(roleId);
  } catch (error) {
    logger.error(`Error getting role hierarchy for ${roleId}:`, error);
    throw new ApiError('Failed to get role hierarchy', 500);
  }
};

/**
 * Set parent role
 * @param {string} roleId - Role ID
 * @param {string} parentRoleId - Parent role ID
 * @returns {Promise<Object>} Updated role
 */
const setParentRole = async (roleId, parentRoleId) => {
  try {
    return await Role.setParentRole(roleId, parentRoleId);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error setting parent role for ${roleId}:`, error);
    throw new ApiError('Failed to set parent role', 500);
  }
};

/**
 * Get child roles for a role
 * @param {string} roleId - Role ID
 * @returns {Promise<Array>} Child roles
 */
const getChildRoles = async (roleId) => {
  try {
    return await Role.getChildRoles(roleId);
  } catch (error) {
    logger.error(`Error getting child roles for ${roleId}:`, error);
    throw new ApiError('Failed to get child roles', 500);
  }
};

/**
 * Get default role
 * @returns {Promise<Object>} Default role or null
 */
const getDefaultRole = async () => {
  try {
    // Get all roles with isDefault=true filter
    const { roles } = await Role.getAllRoles({ isDefault: true });
    
    // Return the first default role or null
    return roles.length > 0 ? roles[0] : null;
  } catch (error) {
    logger.error('Error getting default role:', error);
    throw new ApiError('Failed to get default role', 500);
  }
};

/**
 * Set default role
 * @param {string} roleId - Role ID to set as default
 * @returns {Promise<Object>} Updated role
 */
const setDefaultRole = async (roleId) => {
  try {
    // Update the role with isDefault=true
    return await Role.updateRole(roleId, { isDefault: true });
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error setting default role ${roleId}:`, error);
    throw new ApiError('Failed to set default role', 500);
  }
};

/**
 * Check if a role exists
 * @param {string} roleId - Role ID
 * @returns {Promise<boolean>} True if exists
 */
const roleExists = async (roleId) => {
  try {
    const role = await Role.getRoleById(roleId);
    return !!role;
  } catch (error) {
    logger.error(`Error checking if role ${roleId} exists:`, error);
    return false;
  }
};

/**
 * Clear role cache
 * @param {string} [roleId] - Specific role ID to clear or all if not provided
 * @returns {Promise<boolean>} Success status
 */
const clearRoleCache = async (roleId) => {
  if (!redis.isConnected && !redis.isFallbackActive) {
    return false;
  }
  
  try {
    if (roleId) {
      // Clear specific role cache
      await redis.del(`role:${roleId}`);
      await redis.del(`role:${roleId}:permissions`);
    } else {
      // Clear all roles cache
      await Role.clearRolesCache();
    }
    
    return true;
  } catch (error) {
    logger.error('Error clearing role cache:', error);
    return false;
  }
};

module.exports = {
  initializeSystemRoles,
  getRoleById,
  getRoleByName,
  createRole,
  updateRole,
  deleteRole,
  listRoles,
  getRoleParent,
  getRoleHierarchy,
  setParentRole,
  getChildRoles,
  getDefaultRole,
  setDefaultRole,
  roleExists,
  clearRoleCache
};