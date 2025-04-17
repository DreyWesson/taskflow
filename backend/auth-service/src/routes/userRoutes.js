/**
 * User API Routes
 * Handles user management and profile operations
 */

const express = require('express');
const Joi = require('joi');
const { asyncHandler } = require('../utils/apiError');
const { validate } = require('../middlewares/validation/validationMiddleware');
const authMiddleware = require('../middlewares/auth/authMiddleware');
const roleMiddleware = require('../middlewares/auth/roleMiddleware');
const rateLimiter = require('../middlewares/security/rateLimitMiddleware');
const { schemas } = require('../middlewares/validation/validationMiddleware');
const userService = require('../services/user');
const roleService = require('../services/role');
const config = require('../config');

const router = express.Router();

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Search and list users
 *     description: Retrieve a list of users with optional filtering and pagination
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: email
 *         schema:
 *           type: string
 *         description: Filter users by email
 *       - in: query
 *         name: firstName
 *         schema:
 *           type: string
 *         description: Filter users by first name
 *       - in: query
 *         name: lastName
 *         schema:
 *           type: string
 *         description: Filter users by last name
 *       - in: query
 *         name: isActive
 *         schema:
 *           type: boolean
 *         description: Filter by active status
 *       - in: query
 *         name: isEmailVerified
 *         schema:
 *           type: boolean
 *         description: Filter by email verification status
 *       - in: query
 *         name: roleId
 *         schema:
 *           type: string
 *         description: Filter by role ID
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
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *           default: createdAt
 *         description: Field to sort by
 *       - in: query
 *         name: sortOrder
 *         schema:
 *           type: string
 *           enum: ['asc', 'desc']
 *           default: desc
 *         description: Sort order
 *     responses:
 *       200:
 *         description: Successfully retrieved users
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
 */
router.get(
  '/',
  authMiddleware.requireAuth(),
  roleMiddleware.requirePermissions('users:list'),
  validate({
    query: schemas.user.search.keys({
      page: Joi.number().integer().min(1).default(1),
      limit: Joi.number().integer().min(1).max(100).default(20),
      sortBy: Joi.string().default('createdAt'),
      sortOrder: Joi.string().valid('asc', 'desc').default('desc')
    })
  }),
  asyncHandler(async (req, res) => {
    const filters = {
      email: req.query.email,
      firstName: req.query.firstName,
      lastName: req.query.lastName,
      isActive: req.query.isActive !== undefined 
        ? req.query.isActive === 'true' 
        : undefined,
      isEmailVerified: req.query.isEmailVerified !== undefined 
        ? req.query.isEmailVerified === 'true' 
        : undefined,
      roleId: req.query.roleId,
      createdAfter: req.query.createdAfter,
      createdBefore: req.query.createdBefore,
      sortBy: req.query.sortBy,
      sortOrder: req.query.sortOrder
    };

    const pagination = {
      page: req.query.page,
      limit: req.query.limit
    };

    const result = await userService.searchUsers(filters, pagination);

    res.status(200).json({
      success: true,
      users: result.users,
      pagination: result.pagination
    });
  })
);

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Get user details
 *     description: Retrieve details of a specific user
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique identifier of the user
 *     responses:
 *       200:
 *         description: Successfully retrieved user details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 user:
 *                   $ref: '#/components/schemas/User'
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
  asyncHandler(async (req, res, next) => {
    // Allow users to access their own profile
    if (req.params.id === req.user.id) {
      return next();
    }
    
    // Otherwise check for admin permission
    return roleMiddleware.requirePermissions('users:read')(req, res, next);
  }),
  asyncHandler(async (req, res) => {
    const user = await userService.getUserById(req.params.id);
    
    res.status(200).json({
      success: true,
      user
    });
  })
);

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Create a new user
 *     description: Create a new user account (admin only)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *               - firstName
 *               - lastName
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 format: password
 *               firstName:
 *                 type: string
 *               lastName:
 *                 type: string
 *               roleIds:
 *                 type: array
 *                 items:
 *                   type: string
 *               isActive:
 *                 type: boolean
 *                 default: true
 *               metadata:
 *                 type: object
 *     responses:
 *       201:
 *         description: User created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 user:
 *                   $ref: '#/components/schemas/User'
 *       400:
 *         $ref: '#/components/responses/NotFound'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       409:
 *         description: Email already in use
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post(
  '/',
  authMiddleware.requireAuth(),
  roleMiddleware.requirePermissions('users:create'),
  validate({ body: schemas.user.create }),
  asyncHandler(async (req, res) => {
    const result = await userService.registerUser(req.body, {
      generateTokens: false
    });

    res.status(201).json({
      success: true,
      message: 'User created successfully',
      user: result.user
    });
  })
);

/**
 * @swagger
 * /users/{id}:
 *   put:
 *     summary: Update user profile
 *     description: Update user details (self or admin)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique identifier of the user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               firstName:
 *                 type: string
 *               lastName:
 *                 type: string
 *               metadata:
 *                 type: object
 *               roleIds:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       200:
 *         description: User updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 user:
 *                   $ref: '#/components/schemas/User'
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
  asyncHandler(async (req, res, next) => {
    // Self update - restrict fields users can update about themselves
    if (req.params.id === req.user.id) {
      // Filter allowed self-update fields
      const allowedFields = ['firstName', 'lastName', 'metadata'];
      const filteredBody = Object.keys(req.body)
        .filter(key => allowedFields.includes(key))
        .reduce((obj, key) => {
          obj[key] = req.body[key];
          return obj;
        }, {});
        
      req.body = filteredBody;
      return next();
    }
    
    // Admin update - require permission
    return roleMiddleware.requirePermissions('users:update')(req, res, next);
  }),
  validate({ body: schemas.user.update }),
  asyncHandler(async (req, res) => {
    const updatedUser = await userService.updateUserProfile(req.params.id, req.body);
    
    res.status(200).json({
      success: true,
      message: 'User updated successfully',
      user: updatedUser
    });
  })
);

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     summary: Delete a user
 *     description: Delete a user account (admin only)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique identifier of the user
 *       - in: query
 *         name: hard
 *         schema:
 *           type: boolean
 *           default: false
 *         description: Perform hard delete (permanent removal)
 *     responses:
 *       200:
 *         description: User deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       400:
 *         description: Cannot delete own account
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 */
router.delete(
  '/:id',
  authMiddleware.requireAuth(),
  roleMiddleware.requirePermissions('users:delete'),
  asyncHandler(async (req, res) => {
    // Prevent deletion of current user
    if (req.params.id === req.user.id) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete your own account through this endpoint'
      });
    }
    
    // Hard delete if specified, otherwise soft delete
    const hardDelete = req.query.hard === 'true' && roleService.isSuperAdmin(req.user);
    await userService.deleteUser(req.params.id, hardDelete);
    
    res.status(200).json({
      success: true,
      message: `User ${hardDelete ? 'permanently ' : ''}deleted successfully`
    });
  })
);

/**
 * @swagger
 * /users/{id}/email-change:
 *   post:
 *     summary: Initiate email change
 *     description: Start the process of changing a user's email address
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique identifier of the user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - newEmail
 *               - password
 *             properties:
 *               newEmail:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 format: password
 *     responses:
 *       200:
 *         description: Email change initiated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       400:
 *         $ref: '#/components/responses/NotFound'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       409:
 *         description: Email already in use
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post(
  '/:id/email-change',
  authMiddleware.requireAuth(),
  asyncHandler(async (req, res, next) => {
    // Allow users to change their own email
    if (req.params.id === req.user.id) {
      return next();
    }
    
    // Otherwise check for admin permission
    return roleMiddleware.requirePermissions('users:update')(req, res, next);
  }),
  validate({
    body: Joi.object({
      newEmail: Joi.string().email().required(),
      password: Joi.string().required()
    })
  }),
  asyncHandler(async (req, res) => {
    await userService.initiateEmailChange(
      req.params.id,
      req.body.newEmail,
      req.body.password
    );
    
    res.status(200).json({
      success: true,
      message: 'Email change initiated. Please check the new email for verification.'
    });
  })
);

/**
 * @swagger
 * /users/{id}/roles:
 *   get:
 *     summary: Get user roles
 *     description: Retrieve roles assigned to a specific user
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique identifier of the user
 *     responses:
 *       200:
 *         description: Successfully retrieved user roles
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
  '/:id/roles',
  authMiddleware.requireAuth(),
  asyncHandler(async (req, res, next) => {
    // Allow users to view their own roles
    if (req.params.id === req.user.id) {
      return next();
    }
    
    // Otherwise check for admin permission
    return roleMiddleware.requirePermissions('users:read')(req, res, next);
  }),
  asyncHandler(async (req, res) => {
    const roles = await userService.getUserRoles(req.params.id);
    
    res.status(200).json({
      success: true,
      roles
    });
  })
);

/**
 * @swagger
 * /users/{id}/roles:
 *   post:
 *     summary: Assign roles to a user
 *     description: Assign one or more roles to a specific user
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique identifier of the user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - roles
 *             properties:
 *               roles:
 *                 type: array
 *                 items:
 *                   type: string
 *                 description: Array of role IDs to assign
 *     responses:
 *       200:
 *         description: User roles updated successfully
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
 */
router.post(
  '/:id/roles',
  authMiddleware.requireAuth(),
  roleMiddleware.requirePermissions(['users:update', 'roles:assign']),
  validate({
    body: Joi.object({
      roles: Joi.array().items(Joi.string().uuid()).min(1).required()
    })
  }),
  asyncHandler(async (req, res) => {
    await roleService.setUserRoles(
      req.params.id,
      req.body.roles,
      req.user.id,
      {
        ipAddress: req.ip,
        userAgent: req.headers['user-agent']
      }
    );
    
    res.status(200).json({
      success: true,
      message: 'User roles updated successfully'
    });
  })
);

/**
 * @swagger
 * /users/{id}/roles/{roleId}:
 *   delete:
 *     summary: Remove a role from a user
 *     description: Remove a specific role from a user
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique identifier of the user
 *       - in: path
 *         name: roleId
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique identifier of the role to remove
 *     responses:
 *       200:
 *         description: Role removed from user successfully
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
 */
router.delete(
  '/:id/roles/:roleId',
  authMiddleware.requireAuth(),
  roleMiddleware.requirePermissions(['users:update', 'roles:assign']),
  asyncHandler(async (req, res) => {
    await roleService.removeRoleFromUser(
      req.params.id,
      req.params.roleId,
      req.user.id,
      {
        ipAddress: req.ip,
        userAgent: req.headers['user-agent']
      }
    );
    
    res.status(200).json({
      success: true,
      message: 'Role removed from user successfully'
    });
  })
);

/**
 * @swagger
 * /users/stats:
 *   get:
 *     summary: Get user statistics
 *     description: Retrieve overall statistics about users in the system
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successfully retrieved user statistics
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 stats:
 *                   type: object
 *                   properties:
 *                     totalUsers:
 *                       type: integer
 *                     activeUsers:
 *                       type: integer
 *                     verifiedUsers:
 *                       type: integer
 *                     mfaEnabledUsers:
 *                       type: integer
 *                     latestSignup:
 *                       type: string
 *                       format: date-time
 *                     newUsers30Days:
 *                       type: integer
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 */
router.get(
  '/stats',
  authMiddleware.requireAuth(),
  roleMiddleware.requirePermissions('users:list'),
  asyncHandler(async (req, res) => {
    const stats = await userService.getUserStats();
    
    res.status(200).json({
      success: true,
      stats
    });
  })
);

module.exports = router;