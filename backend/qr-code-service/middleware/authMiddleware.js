const jwt = require('jsonwebtoken');
const config = require('../config');
const { ApiError } = require('../utils/apiError');
const axios = require('axios');

/**
 * Middleware to authenticate JWT tokens
 */
const authMiddleware = async (req, res, next) => {
  try {
    // 1. Get the token from the Authorization header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new ApiError(401, 'No token provided or invalid format');
    }
    const token = authHeader.split(' ')[1];
    if (!token) {
      throw new ApiError(401, 'No token provided');
    }
    
    // 2. Verify the token
    try {
      const decoded = jwt.verify(token, config.JWT_SECRET);
      
      // 3. Set the user object on the request
      req.user = {
        id: decoded.id,
        email: decoded.email,
        roles: decoded.roles || []
      };
      next();
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        throw new ApiError(401, 'Token expired');
      } else {
        throw new ApiError(401, 'Invalid token');
      }
    }
  } catch (error) {
    next(error);
  }
};

/**
 * Middleware to check if user has required role(s)
 * @param {string|string[]} requiredRoles - Role or array of roles required
 */
const checkRole = (requiredRoles) => {
  return async (req, res, next) => {
    try {
      // Ensure user is authenticated first
      if (!req.user) {
        throw new ApiError(401, 'Authentication required');
      }
      
      // If no specific roles required, proceed
      if (!requiredRoles || (Array.isArray(requiredRoles) && requiredRoles.length === 0)) {
        return next();
      }
      
      // Convert to array if string is provided
      const roles = Array.isArray(requiredRoles) ? requiredRoles : [requiredRoles];
      
      // Check if user has at least one of the required roles
      const hasRequiredRole = req.user.roles.some(role => roles.includes(role));
      
      // Special case for event-specific roles
      if (
        !hasRequiredRole &&
        (roles.includes('event-owner') || roles.includes('event-staff')) &&
        req.params.eventId
      ) {
        // Check if we have PostgreSQL access to verify event permissions locally
        if (req.db && req.db.models && req.db.models.Event) {
          try {
            // Try to check permissions in our local database first
            // This example assumes you have a user_events join table or similar
            // You'll need to adjust this based on your actual database schema
            const userEvent = await req.db.sequelize.query(
              `SELECT role FROM user_events WHERE user_id = :userId AND event_id = :eventId`,
              {
                replacements: { 
                  userId: req.user.id,
                  eventId: req.params.eventId 
                },
                type: req.db.sequelize.QueryTypes.SELECT
              }
            );
            
            if (userEvent && userEvent.length > 0) {
              const eventRoles = userEvent.map(ue => ue.role);
              if (eventRoles.some(role => roles.includes(role))) {
                return next();
              }
            }
          } catch (dbError) {
            req.logger.error(`Error checking local event permissions: ${dbError.message}`);
            // Continue to external service check if local check fails
          }
        }
        
        // Check with the User Service if the user has the required role for this event
        try {
          const response = await axios.get(
            `${config.USER_SERVICE_URL}/api/v1/users/${req.user.id}/events/${req.params.eventId}/roles`,
            {
              headers: {
                'Authorization': req.headers.authorization
              }
            }
          );
          
          if (
            response.data &&
            response.data.roles &&
            response.data.roles.some(role => roles.includes(role))
          ) {
            return next();
          }
        } catch (error) {
          req.logger.error(`Error checking event-specific roles: ${error.message}`);
          // Continue with normal role checking
        }
      }
      
      if (!hasRequiredRole) {
        throw new ApiError(403, 'Insufficient permissions');
      }
      
      next();
    } catch (error) {
      next(error);
    }
  };
};

module.exports = {
  authMiddleware,
  checkRole
};