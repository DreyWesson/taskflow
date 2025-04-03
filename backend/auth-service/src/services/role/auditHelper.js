// src/services/role/auditHelper.js
const db = require('../../db/postgres');
const { ApiError } = require('../../utils/apiError');

/**
 * Log a role-related action to the audit trail
 * @param {Object} client - Database client (for transactions)
 * @param {string} action - Action name
 * @param {number} actorId - User ID of the actor
 * @param {number} targetId - User ID of the target (if applicable)
 * @param {string} roleName - Role name (if applicable)
 * @param {string} permissionName - Permission name (if applicable)
 * @param {Object} details - Additional details
 * @returns {Promise<void>}
 */
async function logRoleAction(
  client, action, actorId, targetId, roleName, permissionName, details = {}
) {
  try {
    // Use provided client for transaction support
    await client.query(
      `INSERT INTO role_audit (
        action, actor_id, target_id, role_name, permission_name, details
      ) VALUES ($1, $2, $3, $4, $5, $6)`,
      [
        action,
        actorId,
        targetId,
        roleName,
        permissionName,
        JSON.stringify(details)
      ]
    );
  } catch (error) {
    console.error('Error logging role action:', error);
    // Don't throw here - this is an auxiliary function
  }
}

/**
 * Get role audit log with filtering options
 * @param {number} page - Page number
 * @param {number} limit - Items per page
 * @param {Object} filters - Filtering options
 * @returns {Promise<Object>} Audit logs with pagination
 */
async function getRoleAuditLog(page = 1, limit = 20, filters = {}) {
  try {
    // Build query with filters
    let query = `
      SELECT a.*, 
             u.username as actor_username,
             t.username as target_username
      FROM role_audit a
      LEFT JOIN users u ON a.actor_id = u.id
      LEFT JOIN users t ON a.target_id = t.id
      WHERE 1=1
    `;
    
    const params = [];
    let paramIndex = 1;
    
    // Add filters
    if (filters.userId) {
      query += ` AND (a.actor_id = $${paramIndex} OR a.target_id = $${paramIndex})`;
      params.push(filters.userId);
      paramIndex++;
    }
    
    if (filters.action) {
      query += ` AND a.action = $${paramIndex}`;
      params.push(filters.action);
      paramIndex++;
    }
    
    if (filters.roleName) {
      query += ` AND a.role_name = $${paramIndex}`;
      params.push(filters.roleName);
      paramIndex++;
    }
    
    if (filters.startDate) {
      query += ` AND a.created_at >= $${paramIndex}`;
      params.push(filters.startDate);
      paramIndex++;
    }
    
    if (filters.endDate) {
      query += ` AND a.created_at <= $${paramIndex}`;
      params.push(filters.endDate);
      paramIndex++;
    }
    
    // Count total results
    const countQuery = `SELECT COUNT(*) FROM (${query}) as filtered_results`;
    const countResult = await db.query(countQuery, params);
    const total = parseInt(countResult.rows[0].count);
    
    // Add pagination
    query += ` ORDER BY a.created_at DESC LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    params.push(limit, (page - 1) * limit);
    
    // Execute query
    const result = await db.query(query, params);
    
    // Format logs
    const logs = result.rows.map(row => ({
      id: row.id,
      action: row.action,
      actorId: row.actor_id,
      actorUsername: row.actor_username,
      targetId: row.target_id,
      targetUsername: row.target_username,
      roleName: row.role_name,
      permissionName: row.permission_name,
      details: row.details,
      createdAt: row.created_at
    }));
    
    return {
      total,
      logs,
      page,
      totalPages: Math.ceil(total / limit),
      limit
    };
  } catch (error) {
    console.error('Error getting role audit log:', error);
    throw error;
  }
}

/**
 * Get audit history for a specific user
 * @param {number} userId - User ID
 * @param {number} page - Page number
 * @param {number} limit - Items per page
 * @returns {Promise<Object>} Audit logs for the user
 */
async function getUserRoleHistory(userId, page = 1, limit = 20) {
  try {
    // Count total entries
    const countQuery = `
      SELECT COUNT(*) FROM role_audit
      WHERE target_id = $1
    `;
    const countResult = await db.query(countQuery, [userId]);
    const total = parseInt(countResult.rows[0].count);
    
    // Get history with pagination
    const query = `
      SELECT a.*, u.username as actor_username
      FROM role_audit a
      LEFT JOIN users u ON a.actor_id = u.id
      WHERE a.target_id = $1
      ORDER BY a.created_at DESC
      LIMIT $2 OFFSET $3
    `;
    
    const result = await db.query(query, [userId, limit, (page - 1) * limit]);
    
    // Format logs
    const logs = result.rows.map(row => ({
      id: row.id,
      action: row.action,
      actorId: row.actor_id,
      actorUsername: row.actor_username,
      roleName: row.role_name,
      permissionName: row.permission_name,
      details: row.details,
      createdAt: row.created_at
    }));
    
    return {
      total,
      logs,
      page,
      totalPages: Math.ceil(total / limit),
      limit
    };
  } catch (error) {
    console.error('Error getting user role history:', error);
    throw error;
  }
}

/**
 * Get audit history for a specific role
 * @param {string} roleName - Role name
 * @param {number} page - Page number
 * @param {number} limit - Items per page 
 * @returns {Promise<Object>} Audit logs for the role
 */
async function getRoleHistory(roleName, page = 1, limit = 20) {
  try {
    // Count total entries
    const countQuery = `
      SELECT COUNT(*) FROM role_audit
      WHERE role_name = $1
    `;
    const countResult = await db.query(countQuery, [roleName]);
    const total = parseInt(countResult.rows[0].count);
    
    // Get history with pagination
    const query = `
      SELECT a.*, 
             u.username as actor_username,
             t.username as target_username
      FROM role_audit a
      LEFT JOIN users u ON a.actor_id = u.id
      LEFT JOIN users t ON a.target_id = t.id
      WHERE a.role_name = $1
      ORDER BY a.created_at DESC
      LIMIT $2 OFFSET $3
    `;
    
    const result = await db.query(query, [roleName, limit, (page - 1) * limit]);
    
    // Format logs
    const logs = result.rows.map(row => ({
      id: row.id,
      action: row.action,
      actorId: row.actor_id,
      actorUsername: row.actor_username,
      targetId: row.target_id,
      targetUsername: row.target_username,
      permissionName: row.permission_name,
      details: row.details,
      createdAt: row.created_at
    }));
    
    return {
      total,
      logs,
      page,
      totalPages: Math.ceil(total / limit),
      limit
    };
  } catch (error) {
    console.error('Error getting role history:', error);
    throw error;
  }
}

/**
 * Get recent role activity
 * @param {number} limit - Number of entries to retrieve
 * @returns {Promise<Array>} Recent role activity
 */
async function getRecentRoleActivity(limit = 10) {
  try {
    const query = `
      SELECT a.*, 
             u.username as actor_username,
             t.username as target_username
      FROM role_audit a
      LEFT JOIN users u ON a.actor_id = u.id
      LEFT JOIN users t ON a.target_id = t.id
      ORDER BY a.created_at DESC
      LIMIT $1
    `;
    
    const result = await db.query(query, [limit]);
    
    // Format activity
    return result.rows.map(row => ({
      id: row.id,
      action: row.action,
      actorId: row.actor_id,
      actorUsername: row.actor_username,
      targetId: row.target_id,
      targetUsername: row.target_username,
      roleName: row.role_name,
      permissionName: row.permission_name,
      details: row.details,
      createdAt: row.created_at
    }));
  } catch (error) {
    console.error('Error getting recent role activity:', error);
    throw error;
  }
}

module.exports = {
  logRoleAction,
  getRoleAuditLog,
  getUserRoleHistory,
  getRoleHistory,
  getRecentRoleActivity
};