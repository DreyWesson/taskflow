const requestContext = require('../utils/RequestContext');
const { models } = require('../models');
const { NotFoundError, ForbiddenError } = require('../errors');

/**
 * Middleware to resolve tenant information from event slug
 * 
 * @param {Object} options - Configuration options
 * @param {boolean} options.required - Whether the event is required (default: true)
 * @returns {Function} Express middleware function
 */
function resolveEventTenant(options = { required: true }) {
  return async (req, res, next) => {
    try {
      const eventSlug = req.params.eventSlug;
      
      if (!eventSlug && options.required) {
        throw new NotFoundError('Event slug is required');
      }

      if (!eventSlug) {
        return next();
      }

      // Find the event by slug
      const event = await models.Event.findOne({
        where: { slug: eventSlug },
        include: [{
          model: models.Organization,
          as: 'organization',
          attributes: ['id', 'name', 'slug', 'isActive']
        }]
      });

      if (!event && options.required) {
        throw new NotFoundError(`Event with slug "${eventSlug}" not found`);
      }

      if (!event) {
        return next();
      }

      // Check if organization is active
      if (!event.organization.isActive) {
        throw new ForbiddenError('This event belongs to an inactive organization');
      }

      // Store in request context
      requestContext.setEvent(event);
      requestContext.setOrganization(event.organization);
      
      // Also store in request object for convenience
      req.event = event;
      req.organization = event.organization;

      next();
    } catch (error) {
      next(error);
    }
  };
}

/**
 * Middleware to resolve tenant information from organization slug
 * 
 * @param {Object} options - Configuration options
 * @param {boolean} options.required - Whether the organization is required (default: true)
 * @returns {Function} Express middleware function
 */
function resolveOrganizationTenant(options = { required: true }) {
  return async (req, res, next) => {
    try {
      const orgSlug = req.params.organizationSlug;
      
      if (!orgSlug && options.required) {
        throw new NotFoundError('Organization slug is required');
      }

      if (!orgSlug) {
        return next();
      }

      // Find the organization by slug
      const organization = await models.Organization.findOne({
        where: { 
          slug: orgSlug,
          isActive: true
        }
      });

      if (!organization && options.required) {
        throw new NotFoundError(`Organization with slug "${orgSlug}" not found`);
      }

      if (!organization) {
        return next();
      }

      // Store in request context
      requestContext.setOrganization(organization);
      
      // Also store in request object for convenience
      req.organization = organization;

      next();
    } catch (error) {
      next(error);
    }
  };
}

/**
 * Middleware to verify tenant access based on organizationId in JWT
 * This should be used after auth middleware that sets req.user
 */
function verifyTenantAccess() {
  return (req, res, next) => {
    try {
      const user = req.user;
      const organization = requestContext.getOrganization();
      
      if (!user) {
        throw new ForbiddenError('Authentication required');
      }
      
      if (!organization) {
        throw new ForbiddenError('Organization context not set');
      }
      
      // Check if user belongs to the current organization
      if (user.organizationId !== organization.id) {
        throw new ForbiddenError('You do not have access to this organization');
      }
      
      // Store user in request context
      requestContext.setUser(user);
      
      next();
    } catch (error) {
      next(error);
    }
  };
}

module.exports = {
  resolveEventTenant,
  resolveOrganizationTenant,
  verifyTenantAccess
};