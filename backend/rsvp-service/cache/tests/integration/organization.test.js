// /**
//  * Integration tests for Organization API endpoints
//  */
// const request = require('supertest');
// const sinon = require('sinon');
// const app = require('../../src/app');
// const db = require('../../src/models');
// const { v4: uuidv4 } = require('uuid');
// const requestContext = require('../../src/utils/RequestContext');
// const mockData = require('../utils/mockData');
// const { expect } = require('chai');

// describe('Organization API Integration Tests', () => {
//   // Test data
//   let testOrg;
//   // Mock auth token (matches mockAuthMiddleware)
//   const authToken = 'mock-token';
//   let organizationContextStub;
  
//   before(() => {
//     // Get the test organization from the global setup
//     testOrg = {
//       id: global.testData.organizationId,
//       slug: global.testData.organizationSlug
//     };
    
//     console.log('Using test organization:', testOrg);
//   });

//   beforeEach(() => {
//     // Stub request context methods for tenant awareness
//     organizationContextStub = sinon.stub(requestContext, 'setOrganization');
    
//     // Restore the getOrganizationId method if it was stubbed
//     if (requestContext.getOrganizationId.restore) {
//       requestContext.getOrganizationId.restore();
//     }
    
//     // Stub the getOrganizationId method to return the test ID
//     sinon.stub(requestContext, 'getOrganizationId').returns(testOrg.id);
//   });

//   afterEach(() => {
//     // Restore all stubs
//     sinon.restore();
//   });

//   describe('GET /organizations', () => {
//     it('should list organizations with pagination', async () => {
//       const res = await request(app)
//         .get('/api/v1/organizations')
//         .set('Authorization', `Bearer ${authToken}`)
//         .query({ page: 1, limit: 10 });

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data).to.be.an('array');
//       expect(res.body.pagination).to.have.property('page');
//       expect(res.body.pagination).to.have.property('totalItems');
//     });

//     it('should filter organizations by name', async () => {
//       const res = await request(app)
//         .get('/api/v1/organizations')
//         .set('Authorization', `Bearer ${authToken}`)
//         .query({ name: 'Test' });

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data.length).to.be.at.least(1);
      
//       // All results should have "Test" in their name
//       res.body.data.forEach(org => {
//         expect(org.name.toLowerCase()).to.include('test');
//       });
//     });

//     it('should filter organizations by active status', async () => {
//       const res = await request(app)
//         .get('/api/v1/organizations')
//         .set('Authorization', `Bearer ${authToken}`)
//         .query({ isActive: true });

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
      
//       // All results should be active
//       res.body.data.forEach(org => {
//         expect(org.isActive).to.equal(true);
//       });
//     });

//     it('should require authentication', async () => {
//       const res = await request(app)
//         .get('/api/v1/organizations');

//       expect(res.status).to.equal(401);
//     });
//   });

//   describe('GET /organizations/:organizationId', () => {
//     it('should get organization by ID', async () => {
//       const res = await request(app)
//         .get(`/api/v1/organizations/${testOrg.id}`)
//         .set('Authorization', `Bearer ${authToken}`);

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data.id).to.equal(testOrg.id);
//       expect(res.body.data.slug).to.equal(testOrg.slug);
//     });

//     it('should return 404 for non-existent organization', async () => {
//       const nonExistentId = uuidv4();
//       const res = await request(app)
//         .get(`/api/v1/organizations/${nonExistentId}`)
//         .set('Authorization', `Bearer ${authToken}`);

//       expect(res.status).to.equal(404);
//     });
//   });

//   describe('GET /organizations/slug/:organizationSlug', () => {
//     it('should get organization by slug', async () => {
//       // Mock the getOrganization method to return the test org
//       const getOrgStub = sinon.stub(requestContext, 'getOrganization').returns({ id: testOrg.id });
      
//       const res = await request(app)
//         .get(`/api/v1/organizations/slug/${testOrg.slug}`)
//         .set('Authorization', `Bearer ${authToken}`);

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data.slug).to.equal(testOrg.slug);
      
//       getOrgStub.restore();
//     });

//     it('should return 404 for non-existent slug', async () => {
//       const res = await request(app)
//         .get('/api/v1/organizations/slug/non-existent-slug')
//         .set('Authorization', `Bearer ${authToken}`);

//       expect(res.status).to.equal(404);
//     });
//   });

//   describe('POST /organizations', () => {
//     it('should create a new organization', async () => {
//       const orgData = mockData.createOrganization();
      
//       const res = await request(app)
//         .post('/api/v1/organizations')
//         .set('Authorization', `Bearer ${authToken}`)
//         .send(orgData);

//       expect(res.status).to.equal(201);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data).to.have.property('id');
//       expect(res.body.data.name).to.equal(orgData.name);
//       expect(res.body.data.slug).to.equal(orgData.slug);
//       expect(res.body.data.email).to.equal(orgData.email);
      
//       // Clean up
//       await db.Organization.destroy({ 
//         where: { id: res.body.data.id }, 
//         force: true 
//       });
//     });

//     it('should reject invalid organization data', async () => {
//       const invalidData = {
//         name: 'Test Organization',
//         // Missing required slug field
//         email: 'invalid-email' // Invalid email format
//       };

//       const res = await request(app)
//         .post('/api/v1/organizations')
//         .set('Authorization', `Bearer ${authToken}`)
//         .send(invalidData);

//       expect(res.status).to.equal(422);
//       expect(res.body.status).to.equal('error');
//       expect(res.body.message).to.include('Validation');
//     });

//     it('should reject duplicate slugs', async () => {
//       // Try to create an org with the same slug as the test org
//       const duplicateOrg = mockData.createOrganization({
//         slug: testOrg.slug
//       });

//       const res = await request(app)
//         .post('/api/v1/organizations')
//         .set('Authorization', `Bearer ${authToken}`)
//         .send(duplicateOrg);

//       expect(res.status).to.equal(409); // Conflict
//     });
//   });

//   describe('PUT /organizations/:organizationId', () => {
//     it('should update an organization', async () => {
//       // Create a temporary org to update
//       const tempOrg = await db.Organization.create(mockData.createOrganization());
      
//       const updateData = {
//         name: 'Updated Organization Name',
//         phone: '+9876543210',
//         website: 'https://updated-org.com'
//       };

//       const res = await request(app)
//         .put(`/api/v1/organizations/${tempOrg.id}`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .send(updateData);

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
//       expect(res.body.data.name).to.equal(updateData.name);
//       expect(res.body.data.phone).to.equal(updateData.phone);
//       expect(res.body.data.website).to.equal(updateData.website);
      
//       // Clean up
//       await tempOrg.destroy({ force: true });
//     });

//     it('should reject invalid update data', async () => {
//       const invalidData = {
//         email: 'invalid-email' // Invalid email format
//       };

//       const res = await request(app)
//         .put(`/api/v1/organizations/${testOrg.id}`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .send(invalidData);

//       expect(res.status).to.equal(422);
//     });
//   });

//   describe('PATCH /organizations/:organizationId/settings', () => {
//     it('should update organization settings', async () => {
//       // Create a temporary org to update settings
//       const tempOrg = await db.Organization.create(mockData.createOrganization());
      
//       const settingsData = {
//         emailNotifications: true,
//         smsNotifications: false,
//         language: 'en-US',
//         timeFormat: '24h',
//         privacySettings: {
//           showGuestList: false
//         }
//       };

//       const res = await request(app)
//         .patch(`/api/v1/organizations/${tempOrg.id}/settings`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .send(settingsData);

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
      
//       // Verify settings were updated
//       const settings = res.body.data.settings;
//       expect(settings.emailNotifications).to.equal(settingsData.emailNotifications);
//       expect(settings.smsNotifications).to.equal(settingsData.smsNotifications);
//       expect(settings.language).to.equal(settingsData.language);
//       expect(settings.timeFormat).to.equal(settingsData.timeFormat);
//       expect(settings.privacySettings.showGuestList).to.equal(settingsData.privacySettings.showGuestList);
      
//       // Clean up
//       await tempOrg.destroy({ force: true });
//     });

//     it('should validate settings data', async () => {
//       const invalidSettings = {
//         timeFormat: 'invalid-format' // Only 12h/24h allowed
//       };

//       const res = await request(app)
//         .patch(`/api/v1/organizations/${testOrg.id}/settings`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .send(invalidSettings);

//       expect(res.status).to.equal(422);
//     });
//   });

//   describe('PATCH /organizations/:organizationId/theme', () => {
//     it('should update organization theme settings', async () => {
//       // Create a temporary org to update theme
//       const tempOrg = await db.Organization.create(mockData.createOrganization());
      
//       const themeData = {
//         primaryColor: '#FF5733',
//         secondaryColor: '#33FF57',
//         fontFamily: 'Helvetica, sans-serif',
//         buttonStyle: 'rounded'
//       };

//       const res = await request(app)
//         .patch(`/api/v1/organizations/${tempOrg.id}/theme`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .send(themeData);

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
      
//       // Verify theme settings were updated
//       const theme = res.body.data.defaultThemeSettings;
//       expect(theme.primaryColor).to.equal(themeData.primaryColor);
//       expect(theme.secondaryColor).to.equal(themeData.secondaryColor);
//       expect(theme.fontFamily).to.equal(themeData.fontFamily);
//       expect(theme.buttonStyle).to.equal(themeData.buttonStyle);
      
//       // Clean up
//       await tempOrg.destroy({ force: true });
//     });

//     it('should validate theme data', async () => {
//       const invalidTheme = {
//         primaryColor: 'not-a-hex-color' // Should be in hex format
//       };

//       const res = await request(app)
//         .patch(`/api/v1/organizations/${testOrg.id}/theme`)
//         .set('Authorization', `Bearer ${authToken}`)
//         .send(invalidTheme);

//       expect(res.status).to.equal(422);
//     });
//   });

//   describe('DELETE /organizations/:organizationId', () => {
//     it('should soft delete an organization', async () => {
//       // Create a temporary org to delete
//       const tempOrg = await db.Organization.create(mockData.createOrganization());
      
//       const res = await request(app)
//         .delete(`/api/v1/organizations/${tempOrg.id}`)
//         .set('Authorization', `Bearer ${authToken}`);

//       expect(res.status).to.equal(200);
//       expect(res.body.status).to.equal('success');
      
//       // Verify the org is soft deleted
//       const getRes = await request(app)
//         .get(`/api/v1/organizations/${tempOrg.id}`)
//         .set('Authorization', `Bearer ${authToken}`);
        
//       expect(getRes.status).to.equal(404);
      
//       // Clean up
//       await tempOrg.destroy({ force: true });
//     });

//     it('should return 404 for already deleted organization', async () => {
//       // Create and immediately delete an org
//       const tempOrg = await db.Organization.create(mockData.createOrganization());
//       await tempOrg.destroy();
      
//       const res = await request(app)
//         .delete(`/api/v1/organizations/${tempOrg.id}`)
//         .set('Authorization', `Bearer ${authToken}`);

//       expect(res.status).to.equal(404);
      
//       // Clean up
//       await tempOrg.destroy({ force: true });
//     });
//   });
// });

// tests/integration/organization.test.js
const { 
  request, 
  cleanDatabase, 
  authHeader, 
  generateOrganization 
} = require('./setup');

describe('Organization API Integration Tests', () => {
  beforeAll(async () => {
    await cleanDatabase();
  });

  afterAll(async () => {
    await cleanDatabase();
  });

  let createdOrganization;

  describe('POST /api/v1/organizations', () => {
    it('should create a new organization', async () => {
      const orgData = generateOrganization();
      
      const response = await request
        .post('/api/v1/organizations')
        .set(authHeader())
        .send(orgData);

      expect(response.status).toBe(201);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.name).toBe(orgData.name);
      expect(response.body.data.slug).toBe(orgData.slug);
      expect(response.body.data.email).toBe(orgData.email);

      createdOrganization = response.body.data;
    });

    it('should reject creation with duplicate slug', async () => {
      const orgData = generateOrganization();
      orgData.slug = createdOrganization.slug;
      
      const response = await request
        .post('/api/v1/organizations')
        .set(authHeader())
        .send(orgData);

      expect(response.status).toBe(409);
      expect(response.body.status).toBe('error');
    });

    it('should validate required fields', async () => {
      const response = await request
        .post('/api/v1/organizations')
        .set(authHeader())
        .send({
          name: 'Missing Fields Org'
        });

      expect(response.status).toBe(422);
      expect(response.body.status).toBe('error');
    });
  });

  describe('GET /api/v1/organizations', () => {
    it('should list organizations with pagination', async () => {
      const response = await request
        .get('/api/v1/organizations')
        .set(authHeader())
        .query({ page: 1, limit: 10 });

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toBeInstanceOf(Array);
      expect(response.body).toHaveProperty('pagination');
      expect(response.body.pagination).toHaveProperty('totalItems');
      expect(response.body.pagination).toHaveProperty('totalPages');
    });

    it('should filter organizations by name', async () => {
      const response = await request
        .get('/api/v1/organizations')
        .set(authHeader())
        .query({ name: createdOrganization.name });

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toBeInstanceOf(Array);
      expect(response.body.data.length).toBeGreaterThan(0);
      expect(response.body.data[0].name).toBe(createdOrganization.name);
    });
  });

  describe('GET /api/v1/organizations/:organizationId', () => {
    it('should get organization by ID', async () => {
      const response = await request
        .get(`/api/v1/organizations/${createdOrganization.id}`)
        .set(authHeader());

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data.id).toBe(createdOrganization.id);
      expect(response.body.data.name).toBe(createdOrganization.name);
    });

    it('should return 404 for non-existent organization', async () => {
      const response = await request
        .get('/api/v1/organizations/00000000-0000-0000-0000-000000000000')
        .set(authHeader());

      expect(response.status).toBe(404);
      expect(response.body.status).toBe('error');
    });
  });

  describe('PUT /api/v1/organizations/:organizationId', () => {
    it('should update an organization', async () => {
      const updatedName = `Updated Org ${Date.now()}`;
      
      const response = await request
        .put(`/api/v1/organizations/${createdOrganization.id}`)
        .set(authHeader())
        .send({
          name: updatedName,
          email: 'updated-email@example.com'
        });

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data.name).toBe(updatedName);
      expect(response.body.data.email).toBe('updated-email@example.com');
    });
  });

  describe('PATCH /api/v1/organizations/:organizationId/settings', () => {
    it('should update organization settings', async () => {
      const response = await request
        .patch(`/api/v1/organizations/${createdOrganization.id}/settings`)
        .set(authHeader())
        .send({
          emailNotifications: true,
          language: 'es'
        });

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data.settings.emailNotifications).toBe(true);
      expect(response.body.data.settings.language).toBe('es');
    });
  });

  describe('PATCH /api/v1/organizations/:organizationId/theme', () => {
    it('should update organization theme settings', async () => {
      const response = await request
        .patch(`/api/v1/organizations/${createdOrganization.id}/theme`)
        .set(authHeader())
        .send({
          primaryColor: '#FF0000',
          fontFamily: 'Arial, sans-serif'
        });

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data.defaultThemeSettings.primaryColor).toBe('#FF0000');
      expect(response.body.data.defaultThemeSettings.fontFamily).toBe('Arial, sans-serif');
    });
  });

  describe('DELETE /api/v1/organizations/:organizationId', () => {
    it('should delete an organization', async () => {
      const response = await request
        .delete(`/api/v1/organizations/${createdOrganization.id}`)
        .set(authHeader());

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toBeNull();
    });

    it('should return 404 after organization is deleted', async () => {
      const response = await request
        .get(`/api/v1/organizations/${createdOrganization.id}`)
        .set(authHeader());

      expect(response.status).toBe(404);
      expect(response.body.status).toBe('error');
    });
  });
});