// src/routes/roleRoutes.js
const express = require('express');
const roleController = require('../controllers/roleController');
const { authenticate, authorize, csrfProtection } = require('../middlewares/authMiddleware');
const { ROLES } = require('../services/roleService');

const router = express.Router();

// All role routes require authentication
router.use(authenticate);

// Get all roles (admin and super_admin)
router.get(
  '/',
  authorize(['admin', 'super_admin']),
  roleController.getAllRoles
);

// Get role permissions (admin and super_admin)
router.get(
  '/:roleName/permissions',
  authorize(['admin', 'super_admin']),
  roleController.getRolePermissions
);

// Create new role (super_admin only)
router.post(
  '/',
  authorize('super_admin'),
  csrfProtection,
  roleController.createRole
);

// Assign permission to role (super_admin only)
router.post(
  '/:roleName/permissions',
  authorize('super_admin'),
  csrfProtection,
  roleController.assignPermissionToRole
);

// Assign role to user (admin and super_admin)
// Super admin can assign any role, admin can only assign user and moderator
router.post(
  '/assign',
  authorize(['admin', 'super_admin']),
  csrfProtection,
  (req, res, next) => {
    // Additional authorization logic
    // Admins can only assign 'user' and 'moderator' roles
    if (
      req.user.roles.includes('admin') && 
      !req.user.roles.includes('super_admin') && 
      !['user', 'moderator'].includes(req.body.roleName)
    ) {
      return res.status(403).json({
        success: false,
        error: {
          statusCode: 403,
          message: 'Admins can only assign user and moderator roles',
          errorCode: 'INSUFFICIENT_PERMISSIONS'
        }
      });
    }
    
    next();
  },
  roleController.assignRoleToUser
);

// Revoke role from user (admin and super_admin)
// Super admin can revoke any role, admin can only revoke moderator
router.post(
  '/revoke',
  authorize(['admin', 'super_admin']),
  csrfProtection,
  (req, res, next) => {
    // Additional authorization logic
    // Admins can only revoke 'moderator' role
    if (
      req.user.roles.includes('admin') && 
      !req.user.roles.includes('super_admin') && 
      req.body.roleName !== 'moderator'
    ) {
      return res.status(403).json({
        success: false,
        error: {
          statusCode: 403,
          message: 'Admins can only revoke moderator role',
          errorCode: 'INSUFFICIENT_PERMISSIONS'
        }
      });
    }
    
    next();
  },
  roleController.removeRoleFromUser
);

module.exports = router;