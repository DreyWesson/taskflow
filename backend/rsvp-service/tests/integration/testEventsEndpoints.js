// tests/integration/testEventsEndpoints.js
const request = require('supertest');
const { expect } = require('chai');
const app = require('../../src/app');
const models = require('../../src/models');
const logger = require('../../src/utils/logger');
const createMockOrganization = require('../mockData/organization');
const createMockEvent = require('../mockData/event');
const { v4: uuidv4 } = require('uuid');

// Test data
let authToken;
let organization;
let event;

// Helper function to create JWT token for testing (replace with your actual auth implementation)
const generateAuthToken = (user) => {
  // This is just a placeholder - implement your actual token generation logic
  return 'test-auth-token';
};

describe('Events API Endpoints', () => {
  before(async () => {
    try {
      // Connect to the database
      await models.sequelize.authenticate();
      logger.info('Database connection established for tests');

      // Sync database with test data
      await models.sequelize.sync({ force: true });
      logger.info('Database synchronized for tests');

      // Create test organization and event
      await models.sequelize.transaction(async (transaction) => {
        // Create organization first
        const mockOrg = createMockOrganization();
        organization = await models.Organization.create(mockOrg, { transaction });
        logger.info(`Created test organization: ${organization.name}`);

        // Create an event using the organization ID
        const mockEvent = createMockEvent(organization.id);
        event = await models.Event.create(mockEvent, { transaction });
        logger.info(`Created test event: ${event.title}`);

        // Generate auth token for testing
        const testUser = {
          id: uuidv4(),
          email: 'test@example.com',
          organizationId: organization.id,
        };
        authToken = generateAuthToken(testUser);
      });
    } catch (error) {
      logger.error('Error setting up tests:', error);
      throw error;
    }
  });

  after(async () => {
    // Clean up after tests
    await models.sequelize.close();
    logger.info('Database connection closed after tests');
  });

  // TEST: List all events
  describe('GET /api/v1/organizations/:organizationSlug/events', () => {
    it('should return a list of events with pagination', async () => {
      const res = await request(app)
        .get(`/api/v1/organizations/${organization.slug}/events`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal('success');
      expect(res.body.data).to.be.an('array');
      expect(res.body.pagination).to.have.property('page');
      expect(res.body.pagination).to.have.property('limit');
      expect(res.body.pagination).to.have.property('totalItems');
      expect(res.body.pagination).to.have.property('totalPages');
    });

    it('should filter events by status', async () => {
      const res = await request(app)
        .get(`/api/v1/organizations/${organization.slug}/events?status=published`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).to.equal(200);
      expect(res.body.data).to.be.an('array');
      res.body.data.forEach(event => {
        expect(event.status).to.equal('published');
      });
    });

    it('should paginate results correctly', async () => {
      const res = await request(app)
        .get(`/api/v1/organizations/${organization.slug}/events?page=1&limit=5`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).to.equal(200);
      expect(res.body.pagination.page).to.equal(1);
      expect(res.body.pagination.limit).to.equal(5);
      expect(res.body.data.length).to.be.at.most(5);
    });
  });

  // TEST: Get event by ID
  describe('GET /api/v1/organizations/:organizationSlug/events/:eventId', () => {
    it('should return a single event by ID', async () => {
      const res = await request(app)
        .get(`/api/v1/organizations/${organization.slug}/events/${event.id}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal('success');
      expect(res.body.data).to.be.an('object');
      expect(res.body.data.id).to.equal(event.id);
      expect(res.body.data.title).to.equal(event.title);
    });

    it('should return 404 for non-existent event ID', async () => {
      const nonExistentId = uuidv4();
      const res = await request(app)
        .get(`/api/v1/organizations/${organization.slug}/events/${nonExistentId}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).to.equal(404);
    });
  });

  // TEST: Get event by slug
  describe('GET /api/v1/organizations/:organizationSlug/events/slug/:eventSlug', () => {
    it('should return a single event by slug with details', async () => {
      const res = await request(app)
        .get(`/api/v1/organizations/${organization.slug}/events/slug/${event.slug}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal('success');
      expect(res.body.data).to.be.an('object');
      expect(res.body.data.slug).to.equal(event.slug);
      expect(res.body.data.title).to.equal(event.title);
    });

    it('should return 404 for non-existent event slug', async () => {
      const res = await request(app)
        .get(`/api/v1/organizations/${organization.slug}/events/slug/non-existent-event`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).to.equal(404);
    });
  });

  // TEST: Create a new event
  describe('POST /api/v1/organizations/:organizationSlug/events', () => {
    it('should create a new event', async () => {
      const newEvent = {
        title: 'Tech Conference 2025',
        eventType: 'conference',
        description: 'Annual tech conference with industry leaders',
        startDate: '2025-10-15T09:00:00Z',
        endDate: '2025-10-16T18:00:00Z',
        timezone: 'UTC',
        location: {
          name: 'Convention Center',
          address: '123 Main St, City',
          googleMapsUrl: 'https://goo.gl/maps/example456',
        },
        themeColor: '#2196f3',
        accentColor: '#ff9800',
        settings: {
          allowPlusOnes: false,
        },
        visibility: 'public'
      };

      const res = await request(app)
        .post(`/api/v1/organizations/${organization.slug}/events`)
        .set('Authorization', `Bearer ${authToken}`)
        .send(newEvent);

      expect(res.status).to.equal(201);
      expect(res.body.status).to.equal('success');
      expect(res.body.data).to.be.an('object');
      expect(res.body.data.title).to.equal(newEvent.title);
      expect(res.body.data.eventType).to.equal(newEvent.eventType);
      expect(res.body.data.slug).to.include('tech-conference-2025');
    });

    it('should return validation error for missing required fields', async () => {
      const invalidEvent = {
        title: 'Incomplete Event'
        // Missing required fields like eventType and startDate
      };

      const res = await request(app)
        .post(`/api/v1/organizations/${organization.slug}/events`)
        .set('Authorization', `Bearer ${authToken}`)
        .send(invalidEvent);

      expect(res.status).to.equal(422);
    });
  });

  // TEST: Update an event
  describe('PUT /api/v1/organizations/:organizationSlug/events/:eventId', () => {
    it('should update an existing event', async () => {
      const updates = {
        title: 'John & Sarah Wedding (Updated)',
        description: 'Join us for our special day - Reception details updated',
        themeColor: '#9c27b0'
      };

      const res = await request(app)
        .put(`/api/v1/organizations/${organization.slug}/events/${event.id}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send(updates);

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal('success');
      expect(res.body.data.title).to.equal(updates.title);
      expect(res.body.data.description).to.equal(updates.description);
      expect(res.body.data.themeColor).to.equal(updates.themeColor);
    });

    it('should return 404 for non-existent event ID', async () => {
      const nonExistentId = uuidv4();
      const res = await request(app)
        .put(`/api/v1/organizations/${organization.slug}/events/${nonExistentId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ title: 'Updated Title' });

      expect(res.status).to.equal(404);
    });
  });

  // TEST: Update event settings
  describe('PATCH /api/v1/organizations/:organizationSlug/events/:eventId/settings', () => {
    it('should update event settings', async () => {
      const settingsUpdate = {
        allowPlusOnes: false,
        collectMealPreferences: true,
        customQuestions: [
          {
            id: 'question1',
            type: 'text',
            label: 'Do you have any song requests?',
            required: false
          }
        ]
      };

      const res = await request(app)
        .patch(`/api/v1/organizations/${organization.slug}/events/${event.id}/settings`)
        .set('Authorization', `Bearer ${authToken}`)
        .send(settingsUpdate);

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal('success');
      expect(res.body.data.settings.allowPlusOnes).to.equal(settingsUpdate.allowPlusOnes);
      expect(res.body.data.settings.collectMealPreferences).to.equal(settingsUpdate.collectMealPreferences);
      expect(res.body.data.settings.customQuestions).to.be.an('array');
    });
  });

  // TEST: Get event statistics
  describe('GET /api/v1/organizations/:organizationSlug/events/:eventId/statistics', () => {
    it('should return event statistics', async () => {
      const res = await request(app)
        .get(`/api/v1/organizations/${organization.slug}/events/${event.id}/statistics`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal('success');
      expect(res.body.data).to.be.an('object');
      expect(res.body.data.event).to.be.an('object');
      expect(res.body.data.guests).to.be.an('object');
      expect(res.body.data.rsvp).to.be.an('object');
      expect(res.body.data.attendees).to.be.an('object');
    });
  });

  // TEST: Publish an event
  describe('POST /api/v1/organizations/:organizationSlug/events/:eventId/publish', () => {
    it('should publish an event', async () => {
      // First create a draft event to publish
      const draftEvent = {
        title: 'Draft Event',
        eventType: 'workshop',
        startDate: '2025-09-20T10:00:00Z',
        status: 'draft'
      };

      const createRes = await request(app)
        .post(`/api/v1/organizations/${organization.slug}/events`)
        .set('Authorization', `Bearer ${authToken}`)
        .send(draftEvent);

      const newEventId = createRes.body.data.id;

      // Now publish it
      const res = await request(app)
        .post(`/api/v1/organizations/${organization.slug}/events/${newEventId}/publish`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal('success');
      expect(res.body.data.status).to.equal('published');
    });
  });

  // TEST: Unpublish an event
  describe('POST /api/v1/organizations/:organizationSlug/events/:eventId/unpublish', () => {
    it('should unpublish an event', async () => {
      const res = await request(app)
        .post(`/api/v1/organizations/${organization.slug}/events/${event.id}/unpublish`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal('success');
      expect(res.body.data.status).to.equal('draft');
    });
  });

  // TEST: Archive an event
  describe('POST /api/v1/organizations/:organizationSlug/events/:eventId/archive', () => {
    it('should archive an event', async () => {
      const res = await request(app)
        .post(`/api/v1/organizations/${organization.slug}/events/${event.id}/archive`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal('success');
      expect(res.body.data.status).to.equal('archived');
    });
  });

  // TEST: Delete an event
  describe('DELETE /api/v1/organizations/:organizationSlug/events/:eventId', () => {
    it('should delete an event', async () => {
      // Create a new event to delete
      const eventToDelete = {
        title: 'Event To Delete',
        eventType: 'meeting',
        startDate: '2025-08-10T14:00:00Z'
      };

      const createRes = await request(app)
        .post(`/api/v1/organizations/${organization.slug}/events`)
        .set('Authorization', `Bearer ${authToken}`)
        .send(eventToDelete);

      const eventToDeleteId = createRes.body.data.id;

      // Now delete it
      const res = await request(app)
        .delete(`/api/v1/organizations/${organization.slug}/events/${eventToDeleteId}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal('success');
      expect(res.body.data).to.be.null;

      // Verify it's deleted
      const getRes = await request(app)
        .get(`/api/v1/organizations/${organization.slug}/events/${eventToDeleteId}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(getRes.status).to.equal(404);
    });
  });
});