// src/services/role/userRoleHelper.js
const db = require('../../db/postgres');
const { ApiError } = require('../../utils/apiError');
const auditHelper = require('./auditHelper');

/**
 * Check if a user can assign/revoke a specific role
 * @param {string|number} userId - User ID
 * @param {string} roleName - Role to assign/revoke
 * @returns {Promise<boolean>} True if user can assign the role
 */
async function canAssignRole(userId, roleName) {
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
    
    // Define role weights for hierarchy comparison
    const roleWeights = {
      'user': 1,
      'moderator': 2,
      'admin': 3,
      'super_admin': 4
    };
    
    // Get target role weight
    const targetRoleWeight = roleWeights[roleName] || 0;
    
    // Check if user has a role of higher or equal weight
    const hasHigherRole = userRoles.some(role => {
      const userRoleWeight = roleWeights[role] || 0;
      return userRoleWeight > targetRoleWeight;
    });
    
    return hasHigherRole;
  } catch (error) {
    console.error('Error checking role assignment permission:', error);
    return false;
  }
}

/**
 * Assign a role to a user
 * @param {string|number} userId - User ID
 * @param {string} roleName - Role name
 * @param {Object} auditInfo - Audit information
 * @returns {Promise<boolean>} Success indicator
 */
async function assignRoleToUser(userId, roleName, auditInfo = null) {
  try {
    // Validate role exists
    const roleExists = await checkRoleExists(roleName);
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
    
    return await db.transaction(async (client) => {
      // Add the role
      const newRoles = [...currentRoles, roleName];
      
      // Update user roles
      await client.query(
        'UPDATE users SET roles = $1, updated_at = NOW() WHERE id = $2',
        [newRoles, userId]
      );
      
      // Record audit log if info provided
      if (auditInfo) {
        await auditHelper.logRoleAction(
          client,
          'assign_role',
          auditInfo.userId,
          userId,
          roleName,
          null,
          auditInfo.details || {}
        );
      }
      
      return true;
    });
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
 * @param {Object} auditInfo - Audit information
 * @returns {Promise<boolean>} Success indicator
 */
async function removeRoleFromUser(userId, roleName, auditInfo = null) {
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
    
    return await db.transaction(async (client) => {
      // Remove the role
      const newRoles = currentRoles.filter(role => role !== roleName);
      
      // Ensure users still have at least the 'user' role
      if (newRoles.length === 0) {
        newRoles.push('user');
      }
      
      // Update user roles
      await client.query(
        'UPDATE users SET roles = $1, updated_at = NOW() WHERE id = $2',
        [newRoles, userId]
      );
      
      // Record audit log if info provided
      if (auditInfo) {
        await auditHelper.logRoleAction(
          client,
          'revoke_role',
          auditInfo.userId,
          userId,
          roleName,
          null,
          auditInfo.details || {}
        );
      }
      
      return true;
    });
  } catch (error) {
    console.error('Error removing role:', error);
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(500, 'Error removing role');
  }
}

/**
 * Get user's roles
 * @param {string|number} userId - User ID
 * @returns {Promise<Array>} User's roles
 */
async function getUserRoles(userId) {
  try {
    const result = await db.query(
      'SELECT roles FROM users WHERE id = $1',
      [userId]
    );
    
    if (result.rows.length === 0) {
      throw new ApiError(404, 'User not found');
    }
    
    return result.rows[0].roles || [];
  } catch (error) {
    console.error('Error getting user roles:', error);
    throw error;
  }
}

/**
 * Get users with a specific role
 * @param {string} roleName - Role name
 * @param {number} page - Page number
 * @param {number} limit - Items per page
 * @returns {Promise<Object>} Users with pagination
 */
async function getUsersByRole(roleName, page = 1, limit = 20) {
  try {
    // Check if role exists
    const roleExists = await checkRoleExists(roleName);
    if (!roleExists) {
      throw new ApiError(404, `Role '${roleName}' not found`);
    }
    
    // Count total users with this role
    const countQuery = `
      SELECT COUNT(*) FROM users 
      WHERE $1 = ANY(roles)
    `;
    const countResult = await db.query(countQuery, [roleName]);
    const total = parseInt(countResult.rows[0].count);
    
    // Get users with pagination
    const query = `
      SELECT id, username, email, first_name, last_name, roles, created_at, updated_at
      FROM users 
      WHERE $1 = ANY(roles)
      ORDER BY id
      LIMIT $2 OFFSET $3
    `;
    
    const result = await db.query(query, [roleName, limit, (page - 1) * limit]);
    
    // Sanitize user data
    const users = result.rows.map(user => ({
      id: user.id,
      username: user.username,
      email: user.email,
      firstName: user.first_name,
      lastName: user.last_name,
      roles: user.roles,
      createdAt: user.created_at,
      updatedAt: user.updated_at
    }));
    
    return {
      total,
      users,
      page,
      totalPages: Math.ceil(total / limit),
      limit
    };
  } catch (error) {
    console.error('Error getting users by role:', error);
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

module.exports = {
  canAssignRole,
  assignRoleToUser,
  removeRoleFromUser,
  getUserRoles,
  getUsersByRole
};