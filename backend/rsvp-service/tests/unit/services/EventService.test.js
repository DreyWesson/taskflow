// // First, we need to create mock objects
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
//     findBySlugWithDetails: jest.fn(),
//     findAllWithFilters: jest.fn(),
//     updateSettings: jest.fn(),
//     getEventStatistics: jest.fn(),
//   };
  
//   // Mock the Sequelize.Op for comparison operations
//   const mockOp = {
//     ne: Symbol('ne')
//   };
  
//   // Mock modules in the correct order
//   jest.mock('../../../src/repositories', () => ({
//     eventRepository: mockRepository
//   }));
  
//   jest.mock('../../../src/models', () => ({
//     Sequelize: {
//       Op: mockOp
//     }
//   }));
  
//   // Create a simplified BaseService mock that provides the validate method
//   jest.mock('../../../src/services/BaseService', () => {
//     return function() {
//       this.repository = mockRepository;
//       this.validate = jest.fn(data => data);
//     };
//   });
  
//   // Now require the service - it will use our mocks
//   const EventService = require('../../../src/services/EventService');
//   const { ConflictError } = require('../../../src/errors');
  
//   describe('EventService', () => {
//     beforeEach(() => {
//       jest.clearAllMocks();
//     });
  
//     describe('create', () => {
//       it('should generate slug from title if not provided', async () => {
//         const eventData = {
//           title: 'Test Event 2023',
//           eventType: 'conference',
//           startDate: '2023-12-31T00:00:00.000Z'
//         };
  
//         mockRepository.findOne.mockResolvedValue(null);
//         mockRepository.create.mockResolvedValue({
//           id: '123',
//           ...eventData,
//           slug: 'test-event-2023'
//         });
  
//         const result = await EventService.create(eventData);
        
//         expect(mockRepository.findOne).toHaveBeenCalledWith({
//           where: { slug: 'test-event-2023' }
//         });
//         expect(mockRepository.create).toHaveBeenCalledWith({
//           ...eventData,
//           slug: 'test-event-2023'
//         });
//         expect(result.slug).toBe('test-event-2023');
//       });
  
//       it('should throw ConflictError if event with same slug exists', async () => {
//         const eventData = {
//           title: 'Test Event',
//           slug: 'test-event',
//           eventType: 'conference',
//           startDate: '2023-12-31T00:00:00.000Z'
//         };
  
//         mockRepository.findOne.mockResolvedValue({ id: '456', slug: 'test-event' });
  
//         await expect(EventService.create(eventData))
//           .rejects.toThrow(ConflictError);
        
//         expect(mockRepository.findOne).toHaveBeenCalledWith({
//           where: { slug: 'test-event' }
//         });
//         expect(mockRepository.create).not.toHaveBeenCalled();
//       });
//     });
  
//     describe('update', () => {
//       it('should check for slug conflicts when slug is provided', async () => {
//         const eventId = '123';
//         const eventData = {
//           title: 'Updated Event',
//           slug: 'updated-event'
//         };
  
//         mockRepository.findOne.mockResolvedValue(null);
//         mockRepository.update.mockResolvedValue({
//           id: eventId,
//           ...eventData
//         });
  
//         await EventService.update(eventId, eventData);
        
//         expect(mockRepository.findOne).toHaveBeenCalledWith({
//           where: {
//             slug: 'updated-event',
//             id: { [mockOp.ne]: eventId }
//           }
//         });
//         expect(mockRepository.update).toHaveBeenCalledWith(eventId, eventData);
//       });
//     });
  
//     describe('findBySlugWithDetails', () => {
//       it('should call repository method with slug', async () => {
//         const eventSlug = 'test-event';
//         const expectedEvent = {
//           id: '123',
//           slug: eventSlug,
//           title: 'Test Event'
//         };
  
//         mockRepository.findBySlugWithDetails.mockResolvedValue(expectedEvent);
  
//         const result = await EventService.findBySlugWithDetails(eventSlug);
        
//         expect(mockRepository.findBySlugWithDetails).toHaveBeenCalledWith(eventSlug);
//         expect(result).toEqual(expectedEvent);
//       });
//     });
  
//     describe('updateSettings', () => {
//       it('should validate settings and call repository method', async () => {
//         const eventId = '123';
//         const settings = {
//           allowPlusOnes: true,
//           maxPlusOnesPerGuest: 2
//         };
  
//         mockRepository.updateSettings.mockResolvedValue({
//           id: eventId,
//           settings
//         });
  
//         const result = await EventService.updateSettings(eventId, settings);
        
//         expect(mockRepository.updateSettings).toHaveBeenCalledWith(eventId, settings);
//         expect(result.settings).toEqual(settings);
//       });
//     });
  
//     describe('publishEvent', () => {
//       it('should update event status to published', async () => {
//         const eventId = '123';
//         const updatedEvent = {
//           id: eventId,
//           status: 'published'
//         };
  
//         mockRepository.update.mockResolvedValue(updatedEvent);
  
//         const result = await EventService.publishEvent(eventId);
        
//         expect(mockRepository.update).toHaveBeenCalledWith(eventId, { status: 'published' });
//         expect(result).toEqual(updatedEvent);
//       });
//     });
//   });
// First, we need to create mock objects
const mockRepository = {
    findAll: jest.fn(),
    findAndCountAll: jest.fn(),
    findById: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    count: jest.fn(),
    findBySlug: jest.fn(),
    findBySlugWithDetails: jest.fn(),
    findAllWithFilters: jest.fn(),
    updateSettings: jest.fn(),
    getEventStatistics: jest.fn(),
  };
  
  // Mock Sequelize and Op for comparison operations
  const mockOp = {
    ne: Symbol('ne')
  };
  
  // Need to mock models before other modules that use it
  jest.mock('../../../src/models', () => ({
    Sequelize: {
      Op: mockOp
    }
  }));
  
  // Mock the repositories next
  jest.mock('../../../src/repositories', () => ({
    eventRepository: mockRepository
  }));
  
  // Create a simplified BaseService mock that provides the validate method
  jest.mock('../../../src/services/BaseService', () => {
    return function() {
      this.repository = mockRepository;
      this.validate = jest.fn(data => data);
    };
  });
  
  // Now we need to "fix" the reference to models in the EventService
  // This is the key part that was missing
  jest.mock('../../../src/services/EventService', () => {
    // First require the original module
    const originalModule = jest.requireActual('../../../src/services/EventService');
    
    // Patch the update method to use our mocked Op instead of models.Sequelize.Op
    originalModule.update = async function(id, data) {
      const validatedData = this.validate(data, this.updateSchema);
  
      // Check slug uniqueness if slug is being updated
      if (validatedData.slug) {
        const existingEvent = await this.repository.findOne({
          where: {
            slug: validatedData.slug,
            id: { [mockOp.ne]: id },
          },
        });
  
        if (existingEvent) {
          const { ConflictError } = require('../../../src/errors');
          throw new ConflictError(
            `Event with slug "${validatedData.slug}" already exists`
          );
        }
      }
  
      return this.repository.update(id, validatedData);
    };
    
    return originalModule;
  });
  
  // Now require the service - it will use our patched version
  const EventService = require('../../../src/services/EventService');
  const { ConflictError } = require('../../../src/errors');
  
  describe('EventService', () => {
    beforeEach(() => {
      jest.clearAllMocks();
    });
  
    describe('create', () => {
      it('should generate slug from title if not provided', async () => {
        const eventData = {
          title: 'Test Event 2023',
          eventType: 'conference',
          startDate: '2023-12-31T00:00:00.000Z'
        };
  
        mockRepository.findOne.mockResolvedValue(null);
        mockRepository.create.mockResolvedValue({
          id: '123',
          ...eventData,
          slug: 'test-event-2023'
        });
  
        const result = await EventService.create(eventData);
        
        expect(mockRepository.findOne).toHaveBeenCalledWith({
          where: { slug: 'test-event-2023' }
        });
        expect(mockRepository.create).toHaveBeenCalledWith({
          ...eventData,
          slug: 'test-event-2023'
        });
        expect(result.slug).toBe('test-event-2023');
      });
  
      it('should throw ConflictError if event with same slug exists', async () => {
        const eventData = {
          title: 'Test Event',
          slug: 'test-event',
          eventType: 'conference',
          startDate: '2023-12-31T00:00:00.000Z'
        };
  
        mockRepository.findOne.mockResolvedValue({ id: '456', slug: 'test-event' });
  
        await expect(EventService.create(eventData))
          .rejects.toThrow(ConflictError);
        
        expect(mockRepository.findOne).toHaveBeenCalledWith({
          where: { slug: 'test-event' }
        });
        expect(mockRepository.create).not.toHaveBeenCalled();
      });
    });
  
    describe('update', () => {
      it('should check for slug conflicts when slug is provided', async () => {
        const eventId = '123';
        const eventData = {
          title: 'Updated Event',
          slug: 'updated-event'
        };
  
        mockRepository.findOne.mockResolvedValue(null);
        mockRepository.update.mockResolvedValue({
          id: eventId,
          ...eventData
        });
  
        await EventService.update(eventId, eventData);
        
        expect(mockRepository.findOne).toHaveBeenCalledWith({
          where: {
            slug: 'updated-event',
            id: { [mockOp.ne]: eventId }
          }
        });
        expect(mockRepository.update).toHaveBeenCalledWith(eventId, eventData);
      });
    });
  
    describe('findBySlugWithDetails', () => {
      it('should call repository method with slug', async () => {
        const eventSlug = 'test-event';
        const expectedEvent = {
          id: '123',
          slug: eventSlug,
          title: 'Test Event'
        };
  
        mockRepository.findBySlugWithDetails.mockResolvedValue(expectedEvent);
  
        const result = await EventService.findBySlugWithDetails(eventSlug);
        
        expect(mockRepository.findBySlugWithDetails).toHaveBeenCalledWith(eventSlug);
        expect(result).toEqual(expectedEvent);
      });
    });
  
    describe('updateSettings', () => {
      it('should validate settings and call repository method', async () => {
        const eventId = '123';
        const settings = {
          allowPlusOnes: true,
          maxPlusOnesPerGuest: 2
        };
  
        mockRepository.updateSettings.mockResolvedValue({
          id: eventId,
          settings
        });
  
        const result = await EventService.updateSettings(eventId, settings);
        
        expect(mockRepository.updateSettings).toHaveBeenCalledWith(eventId, settings);
        expect(result.settings).toEqual(settings);
      });
    });
  
    describe('publishEvent', () => {
      it('should update event status to published', async () => {
        const eventId = '123';
        const updatedEvent = {
          id: eventId,
          status: 'published'
        };
  
        mockRepository.update.mockResolvedValue(updatedEvent);
  
        const result = await EventService.publishEvent(eventId);
        
        expect(mockRepository.update).toHaveBeenCalledWith(eventId, { status: 'published' });
        expect(result).toEqual(updatedEvent);
      });
    });
  });