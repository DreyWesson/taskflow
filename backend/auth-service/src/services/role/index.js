/**
 * Role Management Service
 * Main entry point for role management operations
 */

const roleHelper = require('./roleHelper');
const permissionHelper = require('./permissionHelper');
const userRoleHelper = require('./userRoleHelper');
const auditHelper = require('./auditHelper');
const config = require('../../config');
const redis = require('../../db/redis');
const { ApiError } = require('../../utils/apiError');

// Logger (replace with actual logger when implemented)
const logger = console;

/**
 * System roles configuration with default permissions
 */
const SYSTEM_ROLES = {
  ADMIN: {
    name: 'admin',
    description: 'Administrator with full access',
    permissions: ['*:*'], // Wildcard for all permissions
    isSystem: true
  },
  USER: {
    name: 'user',
    description: 'Regular authenticated user',
    permissions: [
      'users:read-self',  // View own profile
      'users:update-self' // Update own profile
    ],
    isSystem: true,
    isDefault: true
  },
  MANAGER: {
    name: 'manager',
    description: 'User manager with elevated permissions',
    permissions: [
      'users:read',      // Read user data
      'users:update',    // Update users
      'users:list',      // List users
      'roles:read',      // View roles
      'roles:list'       // List roles
    ],
    isSystem: true,
    parentRole: 'user'   // Inherits user permissions
  }
};

/**
 * Initialize role management service
 * @returns {Promise<boolean>} Success status
 */
const initialize = async () => {
  try {
    logger.info('Initializing role management service');
    
    // Set up default system roles
    await roleHelper.initializeSystemRoles();
    
    // Pre-warm common role caches
    if (redis.isConnected) {
      const { roles } = await roleHelper.listRoles({ isSystem: true });
      
      // Cache permissions for system roles
      for (const role of roles) {
        await permissionHelper.getRolePermissions(role.id);
      }
    }
    
    logger.info('Role management service initialized successfully');
    return true;
  } catch (error) {
    logger.error('Failed to initialize role management service:', error);
    return false;
  }
};

/**
 * Create a new role
 * @param {Object} roleData - Role data
 * @param {string} actorId - User ID performing the action
 * @param {Object} requestInfo - Additional request information
 * @returns {Promise<Object>} Created role
 */
const createRole = async (roleData, actorId, requestInfo = {}) => {
  try {
    // Create the role
    const role = await roleHelper.createRole(roleData);
    
    // Log the action
    await auditHelper.logRoleCreation(actorId, role, requestInfo);
    
    return role;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error('Error creating role:', error);
    throw new ApiError('Failed to create role', 500);
  }
};

/**
 * Update an existing role
 * @param {string} roleId - Role ID
 * @param {Object} updateData - Data to update
 * @param {string} actorId - User ID performing the action
 * @param {Object} requestInfo - Additional request information
 * @returns {Promise<Object>} Updated role
 */
const updateRole = async (roleId, updateData, actorId, requestInfo = {}) => {
  try {
    // Get current role for comparison
    const currentRole = await roleHelper.getRoleById(roleId);
    
    if (!currentRole) {
      throw new ApiError('Role not found', 404);
    }
    
    // Update the role
    const updatedRole = await roleHelper.updateRole(roleId, updateData);
    
    // Log the action
    await auditHelper.logRoleUpdate(actorId, updatedRole, updateData, requestInfo);
    
    return updatedRole;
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
 * @param {string} actorId - User ID performing the action
 * @param {Object} requestInfo - Additional request information
 * @returns {Promise<boolean>} Success status
 */
const deleteRole = async (roleId, actorId, requestInfo = {}) => {
  try {
    // Get role for logging
    const role = await roleHelper.getRoleById(roleId);
    
    if (!role) {
      throw new ApiError('Role not found', 404);
    }
    
    // Delete the role
    const result = await roleHelper.deleteRole(roleId);
    
    // Log the action
    await auditHelper.logRoleDeletion(actorId, roleId, role.name, requestInfo);
    
    return result;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error deleting role ${roleId}:`, error);
    throw new ApiError('Failed to delete role', 500);
  }
};

/**
 * Get role by ID
 * @param {string} roleId - Role ID
 * @returns {Promise<Object>} Role object
 */
const getRoleById = async (roleId) => {
  return await roleHelper.getRoleById(roleId);
};

/**
 * Get role by name
 * @param {string} roleName - Role name
 * @returns {Promise<Object>} Role object
 */
const getRoleByName = async (roleName) => {
  return await roleHelper.getRoleByName(roleName);
};

/**
 * List all roles with filtering and pagination
 * @param {Object} filters - Filter options
 * @param {Object} pagination - Pagination options
 * @returns {Promise<Object>} Roles with pagination info
 */
const listRoles = async (filters = {}, pagination = {}) => {
  return await roleHelper.listRoles(filters, pagination);
};

/**
 * Add permissions to a role
 * @param {string} roleId - Role ID
 * @param {Array<string>} permissions - Permissions to add
 * @param {string} actorId - User ID performing the action
 * @param {Object} requestInfo - Additional request information
 * @returns {Promise<Object>} Updated role
 */
const addPermissionsToRole = async (roleId, permissions, actorId, requestInfo = {}) => {
  try {
    // Get role for logging
    const role = await roleHelper.getRoleById(roleId);
    
    if (!role) {
      throw new ApiError('Role not found', 404);
    }
    
    // Add permissions
    const updatedRole = await permissionHelper.addPermissionsToRole(roleId, permissions);
    
    // Log the action
    await auditHelper.logPermissionAddition(actorId, roleId, role.name, permissions, requestInfo);
    
    return updatedRole;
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
 * @param {string} actorId - User ID performing the action
 * @param {Object} requestInfo - Additional request information
 * @returns {Promise<Object>} Updated role
 */
const removePermissionsFromRole = async (roleId, permissions, actorId, requestInfo = {}) => {
  try {
    // Get role for logging
    const role = await roleHelper.getRoleById(roleId);
    
    if (!role) {
      throw new ApiError('Role not found', 404);
    }
    
    // Remove permissions
    const updatedRole = await permissionHelper.removePermissionsFromRole(roleId, permissions);
    
    // Log the action
    await auditHelper.logPermissionRemoval(actorId, roleId, role.name, permissions, requestInfo);
    
    return updatedRole;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error removing permissions from role ${roleId}:`, error);
    throw new ApiError('Failed to remove permissions from role', 500);
  }
};

/**
 * Get all permissions for a role
 * @param {string} roleId - Role ID
 * @returns {Promise<Array>} Array of permissions
 */
const getRolePermissions = async (roleId) => {
  return await permissionHelper.getRolePermissions(roleId);
};

/**
 * List all available permissions
 * @returns {Promise<Object>} Categorized permissions
 */
const listAllPermissions = async () => {
  return await permissionHelper.getAllPermissions();
};

/**
 * Assign a role to a user
 * @param {string} userId - User ID
 * @param {string} roleId - Role ID
 * @param {string} actorId - User ID performing the action
 * @param {Object} requestInfo - Additional request information
 * @returns {Promise<boolean>} Success status
 */
const assignRoleToUser = async (userId, roleId, actorId, requestInfo = {}) => {
  try {
    // Get role for logging
    const role = await roleHelper.getRoleById(roleId);
    
    if (!role) {
      throw new ApiError('Role not found', 404);
    }
    
    // Assign role
    const result = await userRoleHelper.assignRoleToUser(userId, roleId);
    
    // Log the action
    await auditHelper.logRoleAssignment(actorId, userId, roleId, role.name, requestInfo);
    
    return result;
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
 * @param {string} actorId - User ID performing the action
 * @param {Object} requestInfo - Additional request information
 * @returns {Promise<boolean>} Success status
 */
const removeRoleFromUser = async (userId, roleId, actorId, requestInfo = {}) => {
  try {
    // Get role for logging
    const role = await roleHelper.getRoleById(roleId);
    
    if (!role) {
      throw new ApiError('Role not found', 404);
    }
    
    // Remove role
    const result = await userRoleHelper.removeRoleFromUser(userId, roleId);
    
    // Log the action
    await auditHelper.logRoleRevocation(actorId, userId, roleId, role.name, requestInfo);
    
    return result;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error removing role ${roleId} from user ${userId}:`, error);
    throw new ApiError('Failed to remove role from user', 500);
  }
};

/**
 * Set multiple roles for a user
 * @param {string} userId - User ID
 * @param {Array<string>} roleIds - Role IDs
 * @param {string} actorId - User ID performing the action
 * @param {Object} requestInfo - Additional request information
 * @returns {Promise<boolean>} Success status
 */
const setUserRoles = async (userId, roleIds, actorId, requestInfo = {}) => {
  try {
    // Get current roles
    const currentRoles = await userRoleHelper.getUserRoles(userId);
    const currentRoleIds = currentRoles.map(role => role.id);
    
    // Find roles to add and remove
    const rolesToAdd = roleIds.filter(id => !currentRoleIds.includes(id));
    const rolesToRemove = currentRoleIds.filter(id => !roleIds.includes(id));
    
    // Set roles
    const result = await userRoleHelper.setUserRoles(userId, roleIds);
    
    // Log additions and removals
    for (const roleId of rolesToAdd) {
      const role = await roleHelper.getRoleById(roleId);
      if (role) {
        await auditHelper.logRoleAssignment(actorId, userId, roleId, role.name, requestInfo);
      }
    }
    
    for (const roleId of rolesToRemove) {
      const role = await roleHelper.getRoleById(roleId);
      if (role) {
        await auditHelper.logRoleRevocation(actorId, userId, roleId, role.name, requestInfo);
      }
    }
    
    return result;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error setting roles for user ${userId}:`, error);
    throw new ApiError('Failed to set user roles', 500);
  }
};

/**
 * Get all roles for a user
 * @param {string} userId - User ID
 * @returns {Promise<Array>} Array of roles
 */
const getUserRoles = async (userId) => {
  return await userRoleHelper.getUserRoles(userId);
};

/**
 * Get all users with a specific role
 * @param {string} roleId - Role ID
 * @param {Object} pagination - Pagination options
 * @returns {Promise<Object>} Users with pagination info
 */
const getUsersWithRole = async (roleId, pagination = {}) => {
  return await userRoleHelper.getUsersWithRole(roleId, pagination);
};

/**
 * Check if a user has a specific permission
 * @param {Object} user - User object with roles
 * @param {string} permission - Permission to check
 * @returns {Promise<boolean>} True if user has permission
 */
const checkUserPermission = async (user, permission) => {
  return await permissionHelper.checkUserPermission(user, permission);
};

/**
 * Check if a user has all specified permissions
 * @param {Object} user - User object with roles
 * @param {Array<string>} permissions - Permissions to check
 * @returns {Promise<boolean>} True if user has all permissions
 */
const checkUserPermissions = async (user, permissions) => {
  return await permissionHelper.checkUserPermissions(user, permissions);
};

/**
 * Get all permissions for a user
 * @param {Object} user - User object with roles
 * @returns {Promise<Array>} Array of user's permissions
 */
const getUserPermissions = async (user) => {
  return await permissionHelper.getUserPermissions(user);
};

/**
 * Check if user can perform an action on a resource
 * @param {Object} user - User object with roles
 * @param {string} resource - Resource type
 * @param {string} action - Action to perform
 * @returns {Promise<boolean>} True if allowed
 */
const canPerformAction = async (user, resource, action) => {
  return await permissionHelper.canPerformAction(user, resource, action);
};

/**
 * Get role audit logs
 * @param {Object} filters - Filter options
 * @param {Object} pagination - Pagination options
 * @returns {Promise<Object>} Audit logs with pagination
 */
const getRoleAuditLogs = async (filters = {}, pagination = {}) => {
  return await auditHelper.getRoleAuditLogs(filters, pagination);
};

/**
 * Check if a user has a specific role
 * @param {Object} user - User object with roles
 * @param {string} roleName - Role name to check
 * @returns {boolean} True if user has the role
 */
const userHasRole = (user, roleName) => {
  return userRoleHelper.userHasRole(user, roleName);
};

/**
 * Check if a user has any of the specified roles
 * @param {Object} user - User object with roles
 * @param {Array<string>} roleNames - Role names to check
 * @returns {boolean} True if user has any of the roles
 */
const userHasAnyRole = (user, roleNames) => {
  return userRoleHelper.userHasAnyRole(user, roleNames);
};

/**
 * Check if a user is a superadmin
 * @param {Object} user - User object with roles
 * @returns {boolean} True if user is a superadmin
 */
const isSuperAdmin = (user) => {
  return userRoleHelper.isSuperAdmin(user);
};

/**
 * Clear role caches
 * @returns {Promise<boolean>} Success status
 */
const clearRoleCaches = async () => {
  if (!redis.isConnected && !redis.isFallbackActive) {
    return false;
  }
  
  try {
    // Clear all role-related caches
    await roleHelper.clearRoleCache();
    return true;
  } catch (error) {
    logger.error('Error clearing role caches:', error);
    return false;
  }
};

module.exports = {
  initialize,
  // Role management
  createRole,
  updateRole,
  deleteRole,
  getRoleById,
  getRoleByName,
  listRoles,
  // Permission management
  addPermissionsToRole,
  removePermissionsFromRole,
  getRolePermissions,
  listAllPermissions,
  // User-role management
  assignRoleToUser,
  removeRoleFromUser,
  setUserRoles,
  getUserRoles,
  getUsersWithRole,
  // Permission checking
  checkUserPermission,
  checkUserPermissions,
  getUserPermissions,
  canPerformAction,
  // Role checking
  userHasRole,
  userHasAnyRole,
  isSuperAdmin,
  // Audit
  getRoleAuditLogs,
  // Cache management
  clearRoleCaches,
  // Constants
  SYSTEM_ROLES
};