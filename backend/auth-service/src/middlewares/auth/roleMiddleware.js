// src/middlewares/auth/roleMiddleware.js
const { ApiError } = require('../../utils/apiError');
const roleService = require('../../services/role');
const redisClient = require('../../db/redis');
const config = require('../../config');

// Cache keys
const PERMISSION_CHECK_CACHE_PREFIX = 'perm:check:';
const ROLE_CHECK_CACHE_PREFIX = 'role:check:';

/**
 * Role-based authorization middleware
 * @param {string|string[]} roles - Required roles (single role or array of roles)
 * @param {Object} options - Additional options
 * @returns {function} Middleware function
 */
const authorize = (roles, options = {}) => {
  const {
    failureMessage = 'Forbidden - insufficient permissions',
    allowSuperAdmin = true, // Super admins bypass role checks by default
    cacheResults = true,
    cacheTTL = 300 // 5 minutes
  } = options;
  
  return async (req, res, next) => {
    if (!req.user) {
      return next(new ApiError(401, 'Unauthorized - authentication required'));
    }
    
    try {
      // Super admin bypass if enabled
      if (allowSuperAdmin && req.user.roles.includes('super_admin')) {
        return next();
      }
      
      // Convert single role to array
      const requiredRoles = Array.isArray(roles) ? roles : [roles];
      
      // Try cache first if enabled
      if (cacheResults && config.REDIS_ENABLED && redisClient.isReady) {
        const userId = req.user.id;
        const roleKey = `${userId}:${requiredRoles.join(',')}`;
        const cacheKey = `${ROLE_CHECK_CACHE_PREFIX}${roleKey}`;
        
        const cachedResult = await redisClient.get(cacheKey);
        if (cachedResult !== null) {
          if (cachedResult === '1') {
            return next();
          } else {
            return next(new ApiError(403, failureMessage));
          }
        }
      }
      
      // Check if user has at least one of the required roles
      const userRoles = await roleService.getUserRoles(req.user.id);
      const hasRequiredRole = requiredRoles.some(role => userRoles.includes(role));
      
      // Cache the result if enabled
      if (cacheResults && config.REDIS_ENABLED && redisClient.isReady) {
        const userId = req.user.id;
        const roleKey = `${userId}:${requiredRoles.join(',')}`;
        const cacheKey = `${ROLE_CHECK_CACHE_PREFIX}${roleKey}`;
        
        await redisClient.setWithExpiry(cacheKey, hasRequiredRole ? '1' : '0', cacheTTL);
      }
      
      if (!hasRequiredRole) {
        return next(new ApiError(403, failureMessage));
      }
      
      next();
    } catch (error) {
      console.error('Role authorization error:', error);
      next(new ApiError(500, 'Internal server error during authorization'));
    }
  };
};

/**
 * Permission-based authorization middleware
 * @param {string|string[]} permissions - Required permissions
 * @param {Object} options - Additional options
 * @returns {function} Middleware function
 */
const requirePermission = (permissions, options = {}) => {
  const {
    failureMessage = 'Forbidden - insufficient permissions',
    requireAll = true, // Require all permissions by default
    allowSuperAdmin = true, // Super admins bypass permission checks by default
    cacheResults = true,
    cacheTTL = 300 // 5 minutes
  } = options;
  
  return async (req, res, next) => {
    if (!req.user) {
      return next(new ApiError(401, 'Unauthorized - authentication required'));
    }
    
    try {
      // Super admin bypass if enabled
      if (allowSuperAdmin && req.user.roles.includes('super_admin')) {
        return next();
      }
      
      // Convert single permission to array
      const requiredPermissions = Array.isArray(permissions) ? permissions : [permissions];
      
      // Try cache first if enabled
      if (cacheResults && config.REDIS_ENABLED && redisClient.isReady) {
        const userId = req.user.id;
        const permKey = `${userId}:${requiredPermissions.join(',')}:${requireAll ? 'all' : 'any'}`;
        const cacheKey = `${PERMISSION_CHECK_CACHE_PREFIX}${permKey}`;
        
        const cachedResult = await redisClient.get(cacheKey);
        if (cachedResult !== null) {
          if (cachedResult === '1') {
            return next();
          } else {
            return next(new ApiError(403, failureMessage));
          }
        }
      }
      
      let hasPermission = false;
      
      if (requireAll) {
        // Check if user has ALL the required permissions
        let allPermissionsGranted = true;
        
        for (const permission of requiredPermissions) {
          const hasThisPermission = await roleService.userHasPermission(req.user.id, permission);
          if (!hasThisPermission) {
            allPermissionsGranted = false;
            break;
          }
        }
        
        hasPermission = allPermissionsGranted;
      } else {
        // Check if user has ANY of the required permissions
        for (const permission of requiredPermissions) {
          const hasThisPermission = await roleService.userHasPermission(req.user.id, permission);
          if (hasThisPermission) {
            hasPermission = true;
            break;
          }
        }
      }
      
      // Cache the result if enabled
      if (cacheResults && config.REDIS_ENABLED && redisClient.isReady) {
        const userId = req.user.id;
        const permKey = `${userId}:${requiredPermissions.join(',')}:${requireAll ? 'all' : 'any'}`;
        const cacheKey = `${PERMISSION_CHECK_CACHE_PREFIX}${permKey}`;
        
        await redisClient.setWithExpiry(cacheKey, hasPermission ? '1' : '0', cacheTTL);
      }
      
      if (!hasPermission) {
        const missingPermission = requireAll ? 'all required permissions' : 'any of the required permissions';
        return next(new ApiError(403, `${failureMessage}: missing ${missingPermission}`));
      }
      
      next();
    } catch (error) {
      console.error('Permission authorization error:', error);
      next(new ApiError(500, 'Internal server error during authorization'));
    }
  };
};

/**
 * Super admin only middleware
 * @param {Object} options - Additional options
 * @returns {function} Middleware function
 */
const superAdminOnly = (options = {}) => {
  const { failureMessage = 'Forbidden - requires super admin privileges' } = options;
  
  return (req, res, next) => {
    if (!req.user || !req.user.roles || !req.user.roles.includes('super_admin')) {
      return next(new ApiError(403, failureMessage));
    }
    next();
  };
};

/**
 * Check if user can modify roles middleware
 * @param {Object} options - Additional options
 * @returns {function} Middleware function
 */
const canModifyRole = (options = {}) => {
  const {
    paramSource = 'body',
    paramName = 'roleName',
    failureMessage = 'You don\'t have permission to modify this role',
    allowSuperAdmin = true
  } = options;
  
  return async (req, res, next) => {
    if (!req.user) {
      return next(new ApiError(401, 'Unauthorized - authentication required'));
    }
    
    try {
      const roleName = req[paramSource][paramName];
      
      if (!roleName) {
        return next(new ApiError(400, 'Role name is required'));
      }
      
      // Super admins can modify any role if allowed
      if (allowSuperAdmin && req.user.roles.includes('super_admin')) {
        return next();
      }
      
      // Check if role exists
      const roleExists = await roleService.roleExists(roleName);
      if (!roleExists) {
        return next(new ApiError(404, `Role '${roleName}' not found`));
      }
      
      // Check if user can modify this role
      const canAssign = await roleService.canAssignRole(req.user.id, roleName);
      
      if (!canAssign) {
        return next(new ApiError(403, `${failureMessage}: '${roleName}'`));
      }
      
      next();
    } catch (error) {
      console.error('Role modification check error:', error);
      next(new ApiError(500, 'Internal server error during role validation'));
    }
  };
};

/**
 * Resource ownership middleware
 * Checks if the user owns or has access to a resource
 * @param {Function} getResourceOwnerId - Function to extract resource owner ID from request
 * @param {Object} options - Additional options
 * @returns {function} Middleware function
 */
const checkResourceOwnership = (getResourceOwnerId, options = {}) => {
  const {
    failureMessage = 'You don\'t have permission to access this resource',
    allowAdmins = true,
    allowModerators = false,
    requiredPermission = null
  } = options;
  
  return async (req, res, next) => {
    if (!req.user) {
      return next(new ApiError(401, 'Unauthorized - authentication required'));
    }
    
    try {
      // Admins bypass ownership checks if allowed
      if (allowAdmins && req.user.roles.includes('admin')) {
        return next();
      }
      
      // Super admins always bypass ownership checks
      if (req.user.roles.includes('super_admin')) {
        return next();
      }
      
      // Moderators bypass if allowed
      if (allowModerators && req.user.roles.includes('moderator')) {
        return next();
      }
      
      // Get the resource owner ID
      const resourceOwnerId = await getResourceOwnerId(req);
      
      // If no resource owner is found, handle appropriately
      if (resourceOwnerId === null || resourceOwnerId === undefined) {
        return next(new ApiError(404, 'Resource not found'));
      }
      
      // Check if the user owns the resource
      const isOwner = String(resourceOwnerId) === String(req.user.id);
      
      if (isOwner) {
        return next();
      }
      
      // If the user is not the owner but a specific permission allows access
      if (requiredPermission) {
        const hasPermission = await roleService.userHasPermission(req.user.id, requiredPermission);
        if (hasPermission) {
          return next();
        }
      }
      
      // If all checks fail, the user doesn't have access
      return next(new ApiError(403, failureMessage));
    } catch (error) {
      console.error('Resource ownership check error:', error);
      next(new ApiError(500, 'Internal server error during resource ownership check'));
    }
  };
};

/**
 * Clear permission and role check caches for a user
 * @param {string|number} userId - User ID
 * @returns {Promise<void>}
 */
const clearUserAuthCache = async (userId) => {
  if (!config.REDIS_ENABLED || !redisClient.isReady) {
    return;
  }
  
  try {
    // Get all cache keys for this user
    const permKeys = await redisClient.keys(`${PERMISSION_CHECK_CACHE_PREFIX}${userId}:*`);
    const roleKeys = await redisClient.keys(`${ROLE_CHECK_CACHE_PREFIX}${userId}:*`);
    
    // Delete all keys
    const allKeys = [...permKeys, ...roleKeys];
    if (allKeys.length > 0) {
      await redisClient.del(allKeys);
      console.log(`Cleared ${allKeys.length} auth cache entries for user ${userId}`);
    }
  } catch (error) {
    console.error(`Failed to clear auth cache for user ${userId}:`, error);
  }
};

/**
 * Middleware factory to create middleware that checks access based on request parameters
 * @param {Object} rules - Object mapping parameter values to required roles or permissions
 * @param {string} paramName - Name of the parameter to check against rules
 * @param {string} paramLocation - Where to find the parameter (body, params, query)
 * @returns {function} Middleware function
 */
const dynamicAccessControl = (rules, paramName, paramLocation = 'params') => {
  return async (req, res, next) => {
    if (!req.user) {
      return next(new ApiError(401, 'Unauthorized - authentication required'));
    }
    
    try {
      const paramValue = req[paramLocation][paramName];
      
      if (!paramValue) {
        return next(new ApiError(400, `Required parameter ${paramName} is missing`));
      }
      
      // Get the rule for this parameter value
      const rule = rules[paramValue];
      
      // If no rule exists for this value, deny access
      if (!rule) {
        return next(new ApiError(403, 'Access denied to this resource'));
      }
      
      // Super admins always have access
      if (req.user.roles.includes('super_admin')) {
        return next();
      }
      
      // Check if rule specifies roles
      if (rule.roles) {
        const requiredRoles = Array.isArray(rule.roles) ? rule.roles : [rule.roles];
        const userRoles = await roleService.getUserRoles(req.user.id);
        
        if (requiredRoles.some(role => userRoles.includes(role))) {
          return next();
        }
      }
      
      // Check if rule specifies permissions
      if (rule.permissions) {
        const requiredPermissions = Array.isArray(rule.permissions) ? rule.permissions : [rule.permissions];
        
        // Check if user has at least one of the required permissions
        for (const permission of requiredPermissions) {
          const hasPermission = await roleService.userHasPermission(req.user.id, permission);
          if (hasPermission) {
            return next();
          }
        }
      }
      
      // If both role and permission checks fail, deny access
      return next(new ApiError(403, 'You don\'t have permission to access this resource'));
    } catch (error) {
      console.error('Dynamic access control error:', error);
      next(new ApiError(500, 'Internal server error during access control check'));
    }
  };
};

/**
 * Grant temporary elevated permissions
 * @param {string|string[]} permissions - Permissions to grant temporarily
 * @returns {function} Middleware function
 */
const withElevatedPermissions = (permissions) => {
  const permissionsArray = Array.isArray(permissions) ? permissions : [permissions];
  
  return (req, res, next) => {
    if (!req.user) {
      return next(new ApiError(401, 'Unauthorized - authentication required'));
    }
    
    // Store original permissions check function
    const originalHasPermission = req.user.hasPermission;
    
    // Override user's hasPermission function to include elevated permissions
    req.user.hasPermission = async (permission) => {
      // Check if this is one of the temporarily granted permissions
      if (permissionsArray.includes(permission)) {
        return true;
      }
      
      // Otherwise, fall back to the original check
      if (originalHasPermission) {
        return await originalHasPermission(permission);
      }
      
      // If no original function, use the service
      return await roleService.userHasPermission(req.user.id, permission);
    };
    
    // Attach cleanup function to response
    const originalEnd = res.end;
    res.end = function(...args) {
      // Restore original function
      if (req.user) {
        req.user.hasPermission = originalHasPermission;
      }
      
      // Call original end function
      return originalEnd.apply(this, args);
    };
    
    next();
  };
};

module.exports = {
  authorize,
  requirePermission,
  superAdminOnly,
  canModifyRole,
  checkResourceOwnership,
  clearUserAuthCache,
  dynamicAccessControl,
  withElevatedPermissions
};