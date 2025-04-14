const request = require('supertest');
const app = require('../../src/app');
const { sequelize, Organization, Event, ScheduleItem } = require('../../src/models');

describe('ScheduleItems API', () => {
  // Mock token for authentication
  const mockToken = 'mock-token';
  let organization;
  let organizationSlug;
  let event;
  let eventId;
  
  beforeAll(async () => {
    // Initialize database and apply migrations if needed
    await sequelize.sync({ force: true });
    
    // Create a test organization
    organization = await Organization.create({
      name: 'Schedule Test Org',
      slug: 'schedule-test-org',
      email: 'schedule.test@example.com',
      isActive: true
    });
    
    organizationSlug = organization.slug;
    
    // Create a test event
    event = await Event.create({
      organizationId: organization.id,
      title: 'Schedule Test Event',
      slug: 'schedule-test-event',
      eventType: 'conference',
      startDate: new Date(),
      status: 'published'
    });
    
    eventId = event.id;
  });

  afterAll(async () => {
    // Close database connection
    await sequelize.close();
  });

  describe('POST /api/v1/organizations/:organizationSlug/events/:eventId/schedule-items', () => {
    it('should create a new schedule item', async () => {
      const scheduleItemData = {
        title: 'Opening Ceremony',
        date: new Date().toISOString().split('T')[0], // Current date
        startTime: '09:00',
        endTime: '10:30',
        locationName: 'Main Hall',
        locationAddress: '123 Conference Center',
        description: 'Welcome address and introductions'
      };

      const response = await request(app)
        .post(`/api/v1/organizations/${organizationSlug}/events/${eventId}/schedule-items`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(scheduleItemData)
        .expect(201);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.title).toBe(scheduleItemData.title);
      expect(response.body.data.startTime).toBe(scheduleItemData.startTime);
      expect(response.body.data.eventId).toBe(eventId);
    });

    it('should validate required fields', async () => {
      const invalidData = {
        // Missing required title and date
        startTime: '14:00',
        endTime: '15:00'
      };

      const response = await request(app)
        .post(`/api/v1/organizations/${organizationSlug}/events/${eventId}/schedule-items`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(invalidData)
        .expect(422);

      expect(response.body.status).toBe('error');
      expect(response.body).toHaveProperty('errors');
    });
  });

  describe('GET /api/v1/organizations/:organizationSlug/events/:eventId/schedule-items', () => {
    beforeAll(async () => {
      // Create additional schedule items for testing
      await ScheduleItem.bulkCreate([
        {
          eventId: eventId,
          title: 'Lunch Break',
          date: new Date(),
          startTime: '12:00',
          endTime: '13:00',
          locationName: 'Dining Hall'
        },
        {
          eventId: eventId,
          title: 'Closing Session',
          date: new Date(),
          startTime: '16:00',
          endTime: '17:30',
          locationName: 'Main Hall'
        }
      ]);
    });

    it('should list schedule items in chronological order', async () => {
      const response = await request(app)
        .get(`/api/v1/organizations/${organizationSlug}/events/${eventId}/schedule-items`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toBeInstanceOf(Array);
      expect(response.body.data.length).toBeGreaterThanOrEqual(3);
      
      // Check ordering by startTime
      const startTimes = response.body.data.map(item => item.startTime);
      const sortedStartTimes = [...startTimes].sort();
      expect(startTimes).toEqual(sortedStartTimes);
    });
  });

  describe('GET /api/v1/organizations/:organizationSlug/events/:eventId/schedule-items/:scheduleItemId', () => {
    let scheduleItemId;

    beforeAll(async () => {
      // Create a schedule item to test with
      const scheduleItem = await ScheduleItem.create({
        eventId: eventId,
        title: 'Workshop Session',
        date: new Date(),
        startTime: '14:00',
        endTime: '15:30',
        locationName: 'Workshop Room',
        description: 'Hands-on workshop'
      });
      
      scheduleItemId = scheduleItem.id;
    });

    it('should get schedule item by ID', async () => {
      const response = await request(app)
        .get(`/api/v1/organizations/${organizationSlug}/events/${eventId}/schedule-items/${scheduleItemId}`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('id', scheduleItemId);
      expect(response.body.data.title).toBe('Workshop Session');
    });

    it('should return 404 for non-existent schedule item', async () => {
      const nonExistentId = '00000000-0000-0000-0000-000000000000';
      
      const response = await request(app)
        .get(`/api/v1/organizations/${organizationSlug}/events/${eventId}/schedule-items/${nonExistentId}`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(404);

      expect(response.body.status).toBe('error');
      expect(response.body.message).toContain('not found');
    });
  });

  describe('PUT /api/v1/organizations/:organizationSlug/events/:eventId/schedule-items/:scheduleItemId', () => {
    let scheduleItemId;

    beforeAll(async () => {
      // Create a schedule item to test updating
      const scheduleItem = await ScheduleItem.create({
        eventId: eventId,
        title: 'Update Session',
        date: new Date(),
        startTime: '11:00',
        endTime: '12:00',
        locationName: 'Room A'
      });
      
      scheduleItemId = scheduleItem.id;
    });

    it('should update a schedule item', async () => {
      const updateData = {
        title: 'Updated Session Title',
        locationName: 'Room B',
        description: 'New description'
      };

      const response = await request(app)
        .put(`/api/v1/organizations/${organizationSlug}/events/${eventId}/schedule-items/${scheduleItemId}`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(updateData)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('id', scheduleItemId);
      expect(response.body.data.title).toBe(updateData.title);
      expect(response.body.data.locationName).toBe(updateData.locationName);
      expect(response.body.data.description).toBe(updateData.description);
    });
  });

  describe('DELETE /api/v1/organizations/:organizationSlug/events/:eventId/schedule-items/:scheduleItemId', () => {
    let scheduleItemId;

    beforeAll(async () => {
      // Create a schedule item to test deletion
      const scheduleItem = await ScheduleItem.create({
        eventId: eventId,
        title: 'Delete Me',
        date: new Date(),
        startTime: '18:00',
        endTime: '19:00'
      });
      
      scheduleItemId = scheduleItem.id;
    });

    it('should delete a schedule item', async () => {
      const response = await request(app)
        .delete(`/api/v1/organizations/${organizationSlug}/events/${eventId}/schedule-items/${scheduleItemId}`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toBeNull();

      // Verify the schedule item is no longer available
      const checkResponse = await request(app)
        .get(`/api/v1/organizations/${organizationSlug}/events/${eventId}/schedule-items/${scheduleItemId}`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(404);
    });
  });
});