/**
 * Role API Routes
 * Handles role and permission management operations
 */

const express = require('express');
const Joi = require('joi');
const { asyncHandler } = require('../utils/apiError');
const { validate } = require('../middlewares/validation/validationMiddleware');
const authMiddleware = require('../middlewares/auth/authMiddleware');
const roleMiddleware = require('../middlewares/auth/roleMiddleware');
const { schemas } = require('../middlewares/validation/validationMiddleware');
const roleService = require('../services/role');
const config = require('../config');

const router = express.Router();

/**
 * @route GET /roles
 * @desc Get all roles with pagination and filtering
 * @access Private (admin or role manager)
 */
router.get(
  '/',
  authMiddleware.requireAuth(),
  roleMiddleware.requirePermissions('roles:list'),
  validate({
    query: Joi.object({
      name: Joi.string(),
      isDefault: Joi.boolean(),
      isSystem: Joi.boolean(),
      page: Joi.number().integer().min(1).default(1),
      limit: Joi.number().integer().min(1).max(100).default(20)
    })
  }),
  asyncHandler(async (req, res) => {
    const filters = {
      name: req.query.name,
      isDefault: req.query.isDefault !== undefined 
        ? req.query.isDefault === 'true' 
        : undefined,
      isSystem: req.query.isSystem !== undefined 
        ? req.query.isSystem === 'true' 
        : undefined
    };

    const pagination = {
      page: req.query.page,
      limit: req.query.limit
    };

    const result = await roleService.listRoles(filters, pagination);

    res.status(200).json({
      success: true,
      roles: result.roles,
      pagination: result.pagination
    });
  })
);

/**
 * @route GET /roles/:id
 * @desc Get role by ID
 * @access Private (admin or role manager)
 */
router.get(
  '/:id',
  authMiddleware.requireAuth(),
  roleMiddleware.requirePermissions('roles:read'),
  asyncHandler(async (req, res) => {
    const role = await roleService.getRoleById(req.params.id);
    
    if (!role) {
      return res.status(404).json({
        success: false,
        message: 'Role not found'
      });
    }
    
    res.status(200).json({
      success: true,
      role
    });
  })
);

/**
 * @route POST /roles
 * @desc Create a new role
 * @access Private (admin)
 */
router.post(
  '/',
  authMiddleware.requireAuth(),
  roleMiddleware.requirePermissions('roles:create'),
  validate({ body: schemas.role.create }),
  asyncHandler(async (req, res) => {
    const role = await roleService.createRole(
      req.body,
      req.user.id,
      {
        ipAddress: req.ip,
        userAgent: req.headers['user-agent']
      }
    );
    
    res.status(201).json({
      success: true,
      message: 'Role created successfully',
      role
    });
  })
);

/**
 * @route PUT /roles/:id
 * @desc Update role by ID
 * @access Private (admin)
 */
router.put(
  '/:id',
  authMiddleware.requireAuth(),
  roleMiddleware.requirePermissions('roles:update'),
  validate({ body: schemas.role.update }),
  asyncHandler(async (req, res) => {
    const updatedRole = await roleService.updateRole(
      req.params.id,
      req.body,
      req.user.id,
      {
        ipAddress: req.ip,
        userAgent: req.headers['user-agent']
      }
    );
    
    res.status(200).json({
      success: true,
      message: 'Role updated successfully',
      role: updatedRole
    });
  })
);

/**
 * @route DELETE /roles/:id
 * @desc Delete role by ID
 * @access Private (admin)
 */
router.delete(
  '/:id',
  authMiddleware.requireAuth(),
  roleMiddleware.requirePermissions('roles:delete'),
  asyncHandler(async (req, res) => {
    await roleService.deleteRole(
      req.params.id,
      req.user.id,
      {
        ipAddress: req.ip,
        userAgent: req.headers['user-agent']
      }
    );
    
    res.status(200).json({
      success: true,
      message: 'Role deleted successfully'
    });
  })
);

/**
 * Role Permissions Management
 */

/**
 * @route GET /roles/:id/permissions
 * @desc Get role permissions
 * @access Private (admin or role manager)
 */
router.get(
  '/:id/permissions',
  authMiddleware.requireAuth(),
  roleMiddleware.requirePermissions('roles:read'),
  asyncHandler(async (req, res) => {
    const permissions = await roleService.getRolePermissions(req.params.id);
    
    res.status(200).json({
      success: true,
      permissions
    });
  })
);

/**
 * @route POST /roles/:id/permissions
 * @desc Add permissions to role
 * @access Private (admin)
 */
router.post(
  '/:id/permissions',
  authMiddleware.requireAuth(),
  roleMiddleware.requirePermissions('roles:update'),
  validate({
    body: Joi.object({
      permissions: Joi.array().items(Joi.string()).min(1).required()
    })
  }),
  asyncHandler(async (req, res) => {
    const updatedRole = await roleService.addPermissionsToRole(
      req.params.id,
      req.body.permissions,
      req.user.id,
      {
        ipAddress: req.ip,
        userAgent: req.headers['user-agent']
      }
    );
    
    res.status(200).json({
      success: true,
      message: 'Permissions added successfully',
      role: updatedRole
    });
  })
);

/**
 * @route DELETE /roles/:id/permissions
 * @desc Remove permissions from role
 * @access Private (admin)
 */
router.delete(
  '/:id/permissions',
  authMiddleware.requireAuth(),
  roleMiddleware.requirePermissions('roles:update'),
  validate({
    body: Joi.object({
      permissions: Joi.array().items(Joi.string()).min(1).required()
    })
  }),
  asyncHandler(async (req, res) => {
    const updatedRole = await roleService.removePermissionsFromRole(
      req.params.id,
      req.body.permissions,
      req.user.id,
      {
        ipAddress: req.ip,
        userAgent: req.headers['user-agent']
      }
    );
    
    res.status(200).json({
      success: true,
      message: 'Permissions removed successfully',
      role: updatedRole
    });
  })
);

/**
 * @route GET /roles/:id/users
 * @desc Get users with this role
 * @access Private (admin)
 */
router.get(
  '/:id/users',
  authMiddleware.requireAuth(),
  roleMiddleware.requirePermissions(['roles:read', 'users:list']),
  validate({
    query: Joi.object({
      page: Joi.number().integer().min(1).default(1),
      limit: Joi.number().integer().min(1).max(100).default(20)
    })
  }),
  asyncHandler(async (req, res) => {
    const pagination = {
      page: req.query.page,
      limit: req.query.limit
    };
    
    const result = await roleService.getUsersWithRole(req.params.id, pagination);
    
    res.status(200).json({
      success: true,
      users: result.users,
      pagination: result.pagination
    });
  })
);

/**
 * @route GET /roles/permissions/all
 * @desc Get all available permissions
 * @access Private (admin)
 */
router.get(
  '/permissions/all',
  authMiddleware.requireAuth(),
  roleMiddleware.requirePermissions('roles:read'),
  asyncHandler(async (req, res) => {
    const permissions = await roleService.listAllPermissions();
    
    res.status(200).json({
      success: true,
      permissions
    });
  })
);

/**
 * Role Hierarchy Management
 */

/**
 * @route PUT /roles/:id/parent
 * @desc Set parent role
 * @access Private (admin)
 */
router.put(
  '/:id/parent',
  authMiddleware.requireAuth(),
  roleMiddleware.requirePermissions('roles:update'),
  validate({
    body: Joi.object({
      parentRoleId: Joi.string().uuid().allow(null)
    })
  }),
  asyncHandler(async (req, res) => {
    const updatedRole = await roleService.setParentRole(
      req.params.id,
      req.body.parentRoleId
    );
    
    res.status(200).json({
      success: true,
      message: 'Parent role updated successfully',
      role: updatedRole
    });
  })
);

/**
 * @route GET /roles/:id/children
 * @desc Get child roles
 * @access Private (admin or role manager)
 */
router.get(
  '/:id/children',
  authMiddleware.requireAuth(),
  roleMiddleware.requirePermissions('roles:read'),
  asyncHandler(async (req, res) => {
    const children = await roleService.getChildRoles(req.params.id);
    
    res.status(200).json({
      success: true,
      roles: children
    });
  })
);

/**
 * @route GET /roles/:id/hierarchy
 * @desc Get role hierarchy
 * @access Private (admin or role manager)
 */
router.get(
  '/:id/hierarchy',
  authMiddleware.requireAuth(),
  roleMiddleware.requirePermissions('roles:read'),
  asyncHandler(async (req, res) => {
    const hierarchy = await roleService.getRoleHierarchy(req.params.id);
    
    res.status(200).json({
      success: true,
      hierarchy
    });
  })
);

/**
 * @route GET /roles/audit
 * @desc Get role audit logs
 * @access Private (admin)
 */
router.get(
  '/audit/logs',
  authMiddleware.requireAuth(),
  roleMiddleware.requirePermissions(['roles:read', 'system:logs']),
  validate({
    query: Joi.object({
      roleId: Joi.string().uuid(),
      userId: Joi.string().uuid(),
      action: Joi.string(),
      startDate: Joi.date().iso(),
      endDate: Joi.date().iso(),
      page: Joi.number().integer().min(1).default(1),
      limit: Joi.number().integer().min(1).max(100).default(20)
    })
  }),
  asyncHandler(async (req, res) => {
    const filters = {
      roleId: req.query.roleId,
      userId: req.query.userId,
      action: req.query.action,
      startDate: req.query.startDate,
      endDate: req.query.endDate
    };
    
    const pagination = {
      page: req.query.page,
      limit: req.query.limit
    };
    
    const result = await roleService.getRoleAuditLogs(filters, pagination);
    
    res.status(200).json({
      success: true,
      logs: result.logs,
      pagination: result.pagination
    });
  })
);

module.exports = router;