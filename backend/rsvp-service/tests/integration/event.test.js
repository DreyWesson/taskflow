const request = require('supertest');
const app = require('../../src/app');
const { sequelize, Organization, Event } = require('../../src/models');

describe('Event API', () => {
  // Mock token for authentication
  const mockToken = 'mock-token';
  let organization;
  let organizationSlug;
  
  beforeAll(async () => {
    // Initialize database and apply migrations if needed
    await sequelize.sync({ force: true });
    
    // Create a test organization
    organization = await Organization.create({
      name: 'Test Organization',
      slug: 'test-organization',
      email: 'info@testorg.com',
      isActive: true
    });
    
    organizationSlug = organization.slug;
  });

  afterAll(async () => {
    // Close database connection
    await sequelize.close();
  });

  describe('POST /api/v1/organizations/:organizationSlug/events', () => {
    it('should create a new event', async () => {
      const eventData = {
        title: 'Test Event',
        eventType: 'conference',
        startDate: new Date().toISOString(),
        endDate: new Date(Date.now() + 86400000).toISOString() // +1 day
      };

      const response = await request(app)
        .post(`/api/v1/organizations/${organizationSlug}/events`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(eventData)
        .expect(201);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.title).toBe(eventData.title);
      expect(response.body.data).toHaveProperty('slug', 'test-event');
      expect(response.body.data.organizationId).toBe(organization.id);
    });

    it('should return validation error for missing required fields', async () => {
      const invalidData = {
        title: 'Test Event'
        // Missing required eventType and startDate
      };

      const response = await request(app)
        .post(`/api/v1/organizations/${organizationSlug}/events`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(invalidData)
        .expect(422);

      expect(response.body.status).toBe('error');
      expect(response.body).toHaveProperty('errors');
    });
  });

  describe('GET /api/v1/organizations/:organizationSlug/events', () => {
    beforeAll(async () => {
      // Create several events for testing
      await Event.bulkCreate([
        {
          organizationId: organization.id,
          title: 'Conference 2023',
          slug: 'conference-2023',
          eventType: 'conference',
          startDate: new Date(),
          status: 'published'
        },
        {
          organizationId: organization.id,
          title: 'Workshop 2023',
          slug: 'workshop-2023',
          eventType: 'workshop',
          startDate: new Date(),
          status: 'draft'
        }
      ]);
    });

    it('should list events with pagination', async () => {
      const response = await request(app)
        .get(`/api/v1/organizations/${organizationSlug}/events`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toBeInstanceOf(Array);
      expect(response.body).toHaveProperty('pagination');
      expect(response.body.pagination).toHaveProperty('totalItems');
      expect(response.body.pagination).toHaveProperty('totalPages');
    });

    it('should filter events by status', async () => {
      const response = await request(app)
        .get(`/api/v1/organizations/${organizationSlug}/events?status=published`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data.every(event => event.status === 'published')).toBe(true);
    });

    it('should filter events by eventType', async () => {
      const response = await request(app)
        .get(`/api/v1/organizations/${organizationSlug}/events?eventType=workshop`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data.every(event => event.eventType === 'workshop')).toBe(true);
    });
  });

  describe('GET /api/v1/organizations/:organizationSlug/events/:eventId', () => {
    let eventId;

    beforeAll(async () => {
      // Create an event to test with
      const event = await Event.create({
        organizationId: organization.id,
        title: 'Event For Get Test',
        slug: 'event-get-test',
        eventType: 'conference',
        startDate: new Date(),
        status: 'published'
      });
      
      eventId = event.id;
    });

// Continuing from the previous code...

it('should get event by ID', async () => {
    const response = await request(app)
      .get(`/api/v1/organizations/${organizationSlug}/events/${eventId}`)
      .set('Authorization', `Bearer ${mockToken}`)
      .expect(200);

    expect(response.body.status).toBe('success');
    expect(response.body.data).toHaveProperty('id', eventId);
    expect(response.body.data).toHaveProperty('title', 'Event For Get Test');
  });

  it('should return 404 for non-existent event', async () => {
    const nonExistentId = '00000000-0000-0000-0000-000000000000';
    
    const response = await request(app)
      .get(`/api/v1/organizations/${organizationSlug}/events/${nonExistentId}`)
      .set('Authorization', `Bearer ${mockToken}`)
      .expect(404);

    expect(response.body.status).toBe('error');
    expect(response.body.message).toContain('not found');
  });
});

describe('PUT /api/v1/organizations/:organizationSlug/events/:eventId', () => {
  let eventId;

  beforeAll(async () => {
    // Create an event to test with
    const event = await Event.create({
      organizationId: organization.id,
      title: 'Event For Update Test',
      slug: 'event-update-test',
      eventType: 'conference',
      startDate: new Date(),
      status: 'draft'
    });
    
    eventId = event.id;
  });

  it('should update an existing event', async () => {
    const updateData = {
      title: 'Updated Event Title',
      description: 'This is an updated description'
    };

    const response = await request(app)
      .put(`/api/v1/organizations/${organizationSlug}/events/${eventId}`)
      .set('Authorization', `Bearer ${mockToken}`)
      .send(updateData)
      .expect(200);

    expect(response.body.status).toBe('success');
    expect(response.body.data).toHaveProperty('id', eventId);
    expect(response.body.data.title).toBe(updateData.title);
    expect(response.body.data.description).toBe(updateData.description);
  });
});

describe('PATCH /api/v1/organizations/:organizationSlug/events/:eventId/settings', () => {
  let eventId;

  beforeAll(async () => {
    // Create an event to test with
    const event = await Event.create({
      organizationId: organization.id,
      title: 'Event For Settings Test',
      slug: 'event-settings-test',
      eventType: 'conference',
      startDate: new Date(),
      status: 'draft',
      settings: {}
    });
    
    eventId = event.id;
  });

  it('should update event settings', async () => {
    const settingsData = {
      allowPlusOnes: true,
      maxPlusOnesPerGuest: 2,
      collectMealPreferences: true
    };

    const response = await request(app)
      .patch(`/api/v1/organizations/${organizationSlug}/events/${eventId}/settings`)
      .set('Authorization', `Bearer ${mockToken}`)
      .send(settingsData)
      .expect(200);

    expect(response.body.status).toBe('success');
    expect(response.body.data.settings).toMatchObject(settingsData);
  });
});

describe('POST /api/v1/organizations/:organizationSlug/events/:eventId/publish', () => {
  let eventId;

  beforeAll(async () => {
    // Create a draft event to test with
    const event = await Event.create({
      organizationId: organization.id,
      title: 'Event For Publish Test',
      slug: 'event-publish-test',
      eventType: 'conference',
      startDate: new Date(),
      status: 'draft'
    });
    
    eventId = event.id;
  });

  it('should publish a draft event', async () => {
    const response = await request(app)
      .post(`/api/v1/organizations/${organizationSlug}/events/${eventId}/publish`)
      .set('Authorization', `Bearer ${mockToken}`)
      .send({})
      .expect(200);

    expect(response.body.status).toBe('success');
    expect(response.body.data).toHaveProperty('id', eventId);
    expect(response.body.data.status).toBe('published');
  });
});

describe('DELETE /api/v1/organizations/:organizationSlug/events/:eventId', () => {
  let eventId;

  beforeAll(async () => {
    // Create an event to test deletion
    const event = await Event.create({
      organizationId: organization.id,
      title: 'Event For Delete Test',
      slug: 'event-delete-test',
      eventType: 'conference',
      startDate: new Date(),
      status: 'draft'
    });
    
    eventId = event.id;
  });

  it('should delete an event', async () => {
    const response = await request(app)
      .delete(`/api/v1/organizations/${organizationSlug}/events/${eventId}`)
      .set('Authorization', `Bearer ${mockToken}`)
      .expect(200);

    expect(response.body.status).toBe('success');
    expect(response.body.data).toBeNull();

    // Verify the event is no longer available
    const checkResponse = await request(app)
      .get(`/api/v1/organizations/${organizationSlug}/events/${eventId}`)
      .set('Authorization', `Bearer ${mockToken}`)
      .expect(404);
  });
});
});