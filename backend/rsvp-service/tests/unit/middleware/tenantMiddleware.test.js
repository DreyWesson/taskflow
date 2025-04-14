const {
    resolveEventTenant,
    resolveOrganizationTenant,
    verifyTenantAccess
  } = require('../../../src/middleware/tenantMiddleware');
  const requestContext = require('../../../src/utils/RequestContext');
  const { NotFoundError, ForbiddenError } = require('../../../src/errors');
  const models = require('../../../src/models');
  
  jest.mock('../../../src/utils/RequestContext', () => ({
    setOrganization: jest.fn(),
    setEvent: jest.fn(),
    getOrganization: jest.fn(),
    setUser: jest.fn()
  }));
  
  jest.mock('../../../src/models', () => ({
    Event: {
      findOne: jest.fn()
    },
    Organization: {
      findOne: jest.fn()
    }
  }));
  
  describe('tenantMiddleware', () => {
    let req, res, next;
    
    beforeEach(() => {
      req = {
        params: {}
      };
      res = {};
      next = jest.fn();
      
      jest.clearAllMocks();
    });
  
    describe('resolveEventTenant', () => {
      it('should resolve event and set in context', async () => {
        const eventSlug = 'test-event';
        const event = {
          id: 'event-123',
          slug: eventSlug,
          organization: {
            id: 'org-123',
            name: 'Test Org',
            isActive: true
          }
        };
        
        req.params.eventSlug = eventSlug;
        models.Event.findOne.mockResolvedValue(event);
        
        await resolveEventTenant()(req, res, next);
        
        expect(models.Event.findOne).toHaveBeenCalledWith({
          where: { slug: eventSlug },
          include: [{
            model: models.Organization,
            as: 'organization',
            attributes: ['id', 'name', 'slug', 'isActive']
          }]
        });
        expect(requestContext.setEvent).toHaveBeenCalledWith(event);
        expect(requestContext.setOrganization).toHaveBeenCalledWith(event.organization);
        expect(req.event).toBe(event);
        expect(req.organization).toBe(event.organization);
        expect(next).toHaveBeenCalledWith();
      });
  
      it('should throw NotFoundError for non-existent event', async () => {
        req.params.eventSlug = 'non-existent';
        models.Event.findOne.mockResolvedValue(null);
        
        await resolveEventTenant()(req, res, next);
        
        expect(next).toHaveBeenCalledWith(expect.any(NotFoundError));
        expect(requestContext.setEvent).not.toHaveBeenCalled();
      });
  
      it('should throw ForbiddenError for inactive organization', async () => {
        const eventSlug = 'test-event';
        const event = {
          id: 'event-123',
          slug: eventSlug,
          organization: {
            id: 'org-123',
            name: 'Test Org',
            isActive: false // Inactive
          }
        };
        
        req.params.eventSlug = eventSlug;
        models.Event.findOne.mockResolvedValue(event);
        
        await resolveEventTenant()(req, res, next);
        
        expect(next).toHaveBeenCalledWith(expect.any(ForbiddenError));
        expect(requestContext.setEvent).not.toHaveBeenCalled();
      });
  
      it('should skip if eventSlug is not required and not provided', async () => {
        // No eventSlug in req.params
        
        await resolveEventTenant({ required: false })(req, res, next);
        
        expect(models.Event.findOne).not.toHaveBeenCalled();
        expect(next).toHaveBeenCalledWith();
      });
    });
  
    describe('resolveOrganizationTenant', () => {
      it('should resolve organization and set in context', async () => {
        const orgSlug = 'test-org';
        const organization = {
          id: 'org-123',
          slug: orgSlug,
          name: 'Test Organization',
          isActive: true
        };
        
        req.params.organizationSlug = orgSlug;
        models.Organization.findOne.mockResolvedValue(organization);
        
        await resolveOrganizationTenant()(req, res, next);
        
        expect(models.Organization.findOne).toHaveBeenCalledWith({
          where: { 
            slug: orgSlug,
            isActive: true
          }
        });
        expect(requestContext.setOrganization).toHaveBeenCalledWith(organization);
        expect(req.organization).toBe(organization);
        expect(next).toHaveBeenCalledWith();
      });
  
      it('should throw NotFoundError for non-existent organization', async () => {
        req.params.organizationSlug = 'non-existent';
        models.Organization.findOne.mockResolvedValue(null);
        
        await resolveOrganizationTenant()(req, res, next);
        
        expect(next).toHaveBeenCalledWith(expect.any(NotFoundError));
        expect(requestContext.setOrganization).not.toHaveBeenCalled();
      });
  
      it('should skip if organizationSlug is not required and not provided', async () => {
        // No organizationSlug in req.params
        
        await resolveOrganizationTenant({ required: false })(req, res, next);
        
        expect(models.Organization.findOne).not.toHaveBeenCalled();
        expect(next).toHaveBeenCalledWith();
      });
    });
  
    describe('verifyTenantAccess', () => {
      it('should allow access when user belongs to organization', () => {
        const user = {
          id: 'user-123',
          organizationId: 'org-123'
        };
        const organization = {
          id: 'org-123',
          name: 'Test Organization'
        };
        
        req.user = user;
        requestContext.getOrganization.mockReturnValue(organization);
        
        verifyTenantAccess()(req, res, next);
        
        expect(requestContext.setUser).toHaveBeenCalledWith(user);
        expect(next).toHaveBeenCalledWith();
      });
  
      it('should throw ForbiddenError when user not authenticated', () => {
        // No user in req
        requestContext.getOrganization.mockReturnValue({ id: 'org-123' });
        
        verifyTenantAccess()(req, res, next);
        
        expect(next).toHaveBeenCalledWith(expect.any(ForbiddenError));
        expect(next.mock.calls[0][0].message).toContain('Authentication required');
      });
  
      it('should throw ForbiddenError when organization context not set', () => {
        req.user = { id: 'user-123' };
        requestContext.getOrganization.mockReturnValue(null);
        
        verifyTenantAccess()(req, res, next);
        
        expect(next).toHaveBeenCalledWith(expect.any(ForbiddenError));
        expect(next.mock.calls[0][0].message).toContain('Organization context not set');
      });
  
      it('should throw ForbiddenError when user does not belong to organization', () => {
        const user = {
          id: 'user-123',
          organizationId: 'user-org-id'
        };
        const organization = {
          id: 'different-org-id',
          name: 'Different Organization'
        };
        
        req.user = user;
        requestContext.getOrganization.mockReturnValue(organization);
        
        verifyTenantAccess()(req, res, next);
        
        expect(next).toHaveBeenCalledWith(expect.any(ForbiddenError));
        expect(next.mock.calls[0][0].message).toContain('do not have access');
      });
    });
  });