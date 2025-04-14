const request = require('supertest');
const app = require('../../src/app');
const { sequelize, Organization, Event, Guest } = require('../../src/models');

describe('Guest API', () => {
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
  });

  afterAll(async () => {
    // Close database connection
    await sequelize.close();
  });

  describe('POST /api/v1/organizations/:organizationSlug/events/:eventId/guests', () => {
    it('should create a new guest', async () => {
      const guestData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phone: '+1234567890',
        relationshipCategory: 'Family',
        allowedPlusOnes: 2
      };

      const response = await request(app)
        .post(`/api/v1/organizations/${organizationSlug}/events/${eventId}/guests`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(guestData)
        .expect(201);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.firstName).toBe(guestData.firstName);
      expect(response.body.data.lastName).toBe(guestData.lastName);
      expect(response.body.data.email).toBe(guestData.email);
      expect(response.body.data.eventId).toBe(eventId);
      expect(response.body.data).toHaveProperty('invitationCode');
    });

    it('should return validation error for missing required fields', async () => {
      const invalidData = {
        // Missing firstName or fullName
        email: 'invalid@example.com'
      };

      const response = await request(app)
        .post(`/api/v1/organizations/${organizationSlug}/events/${eventId}/guests`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(invalidData)
        .expect(422);

      expect(response.body.status).toBe('error');
      expect(response.body).toHaveProperty('errors');
    });
  });

  describe('GET /api/v1/organizations/:organizationSlug/events/:eventId/guests', () => {
    beforeAll(async () => {
      // Create several guests for testing
      await Guest.bulkCreate([
        {
          eventId: eventId,
          firstName: 'Jane',
          lastName: 'Smith',
          fullName: 'Jane Smith',
          email: 'jane.smith@example.com',
          invitationCode: 'JANESM',
          relationshipCategory: 'Friend',
          group: 'Group A'
        },
        {
          eventId: eventId,
          firstName: 'Bob',
          lastName: 'Johnson',
          fullName: 'Bob Johnson',
          email: 'bob.johnson@example.com',
          invitationCode: 'BOBJOH',
          relationshipCategory: 'Colleague',
          group: 'Group B'
        }
      ]);
    });

    it('should list guests with pagination', async () => {
      const response = await request(app)
        .get(`/api/v1/organizations/${organizationSlug}/events/${eventId}/guests`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toBeInstanceOf(Array);
      expect(response.body).toHaveProperty('pagination');
      expect(response.body.pagination).toHaveProperty('totalItems');
      expect(response.body.pagination).toHaveProperty('totalPages');
    });

    it('should filter guests by name', async () => {
      const response = await request(app)
        .get(`/api/v1/organizations/${organizationSlug}/events/${eventId}/guests?name=Jane`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data.length).toBeGreaterThan(0);
      expect(response.body.data[0].fullName).toContain('Jane');
    });

    it('should filter guests by group', async () => {
      const response = await request(app)
        .get(`/api/v1/organizations/${organizationSlug}/events/${eventId}/guests?group=Group B`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data.length).toBeGreaterThan(0);
      expect(response.body.data[0].group).toBe('Group B');
    });
  });

  describe('GET /api/v1/organizations/:organizationSlug/events/:eventId/guests/:guestId', () => {
    let guestId;

    beforeAll(async () => {
      // Create a guest to test with
      const guest = await Guest.create({
        eventId: eventId,
        firstName: 'Test',
        lastName: 'Guest',
        fullName: 'Test Guest',
        email: 'test.guest@example.com',
        invitationCode: 'TESTGU',
        relationshipCategory: 'Family'
      });
      
      guestId = guest.id;
    });

    it('should get guest by ID', async () => {
      const response = await request(app)
        .get(`/api/v1/organizations/${organizationSlug}/events/${eventId}/guests/${guestId}`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('id', guestId);
      expect(response.body.data.fullName).toBe('Test Guest');
    });

    it('should return 404 for non-existent guest', async () => {
      const nonExistentId = '00000000-0000-0000-0000-000000000000';
      
      const response = await request(app)
        .get(`/api/v1/organizations/${organizationSlug}/events/${eventId}/guests/${nonExistentId}`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(404);

      expect(response.body.status).toBe('error');
      expect(response.body.message).toContain('not found');
    });
  });

  describe('POST /api/v1/organizations/:organizationSlug/events/:eventId/guests/:guestId/plus-ones', () => {
    let guestId;

    beforeAll(async () => {
      // Create a primary guest to test plus-one creation
      const guest = await Guest.create({
        eventId: eventId,
        firstName: 'Primary',
        lastName: 'Guest',
        fullName: 'Primary Guest',
        email: 'primary.guest@example.com',
        invitationCode: 'PRIMGU',
        relationshipCategory: 'Family',
        type: 'primary',
        allowedPlusOnes: 2
      });
      
      guestId = guest.id;
    });

    it('should create a plus-one guest', async () => {
      const plusOneData = {
        firstName: 'Plus',
        lastName: 'One',
        email: 'plus.one@example.com'
      };

      const response = await request(app)
        .post(`/api/v1/organizations/${organizationSlug}/events/${eventId}/guests/${guestId}/plus-ones`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(plusOneData)
        .expect(201);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.firstName).toBe(plusOneData.firstName);
      expect(response.body.data.lastName).toBe(plusOneData.lastName);
      expect(response.body.data.primaryGuestId).toBe(guestId);
      expect(response.body.data.type).toBe('plus_one');
    });
  });

  describe('PUT /api/v1/organizations/:organizationSlug/events/:eventId/guests/:guestId', () => {
    let guestId;

    beforeAll(async () => {
      // Create a guest to test updating
      const guest = await Guest.create({
        eventId: eventId,
        firstName: 'Update',
        lastName: 'Test',
        fullName: 'Update Test',
        email: 'update.test@example.com',
        invitationCode: 'UPDATT',
        relationshipCategory: 'Friend'
      });
      
      guestId = guest.id;
    });

    it('should update a guest', async () => {
      const updateData = {
        firstName: 'Updated',
        lastName: 'Guest',
        group: 'VIP',
        table: 'Table 1'
      };

      const response = await request(app)
        .put(`/api/v1/organizations/${organizationSlug}/events/${eventId}/guests/${guestId}`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(updateData)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('id', guestId);
      expect(response.body.data.firstName).toBe(updateData.firstName);
      expect(response.body.data.lastName).toBe(updateData.lastName);
      expect(response.body.data.group).toBe(updateData.group);
      expect(response.body.data.table).toBe(updateData.table);
      expect(response.body.data.fullName).toBe('Updated Guest');
    });
  });

  describe('DELETE /api/v1/organizations/:organizationSlug/events/:eventId/guests/:guestId', () => {
    let guestId;

    beforeAll(async () => {
      // Create a guest to test deletion
      const guest = await Guest.create({
        eventId: eventId,
        firstName: 'Delete',
        lastName: 'Test',
        fullName: 'Delete Test',
        email: 'delete.test@example.com',
        invitationCode: 'DELTET',
        relationshipCategory: 'Family'
      });
      
      guestId = guest.id;
    });

    it('should delete a guest', async () => {
      const response = await request(app)
        .delete(`/api/v1/organizations/${organizationSlug}/events/${eventId}/guests/${guestId}`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toBeNull();

      // Verify the guest is no longer available
      const checkResponse = await request(app)
        .get(`/api/v1/organizations/${organizationSlug}/events/${eventId}/guests/${guestId}`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(404);
    });
  });
});