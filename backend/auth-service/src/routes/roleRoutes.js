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
 * @swagger
 * components:
 *   schemas:
 *     Role:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           description: Unique identifier for the role
 *         name:
 *           type: string
 *           description: Name of the role
 *         description:
 *           type: string
 *           description: Description of the role
 *         permissions:
 *           type: array
 *           items:
 *             type: string
 *           description: List of permissions associated with the role
 *         isDefault:
 *           type: boolean
 *           description: Indicates if this is the default role
 *         isSystem:
 *           type: boolean
 *           description: Indicates if this is a system-defined role
 *         parentRoleId:
 *           type: string
 *           nullable: true
 *           description: ID of the parent role
 */

/**
 * @swagger
 * /roles:
 *   get:
 *     summary: List roles
 *     description: Retrieve a list of roles with optional filtering and pagination
 *     tags: [Roles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *         description: Filter roles by name
 *       - in: query
 *         name: isDefault
 *         schema:
 *           type: boolean
 *         description: Filter by default role status
 *       - in: query
 *         name: isSystem
 *         schema:
 *           type: boolean
 *         description: Filter by system role status
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 20
 *         description: Number of items per page
 *     responses:
 *       200:
 *         description: Successful role retrieval
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 roles:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Role'
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     page:
 *                       type: integer
 *                     limit:
 *                       type: integer
 *                     total:
 *                       type: integer
 *                     totalPages:
 *                       type: integer
 *                     hasNextPage:
 *                       type: boolean
 *                     hasPreviousPage:
 *                       type: boolean
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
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
 * @swagger
 * /roles/{id}:
 *   get:
 *     summary: Get role by ID
 *     description: Retrieve details of a specific role
 *     tags: [Roles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique identifier of the role
 *     responses:
 *       200:
 *         description: Successful role retrieval
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 role:
 *                   $ref: '#/components/schemas/Role'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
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
 * @swagger
 * /roles:
 *   post:
 *     summary: Create a new role
 *     description: Create a new role with specified details
 *     tags: [Roles]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               permissions:
 *                 type: array
 *                 items:
 *                   type: string
 *               isDefault:
 *                 type: boolean
 *               isSystem:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Role created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 role:
 *                   $ref: '#/components/schemas/Role'
 *       400:
 *         $ref: '#/components/responses/NotFound'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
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
 * @swagger
 * /roles/{id}:
 *   put:
 *     summary: Update an existing role
 *     description: Update details of a specific role
 *     tags: [Roles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique identifier of the role to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               permissions:
 *                 type: array
 *                 items:
 *                   type: string
 *               isDefault:
 *                 type: boolean
 *               isSystem:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Role updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 role:
 *                   $ref: '#/components/schemas/Role'
 *       400:
 *         $ref: '#/components/responses/NotFound'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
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
 * @swagger
 * /roles/{id}:
 *   delete:
 *     summary: Delete a role
 *     description: Delete a specific role by its ID
 *     tags: [Roles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique identifier of the role to delete
 *     responses:
 *       200:
 *         description: Role deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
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
 * @swagger
 * /roles/{id}/permissions:
 *   get:
 *     summary: Get role permissions
 *     description: Retrieve permissions associated with a specific role
 *     tags: [Roles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique identifier of the role
 *     responses:
 *       200:
 *         description: Permissions retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 permissions:
 *                   type: array
 *                   items:
 *                     type: string
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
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
 * @swagger
 * /roles/{id}/permissions:
 *   post:
 *     summary: Add permissions to a role
 *     description: Add new permissions to an existing role
 *     tags: [Roles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique identifier of the role
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - permissions
 *             properties:
 *               permissions:
 *                 type: array
 *                 items:
 *                   type: string
 *                 description: List of permissions to add
 *     responses:
 *       200:
 *         description: Permissions added successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 role:
 *                   $ref: '#/components/schemas/Role'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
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
 * @swagger
 * /roles/{id}/permissions:
 *   delete:
 *     summary: Remove permissions from a role
 *     description: Remove specific permissions from an existing role
 *     tags: [Roles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique identifier of the role
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - permissions
 *             properties:
 *               permissions:
 *                 type: array
 *                 items:
 *                   type: string
 *                 description: List of permissions to remove
 *     responses:
 *       200:
 *         description: Permissions removed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 role:
 *                   $ref: '#/components/schemas/Role'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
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
 * @swagger
 * /roles/{id}/users:
 *   get:
 *     summary: Get users with a specific role
 *     description: Retrieve a list of users assigned to a specific role
 *     tags: [Roles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique identifier of the role
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 20
 *         description: Number of items per page
 *     responses:
 *       200:
 *         description: Successfully retrieved users with the role
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 users:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/User'
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     page:
 *                       type: integer
 *                     limit:
 *                       type: integer
 *                     total:
 *                       type: integer
 *                     totalPages:
 *                       type: integer
 *                     hasNextPage:
 *                       type: boolean
 *                     hasPreviousPage:
 *                       type: boolean
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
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
 * @swagger
 * /roles/permissions/all:
 *   get:
 *     summary: Get all available permissions
 *     description: Retrieve a comprehensive list of all system permissions
 *     tags: [Roles]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successfully retrieved all permissions
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 permissions:
 *                   type: object
 *                   description: Categorized system permissions
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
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
 * @swagger
 * /roles/{id}/parent:
 *   put:
 *     summary: Set parent role
 *     description: Update the parent role for a specific role
 *     tags: [Roles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique identifier of the role
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               parentRoleId:
 *                 type: string
 *                 nullable: true
 *                 description: Unique identifier of the parent role (null to remove parent)
 *     responses:
 *       200:
 *         description: Parent role updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 role:
 *                   $ref: '#/components/schemas/Role'
 *       400:
 *         description: Invalid role relationship
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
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
 * @swagger
 * /roles/{id}/children:
 *   get:
 *     summary: Get child roles
 *     description: Retrieve all child roles for a specific role
 *     tags: [Roles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique identifier of the parent role
 *     responses:
 *       200:
 *         description: Successfully retrieved child roles
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 roles:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Role'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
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
 * @swagger
 * /roles/{id}/hierarchy:
 *   get:
 *     summary: Get role hierarchy
 *     description: Retrieve the complete hierarchy for a specific role
 *     tags: [Roles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique identifier of the role
 *     responses:
 *       200:
 *         description: Successfully retrieved role hierarchy
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 hierarchy:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                       name:
 *                         type: string
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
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
 * @swagger
 * /roles/audit/logs:
 *   get:
 *     summary: Get role audit logs
 *     description: Retrieve audit logs for role-related activities
 *     tags: [Roles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: roleId
 *         schema:
 *           type: string
 *         description: Filter by specific role ID
 *       - in: query
 *         name: userId
 *         schema:
 *           type: string
 *         description: Filter by user who performed the action
 *       - in: query
 *         name: action
 *         schema:
 *           type: string
 *         description: Filter by specific action type
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date-time
 *         description: Start date for filtering logs
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date-time
 *         description: End date for filtering logs
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 20
 *         description: Number of items per page
 *     responses:
 *       200:
 *         description: Successfully retrieved role audit logs
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 logs:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                       action:
 *                         type: string
 *                       actorId:
 *                         type: string
 *                       details:
 *                         type: object
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     page:
 *                       type: integer
 *                     limit:
 *                       type: integer
 *                     total:
 *                       type: integer
 *                     totalPages:
 *                       type: integer
 *                     hasNextPage:
 *                       type: boolean
 *                     hasPreviousPage:
 *                       type: boolean
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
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