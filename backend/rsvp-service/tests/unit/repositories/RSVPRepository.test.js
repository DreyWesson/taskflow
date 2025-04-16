const { NotFoundError } = require('../../../src/errors');

// Mock modules before requiring repository
jest.mock('../../../src/models', () => {
  const mockRSVP = {
    findAll: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    destroy: jest.fn(),
    count: jest.fn(),
    findAndCountAll: jest.fn(),
    sum: jest.fn()
  };
  
  const mockGuest = {
    findOne: jest.fn(),
    count: jest.fn() // Add count method to Guest model
  };
  
  return {
    RSVP: mockRSVP,
    Guest: mockGuest,
    sequelize: {
      Op: {
        or: Symbol('or'),
        iLike: Symbol('iLike'),
        ne: Symbol('ne'),
        contains: Symbol('contains')
      },
      fn: jest.fn().mockReturnValue({}),
      col: jest.fn().mockReturnValue({}),
      literal: jest.fn().mockReturnValue({}),
      transaction: jest.fn().mockImplementation(() => ({
        commit: jest.fn(),
        rollback: jest.fn()
      }))
    }
  };
});

jest.mock('../../../src/utils/RequestContext', () => ({
  getEventId: jest.fn().mockReturnValue('event-123')
}));

// Mock BaseRepository before requiring RSVPRepository
jest.mock('../../../src/repositories/BaseRepository', () => {
  return class MockBaseRepository {
    constructor() {
      this.model = require('../../../src/models').RSVP;
    }
    
    applyTenantScope(options = {}) {
      return {
        ...options,
        where: {
          ...options.where,
          eventId: 'event-123'
        }
      };
    }
    
    getTenantId() {
      return 'event-123';
    }
    
    async findAll(options = {}) {
      return this.model.findAll(options);
    }
    
    async findOne(options = {}) {
      return this.model.findOne(options);
    }
    
    async create(data, options = {}) {
      return this.model.create(data, options);
    }
    
    async update(id, data, options = {}) {
      await this.model.update(data, {
        ...options,
        where: {
          ...options.where,
          id,
          eventId: 'event-123'
        }
      });
      
      // Return updated record
      return {
        id,
        ...data
      };
    }
    
    async count(options = {}) {
      return this.model.count(options);
    }
  };
});

// Now require the RSVPRepository after all mocks are set up
const RSVPRepository = require('../../../src/repositories/RSVPRepository');
const models = require('../../../src/models');

describe('RSVPRepository', () => {
  let repository;
  
  beforeEach(() => {
    jest.clearAllMocks();
    repository = new RSVPRepository();
  });

  describe('findByGuestId', () => {
    it('should find RSVP by guest ID with event tenant filter', async () => {
      const guestId = 'guest-123';
      const rsvp = {
        id: 'rsvp-123',
        guestId,
        eventId: 'event-123',
        status: 'attending'
      };

      models.RSVP.findOne.mockResolvedValue(rsvp);

      const result = await repository.findByGuestId(guestId);
      
      expect(models.RSVP.findOne).toHaveBeenCalled();
      expect(result).toEqual(rsvp);
    });

    it('should return null when RSVP not found', async () => {
      const guestId = 'guest-456';

      models.RSVP.findOne.mockResolvedValue(null);

      const result = await repository.findByGuestId(guestId);
      
      expect(result).toBeNull();
    });
  });

  describe('createOrUpdate', () => {
    it('should update existing RSVP if found', async () => {
      const guestId = 'guest-123';
      const eventId = 'event-123';
      const data = {
        status: 'attending',
        plusOneCount: 2,
        comments: 'Looking forward to it!'
      };
      const existingRSVP = {
        id: 'rsvp-123',
        guestId,
        eventId,
        status: 'pending'
      };
      const updatedRSVP = {
        id: 'rsvp-123',
        ...data,
        responseDate: expect.any(Date)
      };

      // Mock the findByGuestId method to return the existing RSVP
      repository.findByGuestId = jest.fn().mockResolvedValue(existingRSVP);
      
      models.RSVP.update.mockResolvedValue([1]);

      const result = await repository.createOrUpdate(guestId, data);
      
      expect(repository.findByGuestId).toHaveBeenCalledWith(guestId, {});
      expect(models.RSVP.update).toHaveBeenCalled();
      expect(result).toMatchObject({
        id: 'rsvp-123',
        status: 'attending',
        plusOneCount: 2,
        comments: 'Looking forward to it!',
        responseDate: expect.any(Date)
      });
    });

    it('should create new RSVP if not found', async () => {
      const guestId = 'guest-123';
      const data = {
        status: 'attending',
        plusOneCount: 2,
        comments: 'Looking forward to it!'
      };
      const createdRSVP = {
        id: 'rsvp-123',
        guestId,
        eventId: 'event-123',
        ...data,
        responseDate: expect.any(Date)
      };

      // Mock findByGuestId to return null (no existing RSVP)
      repository.findByGuestId = jest.fn().mockResolvedValue(null);
      
      models.RSVP.create.mockResolvedValue(createdRSVP);

      const result = await repository.createOrUpdate(guestId, data);
      
      expect(repository.findByGuestId).toHaveBeenCalledWith(guestId, {});
      expect(models.RSVP.create).toHaveBeenCalled();
      
      // Check that the created object has the right properties
      const createCall = models.RSVP.create.mock.calls[0][0];
      expect(createCall).toMatchObject({
        guestId: 'guest-123',
        status: 'attending', 
        plusOneCount: 2,
        comments: 'Looking forward to it!',
        eventId: 'event-123',
        responseDate: expect.any(Date)
      });
      
      expect(result).toEqual(createdRSVP);
    });
  });

  describe('findAllWithGuestInfo', () => {
    it('should retrieve RSVPs with guest information', async () => {
      const filters = {
        status: 'attending',
        guestName: 'John'
      };
      const options = {
        limit: 10,
        offset: 0
      };
      
      await repository.findAllWithGuestInfo(filters, options);
      
      expect(models.RSVP.findAll).toHaveBeenCalled();
      
      // Check that the right properties were included in the query
      const findAllCall = models.RSVP.findAll.mock.calls[0][0];
      expect(findAllCall.where).toHaveProperty('eventId', 'event-123');
      expect(findAllCall.where).toHaveProperty('status', 'attending');
      expect(findAllCall.include[0].model).toBe(models.Guest);
      expect(findAllCall.include[0].as).toBe('guest');
      expect(findAllCall.include[0].required).toBe(true);
      expect(findAllCall.limit).toBe(10);
      expect(findAllCall.offset).toBe(0);
    });

    it('should filter by schedule item attendance', async () => {
      const filters = {
        scheduleItemId: 'schedule-123'
      };
      
      await repository.findAllWithGuestInfo(filters, {});
      
      expect(models.RSVP.findAll).toHaveBeenCalled();
      
      // Check that the scheduleItems filter was applied correctly
      const findAllCall = models.RSVP.findAll.mock.calls[0][0];
      expect(findAllCall.where).toHaveProperty('eventId', 'event-123');
      expect(findAllCall.where.scheduleItems).toBeDefined();
      
      const scheduleItemFilter = findAllCall.where.scheduleItems;
      const containsSymbol = Object.getOwnPropertySymbols(scheduleItemFilter)[0];
      expect(String(containsSymbol)).toBe('Symbol(contains)');
      
      const containsValue = scheduleItemFilter[containsSymbol];
      expect(containsValue).toEqual([{ id: 'schedule-123', attending: true }]);
    });
  });

  describe('findAndCountAllWithGuestInfo', () => {
    it('should apply pagination and return counts along with results', async () => {
      const filters = {
        status: 'attending'
      };
      const options = {
        limit: 10,
        offset: 0,
        order: [['responseDate', 'DESC']]
      };
      const result = {
        count: 25,
        rows: [
          { id: 'rsvp-1', status: 'attending', guest: { fullName: 'Guest 1' } },
          { id: 'rsvp-2', status: 'attending', guest: { fullName: 'Guest 2' } }
        ]
      };

      models.RSVP.findAndCountAll.mockResolvedValue(result);

      const response = await repository.findAndCountAllWithGuestInfo(filters, options);
      
      expect(models.RSVP.findAndCountAll).toHaveBeenCalled();
      
      // Check that the right properties were included in the query
      const findAndCountCall = models.RSVP.findAndCountAll.mock.calls[0][0];
      expect(findAndCountCall.where).toHaveProperty('eventId', 'event-123');
      expect(findAndCountCall.where).toHaveProperty('status', 'attending');
      expect(findAndCountCall.include[0].model).toBe(models.Guest);
      expect(findAndCountCall.distinct).toBe(true);
      
      expect(response).toEqual(result);
    });
  });

  describe('getRSVPStatistics', () => {
    it('should gather comprehensive RSVP statistics', async () => {
      const statusStats = [
        { 
          status: 'attending', 
          get: jest.fn()
            .mockReturnValueOnce(50)  // count
            .mockReturnValueOnce(20)  // plusOneTotal
        },
        { 
          status: 'not_attending', 
          get: jest.fn()
            .mockReturnValueOnce(30)
            .mockReturnValueOnce(0)
        },
        { 
          status: 'maybe', 
          get: jest.fn()
            .mockReturnValueOnce(20)
            .mockReturnValueOnce(0)
        }
      ];
      
      const dietaryStats = [
        { restriction: 'Vegetarian', count: '15' },
        { restriction: 'Gluten-free', count: '8' }
      ];
      
      models.RSVP.findAll.mockResolvedValueOnce(statusStats);
      models.RSVP.findAll.mockResolvedValueOnce(dietaryStats);
      models.Guest.count.mockResolvedValue(100);
  
      const result = await repository.getRSVPStatistics();
      
      expect(models.RSVP.findAll).toHaveBeenCalledTimes(2);
      expect(models.Guest.count).toHaveBeenCalledWith({
        where: { eventId: 'event-123' }
      });
      
      // Check that we're getting reasonable statistics back
      expect(result).toHaveProperty('byStatus.attending.count', 50);
      expect(result).toHaveProperty('byStatus.attending.plusOnes', 20);
      expect(result).toHaveProperty('byStatus.not_attending.count', 30);
      expect(result).toHaveProperty('totalAttending', 70); // 50 + 20
      expect(result).toHaveProperty('totalResponded', 100); // 50 + 30 + 20
      expect(result).toHaveProperty('totalGuests', 100);
      expect(result).toHaveProperty('responseRate', 100); // (50+30+20)/100 * 100
      expect(result).toHaveProperty('dietaryRestrictions', {
        'Vegetarian': 15,
        'Gluten-free': 8
      });
    });
  });
});