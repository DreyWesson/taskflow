/**
 * Audit Helper Service
 * Provides logging for role management operations
 */

const postgres = require('../../db/postgres');
const { v4: uuidv4 } = require('uuid');
const { ApiError } = require('../../utils/apiError');

// Logger (replace with actual logger when implemented)
const logger = console;

// Audit action types
const AUDIT_ACTIONS = {
  ROLE_CREATE: 'role_create',
  ROLE_UPDATE: 'role_update',
  ROLE_DELETE: 'role_delete',
  PERMISSION_ADD: 'permission_add',
  PERMISSION_REMOVE: 'permission_remove',
  ROLE_ASSIGN: 'role_assign',
  ROLE_REVOKE: 'role_revoke'
};

/**
 * Log a role management action
 * @param {string} action - Action type
 * @param {string} actorId - ID of user performing the action
 * @param {Object} details - Action details
 * @returns {Promise<boolean>} Success status
 */
const logRoleAction = async (action, actorId, details) => {
  try {
    // Validate action type
    if (!Object.values(AUDIT_ACTIONS).includes(action)) {
      logger.warn(`Invalid audit action type: ${action}`);
      return false;
    }
    
    // Insert audit log
    await postgres.query(
      `INSERT INTO audit_logs (
        id, action, actor_id, details, ip_address, user_agent, created_at
      ) VALUES ($1, $2, $3, $4, $5, $6, NOW())`,
      [
        uuidv4(),
        action,
        actorId,
        JSON.stringify(details || {}),
        details?.ipAddress || null,
        details?.userAgent || null
      ]
    );
    
    return true;
  } catch (error) {
    logger.error('Error logging role action:', error);
    // Don't throw error to prevent disrupting main operation
    return false;
  }
};

/**
 * Log role creation
 * @param {string} actorId - User ID creating the role
 * @param {Object} role - Created role
 * @param {Object} requestData - Additional request data
 * @returns {Promise<boolean>} Success status
 */
const logRoleCreation = async (actorId, role, requestData = {}) => {
  return await logRoleAction(AUDIT_ACTIONS.ROLE_CREATE, actorId, {
    roleId: role.id,
    roleName: role.name,
    permissions: role.permissions,
    ipAddress: requestData.ipAddress,
    userAgent: requestData.userAgent
  });
};

/**
 * Log role update
 * @param {string} actorId - User ID updating the role
 * @param {Object} role - Updated role
 * @param {Object} changes - Changes made to the role
 * @param {Object} requestData - Additional request data
 * @returns {Promise<boolean>} Success status
 */
const logRoleUpdate = async (actorId, role, changes, requestData = {}) => {
  return await logRoleAction(AUDIT_ACTIONS.ROLE_UPDATE, actorId, {
    roleId: role.id,
    roleName: role.name,
    changes,
    ipAddress: requestData.ipAddress,
    userAgent: requestData.userAgent
  });
};

/**
 * Log role deletion
 * @param {string} actorId - User ID deleting the role
 * @param {string} roleId - ID of deleted role
 * @param {string} roleName - Name of deleted role
 * @param {Object} requestData - Additional request data
 * @returns {Promise<boolean>} Success status
 */
const logRoleDeletion = async (actorId, roleId, roleName, requestData = {}) => {
  return await logRoleAction(AUDIT_ACTIONS.ROLE_DELETE, actorId, {
    roleId,
    roleName,
    ipAddress: requestData.ipAddress,
    userAgent: requestData.userAgent
  });
};

/**
 * Log permission addition
 * @param {string} actorId - User ID adding the permission
 * @param {string} roleId - Role ID
 * @param {string} roleName - Role name
 * @param {Array<string>} permissions - Added permissions
 * @param {Object} requestData - Additional request data
 * @returns {Promise<boolean>} Success status
 */
const logPermissionAddition = async (actorId, roleId, roleName, permissions, requestData = {}) => {
  return await logRoleAction(AUDIT_ACTIONS.PERMISSION_ADD, actorId, {
    roleId,
    roleName,
    permissions,
    ipAddress: requestData.ipAddress,
    userAgent: requestData.userAgent
  });
};

/**
 * Log permission removal
 * @param {string} actorId - User ID removing the permission
 * @param {string} roleId - Role ID
 * @param {string} roleName - Role name
 * @param {Array<string>} permissions - Removed permissions
 * @param {Object} requestData - Additional request data
 * @returns {Promise<boolean>} Success status
 */
const logPermissionRemoval = async (actorId, roleId, roleName, permissions, requestData = {}) => {
  return await logRoleAction(AUDIT_ACTIONS.PERMISSION_REMOVE, actorId, {
    roleId,
    roleName,
    permissions,
    ipAddress: requestData.ipAddress,
    userAgent: requestData.userAgent
  });
};

/**
 * Log role assignment to user
 * @param {string} actorId - User ID assigning the role
 * @param {string} userId - Target user ID
 * @param {string} roleId - Role ID
 * @param {string} roleName - Role name
 * @param {Object} requestData - Additional request data
 * @returns {Promise<boolean>} Success status
 */
const logRoleAssignment = async (actorId, userId, roleId, roleName, requestData = {}) => {
  return await logRoleAction(AUDIT_ACTIONS.ROLE_ASSIGN, actorId, {
    userId,
    roleId,
    roleName,
    ipAddress: requestData.ipAddress,
    userAgent: requestData.userAgent
  });
};

/**
 * Log role revocation from user
 * @param {string} actorId - User ID revoking the role
 * @param {string} userId - Target user ID
 * @param {string} roleId - Role ID
 * @param {string} roleName - Role name
 * @param {Object} requestData - Additional request data
 * @returns {Promise<boolean>} Success status
 */
const logRoleRevocation = async (actorId, userId, roleId, roleName, requestData = {}) => {
  return await logRoleAction(AUDIT_ACTIONS.ROLE_REVOKE, actorId, {
    userId,
    roleId,
    roleName,
    ipAddress: requestData.ipAddress,
    userAgent: requestData.userAgent
  });
};

/**
 * Get role action audit logs
 * @param {Object} filters - Filter options
 * @param {Object} pagination - Pagination options
 * @returns {Promise<Object>} Audit logs with pagination
 */
const getRoleAuditLogs = async (filters = {}, pagination = {}) => {
  try {
    // Default pagination
    const page = pagination.page || 1;
    const limit = Math.min(pagination.limit || 20, 100);
    const offset = (page - 1) * limit;
    
    // Build WHERE clause
    const where = ["action LIKE 'role%'"];
    const params = [];
    let paramIndex = 1;
    
    // Apply filters
    if (filters.actorId) {
      where.push(`actor_id = ${paramIndex}`);
      params.push(filters.actorId);
      paramIndex++;
    }
    
    if (filters.action) {
      where.push(`action = ${paramIndex}`);
      params.push(filters.action);
      paramIndex++;
    }
    
    if (filters.roleId) {
      where.push(`details->>'roleId' = ${paramIndex}`);
      params.push(filters.roleId);
      paramIndex++;
    }
    
    if (filters.userId) {
      where.push(`details->>'userId' = ${paramIndex}`);
      params.push(filters.userId);
      paramIndex++;
    }
    
    if (filters.startDate) {
      where.push(`created_at >= ${paramIndex}`);
      params.push(new Date(filters.startDate));
      paramIndex++;
    }
    
    if (filters.endDate) {
      where.push(`created_at <= ${paramIndex}`);
      params.push(new Date(filters.endDate));
      paramIndex++;
    }
    
    // Build WHERE clause string
    const whereClause = where.length > 0 ? `WHERE ${where.join(' AND ')}` : '';
    
    // Count total logs
    const countQuery = `
      SELECT COUNT(*) AS total
      FROM audit_logs
      ${whereClause}
    `;
    
    const countResult = await postgres.queryOne(countQuery, params);
    const total = parseInt(countResult.total);
    
    // Get logs
    const logsQuery = `
      SELECT id, action, actor_id, details, ip_address, user_agent, created_at
      FROM audit_logs
      ${whereClause}
      ORDER BY created_at DESC
      LIMIT ${paramIndex} OFFSET ${paramIndex + 1}
    `;
    
    const logs = await postgres.queryMany(logsQuery, [...params, limit, offset]);
    
    // Pagination info
    const totalPages = Math.ceil(total / limit);
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;
    
    return {
      logs,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNextPage,
        hasPrevPage
      }
    };
  } catch (error) {
    logger.error('Error getting role audit logs:', error);
    throw new ApiError('Failed to get audit logs', 500);
  }
};

module.exports = {
  AUDIT_ACTIONS,
  logRoleAction,
  logRoleCreation,
  logRoleUpdate,
  logRoleDeletion,
  logPermissionAddition,
  logPermissionRemoval,
  logRoleAssignment,
  logRoleRevocation,
  getRoleAuditLogs
};