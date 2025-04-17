/**
 * Role and Permission Middleware
 * Provides middleware for role-based authorization and access control
 */

const { ApiError } = require('../../utils/apiError');
const {
  hasAnyPermission,
  hasAllPermissions,
  hasRole,
  isSuperAdmin,
  isResourceOwner
} = require('./roleHelpers');

// Logger (replace with actual logger when implemented)
const logger = console;

/**
 * Middleware to require specific permissions
 * @param {string|Array<string>} permissions - Required permissions
 * @param {Object} options - Options
 * @returns {Function} Express middleware
 */
const requirePermissions = (permissions, options = {}) => {
  // Normalize permissions to array
  const requiredPermissions = Array.isArray(permissions) 
    ? permissions 
    : [permissions];
  
  // Default options
  const opts = {
    requireAll: false, // Whether all permissions are required
    errorMessage: 'Insufficient permissions',
    ...options
  };
  
  return async (req, res, next) => {
    try {
      if (!req.user) {
        return next(ApiError.unauthorized('Authentication required'));
      }
      
      // Check permissions
      const hasPermission = opts.requireAll 
        ? await hasAllPermissions(req.user, requiredPermissions)
        : await hasAnyPermission(req.user, requiredPermissions);
      
      if (hasPermission) {
        return next();
      }
      
      // Log access attempt
      logger.warn('Permission denied', {
        userId: req.user.id,
        path: req.path,
        method: req.method,
        requiredPermissions,
        userRoles: req.user.roles
      });
      
      return next(ApiError.forbidden(opts.errorMessage));
    } catch (error) {
      logger.error('Error checking permissions:', error);
      return next(ApiError.internal('Error checking permissions'));
    }
  };
};

/**
 * Middleware to require specific roles
 * @param {string|Array<string>} roles - Required roles
 * @param {Object} options - Options
 * @returns {Function} Express middleware
 */
const requireRoles = (roles, options = {}) => {
  // Normalize roles to array
  const requiredRoles = Array.isArray(roles) ? roles : [roles];
  
  // Default options
  const opts = {
    errorMessage: 'Insufficient role permissions',
    ...options
  };
  
  return (req, res, next) => {
    if (!req.user) {
      return next(ApiError.unauthorized('Authentication required'));
    }
    
    // Check if user has any of the required roles
    if (hasRole(req.user, requiredRoles)) {
      return next();
    }
    
    // Log access attempt
    logger.warn('Role access denied', {
      userId: req.user.id,
      path: req.path,
      method: req.method,
      requiredRoles,
      userRoles: req.user.roles
    });
    
    return next(ApiError.forbidden(opts.errorMessage));
  };
};

/**
 * Middleware to require superadmin role
 * @param {Object} options - Options
 * @returns {Function} Express middleware
 */
const requireSuperAdmin = (options = {}) => {
  // Default options
  const opts = {
    errorMessage: 'Superadmin access required',
    ...options
  };
  
  return (req, res, next) => {
    if (!req.user) {
      return next(ApiError.unauthorized('Authentication required'));
    }
    
    if (isSuperAdmin(req.user)) {
      return next();
    }
    
    // Log access attempt
    logger.warn('Superadmin access denied', {
      userId: req.user.id,
      path: req.path,
      method: req.method
    });
    
    return next(ApiError.forbidden(opts.errorMessage));
  };
};

/**
 * Middleware to require resource ownership
 * @param {Function|string} resourceResolver - Function to resolve resource or field name
 * @param {Object} options - Options
 * @returns {Function} Express middleware
 */
const requireOwnership = (resourceResolver, options = {}) => {
  // Default options
  const opts = {
    errorMessage: 'Access denied - not the resource owner',
    userIdField: 'userId',
    allowSuperAdmin: true,
    ...options
  };
  
  return async (req, res, next) => {
    try {
      if (!req.user) {
        return next(ApiError.unauthorized('Authentication required'));
      }
      
      // If superAdmin is allowed to bypass
      if (opts.allowSuperAdmin && isSuperAdmin(req.user)) {
        return next();
      }
      
      // Resolve the resource
      let resource;
      
      if (typeof resourceResolver === 'function') {
        resource = await resourceResolver(req);
      } else if (typeof resourceResolver === 'string') {
        // Treat as a field name in req object
        const parts = resourceResolver.split('.');
        let current = req;
        
        for (const part of parts) {
          current = current[part];
          if (current === undefined) break;
        }
        
        resource = current;
      } else {
        return next(ApiError.internal('Invalid resource resolver'));
      }
      
      // If resource not found
      if (!resource) {
        return next(ApiError.notFound('Resource not found'));
      }
      
      // Check ownership
      if (isResourceOwner(req.user, resource, opts.userIdField)) {
        return next();
      }
      
      // Log access attempt
      logger.warn('Ownership access denied', {
        userId: req.user.id,
        path: req.path,
        method: req.method,
        resourceId: resource.id,
        resourceType: resource.constructor?.name || typeof resource
      });
      
      return next(ApiError.forbidden(opts.errorMessage));
    } catch (error) {
      logger.error('Error checking resource ownership:', error);
      return next(ApiError.internal('Error checking resource ownership'));
    }
  };
};

/**
 * Middleware to check conditional access based on ownership or permissions
 * @param {Function|string} resourceResolver - Function to resolve resource or field name
 * @param {string|Array<string>} permissions - Permissions that allow access regardless of ownership
 * @param {Object} options - Options
 * @returns {Function} Express middleware
 */
const requireOwnershipOrPermission = (resourceResolver, permissions, options = {}) => {
  // Normalize permissions to array
  const requiredPermissions = Array.isArray(permissions) 
    ? permissions 
    : [permissions];
  
  // Default options
  const opts = {
    errorMessage: 'Insufficient access rights',
    userIdField: 'userId',
    allowSuperAdmin: true,
    ...options
  };
  
  return async (req, res, next) => {
    try {
      if (!req.user) {
        return next(ApiError.unauthorized('Authentication required'));
      }
      
      // If superAdmin is allowed to bypass
      if (opts.allowSuperAdmin && isSuperAdmin(req.user)) {
        return next();
      }
      
      // Check if user has any of the required permissions
      const hasPermission = await hasAnyPermission(req.user, requiredPermissions);
      if (hasPermission) {
        return next();
      }
      
      // If not, check resource ownership
      // Resolve the resource
      let resource;
      
      if (typeof resourceResolver === 'function') {
        resource = await resourceResolver(req);
      } else if (typeof resourceResolver === 'string') {
        // Treat as a field name in req object
        const parts = resourceResolver.split('.');
        let current = req;
        
        for (const part of parts) {
          current = current[part];
          if (current === undefined) break;
        }
        
        resource = current;
      } else {
        return next(ApiError.internal('Invalid resource resolver'));
      }
      
      // If resource not found
      if (!resource) {
        return next(ApiError.notFound('Resource not found'));
      }
      
      // Check ownership
      if (isResourceOwner(req.user, resource, opts.userIdField)) {
        return next();
      }
      
      // Log access attempt
      logger.warn('Access denied - neither permission nor ownership', {
        userId: req.user.id,
        path: req.path,
        method: req.method,
        requiredPermissions,
        resourceId: resource.id,
        resourceType: resource.constructor?.name || typeof resource
      });
      
      return next(ApiError.forbidden(opts.errorMessage));
    } catch (error) {
      logger.error('Error checking access rights:', error);
      return next(ApiError.internal('Error checking access rights'));
    }
  };
};

/**
 * Middleware to attach user permissions to request
 * For APIs that need to expose permissions to the client
 * @returns {Function} Express middleware
 */
const attachPermissions = () => {
  return async (req, res, next) => {
    try {
      if (!req.user) {
        return next();
      }
      
      // Add token data (including permissions) to response locals
      res.locals.user = {
        ...req.user,
        isSuperAdmin: isSuperAdmin(req.user)
      };
      
      next();
    } catch (error) {
      logger.error('Error attaching permissions:', error);
      next();
    }
  };
};

module.exports = {
  requirePermissions,
  requireRoles,
  requireSuperAdmin,
  requireOwnership,
  requireOwnershipOrPermission,
  attachPermissions
};