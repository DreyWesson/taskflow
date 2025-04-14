/**
 * Integration tests for RSVP API endpoints
 */
const request = require('supertest');
const sinon = require('sinon');
const app = require('../../src/app');
const db = require('../../src/models');
const { v4: uuidv4 } = require('uuid');
const requestContext = require('../../src/utils/RequestContext');
const mockData = require('../utils/mockData');
const { expect } = require('chai');

describe('RSVP API Integration Tests', () => {
  // Test data
  let testOrg;
  let testEvent;
  let testGuest;
  let testRSVP;
  let testScheduleItem;
  // Mock auth token (matches mockAuthMiddleware)
  const authToken = 'mock-token';
  let organizationContextStub;
  let eventContextStub;
  
  before(() => {
    // Get the test data from the global setup
    testOrg = {
      id: global.testData.organizationId,
      slug: global.testData.organizationSlug
    };
    
    testEvent = {
      id: global.testData.eventId,
      slug: global.testData.eventSlug
    };
    
    testGuest = {
      id: global.testData.guestId
    };
    
    testRSVP = {
      id: global.testData.rsvpId
    };
    
    testScheduleItem = {
      id: global.testData.scheduleItemId
    };
    
    console.log('Using test organization:', testOrg);
    console.log('Using test event:', testEvent);
    console.log('Using test guest:', testGuest);
    console.log('Using test RSVP:', testRSVP);
  });

  beforeEach(() => {
    // Stub request context methods for tenant awareness
    organizationContextStub = sinon.stub(requestContext, 'setOrganization');
    eventContextStub = sinon.stub(requestContext, 'setEvent');
    
    // Restore getOrganizationId and getEventId if they were stubbed
    if (requestContext.getOrganizationId.restore) {
      requestContext.getOrganizationId.restore();
    }
    if (requestContext.getEventId.restore) {
      requestContext.getEventId.restore();
    }
    
    // Stub getOrganizationId and getEventId to return test IDs
    sinon.stub(requestContext, 'getOrganizationId').returns(testOrg.id);
    sinon.stub(requestContext, 'getEventId').returns(testEvent.id);
  });

  describe('GET /organizations/:organizationSlug/events/:eventId/rsvps', () => {
    it('should list RSVPs with pagination', async () => {
      const res = await request(app)
        .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/rsvps`)
        .set('Authorization', `Bearer ${authToken}`)
        .query({ page: 1, limit: 10 });

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal('success');
      expect(res.body.data).to.be.an('array');
      expect(res.body.pagination).to.have.property('page');
      expect(res.body.pagination).to.have.property('totalItems');
      expect(res.body.data.length).to.be.at.least(1);
    });

    it('should filter RSVPs by status', async () => {
      const res = await request(app)
        .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/rsvps`)
        .set('Authorization', `Bearer ${authToken}`)
        .query({ status: 'attending' });

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal('success');
      
      // All results should have the specified status
      if (res.body.data.length > 0) {
        res.body.data.forEach(rsvp => {
          expect(rsvp.status).to.equal('attending');
        });
      }
    });

    it('should require authentication', async () => {
      const res = await request(app)
        .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/rsvps`);

      expect(res.status).to.equal(401);
    });
  });

  describe('GET /organizations/:organizationSlug/events/:eventId/rsvps/:id', () => {
    it('should get RSVP by ID', async () => {
      const res = await request(app)
        .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/rsvps/${testRSVP.id}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal('success');
      expect(res.body.data.id).to.equal(testRSVP.id);
      expect(res.body.data.guestId).to.equal(testGuest.id);
      expect(res.body.data.eventId).to.equal(testEvent.id);
    });

    it('should return 404 for non-existent RSVP', async () => {
      const nonExistentId = uuidv4();
      const res = await request(app)
        .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/rsvps/${nonExistentId}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).to.equal(404);
    });
  });

  describe('GET /organizations/:organizationSlug/events/:eventId/rsvps/guests/:guestId/rsvp', () => {
    it('should get RSVP by guest ID', async () => {
      const res = await request(app)
        .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/rsvps/guests/${testGuest.id}/rsvp`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal('success');
      expect(res.body.data.id).to.equal(testRSVP.id);
      expect(res.body.data.guestId).to.equal(testGuest.id);
    });

    it('should return 404 for guest with no RSVP', async () => {
      // Create a guest without RSVP
      const guestWithoutRSVP = await db.Guest.create(mockData.createGuest(testEvent.id));
      
      const res = await request(app)
        .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/rsvps/guests/${guestWithoutRSVP.id}/rsvp`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).to.equal(404);
      
      // Clean up
      await guestWithoutRSVP.destroy({ force: true });
    });
  });

  describe('POST /organizations/:organizationSlug/events/:eventId/rsvps/guests/:guestId/rsvp', () => {
    it('should submit a new RSVP', async () => {
      // Create a guest without RSVP
      const guestWithoutRSVP = await db.Guest.create(mockData.createGuest(testEvent.id));
      
      const rsvpData = {
        status: 'attending',
        plusOneCount: 1,
        mealPreferences: { main: 'vegetarian', dessert: 'ice cream' },
        dietaryRestrictions: ['Gluten-free'],
        comments: 'Looking forward to it!'
      };
      
      const res = await request(app)
        .post(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/rsvps/guests/${guestWithoutRSVP.id}/rsvp`)
        .set('Authorization', `Bearer ${authToken}`)
        .send(rsvpData);

      expect(res.status).to.equal(201);
      expect(res.body.status).to.equal('success');
      expect(res.body.data).to.have.property('id');
      expect(res.body.data.guestId).to.equal(guestWithoutRSVP.id);
      expect(res.body.data.eventId).to.equal(testEvent.id);
      expect(res.body.data.status).to.equal(rsvpData.status);
      expect(res.body.data.plusOneCount).to.equal(rsvpData.plusOneCount);
      expect(res.body.data.mealPreferences).to.deep.equal(rsvpData.mealPreferences);
      expect(res.body.data.dietaryRestrictions).to.deep.equal(rsvpData.dietaryRestrictions);
      expect(res.body.data.comments).to.equal(rsvpData.comments);
      
      // Clean up
      await db.RSVP.destroy({ where: { id: res.body.data.id }, force: true });
      await guestWithoutRSVP.destroy({ force: true });
    });

    it('should update an existing RSVP', async () => {
      // Create a guest with an RSVP
      const guestWithRSVP = await db.Guest.create(mockData.createGuest(testEvent.id));
      
      const initialRSVP = await db.RSVP.create(mockData.createRSVP(guestWithRSVP.id, testEvent.id, {
        status: 'attending',
        plusOneCount: 0
      }));
      
      // Update the RSVP
      const updatedRSVPData = {
        status: 'not_attending',
        comments: 'Sorry, cannot make it'
      };
      
      const res = await request(app)
        .post(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/rsvps/guests/${guestWithRSVP.id}/rsvp`)
        .set('Authorization', `Bearer ${authToken}`)
        .send(updatedRSVPData);

      expect(res.status).to.equal(201);
      expect(res.body.status).to.equal('success');
      expect(res.body.data.id).to.equal(initialRSVP.id); // Should be the same RSVP ID
      expect(res.body.data.status).to.equal(updatedRSVPData.status);
      expect(res.body.data.comments).to.equal(updatedRSVPData.comments);
      
      // Clean up
      await initialRSVP.destroy({ force: true });
      await guestWithRSVP.destroy({ force: true });
    });

    it('should reject invalid RSVP data', async () => {
      const invalidData = {
        status: 'invalid-status' // Not one of the allowed statuses
      };

      const res = await request(app)
        .post(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/rsvps/guests/${testGuest.id}/rsvp`)
        .set('Authorization', `Bearer ${authToken}`)
        .send(invalidData);

      expect(res.status).to.equal(422);
    });
  });

  describe('PUT /organizations/:organizationSlug/events/:eventId/rsvps/:id', () => {
    it('should update an RSVP', async () => {
      // Create a guest with an RSVP
      const guestWithRSVP = await db.Guest.create(mockData.createGuest(testEvent.id));
      
      const rsvp = await db.RSVP.create(mockData.createRSVP(guestWithRSVP.id, testEvent.id, {
        status: 'attending',
        plusOneCount: 0
      }));
      
      const updateData = {
        status: 'maybe',
        comments: 'I might be able to make it',
        plusOneCount: 1
      };

      const res = await request(app)
        .put(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/rsvps/${rsvp.id}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send(updateData);

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal('success');
      expect(res.body.data.status).to.equal(updateData.status);
      expect(res.body.data.comments).to.equal(updateData.comments);
      expect(res.body.data.plusOneCount).to.equal(updateData.plusOneCount);
      
      // Clean up
      await rsvp.destroy({ force: true });
      await guestWithRSVP.destroy({ force: true });
    });

    it('should reject invalid update data', async () => {
      const invalidData = {
        status: 'invalid-status' // Not one of the allowed statuses
      };

      const res = await request(app)
        .put(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/rsvps/${testRSVP.id}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send(invalidData);

      expect(res.status).to.equal(422);
    });
  });

  describe('PATCH /organizations/:organizationSlug/events/:eventId/rsvps/:id/status', () => {
    it('should update RSVP status', async () => {
      // Create a guest with an RSVP
      const guestWithRSVP = await db.Guest.create(mockData.createGuest(testEvent.id));
      
      const rsvp = await db.RSVP.create(mockData.createRSVP(guestWithRSVP.id, testEvent.id, {
        status: 'attending'
      }));
      
      const statusData = {
        status: 'not_attending'
      };

      const res = await request(app)
        .patch(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/rsvps/${rsvp.id}/status`)
        .set('Authorization', `Bearer ${authToken}`)
        .send(statusData);

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal('success');
      expect(res.body.data.status).to.equal(statusData.status);
      
      // Clean up
      await rsvp.destroy({ force: true });
      await guestWithRSVP.destroy({ force: true });
    });

    it('should reject invalid status', async () => {
      const invalidData = {
        status: 'invalid-status'
      };

      const res = await request(app)
        .patch(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/rsvps/${testRSVP.id}/status`)
        .set('Authorization', `Bearer ${authToken}`)
        .send(invalidData);

      expect(res.status).to.equal(422);
    });
  });

  describe('GET /organizations/:organizationSlug/events/:eventId/rsvps/statistics', () => {
    it('should get RSVP statistics', async () => {
      const res = await request(app)
        .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/rsvps/statistics`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal('success');
      expect(res.body.data).to.have.property('byStatus');
      expect(res.body.data).to.have.property('totalAttending');
      expect(res.body.data).to.have.property('totalResponded');
      expect(res.body.data).to.have.property('totalGuests');
      expect(res.body.data).to.have.property('responseRate');
    });
  });

  describe('POST /public/events/:eventSlug/rsvp', () => {
    it('should submit RSVP using invitation code', async () => {
      // Make sure the test event is public
      await db.Event.update(
        { visibility: 'public' },
        { where: { id: testEvent.id } }
      );
      
      // Get the invitation code of the test guest
      const guestRes = await request(app)
        .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/${testGuest.id}`)
        .set('Authorization', `Bearer ${authToken}`);
      
      const invitationCode = guestRes.body.data.invitationCode;
      
      const rsvpData = {
        invitationCode: invitationCode,
        status: 'attending',
        plusOneCount: 0,
        comments: 'Looking forward to the event!'
      };
      
      const res = await request(app)
        .post(`/api/v1/public/events/${testEvent.slug}/rsvp`)
        .send(rsvpData);

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal('success');
      expect(res.body.data).to.have.property('rsvp');
      expect(res.body.data).to.have.property('guest');
      expect(res.body.data.rsvp.status).to.equal(rsvpData.status);
      expect(res.body.data.rsvp.comments).to.equal(rsvpData.comments);
      expect(res.body.data.guest.id).to.equal(testGuest.id);
      expect(res.body.data.guest.invitationCode).to.equal(invitationCode);
    });

    it('should reject invalid invitation code', async () => {
      const rsvpData = {
        invitationCode: 'INVALID-CODE',
        status: 'attending'
      };
      
      const res = await request(app)
        .post(`/api/v1/public/events/${testEvent.slug}/rsvp`)
        .send(rsvpData);

      expect(res.status).to.equal(404);
      expect(res.body.message).to.include('Invalid invitation code');
    });
  });

  describe('POST /rsvp/invitation/:invitationCode', () => {
    it('should submit RSVP by invitation code (standalone endpoint)', async () => {
      // Create a guest for standalone RSVP testing
      const standaloneGuest = await db.Guest.create(mockData.createGuest(testEvent.id, {
        invitationCode: `STND${Date.now().toString(36).substr(-4).toUpperCase()}`
      }));
      
      const rsvpData = {
        status: 'attending',
        plusOneCount: 0,
        comments: 'Thanks for the invitation!'
      };
      
      const res = await request(app)
        .post(`/api/v1/rsvp/invitation/${standaloneGuest.invitationCode}`)
        .send(rsvpData);

      expect(res.status).to.equal(201);
      expect(res.body.status).to.equal('success');
      expect(res.body.data).to.have.property('rsvp');
      expect(res.body.data).to.have.property('guest');
      expect(res.body.data.rsvp.status).to.equal(rsvpData.status);
      expect(res.body.data.rsvp.comments).to.equal(rsvpData.comments);
      expect(res.body.data.guest.id).to.equal(standaloneGuest.id);
      expect(res.body.data.guest.invitationCode).to.equal(standaloneGuest.invitationCode);
      
      // Clean up
      await db.RSVP.destroy({ where: { guestId: standaloneGuest.id }, force: true });
      await standaloneGuest.destroy({ force: true });
    });

    it('should reject invalid invitation code', async () => {
      const rsvpData = {
        status: 'attending'
      };
      
      const res = await request(app)
        .post('/api/v1/rsvp/invitation/INVALID-CODE')
        .send(rsvpData);

      expect(res.status).to.equal(404);
    });
  });

  describe('PATCH /organizations/:organizationSlug/events/:eventId/rsvps/:id/schedule-items/:scheduleItemId', () => {
    it('should update schedule item attendance', async () => {
      // Create a guest with an RSVP
      const guestWithRSVP = await db.Guest.create(mockData.createGuest(testEvent.id));
      
      const rsvp = await db.RSVP.create(mockData.createRSVP(guestWithRSVP.id, testEvent.id, {
        status: 'attending',
        scheduleItems: []
      }));
      
      const attendanceData = {
        attending: true
      };

      const res = await request(app)
        .patch(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/rsvps/${rsvp.id}/schedule-items/${testScheduleItem.id}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send(attendanceData);

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal('success');
      
      // Verify the schedule item is in the RSVP
      const scheduleItems = res.body.data.scheduleItems || [];
      const updatedItem = scheduleItems.find(item => item.id === testScheduleItem.id);
      expect(updatedItem).to.exist;
      expect(updatedItem.attending).to.equal(attendanceData.attending);
      
      // Clean up
      await rsvp.destroy({ force: true });
      await guestWithRSVP.destroy({ force: true });
    });

    it('should reject invalid attendance data', async () => {
      const invalidData = {
        // Missing required 'attending' field
      };

      const res = await request(app)
        .patch(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/rsvps/${testRSVP.id}/schedule-items/${testScheduleItem.id}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send(invalidData);

      expect(res.status).to.equal(422);
    });
  });
});