const request = require('supertest');
const app = require('../../src/app');
const { sequelize, Organization, Event, Guest, RSVP } = require('../../src/models');

describe('RSVP API', () => {
  // Mock token for authentication
  const mockToken = 'mock-token';
  let organization;
  let organizationSlug;
  let event;
  let eventId;
  let guest;
  let guestId;
  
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
    
    // Create a test event
    event = await Event.create({
      organizationId: organization.id,
      title: 'Test Event',
      slug: 'test-event',
      eventType: 'conference',
      startDate: new Date(),
      status: 'published'
    });
    
    eventId = event.id;
    
    // Create a test guest
    guest = await Guest.create({
      eventId: eventId,
      firstName: 'RSVP',
      lastName: 'Test',
      fullName: 'RSVP Test',
      email: 'rsvp.test@example.com',
      invitationCode: 'RSVPTE',
      relationshipCategory: 'Family',
      allowedPlusOnes: 2
    });
    
    guestId = guest.id;
  });

  afterAll(async () => {
    // Close database connection
    await sequelize.close();
  });

  describe('POST /api/v1/organizations/:organizationSlug/events/:eventId/guests/:guestId/rsvp', () => {
    it('should create a new RSVP', async () => {
      const rsvpData = {
        status: 'attending',
        plusOneCount: 1,
        mealPreferences: {
          main: 'Beef',
          dessert: 'Cake'
        },
        dietaryRestrictions: ['Gluten-free'],
        comments: 'Looking forward to it!'
      };

      const response = await request(app)
        .post(`/api/v1/organizations/${organizationSlug}/events/${eventId}/guests/${guestId}/rsvp`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(rsvpData)
        .expect(201);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.guestId).toBe(guestId);
      expect(response.body.data.eventId).toBe(eventId);
      expect(response.body.data.status).toBe(rsvpData.status);
      expect(response.body.data.plusOneCount).toBe(rsvpData.plusOneCount);
      expect(response.body.data.mealPreferences).toEqual(rsvpData.mealPreferences);
      expect(response.body.data.dietaryRestrictions).toEqual(rsvpData.dietaryRestrictions);
      expect(response.body.data.comments).toBe(rsvpData.comments);
      expect(response.body.data).toHaveProperty('responseDate');
    });

    it('should validate plusOneCount against allowed limit', async () => {
      const rsvpData = {
        status: 'attending',
        plusOneCount: 5, // More than allowed
        comments: 'Too many plus ones'
      };

      const response = await request(app)
        .post(`/api/v1/organizations/${organizationSlug}/events/${eventId}/guests/${guestId}/rsvp`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(rsvpData)
        .expect(422);

      expect(response.body.status).toBe('error');
      expect(response.body).toHaveProperty('errors');
      expect(response.body.errors[0].field).toBe('plusOneCount');
    });
  });

  describe('GET /api/v1/organizations/:organizationSlug/events/:eventId/rsvps', () => {
    beforeAll(async () => {
      // Create additional guests and RSVPs for testing
      const guests = await Guest.bulkCreate([
        {
          eventId: eventId,
          firstName: 'Jane',
          lastName: 'Doe',
          fullName: 'Jane Doe',
          email: 'jane.doe@example.com',
          invitationCode: 'JANEDO',
          relationshipCategory: 'Friend'
        },
        {
          eventId: eventId,
          firstName: 'Bob',
          lastName: 'Smith',
          fullName: 'Bob Smith',
          email: 'bob.smith@example.com',
          invitationCode: 'BOBSMI',
          relationshipCategory: 'Colleague'
        }
      ]);
      
      // Create RSVPs for these guests
      await RSVP.bulkCreate([
        {
          guestId: guests[0].id,
          eventId: eventId,
          status: 'attending',
          plusOneCount: 1,
          responseDate: new Date()
        },
        {
          guestId: guests[1].id,
          eventId: eventId,
          status: 'not_attending',
          responseDate: new Date()
        }
      ]);
    });

    it('should list RSVPs with pagination', async () => {
      const response = await request(app)
        .get(`/api/v1/organizations/${organizationSlug}/events/${eventId}/rsvps`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toBeInstanceOf(Array);
      expect(response.body).toHaveProperty('pagination');
      expect(response.body.pagination).toHaveProperty('totalItems');
      expect(response.body.pagination).toHaveProperty('totalPages');
    });

    it('should filter RSVPs by status', async () => {
      const response = await request(app)
        .get(`/api/v1/organizations/${organizationSlug}/events/${eventId}/rsvps?status=attending`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data.length).toBeGreaterThan(0);
      expect(response.body.data.every(rsvp => rsvp.status === 'attending')).toBe(true);
    });
  });

  describe('GET /api/v1/organizations/:organizationSlug/events/:eventId/rsvps/:id', () => {
    let rsvpId;

    beforeAll(async () => {
      // Create a new RSVP to test with
      const rsvp = await RSVP.create({
        guestId: guestId,
        eventId: eventId,
        status: 'attending',
        plusOneCount: 1,
        responseDate: new Date(),
        comments: 'Test RSVP for direct retrieval'
      });
      
      rsvpId = rsvp.id;
    });

    it('should get RSVP by ID', async () => {
      const response = await request(app)
        .get(`/api/v1/organizations/${organizationSlug}/events/${eventId}/rsvps/${rsvpId}`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('id', rsvpId);
      expect(response.body.data.guestId).toBe(guestId);
      expect(response.body.data.eventId).toBe(eventId);
      expect(response.body.data.status).toBe('attending');
    });
  });

  describe('PUT /api/v1/organizations/:organizationSlug/events/:eventId/rsvps/:id', () => {
    let rsvpId;

    beforeAll(async () => {
      // Create a new RSVP to test with
      const rsvp = await RSVP.create({
        guestId: guestId,
        eventId: eventId,
        status: 'pending',
        responseDate: new Date()
      });
      
      rsvpId = rsvp.id;
    });

    it('should update an RSVP', async () => {
      const updateData = {
        status: 'attending',
        plusOneCount: 2,
        comments: 'Updated comments',
        dietaryRestrictions: ['Vegetarian']
      };

      const response = await request(app)
        .put(`/api/v1/organizations/${organizationSlug}/events/${eventId}/rsvps/${rsvpId}`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(updateData)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('id', rsvpId);
      expect(response.body.data.status).toBe(updateData.status);
      expect(response.body.data.plusOneCount).toBe(updateData.plusOneCount);
      expect(response.body.data.comments).toBe(updateData.comments);
      expect(response.body.data.dietaryRestrictions).toEqual(updateData.dietaryRestrictions);
    });
  });

  describe('PATCH /api/v1/organizations/:organizationSlug/events/:eventId/rsvps/:id/status', () => {
    let rsvpId;

    beforeAll(async () => {
      // Create a new RSVP to test with
      const rsvp = await RSVP.create({
        guestId: guestId,
        eventId: eventId,
        status: 'pending',
        responseDate: new Date()
      });
      
      rsvpId = rsvp.id;
    });

    it('should update RSVP status', async () => {
      const statusData = {
        status: 'not_attending'
      };

      const response = await request(app)
        .patch(`/api/v1/organizations/${organizationSlug}/events/${eventId}/rsvps/${rsvpId}/status`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(statusData)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('id', rsvpId);
      expect(response.body.data.status).toBe(statusData.status);
    });

    it('should validate status values', async () => {
      const invalidData = {
        status: 'invalid_status'
      };

      const response = await request(app)
        .patch(`/api/v1/organizations/${organizationSlug}/events/${eventId}/rsvps/${rsvpId}/status`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(invalidData)
        .expect(422);

      expect(response.body.status).toBe('error');
      expect(response.body).toHaveProperty('errors');
    });
  });

  describe('GET /api/v1/organizations/:organizationSlug/events/:eventId/rsvps/statistics', () => {
    it('should return RSVP statistics', async () => {
      const response = await request(app)
        .get(`/api/v1/organizations/${organizationSlug}/events/${eventId}/rsvps/statistics`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('byStatus');
      expect(response.body.data).toHaveProperty('totalAttending');
      expect(response.body.data).toHaveProperty('totalResponded');
      expect(response.body.data).toHaveProperty('totalGuests');
      expect(response.body.data).toHaveProperty('responseRate');
    });
  });
});