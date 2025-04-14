const BaseService = require('../../../src/services/BaseService');

describe('BaseService', () => {
  let service;
  let mockRepository;

  beforeEach(() => {
    mockRepository = {
      findAll: jest.fn().mockResolvedValue(['item1', 'item2']),
      findAndCountAll: jest.fn().mockResolvedValue({ count: 2, rows: ['item1', 'item2'] }),
      findById: jest.fn().mockResolvedValue({ id: '123' }),
      findOne: jest.fn().mockResolvedValue({ id: '123' }),
      create: jest.fn().mockResolvedValue({ id: '123', name: 'New Item' }),
      update: jest.fn().mockResolvedValue({ id: '123', name: 'Updated Item' }),
      delete: jest.fn().mockResolvedValue(true),
      count: jest.fn().mockResolvedValue(5)
    };
    service = new BaseService(mockRepository);
  });

  describe('findAll', () => {
    it('should call repository findAll with provided options', async () => {
      const options = { where: { status: 'active' } };
      await service.findAll(options);
      expect(mockRepository.findAll).toHaveBeenCalledWith(options);
    });

    it('should return data from repository', async () => {
      const result = await service.findAll();
      expect(result).toEqual(['item1', 'item2']);
    });
  });

  describe('findById', () => {
    it('should call repository findById with provided id and options', async () => {
      const options = { include: ['related'] };
      await service.findById('123', options);
      expect(mockRepository.findById).toHaveBeenCalledWith('123', options);
    });

    it('should return data from repository', async () => {
      const result = await service.findById('123');
      expect(result).toEqual({ id: '123' });
    });
  });

  describe('create', () => {
    it('should call repository create with provided data and options', async () => {
      const data = { name: 'New Item' };
      const options = { transaction: {} };
      await service.create(data, options);
      expect(mockRepository.create).toHaveBeenCalledWith(data, options);
    });

    it('should return data from repository', async () => {
      const data = { name: 'New Item' };
      const result = await service.create(data);
      expect(result).toEqual({ id: '123', name: 'New Item' });
    });
  });

  describe('update', () => {
    it('should call repository update with provided id, data and options', async () => {
      const data = { name: 'Updated Item' };
      const options = { transaction: {} };
      await service.update('123', data, options);
      expect(mockRepository.update).toHaveBeenCalledWith('123', data, options);
    });

    it('should return data from repository', async () => {
      const data = { name: 'Updated Item' };
      const result = await service.update('123', data);
      expect(result).toEqual({ id: '123', name: 'Updated Item' });
    });
  });

  describe('delete', () => {
    it('should call repository delete with provided id and options', async () => {
      const options = { force: true };
      await service.delete('123', options);
      expect(mockRepository.delete).toHaveBeenCalledWith('123', options);
    });

    it('should return result from repository', async () => {
      const result = await service.delete('123');
      expect(result).toBe(true);
    });
  });
});