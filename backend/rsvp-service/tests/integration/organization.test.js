const request = require('supertest');
const app = require('../../src/app');
const { sequelize, Organization } = require('../../src/models');

describe('Organization API', () => {
  // Mock token for authentication
  const mockToken = 'mock-token';
  
  beforeAll(async () => {
    // Initialize database and apply migrations if needed
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    // Close database connection
    await sequelize.close();
  });

  describe('POST /api/v1/organizations', () => {
    it('should create a new organization', async () => {
      const organizationData = {
        name: 'Test Organization',
        slug: 'test-organization',
        email: 'info@testorg.com'
      };

      const response = await request(app)
        .post('/api/v1/organizations')
        .set('Authorization', `Bearer ${mockToken}`)
        .send(organizationData)
        .expect(201);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.name).toBe(organizationData.name);
      expect(response.body.data.slug).toBe(organizationData.slug);
      expect(response.body.data.email).toBe(organizationData.email);
    });

    it('should return validation error for invalid data', async () => {
      const invalidData = {
        name: 'Test Organization',
        // Missing required slug and email
      };

      const response = await request(app)
        .post('/api/v1/organizations')
        .set('Authorization', `Bearer ${mockToken}`)
        .send(invalidData)
        .expect(422);

      expect(response.body.status).toBe('error');
      expect(response.body).toHaveProperty('errors');
    });
  });

  describe('GET /api/v1/organizations', () => {
    it('should list organizations with pagination', async () => {
      const response = await request(app)
        .get('/api/v1/organizations')
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toBeInstanceOf(Array);
      expect(response.body).toHaveProperty('pagination');
      expect(response.body.pagination).toHaveProperty('totalItems');
      expect(response.body.pagination).toHaveProperty('totalPages');
    });

    it('should filter organizations by name', async () => {
      const response = await request(app)
        .get('/api/v1/organizations?name=Test')
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data.every(org => org.name.includes('Test'))).toBe(true);
    });
  });

  describe('GET /api/v1/organizations/:organizationId', () => {
    let organizationId;

    beforeAll(async () => {
      // Create an organization to test with
      const createResponse = await request(app)
        .post('/api/v1/organizations')
        .set('Authorization', `Bearer ${mockToken}`)
        .send({
          name: 'Organization For Get Test',
          slug: 'org-get-test',
          email: 'get-test@example.com'
        });
      
      organizationId = createResponse.body.data.id;
    });

    it('should get organization by ID', async () => {
      const response = await request(app)
        .get(`/api/v1/organizations/${organizationId}`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('id', organizationId);
      expect(response.body.data).toHaveProperty('name', 'Organization For Get Test');
    });

    it('should return 404 for non-existent organization', async () => {
      const nonExistentId = '00000000-0000-0000-0000-000000000000';
      
      const response = await request(app)
        .get(`/api/v1/organizations/${nonExistentId}`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(404);

      expect(response.body.status).toBe('error');
      expect(response.body.message).toContain('not found');
    });
  });

  // PUT endpoint test - updating an organization
  describe('PUT /api/v1/organizations/:organizationId', () => {
    let organizationId;

    beforeAll(async () => {
      // Create an organization to test with
      const createResponse = await request(app)
        .post('/api/v1/organizations')
        .set('Authorization', `Bearer ${mockToken}`)
        .send({
          name: 'Organization For Update Test',
          slug: 'org-update-test',
          email: 'update-test@example.com',
          phone: '+1234567890'
        });
      
      organizationId = createResponse.body.data.id;
    });

    it('should update an organization', async () => {
      const updateData = {
        name: 'Updated Organization Name',
        email: 'updated-email@example.com',
        phone: '+9876543210',
        website: 'https://updated-website.com'
      };

      const response = await request(app)
        .put(`/api/v1/organizations/${organizationId}`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(updateData)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('id', organizationId);
      expect(response.body.data.name).toBe(updateData.name);
      expect(response.body.data.email).toBe(updateData.email);
      expect(response.body.data.phone).toBe(updateData.phone);
      expect(response.body.data.website).toBe(updateData.website);
      // Slug should remain unchanged
      expect(response.body.data.slug).toBe('org-update-test');
    });

    it('should return validation error for invalid data', async () => {
      const invalidData = {
        email: 'not-an-email'
      };

      const response = await request(app)
        .put(`/api/v1/organizations/${organizationId}`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(invalidData)
        .expect(422);

      expect(response.body.status).toBe('error');
      expect(response.body).toHaveProperty('errors');
    });

    it('should return 404 for non-existent organization', async () => {
      const nonExistentId = '00000000-0000-0000-0000-000000000000';
      const updateData = { name: 'Updated Name' };
      
      const response = await request(app)
        .put(`/api/v1/organizations/${nonExistentId}`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(updateData)
        .expect(404);

      expect(response.body.status).toBe('error');
      expect(response.body.message).toContain('not found');
    });
  });

  // PATCH endpoint test - updating organization settings
  describe('PATCH /api/v1/organizations/:organizationId/settings', () => {
    let organizationId;

    beforeAll(async () => {
      // Create an organization to test with
      const createResponse = await request(app)
        .post('/api/v1/organizations')
        .set('Authorization', `Bearer ${mockToken}`)
        .send({
          name: 'Organization For Settings Test',
          slug: 'org-settings-test',
          email: 'settings-test@example.com'
        });
      
      organizationId = createResponse.body.data.id;
    });

    it('should update organization settings', async () => {
      const settingsData = {
        emailNotifications: true,
        smsNotifications: false,
        language: 'en-US',
        timeFormat: '24h',
        customDomain: 'events.custom-domain.com',
        privacySettings: {
          showGuestList: false,
          allowPublicRSVP: true
        }
      };

      const response = await request(app)
        .patch(`/api/v1/organizations/${organizationId}/settings`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(settingsData)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('id', organizationId);
      expect(response.body.data).toHaveProperty('settings');
      expect(response.body.data.settings).toMatchObject(settingsData);
    });

    it('should return validation error for invalid settings', async () => {
      const invalidSettings = {
        timeFormat: 'invalid-format' // Not in the allowed list
      };

      const response = await request(app)
        .patch(`/api/v1/organizations/${organizationId}/settings`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(invalidSettings)
        .expect(422);

      expect(response.body.status).toBe('error');
      expect(response.body).toHaveProperty('errors');
    });

    it('should require at least one setting field', async () => {
      const emptySettings = {};

      const response = await request(app)
        .patch(`/api/v1/organizations/${organizationId}/settings`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(emptySettings)
        .expect(422);

      expect(response.body.status).toBe('error');
    });
  });

  // PATCH endpoint test - updating organization theme settings
  describe('PATCH /api/v1/organizations/:organizationId/theme', () => {
    let organizationId;

    beforeAll(async () => {
      // Create an organization to test with
      const createResponse = await request(app)
        .post('/api/v1/organizations')
        .set('Authorization', `Bearer ${mockToken}`)
        .send({
          name: 'Organization For Theme Test',
          slug: 'org-theme-test',
          email: 'theme-test@example.com'
        });
      
      organizationId = createResponse.body.data.id;
    });

    it('should update organization theme settings', async () => {
      const themeSettings = {
        primaryColor: '#1a73e8',
        secondaryColor: '#34a853',
        accentColor: '#ea4335',
        fontFamily: 'Roboto, sans-serif',
        buttonStyle: 'rounded',
        headerStyle: 'centered'
      };

      const response = await request(app)
        .patch(`/api/v1/organizations/${organizationId}/theme`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(themeSettings)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('id', organizationId);
      expect(response.body.data).toHaveProperty('defaultThemeSettings');
      expect(response.body.data.defaultThemeSettings).toMatchObject(themeSettings);
    });

    it('should validate color format', async () => {
      const invalidThemeSettings = {
        primaryColor: 'invalid-color-format' // Not a hex color
      };

      const response = await request(app)
        .patch(`/api/v1/organizations/${organizationId}/theme`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(invalidThemeSettings)
        .expect(422);

      expect(response.body.status).toBe('error');
      expect(response.body).toHaveProperty('errors');
    });

    it('should require at least one theme setting field', async () => {
      const emptyThemeSettings = {};

      const response = await request(app)
        .patch(`/api/v1/organizations/${organizationId}/theme`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(emptyThemeSettings)
        .expect(422);

      expect(response.body.status).toBe('error');
    });
  });

  // DELETE endpoint test
  describe('DELETE /api/v1/organizations/:organizationId', () => {
    let organizationId;

    beforeAll(async () => {
      // Create an organization to test deletion
      const createResponse = await request(app)
        .post('/api/v1/organizations')
        .set('Authorization', `Bearer ${mockToken}`)
        .send({
          name: 'Organization For Delete Test',
          slug: 'org-delete-test',
          email: 'delete-test@example.com'
        });
      
      organizationId = createResponse.body.data.id;
    });

    it('should delete an organization', async () => {
      const response = await request(app)
        .delete(`/api/v1/organizations/${organizationId}`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toBeNull();

      // Verify the organization is no longer available
      const checkResponse = await request(app)
        .get(`/api/v1/organizations/${organizationId}`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(404);

      expect(checkResponse.body.status).toBe('error');
      expect(checkResponse.body.message).toContain('not found');
    });

    it('should return 404 for non-existent organization', async () => {
      // Try to delete an organization that doesn't exist
      const nonExistentId = '00000000-0000-0000-0000-000000000000';
      
      const response = await request(app)
        .delete(`/api/v1/organizations/${nonExistentId}`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(404);

      expect(response.body.status).toBe('error');
      expect(response.body.message).toContain('not found');
    });
  });
});