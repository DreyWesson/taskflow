// src/services/role/permissionHelper.js
const db = require('../../db/postgres');
const { ApiError } = require('../../utils/apiError');
const auditHelper = require('./auditHelper');

/**
 * Get direct permissions for a role (not including inherited)
 * @param {string} roleName - Role name
 * @returns {Promise<Array>} List of permissions
 */
async function getDirectRolePermissions(roleName) {
  try {
    const result = await db.query(
      `SELECT p.name FROM permissions p
       JOIN role_permissions rp ON p.name = rp.permission_name
       WHERE rp.role_name = $1`,
      [roleName]
    );
    
    return result.rows.map(row => row.name);
  } catch (error) {
    console.error('Error creating permission:', error);
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(500, 'Error creating permission');
  }
}

/**
 * Get all permissions
 * @returns {Promise<Array>} List of permissions
 */
async function getAllPermissions() {
  try {
    const result = await db.query('SELECT * FROM permissions ORDER BY name');
    return result.rows;
  } catch (error) {
    console.error('Error getting permissions:', error);
    throw error;
  }
}

/**
 * Check if a role exists (internal function)
 * @param {string} roleName - Role name
 * @returns {Promise<boolean>} True if exists
 * @private
 */
async function checkRoleExists(roleName) {
  const result = await db.query(
    'SELECT 1 FROM roles WHERE name = $1',
    [roleName]
  );
  return result.rows.length > 0;
}

/**
 * Check if a permission exists (internal function)
 * @param {string} permission - Permission name
 * @returns {Promise<boolean>} True if exists
 * @private
 */
async function checkPermissionExists(permission) {
  const result = await db.query(
    'SELECT 1 FROM permissions WHERE name = $1',
    [permission]
  );
  return result.rows.length > 0;
}

module.exports = {
  getDirectRolePermissions,
  getRolePermissions,
  userHasPermission,
  assignPermissionToRole,
  removePermissionFromRole,
  createPermission,
  getAllPermissions
};
    console.error('Error getting direct role permissions:', error);
    throw error;
  }
}

/**
 * Get permissions for a role including inherited permissions
 * @param {string} roleName - Role name
 * @param {Object} roleHierarchy - Role hierarchy definition
 * @returns {Promise<Array>} List of permissions
 */
async function getRolePermissions(roleName, roleHierarchy) {
  try {
    // Check if role exists
    const roleExists = await checkRoleExists(roleName);
    if (!roleExists) {
      throw new ApiError(404, `Role '${roleName}' not found`);
    }
    
    // Get direct role permissions
    const directPermissions = await getDirectRolePermissions(roleName);
    
    // Get inherited role permissions
    const inheritedRoles = roleHierarchy[roleName] || [];
    let allPermissions = [...directPermissions];
    
    // Add permissions from inherited roles
    for (const inheritedRole of inheritedRoles) {
      const inheritedPermissions = await getDirectRolePermissions(inheritedRole);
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
 * Check if a user has a specific permission
 * @param {string|number} userId - User ID
 * @param {string} permission - Permission name
 * @param {Object} roleHierarchy - Role hierarchy definition
 * @returns {Promise<boolean>} True if user has permission
 */
async function userHasPermission(userId, permission, roleHierarchy) {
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
      const permissions = await getRolePermissions(roleName, roleHierarchy);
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
 * Assign permission to a role
 * @param {string} roleName - Role name
 * @param {string} permission - Permission name
 * @param {Object} auditInfo - Audit information
 * @returns {Promise<boolean>} Success indicator
 */
async function assignPermissionToRole(roleName, permission, auditInfo = null) {
  try {
    // Check if role exists
    const roleExists = await checkRoleExists(roleName);
    if (!roleExists) {
      throw new ApiError(404, `Role '${roleName}' not found`);
    }
    
    // Check if permission exists
    const permissionExists = await checkPermissionExists(permission);
    if (!permissionExists) {
      throw new ApiError(404, `Permission '${permission}' not found`);
    }
    
    return await db.transaction(async (client) => {
      // Check if permission is already assigned
      const permissionAssigned = await client.query(
        'SELECT 1 FROM role_permissions WHERE role_name = $1 AND permission_name = $2',
        [roleName, permission]
      );
      
      if (permissionAssigned.rows.length > 0) {
        return true; // Already assigned
      }
      
      // Assign permission
      await client.query(
        'INSERT INTO role_permissions (role_name, permission_name) VALUES ($1, $2)',
        [roleName, permission]
      );
      
      // Record audit log if info provided
      if (auditInfo) {
        await auditHelper.logRoleAction(
          client,
          'assign_permission',
          auditInfo.userId,
          null,
          roleName,
          permission,
          auditInfo.details || {}
        );
      }
      
      return true;
    });
  } catch (error) {
    console.error('Error assigning permission:', error);
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(500, 'Error assigning permission');
  }
}

/**
 * Remove permission from a role
 * @param {string} roleName - Role name
 * @param {string} permission - Permission name
 * @param {Object} auditInfo - Audit information
 * @returns {Promise<boolean>} Success indicator
 */
async function removePermissionFromRole(roleName, permission, auditInfo = null) {
  try {
    // Check if role exists
    const roleExists = await checkRoleExists(roleName);
    if (!roleExists) {
      throw new ApiError(404, `Role '${roleName}' not found`);
    }
    
    return await db.transaction(async (client) => {
      // Remove permission
      const result = await client.query(
        'DELETE FROM role_permissions WHERE role_name = $1 AND permission_name = $2 RETURNING id',
        [roleName, permission]
      );
      
      // Record audit log if info provided and permission was removed
      if (auditInfo && result.rows.length > 0) {
        await auditHelper.logRoleAction(
          client,
          'remove_permission',
          auditInfo.userId,
          null,
          roleName,
          permission,
          auditInfo.details || {}
        );
      }
      
      return result.rows.length > 0;
    });
  } catch (error) {
    console.error('Error removing permission:', error);
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(500, 'Error removing permission');
  }
}

/**
 * Create a new permission
 * @param {string} name - Permission name (format: resource:action)
 * @param {string} description - Permission description
 * @param {Object} auditInfo - Audit information
 * @returns {Promise<Object>} Created permission
 */
async function createPermission(name, description, auditInfo = null) {
  try {
    // Validate permission name format
    if (!/^[a-z_]+:[a-z_]+$/.test(name)) {
      throw new ApiError(400, 'Permission name must be in format resource:action');
    }
    
    // Check if permission already exists
    const permissionExists = await checkPermissionExists(name);
    if (permissionExists) {
      throw new ApiError(409, `Permission '${name}' already exists`);
    }
    
    return await db.transaction(async (client) => {
      // Create permission
      await client.query(
        'INSERT INTO permissions (name, description) VALUES ($1, $2)',
        [name, description || `Permission for ${name}`]
      );
      
      // Record audit log if info provided
      if (auditInfo) {
        await auditHelper.logRoleAction(
          client,
          'create_permission',
          auditInfo.userId,
          null,
          null,
          name,
          {
            description,
            ...auditInfo.details || {}
          }
        );
      }
      
      // Get created permission
      const result = await client.query(
        'SELECT * FROM permissions WHERE name = $1',
        [name]
      );
      
      return result.rows[0];
    });
  } catch (error) {