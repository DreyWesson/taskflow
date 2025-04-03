// src/services/roleService.js
const db = require('../db/postgres');
const { ApiError } = require('../utils/apiError');

/**
 * Role Management Service
 * Handles role-related operations and permissions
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
    
    // System permissions
    SYSTEM_SETTINGS: 'system:settings',
    SYSTEM_LOGS: 'system:logs'
  };
  
  /**
   * Default role-to-permission mappings
   */
  static DEFAULT_ROLE_PERMISSIONS = {
    'user': [
      RoleService.PERMISSIONS.USER_READ
    ],
    'moderator': [
      RoleService.PERMISSIONS.USER_LIST,
    ],
    'admin': [
      RoleService.PERMISSIONS.USER_CREATE,
      RoleService.PERMISSIONS.USER_UPDATE,
      RoleService.PERMISSIONS.USER_DELETE,
      RoleService.PERMISSIONS.ROLE_ASSIGN,
      RoleService.PERMISSIONS.ROLE_REVOKE,
      RoleService.PERMISSIONS.ROLE_LIST
    ],
    'super_admin': [
      RoleService.PERMISSIONS.SYSTEM_SETTINGS,
      RoleService.PERMISSIONS.SYSTEM_LOGS
    ]
  };
  
  /**
   * Initialize roles and permissions in the database
   * @returns {Promise<void>}
   */
  static async initializeRoles() {
    try {
      // Check if roles table exists
      const tableCheck = await db.query(`
        SELECT EXISTS (
          SELECT FROM information_schema.tables 
          WHERE table_schema = 'public' 
          AND table_name = 'roles'
        );
      `);
      
      if (!tableCheck.rows[0].exists) {
        // Create roles table
        await db.query(`
          CREATE TABLE roles (
            name VARCHAR(50) PRIMARY KEY,
            description TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
          );
        `);
        
        // Create permissions table
        await db.query(`
          CREATE TABLE permissions (
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) UNIQUE NOT NULL,
            description TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
          );
        `);
        
        // Create role_permissions table
        await db.query(`
          CREATE TABLE role_permissions (
            id SERIAL PRIMARY KEY,
            role_name VARCHAR(50) REFERENCES roles(name) ON DELETE CASCADE,
            permission_name VARCHAR(100) REFERENCES permissions(name) ON DELETE CASCADE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            UNIQUE(role_name, permission_name)
          );
        `);
        
        console.log('Role and permission tables created');
        
        // Insert default roles
        for (const [role, inheritedRoles] of Object.entries(RoleService.ROLE_HIERARCHY)) {
          await db.query(
            `INSERT INTO roles (name, description) VALUES ($1, $2)`,
            [role, `${role.charAt(0).toUpperCase() + role.slice(1)} role`]
          );
        }
        
        // Insert default permissions
        for (const permission of Object.values(RoleService.PERMISSIONS)) {
          const [resource, action] = permission.split(':');
          await db.query(
            `INSERT INTO permissions (name, description) VALUES ($1, $2)`,
            [
              permission, 
              `Permission to ${action} ${resource}`
            ]
          );
        }
        
        // Insert default role-permission mappings
        for (const [role, permissions] of Object.entries(RoleService.DEFAULT_ROLE_PERMISSIONS)) {
          for (const permission of permissions) {
            await db.query(
              `INSERT INTO role_permissions (role_name, permission_name) VALUES ($1, $2)`,
              [role, permission]
            );
          }
        }
        
        console.log('Default roles and permissions initialized');
      } else {
        console.log('Roles and permissions tables already exist');
      }
    } catch (error) {
      console.error('Error initializing roles:', error);
      throw error;
    }
  }
  
  /**
   * Get all roles
   * @returns {Promise<Array>} List of roles
   */
  static async getAllRoles() {
    try {
      const result = await db.query('SELECT * FROM roles ORDER BY name');
      return result.rows;
    } catch (error) {
      console.error('Error getting roles:', error);
      throw error;
    }
  }
  
  /**
   * Get permissions for a role including inherited permissions
   * @param {string} roleName - Role name
   * @returns {Promise<Array>} List of permissions
   */
  static async getRolePermissions(roleName) {
    try {
      // Get direct role permissions
      const directPermissions = await this.getDirectRolePermissions(roleName);
      
      // Get inherited role permissions
      const inheritedRoles = RoleService.ROLE_HIERARCHY[roleName] || [];
      let allPermissions = [...directPermissions];
      
      // Add permissions from inherited roles
      for (const inheritedRole of inheritedRoles) {
        const inheritedPermissions = await this.getDirectRolePermissions(inheritedRole);
        allPermissions = [...allPermissions, ...inheritedPermissions];
      }
      
      // Remove duplicates
      return [...new Set(allPermissions)];
    } catch (error) {
      console.error('Error getting role permissions:', error);
      throw error;
    }
  }
  
  /**
   * Get direct permissions for a role (not including inherited)
   * @param {string} roleName - Role name
   * @returns {Promise<Array>} List of permissions
   */
  static async getDirectRolePermissions(roleName) {
    try {
      const result = await db.query(
        `SELECT p.name FROM permissions p
         JOIN role_permissions rp ON p.name = rp.permission_name
         WHERE rp.role_name = $1`,
        [roleName]
      );
      
      return result.rows.map(row => row.name);
    } catch (error) {
      console.error('Error getting direct role permissions:', error);
      throw error;
    }
  }
  
  /**
   * Assign a role to a user
   * @param {string|number} userId - User ID
   * @param {string} roleName - Role name
   * @returns {Promise<boolean>} Success indicator
   */
  static async assignRoleToUser(userId, roleName) {
    try {
      // Validate role exists
      const roleExists = await this.roleExists(roleName);
      if (!roleExists) {
        throw new ApiError(400, `Role '${roleName}' does not exist`);
      }
      
      // Get user's current roles
      const user = await db.query(
        'SELECT roles FROM users WHERE id = $1',
        [userId]
      );
      
      if (user.rows.length === 0) {
        throw new ApiError(404, 'User not found');
      }
      
      const currentRoles = user.rows[0].roles || [];
      
      // Check if user already has the role
      if (currentRoles.includes(roleName)) {
        return true; // Already has the role
      }
      
      // Add the role
      const newRoles = [...currentRoles, roleName];
      
      // Update user roles
      await db.query(
        'UPDATE users SET roles = $1, updated_at = NOW() WHERE id = $2',
        [newRoles, userId]
      );
      
      return true;
    } catch (error) {
      console.error('Error assigning role:', error);
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError(500, 'Error assigning role');
    }
  }
  
  /**
   * Remove a role from a user
   * @param {string|number} userId - User ID
   * @param {string} roleName - Role name
   * @returns {Promise<boolean>} Success indicator
   */
  static async removeRoleFromUser(userId, roleName) {
    try {
      // Get user's current roles
      const user = await db.query(
        'SELECT roles FROM users WHERE id = $1',
        [userId]
      );
      
      if (user.rows.length === 0) {
        throw new ApiError(404, 'User not found');
      }
      
      const currentRoles = user.rows[0].roles || [];
      
      // Check if user has the role
      if (!currentRoles.includes(roleName)) {
        return true; // Doesn't have the role anyway
      }
      
      // Never remove the 'user' role if it's the only role
      if (roleName === 'user' && currentRoles.length === 1) {
        throw new ApiError(400, 'Cannot remove the basic user role');
      }
      
      // Remove the role
      const newRoles = currentRoles.filter(role => role !== roleName);
      
      // Update user roles
      await db.query(
        'UPDATE users SET roles = $1, updated_at = NOW() WHERE id = $2',
        [newRoles, userId]
      );
      
      return true;
    } catch (error) {
      console.error('Error removing role:', error);
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError(500, 'Error removing role');
    }
  }
  
  /**
   * Check if a role exists
   * @param {string} roleName - Role name
   * @returns {Promise<boolean>} True if role exists
   */
  static async roleExists(roleName) {
    try {
      const result = await db.query(
        'SELECT 1 FROM roles WHERE name = $1',
        [roleName]
      );
      
      return result.rows.length > 0;
    } catch (error) {
      console.error('Error checking role existence:', error);
      return false;
    }
  }
  
  /**
   * Check if a user has a specific permission
   * @param {string|number} userId - User ID
   * @param {string} permission - Permission name
   * @returns {Promise<boolean>} True if user has permission
   */
  static async userHasPermission(userId, permission) {
    try {
      // Get user's roles
      const user = await db.query(
        'SELECT roles FROM users WHERE id = $1',
        [userId]
      );
      
      if (user.rows.length === 0) {
        return false;
      }
      
      const userRoles = user.rows[0].roles || [];
      
      // Check each role
      for (const roleName of userRoles) {
        const permissions = await this.getRolePermissions(roleName);
        if (permissions.includes(permission)) {
          return true;
        }
      }
      
      return false;
    } catch (error) {
      console.error('Error checking permission:', error);
      return false;
    }
  }
  
  /**
   * Create a new custom role
   * @param {string} roleName - Role name
   * @param {string} description - Role description
   * @param {string[]} permissions - Initial permissions
   * @returns {Promise<Object>} Created role
   */
  static async createRole(roleName, description, permissions = []) {
    try {
      // Validate role name
      if (!/^[a-z0-9_]+$/.test(roleName)) {
        throw new ApiError(400, 'Role name must contain only lowercase letters, numbers, and underscores');
      }
      
      // Check if role already exists
      const roleExists = await this.roleExists(roleName);
      if (roleExists) {
        throw new ApiError(409, `Role '${roleName}' already exists`);
      }
      
      // Create role
      await db.query(
        'INSERT INTO roles (name, description) VALUES ($1, $2)',
        [roleName, description]
      );
      
      // Add permissions
      for (const permission of permissions) {
        // Check if permission exists
        const permissionExists = await db.query(
          'SELECT 1 FROM permissions WHERE name = $1',
          [permission]
        );
        
        if (permissionExists.rows.length > 0) {
          await db.query(
            'INSERT INTO role_permissions (role_name, permission_name) VALUES ($1, $2)',
            [roleName, permission]
          );
        }
      }
      
      // Get created role
      const result = await db.query(
        'SELECT * FROM roles WHERE name = $1',
        [roleName]
      );
      
      return result.rows[0];
    } catch (error) {
      console.error('Error creating role:', error);
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError(500, 'Error creating role');
    }
  }
  
  /**
   * Assign permission to a role
   * @param {string} roleName - Role name
   * @param {string} permission - Permission name
   * @returns {Promise<boolean>} Success indicator
   */
  static async assignPermissionToRole(roleName, permission) {
    try {
      // Check if role exists
      const roleExists = await this.roleExists(roleName);
      if (!roleExists) {
        throw new ApiError(404, `Role '${roleName}' not found`);
      }
      
      // Check if permission exists
      const permissionExists = await db.query(
        'SELECT 1 FROM permissions WHERE name = $1',
        [permission]
      );
      
      if (permissionExists.rows.length === 0) {
        throw new ApiError(404, `Permission '${permission}' not found`);
      }
      
      // Check if permission is already assigned
      const permissionAssigned = await db.query(
        'SELECT 1 FROM role_permissions WHERE role_name = $1 AND permission_name = $2',
        [roleName, permission]
      );
      
      if (permissionAssigned.rows.length > 0) {
        return true; // Already assigned
      }
      
      // Assign permission
      await db.query(
        'INSERT INTO role_permissions (role_name, permission_name) VALUES ($1, $2)',
        [roleName, permission]
      );
      
      return true;
    } catch (error) {
      console.error('Error assigning permission:', error);
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError(500, 'Error assigning permission');
    }
  }
}

module.exports = RoleService;