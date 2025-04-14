const EventService = require('../../../src/services/EventService');
const { ConflictError } = require('../../../src/errors');

jest.mock('../../../src/repositories', () => ({
  eventRepository: {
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
  }
}));

describe('EventService', () => {
  const { eventRepository } = require('../../../src/repositories');
  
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

      eventRepository.findOne.mockResolvedValue(null);
      eventRepository.create.mockResolvedValue({
        id: '123',
        ...eventData,
        slug: 'test-event-2023'
      });

      const result = await EventService.create(eventData);
      
      expect(eventRepository.findOne).toHaveBeenCalledWith({
        where: { slug: 'test-event-2023' }
      });
      expect(eventRepository.create).toHaveBeenCalledWith({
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

      eventRepository.findOne.mockResolvedValue({ id: '456', slug: 'test-event' });

      await expect(EventService.create(eventData))
        .rejects.toThrow(ConflictError);
      
      expect(eventRepository.findOne).toHaveBeenCalledWith({
        where: { slug: 'test-event' }
      });
      expect(eventRepository.create).not.toHaveBeenCalled();
    });
  });

  describe('update', () => {
    it('should check for slug conflicts when slug is provided', async () => {
      const eventId = '123';
      const eventData = {
        title: 'Updated Event',
        slug: 'updated-event'
      };

      eventRepository.findOne.mockResolvedValue(null);
      eventRepository.update.mockResolvedValue({
        id: eventId,
        ...eventData
      });

      await EventService.update(eventId, eventData);
      
      expect(eventRepository.findOne).toHaveBeenCalledWith({
        where: {
          slug: 'updated-event',
          id: { [models.Sequelize.Op.ne]: eventId }
        }
      });
      expect(eventRepository.update).toHaveBeenCalledWith(eventId, eventData);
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

      eventRepository.findBySlugWithDetails.mockResolvedValue(expectedEvent);

      const result = await EventService.findBySlugWithDetails(eventSlug);
      
      expect(eventRepository.findBySlugWithDetails).toHaveBeenCalledWith(eventSlug);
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

      eventRepository.updateSettings.mockResolvedValue({
        id: eventId,
        settings
      });

      const result = await EventService.updateSettings(eventId, settings);
      
      expect(eventRepository.updateSettings).toHaveBeenCalledWith(eventId, settings);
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

      eventRepository.update.mockResolvedValue(updatedEvent);

      const result = await EventService.publishEvent(eventId);
      
      expect(eventRepository.update).toHaveBeenCalledWith(eventId, { status: 'published' });
      expect(result).toEqual(updatedEvent);
    });
  });
});