// // // src/middleware/authMiddleware.js
// // /**
// //  * This is a placeholder for the auth middleware that will be implemented
// //  * when integrating with the auth microservice.
// //  */

// // /**
// //  * Middleware to verify authentication with auth microservice
// //  */
// // const verifyAuth = () => {
// //     return (req, res, next) => {
// //       // TODO: Implement integration with auth microservice
// //       // For now, just pass through
// //       next();
// //     };
// //   };
  
// //   /**
// //    * Middleware to verify admin privileges
// //    */
// //   const verifyAdmin = () => {
// //     return (req, res, next) => {
// //       // TODO: Implement admin check with auth microservice
// //       // For now, just pass through
// //       next();
// //     };
// //   };
  
// //   module.exports = {
// //     verifyAuth,
// //     verifyAdmin
// //   };

// // middleware/authMiddleware.js

// const jwt = require('jsonwebtoken');
// const { UnauthorizedError, ForbiddenError } = require('../errors');
// const requestContext = require('../utils/RequestContext');

// // Get JWT secret from environment variable
// const JWT_SECRET = process.env.JWT_SECRET;

// function extractToken(req) {
//   const authHeader = req.headers.authorization;
//   const queryToken = req.query.bearer_token;
  
//   if (authHeader && authHeader.startsWith('Bearer ')) {
//     return authHeader.split(' ')[1];
//   } else if (queryToken) {
//     return queryToken;
//   }
  
//   return null;
// }

// function decodeAndVerifyToken(token) {
//   try {
//     return jwt.verify(token, JWT_SECRET);
//   } catch (error) {
//     if (error.name === 'TokenExpiredError') {
//       throw new UnauthorizedError('Token has expired');
//     } else {
//       throw new UnauthorizedError('Invalid token');
//     }
//   }
// }

// const verifyAuth = () => {
//   return async (req, res, next) => {
//     try {
//       if (process.env.NODE_ENV === 'test') {
//         // For testing, we'll continue using the mock token
//         req.user = {
//           id: 'mock-user-id',
//           email: 'mock-user@example.com',
//           role: 'admin',
//           organizationId: req.params?.organizationId ?? 'mock-org-id'
//         };
//         return next();
//       }
      
//       const token = extractToken(req);
      
//       if (!token) {
//         return next(new UnauthorizedError('Authentication required'));
//       }
      
//       // Verify the token locally
//       const decodedToken = decodeAndVerifyToken(token);
      
//       // Extract user information from the token
//       const user = {
//         id: decodedToken.sub,
//         email: decodedToken.email,
//         role: decodedToken.role || 'user',
//         organizationId: decodedToken.organizationId,
//         permissions: decodedToken.permissions || []
//       };
      
//       // Set the user in the request and context
//       req.user = user;
//       requestContext.setUser(user);
      
//       next();
//     } catch (error) {
//       next(error);
//     }
//   };
// };

// const verifyAdmin = () => {
//   return (req, res, next) => {
//     if (!req.user) {
//       return next(new UnauthorizedError('Authentication required'));
//     }
    
//     // Check if user has admin or owner role
//     if (req.user.role !== 'admin' && req.user.role !== 'owner') {
//       return next(new ForbiddenError('Admin access required'));
//     }
    
//     next();
//   };
// };

// const verifyPermission = (permission) => {
//   return (req, res, next) => {
//     if (!req.user) {
//       return next(new UnauthorizedError('Authentication required'));
//     }
    
//     // Check if user has the required permission
//     if (req.user.role === 'admin' || req.user.role === 'owner') {
//       // Admins and owners have all permissions
//       return next();
//     }
    
//     if (!req.user.permissions || !req.user.permissions.includes(permission)) {
//       return next(new ForbiddenError(`Permission '${permission}' required`));
//     }
    
//     next();
//   };
// };

// module.exports = {
//   verifyAuth,
//   verifyAdmin,
//   verifyPermission
// };

const jwt = require('jsonwebtoken');
const { UnauthorizedError, ForbiddenError } = require('../errors');
const requestContext = require('../utils/RequestContext');
const logger = require('../utils/logger');

// Get JWT secret from environment variable
const JWT_SECRET = process.env.JWT_SECRET;

function extractToken(req) {
  const authHeader = req.headers.authorization;
  
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.split(' ')[1];
  }
  
  return null;
}

const verifyAuth = () => {
  return async (req, res, next) => {
    try {
      if (process.env.NODE_ENV === 'test') {
        // For testing, we'll continue using the mock token
        req.user = {
          id: 'mock-user-id',
          email: 'mock-user@example.com',
          role: 'admin',
          organizationId: req.params?.organizationId ?? 'mock-org-id'
        };
        return next();
      }
      
      const token = extractToken(req);
      
      if (!token) {
        return next(new UnauthorizedError('Authentication required'));
      }
      
      // Verify the token locally
      let decodedToken;
      try {
        decodedToken = jwt.verify(token, JWT_SECRET);
      } catch (error) {
        if (error.name === 'TokenExpiredError') {
          return next(new UnauthorizedError('Token has expired'));
        } else if (error.name === 'JsonWebTokenError') {
          return next(new UnauthorizedError(`Invalid token: ${error.message}`));
        } else {
          logger.error('JWT Verification error:', error);
          return next(new UnauthorizedError('Authentication failed'));
        }
      }
      
      // Extract user information from the token
      const user = {
        id: decodedToken.sub, // Auth service uses 'sub' for user ID
        email: decodedToken.email,
        organizationId: decodedToken.organizationId,
        permissions: decodedToken.permissions || []
      };
      
      // Extract role information
      if (decodedToken.roles && Array.isArray(decodedToken.roles)) {
        // If roles is an array of objects
        if (typeof decodedToken.roles[0] === 'object') {
          user.roles = decodedToken.roles.map(r => r.name || r);
        } else {
          user.roles = decodedToken.roles;
        }
        
        // For compatibility with your existing code
        if (user.roles.includes('admin') || user.roles.includes('owner')) {
          user.role = 'admin';
        } else {
          user.role = user.roles[0] || 'user';
        }
      } else {
        user.role = 'user';
        user.roles = ['user'];
      }
      
      // Set the user in the request and context
      req.user = user;
      requestContext.setUser(user);
      
      if (req.params.organizationId) {
        requestContext.setOrganizationId(req.params.organizationId);
      } else if (user.organizationId) {
        requestContext.setOrganizationId(user.organizationId);
      }
      
      next();
    } catch (error) {
      logger.error('Authentication error:', error);
      next(new UnauthorizedError('Authentication failed'));
    }
  };
};

const verifyAdmin = () => {
  return (req, res, next) => {
    if (!req.user) {
      return next(new UnauthorizedError('Authentication required'));
    }
    
    // Check if user has admin or owner role
    if (req.user.role === 'admin' || 
        (req.user.roles && (req.user.roles.includes('admin') || req.user.roles.includes('owner')))) {
      return next();
    }
    
    return next(new ForbiddenError('Admin access required'));
  };
};

/**
 * Middleware to verify if a user has specific permission
 * @param {string|string[]} permissions - Single permission or array of permissions
 * @param {Object} options - Options for permission verification
 * @param {boolean} options.requireAll - If true, user must have all permissions, otherwise any one is sufficient
 */
const verifyPermission = (permissions, options = {}) => {
  const permissionList = Array.isArray(permissions) ? permissions : [permissions];
  const { requireAll = false } = options;
  
  return (req, res, next) => {
    if (!req.user) {
      return next(new UnauthorizedError('Authentication required'));
    }
    
    // Admin or owner role bypasses permission checks
    if (req.user.role === 'admin' || 
        (req.user.roles && (req.user.roles.includes('admin') || req.user.roles.includes('owner')))) {
      return next();
    }
    
    // Check if user has all required permissions (AND logic)
    if (requireAll) {
      const hasAllPermissions = permissionList.every(permission => 
        req.user.permissions && req.user.permissions.includes(permission)
      );
      
      if (hasAllPermissions) {
        return next();
      }
    } 
    // Check if user has any of the required permissions (OR logic)
    else {
      const hasAnyPermission = permissionList.some(permission => 
        req.user.permissions && req.user.permissions.includes(permission)
      );
      
      if (hasAnyPermission) {
        return next();
      }
    }
    
    // If we get here, the user doesn't have the required permissions
    return next(new ForbiddenError(`Permission denied. Required: ${permissionList.join(', ')}`));
  };
};


module.exports = {
  verifyAuth,
  verifyAdmin,
  verifyPermission
};