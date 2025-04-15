// // const BaseRepository = require('../../../src/repositories/BaseRepository');
// // const requestContext = require('../../../src/utils/RequestContext');
// // const { NotFoundError } = require('../../../src/errors');

// // jest.mock('../../../src/utils/RequestContext', () => ({
// //   getTenantId: jest.fn(),
// //   getOrganizationId: jest.fn()
// // }));

// // describe('BaseRepository', () => {
// //   let repository;
// //   let mockModel;
// //   let mockTransaction;
// //   let mockSequelize;

// //   beforeEach(() => {
// //     mockModel = {
// //       findAll: jest.fn().mockResolvedValue(['item1', 'item2']),
// //       findOne: jest.fn(),
// //       create: jest.fn(),
// //       update: jest.fn().mockResolvedValue([1]),
// //       destroy: jest.fn().mockResolvedValue(1),
// //       count: jest.fn().mockResolvedValue(5)
// //     };

// //     mockTransaction = {
// //       commit: jest.fn().mockResolvedValue(null),
// //       rollback: jest.fn().mockResolvedValue(null)
// //     };

// //     mockSequelize = {
// //       transaction: jest.fn().mockResolvedValue(mockTransaction)
// //     };

// //     jest.spyOn(requestContext, 'getOrganizationId').mockReturnValue('org-123');

// //     repository = new BaseRepository(mockModel, {
// //       tenantRequired: true,
// //       tenantField: 'organizationId'
// //     });
    
// //     // Adding sequelize mock to repository
// //     repository.sequelize = mockSequelize;
// //   });

// //   describe('getTenantId', () => {
// //     it('should return organizationId from requestContext', () => {
// //       const result = repository.getTenantId();
// //       expect(result).toBe('org-123');
// //       expect(requestContext.getOrganizationId).toHaveBeenCalled();
// //     });

// //     it('should throw error when tenant is required but not found', () => {
// //       requestContext.getOrganizationId.mockReturnValue(null);
      
// //       expect(() => repository.getTenantId()).toThrow('Tenant ID is required but not found in request context');
// //     });

// //     it('should not throw error when tenant is not required', () => {
// //       requestContext.getOrganizationId.mockReturnValue(null);
      
// //       const optionalRepository = new BaseRepository(mockModel, {
// //         tenantRequired: false,
// //         tenantField: 'organizationId'
// //       });
      
// //       expect(() => optionalRepository.getTenantId()).not.toThrow();
// //       expect(optionalRepository.getTenantId()).toBeNull();
// //     });
// //   });

// //   describe('applyTenantScope', () => {
// //     it('should add tenant ID to where clause', () => {
// //       const options = { where: { status: 'active' } };
      
// //       const result = repository.applyTenantScope(options);
      
// //       expect(result).toEqual({
// //         where: {
// //           status: 'active',
// //           organizationId: 'org-123'
// //         }
// //       });
// //     });

// //     it('should create where clause if not provided', () => {
// //       const options = { order: [['createdAt', 'DESC']] };
      
// //       const result = repository.applyTenantScope(options);
      
// //       expect(result).toEqual({
// //         where: {
// //           organizationId: 'org-123'
// //         },
// //         order: [['createdAt', 'DESC']]
// //       });
// //     });

// //     it('should return options unchanged if no tenant ID', () => {
// //       requestContext.getOrganizationId.mockReturnValue(null);
      
// //       const optionalRepository = new BaseRepository(mockModel, {
// //         tenantRequired: false,
// //         tenantField: 'organizationId'
// //       });
      
// //       const options = { where: { status: 'active' } };
// //       const result = optionalRepository.applyTenantScope(options);
      
// //       expect(result).toEqual(options);
// //     });
// //   });

// //   describe('findById', () => {
// //     it('should find record and return it', async () => {
// //       const record = { id: '123', name: 'Test', organizationId: 'org-123' };
// //       mockModel.findOne.mockResolvedValue(record);
      
// //       const result = await repository.findById('123');
      
// //       expect(mockModel.findOne).toHaveBeenCalledWith({
// //         where: {
// //           id: '123',
// //           organizationId: 'org-123'
// //         }
// //       });
// //       expect(result).toEqual(record);
// //     });

// //     it('should throw NotFoundError when record not found', async () => {
// //       mockModel.findOne.mockResolvedValue(null);
// //       mockModel.name = 'TestModel';
      
// //       await expect(repository.findById('123'))
// //         .rejects.toThrow(NotFoundError);
      
// //       expect(mockModel.findOne).toHaveBeenCalled();
// //     });
// //   });

// //   describe('withTransaction', () => {
// //     it('should execute callback with transaction and commit on success', async () => {
// //       const mockCallback = jest.fn().mockResolvedValue('result');
      
// //       const result = await repository.withTransaction(mockCallback);
      
// //       expect(mockSequelize.transaction).toHaveBeenCalled();
// //       expect(mockCallback).toHaveBeenCalledWith(mockTransaction);
// //       expect(mockTransaction.commit).toHaveBeenCalled();
// //       expect(mockTransaction.rollback).not.toHaveBeenCalled();
// //       expect(result).toBe('result');
// //     });

// //     it('should rollback transaction on error', async () => {
// //       const error = new Error('Test error');
// //       const mockCallback = jest.fn().mockRejectedValue(error);
      
// //       await expect(repository.withTransaction(mockCallback))
// //         .rejects.toThrow(error);
      
// //       expect(mockSequelize.transaction).toHaveBeenCalled();
// //       expect(mockCallback).toHaveBeenCalledWith(mockTransaction);
// //       expect(mockTransaction.commit).not.toHaveBeenCalled();
// //       expect(mockTransaction.rollback).toHaveBeenCalled();
// //     });
// //   });
// // });
// const { sequelize } = require('../../../src/models');
// const BaseRepository = require('../../../src/repositories/BaseRepository');
// const { NotFoundError } = require('../../../src/errors');

// describe('BaseRepository', () => {
//   let repository;
//   let mockModel;

//   beforeEach(() => {
//     // Create a mock model
//     mockModel = {
//       name: 'MockModel',
//       findOne: jest.fn(),
//       create: jest.fn(),
//       update: jest.fn(),
//       destroy: jest.fn(),
//       count: jest.fn()
//     };

//     // Mock request context
//     jest.mock('../../../src/utils/RequestContext', () => ({
//       getOrganizationId: jest.fn().mockReturnValue('mock-org-id')
//     }));

//     // Create repository instance
//     repository = new BaseRepository(mockModel);
//   });

//   afterEach(() => {
//     jest.clearAllMocks();
//   });

//   describe('withTransaction', () => {
//     it('should execute callback with transaction and commit on success', async () => {
//       // Mock transaction
//       const mockTransaction = {
//         commit: jest.fn(),
//         rollback: jest.fn()
//       };
      
//       // Mock sequelize transaction
//       sequelize.transaction.mockResolvedValue(mockTransaction);

//       // Callback that resolves
//       const mockCallback = jest.fn().mockResolvedValue('success');

//       // Execute transaction
//       const result = await repository.withTransaction(mockCallback);

//       // Assertions
//       expect(result).toBe('success');
//       expect(sequelize.transaction).toHaveBeenCalled();
//       expect(mockCallback).toHaveBeenCalledWith(mockTransaction);
//       expect(mockTransaction.commit).toHaveBeenCalled();
//       expect(mockTransaction.rollback).not.toHaveBeenCalled();
//     });

//     it('should rollback transaction on error', async () => {
//       // Mock transaction
//       const mockTransaction = {
//         commit: jest.fn(),
//         rollback: jest.fn()
//       };
      
//       // Mock sequelize transaction
//       sequelize.transaction.mockResolvedValue(mockTransaction);

//       // Callback that throws an error
//       const error = new Error('Test error');
//       const mockCallback = jest.fn().mockRejectedValue(error);

//       // Execute and expect error
//       await expect(repository.withTransaction(mockCallback))
//         .rejects.toThrow(error);

//       // Assertions
//       expect(sequelize.transaction).toHaveBeenCalled();
//       expect(mockCallback).toHaveBeenCalledWith(mockTransaction);
//       expect(mockTransaction.rollback).toHaveBeenCalled();
//       expect(mockTransaction.commit).not.toHaveBeenCalled();
//     });
//   });
// });

// First, mock the modules at the top level
jest.mock('../../../src/models', () => ({
  sequelize: {
    transaction: jest.fn()
  },
  models: {}
}));

jest.mock('../../../src/utils/RequestContext', () => ({
  getOrganizationId: jest.fn().mockReturnValue('mock-org-id')
}));

// Import the mocked modules
const { sequelize } = require('../../../src/models');
const BaseRepository = require('../../../src/repositories/BaseRepository');
const { NotFoundError } = require('../../../src/errors');

describe('BaseRepository', () => {
  let repository;
  let mockModel;

  beforeEach(() => {
    // Create a mock model
    mockModel = {
      name: 'MockModel',
      findAll: jest.fn(),
      findOne: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      destroy: jest.fn(),
      count: jest.fn()
    };

    // Create repository instance
    repository = new BaseRepository(mockModel);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('withTransaction', () => {
    it('should execute callback with transaction and commit on success', async () => {
      // Mock transaction
      const mockTransaction = {
        commit: jest.fn().mockResolvedValue(undefined),
        rollback: jest.fn().mockResolvedValue(undefined)
      };

      // Setup the mock to return the transaction object
      sequelize.transaction.mockResolvedValue(mockTransaction);

      // Callback that resolves
      const mockCallback = jest.fn().mockResolvedValue('success');

      // Execute transaction
      const result = await repository.withTransaction(mockCallback);

      // Assertions
      expect(result).toBe('success');
      expect(sequelize.transaction).toHaveBeenCalled();
      expect(mockCallback).toHaveBeenCalledWith(mockTransaction);
      expect(mockTransaction.commit).toHaveBeenCalled();
      expect(mockTransaction.rollback).not.toHaveBeenCalled();
    });

    it('should rollback transaction on error', async () => {
      // Mock transaction
      const mockTransaction = {
        commit: jest.fn().mockResolvedValue(undefined),
        rollback: jest.fn().mockResolvedValue(undefined)
      };

      // Setup the mock to return the transaction object
      sequelize.transaction.mockResolvedValue(mockTransaction);

      // Callback that throws an error
      const error = new Error('Test error');
      const mockCallback = jest.fn().mockRejectedValue(error);

      // Execute and expect error
      await expect(repository.withTransaction(mockCallback))
        .rejects.toThrow(error);

      // Assertions
      expect(sequelize.transaction).toHaveBeenCalled();
      expect(mockCallback).toHaveBeenCalledWith(mockTransaction);
      expect(mockTransaction.rollback).toHaveBeenCalled();
      expect(mockTransaction.commit).not.toHaveBeenCalled();
    });
  });
});