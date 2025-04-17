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
 * @route GET /users
 * @desc Get all users with pagination and filtering
 * @access Private (admin only)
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
 * @route GET /users/:id
 * @desc Get user by ID
 * @access Private (admin or self)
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
 * @route POST /users
 * @desc Create a new user (admin only)
 * @access Private (admin)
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
 * @route PUT /users/:id
 * @desc Update user by ID
 * @access Private (admin or self with restrictions)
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
 * @route DELETE /users/:id
 * @desc Delete user by ID
 * @access Private (admin only)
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
 * @route POST /users/:id/email-change
 * @desc Initiate email change
 * @access Private (self or admin)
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
 * User Roles Management
 */

/**
 * @route GET /users/:id/roles
 * @desc Get user roles
 * @access Private (admin or self)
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
 * @route POST /users/:id/roles
 * @desc Assign roles to user
 * @access Private (admin)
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
 * @route DELETE /users/:id/roles/:roleId
 * @desc Remove role from user
 * @access Private (admin)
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
 * @route GET /users/stats
 * @desc Get user statistics
 * @access Private (admin)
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