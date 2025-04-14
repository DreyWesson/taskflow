// /**
//  * Integration tests for Event API endpoints
//  */
// const request = require('supertest');
// const sinon = require('sinon');
// const app = require('../../src/app');
// const db = require('../../src/models');
// const { v4: uuidv4 } = require('uuid');
// const requestContext = require('../../src/utils/RequestContext');
// const mockData = require('../utils/mockData');
// const { expect } = require('chai');

// describe('Event API Integration Tests', () => {
//   // Test data
//   let testOrg;
//   let testEvent;
//   // Mock auth token (matches mockAuthMiddleware)
//   const authToken = 'mock-token';
//   let organizationContextStub;
//   let eventContextStub;
  
//   before(() => {
//     // Get the test data from the global setup
//     testOrg = {
//       id: global.testData.organizationId,
//       slug: global.testData.organizationSlug
//     };
    
//     testEvent = {
//       id: global.testData.eventId,
//       slug: global.testData.eventSlug
//     };
    
//     console.log('Using test organization:', testOrg);
//     console.log('Using test event:', testEvent);
//   });

//   beforeEach(() => {
//     // Stub request context methods for tenant awareness
//     organizationContextStub = sinon.stub(requestContext, 'setOrganization');
//     eventContextStub = sinon.stub(requestContext, 'setEvent');
    
//     // Restore getOrganizationId and getEventId if they were stubbed
//     if (requestContext.getOrganizationId.restore) {
//       requestContext.getOrganizationId.restore();
//     }
//     if (requestContext.getEventId.restore) {
//       requestContext.getEventId.restore();
//     }
    
//     // Stub getOrganizationId and getEventId to return test IDs
//     sinon.stub(requestContext, 'getOrganizationId').returns(testOrg.id);
//     sinon.stub(requestContext, 'getEventId').returns(testEvent.id);
//   });

//   describe('GET /organizations/:organizationSlug/events', () => {
//     it('should list events with pagination', async () => {
//       const res = await request(app)
//         .get(`/api/v1/organizations/${testOrg.slug}/events`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .query({ page: 1, limit: 10 });

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data).to.be.an('array');
//       expect(res.body.pagination).to.have.property('page');
//       expect(res.body.pagination).to.have.property('totalItems');
//     });

//     it('should filter events by status', async () => {
//       const res = await request(app)
//         .get(`/api/v1/organizations/${testOrg.slug}/events`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .query({ status: 'published' });

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
      
//       // All results should have the specified status
//       res.body.data.forEach(event => {
//         expect(event.status).to.equal('published');
//       });
//     });

//     it('should require authentication', async () => {
//       const res = await request(app)
//         .get(`/api/v1/organizations/${testOrg.slug}/events`);

//       expect(res.status).to.equal(401);
//     });
//   });

//   describe('GET /organizations/:organizationSlug/events/:eventId', () => {
//     it('should get event by ID', async () => {
//       const res = await request(app)
//         .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}`)
//         .set('Authorization', `Bearer ${authToken}`);

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data.id).to.equal(testEvent.id);
//       expect(res.body.data.slug).to.equal(testEvent.slug);
//     });

//     it('should return 404 for non-existent event', async () => {
//       const nonExistentId = uuidv4();
//       const res = await request(app)
//         .get(`/api/v1/organizations/${testOrg.slug}/events/${nonExistentId}`)
//         .set('Authorization', `Bearer ${authToken}`);

//       expect(res.status).to.equal(404);
//     });
//   });

//   describe('GET /organizations/:organizationSlug/events/slug/:eventSlug', () => {
//     it('should get event by slug', async () => {
//       const res = await request(app)
//         .get(`/api/v1/organizations/${testOrg.slug}/events/slug/${testEvent.slug}`)
//         .set('Authorization', `Bearer ${authToken}`);

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data.id).to.equal(testEvent.id);
//       expect(res.body.data.slug).to.equal(testEvent.slug);
//     });

//     it('should return 404 for non-existent event slug', async () => {
//       const res = await request(app)
//         .get(`/api/v1/organizations/${testOrg.slug}/events/slug/non-existent-slug`)
//         .set('Authorization', `Bearer ${authToken}`);

//       expect(res.status).to.equal(404);
//     });
//   });

//   describe('POST /organizations/:organizationSlug/events', () => {
//     it('should create a new event', async () => {
//       const eventData = mockData.createEvent(testOrg.id);
      
//       const res = await request(app)
//         .post(`/api/v1/organizations/${testOrg.slug}/events`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .send(eventData);

//       expect(res.status).to.equal(201);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data).to.have.property('id');
//       expect(res.body.data.title).to.equal(eventData.title);
//       expect(res.body.data.slug).to.equal(eventData.slug);
//       expect(res.body.data.organizationId).to.equal(testOrg.id);
      
//       // Clean up
//       await db.Event.destroy({ 
//         where: { id: res.body.data.id }, 
//         force: true 
//       });
//     });

//     it('should reject invalid event data', async () => {
//       const invalidData = {
//         // Missing required title and eventType
//         startDate: new Date().toISOString()
//       };

//       const res = await request(app)
//         .post(`/api/v1/organizations/${testOrg.slug}/events`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .send(invalidData);

//       expect(res.status).to.equal(422);
//       expect(res.body.status).to.equal('error');
//       expect(res.body.message).to.include('Validation');
//     });

//     it('should generate a slug from title if not provided', async () => {
//       const eventDataWithoutSlug = {
//         title: `Test Event No Slug ${Date.now()}`,
//         eventType: 'conference',
//         startDate: new Date().toISOString()
//       };

//       const res = await request(app)
//         .post(`/api/v1/organizations/${testOrg.slug}/events`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .send(eventDataWithoutSlug);

//       expect(res.status).to.equal(201);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data).to.have.property('slug');
//       expect(res.body.data.slug).to.be.a('string').and.not.empty;
      
//       // Clean up
//       await db.Event.destroy({ 
//         where: { id: res.body.data.id }, 
//         force: true 
//       });
//     });
//   });

//   describe('PUT /organizations/:organizationSlug/events/:eventId', () => {
//     it('should update an event', async () => {
//       // Create a temporary event to update
//       const tempEvent = await db.Event.create(mockData.createEvent(testOrg.id));
      
//       const updateData = {
//         title: 'Updated Event Title',
//         description: 'Updated event description'
//       };

//       const res = await request(app)
//         .put(`/api/v1/organizations/${testOrg.slug}/events/${tempEvent.id}`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .send(updateData);

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data.title).to.equal(updateData.title);
//       expect(res.body.data.description).to.equal(updateData.description);
      
//       // Clean up
//       await tempEvent.destroy({ force: true });
//     });

//     it('should reject invalid update data', async () => {
//       const invalidData = {
//         startDate: 'not-a-date' // Invalid date format
//       };

//       const res = await request(app)
//         .put(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .send(invalidData);

//       expect(res.status).to.equal(422);
//     });
//   });

//   describe('PATCH /organizations/:organizationSlug/events/:eventId/settings', () => {
//     it('should update event settings', async () => {
//       // Create a temporary event to update settings
//       const tempEvent = await db.Event.create(mockData.createEvent(testOrg.id));
      
//       const settingsData = {
//         allowPlusOnes: true,
//         maxPlusOnesPerGuest: 2,
//         collectMealPreferences: true,
//         passwordProtection: {
//           enabled: false
//         }
//       };

//       const res = await request(app)
//         .patch(`/api/v1/organizations/${testOrg.slug}/events/${tempEvent.id}/settings`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .send(settingsData);

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
      
//       // Verify settings were updated
//       const settings = res.body.data.settings;
//       expect(settings.allowPlusOnes).to.equal(settingsData.allowPlusOnes);
//       expect(settings.maxPlusOnesPerGuest).to.equal(settingsData.maxPlusOnesPerGuest);
//       expect(settings.collectMealPreferences).to.equal(settingsData.collectMealPreferences);
//       expect(settings.passwordProtection.enabled).to.equal(settingsData.passwordProtection.enabled);
      
//       // Clean up
//       await tempEvent.destroy({ force: true });
//     });

//     it('should validate settings data', async () => {
//       const invalidSettings = {
//         maxPlusOnesPerGuest: -1 // Must be non-negative
//       };

//       const res = await request(app)
//         .patch(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/settings`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .send(invalidSettings);

//       expect(res.status).to.equal(422);
//     });
//   });

//   describe('DELETE /organizations/:organizationSlug/events/:eventId', () => {
//     it('should soft delete an event', async () => {
//       // Create a temporary event to delete
//       const tempEvent = await db.Event.create(mockData.createEvent(testOrg.id));
      
//       const res = await request(app)
//         .delete(`/api/v1/organizations/${testOrg.slug}/events/${tempEvent.id}`)
//         .set('Authorization', `Bearer ${authToken}`);

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
      
//       // Verify the event is soft deleted
//       const getRes = await request(app)
//         .get(`/api/v1/organizations/${testOrg.slug}/events/${tempEvent.id}`)
//         .set('Authorization', `Bearer ${authToken}`);
        
//       expect(getRes.status).to.equal(404);
      
//       // Clean up
//       await tempEvent.destroy({ force: true });
//     });
//   });

//   describe('GET /organizations/:organizationSlug/events/:eventId/statistics', () => {
//     it('should get event statistics', async () => {
//       const res = await request(app)
//         .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/statistics`)
//         .set('Authorization', `Bearer ${authToken}`);

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data).to.have.property('event');
//       expect(res.body.data).to.have.property('guests');
//       expect(res.body.data).to.have.property('rsvp');
//       expect(res.body.data).to.have.property('attendees');
//     });
//   });

//   describe('POST /organizations/:organizationSlug/events/:eventId/publish', () => {
//     it('should publish an event', async () => {
//       // Create a draft event
//       const draftEvent = await db.Event.create(mockData.createEvent(testOrg.id, { 
//         status: 'draft' 
//       }));
      
//       const res = await request(app)
//         .post(`/api/v1/organizations/${testOrg.slug}/events/${draftEvent.id}/publish`)
//         .set('Authorization', `Bearer ${authToken}`);

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data.status).to.equal('published');
      
//       // Clean up
//       await draftEvent.destroy({ force: true });
//     });
//   });

//   describe('POST /organizations/:organizationSlug/events/:eventId/unpublish', () => {
//     it('should unpublish an event', async () => {
//       // Create a published event
//       const publishedEvent = await db.Event.create(mockData.createEvent(testOrg.id, { 
//         status: 'published' 
//       }));
      
//       const res = await request(app)
//         .post(`/api/v1/organizations/${testOrg.slug}/events/${publishedEvent.id}/unpublish`)
//         .set('Authorization', `Bearer ${authToken}`);

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data.status).to.equal('draft');
      
//       // Clean up
//       await publishedEvent.destroy({ force: true });
//     });
//   });

//   describe('POST /organizations/:organizationSlug/events/:eventId/archive', () => {
//     it('should archive an event', async () => {
//       // Create a published event
//       const activeEvent = await db.Event.create(mockData.createEvent(testOrg.id, { 
//         status: 'published' 
//       }));
      
//       const res = await request(app)
//         .post(`/api/v1/organizations/${testOrg.slug}/events/${activeEvent.id}/archive`)
//         .set('Authorization', `Bearer ${authToken}`);

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data.status).to.equal('archived');
      
//       // Clean up
//       await activeEvent.destroy({ force: true });
//     });
//   });

//   describe('GET /public/events/:eventSlug', () => {
//     it('should get public event details', async () => {
//       // Make sure the test event is public
//       await db.Event.update(
//         { visibility: 'public' },
//         { where: { id: testEvent.id } }
//       );
      
//       const res = await request(app)
//         .get(`/api/v1/public/events/${testEvent.slug}`);

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data.slug).to.equal(testEvent.slug);
//       expect(res.body.data.title).to.be.a('string');
      
//       // Shouldn't expose sensitive information
//       expect(res.body.data).not.to.have.property('settings');
//     });

//     it('should return 403 for private events', async () => {
//       // Create a private event
//       const privateEvent = await db.Event.create(mockData.createEvent(testOrg.id, { 
//         visibility: 'private' 
//       }));
      
//       const res = await request(app)
//         .get(`/api/v1/public/events/${privateEvent.slug}`);

//       expect(res.status).to.equal(403);
      
//       // Clean up
//       await privateEvent.destroy({ force: true });
//     });
//   });
// });
// tests/integration/event.test.js
const { 
  request, 
  cleanDatabase, 
  authHeader, 
  generateOrganization,
  generateEvent
} = require('./setup');

describe('Event API Integration Tests', () => {
  let organization;
  let createdEvent;

  beforeAll(async () => {
    await cleanDatabase();
    
    // Create test organization
    const orgResponse = await request
      .post('/api/v1/organizations')
      .set(authHeader())
      .send(generateOrganization());
    
    organization = orgResponse.body.data;
  });

  afterAll(async () => {
    await cleanDatabase();
  });

  describe('POST /organizations/:organizationSlug/events', () => {
    it('should create a new event', async () => {
      const eventData = generateEvent(organization.id);
      
      const response = await request
        .post(`/api/v1/organizations/${organization.slug}/events`)
        .set(authHeader())
        .send(eventData);

      expect(response.status).toBe(201);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.title).toBe(eventData.title);
      expect(response.body.data.slug).toBe(eventData.slug);
      expect(response.body.data.eventType).toBe(eventData.eventType);

      createdEvent = response.body.data;
    });

    it('should reject creation with duplicate slug', async () => {
      const eventData = generateEvent(organization.id);
      eventData.slug = createdEvent.slug;
      
      const response = await request
        .post(`/api/v1/organizations/${organization.slug}/events`)
        .set(authHeader())
        .send(eventData);

      expect(response.status).toBe(409);
      expect(response.body.status).toBe('error');
    });

    it('should validate required fields', async () => {
      const response = await request
        .post(`/api/v1/organizations/${organization.slug}/events`)
        .set(authHeader())
        .send({
          title: 'Incomplete Event'
        });

      expect(response.status).toBe(422);
      expect(response.body.status).toBe('error');
    });
  });

  describe('GET /organizations/:organizationSlug/events', () => {
    it('should list events with pagination', async () => {
      const response = await request
        .get(`/api/v1/organizations/${organization.slug}/events`)
        .set(authHeader())
        .query({ page: 1, limit: 10 });

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toBeInstanceOf(Array);
      expect(response.body).toHaveProperty('pagination');
    });

    it('should filter events by status', async () => {
      const response = await request
        .get(`/api/v1/organizations/${organization.slug}/events`)
        .set(authHeader())
        .query({ status: 'draft' });

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toBeInstanceOf(Array);
      expect(response.body.data.length).toBeGreaterThan(0);
      expect(response.body.data[0].status).toBe('draft');
    });
  });

  describe('GET /organizations/:organizationSlug/events/:eventId', () => {
    it('should get event by ID', async () => {
      const response = await request
        .get(`/api/v1/organizations/${organization.slug}/events/${createdEvent.id}`)
        .set(authHeader());

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data.id).toBe(createdEvent.id);
      expect(response.body.data.title).toBe(createdEvent.title);
    });

    it('should return 404 for non-existent event', async () => {
      const response = await request
        .get(`/api/v1/organizations/${organization.slug}/events/00000000-0000-0000-0000-000000000000`)
        .set(authHeader());

      expect(response.status).toBe(404);
      expect(response.body.status).toBe('error');
    });
  });

  describe('GET /organizations/:organizationSlug/events/slug/:eventSlug', () => {
    it('should get event by slug', async () => {
      const response = await request
        .get(`/api/v1/organizations/${organization.slug}/events/slug/${createdEvent.slug}`)
        .set(authHeader());

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data.id).toBe(createdEvent.id);
      expect(response.body.data.slug).toBe(createdEvent.slug);
    });
  });

  describe('PUT /organizations/:organizationSlug/events/:eventId', () => {
    it('should update an event', async () => {
      const updatedTitle = `Updated Event ${Date.now()}`;
      
      const response = await request
        .put(`/api/v1/organizations/${organization.slug}/events/${createdEvent.id}`)
        .set(authHeader())
        .send({
          title: updatedTitle,
          description: 'Updated description'
        });

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data.title).toBe(updatedTitle);
      expect(response.body.data.description).toBe('Updated description');
    });
  });

  describe('PATCH /organizations/:organizationSlug/events/:eventId/settings', () => {
    it('should update event settings', async () => {
      const response = await request
        .patch(`/api/v1/organizations/${organization.slug}/events/${createdEvent.id}/settings`)
        .set(authHeader())
        .send({
          allowPlusOnes: true,
          maxPlusOnesPerGuest: 3
        });

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data.settings.allowPlusOnes).toBe(true);
      expect(response.body.data.settings.maxPlusOnesPerGuest).toBe(3);
    });
  });

  describe('Event status management', () => {
    it('should publish an event', async () => {
      const response = await request
        .post(`/api/v1/organizations/${organization.slug}/events/${createdEvent.id}/publish`)
        .set(authHeader());

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data.status).toBe('published');
    });

    it('should unpublish an event', async () => {
      const response = await request
        .post(`/api/v1/organizations/${organization.slug}/events/${createdEvent.id}/unpublish`)
        .set(authHeader());

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data.status).toBe('draft');
    });

    it('should archive an event', async () => {
      const response = await request
        .post(`/api/v1/organizations/${organization.slug}/events/${createdEvent.id}/archive`)
        .set(authHeader());

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data.status).toBe('archived');
    });
  });

  describe('GET /organizations/:organizationSlug/events/:eventId/statistics', () => {
    it('should get event statistics', async () => {
      const response = await request
        .get(`/api/v1/organizations/${organization.slug}/events/${createdEvent.id}/statistics`)
        .set(authHeader());

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('event');
      expect(response.body.data).toHaveProperty('guests');
      expect(response.body.data).toHaveProperty('rsvp');
      expect(response.body.data).toHaveProperty('attendees');
    });
  });

  describe('DELETE /organizations/:organizationSlug/events/:eventId', () => {
    it('should delete an event', async () => {
      const response = await request
        .delete(`/api/v1/organizations/${organization.slug}/events/${createdEvent.id}`)
        .set(authHeader());

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toBeNull();
    });

    it('should return 404 after event is deleted', async () => {
      const response = await request
        .get(`/api/v1/organizations/${organization.slug}/events/${createdEvent.id}`)
        .set(authHeader());

      expect(response.status).toBe(404);
      expect(response.body.status).toBe('error');
    });
  });
});