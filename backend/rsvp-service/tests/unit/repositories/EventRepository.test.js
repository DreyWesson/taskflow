const {EventRepository} = require('../../../src/repositories/EventRepository');
const { NotFoundError, ConflictError } = require('../../../src/errors');
const models = require('../../../src/models');
const requestContext = require('../../../src/utils/RequestContext');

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
    Event: mockModel,
    Organization: { findOne: jest.fn() },
    EventImage: { findAll: jest.fn() },
    ScheduleItem: { findAll: jest.fn() },
    EventSection: { findAll: jest.fn() },
    FormConfig: { findAll: jest.fn() },
    Attire: { findAll: jest.fn() },
    RegistryItem: { findAll: jest.fn() },
    Guest: { count: jest.fn() },
    RSVP: {
      findAll: jest.fn(),
      sum: jest.fn()
    },
    sequelize: {
      Op: {
        ne: Symbol('ne'),
        iLike: Symbol('iLike'),
        or: Symbol('or'),
        in: Symbol('in'),
        gt: Symbol('gt'),
        gte: Symbol('gte'),
        lt: Symbol('lt'),
        lte: Symbol('lte')
      },
      fn: jest.fn().mockReturnValue({}),
      col: jest.fn().mockReturnValue({})
    }
  };
});

jest.mock('../../../src/utils/RequestContext', () => ({
  getOrganizationId: jest.fn()
}));

describe('EventRepository', () => {
  let repository;
  
  beforeEach(() => {
    jest.clearAllMocks();
    
    // Mock the request context to return an organization ID
    requestContext.getOrganizationId.mockReturnValue('org-123');
    
    repository = new EventRepository();
  });

  describe('findBySlug', () => {
    it('should find an event by slug with tenant filtering', async () => {
      const slug = 'test-event';
      const event = {
        id: 'event-123',
        title: 'Test Event',
        slug,
        organizationId: 'org-123'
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
      
      expect(models.Event.findOne).toHaveBeenCalled();
    });
  });

  describe('findBySlugWithDetails', () => {
    it('should find an event with all related data', async () => {
      const slug = 'test-event';
      const event = {
        id: 'event-123',
        title: 'Test Event',
        slug,
        organizationId: 'org-123',
        organization: {
          id: 'org-123',
          name: 'Test Organization',
          isActive: true
        }
      };

      models.Event.findOne.mockResolvedValue(event);

      const result = await repository.findBySlugWithDetails(slug);
      
      expect(models.Event.findOne).toHaveBeenCalledWith({
        where: { slug },
        include: expect.arrayContaining([
          expect.objectContaining({ 
            model: models.Organization,
            as: 'organization' 
          }),
          expect.objectContaining({ 
            model: models.EventImage,
            as: 'images' 
          }),
          expect.objectContaining({ 
            model: models.ScheduleItem,
            as: 'scheduleItems' 
          })
          // ... other includes
        ])
      });
      expect(result).toEqual(event);
    });

    it('should throw NotFoundError for inactive organization', async () => {
      const slug = 'test-event';
      const event = {
        id: 'event-123',
        title: 'Test Event',
        slug,
        organization: {
          id: 'org-123',
          name: 'Test Organization',
          isActive: false // Inactive organization
        }
      };

      models.Event.findOne.mockResolvedValue(event);

      await expect(repository.findBySlugWithDetails(slug))
        .rejects.toThrow(NotFoundError);
    });

    it('should throw NotFoundError when event not found', async () => {
      const slug = 'non-existent';

      models.Event.findOne.mockResolvedValue(null);

      await expect(repository.findBySlugWithDetails(slug))
        .rejects.toThrow(NotFoundError);
    });
  });

  describe('updateSettings', () => {
    it('should update event settings by merging with existing ones', async () => {
      const eventId = 'event-123';
      const event = {
        id: eventId,
        settings: {
          existing: 'value',
          toOverride: 'old-value'
        }
      };
      const newSettings = {
        toOverride: 'new-value',
        newSetting: 'new-value'
      };
      const updatedEvent = {
        ...event,
        settings: {
          existing: 'value',
          toOverride: 'new-value',
          newSetting: 'new-value'
        }
      };

      models.Event.findOne.mockResolvedValue(event);
      models.Event.update.mockResolvedValue([1]);
      models.Event.findOne.mockResolvedValueOnce(event).mockResolvedValueOnce(updatedEvent);

      const result = await repository.updateSettings(eventId, newSettings);
      
      expect(models.Event.findOne).toHaveBeenCalledWith({
        where: {
          id: eventId,
          organizationId: 'org-123'
        }
      });
      expect(models.Event.update).toHaveBeenCalledWith(
        { 
          settings: {
            existing: 'value',
            toOverride: 'new-value',
            newSetting: 'new-value'
          }
        },
        {
          where: {
            id: eventId,
            organizationId: 'org-123'
          }
        }
      );
      expect(result).toEqual(updatedEvent);
    });

    it('should handle null or undefined existing settings', async () => {
      const eventId = 'event-123';
      const event = {
        id: eventId,
        settings: null
      };
      const newSettings = {
        setting1: 'value1',
        setting2: 'value2'
      };
      const updatedEvent = {
        ...event,
        settings: newSettings
      };

      models.Event.findOne.mockResolvedValue(event);
      models.Event.update.mockResolvedValue([1]);
      models.Event.findOne.mockResolvedValueOnce(event).mockResolvedValueOnce(updatedEvent);

      const result = await repository.updateSettings(eventId, newSettings);
      
      expect(models.Event.update).toHaveBeenCalledWith(
        { settings: newSettings },
        expect.any(Object)
      );
      expect(result.settings).toEqual(newSettings);
    });
  });

  describe('getEventStatistics', () => {
    it('should retrieve comprehensive statistics for an event', async () => {
      const eventId = 'event-123';
      const event = {
        id: eventId,
        title: 'Test Event',
        status: 'published'
      };
      const rsvpStats = [
        { status: 'attending', get: jest.fn().mockReturnValue(50) },
        { status: 'not_attending', get: jest.fn().mockReturnValue(30) },
        { status: 'pending', get: jest.fn().mockReturnValue(20) }
      ];

      models.Event.findOne.mockResolvedValue(event);
      models.Guest.count.mockResolvedValue(100);
      models.RSVP.findAll.mockResolvedValue(rsvpStats);
      models.RSVP.sum.mockResolvedValue(15);

      const result = await repository.getEventStatistics(eventId);
      
      expect(models.Event.findOne).toHaveBeenCalledWith({
        where: {
          id: eventId,
          organizationId: 'org-123'
        }
      });
      expect(models.Guest.count).toHaveBeenCalledWith({
        where: { eventId }
      });
      expect(models.RSVP.findAll).toHaveBeenCalledWith({
        attributes: [
          'status',
          [models.sequelize.fn('COUNT', models.sequelize.col('id')), 'count']
        ],
        where: { eventId },
        group: ['status']
      });
      expect(models.RSVP.sum).toHaveBeenCalledWith('plusOneCount', {
        where: {
          eventId,
          status: 'attending'
        }
      });
      
      expect(result).toHaveProperty('event.id', eventId);
      expect(result).toHaveProperty('guests.total', 100);
      expect(result).toHaveProperty('rsvp.attending', 50);
      expect(result).toHaveProperty('rsvp.notAttending', 30);
      expect(result).toHaveProperty('rsvp.pending', 20);
      expect(result).toHaveProperty('attendees.confirmed', 50);
      expect(result).toHaveProperty('attendees.plusOnes', 15);
      expect(result).toHaveProperty('attendees.total', 65);
    });
  });

  describe('findAndCountAllWithFilters', () => {
    it('should apply filters to findAndCountAll', async () => {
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
      const events = {
        count: 2,
        rows: [
          { id: 'event-1', title: 'Event 1' },
          { id: 'event-2', title: 'Event 2' }
        ]
      };

      models.Event.findAndCountAll.mockResolvedValue(events);

      const result = await repository.findAndCountAll(filters, options);
      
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
      expect(result).toEqual(events);
    });
  });
});