// // // const request = require('supertest');
// // // const { expect } = require('chai');
// // // const sinon = require('sinon');
// // // const app = require('../../src/app');
// // // const db = require('../../src/models');
// // // const { v4: uuidv4 } = require('uuid');
// // // const requestContext = require('../../src/utils/RequestContext');
// // // const mockData = require('../utils/mockData');

// // // describe('Guest API Integration Tests', () => {
// // //   let authToken;
// // //   let testOrg;
// // //   let testEvent;
// // //   let testGuest;
// // //   let organizationContextStub;
// // //   let eventContextStub;
  
// // //   // Setup before tests run
// // //   before(async () => {
// // //     // Setup test authentication
// // //     authToken = 'mock-token';
    
// // //     // Create a test organization
// // //     testOrg = await db.Organization.create(mockData.createOrganization());
    
// // //     // Create a test event
// // //     testEvent = await db.Event.create(mockData.createEvent(testOrg.id));
    
// // //     // Create a test guest
// // //     testGuest = await db.Guest.create(mockData.createGuest(testEvent.id, testOrg.id));
// // //   });

// // //   // Setup before each test
// // //   beforeEach(() => {
// // //     // Stub request context methods for tenant awareness
// // //     organizationContextStub = sinon.stub(requestContext, 'setOrganization');
// // //     eventContextStub = sinon.stub(requestContext, 'setEvent');
    
// // //     // Restore the getOrganizationId and getEventId methods if they were stubbed
// // //     if (requestContext.getOrganizationId.restore) {
// // //       requestContext.getOrganizationId.restore();
// // //     }
// // //     if (requestContext.getEventId.restore) {
// // //       requestContext.getEventId.restore();
// // //     }
    
// // //     // Stub the getOrganizationId and getEventId methods to return the test IDs
// // //     sinon.stub(requestContext, 'getOrganizationId').returns(testOrg.id);
// // //     sinon.stub(requestContext, 'getEventId').returns(testEvent.id);
// // //   });
  
// // //   // Cleanup after each test
// // //   afterEach(() => {
// // //     sinon.restore();
// // //   });

// // //   // Clean up after all tests
// // //   after(async () => {
// // //     // Clean up test data
// // //     await testGuest.destroy({ force: true });
// // //     await testEvent.destroy({ force: true });
// // //     await testOrg.destroy({ force: true });
// // //   });

// // //   describe('GET /organizations/:organizationSlug/events/:eventId/guests', () => {
// // //     it('should list guests with pagination', async () => {
// // //       const res = await request(app)
// // //         .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests`)
// // //         .set('Authorization', `Bearer ${authToken}`)
// // //         .query({ page: 1, limit: 10 });

// // //       expect(res.status).to.equal(200);
// // //       expect(res.body.status).to.equal('success');
// // //       expect(res.body.data).to.be.an('array');
// // //       expect(res.body.pagination).to.have.property('page');
// // //       expect(res.body.pagination).to.have.property('limit');
// // //       expect(res.body.pagination).to.have.property('totalItems');
// // //     });

// // //     it('should filter guests by name', async () => {
// // //       const res = await request(app)
// // //         .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests`)
// // //         .set('Authorization', `Bearer ${authToken}`)
// // //         .query({ name: testGuest.firstName });

// // //       expect(res.status).to.equal(200);
// // //       expect(res.body.status).to.equal('success');
// // //       expect(res.body.data.length).to.be.greaterThan(0);
      
// // //       // Check if the name filter worked
// // //       const nameMatchesFilter = res.body.data.some(guest => 
// // //         guest.firstName?.includes(testGuest.firstName) || 
// // //         guest.lastName?.includes(testGuest.firstName) || 
// // //         guest.fullName?.includes(testGuest.firstName)
// // //       );
// // //       expect(nameMatchesFilter).to.be.true;
// // //     });

// // //     it('should filter guests by invitation status', async () => {
// // //       const res = await request(app)
// // //         .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests`)
// // //         .set('Authorization', `Bearer ${authToken}`)
// // //         .query({ invitationStatus: 'sent' });

// // //       expect(res.status).to.equal(200);
// // //       expect(res.body.status).to.equal('success');
      
// // //       // All returned guests should have the specified invitation status
// // //       expect(res.body.data.every(guest => guest.invitationStatus === 'sent')).to.be.true;
// // //     });

// // //     it('should require authentication', async () => {
// // //       const res = await request(app)
// // //         .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests`);

// // //       expect(res.status).to.equal(401);
// // //     });
// // //   });

// // //   describe('GET /organizations/:organizationSlug/events/:eventId/guests/:guestId', () => {
// // //     it('should get guest by ID', async () => {
// // //       const res = await request(app)
// // //         .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/${testGuest.id}`)
// // //         .set('Authorization', `Bearer ${authToken}`);

// // //       expect(res.status).to.equal(200);
// // //       expect(res.body.status).to.equal('success');
// // //       expect(res.body.data.id).to.equal(testGuest.id);
// // //       expect(res.body.data.fullName).to.equal(testGuest.fullName);
// // //     });

// // //     it('should return 404 for non-existent guest', async () => {
// // //       const fakeId = uuidv4();
// // //       const res = await request(app)
// // //         .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/${fakeId}`)
// // //         .set('Authorization', `Bearer ${authToken}`);

// // //       expect(res.status).to.equal(404);
// // //     });
// // //   });

// // //   describe('POST /organizations/:organizationSlug/events/:eventId/guests', () => {
// // //     it('should create a new guest', async () => {
// // //       const guestData = mockData.createGuest(testEvent.id, testOrg.id, {
// // //         email: `guest-${Date.now()}@example.com`
// // //       });
      
// // //       // Remove properties that should be generated by the server
// // //       delete guestData.id;
// // //       delete guestData.invitationCode;
      
// // //       const res = await request(app)
// // //         .post(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests`)
// // //         .set('Authorization', `Bearer ${authToken}`)
// // //         .send(guestData);

// // //       expect(res.status).to.equal(201);
// // //       expect(res.body.status).to.equal('success');
// // //       expect(res.body.data).to.have.property('id');
// // //       expect(res.body.data.fullName).to.equal(guestData.fullName);
// // //       expect(res.body.data.email).to.equal(guestData.email);
// // //       expect(res.body.data).to.have.property('invitationCode');
      
// // //       // Clean up the created guest
// // //       await db.Guest.destroy({ where: { id: res.body.data.id }, force: true });
// // //     });

// // //     it('should reject invalid guest data', async () => {
// // //       const invalidData = {
// // //         // Missing either fullName or firstName+lastName
// // //         email: 'invalid-guest@example.com'
// // //       };

// // //       const res = await request(app)
// // //         .post(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests`)
// // //         .set('Authorization', `Bearer ${authToken}`)
// // //         .send(invalidData);

// // //       expect(res.status).to.equal(422);
// // //       expect(res.body.status).to.equal('error');
// // //       expect(res.body.message).to.include('Validation');
// // //     });

// // //     it('should reject duplicate email addresses', async () => {
// // //       const duplicateEmailGuest = mockData.createGuest(testEvent.id, testOrg.id, {
// // //         email: testGuest.email
// // //       });
      
// // //       const res = await request(app)
// // //         .post(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests`)
// // //         .set('Authorization', `Bearer ${authToken}`)
// // //         .send(duplicateEmailGuest);

// // //       expect(res.status).to.equal(409);
// // //     });

// // //     it('should generate an invitation code automatically', async () => {
// // //       const guestData = mockData.createGuest(testEvent.id, testOrg.id, {
// // //         email: `guest-auto-code-${Date.now()}@example.com`
// // //       });
      
// // //       // Remove properties that should be generated by the server
// // //       delete guestData.id;
// // //       delete guestData.invitationCode;
      
// // //       const res = await request(app)
// // //         .post(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests`)
// // //         .set('Authorization', `Bearer ${authToken}`)
// // //         .send(guestData);

// // //       expect(res.status).to.equal(201);
// // //       expect(res.body.status).to.equal('success');
// // //       expect(res.body.data).to.have.property('invitationCode');
// // //       expect(res.body.data.invitationCode).to.be.a('string').and.not.empty;
      
// // //       // Clean up the created guest
// // //       await db.Guest.destroy({ where: { id: res.body.data.id }, force: true });
// // //     });
// // //   });

// // //   describe('PUT /organizations/:organizationSlug/events/:eventId/guests/:guestId', () => {
// // //     it('should update a guest', async () => {
// // //       const updateData = {
// // //         firstName: `Updated${Date.now()}`,
// // //         notes: 'Updated guest notes'
// // //       };

// // //       const res = await request(app)
// // //         .put(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/${testGuest.id}`)
// // //         .set('Authorization', `Bearer ${authToken}`)
// // //         .send(updateData);

// // //       expect(res.status).to.equal(200);
// // //       expect(res.body.status).to.equal('success');
// // //       expect(res.body.data.firstName).to.equal(updateData.firstName);
// // //       expect(res.body.data.notes).to.equal(updateData.notes);
      
// // //       // Update testGuest reference
// // //       testGuest.firstName = updateData.firstName;
// // //       testGuest.notes = updateData.notes;
// // //     });

// // //     it('should reject invalid update data', async () => {
// // //       const invalidData = {
// // //         email: 'not-an-email' // Invalid email format
// // //       };

// // //       const res = await request(app)
// // //         .put(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/${testGuest.id}`)
// // //         .set('Authorization', `Bearer ${authToken}`)
// // //         .send(invalidData);

// // //       expect(res.status).to.equal(422);
// // //     });
// // //   });

// // //   describe('DELETE /organizations/:organizationSlug/events/:eventId/guests/:guestId', () => {
// // //     it('should soft delete a guest', async () => {
// // //       // Create a temporary guest for deletion testing
// // //       const tempGuest = await db.Guest.create(mockData.createGuest(testEvent.id, testOrg.id, { 
// // //         email: `temp-guest-${Date.now()}@example.com` 
// // //       }));
      
// // //       const res = await request(app)
// // //         .delete(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/${tempGuest.id}`)
// // //         .set('Authorization', `Bearer ${authToken}`);

// // //       expect(res.status).to.equal(200);
// // //       expect(res.body.status).to.equal('success');
      
// // //       // Verify the guest can't be retrieved after deletion
// // //       const getRes = await request(app)
// // //         .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/${tempGuest.id}`)
// // //         .set('Authorization', `Bearer ${authToken}`);
        
// // //       expect(getRes.status).to.equal(404);
      
// // //       // Clean up properly
// // //       await tempGuest.destroy({ force: true });
// // //     });

// // //     it('should return 404 for already deleted guest', async () => {
// // //       // Create and immediately delete a guest
// // //       const tempGuest = await db.Guest.create(mockData.createGuest(testEvent.id, testOrg.id, { 
// // //         email: `temp-guest-deleted-${Date.now()}@example.com` 
// // //       }));
// // //       await tempGuest.destroy();
      
// // //       const res = await request(app)
// // //         .delete(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/${tempGuest.id}`)
// // //         .set('Authorization', `Bearer ${authToken}`);

// // //       expect(res.status).to.equal(404);
      
// // //       // Clean up
// // //       await tempGuest.destroy({ force: true });
// // //     });
// // //   });

// // //   describe('GET /organizations/:organizationSlug/events/:eventId/guests/:guestId/plus-ones', () => {
// // //     let primaryGuest;
// // //     let plusOneGuest;
    
// // //     before(async () => {
// // //       // Create a primary guest with allowed plus ones
// // //       primaryGuest = await db.Guest.create(mockData.createGuest(testEvent.id, testOrg.id, {
// // //         email: `primary-guest-${Date.now()}@example.com`,
// // //         allowedPlusOnes: 2
// // //       }));
      
// // //       // Create a plus one for this guest
// // //       plusOneGuest = await db.Guest.create(mockData.createGuest(testEvent.id, testOrg.id, {
// // //         email: `plus-one-${Date.now()}@example.com`,
// // //         type: 'plus_one',
// // //         primaryGuestId: primaryGuest.id
// // //       }));
// // //     });
    
// // //     after(async () => {
// // //       // Clean up
// // //       await plusOneGuest.destroy({ force: true });
// // //       await primaryGuest.destroy({ force: true });
// // //     });
    
// // //     it('should get plus-ones for a primary guest', async () => {
// // //       const res = await request(app)
// // //         .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/${primaryGuest.id}/plus-ones`)
// // //         .set('Authorization', `Bearer ${authToken}`);

// // //       expect(res.status).to.equal(200);
// // //       expect(res.body.status).to.equal('success');
// // //       expect(res.body.data).to.be.an('array');
// // //       expect(res.body.data.length).to.be.greaterThan(0);
      
// // //       // Verify the plus-one is in the response
// // //       const includedPlusOne = res.body.data.some(guest => guest.id === plusOneGuest.id);
// // //       expect(includedPlusOne).to.be.true;
// // //     });
    
// // //     it('should return an empty array if guest has no plus-ones', async () => {
// // //       // Use testGuest which has no plus-ones
// // //       const res = await request(app)
// // //         .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/${testGuest.id}/plus-ones`)
// // //         .set('Authorization', `Bearer ${authToken}`);

// // //       expect(res.status).to.equal(200);
// // //       expect(res.body.status).to.equal('success');
// // //       expect(res.body.data).to.be.an('array');
// // //       expect(res.body.data.length).to.equal(0);
// // //     });
// // //   });

// // //   describe('POST /organizations/:organizationSlug/events/:eventId/guests/:guestId/plus-ones', () => {
// // //     let primaryGuest;
    
// // //     before(async () => {
// // //       // Create a primary guest with allowed plus ones
// // //       primaryGuest = await db.Guest.create(mockData.createGuest(testEvent.id, testOrg.id, {
// // //         email: `primary-guest-create-${Date.now()}@example.com`,
// // //         allowedPlusOnes: 2
// // //       }));
// // //     });
    
// // //     after(async () => {
// // //       // Clean up
// // //       await primaryGuest.destroy({ force: true });
// // //     });
    
// // //     it('should create a plus-one guest', async () => {
// // //       const plusOneData = {
// // //         firstName: 'Plus',
// // //         lastName: 'One',
// // //         email: `plus-one-${Date.now()}@example.com`
// // //       };
      
// // //       const res = await request(app)
// // //         .post(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/${primaryGuest.id}/plus-ones`)
// // //         .set('Authorization', `Bearer ${authToken}`)
// // //         .send(plusOneData);

// // //       expect(res.status).to.equal(201);
// // //       expect(res.body.status).to.equal('success');
// // //       expect(res.body.data).to.have.property('id');
// // //       expect(res.body.data.firstName).to.equal(plusOneData.firstName);
// // //       expect(res.body.data.lastName).to.equal(plusOneData.lastName);
// // //       expect(res.body.data.email).to.equal(plusOneData.email);
// // //       expect(res.body.data.type).to.equal('plus_one');
// // //       expect(res.body.data.primaryGuestId).to.equal(primaryGuest.id);
      
// // //       // Clean up the created plus-one
// // //       await db.Guest.destroy({ where: { id: res.body.data.id }, force: true });
// // //     });
    
// // //     it('should enforce the allowed plus-one limit', async () => {
// // //       // Create two plus-ones (reaching the limit of 2)
// // //       const plusOne1 = await db.Guest.create(mockData.createGuest(testEvent.id, testOrg.id, {
// // //         email: `plus-one-1-${Date.now()}@example.com`,
// // //         type: 'plus_one',
// // //         primaryGuestId: primaryGuest.id
// // //       }));
      
// // //       const plusOne2 = await db.Guest.create(mockData.createGuest(testEvent.id, testOrg.id, {
// // //         email: `plus-one-2-${Date.now()}@example.com`,
// // //         type: 'plus_one',
// // //         primaryGuestId: primaryGuest.id
// // //       }));
      
// // //       // Try to create a third plus-one (exceeding the limit)
// // //       const plusOneData = {
// // //         firstName: 'Plus',
// // //         lastName: 'Three',
// // //         email: `plus-one-3-${Date.now()}@example.com`
// // //       };
      
// // //       const res = await request(app)
// // //         .post(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/${primaryGuest.id}/plus-ones`)
// // //         .set('Authorization', `Bearer ${authToken}`)
// // //         .send(plusOneData);

// // //       expect(res.status).to.equal(400);
      
// // //       // Clean up
// // //       await plusOne1.destroy({ force: true });
// // //       await plusOne2.destroy({ force: true });
// // //     });
// // //   });

// // //   describe('POST /organizations/:organizationSlug/events/:eventId/guests/:guestId/mark-invitation-sent', () => {
// // //     it('should mark a guest invitation as sent', async () => {
// // //       const invitationData = {
// // //         method: 'email'
// // //       };
      
// // //       const res = await request(app)
// // //         .post(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/${testGuest.id}/mark-invitation-sent`)
// // //         .set('Authorization', `Bearer ${authToken}`)
// // //         .send(invitationData);

// // //       expect(res.status).to.equal(200);
// // //       expect(res.body.status).to.equal('success');
// // //       expect(res.body.data.invitationStatus).to.equal('sent');
// // //       expect(res.body.data.invitationMethod).to.equal('email');
// // //       expect(res.body.data).to.have.property('invitationSentAt');
// // //     });
    
// // //     it('should validate invitation method', async () => {
// // //       const invalidData = {
// // //         method: 'invalid-method' // Not one of the allowed methods
// // //       };
      
// // //       const res = await request(app)
// // //         .post(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/${testGuest.id}/mark-invitation-sent`)
// // //         .set('Authorization', `Bearer ${authToken}`)
// // //         .send(invalidData);

// // //       expect(res.status).to.equal(422);
// // //     });
// // //   });

// // //   describe('GET /organizations/:organizationSlug/events/:eventId/guests/statistics', () => {
// // //     it('should get guest statistics', async () => {
// // //       const res = await request(app)
// // //         .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/statistics`)
// // //         .set('Authorization', `Bearer ${authToken}`);

// // //       expect(res.status).to.equal(200);
// // //       expect(res.body.status).to.equal('success');
// // //       expect(res.body.data).to.have.property('total');
// // //       expect(res.body.data).to.have.property('byRelationship');
// // //       expect(res.body.data).to.have.property('byInvitationStatus');
// // //     });
// // //   });

// // //   describe('POST /organizations/:organizationSlug/events/:eventId/guests/bulk-import', () => {
// // //     it('should bulk import guests', async () => {
// // //       const guestsData = {
// // //         guests: [
// // //           mockData.createGuest(testEvent.id, testOrg.id, { 
// // //             email: `bulk-guest-1-${Date.now()}@example.com` 
// // //           }),
// // //           mockData.createGuest(testEvent.id, testOrg.id, { 
// // //             email: `bulk-guest-2-${Date.now()}@example.com` 
// // //           })
// // //         ]
// // //       };
      
// // //       // Remove properties that should be generated by the server
// // //       guestsData.guests.forEach(guest => {
// // //         delete guest.id;
// // //         delete guest.invitationCode;
// // //       });
      
// // //       const res = await request(app)
// // //         .post(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/bulk-import`)
// // //         .set('Authorization', `Bearer ${authToken}`)
// // //         .send(guestsData);

// // //       expect(res.status).to.equal(200);
// // //       expect(res.body.status).to.equal('success');
// // //       expect(res.body.data).to.have.property('successful');
// // //       expect(res.body.data.successful).to.be.an('array');
// // //       expect(res.body.data.successful.length).to.equal(2);
      
// // //       // Clean up the created guests
// // //       for (const guest of res.body.data.successful) {
// // //         await db.Guest.destroy({ where: { id: guest.id }, force: true });
// // //       }
// // //     });
    
// // //     it('should handle validation errors during bulk import', async () => {
// // //       const guestsData = {
// // //         guests: [
// // //           mockData.createGuest(testEvent.id, testOrg.id, { 
// // //             email: `bulk-guest-valid-${Date.now()}@example.com` 
// // //           }),
// // //           { 
// // //             // Invalid guest (missing name)
// // //             email: `bulk-guest-invalid-${Date.now()}@example.com`,
// // //             eventId: testEvent.id
// // //           }
// // //         ]
// // //       };
      
// // //       // Remove properties that should be generated by the server
// // //       guestsData.guests.forEach(guest => {
// // //         delete guest.id;
// // //         delete guest.invitationCode;
// // //       });
      
// // //       const res = await request(app)
// // //         .post(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/bulk-import`)
// // //         .set('Authorization', `Bearer ${authToken}`)
// // //         .send(guestsData);

// // //       expect(res.status).to.equal(200);
// // //       expect(res.body.status).to.equal('success');
// // //       expect(res.body.data).to.have.property('successful');
// // //       expect(res.body.data).to.have.property('failed');
// // //       expect(res.body.data.successful.length).to.equal(1);
// // //       expect(res.body.data.failed.length).to.equal(1);
      
// // //       // Clean up the created guest
// // //       for (const guest of res.body.data.successful) {
// // //         await db.Guest.destroy({ where: { id: guest.id }, force: true });
// // //       }
// // //     });
// // //   });

// // //   describe('GET /public/events/:eventSlug/guests/:invitationCode', () => {
// // //     beforeEach(async () => {
// // //       // Make sure the event is public
// // //       testEvent.visibility = 'public';
// // //       await testEvent.save();
// // //     });
    
// // //     it('should verify invitation code and return guest info', async () => {
// // //       const res = await request(app)
// // //         .get(`/api/v1/public/events/${testEvent.slug}/guests/${testGuest.invitationCode}`);

// // //       expect(res.status).to.equal(200);
// // //       expect(res.body.status).to.equal('success');
// // //       expect(res.body.data).to.have.property('guest');
// // //       expect(res.body.data.guest.id).to.equal(testGuest.id);
// // //       expect(res.body.data.guest.invitationCode).to.equal(testGuest.invitationCode);
// // //       expect(res.body.data).to.have.property('rsvp');
      
// // //       // Should not expose sensitive guest information
// // //       expect(res.body.data.guest).not.to.have.property('email');
// // //       expect(res.body.data.guest).not.to.have.property('phone');
// // //     });
    
// // //     it('should return 404 for invalid invitation code', async () => {
// // //       const res = await request(app)
// // //         .get(`/api/v1/public/events/${testEvent.slug}/guests/INVALID`);

// // //       expect(res.status).to.equal(404);
// // //       expect(res.body.message).to.equal('Invalid invitation code');
// // //     });
// // //   });
// // // });

// // /**
// //  * Integration tests for Guest API endpoints
// //  */
// // const request = require('supertest');
// // const sinon = require('sinon');
// // const app = require('../../src/app');
// // const db = require('../../src/models');
// // const { v4: uuidv4 } = require('uuid');
// // const requestContext = require('../../src/utils/RequestContext');
// // const mockData = require('../utils/mockData');
// // const { expect } = require('chai');

// // describe('Guest API Integration Tests', () => {
// //   // Test data
// //   let testOrg;
// //   let testEvent;
// //   // Mock auth token (matches mockAuthMiddleware)
// //   const authToken = 'mock-token';
// //   let organizationContextStub;
  
// //   before(() => {
// //     // Get the test organization from the global setup
// //     testOrg = {
// //       id: global.testData.organizationId,
// //       slug: global.testData.organizationSlug
// //     };
    
// //     // Get the test event from the global setup
// //     testEvent = {
// //       id: global.testData.eventId
// //     };
    
// //     console.log('Using test organization:', testOrg);
// //     console.log('Using test event:', testEvent);
// //   });

// //   beforeEach(() => {
// //     // Stub request context methods for tenant awareness
// //     organizationContextStub = sinon.stub(requestContext, 'setOrganization');
    
// //     // Restore the getOrganizationId method if it was stubbed
// //     if (requestContext.getOrganizationId.restore) {
// //       requestContext.getOrganizationId.restore();
// //     }
    
// //     // Stub the getOrganizationId method to return the test ID
// //     sinon.stub(requestContext, 'getOrganizationId').returns(testOrg.id);
// //   });

// //   afterEach(() => {
// //     // Restore all stubs
// //     sinon.restore();
// //   });

// //   describe('GET /events/:eventId/guests', () => {
// //     it('should list guests with pagination', async () => {
// //       const res = await request(app)
// //         .get(`/api/v1/events/${testEvent.id}/guests`)
// //         .set('Authorization', `Bearer ${authToken}`)
// //         .query({ page: 1, limit: 10 });

// //       expect(res.status).to.equal(200);
// //       expect(res.body.status).to.equal('success');
// //       expect(res.body.data).to.be.an('array');
// //       expect(res.body.pagination).to.have.property('page');
// //       expect(res.body.pagination).to.have.property('totalItems');
// //     });

// //     it('should filter guests by name', async () => {
// //       const res = await request(app)
// //         .get(`/api/v1/events/${testEvent.id}/guests`)
// //         .set('Authorization', `Bearer ${authToken}`)
// //         .query({ name: 'Test' });

// //       expect(res.status).to.equal(200);
// //       expect(res.body.status).to.equal('success');
      
// //       // All results should have "Test" in their name
// //       res.body.data.forEach(guest => {
// //         const fullName = `${guest.firstName} ${guest.lastName}`;
// //         expect(fullName.toLowerCase()).to.include('test');
// //       });
// //     });

// //     it('should filter guests by status', async () => {
// //       const res = await request(app)
// //         .get(`/api/v1/events/${testEvent.id}/guests`)
// //         .set('Authorization', `Bearer ${authToken}`)
// //         .query({ status: 'confirmed' });

// //       expect(res.status).to.equal(200);
// //       expect(res.body.status).to.equal('success');
      
// //       // All results should have the specified status
// //       res.body.data.forEach(guest => {
// //         expect(guest.status).to.equal('confirmed');
// //       });
// //     });

// //     it('should require authentication', async () => {
// //       const res = await request(app)
// //         .get(`/api/v1/events/${testEvent.id}/guests`);

// //       expect(res.status).to.equal(401);
// //     });
// //   });

// //   describe('GET /events/:eventId/guests/:guestId', () => {
// //     it('should get guest by ID', async () => {
// //       // Create a test guest to retrieve
// //       const testGuest = await db.Guest.create(
// //         mockData.createGuest({ 
// //           eventId: testEvent.id, 
// //           organizationId: testOrg.id 
// //         })
// //       );

// //       const res = await request(app)
// //         .get(`/api/v1/events/${testEvent.id}/guests/${testGuest.id}`)
// //         .set('Authorization', `Bearer ${authToken}`);

// //       expect(res.status).to.equal(200);
// //       expect(res.body.status).to.equal('success');
// //       expect(res.body.data.id).to.equal(testGuest.id);
// //       expect(res.body.data.email).to.equal(testGuest.email);
      
// //       // Clean up
// //       await testGuest.destroy({ force: true });
// //     });

// //     it('should return 404 for non-existent guest', async () => {
// //       const nonExistentId = uuidv4();
// //       const res = await request(app)
// //         .get(`/api/v1/events/${testEvent.id}/guests/${nonExistentId}`)
// //         .set('Authorization', `Bearer ${authToken}`);

// //       expect(res.status).to.equal(404);
// //     });
// //   });

// //   describe('POST /events/:eventId/guests', () => {
// //     it('should create a new guest', async () => {
// //       const guestData = mockData.createGuest({
// //         eventId: testEvent.id,
// //         organizationId: testOrg.id
// //       });
      
// //       const res = await request(app)
// //         .post(`/api/v1/events/${testEvent.id}/guests`)
// //         .set('Authorization', `Bearer ${authToken}`)
// //         .send(guestData);

// //       expect(res.status).to.equal(201);
// //       expect(res.body.status).to.equal('success');
// //       expect(res.body.data).to.have.property('id');
// //       expect(res.body.data.firstName).to.equal(guestData.firstName);
// //       expect(res.body.data.lastName).to.equal(guestData.lastName);
// //       expect(res.body.data.email).to.equal(guestData.email);
// //       expect(res.body.data.status).to.equal(guestData.status);
      
// //       // Clean up
// //       await db.Guest.destroy({ 
// //         where: { id: res.body.data.id }, 
// //         force: true 
// //       });
// //     });

// //     it('should reject invalid guest data', async () => {
// //       const invalidData = {
// //         firstName: 'Test',
// //         // Missing required lastName field
// //         email: 'invalid-email' // Invalid email format
// //       };

// //       const res = await request(app)
// //         .post(`/api/v1/events/${testEvent.id}/guests`)
// //         .set('Authorization', `Bearer ${authToken}`)
// //         .send(invalidData);

// //       expect(res.status).to.equal(422);
// //       expect(res.body.status).to.equal('error');
// //       expect(res.body.message).to.include('Validation');
// //     });

// //     it('should reject duplicate emails for the same event', async () => {
// //       // Create a guest
// //       const guestData = mockData.createGuest({
// //         eventId: testEvent.id,
// //         organizationId: testOrg.id
// //       });
      
// //       const guest = await db.Guest.create(guestData);
      
// //       // Try to create another guest with same email
// //       const duplicateGuest = mockData.createGuest({
// //         eventId: testEvent.id,
// //         organizationId: testOrg.id,
// //         email: guestData.email
// //       });

// //       const res = await request(app)
// //         .post(`/api/v1/events/${testEvent.id}/guests`)
// //         .set('Authorization', `Bearer ${authToken}`)
// //         .send(duplicateGuest);

// //       expect(res.status).to.equal(409); // Conflict
      
// //       // Clean up
// //       await guest.destroy({ force: true });
// //     });
// //   });

// //   describe('PUT /events/:eventId/guests/:guestId', () => {
// //     it('should update a guest', async () => {
// //       // Create a temporary guest to update
// //       const tempGuest = await db.Guest.create(
// //         mockData.createGuest({
// //           eventId: testEvent.id,
// //           organizationId: testOrg.id
// //         })
// //       );
      
// //       const updateData = {
// //         firstName: 'Updated',
// //         lastName: 'GuestName',
// //         phone: '+9876543210',
// //         status: 'confirmed'
// //       };

// //       const res = await request(app)
// //         .put(`/api/v1/events/${testEvent.id}/guests/${tempGuest.id}`)
// //         .set('Authorization', `Bearer ${authToken}`)
// //         .send(updateData);

// //       expect(res.status).to.equal(200);
// //       expect(res.body.status).to.equal('success');
// //       expect(res.body.data.firstName).to.equal(updateData.firstName);
// //       expect(res.body.data.lastName).to.equal(updateData.lastName);
// //       expect(res.body.data.phone).to.equal(updateData.phone);
// //       expect(res.body.data.status).to.equal(updateData.status);
      
// //       // Clean up
// //       await tempGuest.destroy({ force: true });
// //     });

// //     it('should reject invalid update data', async () => {
// //       // Create a temporary guest
// //       const tempGuest = await db.Guest.create(
// //         mockData.createGuest({
// //           eventId: testEvent.id,
// //           organizationId: testOrg.id
// //         })
// //       );
      
// //       const invalidData = {
// //         email: 'invalid-email' // Invalid email format
// //       };

// //       const res = await request(app)
// //         .put(`/api/v1/events/${testEvent.id}/guests/${tempGuest.id}`)
// //         .set('Authorization', `Bearer ${authToken}`)
// //         .send(invalidData);

// //       expect(res.status).to.equal(422);
      
// //       // Clean up
// //       await tempGuest.destroy({ force: true });
// //     });
// //   });

// //   describe('PATCH /events/:eventId/guests/:guestId/status', () => {
// //     it('should update guest status', async () => {
// //       // Create a temporary guest to update status
// //       const tempGuest = await db.Guest.create(
// //         mockData.createGuest({
// //           eventId: testEvent.id,
// //           organizationId: testOrg.id,
// //           status: 'pending'
// //         })
// //       );
      
// //       const statusData = {
// //         status: 'confirmed'
// //       };

// //       const res = await request(app)
// //         .patch(`/api/v1/events/${testEvent.id}/guests/${tempGuest.id}/status`)
// //         .set('Authorization', `Bearer ${authToken}`)
// //         .send(statusData);

// //       expect(res.status).to.equal(200);
// //       expect(res.body.status).to.equal('success');
// //       expect(res.body.data.status).to.equal(statusData.status);
      
// //       // Clean up
// //       await tempGuest.destroy({ force: true });
// //     });

// //     it('should validate status value', async () => {
// //       // Create a temporary guest
// //       const tempGuest = await db.Guest.create(
// //         mockData.createGuest({
// //           eventId: testEvent.id,
// //           organizationId: testOrg.id
// //         })
// //       );
      
// //       const invalidStatus = {
// //         status: 'invalid-status' // Only specific statuses allowed
// //       };

// //       const res = await request(app)
// //         .patch(`/api/v1/events/${testEvent.id}/guests/${tempGuest.id}/status`)
// //         .set('Authorization', `Bearer ${authToken}`)
// //         .send(invalidStatus);

// //       expect(res.status).to.equal(422);
      
// //       // Clean up
// //       await tempGuest.destroy({ force: true });
// //     });
// //   });

// //   describe('PATCH /events/:eventId/guests/:guestId/preferences', () => {
// //     it('should update guest preferences', async () => {
// //       // Create a temporary guest to update preferences
// //       const tempGuest = await db.Guest.create(
// //         mockData.createGuest({
// //           eventId: testEvent.id,
// //           organizationId: testOrg.id
// //         })
// //       );
      
// //       const preferencesData = {
// //         dietaryRestrictions: ['vegetarian', 'gluten-free'],
// //         specialRequests: 'Need accessible seating',
// //         attendingReception: true
// //       };

// //       const res = await request(app)
// //         .patch(`/api/v1/events/${testEvent.id}/guests/${tempGuest.id}/preferences`)
// //         .set('Authorization', `Bearer ${authToken}`)
// //         .send(preferencesData);

// //       expect(res.status).to.equal(200);
// //       expect(res.body.status).to.equal('success');
      
// //       // Verify preferences were updated
// //       const preferences = res.body.data.preferences;
// //       expect(preferences.dietaryRestrictions).to.deep.equal(preferencesData.dietaryRestrictions);
// //       expect(preferences.specialRequests).to.equal(preferencesData.specialRequests);
// //       expect(preferences.attendingReception).to.equal(preferencesData.attendingReception);
      
// //       // Clean up
// //       await tempGuest.destroy({ force: true });
// //     });
// //   });

// //   describe('DELETE /events/:eventId/guests/:guestId', () => {
// //     it('should soft delete a guest', async () => {
// //       // Create a temporary guest to delete
// //       const tempGuest = await db.Guest.create(
// //         mockData.createGuest({
// //           eventId: testEvent.id,
// //           organizationId: testOrg.id
// //         })
// //       );
      
// //       const res = await request(app)
// //         .delete(`/api/v1/events/${testEvent.id}/guests/${tempGuest.id}`)
// //         .set('Authorization', `Bearer ${authToken}`);

// //       expect(res.status).to.equal(200);
// //       expect(res.body.status).to.equal('success');
      
// //       // Verify the guest is soft deleted
// //       const getRes = await request(app)
// //         .get(`/api/v1/events/${testEvent.id}/guests/${tempGuest.id}`)
// //         .set('Authorization', `Bearer ${authToken}`);
        
// //       expect(getRes.status).to.equal(404);
      
// //       // Clean up
// //       await tempGuest.destroy({ force: true });
// //     });

// //     it('should return 404 for already deleted guest', async () => {
// //       // Create and immediately delete a guest
// //       const tempGuest = await db.Guest.create(
// //         mockData.createGuest({
// //           eventId: testEvent.id,
// //           organizationId: testOrg.id
// //         })
// //       );
// //       await tempGuest.destroy();
      
// //       const res = await request(app)
// //         .delete(`/api/v1/events/${testEvent.id}/guests/${tempGuest.id}`)
// //         .set('Authorization', `Bearer ${authToken}`);

// //       expect(res.status).to.equal(404);
      
// //       // Clean up
// //       await tempGuest.destroy({ force: true });
// //     });
// //   });

// //   describe('POST /events/:eventId/guests/bulk', () => {
// //     it('should create multiple guests in bulk', async () => {
// //       const guestsData = [
// //         mockData.createGuest({ eventId: testEvent.id, organizationId: testOrg.id }),
// //         mockData.createGuest({ eventId: testEvent.id, organizationId: testOrg.id }),
// //         mockData.createGuest({ eventId: testEvent.id, organizationId: testOrg.id })
// //       ];
      
// //       const res = await request(app)
// //         .post(`/api/v1/events/${testEvent.id}/guests/bulk`)
// //         .set('Authorization', `Bearer ${authToken}`)
// //         .send({ guests: guestsData });

// //       expect(res.status).to.equal(201);
// //       expect(res.body.status).to.equal('success');
// //       expect(res.body.data).to.be.an('array');
// //       expect(res.body.data.length).to.equal(guestsData.length);
      
// //       // Clean up
// //       const guestIds = res.body.data.map(guest => guest.id);
// //       await db.Guest.destroy({
// //         where: { id: guestIds },
// //         force: true
// //       });
// //     });

// //     it('should handle partial failures in bulk creation', async () => {
// //       // Create one guest to cause a duplicate email conflict
// //       const existingGuest = await db.Guest.create(
// //         mockData.createGuest({
// //           eventId: testEvent.id,
// //           organizationId: testOrg.id,
// //           email: 'duplicate@example.com'
// //         })
// //       );
      
// //       const guestsData = [
// //         mockData.createGuest({ eventId: testEvent.id, organizationId: testOrg.id }),
// //         mockData.createGuest({ 
// //           eventId: testEvent.id, 
// //           organizationId: testOrg.id,
// //           email: 'duplicate@example.com' // Will conflict
// //         }),
// //         mockData.createGuest({ eventId: testEvent.id, organizationId: testOrg.id })
// //       ];
      
// //       const res = await request(app)
// //         .post(`/api/v1/events/${testEvent.id}/guests/bulk`)
// //         .set('Authorization', `Bearer ${authToken}`)
// //         .send({ guests: guestsData });

// //       expect(res.status).to.equal(207); // Partial success
// //       expect(res.body.data.success).to.be.an('array');
// //       expect(res.body.data.failures).to.be.an('array');
// //       expect(res.body.data.success.length).to.equal(2);
// //       expect(res.body.data.failures.length).to.equal(1);
      
// //       // Clean up
// //       const guestIds = res.body.data.success.map(guest => guest.id);
// //       await db.Guest.destroy({
// //         where: { id: guestIds },
// //         force: true
// //       });
// //       await existingGuest.destroy({ force: true });
// //     });
// //   });

// //   describe('GET /events/:eventId/guests/export', () => {
// //     it('should export guests as CSV', async () => {
// //       const res = await request(app)
// //         .get(`/api/v1/events/${testEvent.id}/guests/export`)
// //         .set('Authorization', `Bearer ${authToken}`)
// //         .query({ format: 'csv' });

// //       expect(res.status).to.equal(200);
// //       expect(res.headers['content-type']).to.include('text/csv');
// //       expect(res.headers['content-disposition']).to.include('attachment');
// //     });

// //     it('should export guests as Excel', async () => {
// //       const res = await request(app)
// //         .get(`/api/v1/events/${testEvent.id}/guests/export`)
// //         .set('Authorization', `Bearer ${authToken}`)
// //         .query({ format: 'excel' });

// //       expect(res.status).to.equal(200);
// //       expect(res.headers['content-type']).to.include('application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
// //       expect(res.headers['content-disposition']).to.include('attachment');
// //     });
// //   });
// // });

// /**
//  * Integration tests for Guest API endpoints
//  */
// const request = require('supertest');
// const { expect } = require('chai');
// const sinon = require('sinon');
// const app = require('../../src/app');
// const db = require('../../src/models');
// const { v4: uuidv4 } = require('uuid');
// const requestContext = require('../../src/utils/RequestContext');
// const mockData = require('../utils/mockData');

// describe('Guest API Integration Tests', () => {
//   // Test data
//   let testOrg;
//   let testEvent;
//   let testGuest;
//   // Mock auth token (matches mockAuthMiddleware)
//   const authToken = 'mock-token';
//   let organizationContextStub;
//   let eventContextStub;
  
//   before(async () => {
//     // Setup test data
//     console.log('Setting up test data for Guest API tests');
    
//     // Create a test organization
//     testOrg = await db.Organization.create(mockData.createOrganization());
    
//     // Create a test event
//     testEvent = await db.Event.create(mockData.createEvent(testOrg.id));
    
//     // Create a test guest
//     testGuest = await db.Guest.create(mockData.createGuest(testEvent.id, testOrg.id));
    
//     console.log('Using test organization:', testOrg.id);
//     console.log('Using test event:', testEvent.id);
//     console.log('Using test guest:', testGuest.id);
//   });

//   beforeEach(() => {
//     // Stub request context methods for tenant awareness
//     organizationContextStub = sinon.stub(requestContext, 'setOrganization');
//     eventContextStub = sinon.stub(requestContext, 'setEvent');
    
//     // Restore the getOrganizationId and getEventId methods if they were stubbed
//     if (requestContext.getOrganizationId.restore) {
//       requestContext.getOrganizationId.restore();
//     }
//     if (requestContext.getEventId.restore) {
//       requestContext.getEventId.restore();
//     }
    
//     // Stub the getOrganizationId and getEventId methods to return the test IDs
//     sinon.stub(requestContext, 'getOrganizationId').returns(testOrg.id);
//     sinon.stub(requestContext, 'getEventId').returns(testEvent.id);
//   });

//   afterEach(() => {
//     // Restore all stubs
//     sinon.restore();
//   });

//   after(async () => {
//     // Clean up test data
//     console.log('Cleaning up test data for Guest API tests');
//     await testGuest.destroy({ force: true });
//     await testEvent.destroy({ force: true });
//     await testOrg.destroy({ force: true });
//   });

//   describe('GET /organizations/:organizationSlug/events/:eventId/guests', () => {
//     it('should list guests with pagination', async () => {
//       const res = await request(app)
//         .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .query({ page: 1, limit: 10 });

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data).to.be.an('array');
//       expect(res.body.pagination).to.have.property('page');
//       expect(res.body.pagination).to.have.property('limit');
//       expect(res.body.pagination).to.have.property('totalItems');
//     });

//     it('should filter guests by name', async () => {
//       const res = await request(app)
//         .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .query({ name: testGuest.firstName });

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data.length).to.be.at.least(0);
      
//       // If we have results, check if the name filter worked
//       if (res.body.data.length > 0) {
//         const nameMatchesFilter = res.body.data.some(guest => 
//           guest.firstName?.includes(testGuest.firstName) || 
//           guest.lastName?.includes(testGuest.firstName) || 
//           guest.fullName?.includes(testGuest.firstName)
//         );
//         expect(nameMatchesFilter).to.be.true;
//       }
//     });

//     it('should filter guests by invitation status', async () => {
//       const res = await request(app)
//         .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .query({ invitationStatus: 'sent' });

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
      
//       // If we have results, all returned guests should have the specified invitation status
//       if (res.body.data.length > 0) {
//         expect(res.body.data.every(guest => guest.invitationStatus === 'sent')).to.be.true;
//       }
//     });

//     it('should require authentication', async () => {
//       const res = await request(app)
//         .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests`);

//       expect(res.status).to.equal(401);
//     });
//   });

//   describe('GET /organizations/:organizationSlug/events/:eventId/guests/:guestId', () => {
//     it('should get guest by ID', async () => {
//       const res = await request(app)
//         .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/${testGuest.id}`)
//         .set('Authorization', `Bearer ${authToken}`);

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data.id).to.equal(testGuest.id);
//       expect(res.body.data.fullName).to.equal(testGuest.fullName);
//     });

//     it('should return 404 for non-existent guest', async () => {
//       const nonExistentId = uuidv4();
//       const res = await request(app)
//         .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/${nonExistentId}`)
//         .set('Authorization', `Bearer ${authToken}`);

//       expect(res.status).to.equal(404);
//     });
//   });

//   describe('POST /organizations/:organizationSlug/events/:eventId/guests', () => {
//     it('should create a new guest', async () => {
//       const guestData = mockData.createGuest(testEvent.id, testOrg.id, {
//         email: `guest-${Date.now()}@example.com`
//       });
      
//       // Remove properties that should be generated by the server
//       delete guestData.id;
//       delete guestData.invitationCode;
      
//       const res = await request(app)
//         .post(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .send(guestData);

//       expect(res.status).to.equal(201);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data).to.have.property('id');
//       expect(res.body.data.fullName).to.equal(guestData.fullName);
//       expect(res.body.data.email).to.equal(guestData.email);
//       expect(res.body.data).to.have.property('invitationCode');
      
//       // Clean up the created guest
//       await db.Guest.destroy({ where: { id: res.body.data.id }, force: true });
//     });

//     it('should reject invalid guest data', async () => {
//       const invalidData = {
//         // Missing either fullName or firstName+lastName
//         email: 'invalid-guest@example.com'
//       };

//       const res = await request(app)
//         .post(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .send(invalidData);

//       expect(res.status).to.equal(422);
//       expect(res.body.status).to.equal('error');
//       expect(res.body.message).to.include('Validation');
//     });

//     it('should reject duplicate email addresses', async () => {
//       const duplicateEmailGuest = mockData.createGuest(testEvent.id, testOrg.id, {
//         email: testGuest.email
//       });
      
//       const res = await request(app)
//         .post(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .send(duplicateEmailGuest);

//       expect(res.status).to.equal(409);
//     });

//     it('should generate an invitation code automatically', async () => {
//       const guestData = mockData.createGuest(testEvent.id, testOrg.id, {
//         email: `guest-auto-code-${Date.now()}@example.com`
//       });
      
//       // Remove properties that should be generated by the server
//       delete guestData.id;
//       delete guestData.invitationCode;
      
//       const res = await request(app)
//         .post(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .send(guestData);

//       expect(res.status).to.equal(201);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data).to.have.property('invitationCode');
//       expect(res.body.data.invitationCode).to.be.a('string').and.not.empty;
      
//       // Clean up the created guest
//       await db.Guest.destroy({ where: { id: res.body.data.id }, force: true });
//     });
//   });

//   describe('PUT /organizations/:organizationSlug/events/:eventId/guests/:guestId', () => {
//     it('should update a guest', async () => {
//       const updateData = {
//         firstName: `Updated${Date.now()}`,
//         notes: 'Updated guest notes'
//       };

//       const res = await request(app)
//         .put(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/${testGuest.id}`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .send(updateData);

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data.firstName).to.equal(updateData.firstName);
//       expect(res.body.data.notes).to.equal(updateData.notes);
      
//       // Update testGuest reference to keep test data in sync
//       testGuest.firstName = updateData.firstName;
//       testGuest.notes = updateData.notes;
//     });

//     it('should reject invalid update data', async () => {
//       const invalidData = {
//         email: 'not-an-email' // Invalid email format
//       };

//       const res = await request(app)
//         .put(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/${testGuest.id}`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .send(invalidData);

//       expect(res.status).to.equal(422);
//     });
//   });

//   describe('DELETE /organizations/:organizationSlug/events/:eventId/guests/:guestId', () => {
//     it('should soft delete a guest', async () => {
//       // Create a temporary guest for deletion testing
//       const tempGuest = await db.Guest.create(mockData.createGuest(testEvent.id, testOrg.id, { 
//         email: `temp-guest-${Date.now()}@example.com` 
//       }));
      
//       const res = await request(app)
//         .delete(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/${tempGuest.id}`)
//         .set('Authorization', `Bearer ${authToken}`);

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
      
//       // Verify the guest can't be retrieved after deletion
//       const getRes = await request(app)
//         .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/${tempGuest.id}`)
//         .set('Authorization', `Bearer ${authToken}`);
        
//       expect(getRes.status).to.equal(404);
      
//       // Clean up the test data
//       await tempGuest.destroy({ force: true });
//     });

//     it('should return 404 for already deleted guest', async () => {
//       // Create and immediately delete a guest
//       const tempGuest = await db.Guest.create(mockData.createGuest(testEvent.id, testOrg.id, { 
//         email: `temp-guest-deleted-${Date.now()}@example.com` 
//       }));
//       await tempGuest.destroy();
      
//       const res = await request(app)
//         .delete(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/${tempGuest.id}`)
//         .set('Authorization', `Bearer ${authToken}`);

//       expect(res.status).to.equal(404);
      
//       // Clean up the test data
//       await tempGuest.destroy({ force: true });
//     });
//   });

//   describe('GET /organizations/:organizationSlug/events/:eventId/guests/:guestId/plus-ones', () => {
//     let primaryGuest;
//     let plusOneGuest;
    
//     beforeEach(async () => {
//       // Create a primary guest with allowed plus ones for each test
//       primaryGuest = await db.Guest.create(mockData.createGuest(testEvent.id, testOrg.id, {
//         email: `primary-guest-${Date.now()}@example.com`,
//         allowedPlusOnes: 2
//       }));
      
//       // Create a plus one for this guest
//       plusOneGuest = await db.Guest.create(mockData.createGuest(testEvent.id, testOrg.id, {
//         email: `plus-one-${Date.now()}@example.com`,
//         type: 'plus_one',
//         primaryGuestId: primaryGuest.id
//       }));
//     });
    
//     afterEach(async () => {
//       // Clean up after each test
//       if (plusOneGuest) await plusOneGuest.destroy({ force: true });
//       if (primaryGuest) await primaryGuest.destroy({ force: true });
//     });
    
//     it('should get plus-ones for a primary guest', async () => {
//       const res = await request(app)
//         .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/${primaryGuest.id}/plus-ones`)
//         .set('Authorization', `Bearer ${authToken}`);

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data).to.be.an('array');
//       expect(res.body.data.length).to.be.at.least(1);
      
//       // Verify the plus-one is in the response
//       const includedPlusOne = res.body.data.some(guest => guest.id === plusOneGuest.id);
//       expect(includedPlusOne).to.be.true;
//     });
    
//     it('should return an empty array if guest has no plus-ones', async () => {
//       // Use testGuest which has no plus-ones
//       const res = await request(app)
//         .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/${testGuest.id}/plus-ones`)
//         .set('Authorization', `Bearer ${authToken}`);

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data).to.be.an('array');
//       expect(res.body.data.length).to.equal(0);
//     });
//   });

//   describe('POST /organizations/:organizationSlug/events/:eventId/guests/:guestId/plus-ones', () => {
//     let primaryGuest;
    
//     beforeEach(async () => {
//       // Create a primary guest with allowed plus ones for each test
//       primaryGuest = await db.Guest.create(mockData.createGuest(testEvent.id, testOrg.id, {
//         email: `primary-guest-create-${Date.now()}@example.com`,
//         allowedPlusOnes: 2
//       }));
//     });
    
//     afterEach(async () => {
//       // Clean up after each test
//       if (primaryGuest) await primaryGuest.destroy({ force: true });
//     });
    
//     it('should create a plus-one guest', async () => {
//       const plusOneData = {
//         firstName: 'Plus',
//         lastName: 'One',
//         email: `plus-one-${Date.now()}@example.com`
//       };
      
//       const res = await request(app)
//         .post(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/${primaryGuest.id}/plus-ones`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .send(plusOneData);

//       expect(res.status).to.equal(201);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data).to.have.property('id');
//       expect(res.body.data.firstName).to.equal(plusOneData.firstName);
//       expect(res.body.data.lastName).to.equal(plusOneData.lastName);
//       expect(res.body.data.email).to.equal(plusOneData.email);
//       expect(res.body.data.type).to.equal('plus_one');
//       expect(res.body.data.primaryGuestId).to.equal(primaryGuest.id);
      
//       // Clean up the created plus-one
//       await db.Guest.destroy({ where: { id: res.body.data.id }, force: true });
//     });
    
//     it('should enforce the allowed plus-one limit', async () => {
//       // Create two plus-ones (reaching the limit of 2)
//       const plusOne1 = await db.Guest.create(mockData.createGuest(testEvent.id, testOrg.id, {
//         email: `plus-one-1-${Date.now()}@example.com`,
//         type: 'plus_one',
//         primaryGuestId: primaryGuest.id
//       }));
      
//       const plusOne2 = await db.Guest.create(mockData.createGuest(testEvent.id, testOrg.id, {
//         email: `plus-one-2-${Date.now()}@example.com`,
//         type: 'plus_one',
//         primaryGuestId: primaryGuest.id
//       }));
      
//       // Try to create a third plus-one (exceeding the limit)
//       const plusOneData = {
//         firstName: 'Plus',
//         lastName: 'Three',
//         email: `plus-one-3-${Date.now()}@example.com`
//       };
      
//       const res = await request(app)
//         .post(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/${primaryGuest.id}/plus-ones`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .send(plusOneData);

//       expect(res.status).to.equal(400);
      
//       // Clean up
//       await plusOne1.destroy({ force: true });
//       await plusOne2.destroy({ force: true });
//     });
//   });

//   describe('POST /organizations/:organizationSlug/events/:eventId/guests/:guestId/mark-invitation-sent', () => {
//     it('should mark a guest invitation as sent', async () => {
//       const invitationData = {
//         method: 'email'
//       };
      
//       const res = await request(app)
//         .post(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/${testGuest.id}/mark-invitation-sent`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .send(invitationData);

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data.invitationStatus).to.equal('sent');
//       expect(res.body.data.invitationMethod).to.equal('email');
//       expect(res.body.data).to.have.property('invitationSentAt');
//     });
    
//     it('should validate invitation method', async () => {
//       const invalidData = {
//         method: 'invalid-method' // Not one of the allowed methods
//       };
      
//       const res = await request(app)
//         .post(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/${testGuest.id}/mark-invitation-sent`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .send(invalidData);

//       expect(res.status).to.equal(422);
//     });
//   });

//   describe('GET /organizations/:organizationSlug/events/:eventId/guests/statistics', () => {
//     it('should get guest statistics', async () => {
//       const res = await request(app)
//         .get(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/statistics`)
//         .set('Authorization', `Bearer ${authToken}`);

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data).to.have.property('total');
//       expect(res.body.data).to.have.property('byRelationship');
//       expect(res.body.data).to.have.property('byInvitationStatus');
//     });
//   });

//   describe('POST /organizations/:organizationSlug/events/:eventId/guests/bulk-import', () => {
//     it('should bulk import guests', async () => {
//       const guestsData = {
//         guests: [
//           mockData.createGuest(testEvent.id, testOrg.id, { 
//             email: `bulk-guest-1-${Date.now()}@example.com` 
//           }),
//           mockData.createGuest(testEvent.id, testOrg.id, { 
//             email: `bulk-guest-2-${Date.now()}@example.com` 
//           })
//         ]
//       };
      
//       // Remove properties that should be generated by the server
//       guestsData.guests.forEach(guest => {
//         delete guest.id;
//         delete guest.invitationCode;
//       });
      
//       const res = await request(app)
//         .post(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/bulk-import`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .send(guestsData);

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data).to.have.property('successful');
//       expect(res.body.data.successful).to.be.an('array');
//       expect(res.body.data.successful.length).to.equal(2);
      
//       // Clean up the created guests
//       for (const guest of res.body.data.successful) {
//         await db.Guest.destroy({ where: { id: guest.id }, force: true });
//       }
//     });
    
//     it('should handle validation errors during bulk import', async () => {
//       const guestsData = {
//         guests: [
//           mockData.createGuest(testEvent.id, testOrg.id, { 
//             email: `bulk-guest-valid-${Date.now()}@example.com` 
//           }),
//           { 
//             // Invalid guest (missing name)
//             email: `bulk-guest-invalid-${Date.now()}@example.com`,
//             eventId: testEvent.id
//           }
//         ]
//       };
      
//       // Remove properties that should be generated by the server
//       guestsData.guests.forEach(guest => {
//         if (guest.id) delete guest.id;
//         if (guest.invitationCode) delete guest.invitationCode;
//       });
      
//       const res = await request(app)
//         .post(`/api/v1/organizations/${testOrg.slug}/events/${testEvent.id}/guests/bulk-import`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .send(guestsData);

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data).to.have.property('successful');
//       expect(res.body.data).to.have.property('failed');
//       expect(res.body.data.successful.length).to.equal(1);
//       expect(res.body.data.failed.length).to.equal(1);
      
//       // Clean up the created guest
//       for (const guest of res.body.data.successful) {
//         await db.Guest.destroy({ where: { id: guest.id }, force: true });
//       }
//     });
//   });

//   describe('GET /public/events/:eventSlug/guests/:invitationCode', () => {
//     beforeEach(async () => {
//       // Make sure the event is public for each test
//       testEvent.visibility = 'public';
//       await testEvent.save();
//     });
    
//     it('should verify invitation code and return guest info', async () => {
//       const res = await request(app)
//         .get(`/api/v1/public/events/${testEvent.slug}/guests/${testGuest.invitationCode}`);

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data).to.have.property('guest');
//       expect(res.body.data.guest.id).to.equal(testGuest.id);
//       expect(res.body.data.guest.invitationCode).to.equal(testGuest.invitationCode);
//       expect(res.body.data).to.have.property('rsvp');
      
//       // Should not expose sensitive guest information
//       expect(res.body.data.guest).not.to.have.property('email');
//       expect(res.body.data.guest).not.to.have.property('phone');
//     });
    
//     it('should return 404 for invalid invitation code', async () => {
//       const res = await request(app)
//         .get(`/api/v1/public/events/${testEvent.slug}/guests/INVALID`);

//       expect(res.status).to.equal(404);
//       expect(res.body.message).to.equal('Invalid invitation code');
//     });
//   });
// });
// tests/integration/guest.test.js
const { 
  request, 
  cleanDatabase, 
  authHeader, 
  generateOrganization,
  generateEvent,
  generateGuest
} = require('./setup');

describe('Guest API Integration Tests', () => {
  let organization;
  let event;
  let createdGuest;

  beforeAll(async () => {
    await cleanDatabase();
    
    // Create test organization
    const orgResponse = await request
      .post('/api/v1/organizations')
      .set(authHeader())
      .send(generateOrganization());
    
    organization = orgResponse.body.data;

    // Create test event
    const eventResponse = await request
      .post(`/api/v1/organizations/${organization.slug}/events`)
      .set(authHeader())
      .send(generateEvent(organization.id));
    
    event = eventResponse.body.data;
  });

  afterAll(async () => {
    await cleanDatabase();
  });

  describe('POST /organizations/:organizationSlug/events/:eventId/guests', () => {
    it('should create a new guest', async () => {
      const guestData = generateGuest(event.id);
      
      const response = await request
        .post(`/api/v1/organizations/${organization.slug}/events/${event.id}/guests`)
        .set(authHeader())
        .send(guestData);

      expect(response.status).toBe(201);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.firstName).toBe(guestData.firstName);
      expect(response.body.data.lastName).toBe(guestData.lastName);
      expect(response.body.data.email).toBe(guestData.email);
      expect(response.body.data).toHaveProperty('invitationCode');

      createdGuest = response.body.data;
    });

    it('should validate required fields', async () => {
      const response = await request
        .post(`/api/v1/organizations/${organization.slug}/events/${event.id}/guests`)
        .set(authHeader())
        .send({
          email: 'incomplete@example.com'
        });

      expect(response.status).toBe(422);
      expect(response.body.status).toBe('error');
    });
  });

  describe('GET /organizations/:organizationSlug/events/:eventId/guests', () => {
    it('should list guests with pagination', async () => {
      const response = await request
        .get(`/api/v1/organizations/${organization.slug}/events/${event.id}/guests`)
        .set(authHeader())
        .query({ page: 1, limit: 10 });

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toBeInstanceOf(Array);
      expect(response.body).toHaveProperty('pagination');
    });

    it('should filter guests by name', async () => {
      const response = await request
        .get(`/api/v1/organizations/${organization.slug}/events/${event.id}/guests`)
        .set(authHeader())
        .query({ name: createdGuest.firstName });

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toBeInstanceOf(Array);
      expect(response.body.data.length).toBeGreaterThan(0);
      expect(response.body.data[0].firstName).toBe(createdGuest.firstName);
    });
  });

  describe('GET /organizations/:organizationSlug/events/:eventId/guests/:guestId', () => {
    it('should get guest by ID', async () => {
      const response = await request
        .get(`/api/v1/organizations/${organization.slug}/events/${event.id}/guests/${createdGuest.id}`)
        .set(authHeader());

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data.id).toBe(createdGuest.id);
      expect(response.body.data.firstName).toBe(createdGuest.firstName);
    });

    it('should return 404 for non-existent guest', async () => {
      const response = await request
        .get(`/api/v1/organizations/${organization.slug}/events/${event.id}/guests/00000000-0000-0000-0000-000000000000`)
        .set(authHeader());

      expect(response.status).toBe(404);
      expect(response.body.status).toBe('error');
    });
  });

  describe('PUT /organizations/:organizationSlug/events/:eventId/guests/:guestId', () => {
    it('should update a guest', async () => {
      const updatedFirstName = `Updated`;
      const updatedLastName = `Guest ${Date.now()}`;
      
      const response = await request
        .put(`/api/v1/organizations/${organization.slug}/events/${event.id}/guests/${createdGuest.id}`)
        .set(authHeader())
        .send({
          firstName: updatedFirstName,
          lastName: updatedLastName,
          relationshipCategory: 'Family'
        });

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data.firstName).toBe(updatedFirstName);
      expect(response.body.data.lastName).toBe(updatedLastName);
      expect(response.body.data.relationshipCategory).toBe('Family');
    });
  });

  describe('POST /organizations/:organizationSlug/events/:eventId/guests/:guestId/mark-invitation-sent', () => {
    it('should mark invitation as sent', async () => {
      const response = await request
        .post(`/api/v1/organizations/${organization.slug}/events/${event.id}/guests/${createdGuest.id}/mark-invitation-sent`)
        .set(authHeader())
        .send({
          method: 'email'
        });

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data.invitationStatus).toBe('sent');
      expect(response.body.data.invitationSentAt).not.toBeNull();
    });
  });

  describe('POST /organizations/:organizationSlug/events/:eventId/guests/:guestId/plus-ones', () => {
    it('should create a plus-one guest', async () => {
      const plusOneData = {
        firstName: 'Plus',
        lastName: 'One',
        email: `plus-one-${Date.now()}@example.com`
      };
      
      const response = await request
        .post(`/api/v1/organizations/${organization.slug}/events/${event.id}/guests/${createdGuest.id}/plus-ones`)
        .set(authHeader())
        .send(plusOneData);

      expect(response.status).toBe(201);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.firstName).toBe(plusOneData.firstName);
      expect(response.body.data.lastName).toBe(plusOneData.lastName);
      expect(response.body.data.type).toBe('plus_one');
      expect(response.body.data.primaryGuestId).toBe(createdGuest.id);
    });
  });

  describe('GET /organizations/:organizationSlug/events/:eventId/guests/:guestId/plus-ones', () => {
    it('should list plus-ones for a guest', async () => {
      const response = await request
        .get(`/api/v1/organizations/${organization.slug}/events/${event.id}/guests/${createdGuest.id}/plus-ones`)
        .set(authHeader());

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toBeInstanceOf(Array);
      expect(response.body.data.length).toBeGreaterThan(0);
      expect(response.body.data[0].type).toBe('plus_one');
      expect(response.body.data[0].primaryGuestId).toBe(createdGuest.id);
    });
  });

  describe('POST /organizations/:organizationSlug/events/:eventId/guests/bulk-import', () => {
    it('should bulk import guests', async () => {
      const guestsData = {
        guests: [
          generateGuest(event.id),
          generateGuest(event.id),
          generateGuest(event.id)
        ]
      };
      
      const response = await request
        .post(`/api/v1/organizations/${organization.slug}/events/${event.id}/guests/bulk-import`)
        .set(authHeader())
        .send(guestsData);

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('successful');
      expect(response.body.data.successful).toBeInstanceOf(Array);
      expect(response.body.data.successful.length).toBe(3);
    });
  });

  describe('GET /organizations/:organizationSlug/events/:eventId/guests/statistics', () => {
    it('should get guest statistics', async () => {
      const response = await request
        .get(`/api/v1/organizations/${organization.slug}/events/${event.id}/guests/statistics`)
        .set(authHeader());

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('total');
      expect(response.body.data).toHaveProperty('byRelationship');
      expect(response.body.data).toHaveProperty('byInvitationStatus');
    });
  });

  describe('DELETE /organizations/:organizationSlug/events/:eventId/guests/:guestId', () => {
    it('should delete a guest', async () => {
      const response = await request
        .delete(`/api/v1/organizations/${organization.slug}/events/${event.id}/guests/${createdGuest.id}`)
        .set(authHeader());

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toBeNull();
    });

    it('should return 404 after guest is deleted', async () => {
      const response = await request
        .get(`/api/v1/organizations/${organization.slug}/events/${event.id}/guests/${createdGuest.id}`)
        .set(authHeader());

      expect(response.status).toBe(404);
      expect(response.body.status).toBe('error');
    });
  });
});
