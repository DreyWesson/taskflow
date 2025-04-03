// src/controllers/roleController.js
const roleService = require('../services/roleService');
const { ApiError } = require('../utils/apiError');
const validator = require('validator');

/**
 * Validate input
 * @param {string} input - String to validate
 * @param {string} type - Type of validation
 * @throws {ApiError} If validation fails
 */
const validateInput = (input, type) => {
  switch (type) {
    case 'roleName':
      if (!input || typeof input !== 'string' || !/^[a-z0-9_]{2,50}$/.test(input)) {
        throw new ApiError(400, 'Role name must contain only lowercase letters, numbers, and underscores (2-50 characters)');
      }
      break;
    case 'userId':
      if (!input || !validator.isInt(String(input))) {
        throw new ApiError(400, 'Valid user ID is required');
      }
      break;
    case 'permission':
      if (!input || typeof input !== 'string' || !/^[a-z_]+:[a-z_]+$/.test(input)) {
        throw new ApiError(400, 'Permission must be in format resource:action');
      }
      break;
  }
};

/**
 * Get all roles
 * @route GET /api/v1/roles
 */
const getAllRoles = async (req, res, next) => {
  try {
    const roles = await roleService.getAllRoles();
    
    res.status(200).json({
      success: true,
      count: roles.length,
      roles
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get permissions for a role
 * @route GET /api/v1/roles/:roleName/permissions
 */
const getRolePermissions = async (req, res, next) => {
  try {
    const { roleName } = req.params;
    
    // Validate input
    validateInput(roleName, 'roleName');
    
    // Check if role exists
    const roleExists = await roleService.roleExists(roleName);
    if (!roleExists) {
      throw new ApiError(404, `Role '${roleName}' not found`);
    }
    
    const permissions = await roleService.getRolePermissions(roleName);
    
    res.status(200).json({
      success: true,
      count: permissions.length,
      permissions
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create a new role
 * @route POST /api/v1/roles
 */
const createRole = async (req, res, next) => {
  try {
    const { name, description, permissions } = req.body;
    
    // Validate role name
    validateInput(name, 'roleName');
    
    // Validate description
    if (description && (typeof description !== 'string' || description.length > 200)) {
      throw new ApiError(400, 'Description must be a string with maximum 200 characters');
    }
    
    // Validate permissions if provided
    if (permissions) {
      if (!Array.isArray(permissions)) {
        throw new ApiError(400, 'Permissions must be an array');
      }
      
      // Validate each permission
      for (const permission of permissions) {
        validateInput(permission, 'permission');
      }
    }
    
    const role = await roleService.createRole(name, description, permissions);
    
    res.status(201).json({
      success: true,
      message: 'Role created successfully',
      role
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Assign permission to a role
 * @route POST /api/v1/roles/:roleName/permissions
 */
const assignPermissionToRole = async (req, res, next) => {
  try {
    const { roleName } = req.params;
    const { permission } = req.body;
    
    // Validate inputs
    validateInput(roleName, 'roleName');
    validateInput(permission, 'permission');
    
    // Track changes in an audit log
    const auditInfo = {
      userId: req.user.id,
      action: 'assign_permission',
      details: {
        roleName,
        permission
      }
    };
    
    await roleService.assignPermissionToRole(roleName, permission, auditInfo);
    
    res.status(200).json({
      success: true,
      message: `Permission '${permission}' assigned to role '${roleName}'`
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Assign role to a user
 * @route POST /api/v1/roles/assign
 */
const assignRoleToUser = async (req, res, next) => {
  try {
    const { userId, roleName } = req.body;
    
    // Validate inputs
    validateInput(userId, 'userId');
    validateInput(roleName, 'roleName');
    
    // Ensure the requester can't assign roles higher than their own
    const canAssign = await roleService.canAssignRole(req.user.id, roleName);
    if (!canAssign) {
      throw new ApiError(403, `You don't have permission to assign the role '${roleName}'`);
    }
    
    // Track changes in an audit log
    const auditInfo = {
      userId: req.user.id,
      action: 'assign_role',
      details: {
        targetUserId: userId,
        roleName
      }
    };
    
    await roleService.assignRoleToUser(userId, roleName, auditInfo);
    
    res.status(200).json({
      success: true,
      message: `Role '${roleName}' assigned to user`
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Remove role from a user
 * @route POST /api/v1/roles/revoke
 */
const removeRoleFromUser = async (req, res, next) => {
  try {
    const { userId, roleName } = req.body;
    
    // Validate inputs
    validateInput(userId, 'userId');
    validateInput(roleName, 'roleName');
    
    // Prevent removing the last 'user' role
    if (roleName === 'user') {
      // Check if this is their only role
      const userRoles = await roleService.getUserRoles(userId);
      if (userRoles.length === 1 && userRoles[0] === 'user') {
        throw new ApiError(400, 'Cannot remove the basic user role when it is the only role');
      }
    }
    
    // Ensure the requester can't revoke roles higher than their own
    const canRevoke = await roleService.canAssignRole(req.user.id, roleName);
    if (!canRevoke) {
      throw new ApiError(403, `You don't have permission to revoke the role '${roleName}'`);
    }
    
    // Track changes in an audit log
    const auditInfo = {
      userId: req.user.id,
      action: 'revoke_role',
      details: {
        targetUserId: userId,
        roleName
      }
    };
    
    await roleService.removeRoleFromUser(userId, roleName, auditInfo);
    
    res.status(200).json({
      success: true,
      message: `Role '${roleName}' removed from user`
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get roles for a specific user
 * @route GET /api/v1/roles/user/:userId
 */
const getUserRoles = async (req, res, next) => {
  try {
    const { userId } = req.params;
    
    // Validate input
    validateInput(userId, 'userId');
    
    const roles = await roleService.getUserRoles(userId);
    
    res.status(200).json({
      success: true,
      count: roles.length,
      roles
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Check if a user has specific permission
 * @route POST /api/v1/roles/check-permission
 */
const checkPermission = async (req, res, next) => {
  try {
    const { userId, permission } = req.body;
    
    // Validate inputs
    validateInput(userId, 'userId');
    validateInput(permission, 'permission');
    
    const hasPermission = await roleService.userHasPermission(userId, permission);
    
    res.status(200).json({
      success: true,
      hasPermission
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get audit log for role changes
 * @route GET /api/v1/roles/audit-log
 */
const getRoleAuditLog = async (req, res, next) => {
  try {
    // Pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    
    // Filtering options
    const filters = {
      userId: req.query.userId,
      action: req.query.action,
      roleName: req.query.roleName,
      startDate: req.query.startDate,
      endDate: req.query.endDate
    };
    
    const auditLog = await roleService.getRoleAuditLog(page, limit, filters);
    
    res.status(200).json({
      success: true,
      count: auditLog.total,
      pages: Math.ceil(auditLog.total / limit),
      currentPage: page,
      logs: auditLog.logs
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllRoles,
  getRolePermissions,
  createRole,
  assignPermissionToRole,
  assignRoleToUser,
  removeRoleFromUser,
  getUserRoles,
  checkPermission,
  getRoleAuditLog
};