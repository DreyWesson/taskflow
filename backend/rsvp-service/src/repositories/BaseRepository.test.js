const { expect } = require('chai');
const sinon = require('sinon');
const BaseRepository = require('../../src/repositories/BaseRepository');
const requestContext = require('../../src/utils/RequestContext');
const { NotFoundError } = require('../../src/errors');

describe('BaseRepository', () => {
  let repository, mockModel, sandbox;

  beforeEach(() => {
    sandbox = sinon.createSandbox();
    
    // Mock Sequelize model
    mockModel = {
      name: 'TestModel',
      findAll: sandbox.stub(),
      findOne: sandbox.stub(),
      create: sandbox.stub(),
      update: sandbox.stub(),
      destroy: sandbox.stub(),
      count: sandbox.stub()
    };
    
    // Set up request context stubs
    sandbox.stub(requestContext, 'getOrganizationId');
    
    // Create the repository instance
    repository = new BaseRepository(mockModel);
  });

  afterEach(() => {
    sandbox.restore();
  });

  describe('constructor', () => {
    it('should initialize with default options', () => {
      expect(repository.model).to.equal(mockModel);
      expect(repository.options.tenantRequired).to.be.true;
      expect(repository.options.tenantField).to.equal('organizationId');
    });

    it('should override options when provided', () => {
      const customRepository = new BaseRepository(mockModel, {
        tenantRequired: false,
        tenantField: 'customTenantId'
      });
      
      expect(customRepository.options.tenantRequired).to.be.false;
      expect(customRepository.options.tenantField).to.equal('customTenantId');
    });
  });

  describe('getTenantId', () => {
    it('should throw error if tenant ID is required but not in context', () => {
      requestContext.getOrganizationId.returns(null);
      
      expect(() => repository.getTenantId()).to.throw('Tenant ID is required but not found in request context');
    });

    it('should return null if tenant ID is not required and not in context', () => {
      requestContext.getOrganizationId.returns(null);
      repository.options.tenantRequired = false;
      
      expect(repository.getTenantId()).to.be.null;
    });

    it('should return tenant ID from context', () => {
      requestContext.getOrganizationId.returns('org-123');
      
      expect(repository.getTenantId()).to.equal('org-123');
    });
  });

  describe('applyTenantScope', () => {
    it('should return original options if no tenant ID', () => {
      repository.options.tenantRequired = false;
      requestContext.getOrganizationId.returns(null);
      
      const options = { where: { foo: 'bar' } };
      const result = repository.applyTenantScope(options);
      
      expect(result).to.deep.equal(options);
    });

    it('should add tenant scope to options', () => {
      requestContext.getOrganizationId.returns('org-123');
      
      const options = { where: { foo: 'bar' } };
      const result = repository.applyTenantScope(options);
      
      expect(result).to.deep.equal({
        where: {
          foo: 'bar',
          organizationId: 'org-123'
        }
      });
    });

    it('should handle empty options', () => {
      requestContext.getOrganizationId.returns('org-123');
      
      const result = repository.applyTenantScope();
      
      expect(result).to.deep.equal({
        where: {
          organizationId: 'org-123'
        }
      });
    });
  });

  describe('findAll', () => {
    it('should call model.findAll with tenant scope', async () => {
      requestContext.getOrganizationId.returns('org-123');
      mockModel.findAll.resolves(['record1', 'record2']);
      
      const options = { where: { status: 'active' } };
      const results = await repository.findAll(options);
      
      expect(mockModel.findAll.calledOnce).to.be.true;
      expect(mockModel.findAll.firstCall.args[0]).to.deep.equal({
        where: {
          status: 'active',
          organizationId: 'org-123'
        }
      });
      expect(results).to.deep.equal(['record1', 'record2']);
    });
  });

  describe('findOne', () => {
    it('should call model.findOne with tenant scope', async () => {
      requestContext.getOrganizationId.returns('org-123');
      mockModel.findOne.resolves({ id: 'record-1' });
      
      const options = { where: { slug: 'test-record' } };
      const result = await repository.findOne(options);
      
      expect(mockModel.findOne.calledOnce).to.be.true;
      expect(mockModel.findOne.firstCall.args[0]).to.deep.equal({
        where: {
          slug: 'test-record',
          organizationId: 'org-123'
        }
      });
      expect(result).to.deep.equal({ id: 'record-1' });
    });
  });

  describe('findById', () => {
    it('should call model.findOne with tenant scope and ID', async () => {
      requestContext.getOrganizationId.returns('org-123');
      mockModel.findOne.resolves({ id: 'record-1' });
      
      const result = await repository.findById('record-1');
      
      expect(mockModel.findOne.calledOnce).to.be.true;
      expect(mockModel.findOne.firstCall.args[0]).to.deep.equal({
        where: {
          id: 'record-1',
          organizationId: 'org-123'
        }
      });
      expect(result).to.deep.equal({ id: 'record-1' });
    });

    it('should throw NotFoundError if record not found', async () => {
      requestContext.getOrganizationId.returns('org-123');
      mockModel.findOne.resolves(null);
      
      try {
        await repository.findById('record-1');
        expect.fail('Should have thrown an error');
      } catch (error) {
        expect(error).to.be.instanceOf(NotFoundError);
        expect(error.message).to.equal('TestModel with ID "record-1" not found');
      }
    });
  });

  describe('create', () => {
    it('should call model.create with tenant ID added to data', async () => {
      requestContext.getOrganizationId.returns('org-123');
      mockModel.create.resolves({ id: 'record-1', name: 'Test Record', organizationId: 'org-123' });
      
      const data = { name: 'Test Record' };
      const result = await repository.create(data);
      
      expect(mockModel.create.calledOnce).to.be.true;
      expect(mockModel.create.firstCall.args[0]).to.deep.equal({
        name: 'Test Record',
        organizationId: 'org-123'
      });
      expect(result).to.deep.equal({ id: 'record-1', name: 'Test Record', organizationId: 'org-123' });
    });
  });

  describe('update', () => {
    it('should call model.update with tenant scope and return updated record', async () => {
      requestContext.getOrganizationId.returns('org-123');
      mockModel.update.resolves([1]); // 1 record affected
      mockModel.findOne.resolves({ id: 'record-1', name: 'Updated Record', organizationId: 'org-123' });
      
      const data = { name: 'Updated Record' };
      const result = await repository.update('record-1', data);
      
      expect(mockModel.update.calledOnce).to.be.true;
      expect(mockModel.update.firstCall.args[0]).to.deep.equal(data);
      expect(mockModel.update.firstCall.args[1]).to.deep.equal({
        where: {
          id: 'record-1',
          organizationId: 'org-123'
        }
      });
      
      expect(mockModel.findOne.calledOnce).to.be.true;
      expect(result).to.deep.equal({ id: 'record-1', name: 'Updated Record', organizationId: 'org-123' });
    });

    it('should throw NotFoundError if no records were updated', async () => {
      requestContext.getOrganizationId.returns('org-123');
      mockModel.update.resolves([0]); // 0 records affected
      
      try {
        await repository.update('record-1', { name: 'Updated Record' });
        expect.fail('Should have thrown an error');
      } catch (error) {
        expect(error).to.be.instanceOf(NotFoundError);
        expect(error.message).to.equal('TestModel with ID "record-1" not found');
      }
    });
  });

  describe('delete', () => {
    it('should call model.destroy with tenant scope', async () => {
      requestContext.getOrganizationId.returns('org-123');
      mockModel.destroy.resolves(1); // 1 record affected
      
      const result = await repository.delete('record-1');
      
      expect(mockModel.destroy.calledOnce).to.be.true;
      expect(mockModel.destroy.firstCall.args[0]).to.deep.equal({
        where: {
          id: 'record-1',
          organizationId: 'org-123'
        }
      });
      expect(result).to.be.true;
    });

    it('should throw NotFoundError if no records were deleted', async () => {
      requestContext.getOrganizationId.returns('org-123');
      mockModel.destroy.resolves(0); // 0 records affected
      
      try {
        await repository.delete('record-1');
        expect.fail('Should have thrown an error');
      } catch (error) {
        expect(error).to.be.instanceOf(NotFoundError);
        expect(error.message).to.equal('TestModel with ID "record-1" not found');
      }
    });
  });

  describe('count', () => {
    it('should call model.count with tenant scope', async () => {
      requestContext.getOrganizationId.returns('org-123');
      mockModel.count.resolves(5);
      
      const options = { where: { status: 'active' } };
      const result = await repository.count(options);
      
      expect(mockModel.count.calledOnce).to.be.true;
      expect(mockModel.count.firstCall.args[0]).to.deep.equal({
        where: {
          status: 'active',
          organizationId: 'org-123'
        }
      });
      expect(result).to.equal(5);
    });
  });
});