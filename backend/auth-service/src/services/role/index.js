// src/services/role/index.js
const roleHelper = require('./roleHelper');
const permissionHelper = require('./permissionHelper');
const userRoleHelper = require('./userRoleHelper');
const auditHelper = require('./auditHelper');
const { ApiError } = require('../../utils/apiError');

/**
 * Role Management Service
 * Main service for handling role-related operations
 * Delegates to specialized helper modules for better organization
 */
class RoleService {
  /**
   * Predefined system roles with hierarchical structure
   * Higher roles include permissions of lower roles
   */
  static ROLES = {
    USER: 'user',
    MODERATOR: 'moderator',
    ADMIN: 'admin',
    SUPER_ADMIN: 'super_admin'
  };
  
  /**
   * Role hierarchy defining which roles include permissions of others
   * Each role inherits permissions from the roles in its array
   */
  static ROLE_HIERARCHY = {
    'super_admin': ['admin', 'moderator', 'user'],
    'admin': ['moderator', 'user'],
    'moderator': ['user'],
    'user': []
  };
  
  /**
   * Basic permission definitions
   * Permissions are grouped by resource and action
   */
  static PERMISSIONS = {
    // User permissions
    USER_READ: 'user:read',
    USER_CREATE: 'user:create',
    USER_UPDATE: 'user:update',
    USER_DELETE: 'user:delete',
    USER_LIST: 'user:list',
    
    // Role permissions
    ROLE_ASSIGN: 'role:assign',
    ROLE_REVOKE: 'role:revoke',
    ROLE_LIST: 'role:list',
    ROLE_CREATE: 'role:create',
    
    // System permissions
    SYSTEM_SETTINGS: 'system:settings',
    SYSTEM_LOGS: 'system:logs',
    SYSTEM_AUDIT: 'system:audit',
    
    // Content permissions
    CONTENT_CREATE: 'content:create',
    CONTENT_UPDATE: 'content:update',
    CONTENT_DELETE: 'content:delete',
    CONTENT_MODERATE: 'content:moderate'
  };
  
  /**
   * Initialize roles and permissions in the database
   * @returns {Promise<void>}
   */
  async initializeRoles() {
    await roleHelper.initialize(
      RoleService.ROLE_HIERARCHY,
      RoleService.PERMISSIONS
    );
  }
  
  /**
   * Get all roles
   * @returns {Promise<Array>} List of roles
   */
  async getAllRoles() {
    return await roleHelper.getAllRoles();
  }
  
  /**
   * Get permissions for a role including inherited permissions
   * @param {string} roleName - Role name
   * @returns {Promise<Array>} List of permissions
   */
  async getRolePermissions(roleName) {
    return await permissionHelper.getRolePermissions(
      roleName, 
      RoleService.ROLE_HIERARCHY
    );
  }
  
  /**
   * Check if a role exists
   * @param {string} roleName - Role name
   * @returns {Promise<boolean>} True if role exists
   */
  async roleExists(roleName) {
    return await roleHelper.roleExists(roleName);
  }
  
  /**
   * Check if a user can assign/revoke a specific role
   * @param {string|number} userId - User ID
   * @param {string} roleName - Role to assign/revoke
   * @returns {Promise<boolean>} True if user can assign the role
   */
  async canAssignRole(userId, roleName) {
    return await userRoleHelper.canAssignRole(userId, roleName);
  }
  
  /**
   * Assign a role to a user
   * @param {string|number} userId - User ID
   * @param {string} roleName - Role name
   * @param {Object} auditInfo - Audit information
   * @returns {Promise<boolean>} Success indicator
   */
  async assignRoleToUser(userId, roleName, auditInfo = null) {
    return await userRoleHelper.assignRoleToUser(userId, roleName, auditInfo);
  }
  
  /**
   * Remove a role from a user
   * @param {string|number} userId - User ID
   * @param {string} roleName - Role name
   * @param {Object} auditInfo - Audit information
   * @returns {Promise<boolean>} Success indicator
   */
  async removeRoleFromUser(userId, roleName, auditInfo = null) {
    return await userRoleHelper.removeRoleFromUser(userId, roleName, auditInfo);
  }
  
  /**
   * Get user's roles
   * @param {string|number} userId - User ID
   * @returns {Promise<Array>} User's roles
   */
  async getUserRoles(userId) {
    return await userRoleHelper.getUserRoles(userId);
  }
  
  /**
   * Check if a user has a specific permission
   * @param {string|number} userId - User ID
   * @param {string} permission - Permission name
   * @returns {Promise<boolean>} True if user has permission
   */
  async userHasPermission(userId, permission) {
    return await permissionHelper.userHasPermission(
      userId, permission, RoleService.ROLE_HIERARCHY
    );
  }
  
  /**
   * Create a new custom role
   * @param {string} roleName - Role name
   * @param {string} description - Role description
   * @param {string[]} permissions - Initial permissions
   * @param {Object} auditInfo - Audit information
   * @returns {Promise<Object>} Created role
   */
  async createRole(roleName, description, permissions = [], auditInfo = null) {
    return await roleHelper.createRole(roleName, description, permissions, auditInfo);
  }
  
  /**
   * Assign permission to a role
   * @param {string} roleName - Role name
   * @param {string} permission - Permission name
   * @param {Object} auditInfo - Audit information
   * @returns {Promise<boolean>} Success indicator
   */
  async assignPermissionToRole(roleName, permission, auditInfo = null) {
    return await permissionHelper.assignPermissionToRole(
      roleName, permission, auditInfo
    );
  }
  
  /**
   * Remove permission from a role
   * @param {string} roleName - Role name
   * @param {string} permission - Permission name
   * @param {Object} auditInfo - Audit information
   * @returns {Promise<boolean>} Success indicator
   */
  async removePermissionFromRole(roleName, permission, auditInfo = null) {
    return await permissionHelper.removePermissionFromRole(
      roleName, permission, auditInfo
    );
  }
  
  /**
   * Get role audit log with filtering options
   * @param {number} page - Page number
   * @param {number} limit - Items per page
   * @param {Object} filters - Filtering options
   * @returns {Promise<Object>} Audit logs with pagination
   */
  async getRoleAuditLog(page = 1, limit = 20, filters = {}) {
    return await auditHelper.getRoleAuditLog(page, limit, filters);
  }
  
  /**
   * Get users with a specific role
   * @param {string} roleName - Role name
   * @param {number} page - Page number
   * @param {number} limit - Items per page
   * @returns {Promise<Object>} Users with pagination
   */
  async getUsersByRole(roleName, page = 1, limit = 20) {
    return await userRoleHelper.getUsersByRole(roleName, page, limit);
  }
  
  /**
   * Create a new permission
   * @param {string} name - Permission name (format: resource:action)
   * @param {string} description - Permission description
   * @param {Object} auditInfo - Audit information
   * @returns {Promise<Object>} Created permission
   */
  async createPermission(name, description, auditInfo = null) {
    return await permissionHelper.createPermission(name, description, auditInfo);
  }
  
  /**
   * Delete a custom role (system roles cannot be deleted)
   * @param {string} roleName - Role name
   * @param {Object} auditInfo - Audit information
   * @returns {Promise<boolean>} Success indicator
   */
  async deleteRole(roleName, auditInfo = null) {
    // Check if it's a system role
    const systemRoles = Object.values(RoleService.ROLES);
    if (systemRoles.includes(roleName)) {
      throw new ApiError(403, 'System roles cannot be deleted');
    }
    
    return await roleHelper.deleteRole(roleName, auditInfo);
  }
  
  /**
   * Update role description
   * @param {string} roleName - Role name
   * @param {string} description - New description
   * @param {Object} auditInfo - Audit information
   * @returns {Promise<Object>} Updated role
   */
  async updateRoleDescription(roleName, description, auditInfo = null) {
    return await roleHelper.updateRoleDescription(roleName, description, auditInfo);
  }
}

// Export singleton instance
module.exports = new RoleService();