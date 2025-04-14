const request = require('supertest');
const app = require('../../src/app');
const { sequelize, Organization } = require('../../src/models');

describe('Middleware', () => {
  // Mock token for authentication
  const mockToken = 'mock-token';
  const invalidToken = 'invalid-token';
  
  beforeAll(async () => {
    // Initialize database and apply migrations if needed
    await sequelize.sync({ force: true });
    
    // Create a test organization
    await Organization.create({
      name: 'Middleware Test Org',
      slug: 'middleware-test-org',
      email: 'middleware.test@example.com',
      isActive: true
    });
  });

  afterAll(async () => {
    // Close database connection
    await sequelize.close();
  });

  describe('Authentication Middleware', () => {
    it('should allow access with valid token', async () => {
      const response = await request(app)
        .get('/api/v1/organizations')
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body).toHaveProperty('data');
    });

    it('should deny access without token', async () => {
      const response = await request(app)
        .get('/api/v1/organizations')
        .expect(401);

      expect(response.body.status).toBe('error');
      expect(response.body.message).toContain('Authentication required');
    });

    it('should deny access with invalid token', async () => {
      const response = await request(app)
        .get('/api/v1/organizations')
        .set('Authorization', `Bearer ${invalidToken}`)
        .expect(401);

      expect(response.body.status).toBe('error');
      expect(response.body.message).toContain('Authentication required');
    });
  });

  describe('Tenant Middleware', () => {
    it('should resolve organization tenant correctly', async () => {
      const response = await request(app)
        .get('/api/v1/organizations/middleware-test-org')
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('name', 'Middleware Test Org');
    });

    it('should return 404 for non-existent organization', async () => {
      const response = await request(app)
        .get('/api/v1/organizations/non-existent-org')
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(404);

      expect(response.body.status).toBe('error');
      expect(response.body.message).toContain('not found');
    });
  });

  describe('Error Handling Middleware', () => {
    it('should handle validation errors properly', async () => {
      const invalidData = {
        // Missing required fields
      };

      const response = await request(app)
        .post('/api/v1/organizations')
        .set('Authorization', `Bearer ${mockToken}`)
        .send(invalidData)
        .expect(422);

      expect(response.body.status).toBe('error');
      expect(response.body).toHaveProperty('errors');
    });

    it('should handle 404 errors for invalid routes', async () => {
      const response = await request(app)
        .get('/api/v1/non-existent-endpoint')
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(404);

      expect(response.body.status).toBe('error');
      expect(response.body.message).toContain('Route');
      expect(response.body.message).toContain('not found');
    });
  });

  describe('Request ID Middleware', () => {
    it('should add request ID to response headers', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      expect(response.headers).toHaveProperty('x-request-id');
      expect(response.headers['x-request-id']).toBeTruthy();
    });

    it('should use provided request ID if present', async () => {
      const customRequestId = 'custom-request-id-123';
      
      const response = await request(app)
        .get('/health')
        .set('X-Request-Id', customRequestId)
        .expect(200);

      expect(response.headers['x-request-id']).toBe(customRequestId);
    });
  });
});