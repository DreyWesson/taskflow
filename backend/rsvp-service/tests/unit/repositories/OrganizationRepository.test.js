const OrganizationRepository = require('../../../src/repositories/OrganizationRepository');
const { NotFoundError } = require('../../../src/errors');
const models = require('../../../src/models');

jest.mock('../../../src/models', () => {
  const mockModel = {
    findAll: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    destroy: jest.fn(),
    count: jest.fn(),
    findAndCountAll: jest.fn()
  };
  
  return {
    Organization: mockModel,
    sequelize: {
      Op: {
        iLike: Symbol('iLike')
      }
    }
  };
});

describe('OrganizationRepository', () => {
  let repository;
  
  beforeEach(() => {
    jest.clearAllMocks();
    repository = new OrganizationRepository();
  });

  describe('constructor', () => {
    it('should initialize with tenant not required', () => {
      expect(repository.options.tenantRequired).toBe(false);
    });
  });

  describe('findBySlug', () => {
    it('should find an organization by slug', async () => {
      const slug = 'test-org';
      const organization = {
        id: 'org-123',
        name: 'Test Organization',
        slug
      };

      models.Organization.findOne.mockResolvedValue(organization);

      const result = await repository.findBySlug(slug);
      
      expect(models.Organization.findOne).toHaveBeenCalledWith({
        where: { slug }
      });
      expect(result).toEqual(organization);
    });

    it('should throw NotFoundError when organization not found', async () => {
      const slug = 'non-existent';

      models.Organization.findOne.mockResolvedValue(null);

      await expect(repository.findBySlug(slug))
        .rejects.toThrow(NotFoundError);
    });
  });

  describe('findActiveBySlug', () => {
    it('should find an active organization by slug', async () => {
      const slug = 'test-org';
      const organization = {
        id: 'org-123',
        name: 'Test Organization',
        slug,
        isActive: true
      };

      models.Organization.findOne.mockResolvedValue(organization);

      const result = await repository.findActiveBySlug(slug);
      
      expect(models.Organization.findOne).toHaveBeenCalledWith({
        where: {
          slug,
          isActive: true
        }
      });
      expect(result).toEqual(organization);
    });

    it('should throw NotFoundError when active organization not found', async () => {
      const slug = 'inactive-org';

      models.Organization.findOne.mockResolvedValue(null);

      await expect(repository.findActiveBySlug(slug))
        .rejects.toThrow(NotFoundError);
    });
  });

  describe('findAndCountAllWithFilters', () => {
    it('should apply name, isActive, and plan filters', async () => {
      const filters = {
        name: 'Test',
        isActive: true,
        plan: 'premium'
      };
      const options = {
        limit: 10,
        offset: 0
      };
      const result = {
        count: 2,
        rows: [
          { id: 'org-1', name: 'Test Org 1' },
          { id: 'org-2', name: 'Test Org 2' }
        ]
      };

      models.Organization.findAndCountAll.mockResolvedValue(result);

      const response = await repository.findAndCountAllWithFilters(filters, options);
      
      expect(models.Organization.findAndCountAll).toHaveBeenCalledWith({
        where: {
          name: { [models.sequelize.Op.iLike]: '%Test%' },
          isActive: true,
          plan: 'premium'
        },
        limit: 10,
        offset: 0,
        order: [['createdAt', 'DESC']]
      });
      expect(response).toEqual(result);
    });

    it('should apply custom sort order', async () => {
      const filters = {
        sort: 'name',
        order: 'desc'
      };
      
      await repository.findAndCountAllWithFilters(filters, {});
      
      expect(models.Organization.findAndCountAll).toHaveBeenCalledWith({
        where: {},
        order: [['name', 'DESC']]
      });
    });

    it('should default to createdAt DESC ordering', async () => {
      await repository.findAndCountAllWithFilters({}, {});
      
      expect(models.Organization.findAndCountAll).toHaveBeenCalledWith({
        where: {},
        order: [['createdAt', 'DESC']]
      });
    });
  });

  describe('updateSettings', () => {
    it('should update organization settings by merging with existing ones', async () => {
      const orgId = 'org-123';
      const organization = {
        id: orgId,
        settings: {
          existing: 'value',
          toOverride: 'old-value'
        }
      };
      const newSettings = {
        toOverride: 'new-value',
        newSetting: 'new-value'
      };
      const updatedOrg = {
        ...organization,
        settings: {
          existing: 'value',
          toOverride: 'new-value',
          newSetting: 'new-value'
        }
      };

      models.Organization.findOne.mockResolvedValue(organization);
      models.Organization.update.mockResolvedValue([1]);
      models.Organization.findOne.mockResolvedValueOnce(organization).mockResolvedValueOnce(updatedOrg);

      const result = await repository.updateSettings(orgId, newSettings);
      
      expect(models.Organization.findOne).toHaveBeenCalledWith({
        where: { id: orgId }
      });
      expect(models.Organization.update).toHaveBeenCalledWith(
        { 
          settings: {
            existing: 'value',
            toOverride: 'new-value',
            newSetting: 'new-value'
          }
        },
        {
          where: { id: orgId }
        }
      );
      expect(result).toEqual(updatedOrg);
    });
  });

  describe('updateThemeSettings', () => {
    it('should update organization theme settings by merging with existing ones', async () => {
      const orgId = 'org-123';
      const organization = {
        id: orgId,
        defaultThemeSettings: {
          existing: 'value',
          toOverride: 'old-value'
        }
      };
      const newThemeSettings = {
        toOverride: 'new-value',
        newSetting: 'new-value'
      };
      const updatedOrg = {
        ...organization,
        defaultThemeSettings: {
          existing: 'value',
          toOverride: 'new-value',
          newSetting: 'new-value'
        }
      };

      models.Organization.findOne.mockResolvedValue(organization);
      models.Organization.update.mockResolvedValue([1]);
      models.Organization.findOne.mockResolvedValueOnce(organization).mockResolvedValueOnce(updatedOrg);

      const result = await repository.updateThemeSettings(orgId, newThemeSettings);
      
      expect(models.Organization.findOne).toHaveBeenCalledWith({
        where: { id: orgId }
      });
      expect(models.Organization.update).toHaveBeenCalledWith(
        { 
          defaultThemeSettings: {
            existing: 'value',
            toOverride: 'new-value',
            newSetting: 'new-value'
          }
        },
        {
          where: { id: orgId }
        }
      );
      expect(result).toEqual(updatedOrg);
    });
  });
});