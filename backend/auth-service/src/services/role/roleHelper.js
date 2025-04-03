// // src/services/role/roleHelper.js
// const db = require('../../db/postgres');
// const { ApiError } = require('../../utils/apiError');
// const auditHelper = require('./auditHelper');

// /**
//  * Initialize roles and permissions in the database
//  * @param {Object} roleHierarchy - Role hierarchy definition
//  * @param {Object} permissionsEnum - Permission definitions
//  * @returns {Promise<void>}
//  */
// async function initialize(roleHierarchy, permissionsEnum) {
//   try {
//     // Check if roles table exists
//     const tableCheck = await db.query(`
//       SELECT EXISTS (
//         SELECT FROM information_schema.tables 
//         WHERE table_schema = 'public' 
//         AND table_name = 'roles'
//       );
//     `);
    
//     if (!tableCheck.rows[0].exists) {
//       // Create roles table
//       await db.query(`
//         CREATE TABLE roles (
//           name VARCHAR(50) PRIMARY KEY,
//           description TEXT,
//           created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//           updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//         );
//       `);
      
//       // Create permissions table
//       await db.query(`
//         CREATE TABLE permissions (
//           id SERIAL PRIMARY KEY,
//           name VARCHAR(100) UNIQUE NOT NULL,
//           description TEXT,
//           created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//         );
//       `);
      
//       // Create role_permissions table
//       await db.query(`
//         CREATE TABLE role_permissions (
//           id SERIAL PRIMARY KEY,
//           role_name VARCHAR(50) REFERENCES roles(name) ON DELETE CASCADE,
//           permission_name VARCHAR(100) REFERENCES permissions(name) ON DELETE CASCADE,
//           created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//           UNIQUE(role_name, permission_name)
//         );
//       `);
      
//       // Create role_audit table
//       await db.query(`
//         CREATE TABLE role_audit (
//           id SERIAL PRIMARY KEY,
//           action VARCHAR(50) NOT NULL,
//           actor_id INTEGER REFERENCES users(id),
//           target_id INTEGER,
//           role_name VARCHAR(50),
//           permission_name VARCHAR(100),
//           details JSONB,
//           created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//         );
//       `);
      
//       console.log('Role, permission, and audit tables created');
      
//       // Determine default role permissions based on roles
//       const defaultRolePermissions = defineDefaultPermissions(roleHierarchy, permissionsEnum);
      
//       // Insert default roles
//       for (const [role, inheritedRoles] of Object.entries(roleHierarchy)) {
//         await db.query(
//           `INSERT INTO roles (name, description) VALUES ($1, $2)`,
//           [role, `${role.charAt(0).toUpperCase() + role.slice(1)} role`]
//         );
//       }
      
//       // Insert default permissions
//       for (const permission of Object.values(permissionsEnum)) {
//         const [resource, action] = permission.split(':');
//         await db.query(
//           `INSERT INTO permissions (name, description) VALUES ($1, $2)`,
//           [
//             permission, 
//             `Permission to ${action} ${resource}`
//           ]
//         );
//       }
      
//       // Insert default role-permission mappings
//       for (const [role, permissions] of Object.entries(defaultRolePermissions)) {
//         for (const permission of permissions) {
//           await db.query(
//             `INSERT INTO role_permissions (role_name, permission_name) VALUES ($1, $2)`,
//             [role, permission]
//           );
//         }
//       }
      
//       console.log('Default roles and permissions initialized');
//     } else {
//       console.log('Roles and permissions tables already exist');
//     }
//   } catch (error) {
//     console.error('Error initializing roles:', error);
//     throw error;
//   }
// }

// /**
//  * Define default permissions for each role
//  * @param {Object} roleHierarchy - Role hierarchy object
//  * @param {Object} permissionsEnum - Permissions enumeration
//  * @returns {Object} Default role permissions mapping
//  * @private
//  */
// function defineDefaultPermissions(roleHierarchy, permissionsEnum) {
//   // This could be externalized to a configuration file
//   const rolePermissions = {
//     'user': [
//       permissionsEnum.USER_READ,
//       permissionsEnum.CONTENT_CREATE
//     ],
//     'moderator': [
//       permissionsEnum.USER_LIST,
//       permissionsEnum.CONTENT_MODERATE,
//       permissionsEnum.CONTENT_UPDATE
//     ],
//     'admin': [
//       permissionsEnum.USER_CREATE,
//       permissionsEnum.USER_UPDATE,
//       permissionsEnum.USER_DELETE,
//       permissionsEnum.ROLE_ASSIGN,
//       permissionsEnum.ROLE_REVOKE,
//       permissionsEnum.ROLE_LIST,
//       permissionsEnum.CONTENT_DELETE
//     ],
//     'super_admin': [
//       permissionsEnum.SYSTEM_SETTINGS,
//       permissionsEnum.SYSTEM_LOGS,
//       permissionsEnum.SYSTEM_AUDIT,
//       permissionsEnum.ROLE_CREATE
//     ]
//   };
  
//   return rolePermissions;
// }

// /**
//  * Get all roles
//  * @returns {Promise<Array>} List of roles
//  */
// async function getAllRoles() {
//   try {
//     const result = await db.query('SELECT * FROM roles ORDER BY name');
//     return result.rows;
//   } catch (error) {
//     console.error('Error getting roles:', error);
//     throw error;
//   }
// }

// /**
//  * Check if a role exists
//  * @param {string} roleName - Role name
//  * @returns {Promise<boolean>} True if role exists
//  */
// async function roleExists(roleName) {
//   try {
//     const result = await db.query(
//       'SELECT 1 FROM roles WHERE name = $1',
//       [roleName]
//     );
    
//     return result.rows.length > 0;
//   } catch (error) {
//     console.error('Error checking role existence:', error);
//     return false;
//   }
// }

// /**
//  * Create a new custom role
//  * @param {string} roleName - Role name
//  * @param {string} description - Role description
//  * @param {string[]} permissions - Initial permissions
//  * @param {Object} auditInfo - Audit information
//  * @returns {Promise<Object>} Created role
//  */
// async function createRole(roleName, description, permissions = [], auditInfo = null) {
//   try {
//     // Validate role name
//     if (!/^[a-z0-9_]{2,50}$/.test(roleName)) {
//       throw new ApiError(400, 'Role name must contain only lowercase letters, numbers, and underscores (2-50 characters)');
//     }
    
//     // Check if role already exists
//     const roleExists = await checkRoleExists(roleName);
//     if (roleExists) {
//       throw new ApiError(409, `Role '${roleName}' already exists`);
//     }
    
//     return await db.transaction(async (client) => {
//       // Create role
//       await client.query(
//         'INSERT INTO roles (name, description) VALUES ($1, $2)',
//         [roleName, description || `Custom role: ${roleName}`]
//       );
      
//       // Add permissions
//       for (const permission of permissions) {
//         // Check if permission exists
//         const permissionExists = await client.query(
//           'SELECT 1 FROM permissions WHERE name = $1',
//           [permission]
//         );
        
//         if (permissionExists.rows.length > 0) {
//           await client.query(
//             'INSERT INTO role_permissions (role_name, permission_name) VALUES ($1, $2)',
//             [roleName, permission]
//           );
//         }
//       }
      
//       // Record audit log if info provided
//       if (auditInfo) {
//         await auditHelper.logRoleAction(
//           client,
//           'create_role',
//           auditInfo.userId,
//           null,
//           roleName,
//           null,
//           {
//             description,
//             permissions,
//             ...auditInfo.details || {}
//           }
//         );
//       }
      
//       // Get created role
//       const result = await client.query(
//         'SELECT * FROM roles WHERE name = $1',
//         [roleName]
//       );
      
//       return result.rows[0];
//     });
//   } catch (error) {
//     console.error('Error creating role:', error);
//     if (error instanceof ApiError) {
//       throw error;
//     }
//     throw new ApiError(500, 'Error creating role');
//   }
// }

// /**
//  * Delete a custom role
//  * @param {string} roleName - Role name
//  * @param {Object} auditInfo - Audit information
//  * @returns {Promise<boolean>} Success indicator
//  */
// async function deleteRole(roleName, auditInfo = null) {
//   try {
//     // Check if role exists
//     const exists = await checkRoleExists(roleName);
//     if (!exists) {
//       throw new ApiError(404, `Role '${roleName}' not found`);
//     }
    
//     return await db.transaction(async (client) => {
//       // Get users with this role to update them
//       const usersWithRole = await client.query(
//         'SELECT id, roles FROM users WHERE $1 = ANY(roles)',
//         [roleName]
//       );
      
//       // Update each user to remove the role
//       for (const user of usersWithRole.rows) {
//         const newRoles = user.roles.filter(role => role !== roleName);
        
//         // Ensure users still have at least the 'user' role
//         if (newRoles.length === 0) {
//           newRoles.push('user');
//         }
        
//         await client.query(
//           'UPDATE users SET roles = $1, updated_at = NOW() WHERE id = $2',
//           [newRoles, user.id]
//         );
//       }
      
//       // Delete role
//       await client.query(
//         'DELETE FROM roles WHERE name = $1',
//         [roleName]
//       );
      
//       // Record audit log if info provided
//       if (auditInfo) {
//         await auditHelper.logRoleAction(
//           client,
//           'delete_role',
//           auditInfo.userId,
//           null,
//           roleName,
//           null,
//           {
//             affectedUsers: usersWithRole.rows.length,
//             ...auditInfo.details || {}
//           }
//         );
//       }
      
//       return true;
//     });
//   } catch (error) {
//     console.error('Error deleting role:', error);
//     if (error instanceof ApiError) {
//       throw error;
//     }
//     throw new ApiError(500, 'Error deleting role');
//   }
// }

// /**
//  * Update role description
//  * @param {string} roleName - Role name
//  * @param {string} description - New description
//  * @param {Object} auditInfo - Audit information
//  * @returns {Promise<Object>} Updated role
//  */
// async function updateRoleDescription(roleName, description, auditInfo = null) {
//   try {
//     // Check if role exists
//     const exists = await checkRoleExists(roleName);
//     if (!exists) {
//       throw new ApiError(404, `Role '${roleName}' not found`);
//     }
    
//     return await db.transaction(async (client) => {
//       // Update description
//       await client.query(
//         'UPDATE roles SET description = $1, updated_at = NOW() WHERE name = $2',
//         [description, roleName]
//       );
      
//       // Record audit log if info provided
//       if (auditInfo) {
//         await auditHelper.logRoleAction(
//           client,
//           'update_role_description',
//           auditInfo.userId,
//           null,
//           roleName,
//           null,
//           {
//             description,
//             ...auditInfo.details || {}
//           }
//         );
//       }
      
//       // Get updated role
//       const result = await client.query(
//         'SELECT * FROM roles WHERE name = $1',
//         [roleName]
//       );
      
//       return result.rows[0];
//     });
//   } catch (error) {
//     console.error('Error updating role description:', error);
//     if (error instanceof ApiError) {
//       throw error;
//     }
//     throw new ApiError(500, 'Error updating role description');
//   }
// }

// /**
//  * Check if a role exists (internal function)
//  * @param {string} roleName - Role name
//  * @returns {Promise<boolean>} True if exists
//  * @private
//  */
// async function checkRoleExists(roleName) {
//   const result = await db.query(
//     'SELECT 1 FROM roles WHERE name = $1',
//     [roleName]
//   );
//   return result.rows.length > 0;
// }

// module.exports = {
//   initialize,
//   getAllRoles,
//   roleExists,
//   createRole,
//   deleteRole,
//   updateRoleDescription
// };
// src/services/role/index.js
const db = require('../../db/postgres');
const redisClient = require('../../db/redis');
const roleHelper = require('./roleHelper');
const permissionHelper = require('./permissionHelper');
const userRoleHelper = require('./userRoleHelper');
const auditHelper = require('./auditHelper');
const { ApiError } = require('../../utils/apiError');
const config = require('../../config');

// Cache keys
const ROLE_CACHE_PREFIX = 'role:';
const PERMISSION_CACHE_PREFIX = 'perm:';
const USER_ROLES_CACHE_PREFIX = 'user:roles:';
const ROLE_PERMISSIONS_CACHE_PREFIX = 'role:perms:';

/**
 * Role Management Service
 * Main service for handling role-related operations
 * Delegates to specialized helper modules for better organization
 */
class RoleService {
  constructor() {
    this.cacheEnabled = config.REDIS_ENABLED;
    this.cacheTTL = 3600; // Default cache TTL: 1 hour
  }
  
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
   * Clear role-related caches when roles or permissions change
   * @param {string|number} userId - Optional user ID to clear specific user caches
   * @returns {Promise<void>}
   */
  async clearRoleCache(userId = null) {
    if (!this.cacheEnabled || !redisClient.isReady) {
      return;
    }
    
    try {
      if (userId) {
        // Clear specific user's role cache
        await redisClient.del(`${USER_ROLES_CACHE_PREFIX}${userId}`);
      } else {
        // Get all cache keys related to roles and permissions
        // Note: In a production environment, you might want to use a more sophisticated
        // approach for cache invalidation to avoid scanning all keys
        const roleKeys = await this._getCacheKeysByPattern(`${ROLE_CACHE_PREFIX}*`);
        const permKeys = await this._getCacheKeysByPattern(`${PERMISSION_CACHE_PREFIX}*`);
        const userRoleKeys = await this._getCacheKeysByPattern(`${USER_ROLES_CACHE_PREFIX}*`);
        const rolePermKeys = await this._getCacheKeysByPattern(`${ROLE_PERMISSIONS_CACHE_PREFIX}*`);
        
        // Delete all related keys
        const allKeys = [...roleKeys, ...permKeys, ...userRoleKeys, ...rolePermKeys];
        if (allKeys.length > 0) {
          await redisClient.del(allKeys);
          console.log(`Cleared ${allKeys.length} role-related cache entries`);
        }
      }
    } catch (error) {
      console.error('Error clearing role cache:', error);
      // Continue execution even if cache clearing fails
    }
  }
  
  /**
   * Helper method to get cache keys by pattern
   * @param {string} pattern - Key pattern to match
   * @returns {Promise<string[]>} Matching keys
   */
  async _getCacheKeysByPattern(pattern) {
    // Note: For simplicity, this is a placeholder. In a real Redis implementation,
    // you would use SCAN command or a similar approach to get keys by pattern.
    // This is a simplified implementation.
    return [];
  }
  
  /**
   * Initialize roles and permissions in the database with retry logic
   * @returns {Promise<void>}
   */
  async initializeRoles() {
    const maxRetries = 5;
    let attempts = 0;
    let lastError = null;
    
    while (attempts < maxRetries) {
      try {
        await db.transaction(async (client) => {
          await roleHelper.initialize(
            client,
            RoleService.ROLE_HIERARCHY,
            RoleService.PERMISSIONS
          );
        });
        
        console.log('Roles and permissions initialized successfully');
        
        // Clear any existing role caches
        await this.clearRoleCache();
        return;
      } catch (error) {
        attempts++;
        lastError = error;
        console.error(`Role initialization attempt ${attempts} failed:`, error.message);
        
        if (attempts >= maxRetries) {
          console.error(`Failed to initialize roles after ${maxRetries} attempts`);
          throw new Error(`Role initialization failed: ${error.message}`);
        }
        
        // Wait before retrying
        const delay = Math.min(1000 * Math.pow(2, attempts - 1), 10000);
        console.log(`Retrying role initialization in ${delay}ms...`);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }
  
  /**
   * Get all roles with optional caching
   * @returns {Promise<Array>} List of roles
   */
  async getAllRoles() {
    const cacheKey = `${ROLE_CACHE_PREFIX}all`;
    
    // Try to get from cache first
    if (this.cacheEnabled && redisClient.isReady) {
      const cachedRoles = await redisClient.getAndParse(cacheKey);
      if (cachedRoles) {
        return cachedRoles;
      }
    }
    
    // Get from database
    const roles = await roleHelper.getAllRoles();
    
    // Cache the result
    if (this.cacheEnabled && redisClient.isReady) {
      await redisClient.setWithExpiry(cacheKey, roles, this.cacheTTL);
    }
    
    return roles;
  }
  
  /**
   * Get permissions for a role including inherited permissions with caching
   * @param {string} roleName - Role name
   * @returns {Promise<Array>} List of permissions
   */
  async getRolePermissions(roleName) {
    const cacheKey = `${ROLE_PERMISSIONS_CACHE_PREFIX}${roleName}`;
    
    // Try to get from cache first
    if (this.cacheEnabled && redisClient.isReady) {
      const cachedPermissions = await redisClient.getAndParse(cacheKey);
      if (cachedPermissions) {
        return cachedPermissions;
      }
    }
    
    // Get from database
    const permissions = await permissionHelper.getRolePermissions(
      roleName, 
      RoleService.ROLE_HIERARCHY
    );
    
    // Cache the result
    if (this.cacheEnabled && redisClient.isReady) {
      await redisClient.setWithExpiry(cacheKey, permissions, this.cacheTTL);
    }
    
    return permissions;
  }
  
  /**
   * Check if a role exists with caching
   * @param {string} roleName - Role name
   * @returns {Promise<boolean>} True if role exists
   */
  async roleExists(roleName) {
    const cacheKey = `${ROLE_CACHE_PREFIX}exists:${roleName}`;
    
    // Try to get from cache first
    if (this.cacheEnabled && redisClient.isReady) {
      const cachedExists = await redisClient.get(cacheKey);
      if (cachedExists !== null) {
        return cachedExists === '1';
      }
    }
    
    // Check in database
    const exists = await roleHelper.roleExists(roleName);
    
    // Cache the result
    if (this.cacheEnabled && redisClient.isReady) {
      await redisClient.setWithExpiry(cacheKey, exists ? '1' : '0', this.cacheTTL);
    }
    
    return exists;
  }
  
  /**
   * Check if a user can assign/revoke a specific role
   * @param {string|number} userId - User ID
   * @param {string} roleName - Role to assign/revoke
   * @returns {Promise<boolean>} True if user can assign the role
   */
  async canAssignRole(userId, roleName) {
    // This is a security-critical method, so we don't cache its results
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
    try {
      const result = await db.transaction(async (client) => {
        return await userRoleHelper.assignRoleToUser(
          client, userId, roleName, auditInfo
        );
      });
      
      // Clear user's role cache
      await this.clearRoleCache(userId);
      
      return result;
    } catch (error) {
      console.error(`Error assigning role ${roleName} to user ${userId}:`, error);
      throw new ApiError(500, `Failed to assign role: ${error.message}`);
    }
  }
  
  /**
   * Remove a role from a user
   * @param {string|number} userId - User ID
   * @param {string} roleName - Role name
   * @param {Object} auditInfo - Audit information
   * @returns {Promise<boolean>} Success indicator
   */
  async removeRoleFromUser(userId, roleName, auditInfo = null) {
    try {
      const result = await db.transaction(async (client) => {
        return await userRoleHelper.removeRoleFromUser(
          client, userId, roleName, auditInfo
        );
      });
      
      // Clear user's role cache
      await this.clearRoleCache(userId);
      
      return result;
    } catch (error) {
      console.error(`Error removing role ${roleName} from user ${userId}:`, error);
      throw new ApiError(500, `Failed to remove role: ${error.message}`);
    }
  }
  
  /**
   * Get user's roles with caching
   * @param {string|number} userId - User ID
   * @returns {Promise<Array>} User's roles
   */
  async getUserRoles(userId) {
    const cacheKey = `${USER_ROLES_CACHE_PREFIX}${userId}`;
    
    // Try to get from cache first
    if (this.cacheEnabled && redisClient.isReady) {
      const cachedRoles = await redisClient.getAndParse(cacheKey);
      if (cachedRoles) {
        return cachedRoles;
      }
    }
    
    // Get from database
    const roles = await userRoleHelper.getUserRoles(userId);
    
    // Cache the result
    if (this.cacheEnabled && redisClient.isReady) {
      await redisClient.setWithExpiry(cacheKey, roles, this.cacheTTL);
    }
    
    return roles;
  }
  
  /**
   * Check if a user has a specific permission
   * @param {string|number} userId - User ID
   * @param {string} permission - Permission name
   * @returns {Promise<boolean>} True if user has permission
   */
  async userHasPermission(userId, permission) {
    // Get user roles (cached)
    const userRoles = await this.getUserRoles(userId);
    
    // For each role, check permissions
    for (const role of userRoles) {
      // Get role permissions (cached)
      const permissions = await this.getRolePermissions(role);
      
      if (permissions.includes(permission)) {
        return true;
      }
    }
    
    return false;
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
    try {
      const result = await db.transaction(async (client) => {
        return await roleHelper.createRole(
          client, roleName, description, permissions, auditInfo
        );
      });
      
      // Clear role cache
      await this.clearRoleCache();
      
      return result;
    } catch (error) {
      console.error(`Error creating role ${roleName}:`, error);
      throw new ApiError(500, `Failed to create role: ${error.message}`);
    }
  }
  
  /**
   * Assign permission to a role
   * @param {string} roleName - Role name
   * @param {string} permission - Permission name
   * @param {Object} auditInfo - Audit information
   * @returns {Promise<boolean>} Success indicator
   */
  async assignPermissionToRole(roleName, permission, auditInfo = null) {
    try {
      const result = await db.transaction(async (client) => {
        return await permissionHelper.assignPermissionToRole(
          client, roleName, permission, auditInfo
        );
      });
      
      // Clear role cache
      await this.clearRoleCache();
      
      return result;
    } catch (error) {
      console.error(`Error assigning permission ${permission} to role ${roleName}:`, error);
      throw new ApiError(500, `Failed to assign permission: ${error.message}`);
    }
  }
  
  /**
   * Remove permission from a role
   * @param {string} roleName - Role name
   * @param {string} permission - Permission name
   * @param {Object} auditInfo - Audit information
   * @returns {Promise<boolean>} Success indicator
   */
  async removePermissionFromRole(roleName, permission, auditInfo = null) {
    try {
      const result = await db.transaction(async (client) => {
        return await permissionHelper.removePermissionFromRole(
          client, roleName, permission, auditInfo
        );
      });
      
      // Clear role cache
      await this.clearRoleCache();
      
      return result;
    } catch (error) {
      console.error(`Error removing permission ${permission} from role ${roleName}:`, error);
      throw new ApiError(500, `Failed to remove permission: ${error.message}`);
    }
  }
  
  /**
   * Get role audit log with filtering options
   * @param {number} page - Page number
   * @param {number} limit - Items per page
   * @param {Object} filters - Filtering options
   * @returns {Promise<Object>} Audit logs with pagination
   */
  async getRoleAuditLog(page = 1, limit = 20, filters = {}) {
    // Audit logs are never cached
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
    // We don't cache this method as it's likely to change frequently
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
    try {
      const result = await db.transaction(async (client) => {
        return await permissionHelper.createPermission(
          client, name, description, auditInfo
        );
      });
      
      // Clear permission cache
      await this.clearRoleCache();
      
      return result;
    } catch (error) {
      console.error(`Error creating permission ${name}:`, error);
      throw new ApiError(500, `Failed to create permission: ${error.message}`);
    }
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
    
    try {
      const result = await db.transaction(async (client) => {
        return await roleHelper.deleteRole(client, roleName, auditInfo);
      });
      
      // Clear role cache
      await this.clearRoleCache();
      
      return result;
    } catch (error) {
      console.error(`Error deleting role ${roleName}:`, error);
      throw new ApiError(500, `Failed to delete role: ${error.message}`);
    }
  }
  
  /**
   * Update role description
   * @param {string} roleName - Role name
   * @param {string} description - New description
   * @param {Object} auditInfo - Audit information
   * @returns {Promise<Object>} Updated role
   */
  async updateRoleDescription(roleName, description, auditInfo = null) {
    try {
      const result = await db.transaction(async (client) => {
        return await roleHelper.updateRoleDescription(
          client, roleName, description, auditInfo
        );
      });
      
      // Clear role cache
      await this.clearRoleCache();
      
      return result;
    } catch (error) {
      console.error(`Error updating role description for ${roleName}:`, error);
      throw new ApiError(500, `Failed to update role description: ${error.message}`);
    }
  }
  
  /**
   * Get health status of role service
   * @returns {Object} Health status
   */
  getStatus() {
    return {
      service: 'role-service',
      status: 'UP',
      cacheEnabled: this.cacheEnabled,
      systemRoles: Object.values(RoleService.ROLES).length
    };
  }
}

// Export singleton instance
module.exports = new RoleService();