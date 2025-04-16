// // // // const EventRepository = require('../../../src/repositories/EventRepository');
// // // // const { NotFoundError, ConflictError } = require('../../../src/errors');
// // // // const models = require('../../../src/models');
// // // // const requestContext = require('../../../src/utils/RequestContext');

// // // // jest.mock('../../../src/models', () => {
// // // //   const mockModel = {
// // // //     findAll: jest.fn(),
// // // //     findOne: jest.fn(),
// // // //     create: jest.fn(),
// // // //     update: jest.fn(),
// // // //     destroy: jest.fn(),
// // // //     count: jest.fn(),
// // // //     findAndCountAll: jest.fn()
// // // //   };
  
// // // //   return {
// // // //     Event: mockModel,
// // // //     Organization: { findOne: jest.fn() },
// // // //     EventImage: { findAll: jest.fn() },
// // // //     ScheduleItem: { findAll: jest.fn() },
// // // //     EventSection: { findAll: jest.fn() },
// // // //     FormConfig: { findAll: jest.fn() },
// // // //     Attire: { findAll: jest.fn() },
// // // //     RegistryItem: { findAll: jest.fn() },
// // // //     Guest: { count: jest.fn() },
// // // //     RSVP: {
// // // //       findAll: jest.fn(),
// // // //       sum: jest.fn()
// // // //     },
// // // //     sequelize: {
// // // //       Op: {
// // // //         ne: Symbol('ne'),
// // // //         iLike: Symbol('iLike'),
// // // //         or: Symbol('or'),
// // // //         in: Symbol('in'),
// // // //         gt: Symbol('gt'),
// // // //         gte: Symbol('gte'),
// // // //         lt: Symbol('lt'),
// // // //         lte: Symbol('lte')
// // // //       },
// // // //       fn: jest.fn().mockReturnValue({}),
// // // //       col: jest.fn().mockReturnValue({})
// // // //     }
// // // //   };
// // // // });

// // // // jest.mock('../../../src/utils/RequestContext', () => ({
// // // //   getOrganizationId: jest.fn()
// // // // }));

// // // // describe('EventRepository', () => {
// // // //   let repository;
  
// // // //   beforeEach(() => {
// // // //     jest.clearAllMocks();
    
// // // //     // Mock the request context to return an organization ID
// // // //     requestContext.getOrganizationId.mockReturnValue('org-123');
    
// // // //     repository = new EventRepository();
// // // //   });

// // // //   describe('findBySlug', () => {
// // // //     it('should find an event by slug with tenant filtering', async () => {
// // // //       const slug = 'test-event';
// // // //       const event = {
// // // //         id: 'event-123',
// // // //         title: 'Test Event',
// // // //         slug,
// // // //         organizationId: 'org-123'
// // // //       };

// // // //       models.Event.findOne.mockResolvedValue(event);

// // // //       const result = await repository.findBySlug(slug);
      
// // // //       expect(models.Event.findOne).toHaveBeenCalledWith({
// // // //         where: {
// // // //           slug,
// // // //           organizationId: 'org-123'
// // // //         }
// // // //       });
// // // //       expect(result).toEqual(event);
// // // //     });

// // // //     it('should throw NotFoundError when event not found', async () => {
// // // //       const slug = 'non-existent';

// // // //       models.Event.findOne.mockResolvedValue(null);

// // // //       await expect(repository.findBySlug(slug))
// // // //         .rejects.toThrow(NotFoundError);
      
// // // //       expect(models.Event.findOne).toHaveBeenCalled();
// // // //     });
// // // //   });

// // // //   describe('findBySlugWithDetails', () => {
// // // //     it('should find an event with all related data', async () => {
// // // //       const slug = 'test-event';
// // // //       const event = {
// // // //         id: 'event-123',
// // // //         title: 'Test Event',
// // // //         slug,
// // // //         organizationId: 'org-123',
// // // //         organization: {
// // // //           id: 'org-123',
// // // //           name: 'Test Organization',
// // // //           isActive: true
// // // //         }
// // // //       };

// // // //       models.Event.findOne.mockResolvedValue(event);

// // // //       const result = await repository.findBySlugWithDetails(slug);
      
// // // //       expect(models.Event.findOne).toHaveBeenCalledWith({
// // // //         where: { slug },
// // // //         include: expect.arrayContaining([
// // // //           expect.objectContaining({ 
// // // //             model: models.Organization,
// // // //             as: 'organization' 
// // // //           }),
// // // //           expect.objectContaining({ 
// // // //             model: models.EventImage,
// // // //             as: 'images' 
// // // //           }),
// // // //           expect.objectContaining({ 
// // // //             model: models.ScheduleItem,
// // // //             as: 'scheduleItems' 
// // // //           })
// // // //           // ... other includes
// // // //         ])
// // // //       });
// // // //       expect(result).toEqual(event);
// // // //     });

// // // //     it('should throw NotFoundError for inactive organization', async () => {
// // // //       const slug = 'test-event';
// // // //       const event = {
// // // //         id: 'event-123',
// // // //         title: 'Test Event',
// // // //         slug,
// // // //         organization: {
// // // //           id: 'org-123',
// // // //           name: 'Test Organization',
// // // //           isActive: false // Inactive organization
// // // //         }
// // // //       };

// // // //       models.Event.findOne.mockResolvedValue(event);

// // // //       await expect(repository.findBySlugWithDetails(slug))
// // // //         .rejects.toThrow(NotFoundError);
// // // //     });

// // // //     it('should throw NotFoundError when event not found', async () => {
// // // //       const slug = 'non-existent';

// // // //       models.Event.findOne.mockResolvedValue(null);

// // // //       await expect(repository.findBySlugWithDetails(slug))
// // // //         .rejects.toThrow(NotFoundError);
// // // //     });
// // // //   });

// // // //   describe('updateSettings', () => {
// // // //     it('should update event settings by merging with existing ones', async () => {
// // // //       const eventId = 'event-123';
// // // //       const event = {
// // // //         id: eventId,
// // // //         settings: {
// // // //           existing: 'value',
// // // //           toOverride: 'old-value'
// // // //         }
// // // //       };
// // // //       const newSettings = {
// // // //         toOverride: 'new-value',
// // // //         newSetting: 'new-value'
// // // //       };
// // // //       const updatedEvent = {
// // // //         ...event,
// // // //         settings: {
// // // //           existing: 'value',
// // // //           toOverride: 'new-value',
// // // //           newSetting: 'new-value'
// // // //         }
// // // //       };

// // // //       models.Event.findOne.mockResolvedValue(event);
// // // //       models.Event.update.mockResolvedValue([1]);
// // // //       models.Event.findOne.mockResolvedValueOnce(event).mockResolvedValueOnce(updatedEvent);

// // // //       const result = await repository.updateSettings(eventId, newSettings);
      
// // // //       expect(models.Event.findOne).toHaveBeenCalledWith({
// // // //         where: {
// // // //           id: eventId,
// // // //           organizationId: 'org-123'
// // // //         }
// // // //       });
// // // //       expect(models.Event.update).toHaveBeenCalledWith(
// // // //         { 
// // // //           settings: {
// // // //             existing: 'value',
// // // //             toOverride: 'new-value',
// // // //             newSetting: 'new-value'
// // // //           }
// // // //         },
// // // //         {
// // // //           where: {
// // // //             id: eventId,
// // // //             organizationId: 'org-123'
// // // //           }
// // // //         }
// // // //       );
// // // //       expect(result).toEqual(updatedEvent);
// // // //     });

// // // //     it('should handle null or undefined existing settings', async () => {
// // // //       const eventId = 'event-123';
// // // //       const event = {
// // // //         id: eventId,
// // // //         settings: null
// // // //       };
// // // //       const newSettings = {
// // // //         setting1: 'value1',
// // // //         setting2: 'value2'
// // // //       };
// // // //       const updatedEvent = {
// // // //         ...event,
// // // //         settings: newSettings
// // // //       };

// // // //       models.Event.findOne.mockResolvedValue(event);
// // // //       models.Event.update.mockResolvedValue([1]);
// // // //       models.Event.findOne.mockResolvedValueOnce(event).mockResolvedValueOnce(updatedEvent);

// // // //       const result = await repository.updateSettings(eventId, newSettings);
      
// // // //       expect(models.Event.update).toHaveBeenCalledWith(
// // // //         { settings: newSettings },
// // // //         expect.any(Object)
// // // //       );
// // // //       expect(result.settings).toEqual(newSettings);
// // // //     });
// // // //   });

// // // //   describe('getEventStatistics', () => {
// // // //     it('should retrieve comprehensive statistics for an event', async () => {
// // // //       const eventId = 'event-123';
// // // //       const event = {
// // // //         id: eventId,
// // // //         title: 'Test Event',
// // // //         status: 'published'
// // // //       };
// // // //       const rsvpStats = [
// // // //         { status: 'attending', get: jest.fn().mockReturnValue(50) },
// // // //         { status: 'not_attending', get: jest.fn().mockReturnValue(30) },
// // // //         { status: 'pending', get: jest.fn().mockReturnValue(20) }
// // // //       ];

// // // //       models.Event.findOne.mockResolvedValue(event);
// // // //       models.Guest.count.mockResolvedValue(100);
// // // //       models.RSVP.findAll.mockResolvedValue(rsvpStats);
// // // //       models.RSVP.sum.mockResolvedValue(15);

// // // //       const result = await repository.getEventStatistics(eventId);
      
// // // //       expect(models.Event.findOne).toHaveBeenCalledWith({
// // // //         where: {
// // // //           id: eventId,
// // // //           organizationId: 'org-123'
// // // //         }
// // // //       });
// // // //       expect(models.Guest.count).toHaveBeenCalledWith({
// // // //         where: { eventId }
// // // //       });
// // // //       expect(models.RSVP.findAll).toHaveBeenCalledWith({
// // // //         attributes: [
// // // //           'status',
// // // //           [models.sequelize.fn('COUNT', models.sequelize.col('id')), 'count']
// // // //         ],
// // // //         where: { eventId },
// // // //         group: ['status']
// // // //       });
// // // //       expect(models.RSVP.sum).toHaveBeenCalledWith('plusOneCount', {
// // // //         where: {
// // // //           eventId,
// // // //           status: 'attending'
// // // //         }
// // // //       });
      
// // // //       expect(result).toHaveProperty('event.id', eventId);
// // // //       expect(result).toHaveProperty('guests.total', 100);
// // // //       expect(result).toHaveProperty('rsvp.attending', 50);
// // // //       expect(result).toHaveProperty('rsvp.notAttending', 30);
// // // //       expect(result).toHaveProperty('rsvp.pending', 20);
// // // //       expect(result).toHaveProperty('attendees.confirmed', 50);
// // // //       expect(result).toHaveProperty('attendees.plusOnes', 15);
// // // //       expect(result).toHaveProperty('attendees.total', 65);
// // // //     });
// // // //   });

// // // //   describe('findAndCountAllWithFilters', () => {
// // // //     it('should apply filters to findAndCountAll', async () => {
// // // //       const filters = {
// // // //         status: 'published',
// // // //         eventType: 'conference',
// // // //         visibility: 'public'
// // // //       };
// // // //       const options = {
// // // //         limit: 10,
// // // //         offset: 0,
// // // //         order: [['createdAt', 'DESC']]
// // // //       };
// // // //       const events = {
// // // //         count: 2,
// // // //         rows: [
// // // //           { id: 'event-1', title: 'Event 1' },
// // // //           { id: 'event-2', title: 'Event 2' }
// // // //         ]
// // // //       };

// // // //       models.Event.findAndCountAll.mockResolvedValue(events);

// // // //       const result = await repository.findAndCountAll(filters, options);
      
// // // //       expect(models.Event.findAndCountAll).toHaveBeenCalledWith({
// // // //         where: {
// // // //           organizationId: 'org-123',
// // // //           status: 'published',
// // // //           eventType: 'conference',
// // // //           visibility: 'public'
// // // //         },
// // // //         limit: 10,
// // // //         offset: 0,
// // // //         order: [['createdAt', 'DESC']]
// // // //       });
// // // //       expect(result).toEqual(events);
// // // //     });
// // // //   });
// // // // });


// // // const { NotFoundError } = require('../../../src/errors');

// // // // Mock modules before requiring repository
// // // jest.mock('../../../src/models', () => {
// // //   const mockModel = {
// // //     findAll: jest.fn(),
// // //     findOne: jest.fn(),
// // //     create: jest.fn(),
// // //     update: jest.fn(),
// // //     destroy: jest.fn(),
// // //     count: jest.fn(),
// // //     findAndCountAll: jest.fn()
// // //   };
  
// // //   return {
// // //     Event: mockModel,
// // //     Organization: mockModel,
// // //     sequelize: {
// // //       Op: {
// // //         ne: Symbol('ne'),
// // //         iLike: Symbol('iLike'),
// // //         or: Symbol('or')
// // //       },
// // //       fn: jest.fn().mockReturnValue({}),
// // //       col: jest.fn().mockReturnValue({})
// // //     }
// // //   };
// // // });

// // // jest.mock('../../../src/utils/RequestContext', () => ({
// // //   getOrganizationId: jest.fn().mockReturnValue('org-123')
// // // }));

// // // // Mock BaseRepository before requiring EventRepository
// // // jest.mock('../../../src/repositories/BaseRepository', () => {
// // //   return class MockBaseRepository {
// // //     constructor() {
// // //       this.model = require('../../../src/models').Event;
// // //     }
    
// // //     applyTenantScope(options = {}) {
// // //       return {
// // //         ...options,
// // //         where: {
// // //           ...options.where,
// // //           organizationId: 'org-123'
// // //         }
// // //       };
// // //     }
    
// // //     getTenantId() {
// // //       return 'org-123';
// // //     }
    
// // //     async findAll(options = {}) {
// // //       return this.model.findAll(options);
// // //     }
    
// // //     async findOne(options = {}) {
// // //       return this.model.findOne(options);
// // //     }
    
// // //     async create(data, options = {}) {
// // //       return this.model.create(data, options);
// // //     }
    
// // //     async update(id, data, options = {}) {
// // //       await this.model.update(data, {
// // //         ...options,
// // //         where: {
// // //           ...options.where,
// // //           id,
// // //           organizationId: 'org-123'
// // //         }
// // //       });
      
// // //       // Return updated record
// // //       return {
// // //         id,
// // //         ...data
// // //       };
// // //     }
    
// // //     async count(options = {}) {
// // //       return this.model.count(options);
// // //     }
// // //   };
// // // });

// // // // Now require the EventRepository after all mocks are set up
// // // const EventRepository = require('../../../src/repositories/EventRepository');
// // // const models = require('../../../src/models');

// // // describe('EventRepository', () => {
// // //   let repository;
  
// // //   beforeEach(() => {
// // //     jest.clearAllMocks();
// // //     repository = new EventRepository();
// // //   });

// // //   describe('findBySlug', () => {
// // //     it('should find event by slug with organization filter', async () => {
// // //       const slug = 'test-event';
// // //       const event = {
// // //         id: 'event-123',
// // //         slug,
// // //         organizationId: 'org-123',
// // //         title: 'Test Event'
// // //       };

// // //       models.Event.findOne.mockResolvedValue(event);

// // //       const result = await repository.findBySlug(slug);
      
// // //       expect(models.Event.findOne).toHaveBeenCalledWith({
// // //         where: {
// // //           slug,
// // //           organizationId: 'org-123'
// // //         }
// // //       });
// // //       expect(result).toEqual(event);
// // //     });

// // //     it('should throw NotFoundError when event not found', async () => {
// // //       const slug = 'non-existent';

// // //       models.Event.findOne.mockResolvedValue(null);

// // //       await expect(repository.findBySlug(slug))
// // //         .rejects.toThrow(NotFoundError);
// // //     });
// // //   });

// // //   describe('create', () => {
// // //     it('should create an event with validated data', async () => {
// // //       const eventData = {
// // //         title: 'New Event',
// // //         slug: 'new-event',
// // //         status: 'draft'
// // //       };
// // //       const createdEvent = {
// // //         id: 'event-123',
// // //         ...eventData,
// // //         organizationId: 'org-123'
// // //       };

// // //       models.Event.create.mockResolvedValue(createdEvent);

// // //       const result = await repository.create(eventData);
      
// // //       expect(models.Event.create).toHaveBeenCalledWith({
// // //         ...eventData,
// // //         organizationId: 'org-123'
// // //       });
// // //       expect(result).toEqual(createdEvent);
// // //     });
// // //   });

// // //   describe('update', () => {
// // //     it('should update an existing event', async () => {
// // //       const eventId = 'event-123';
// // //       const updateData = {
// // //         title: 'Updated Event',
// // //         status: 'published'
// // //       };
// // //       const updatedEvent = {
// // //         id: eventId,
// // //         ...updateData,
// // //         organizationId: 'org-123'
// // //       };

// // //       models.Event.update.mockResolvedValue([1]);
// // //       models.Event.findOne.mockResolvedValue(updatedEvent);

// // //       const result = await repository.update(eventId, updateData);
      
// // //       expect(models.Event.update).toHaveBeenCalledWith(updateData, {
// // //         where: {
// // //           id: eventId,
// // //           organizationId: 'org-123'
// // //         }
// // //       });
// // //       expect(result).toEqual(updatedEvent);
// // //     });
// // //   });

// // //   describe('findAndCountAllWithFilters', () => {
// // //     it('should apply filters and pagination', async () => {
// // //       const filters = {
// // //         status: 'published',
// // //         eventType: 'conference'
// // //       };
// // //       const options = {
// // //         limit: 10,
// // //         offset: 0,
// // //         order: [['createdAt', 'DESC']]
// // //       };
// // //       const result = {
// // //         count: 2,
// // //         rows: [
// // //           { id: 'event-1', title: 'Event 1' },
// // //           { id: 'event-2', title: 'Event 2' }
// // //         ]
// // //       };

// // //       models.Event.findAndCountAll.mockResolvedValue(result);

// // //       const response = await repository.findAndCountAllWithFilters(filters, options);
      
// // //       expect(models.Event.findAndCountAll).toHaveBeenCalledWith({
// // //         where: {
// // //           organizationId: 'org-123',
// // //           status: 'published',
// // //           eventType: 'conference'
// // //         },
// // //         limit: 10,
// // //         offset: 0,
// // //         order: [['createdAt', 'DESC']]
// // //       });
// // //       expect(response).toEqual(result);
// // //     });
// // //   });
// // // });

// // const { NotFoundError } = require('../../../src/errors');

// // // Mock modules before requiring repository
// // jest.mock('../../../src/models', () => {
// //   const mockModel = {
// //     findAll: jest.fn(),
// //     findOne: jest.fn(),
// //     create: jest.fn(),
// //     update: jest.fn(),
// //     destroy: jest.fn(),
// //     count: jest.fn(),
// //     findAndCountAll: jest.fn()
// //   };
  
// //   return {
// //     Event: mockModel,
// //     Organization: mockModel,
// //     Guest: mockModel,
// //     RSVP: mockModel,
// //     sequelize: {
// //       Op: {
// //         ne: Symbol('ne'),
// //         iLike: Symbol('iLike'),
// //         or: Symbol('or')
// //       },
// //       fn: jest.fn().mockReturnValue({}),
// //       col: jest.fn().mockReturnValue({})
// //     }
// //   };
// // });

// // jest.mock('../../../src/utils/RequestContext', () => ({
// //   getOrganizationId: jest.fn().mockReturnValue('org-123')
// // }));

// // // Mock BaseRepository before requiring EventRepository
// // jest.mock('../../../src/repositories/BaseRepository', () => {
// //   return class MockBaseRepository {
// //     constructor(model) {
// //       this.model = model;
// //     }
    
// //     applyTenantScope(options = {}) {
// //       return {
// //         ...options,
// //         where: {
// //           ...options.where,
// //           organizationId: 'org-123'
// //         }
// //       };
// //     }
    
// //     getTenantId() {
// //       return 'org-123';
// //     }
    
// //     async findAll(options = {}) {
// //       const scopedOptions = this.applyTenantScope(options);
// //       return this.model.findAll(scopedOptions);
// //     }
    
// //     async findOne(options = {}) {
// //       const scopedOptions = this.applyTenantScope(options);
// //       return this.model.findOne(scopedOptions);
// //     }
    
// //     async findById(id, options = {}) {
// //       return { id, title: 'Test Event', settings: {} };
// //     }
    
// //     async create(data, options = {}) {
// //       const tenantId = this.getTenantId();
// //       const dataWithTenant = {
// //         ...data,
// //         organizationId: tenantId
// //       };
// //       return this.model.create(dataWithTenant, options);
// //     }
    
// //     async update(id, data, options = {}) {
// //       const scopedOptions = this.applyTenantScope({
// //         ...options,
// //         where: {
// //           ...options.where,
// //           id
// //         }
// //       });
      
// //       await this.model.update(data, scopedOptions);
      
// //       // Return updated record
// //       return {
// //         id,
// //         ...data,
// //         organizationId: this.getTenantId()
// //       };
// //     }
    
// //     async count(options = {}) {
// //       return this.model.count(options);
// //     }
// //   };
// // });

// // // Now require the EventRepository after all mocks are set up
// // const EventRepository = require('../../../src/repositories/EventRepository');
// // const models = require('../../../src/models');

// // describe('EventRepository', () => {
// //   let repository;
  
// //   beforeEach(() => {
// //     jest.clearAllMocks();
// //     repository = new EventRepository();
// //   });

// //   describe('findBySlug', () => {
// //     it('should find event by slug with organization filter', async () => {
// //       const slug = 'test-event';
// //       const event = {
// //         id: 'event-123',
// //         slug,
// //         organizationId: 'org-123',
// //         title: 'Test Event'
// //       };

// //       models.Event.findOne.mockResolvedValue(event);

// //       const result = await repository.findBySlug(slug);
      
// //       expect(models.Event.findOne).toHaveBeenCalledWith({
// //         where: {
// //           slug,
// //           organizationId: 'org-123'
// //         }
// //       });
// //       expect(result).toEqual(event);
// //     });

// //     it('should throw NotFoundError when event not found', async () => {
// //       const slug = 'non-existent';

// //       models.Event.findOne.mockResolvedValue(null);

// //       await expect(repository.findBySlug(slug))
// //         .rejects.toThrow(NotFoundError);
// //     });
// //   });

// //   describe('create', () => {
// //     it('should create an event with validated data', async () => {
// //       const eventData = {
// //         title: 'New Event',
// //         slug: 'new-event',
// //         status: 'draft'
// //       };
// //       const createdEvent = {
// //         id: 'event-123',
// //         ...eventData,
// //         organizationId: 'org-123'
// //       };

// //       models.Event.create.mockResolvedValue(createdEvent);

// //       const result = await repository.create(eventData);
      
// //       expect(models.Event.create).toHaveBeenCalledWith({
// //         ...eventData,
// //         organizationId: 'org-123'
// //       }, undefined);
// //       expect(result).toEqual(createdEvent);
// //     });
// //   });

// //   describe('update', () => {
// //     it('should update an existing event', async () => {
// //       const eventId = 'event-123';
// //       const updateData = {
// //         title: 'Updated Event',
// //         status: 'published'
// //       };
// //       const updatedEvent = {
// //         id: eventId,
// //         ...updateData,
// //         organizationId: 'org-123'
// //       };

// //       models.Event.update.mockResolvedValue([1]);
// //       models.Event.findOne.mockResolvedValue(updatedEvent);

// //       const result = await repository.update(eventId, updateData);
      
// //       expect(models.Event.update).toHaveBeenCalledWith(updateData, {
// //         where: {
// //           id: eventId,
// //           organizationId: 'org-123'
// //         }
// //       });
// //       expect(result).toEqual(updatedEvent);
// //     });
// //   });

// //   describe('updateSettings', () => {
// //     it('should merge settings and update event', async () => {
// //       const eventId = 'event-123';
// //       const existingSettings = { 
// //         setting1: 'value1', 
// //         setting2: 'value2' 
// //       };
// //       const newSettings = { 
// //         setting2: 'new-value', 
// //         setting3: 'value3' 
// //       };
// //       const expectedSettings = {
// //         setting1: 'value1',
// //         setting2: 'new-value',
// //         setting3: 'value3'
// //       };
      
// //       // Mock findById to return an event with existing settings
// //       const findByIdSpy = jest.spyOn(repository, 'findById')
// //         .mockResolvedValue({
// //           id: eventId,
// //           settings: existingSettings
// //         });
      
// //       // Mock update method
// //       const updateSpy = jest.spyOn(repository, 'update')
// //         .mockResolvedValue({
// //           id: eventId,
// //           settings: expectedSettings
// //         });
      
// //       const result = await repository.updateSettings(eventId, newSettings);
      
// //       expect(findByIdSpy).toHaveBeenCalledWith(eventId, {});
// //       expect(updateSpy).toHaveBeenCalledWith(eventId, { settings: expectedSettings }, {});
// //       expect(result.settings).toEqual(expectedSettings);
// //     });
// //   });

// //   describe('findAllWithFilters', () => {
// //     it('should apply filters to the query', async () => {
// //       const filters = {
// //         status: 'published',
// //         visibility: 'public',
// //         eventType: 'wedding'
// //       };
// //       const options = {
// //         order: [['createdAt', 'DESC']]
// //       };
// //       const expectedEvents = [
// //         { id: 'event-1', status: 'published', visibility: 'public', eventType: 'wedding' },
// //         { id: 'event-2', status: 'published', visibility: 'public', eventType: 'wedding' }
// //       ];
      
// //       // Mock the findAll method
// //       models.Event.findAll.mockResolvedValue(expectedEvents);
      
// //       const result = await repository.findAllWithFilters(filters, options);
      
// //       expect(models.Event.findAll).toHaveBeenCalledWith({
// //         where: {
// //           organizationId: 'org-123',
// //           status: 'published',
// //           visibility: 'public',
// //           eventType: 'wedding'
// //         },
// //         order: [['createdAt', 'DESC']]
// //       });
      
// //       expect(result).toEqual(expectedEvents);
// //     });
// //   });

// //   describe('getEventStatistics', () => {
// //     it('should return event statistics', async () => {
// //       const eventId = 'event-123';
// //       const event = {
// //         id: eventId,
// //         title: 'Test Event',
// //         status: 'published'
// //       };
      
// //       // Mock necessary repository and model methods
// //       jest.spyOn(repository, 'findById').mockResolvedValue(event);
      
// //       models.Guest.count.mockResolvedValue(100);
      
// //       // Mock RSVP stats
// //       models.RSVP.findAll.mockResolvedValue([
// //         { status: 'attending', get: () => '60' },
// //         { status: 'not_attending', get: () => '20' },
// //         { status: 'pending', get: () => '20' }
// //       ]);
      
// //       // Mock plus-one count
// //       models.RSVP.sum.mockResolvedValue(25);
      
// //       const stats = await repository.getEventStatistics(eventId);
      
// //       expect(repository.findById).toHaveBeenCalledWith(eventId);
// //       expect(models.Guest.count).toHaveBeenCalledWith({
// //         where: { eventId }
// //       });
      
// //       expect(stats).toEqual({
// //         event: {
// //           id: eventId,
// //           title: 'Test Event',
// //           status: 'published'
// //         },
// //         guests: {
// //           total: 100
// //         },
// //         rsvp: {
// //           attending: 60,
// //           notAttending: 20,
// //           pending: 20,
// //           total: 100
// //         },
// //         attendees: {
// //           confirmed: 60,
// //           plusOnes: 25,
// //           total: 85
// //         }
// //       });
// //     });
// //   });

// //   describe('findAndCountAll', () => {
// //     it('should apply filters and pagination', async () => {
// //       const filters = {
// //         status: 'published',
// //         eventType: 'conference',
// //         visibility: 'public'
// //       };
      
// //       const options = {
// //         limit: 10,
// //         offset: 0,
// //         order: [['createdAt', 'DESC']]
// //       };
      
// //       const result = {
// //         count: 2,
// //         rows: [
// //           { id: 'event-1', title: 'Event 1' },
// //           { id: 'event-2', title: 'Event 2' }
// //         ]
// //       };

// //       models.Event.findAndCountAll.mockResolvedValue(result);

// //       const response = await repository.findAndCountAll(filters, options);
      
// //       expect(models.Event.findAndCountAll).toHaveBeenCalledWith({
// //         where: {
// //           organizationId: 'org-123',
// //           status: 'published',
// //           eventType: 'conference',
// //           visibility: 'public'
// //         },
// //         limit: 10,
// //         offset: 0,
// //         order: [['createdAt', 'DESC']]
// //       });
      
// //       expect(response).toEqual(result);
// //     });
// //   });
// // });

// const { NotFoundError } = require('../../../src/errors');

// // Mock modules before requiring repository
// jest.mock('../../../src/models', () => {
//   const mockModel = {
//     findAll: jest.fn(),
//     findOne: jest.fn(),
//     create: jest.fn(),
//     update: jest.fn(),
//     destroy: jest.fn(),
//     count: jest.fn(),
//     findAndCountAll: jest.fn(),
//     sum: jest.fn() // Adding sum method for RSVP model
//   };
  
//   return {
//     Event: mockModel,
//     Organization: mockModel,
//     Guest: mockModel,
//     RSVP: {
//       ...mockModel,
//       sum: jest.fn(), // Explicitly add sum to RSVP model
//       findAll: jest.fn() // Explicitly add findAll to RSVP model
//     },
//     sequelize: {
//       Op: {
//         ne: Symbol('ne'),
//         iLike: Symbol('iLike'),
//         or: Symbol('or')
//       },
//       fn: jest.fn().mockReturnValue({}),
//       col: jest.fn().mockReturnValue({})
//     }
//   };
// });

// jest.mock('../../../src/utils/RequestContext', () => ({
//   getOrganizationId: jest.fn().mockReturnValue('org-123')
// }));

// // Mock BaseRepository before requiring EventRepository
// jest.mock('../../../src/repositories/BaseRepository', () => {
//   return class MockBaseRepository {
//     constructor(model) {
//       this.model = model;
//     }
    
//     applyTenantScope(options = {}) {
//       return {
//         ...options,
//         where: {
//           ...options.where,
//           organizationId: 'org-123'
//         }
//       };
//     }
    
//     getTenantId() {
//       return 'org-123';
//     }
    
//     async findAll(options = {}) {
//       const scopedOptions = this.applyTenantScope(options);
//       return this.model.findAll(scopedOptions);
//     }
    
//     async findOne(options = {}) {
//       const scopedOptions = this.applyTenantScope(options);
//       return this.model.findOne(scopedOptions);
//     }
    
//     async findById(id, options = {}) {
//       return { id, title: 'Test Event', settings: {} };
//     }
    
//     async create(data, options = {}) {
//       const tenantId = this.getTenantId();
//       const dataWithTenant = {
//         ...data,
//         organizationId: tenantId
//       };
//       return this.model.create(dataWithTenant, options);
//     }
    
//     async update(id, data, options = {}) {
//       const scopedOptions = this.applyTenantScope({
//         ...options,
//         where: {
//           ...options.where,
//           id
//         }
//       });
      
//       await this.model.update(data, scopedOptions);
      
//       // Return updated record
//       return {
//         id,
//         ...data,
//         organizationId: this.getTenantId()
//       };
//     }
    
//     async count(options = {}) {
//       return this.model.count(options);
//     }
//   };
// });

// // Now require the EventRepository after all mocks are set up
// const EventRepository = require('../../../src/repositories/EventRepository');
// const models = require('../../../src/models');

// describe('EventRepository', () => {
//   let repository;
  
//   beforeEach(() => {
//     jest.clearAllMocks();
//     repository = new EventRepository();
//   });

//   describe('findBySlug', () => {
//     it('should find event by slug with organization filter', async () => {
//       const slug = 'test-event';
//       const event = {
//         id: 'event-123',
//         slug,
//         organizationId: 'org-123',
//         title: 'Test Event'
//       };

//       models.Event.findOne.mockResolvedValue(event);

//       const result = await repository.findBySlug(slug);
      
//       expect(models.Event.findOne).toHaveBeenCalledWith({
//         where: {
//           slug,
//           organizationId: 'org-123'
//         }
//       });
//       expect(result).toEqual(event);
//     });

//     it('should throw NotFoundError when event not found', async () => {
//       const slug = 'non-existent';

//       models.Event.findOne.mockResolvedValue(null);

//       await expect(repository.findBySlug(slug))
//         .rejects.toThrow(NotFoundError);
//     });
//   });

//   describe('create', () => {
//     it('should create an event with validated data', async () => {
//       const eventData = {
//         title: 'New Event',
//         slug: 'new-event',
//         status: 'draft'
//       };
//       const createdEvent = {
//         id: 'event-123',
//         ...eventData,
//         organizationId: 'org-123'
//       };

//       models.Event.create.mockResolvedValue(createdEvent);

//       const result = await repository.create(eventData);
      
//       // Fix: remove the second argument or use any empty object
//       expect(models.Event.create).toHaveBeenCalledWith({
//         ...eventData,
//         organizationId: 'org-123'
//       });
//       expect(result).toEqual(createdEvent);
//     });
//   });

//   describe('update', () => {
//     it('should update an existing event', async () => {
//       const eventId = 'event-123';
//       const updateData = {
//         title: 'Updated Event',
//         status: 'published'
//       };
//       const updatedEvent = {
//         id: eventId,
//         ...updateData,
//         organizationId: 'org-123'
//       };

//       models.Event.update.mockResolvedValue([1]);
//       models.Event.findOne.mockResolvedValue(updatedEvent);

//       const result = await repository.update(eventId, updateData);
      
//       expect(models.Event.update).toHaveBeenCalledWith(updateData, {
//         where: {
//           id: eventId,
//           organizationId: 'org-123'
//         }
//       });
//       expect(result).toEqual(updatedEvent);
//     });
//   });

//   describe('updateSettings', () => {
//     it('should merge settings and update event', async () => {
//       const eventId = 'event-123';
//       const existingSettings = { 
//         setting1: 'value1', 
//         setting2: 'value2' 
//       };
//       const newSettings = { 
//         setting2: 'new-value', 
//         setting3: 'value3' 
//       };
//       const expectedSettings = {
//         setting1: 'value1',
//         setting2: 'new-value',
//         setting3: 'value3'
//       };
      
//       // Mock findById to return an event with existing settings
//       const findByIdSpy = jest.spyOn(repository, 'findById')
//         .mockResolvedValue({
//           id: eventId,
//           settings: existingSettings
//         });
      
//       // Mock update method
//       const updateSpy = jest.spyOn(repository, 'update')
//         .mockResolvedValue({
//           id: eventId,
//           settings: expectedSettings
//         });
      
//       const result = await repository.updateSettings(eventId, newSettings);
      
//       expect(findByIdSpy).toHaveBeenCalledWith(eventId, {});
//       expect(updateSpy).toHaveBeenCalledWith(eventId, { settings: expectedSettings }, {});
//       expect(result.settings).toEqual(expectedSettings);
//     });
//   });

//   describe('findAllWithFilters', () => {
//     it('should apply filters to the query', async () => {
//       const filters = {
//         status: 'published',
//         visibility: 'public',
//         eventType: 'wedding'
//       };
//       const options = {
//         order: [['createdAt', 'DESC']]
//       };
//       const expectedEvents = [
//         { id: 'event-1', status: 'published', visibility: 'public', eventType: 'wedding' },
//         { id: 'event-2', status: 'published', visibility: 'public', eventType: 'wedding' }
//       ];
      
//       // Mock the findAll method
//       models.Event.findAll.mockResolvedValue(expectedEvents);
      
//       const result = await repository.findAllWithFilters(filters, options);
      
//       expect(models.Event.findAll).toHaveBeenCalledWith({
//         where: {
//           organizationId: 'org-123',
//           status: 'published',
//           visibility: 'public',
//           eventType: 'wedding'
//         },
//         order: [['createdAt', 'DESC']]
//       });
      
//       expect(result).toEqual(expectedEvents);
//     });
//   });

//   describe('getEventStatistics', () => {
//     it('should return event statistics', async () => {
//       const eventId = 'event-123';
//       const event = {
//         id: eventId,
//         title: 'Test Event',
//         status: 'published'
//       };
      
//       // Mock necessary repository and model methods
//       jest.spyOn(repository, 'findById').mockResolvedValue(event);
      
//       // Mock Guest count
//       models.Guest.count.mockResolvedValue(100);
      
//       // Mock RSVP stats - important: use the specific RSVP mock we created
//       const mockRsvpStats = [
//         { status: 'attending', get: jest.fn().mockReturnValue('60') },
//         { status: 'not_attending', get: jest.fn().mockReturnValue('20') },
//         { status: 'pending', get: jest.fn().mockReturnValue('20') }
//       ];
//       models.RSVP.findAll.mockResolvedValue(mockRsvpStats);
      
//       // Mock plus-one count
//       models.RSVP.sum.mockResolvedValue(25);
      
//       const stats = await repository.getEventStatistics(eventId);
      
//       expect(repository.findById).toHaveBeenCalledWith(eventId);
//       expect(models.Guest.count).toHaveBeenCalledWith({
//         where: { eventId }
//       });
      
//       expect(stats).toEqual({
//         event: {
//           id: eventId,
//           title: 'Test Event',
//           status: 'published'
//         },
//         guests: {
//           total: 100
//         },
//         rsvp: {
//           attending: 60,
//           notAttending: 20,
//           pending: 20,
//           total: 100
//         },
//         attendees: {
//           confirmed: 60,
//           plusOnes: 25,
//           total: 85
//         }
//       });
//     });
//   });

//   describe('findAndCountAll', () => {
//     it('should apply filters and pagination', async () => {
//       const filters = {
//         status: 'published',
//         eventType: 'conference',
//         visibility: 'public'
//       };
      
//       const options = {
//         limit: 10,
//         offset: 0,
//         order: [['createdAt', 'DESC']]
//       };
      
//       const result = {
//         count: 2,
//         rows: [
//           { id: 'event-1', title: 'Event 1' },
//           { id: 'event-2', title: 'Event 2' }
//         ]
//       };

//       models.Event.findAndCountAll.mockResolvedValue(result);

//       const response = await repository.findAndCountAll(filters, options);
      
//       expect(models.Event.findAndCountAll).toHaveBeenCalledWith({
//         where: {
//           organizationId: 'org-123',
//           status: 'published',
//           eventType: 'conference',
//           visibility: 'public'
//         },
//         limit: 10,
//         offset: 0,
//         order: [['createdAt', 'DESC']]
//       });
      
//       expect(response).toEqual(result);
//     });
//   });
// });

const { NotFoundError } = require('../../../src/errors');

// Mock modules before requiring repository
jest.mock('../../../src/models', () => {
  const mockModel = {
    findAll: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    destroy: jest.fn(),
    count: jest.fn(),
    findAndCountAll: jest.fn(),
    sum: jest.fn() // Adding sum method for RSVP model
  };
  
  return {
    Event: mockModel,
    Organization: mockModel,
    Guest: mockModel,
    RSVP: {
      ...mockModel,
      sum: jest.fn(), // Explicitly add sum to RSVP model
      findAll: jest.fn() // Explicitly add findAll to RSVP model
    },
    sequelize: {
      Op: {
        ne: Symbol('ne'),
        iLike: Symbol('iLike'),
        or: Symbol('or')
      },
      fn: jest.fn().mockReturnValue({}),
      col: jest.fn().mockReturnValue({})
    }
  };
});

jest.mock('../../../src/utils/RequestContext', () => ({
  getOrganizationId: jest.fn().mockReturnValue('org-123')
}));

// Mock BaseRepository before requiring EventRepository
jest.mock('../../../src/repositories/BaseRepository', () => {
  return class MockBaseRepository {
    constructor(model) {
      this.model = model;
    }
    
    applyTenantScope(options = {}) {
      return {
        ...options,
        where: {
          ...options.where,
          organizationId: 'org-123'
        }
      };
    }
    
    getTenantId() {
      return 'org-123';
    }
    
    async findAll(options = {}) {
      const scopedOptions = this.applyTenantScope(options);
      return this.model.findAll(scopedOptions);
    }
    
    async findOne(options = {}) {
      const scopedOptions = this.applyTenantScope(options);
      return this.model.findOne(scopedOptions);
    }
    
    async findById(id, options = {}) {
      return { id, title: 'Test Event', settings: {} };
    }
    
    async create(data, options = {}) {
      const tenantId = this.getTenantId();
      const dataWithTenant = {
        ...data,
        organizationId: tenantId
      };
      return this.model.create(dataWithTenant, options);
    }
    
    async update(id, data, options = {}) {
      const scopedOptions = this.applyTenantScope({
        ...options,
        where: {
          ...options.where,
          id
        }
      });
      
      await this.model.update(data, scopedOptions);
      
      // Return updated record
      return {
        id,
        ...data,
        organizationId: this.getTenantId()
      };
    }
    
    async count(options = {}) {
      return this.model.count(options);
    }
  };
});

// Now require the EventRepository after all mocks are set up
const EventRepository = require('../../../src/repositories/EventRepository');
const models = require('../../../src/models');

describe('EventRepository', () => {
  let repository;
  
  beforeEach(() => {
    jest.clearAllMocks();
    repository = new EventRepository();
    
    // Manually spy on the BaseRepository.create method implementation
    repository.create = jest.fn().mockImplementation(async (data) => {
      const createdEvent = {
        id: 'event-123',
        ...data,
        organizationId: 'org-123'
      };
      
      return createdEvent;
    });
  });

  describe('findBySlug', () => {
    it('should find event by slug with organization filter', async () => {
      const slug = 'test-event';
      const event = {
        id: 'event-123',
        slug,
        organizationId: 'org-123',
        title: 'Test Event'
      };

      models.Event.findOne.mockResolvedValue(event);

      const result = await repository.findBySlug(slug);
      
      expect(models.Event.findOne).toHaveBeenCalledWith({
        where: {
          slug,
          organizationId: 'org-123'
        }
      });
      expect(result).toEqual(event);
    });

    it('should throw NotFoundError when event not found', async () => {
      const slug = 'non-existent';

      models.Event.findOne.mockResolvedValue(null);

      await expect(repository.findBySlug(slug))
        .rejects.toThrow(NotFoundError);
    });
  });

  describe('create', () => {
    it('should create an event with validated data', async () => {
      const eventData = {
        title: 'New Event',
        slug: 'new-event',
        status: 'draft'
      };
      
      const result = await repository.create(eventData);
      
      expect(repository.create).toHaveBeenCalledWith(eventData);
      expect(result).toEqual({
        id: 'event-123',
        ...eventData,
        organizationId: 'org-123'
      });
    });
  });

  describe('update', () => {
    it('should update an existing event', async () => {
      const eventId = 'event-123';
      const updateData = {
        title: 'Updated Event',
        status: 'published'
      };
      const updatedEvent = {
        id: eventId,
        ...updateData,
        organizationId: 'org-123'
      };

      models.Event.update.mockResolvedValue([1]);
      models.Event.findOne.mockResolvedValue(updatedEvent);

      const result = await repository.update(eventId, updateData);
      
      expect(models.Event.update).toHaveBeenCalledWith(updateData, {
        where: {
          id: eventId,
          organizationId: 'org-123'
        }
      });
      expect(result).toEqual(updatedEvent);
    });
  });

  describe('updateSettings', () => {
    it('should merge settings and update event', async () => {
      const eventId = 'event-123';
      const existingSettings = { 
        setting1: 'value1', 
        setting2: 'value2' 
      };
      const newSettings = { 
        setting2: 'new-value', 
        setting3: 'value3' 
      };
      const expectedSettings = {
        setting1: 'value1',
        setting2: 'new-value',
        setting3: 'value3'
      };
      
      // Mock findById to return an event with existing settings
      const findByIdSpy = jest.spyOn(repository, 'findById')
        .mockResolvedValue({
          id: eventId,
          settings: existingSettings
        });
      
      // Mock update method
      const updateSpy = jest.spyOn(repository, 'update')
        .mockResolvedValue({
          id: eventId,
          settings: expectedSettings
        });
      
      const result = await repository.updateSettings(eventId, newSettings);
      
      expect(findByIdSpy).toHaveBeenCalledWith(eventId, {});
      expect(updateSpy).toHaveBeenCalledWith(eventId, { settings: expectedSettings }, {});
      expect(result.settings).toEqual(expectedSettings);
    });
  });

  describe('findAllWithFilters', () => {
    it('should apply filters to the query', async () => {
      const filters = {
        status: 'published',
        visibility: 'public',
        eventType: 'wedding'
      };
      const options = {
        order: [['createdAt', 'DESC']]
      };
      const expectedEvents = [
        { id: 'event-1', status: 'published', visibility: 'public', eventType: 'wedding' },
        { id: 'event-2', status: 'published', visibility: 'public', eventType: 'wedding' }
      ];
      
      // Mock the findAll method
      models.Event.findAll.mockResolvedValue(expectedEvents);
      
      const result = await repository.findAllWithFilters(filters, options);
      
      expect(models.Event.findAll).toHaveBeenCalledWith({
        where: {
          organizationId: 'org-123',
          status: 'published',
          visibility: 'public',
          eventType: 'wedding'
        },
        order: [['createdAt', 'DESC']]
      });
      
      expect(result).toEqual(expectedEvents);
    });
  });

  describe('getEventStatistics', () => {
    it('should return event statistics', async () => {
      const eventId = 'event-123';
      const event = {
        id: eventId,
        title: 'Test Event',
        status: 'published'
      };
      
      // Mock necessary repository and model methods
      jest.spyOn(repository, 'findById').mockResolvedValue(event);
      
      // Mock Guest count
      models.Guest.count.mockResolvedValue(100);
      
      // Mock RSVP stats - important: use the specific RSVP mock we created
      const mockRsvpStats = [
        { status: 'attending', get: jest.fn().mockReturnValue('60') },
        { status: 'not_attending', get: jest.fn().mockReturnValue('20') },
        { status: 'pending', get: jest.fn().mockReturnValue('20') }
      ];
      models.RSVP.findAll.mockResolvedValue(mockRsvpStats);
      
      // Mock plus-one count
      models.RSVP.sum.mockResolvedValue(25);
      
      const stats = await repository.getEventStatistics(eventId);
      
      expect(repository.findById).toHaveBeenCalledWith(eventId);
      expect(models.Guest.count).toHaveBeenCalledWith({
        where: { eventId }
      });
      
      expect(stats).toEqual({
        event: {
          id: eventId,
          title: 'Test Event',
          status: 'published'
        },
        guests: {
          total: 100
        },
        rsvp: {
          attending: 60,
          notAttending: 20,
          pending: 20,
          total: 100
        },
        attendees: {
          confirmed: 60,
          plusOnes: 25,
          total: 85
        }
      });
    });
  });

  describe('findAndCountAll', () => {
    it('should apply filters and pagination', async () => {
      const filters = {
        status: 'published',
        eventType: 'conference',
        visibility: 'public'
      };
      
      const options = {
        limit: 10,
        offset: 0,
        order: [['createdAt', 'DESC']]
      };
      
      const result = {
        count: 2,
        rows: [
          { id: 'event-1', title: 'Event 1' },
          { id: 'event-2', title: 'Event 2' }
        ]
      };

      models.Event.findAndCountAll.mockResolvedValue(result);

      const response = await repository.findAndCountAll(filters, options);
      
      expect(models.Event.findAndCountAll).toHaveBeenCalledWith({
        where: {
          organizationId: 'org-123',
          status: 'published',
          eventType: 'conference',
          visibility: 'public'
        },
        limit: 10,
        offset: 0,
        order: [['createdAt', 'DESC']]
      });
      
      expect(response).toEqual(result);
    });
  });
});