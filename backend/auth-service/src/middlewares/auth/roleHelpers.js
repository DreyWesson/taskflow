/**
 * Role and Permission Helper Functions
 * Provides utility functions for role-based authorization
 */

const redis = require('../../db/redis');
const config = require('../../config');

// Logger (replace with actual logger when implemented)
const logger = console;

// Will be initialized later with the actual role service
let roleService = null;

/**
 * Set the role service for permission data retrieval
 * @param {Object} service - Role service implementation
 */
const setRoleService = (service) => {
  roleService = service;
};

/**
 * Get cached permissions for a role
 * @param {string} roleId - Role ID
 * @returns {Promise<Array<string>>} Array of permissions
 */
const getCachedRolePermissions = async (roleId) => {
  if (!redis.isConnected && !redis.isFallbackActive) {
    // If Redis is not available, fetch from database
    return getRolePermissionsFromDB(roleId);
  }
  
  try {
    const cachedPermissions = await redis.get(`auth:role:${roleId}:permissions`);
    
    if (cachedPermissions) {
      return cachedPermissions;
    }
    
    // Cache miss, fetch from database and cache
    const permissions = await getRolePermissionsFromDB(roleId);
    
    // Cache the result
    await redis.set(
      `auth:role:${roleId}:permissions`,
      permissions,
      config.redis.ttl.cache
    );
    
    return permissions;
  } catch (error) {
    logger.error(`Error getting cached role permissions for ${roleId}:`, error);
    // Fall back to database on cache error
    return getRolePermissionsFromDB(roleId);
  }
};

/**
 * Get permissions for a role from the database
 * @param {string} roleId - Role ID
 * @returns {Promise<Array<string>>} Array of permissions
 */
const getRolePermissionsFromDB = async (roleId) => {
  if (!roleService) {
    logger.error('Role service not initialized');
    return [];
  }
  
  try {
    const role = await roleService.getRoleById(roleId);
    return role?.permissions || [];
  } catch (error) {
    logger.error(`Error getting role permissions from DB for ${roleId}:`, error);
    return [];
  }
};

/**
 * Get all permissions for a user based on their roles
 * @param {Object} user - User object with roles
 * @returns {Promise<Array<string>>} Array of permissions
 */
const getUserPermissions = async (user) => {
  if (!user || !user.roles || !Array.isArray(user.roles)) {
    return [];
  }
  
  try {
    // Already has permissions array
    if (user.permissions && Array.isArray(user.permissions)) {
      return user.permissions;
    }
    
    // Get permissions for each role and merge
    const roleIds = user.roles.map(role => {
      // Handle both role objects { id, name } and role ID strings
      return typeof role === 'object' ? role.id : role;
    });
    
    const permissionsArrays = await Promise.all(
      roleIds.map(roleId => getCachedRolePermissions(roleId))
    );
    
    // Flatten and deduplicate permissions
    const uniquePermissions = [...new Set(
      permissionsArrays.flat().filter(Boolean)
    )];
    
    return uniquePermissions;
  } catch (error) {
    logger.error(`Error getting permissions for user ${user.id}:`, error);
    return [];
  }
};

/**
 * Check if user has any of the specified permissions
 * @param {Object} user - User object
 * @param {Array<string>} permissions - Required permissions (any of)
 * @returns {Promise<boolean>} True if user has any permission
 */
const hasAnyPermission = async (user, permissions) => {
  // Superadmin has all permissions
  if (isSuperAdmin(user)) {
    return true;
  }
  
  if (!user || !permissions || !permissions.length) {
    return false;
  }
  
  const userPermissions = await getUserPermissions(user);
  
  // Check if user has any of the required permissions
  return permissions.some(permission => 
    userPermissions.includes(permission)
  );
};

/**
 * Check if user has all of the specified permissions
 * @param {Object} user - User object
 * @param {Array<string>} permissions - Required permissions (all of)
 * @returns {Promise<boolean>} True if user has all permissions
 */
const hasAllPermissions = async (user, permissions) => {
  // Superadmin has all permissions
  if (isSuperAdmin(user)) {
    return true;
  }
  
  if (!user || !permissions || !permissions.length) {
    return false;
  }
  
  const userPermissions = await getUserPermissions(user);
  
  // Check if user has all of the required permissions
  return permissions.every(permission => 
    userPermissions.includes(permission)
  );
};

/**
 * Check if user has a specific role
 * @param {Object} user - User object
 * @param {string|Array<string>} roleNames - Role name(s) to check
 * @returns {boolean} True if user has any of the roles
 */
const hasRole = (user, roleNames) => {
  // Superadmin has all roles
  if (isSuperAdmin(user)) {
    return true;
  }
  
  if (!user || !user.roles || !Array.isArray(user.roles)) {
    return false;
  }
  
  const rolesToCheck = Array.isArray(roleNames) ? roleNames : [roleNames];
  
  // Extract role names from user roles (handling both objects and strings)
  const userRoleNames = user.roles.map(role => {
    return typeof role === 'object' ? role.name : role;
  });
  
  // Check if user has any of the specified roles
  return rolesToCheck.some(role => userRoleNames.includes(role));
};

/**
 * Check if user is a superadmin
 * @param {Object} user - User object
 * @returns {boolean} True if user is a superadmin
 */
const isSuperAdmin = (user) => {
  // Check for superadmin role
  const superadminRoleName = config.security?.superadminRole || 'superadmin';
  
  if (!user || !user.roles || !Array.isArray(user.roles)) {
    return false;
  }
  
  // Check if user has superadmin role
  return user.roles.some(role => {
    const roleName = typeof role === 'object' ? role.name : role;
    return roleName.toLowerCase() === superadminRoleName.toLowerCase();
  });
};

/**
 * Check if user owns a resource
 * @param {Object} user - User object
 * @param {Object} resource - Resource to check ownership
 * @param {string} [userIdField='userId'] - Field containing the owner ID
 * @returns {boolean} True if user owns the resource
 */
const isResourceOwner = (user, resource, userIdField = 'userId') => {
  if (!user || !resource) {
    return false;
  }
  
  // Superadmin has access to all resources
  if (isSuperAdmin(user)) {
    return true;
  }
  
  // Check if the resource has the specified user ID field
  if (!resource[userIdField]) {
    return false;
  }
  
  // Check if the user ID matches
  return resource[userIdField] === user.id;
};

/**
 * Clear role permissions cache
 * @param {string} roleId - Role ID
 * @returns {Promise<boolean>} True if successful
 */
const clearRolePermissionCache = async (roleId) => {
  if (!redis.isConnected && !redis.isFallbackActive) {
    return false;
  }
  
  try {
    // Delete permissions cache for the role
    await redis.del(`auth:role:${roleId}:permissions`);
    return true;
  } catch (error) {
    logger.error(`Error clearing role permission cache for ${roleId}:`, error);
    return false;
  }
};

module.exports = {
  setRoleService,
  getCachedRolePermissions,
  getUserPermissions,
  hasAnyPermission,
  hasAllPermissions,
  hasRole,
  isSuperAdmin,
  isResourceOwner,
  clearRolePermissionCache
};