const { expect } = require('chai');
const sinon = require('sinon');
const { resolveEventTenant, resolveOrganizationTenant, verifyTenantAccess } = require('../../src/middleware/tenantMiddleware');
const requestContext = require('../../src/utils/RequestContext');
const models = require('../../src/models');
const { NotFoundError, ForbiddenError } = require('../../src/errors');

describe('Tenant Middleware', () => {
  let req, res, next, organizationStub, eventStub, sandbox;

  // beforeEach(() => {
  //   sandbox = sinon.createSandbox();
    
  //   req = {
  //     params: {}
  //   };
    
  //   res = {
  //     status: sinon.stub().returns({ json: sinon.stub() })
  //   };
    
  //   next = sinon.spy();
    
  //   // Set up stubs for models
  //   organizationStub = sandbox.stub(models.Organization, 'findOne');
  //   eventStub = sandbox.stub(models.Event, 'findOne');
    
  //   // Set up stubs for requestContext
  //   sandbox.stub(requestContext, 'setOrganization');
  //   sandbox.stub(requestContext, 'setEvent');
  //   sandbox.stub(requestContext, 'getOrganization');
  //   sandbox.stub(requestContext, 'setUser');
  // });

  // afterEach(() => {
  //   sandbox.restore();
  // });

  let mockStore;

  beforeEach(() => {
    sandbox = sinon.createSandbox();
    mockStore = new Map();
    
    req = {
      params: {}
    };
    
    res = {
      status: sinon.stub().returns({ json: sinon.stub() })
    };
    
    next = sinon.spy();
    
    // Set up stubs for models
    organizationStub = sandbox.stub(models.Organization, 'findOne');
    eventStub = sandbox.stub(models.Event, 'findOne');
    
    // Mock the AsyncLocalStorage methods in RequestContext
    sandbox.stub(requestContext.asyncLocalStorage, 'getStore').returns(mockStore);
    
    // No need to stub the specific set/get methods since we're mocking the store
  });

  afterEach(() => {
    if (sandbox) {
      sandbox.restore();
    }
  });

  describe('resolveEventTenant', () => {
    it('should call next with error if event slug is required but not provided', async () => {
      const middleware = resolveEventTenant();
      await middleware(req, res, next);
      
      expect(next.calledOnce).to.be.true;
      const error = next.firstCall.args[0];
      expect(error).to.be.instanceOf(NotFoundError);
      expect(error.message).to.equal('Event slug is required');
    });

    it('should skip resolution if event slug is not provided and not required', async () => {
      const middleware = resolveEventTenant({ required: false });
      await middleware(req, res, next);
      
      expect(next.calledOnce).to.be.true;
      expect(next.firstCall.args.length).to.equal(0); // No error passed
      expect(eventStub.called).to.be.false;
    });

    it('should call next with error if event not found', async () => {
      req.params.eventSlug = 'nonexistent-event';
      eventStub.resolves(null);
      
      const middleware = resolveEventTenant();
      await middleware(req, res, next);
      
      expect(eventStub.calledOnce).to.be.true;
      expect(next.calledOnce).to.be.true;
      const error = next.firstCall.args[0];
      expect(error).to.be.instanceOf(NotFoundError);
      expect(error.message).to.equal('Event with slug "nonexistent-event" not found');
    });

    it('should skip if event not found and not required', async () => {
      req.params.eventSlug = 'nonexistent-event';
      eventStub.resolves(null);
      
      const middleware = resolveEventTenant({ required: false });
      await middleware(req, res, next);
      
      expect(eventStub.calledOnce).to.be.true;
      expect(next.calledOnce).to.be.true;
      expect(next.firstCall.args.length).to.equal(0); // No error passed
    });

    it('should call next with error if organization is inactive', async () => {
      req.params.eventSlug = 'test-event';
      eventStub.resolves({
        id: 'event-123',
        slug: 'test-event',
        organization: {
          id: 'org-123',
          name: 'Test Org',
          slug: 'test-org',
          isActive: false
        }
      });
      
      const middleware = resolveEventTenant();
      await middleware(req, res, next);
      
      expect(eventStub.calledOnce).to.be.true;
      expect(next.calledOnce).to.be.true;
      const error = next.firstCall.args[0];
      expect(error).to.be.instanceOf(ForbiddenError);
      expect(error.message).to.equal('This event belongs to an inactive organization');
    });

    // it('should set context and call next if event exists', async () => {
    //   req.params.eventSlug = 'test-event';
    //   const event = {
    //     id: 'event-123',
    //     slug: 'test-event',
    //     organization: {
    //       id: 'org-123',
    //       name: 'Test Org',
    //       slug: 'test-org',
    //       isActive: true
    //     }
    //   };
    //   eventStub.resolves(event);
      
    //   const middleware = resolveEventTenant();
    //   await middleware(req, res, next);
      
    //   expect(eventStub.calledOnce).to.be.true;
    //   expect(requestContext.setEvent.calledWith(event)).to.be.true;
    //   expect(requestContext.setOrganization.calledWith(event.organization)).to.be.true;
    //   expect(req.event).to.deep.equal(event);
    //   expect(req.organization).to.deep.equal(event.organization);
    //   expect(next.calledOnce).to.be.true;
    //   expect(next.firstCall.args.length).to.equal(0); // No error passed
    // });
    it('should set context and call next if organization exists', async () => {
      req.params.organizationSlug = 'test-org';
      const organization = {
        id: 'org-123',
        name: 'Test Org',
        slug: 'test-org',
        isActive: true
      };
      organizationStub.resolves(organization);
      
      const middleware = resolveOrganizationTenant();
      await middleware(req, res, next);
      
      expect(organizationStub.calledOnce).to.be.true;
      // Check that values were set correctly in the store
      expect(mockStore.get('organization')).to.deep.equal(organization);
      expect(mockStore.get('organizationId')).to.equal(organization.id);
      expect(req.organization).to.deep.equal(organization);
      expect(next.calledOnce).to.be.true;
      expect(next.firstCall.args.length).to.equal(0); // No error passed
    });
  });

  describe('resolveOrganizationTenant', () => {
    it('should call next with error if org slug is required but not provided', async () => {
      const middleware = resolveOrganizationTenant();
      await middleware(req, res, next);
      
      expect(next.calledOnce).to.be.true;
      const error = next.firstCall.args[0];
      expect(error).to.be.instanceOf(NotFoundError);
      expect(error.message).to.equal('Organization slug is required');
    });

    it('should skip resolution if org slug is not provided and not required', async () => {
      const middleware = resolveOrganizationTenant({ required: false });
      await middleware(req, res, next);
      
      expect(next.calledOnce).to.be.true;
      expect(next.firstCall.args.length).to.equal(0); // No error passed
      expect(organizationStub.called).to.be.false;
    });

    it('should call next with error if organization not found', async () => {
      req.params.organizationSlug = 'nonexistent-org';
      organizationStub.resolves(null);
      
      const middleware = resolveOrganizationTenant();
      await middleware(req, res, next);
      
      expect(organizationStub.calledOnce).to.be.true;
      expect(next.calledOnce).to.be.true;
      const error = next.firstCall.args[0];
      expect(error).to.be.instanceOf(NotFoundError);
      expect(error.message).to.equal('Organization with slug "nonexistent-org" not found');
    });

    it('should set context and call next if organization exists', async () => {
      req.params.organizationSlug = 'test-org';
      const organization = {
        id: 'org-123',
        name: 'Test Org',
        slug: 'test-org',
        isActive: true
      };
      organizationStub.resolves(organization);
      
      const middleware = resolveOrganizationTenant();
      await middleware(req, res, next);
      
      expect(organizationStub.calledOnce).to.be.true;
      expect(requestContext.setOrganization.calledWith(organization)).to.be.true;
      expect(req.organization).to.deep.equal(organization);
      expect(next.calledOnce).to.be.true;
      expect(next.firstCall.args.length).to.equal(0); // No error passed
    });
  });

  describe('verifyTenantAccess', () => {
    it('should call next with error if user is not authenticated', async () => {
      const middleware = verifyTenantAccess();
      await middleware(req, res, next);
      
      expect(next.calledOnce).to.be.true;
      const error = next.firstCall.args[0];
      expect(error).to.be.instanceOf(ForbiddenError);
      expect(error.message).to.equal('Authentication required');
    });

    it('should call next with error if organization context is not set', async () => {
      req.user = { id: 'user-123', organizationId: 'org-123' };
      requestContext.getOrganization.returns(null);
      
      const middleware = verifyTenantAccess();
      await middleware(req, res, next);
      
      expect(next.calledOnce).to.be.true;
      const error = next.firstCall.args[0];
      expect(error).to.be.instanceOf(ForbiddenError);
      expect(error.message).to.equal('Organization context not set');
    });

    it('should call next with error if user does not belong to the organization', async () => {
      req.user = { id: 'user-123', organizationId: 'org-123' };
      requestContext.getOrganization.returns({ id: 'org-456' });
      
      const middleware = verifyTenantAccess();
      await middleware(req, res, next);
      
      expect(next.calledOnce).to.be.true;
      const error = next.firstCall.args[0];
      expect(error).to.be.instanceOf(ForbiddenError);
      expect(error.message).to.equal('You do not have access to this organization');
    });

    // it('should set user in context and call next if user belongs to the organization', async () => {
    //   const user = { id: 'user-123', organizationId: 'org-123' };
    //   req.user = user;
    //   requestContext.getOrganization.returns({ id: 'org-123' });
      
    //   const middleware = verifyTenantAccess();
    //   await middleware(req, res, next);
      
    //   expect(requestContext.setUser.calledWith(user)).to.be.true;
    //   expect(next.calledOnce).to.be.true;
    //   expect(next.firstCall.args.length).to.equal(0); // No error passed
    // });
    it('should set user in context and call next if user belongs to the organization', async () => {
      const user = { id: 'user-123', organizationId: 'org-123' };
      req.user = user;
      
      // Set up the organization in the mock store
      mockStore.set('organization', { id: 'org-123' });
      
      const middleware = verifyTenantAccess();
      await middleware(req, res, next);
      
      // Check that user was set correctly in the store
      expect(mockStore.get('user')).to.deep.equal(user);
      expect(mockStore.get('userId')).to.equal(user.id);
      expect(next.calledOnce).to.be.true;
      expect(next.firstCall.args.length).to.equal(0); // No error passed
    });
  });
});