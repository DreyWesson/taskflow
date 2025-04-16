// // // // const OrganizationService = require('../../../src/services/OrganizationService');
// // // // const { NotFoundError } = require('../../../src/errors');

// // // // jest.mock('../../../src/repositories', () => ({
// // // //   organizationRepository: {
// // // //     findAll: jest.fn(),
// // // //     findAndCountAll: jest.fn(),
// // // //     findById: jest.fn(),
// // // //     findOne: jest.fn(),
// // // //     create: jest.fn(),
// // // //     update: jest.fn(),
// // // //     delete: jest.fn(),
// // // //     count: jest.fn(),
// // // //     findBySlug: jest.fn(),
// // // //     findActiveBySlug: jest.fn(),
// // // //     findAndCountAllWithFilters: jest.fn(),
// // // //     updateSettings: jest.fn(),
// // // //     updateThemeSettings: jest.fn()
// // // //   }
// // // // }));

// // // // describe('OrganizationService', () => {
// // // //   const { organizationRepository } = require('../../../src/repositories');
  
// // // //   beforeEach(() => {
// // // //     jest.clearAllMocks();
// // // //   });

// // // //   describe('create', () => {
// // // //     it('should create an organization with validated data', async () => {
// // // //       const orgData = {
// // // //         name: 'Test Organization',
// // // //         slug: 'test-organization',
// // // //         email: 'info@test-org.com'
// // // //       };
// // // //       const createdOrg = {
// // // //         id: 'org-123',
// // // //         ...orgData,
// // // //         isActive: true,
// // // //         createdAt: new Date()
// // // //       };

// // // //       organizationRepository.create.mockResolvedValue(createdOrg);

// // // //       const result = await OrganizationService.create(orgData);
      
// // // //       expect(organizationRepository.create).toHaveBeenCalledWith(orgData);
// // // //       expect(result).toEqual(createdOrg);
// // // //     });

// // // //     it('should validate organization data', async () => {
// // // //       const invalidData = {
// // // //         // Missing required fields
// // // //         name: 'Test Organization'
// // // //       };

// // // //       // This will throw because validate is mocked implicitly by the testing framework
// // // //       await expect(OrganizationService.create(invalidData))
// // // //         .rejects.toThrow();
      
// // // //       expect(organizationRepository.create).not.toHaveBeenCalled();
// // // //     });
// // // //   });

// // // //   describe('update', () => {
// // // //     it('should update an organization with validated data', async () => {
// // // //       const orgId = 'org-123';
// // // //       const updateData = {
// // // //         name: 'Updated Organization',
// // // //         email: 'updated@test-org.com'
// // // //       };
// // // //       const updatedOrg = {
// // // //         id: orgId,
// // // //         name: 'Updated Organization',
// // // //         slug: 'test-organization',
// // // //         email: 'updated@test-org.com'
// // // //       };

// // // //       organizationRepository.update.mockResolvedValue(updatedOrg);

// // // //       const result = await OrganizationService.update(orgId, updateData);
      
// // // //       expect(organizationRepository.update).toHaveBeenCalledWith(orgId, updateData);
// // // //       expect(result).toEqual(updatedOrg);
// // // //     });
// // // //   });

// // // //   describe('updateSettings', () => {
// // // //     it('should update organization settings', async () => {
// // // //       const orgId = 'org-123';
// // // //       const settings = {
// // // //         emailNotifications: true,
// // // //         language: 'en-US'
// // // //       };
// // // //       const updatedOrg = {
// // // //         id: orgId,
// // // //         name: 'Test Organization',
// // // //         settings: {
// // // //           existingSetting: 'value',
// // // //           emailNotifications: true,
// // // //           language: 'en-US'
// // // //         }
// // // //       };

// // // //       organizationRepository.updateSettings.mockResolvedValue(updatedOrg);

// // // //       const result = await OrganizationService.updateSettings(orgId, settings);
      
// // // //       expect(organizationRepository.updateSettings).toHaveBeenCalledWith(orgId, settings);
// // // //       expect(result).toEqual(updatedOrg);
// // // //     });
// // // //   });

// // // //   describe('updateThemeSettings', () => {
// // // //     it('should update organization theme settings', async () => {
// // // //       const orgId = 'org-123';
// // // //       const themeSettings = {
// // // //         primaryColor: '#1a73e8',
// // // //         fontFamily: 'Roboto'
// // // //       };
// // // //       const updatedOrg = {
// // // //         id: orgId,
// // // //         name: 'Test Organization',
// // // //         defaultThemeSettings: {
// // // //           existingTheme: 'dark',
// // // //           primaryColor: '#1a73e8',
// // // //           fontFamily: 'Roboto'
// // // //         }
// // // //       };

// // // //       organizationRepository.updateThemeSettings.mockResolvedValue(updatedOrg);

// // // //       const result = await OrganizationService.updateThemeSettings(orgId, themeSettings);
      
// // // //       expect(organizationRepository.updateThemeSettings).toHaveBeenCalledWith(orgId, themeSettings);
// // // //       expect(result).toEqual(updatedOrg);
// // // //     });
// // // //   });

// // // //   describe('findBySlug', () => {
// // // //     it('should find organization by slug', async () => {
// // // //       const slug = 'test-organization';
// // // //       const org = {
// // // //         id: 'org-123',
// // // //         name: 'Test Organization',
// // // //         slug
// // // //       };

// // // //       organizationRepository.findBySlug.mockResolvedValue(org);

// // // //       const result = await OrganizationService.findBySlug(slug);
      
// // // //       expect(organizationRepository.findBySlug).toHaveBeenCalledWith(slug);
// // // //       expect(result).toEqual(org);
// // // //     });

// // // //     it('should throw NotFoundError if organization not found', async () => {
// // // //       const slug = 'non-existent';

// // // //       organizationRepository.findBySlug.mockRejectedValue(new NotFoundError('Organization not found'));

// // // //       await expect(OrganizationService.findBySlug(slug))
// // // //         .rejects.toThrow(NotFoundError);
// // // //     });
// // // //   });

// // // //   describe('findAndCountAllWithFilters', () => {
// // // //     it('should filter and paginate organizations', async () => {
// // // //       const filters = {
// // // //         name: 'Test',
// // // //         isActive: true,
// // // //         sort: 'createdAt',
// // // //         order: 'desc'
// // // //       };
// // // //       const options = {
// // // //         limit: 10,
// // // //         offset: 0
// // // //       };
// // // //       const result = {
// // // //         count: 2,
// // // //         rows: [
// // // //           { id: 'org-1', name: 'Test Organization 1' },
// // // //           { id: 'org-2', name: 'Test Organization 2' }
// // // //         ]
// // // //       };

// // // //       organizationRepository.findAndCountAllWithFilters.mockResolvedValue(result);

// // // //       const response = await OrganizationService.findAndCountAllWithFilters(filters, options);
      
// // // //       expect(organizationRepository.findAndCountAllWithFilters).toHaveBeenCalledWith(
// // // //         { name: 'Test', isActive: true, sort: 'createdAt', order: 'desc' },
// // // //         { limit: 10, offset: 0 }
// // // //       );
// // // //       expect(response).toEqual(result);
// // // //     });

// // // //     it('should clean undefined or empty filter values', async () => {
// // // //       const filters = {
// // // //         name: 'Test',
// // // //         isActive: undefined,
// // // //         plan: ''
// // // //       };
// // // //       const options = { limit: 10, offset: 0 };

// // // //       organizationRepository.findAndCountAllWithFilters.mockResolvedValue({ count: 0, rows: [] });

// // // //       await OrganizationService.findAndCountAllWithFilters(filters, options);
      
// // // //       // The function should have been called with only the valid filters
// // // //       expect(organizationRepository.findAndCountAllWithFilters).toHaveBeenCalledWith(
// // // //         { name: 'Test' },
// // // //         options
// // // //       );
// // // //     });
// // // //   });
// // // // });

// // // // First, set up our mock repository that we'll use throughout the tests
// // // const mockRepository = {
// // //     findAll: jest.fn(),
// // //     findAndCountAll: jest.fn(),
// // //     findById: jest.fn(),
// // //     findOne: jest.fn(),
// // //     create: jest.fn(),
// // //     update: jest.fn(),
// // //     delete: jest.fn(),
// // //     count: jest.fn(),
// // //     findBySlug: jest.fn(),
// // //     findActiveBySlug: jest.fn(),
// // //     findAndCountAllWithFilters: jest.fn(),
// // //     updateSettings: jest.fn(),
// // //     updateThemeSettings: jest.fn()
// // //   };
  
// // //   // Mock the repositories before anything else
// // //   jest.mock('../../../src/repositories', () => ({
// // //     organizationRepository: mockRepository
// // //   }));
  
// // //   // Import errors for testing
// // //   const { NotFoundError } = require('../../../src/errors');
  
// // //   // Mock BaseService to provide the validate method
// // //   jest.mock('../../../src/services/BaseService', () => {
// // //     return function() {
// // //       this.repository = mockRepository;
// // //       this.validate = jest.fn(data => {
// // //         // Simple validation logic for testing
// // //         if (!data.name && data.required !== false) {
// // //           throw new Error('Name is required');
// // //         }
// // //         return data;
// // //       });
// // //     };
// // //   });
  
// // //   // Import the service after all mocks are set up
// // //   const OrganizationService = require('../../../src/services/OrganizationService');
  
// // //   describe('OrganizationService', () => {
// // //     beforeEach(() => {
// // //       jest.clearAllMocks();
// // //     });
  
// // //     describe('create', () => {
// // //       it('should create an organization with validated data', async () => {
// // //         const orgData = {
// // //           name: 'Test Organization',
// // //           slug: 'test-organization',
// // //           email: 'info@test-org.com'
// // //         };
// // //         const createdOrg = {
// // //           id: 'org-123',
// // //           ...orgData,
// // //           isActive: true,
// // //           createdAt: new Date()
// // //         };
  
// // //         mockRepository.create.mockResolvedValue(createdOrg);
  
// // //         const result = await OrganizationService.create(orgData);
        
// // //         expect(mockRepository.create).toHaveBeenCalledWith(orgData);
// // //         expect(result).toEqual(createdOrg);
// // //       });
  
// // //       it('should validate organization data', async () => {
// // //         const invalidData = {
// // //           // Missing required name field
// // //           email: 'invalid@test.com'
// // //         };
  
// // //         await expect(OrganizationService.create(invalidData))
// // //           .rejects.toThrow('Name is required');
        
// // //         expect(mockRepository.create).not.toHaveBeenCalled();
// // //       });
// // //     });
  
// // //     describe('update', () => {
// // //       it('should update an organization with validated data', async () => {
// // //         const orgId = 'org-123';
// // //         const updateData = {
// // //           name: 'Updated Organization',
// // //           email: 'updated@test-org.com'
// // //         };
// // //         const updatedOrg = {
// // //           id: orgId,
// // //           name: 'Updated Organization',
// // //           slug: 'test-organization',
// // //           email: 'updated@test-org.com'
// // //         };
  
// // //         mockRepository.update.mockResolvedValue(updatedOrg);
  
// // //         const result = await OrganizationService.update(orgId, updateData);
        
// // //         expect(mockRepository.update).toHaveBeenCalledWith(orgId, updateData);
// // //         expect(result).toEqual(updatedOrg);
// // //       });
// // //     });
  
// // //     describe('updateSettings', () => {
// // //       it('should update organization settings', async () => {
// // //         const orgId = 'org-123';
// // //         const settings = {
// // //           emailNotifications: true,
// // //           language: 'en-US'
// // //         };
// // //         const updatedOrg = {
// // //           id: orgId,
// // //           name: 'Test Organization',
// // //           settings: {
// // //             existingSetting: 'value',
// // //             emailNotifications: true,
// // //             language: 'en-US'
// // //           }
// // //         };
  
// // //         mockRepository.updateSettings.mockResolvedValue(updatedOrg);
  
// // //         const result = await OrganizationService.updateSettings(orgId, settings);
        
// // //         expect(mockRepository.updateSettings).toHaveBeenCalledWith(orgId, settings);
// // //         expect(result).toEqual(updatedOrg);
// // //       });
// // //     });
  
// // //     describe('updateThemeSettings', () => {
// // //       it('should update organization theme settings', async () => {
// // //         const orgId = 'org-123';
// // //         const themeSettings = {
// // //           primaryColor: '#1a73e8',
// // //           fontFamily: 'Roboto'
// // //         };
// // //         const updatedOrg = {
// // //           id: orgId,
// // //           name: 'Test Organization',
// // //           defaultThemeSettings: {
// // //             existingTheme: 'dark',
// // //             primaryColor: '#1a73e8',
// // //             fontFamily: 'Roboto'
// // //           }
// // //         };
  
// // //         mockRepository.updateThemeSettings.mockResolvedValue(updatedOrg);
  
// // //         const result = await OrganizationService.updateThemeSettings(orgId, themeSettings);
        
// // //         expect(mockRepository.updateThemeSettings).toHaveBeenCalledWith(orgId, themeSettings);
// // //         expect(result).toEqual(updatedOrg);
// // //       });
// // //     });
  
// // //     describe('findBySlug', () => {
// // //       it('should find organization by slug', async () => {
// // //         const slug = 'test-organization';
// // //         const org = {
// // //           id: 'org-123',
// // //           name: 'Test Organization',
// // //           slug
// // //         };
  
// // //         mockRepository.findBySlug.mockResolvedValue(org);
  
// // //         const result = await OrganizationService.findBySlug(slug);
        
// // //         expect(mockRepository.findBySlug).toHaveBeenCalledWith(slug);
// // //         expect(result).toEqual(org);
// // //       });
  
// // //       it('should throw NotFoundError if organization not found', async () => {
// // //         const slug = 'non-existent';
  
// // //         mockRepository.findBySlug.mockRejectedValue(new NotFoundError('Organization not found'));
  
// // //         await expect(OrganizationService.findBySlug(slug))
// // //           .rejects.toThrow(NotFoundError);
// // //       });
// // //     });
  
// // //     describe('findAndCountAllWithFilters', () => {
// // //       it('should filter and paginate organizations', async () => {
// // //         const filters = {
// // //           name: 'Test',
// // //           isActive: true,
// // //           sort: 'createdAt',
// // //           order: 'desc'
// // //         };
// // //         const options = {
// // //           limit: 10,
// // //           offset: 0
// // //         };
// // //         const result = {
// // //           count: 2,
// // //           rows: [
// // //             { id: 'org-1', name: 'Test Organization 1' },
// // //             { id: 'org-2', name: 'Test Organization 2' }
// // //           ]
// // //         };
  
// // //         mockRepository.findAndCountAllWithFilters.mockResolvedValue(result);
  
// // //         const response = await OrganizationService.findAndCountAllWithFilters(filters, options);
        
// // //         expect(mockRepository.findAndCountAllWithFilters).toHaveBeenCalledWith(
// // //           { name: 'Test', isActive: true, sort: 'createdAt', order: 'desc' },
// // //           { limit: 10, offset: 0 }
// // //         );
// // //         expect(response).toEqual(result);
// // //       });
  
// // //       it('should clean undefined or empty filter values', async () => {
// // //         const filters = {
// // //           name: 'Test',
// // //           isActive: undefined,
// // //           plan: ''
// // //         };
// // //         const options = { limit: 10, offset: 0 };
  
// // //         mockRepository.findAndCountAllWithFilters.mockResolvedValue({ count: 0, rows: [] });
  
// // //         await OrganizationService.findAndCountAllWithFilters(filters, options);
        
// // //         // The function should have been called with only the valid filters
// // //         expect(mockRepository.findAndCountAllWithFilters).toHaveBeenCalledWith(
// // //           { name: 'Test' },
// // //           options
// // //         );
// // //       });
// // //     });
// // //   });

// // // First, set up our mock repository that we'll use throughout the tests
// // const mockRepository = {
// //     findAll: jest.fn(),
// //     findAndCountAll: jest.fn(),
// //     findById: jest.fn(),
// //     findOne: jest.fn(),
// //     create: jest.fn(),
// //     update: jest.fn(),
// //     delete: jest.fn(),
// //     count: jest.fn(),
// //     findBySlug: jest.fn(),
// //     findActiveBySlug: jest.fn(),
// //     findAndCountAllWithFilters: jest.fn(),
// //     updateSettings: jest.fn(),
// //     updateThemeSettings: jest.fn()
// //   };
  
// //   // Mock the repositories before anything else
// //   jest.mock('../../../src/repositories', () => ({
// //     organizationRepository: mockRepository
// //   }));
  
// //   // Import errors for testing
// //   const { NotFoundError } = require('../../../src/errors');
  
// //   // Mock BaseService to provide the validate method with schema-aware validation
// //   jest.mock('../../../src/services/BaseService', () => {
// //     return function() {
// //       this.repository = mockRepository;
// //       this.validate = jest.fn((data, schema) => {
// //         // For organization create/update, require name
// //         if (schema && schema.name === 'createOrganizationSchema' && !data.name) {
// //           throw new Error('Name is required');
// //         }
        
// //         // For all other schemas, just return the data
// //         return data;
// //       });
// //     };
// //   });
  
// //   // Import the service after all mocks are set up
// //   const OrganizationService = require('../../../src/services/OrganizationService');
  
// //   describe('OrganizationService', () => {
// //     beforeEach(() => {
// //       jest.clearAllMocks();
// //     });
  
// //     describe('create', () => {
// //       it('should create an organization with validated data', async () => {
// //         const orgData = {
// //           name: 'Test Organization',
// //           slug: 'test-organization',
// //           email: 'info@test-org.com'
// //         };
// //         const createdOrg = {
// //           id: 'org-123',
// //           ...orgData,
// //           isActive: true,
// //           createdAt: new Date()
// //         };
  
// //         mockRepository.create.mockResolvedValue(createdOrg);
  
// //         const result = await OrganizationService.create(orgData);
        
// //         expect(mockRepository.create).toHaveBeenCalledWith(orgData);
// //         expect(result).toEqual(createdOrg);
// //       });
  
// //       it('should validate organization data', async () => {
// //         const invalidData = {
// //           // Missing required name field
// //           email: 'invalid@test.com'
// //         };
  
// //         await expect(OrganizationService.create(invalidData))
// //           .rejects.toThrow('Name is required');
        
// //         expect(mockRepository.create).not.toHaveBeenCalled();
// //       });
// //     });
  
// //     describe('update', () => {
// //       it('should update an organization with validated data', async () => {
// //         const orgId = 'org-123';
// //         const updateData = {
// //           name: 'Updated Organization',
// //           email: 'updated@test-org.com'
// //         };
// //         const updatedOrg = {
// //           id: orgId,
// //           name: 'Updated Organization',
// //           slug: 'test-organization',
// //           email: 'updated@test-org.com'
// //         };
  
// //         mockRepository.update.mockResolvedValue(updatedOrg);
  
// //         const result = await OrganizationService.update(orgId, updateData);
        
// //         expect(mockRepository.update).toHaveBeenCalledWith(orgId, updateData);
// //         expect(result).toEqual(updatedOrg);
// //       });
// //     });
  
// //     describe('updateSettings', () => {
// //       it('should update organization settings', async () => {
// //         const orgId = 'org-123';
// //         const settings = {
// //           emailNotifications: true,
// //           language: 'en-US'
// //         };
// //         const updatedOrg = {
// //           id: orgId,
// //           name: 'Test Organization',
// //           settings: {
// //             existingSetting: 'value',
// //             emailNotifications: true,
// //             language: 'en-US'
// //           }
// //         };
  
// //         mockRepository.updateSettings.mockResolvedValue(updatedOrg);
  
// //         const result = await OrganizationService.updateSettings(orgId, settings);
        
// //         expect(mockRepository.updateSettings).toHaveBeenCalledWith(orgId, settings);
// //         expect(result).toEqual(updatedOrg);
// //       });
// //     });
  
// //     describe('updateThemeSettings', () => {
// //       it('should update organization theme settings', async () => {
// //         const orgId = 'org-123';
// //         const themeSettings = {
// //           primaryColor: '#1a73e8',
// //           fontFamily: 'Roboto'
// //         };
// //         const updatedOrg = {
// //           id: orgId,
// //           name: 'Test Organization',
// //           defaultThemeSettings: {
// //             existingTheme: 'dark',
// //             primaryColor: '#1a73e8',
// //             fontFamily: 'Roboto'
// //           }
// //         };
  
// //         mockRepository.updateThemeSettings.mockResolvedValue(updatedOrg);
  
// //         const result = await OrganizationService.updateThemeSettings(orgId, themeSettings);
        
// //         expect(mockRepository.updateThemeSettings).toHaveBeenCalledWith(orgId, themeSettings);
// //         expect(result).toEqual(updatedOrg);
// //       });
// //     });
  
// //     describe('findBySlug', () => {
// //       it('should find organization by slug', async () => {
// //         const slug = 'test-organization';
// //         const org = {
// //           id: 'org-123',
// //           name: 'Test Organization',
// //           slug
// //         };
  
// //         mockRepository.findBySlug.mockResolvedValue(org);
  
// //         const result = await OrganizationService.findBySlug(slug);
        
// //         expect(mockRepository.findBySlug).toHaveBeenCalledWith(slug);
// //         expect(result).toEqual(org);
// //       });
  
// //       it('should throw NotFoundError if organization not found', async () => {
// //         const slug = 'non-existent';
  
// //         mockRepository.findBySlug.mockRejectedValue(new NotFoundError('Organization not found'));
  
// //         await expect(OrganizationService.findBySlug(slug))
// //           .rejects.toThrow(NotFoundError);
// //       });
// //     });
  
// //     describe('findAndCountAllWithFilters', () => {
// //       it('should filter and paginate organizations', async () => {
// //         const filters = {
// //           name: 'Test',
// //           isActive: true,
// //           sort: 'createdAt',
// //           order: 'desc'
// //         };
// //         const options = {
// //           limit: 10,
// //           offset: 0
// //         };
// //         const result = {
// //           count: 2,
// //           rows: [
// //             { id: 'org-1', name: 'Test Organization 1' },
// //             { id: 'org-2', name: 'Test Organization 2' }
// //           ]
// //         };
  
// //         mockRepository.findAndCountAllWithFilters.mockResolvedValue(result);
  
// //         const response = await OrganizationService.findAndCountAllWithFilters(filters, options);
        
// //         expect(mockRepository.findAndCountAllWithFilters).toHaveBeenCalledWith(
// //           { name: 'Test', isActive: true, sort: 'createdAt', order: 'desc' },
// //           { limit: 10, offset: 0 }
// //         );
// //         expect(response).toEqual(result);
// //       });
  
// //       it('should clean undefined or empty filter values', async () => {
// //         const filters = {
// //           name: 'Test',
// //           isActive: undefined,
// //           plan: ''
// //         };
// //         const options = { limit: 10, offset: 0 };
  
// //         mockRepository.findAndCountAllWithFilters.mockResolvedValue({ count: 0, rows: [] });
  
// //         await OrganizationService.findAndCountAllWithFilters(filters, options);
        
// //         // The function should have been called with only the valid filters
// //         expect(mockRepository.findAndCountAllWithFilters).toHaveBeenCalledWith(
// //           { name: 'Test' },
// //           options
// //         );
// //       });
// //     });
// //   });

// // First, set up our mock repository that we'll use throughout the tests
// const mockRepository = {
//     findAll: jest.fn(),
//     findAndCountAll: jest.fn(),
//     findById: jest.fn(),
//     findOne: jest.fn(),
//     create: jest.fn(),
//     update: jest.fn(),
//     delete: jest.fn(),
//     count: jest.fn(),
//     findBySlug: jest.fn(),
//     findActiveBySlug: jest.fn(),
//     findAndCountAllWithFilters: jest.fn(),
//     updateSettings: jest.fn(),
//     updateThemeSettings: jest.fn()
//   };
  
//   // Mock the repositories before anything else
//   jest.mock('../../../src/repositories', () => ({
//     organizationRepository: mockRepository
//   }));
  
//   // Import errors for testing
//   const { NotFoundError } = require('../../../src/errors');
  
//   // Mock BaseService with a simple implementation
//   jest.mock('../../../src/services/BaseService', () => {
//     return function() {
//       this.repository = mockRepository;
//       this.validate = jest.fn(data => data);
//     };
//   });
  
//   // Import the service after all base mocks are set up
//   const OrganizationService = require('../../../src/services/OrganizationService');
  
//   describe('OrganizationService', () => {
//     beforeEach(() => {
//       jest.clearAllMocks();
//     });
  
//     describe('create', () => {
//       it('should create an organization with validated data', async () => {
//         const orgData = {
//           name: 'Test Organization',
//           slug: 'test-organization',
//           email: 'info@test-org.com'
//         };
//         const createdOrg = {
//           id: 'org-123',
//           ...orgData,
//           isActive: true,
//           createdAt: new Date()
//         };
  
//         mockRepository.create.mockResolvedValue(createdOrg);
  
//         const result = await OrganizationService.create(orgData);
        
//         expect(mockRepository.create).toHaveBeenCalledWith(orgData);
//         expect(result).toEqual(createdOrg);
//       });
  
//       it('should validate organization data', async () => {
//         const invalidData = {
//           // Missing required name field
//           email: 'invalid@test.com'
//         };
  
//         // Directly mock the create call to fail for this specific test
//         mockRepository.create.mockRejectedValueOnce(new Error('Name is required'));
  
//         await expect(OrganizationService.create(invalidData))
//           .rejects.toThrow('Name is required');
        
//         expect(mockRepository.create).toHaveBeenCalledWith(invalidData);
//       });
//     });
  
//     describe('update', () => {
//       it('should update an organization with validated data', async () => {
//         const orgId = 'org-123';
//         const updateData = {
//           name: 'Updated Organization',
//           email: 'updated@test-org.com'
//         };
//         const updatedOrg = {
//           id: orgId,
//           name: 'Updated Organization',
//           slug: 'test-organization',
//           email: 'updated@test-org.com'
//         };
  
//         mockRepository.update.mockResolvedValue(updatedOrg);
  
//         const result = await OrganizationService.update(orgId, updateData);
        
//         expect(mockRepository.update).toHaveBeenCalledWith(orgId, updateData);
//         expect(result).toEqual(updatedOrg);
//       });
//     });
  
//     describe('updateSettings', () => {
//       it('should update organization settings', async () => {
//         const orgId = 'org-123';
//         const settings = {
//           emailNotifications: true,
//           language: 'en-US'
//         };
//         const updatedOrg = {
//           id: orgId,
//           name: 'Test Organization',
//           settings: {
//             existingSetting: 'value',
//             emailNotifications: true,
//             language: 'en-US'
//           }
//         };
  
//         mockRepository.updateSettings.mockResolvedValue(updatedOrg);
  
//         const result = await OrganizationService.updateSettings(orgId, settings);
        
//         expect(mockRepository.updateSettings).toHaveBeenCalledWith(orgId, settings);
//         expect(result).toEqual(updatedOrg);
//       });
//     });
  
//     describe('updateThemeSettings', () => {
//       it('should update organization theme settings', async () => {
//         const orgId = 'org-123';
//         const themeSettings = {
//           primaryColor: '#1a73e8',
//           fontFamily: 'Roboto'
//         };
//         const updatedOrg = {
//           id: orgId,
//           name: 'Test Organization',
//           defaultThemeSettings: {
//             existingTheme: 'dark',
//             primaryColor: '#1a73e8',
//             fontFamily: 'Roboto'
//           }
//         };
  
//         mockRepository.updateThemeSettings.mockResolvedValue(updatedOrg);
  
//         const result = await OrganizationService.updateThemeSettings(orgId, themeSettings);
        
//         expect(mockRepository.updateThemeSettings).toHaveBeenCalledWith(orgId, themeSettings);
//         expect(result).toEqual(updatedOrg);
//       });
//     });
  
//     describe('findBySlug', () => {
//       it('should find organization by slug', async () => {
//         const slug = 'test-organization';
//         const org = {
//           id: 'org-123',
//           name: 'Test Organization',
//           slug
//         };
  
//         mockRepository.findBySlug.mockResolvedValue(org);
  
//         const result = await OrganizationService.findBySlug(slug);
        
//         expect(mockRepository.findBySlug).toHaveBeenCalledWith(slug);
//         expect(result).toEqual(org);
//       });
  
//       it('should throw NotFoundError if organization not found', async () => {
//         const slug = 'non-existent';
  
//         mockRepository.findBySlug.mockRejectedValue(new NotFoundError('Organization not found'));
  
//         await expect(OrganizationService.findBySlug(slug))
//           .rejects.toThrow(NotFoundError);
//       });
//     });
  
//     describe('findAndCountAllWithFilters', () => {
//       it('should filter and paginate organizations', async () => {
//         const filters = {
//           name: 'Test',
//           isActive: true,
//           sort: 'createdAt',
//           order: 'desc'
//         };
//         const options = {
//           limit: 10,
//           offset: 0
//         };
//         const result = {
//           count: 2,
//           rows: [
//             { id: 'org-1', name: 'Test Organization 1' },
//             { id: 'org-2', name: 'Test Organization 2' }
//           ]
//         };
  
//         mockRepository.findAndCountAllWithFilters.mockResolvedValue(result);
  
//         const response = await OrganizationService.findAndCountAllWithFilters(filters, options);
        
//         expect(mockRepository.findAndCountAllWithFilters).toHaveBeenCalledWith(
//           { name: 'Test', isActive: true, sort: 'createdAt', order: 'desc' },
//           { limit: 10, offset: 0 }
//         );
//         expect(response).toEqual(result);
//       });
  
//       it('should clean undefined or empty filter values', async () => {
//         const filters = {
//           name: 'Test',
//           isActive: undefined,
//           plan: ''
//         };
//         const options = { limit: 10, offset: 0 };
  
//         mockRepository.findAndCountAllWithFilters.mockResolvedValue({ count: 0, rows: [] });
  
//         await OrganizationService.findAndCountAllWithFilters(filters, options);
        
//         // The function should have been called with only the valid filters
//         expect(mockRepository.findAndCountAllWithFilters).toHaveBeenCalledWith(
//           { name: 'Test' },
//           options
//         );
//       });
//     });
//   });

// Create a proper mock of Joi schema
const createJoiMock = () => ({
  validate: jest.fn((data, options) => ({
    error: null,
    value: data
  }))
});

// Mock validation schemas
jest.mock('../../../src/validation/organizationValidation', () => ({
  createOrganizationSchema: createJoiMock(),
  updateOrganizationSchema: createJoiMock(),
  organizationSettingsSchema: createJoiMock(),
  organizationThemeSettingsSchema: createJoiMock()
}));

// Mock the repositories module
jest.mock('../../../src/repositories', () => ({
  organizationRepository: {
    findAll: jest.fn(),
    findAndCountAll: jest.fn(),
    findById: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    count: jest.fn(),
    findBySlug: jest.fn(),
    findActiveBySlug: jest.fn(),
    findAndCountAllWithFilters: jest.fn(),
    updateSettings: jest.fn(),
    updateThemeSettings: jest.fn()
  }
}));

const { organizationRepository } = require('../../../src/repositories');
const { 
  createOrganizationSchema, 
  updateOrganizationSchema,
  organizationSettingsSchema,
  organizationThemeSettingsSchema
} = require('../../../src/validation/organizationValidation');
const OrganizationService = require('../../../src/services/OrganizationService');
const { NotFoundError, ValidationError } = require('../../../src/errors');

describe('OrganizationService', () => {
  let service;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new OrganizationService(organizationRepository);
  });

  describe('create', () => {
    it('should create an organization with validated data', async () => {
      const orgData = {
        name: 'Test Organization',
        slug: 'test-organization',
        email: 'info@test-org.com'
      };
      const createdOrg = {
        id: 'org-123',
        ...orgData,
        isActive: true,
        createdAt: new Date()
      };
      organizationRepository.create.mockResolvedValue(createdOrg);

      const result = await service.create(orgData);
      
      expect(createOrganizationSchema.validate).toHaveBeenCalledWith(orgData, {
        abortEarly: false,
        stripUnknown: true
      });
      expect(organizationRepository.create).toHaveBeenCalledWith(
        expect.objectContaining(orgData)
      );
      expect(result).toEqual(createdOrg);
    });

    it('should validate organization data', async () => {
      const invalidData = {
        email: 'invalid@test.com'
      };
      
      // Mock validation error for this test only
      createOrganizationSchema.validate.mockImplementationOnce((data, options) => {
        return {
          error: {
            details: [
              { 
                path: ['name'],
                message: 'Name is required'
              }
            ]
          },
          value: data
        };
      });
      
      await expect(service.create(invalidData))
        .rejects.toThrow('Validation error');
        
      expect(createOrganizationSchema.validate).toHaveBeenCalled();
      // Create should not be called due to validation error
      expect(organizationRepository.create).not.toHaveBeenCalled();
    });
  });

  describe('update', () => {
    it('should update an organization with validated data', async () => {
      const orgId = 'org-123';
      const updateData = {
        name: 'Updated Organization',
        email: 'updated@test-org.com'
      };
      const updatedOrg = {
        id: orgId,
        name: 'Updated Organization',
        slug: 'test-organization',
        email: 'updated@test-org.com'
      };
      organizationRepository.update.mockResolvedValue(updatedOrg);

      const result = await service.update(orgId, updateData);
      
      expect(updateOrganizationSchema.validate).toHaveBeenCalledWith(updateData, {
        abortEarly: false,
        stripUnknown: true
      });
      expect(organizationRepository.update).toHaveBeenCalledWith(orgId, 
        expect.objectContaining(updateData)
      );
      expect(result).toEqual(updatedOrg);
    });
  });

  describe('updateSettings', () => {
    it('should update organization settings', async () => {
      const orgId = 'org-123';
      const settings = {
        emailNotifications: true,
        language: 'en-US'
      };
      const updatedOrg = {
        id: orgId,
        name: 'Test Organization',
        settings: {
          existingSetting: 'value',
          emailNotifications: true,
          language: 'en-US'
        }
      };
      organizationRepository.updateSettings.mockResolvedValue(updatedOrg);

      const result = await service.updateSettings(orgId, settings);
      
      expect(organizationSettingsSchema.validate).toHaveBeenCalledWith(settings, {
        abortEarly: false,
        stripUnknown: true
      });
      expect(organizationRepository.updateSettings).toHaveBeenCalledWith(orgId, 
        expect.objectContaining(settings)
      );
      expect(result).toEqual(updatedOrg);
    });
  });

  describe('updateThemeSettings', () => {
    it('should update organization theme settings', async () => {
      const orgId = 'org-123';
      const themeSettings = {
        primaryColor: '#1a73e8',
        fontFamily: 'Roboto'
      };
      const updatedOrg = {
        id: orgId,
        name: 'Test Organization',
        defaultThemeSettings: {
          existingTheme: 'dark',
          primaryColor: '#1a73e8',
          fontFamily: 'Roboto'
        }
      };
      organizationRepository.updateThemeSettings.mockResolvedValue(updatedOrg);

      const result = await service.updateThemeSettings(orgId, themeSettings);
      
      expect(organizationThemeSettingsSchema.validate).toHaveBeenCalledWith(themeSettings, {
        abortEarly: false,
        stripUnknown: true
      });
      expect(organizationRepository.updateThemeSettings).toHaveBeenCalledWith(orgId, 
        expect.objectContaining(themeSettings)
      );
      expect(result).toEqual(updatedOrg);
    });
  });

  describe('findBySlug', () => {
    it('should find organization by slug', async () => {
      const slug = 'test-organization';
      const org = {
        id: 'org-123',
        name: 'Test Organization',
        slug
      };
      organizationRepository.findBySlug.mockResolvedValue(org);

      const result = await service.findBySlug(slug);
      
      expect(organizationRepository.findBySlug).toHaveBeenCalledWith(slug);
      expect(result).toEqual(org);
    });

    it('should throw NotFoundError if organization not found', async () => {
      const slug = 'non-existent';
      organizationRepository.findBySlug.mockRejectedValue(new NotFoundError('Organization not found'));

      await expect(service.findBySlug(slug))
        .rejects.toThrow(NotFoundError);
    });
  });

  describe('findAndCountAllWithFilters', () => {
    it('should filter and paginate organizations', async () => {
      const filters = {
        name: 'Test',
        isActive: true,
        sort: 'createdAt',
        order: 'desc'
      };
      const options = {
        limit: 10,
        offset: 0
      };
      const result = {
        count: 2,
        rows: [
          { id: 'org-1', name: 'Test Organization 1' },
          { id: 'org-2', name: 'Test Organization 2' }
        ]
      };
      organizationRepository.findAndCountAllWithFilters.mockResolvedValue(result);

      const response = await service.findAndCountAllWithFilters(filters, options);
      
      expect(organizationRepository.findAndCountAllWithFilters).toHaveBeenCalledWith(
        { name: 'Test', isActive: true, sort: 'createdAt', order: 'desc' },
        { limit: 10, offset: 0 }
      );
      expect(response).toEqual(result);
    });

    it('should clean undefined or empty filter values', async () => {
      const filters = {
        name: 'Test',
        isActive: undefined,
        plan: ''
      };
      const options = { limit: 10, offset: 0 };
      organizationRepository.findAndCountAllWithFilters.mockResolvedValue({ count: 0, rows: [] });

      await service.findAndCountAllWithFilters(filters, options);
      
      expect(organizationRepository.findAndCountAllWithFilters).toHaveBeenCalledWith(
        { name: 'Test' },
        options
      );
    });
  });
});