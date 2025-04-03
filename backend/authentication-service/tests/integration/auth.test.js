/**
 * Authentication Integration Tests
 * Tests authentication endpoints and flows
 */

const request = require('supertest');
const { expect } = require('chai');
const app = require('../../src/app');
const postgres = require('../../src/db/postgres');
const redis = require('../../src/db/redis');
const config = require('../../src/config');

describe('Authentication API', () => {
  let server;
  let authToken;
  let refreshToken;
  let userId;
  
  // Test user data
  const testUser = {
    email: `test-${Date.now()}@example.com`,
    password: 'Test@123456',
    firstName: 'Test',
    lastName: 'User'
  };
  
  before(async () => {
    // Initialize the application
    await app.initialize();
    
    // Start the server
    server = app.listen(0);
  });
  
  after(async () => {
    // Clean up test data
    if (userId) {
      await postgres.query('DELETE FROM user_roles WHERE user_id = $1', [userId]);
      await postgres.query('DELETE FROM refresh_tokens WHERE user_id = $1', [userId]);
      await postgres.query('DELETE FROM users WHERE id = $1', [userId]);
    }
    
    // Close connections
    await postgres.close();
    await redis.close();
    
    // Close server
    server.close();
  });
  
  describe('User Registration', () => {
    it('should register a new user', async () => {
      const response = await request(server)
        .post(`${config.server.apiBaseUrl}/auth/register`)
        .send(testUser)
        .expect(201);
      
      expect(response.body).to.have.property('success', true);
      expect(response.body).to.have.property('user');
      expect(response.body.user).to.have.property('id');
      expect(response.body.user).to.have.property('email', testUser.email);
      
      // Save user ID for later tests
      userId = response.body.user.id;
    });
    
    it('should not register a user with existing email', async () => {
      const response = await request(server)
        .post(`${config.server.apiBaseUrl}/auth/register`)
        .send(testUser)
        .expect(409);
      
      expect(response.body).to.have.property('success', false);
      expect(response.body).to.have.property('error');
    });
    
    it('should validate required fields', async () => {
      const response = await request(server)
        .post(`${config.server.apiBaseUrl}/auth/register`)
        .send({
          email: 'invalid-email'
        })
        .expect(422);
      
      expect(response.body).to.have.property('success', false);
      expect(response.body).to.have.property('error');
      expect(response.body.error).to.have.property('details');
    });
  });
  
  describe('Authentication', () => {
    it('should authenticate with valid credentials', async () => {
      const response = await request(server)
        .post(`${config.server.apiBaseUrl}/auth/login`)
        .send({
          email: testUser.email,
          password: testUser.password
        })
        .expect(200);
      
      expect(response.body).to.have.property('success', true);
      expect(response.body).to.have.property('tokens');
      expect(response.body.tokens).to.have.property('accessToken');
      expect(response.body.tokens).to.have.property('refreshToken');
      
      // Save tokens for later tests
      authToken = response.body.tokens.accessToken;
      refreshToken = response.body.tokens.refreshToken;
    });
    
    it('should not authenticate with invalid credentials', async () => {
      const response = await request(server)
        .post(`${config.server.apiBaseUrl}/auth/login`)
        .send({
          email: testUser.email,
          password: 'wrong-password'
        })
        .expect(401);
      
      expect(response.body).to.have.property('success', false);
      expect(response.body).to.have.property('error');
    });
    
    it('should get current user profile', async () => {
      const response = await request(server)
        .get(`${config.server.apiBaseUrl}/auth/me`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);
      
      expect(response.body).to.have.property('success', true);
      expect(response.body).to.have.property('user');
      expect(response.body.user).to.have.property('id', userId);
      expect(response.body.user).to.have.property('email', testUser.email);
    });
    
    it('should refresh access token', async () => {
      const response = await request(server)
        .post(`${config.server.apiBaseUrl}/auth/refresh-token`)
        .send({
          refreshToken
        })
        .expect(200);
      
      expect(response.body).to.have.property('success', true);
      expect(response.body).to.have.property('tokens');
      expect(response.body.tokens).to.have.property('accessToken');
      expect(response.body.tokens).to.have.property('refreshToken');
      
      // Update tokens
      authToken = response.body.tokens.accessToken;
      refreshToken = response.body.tokens.refreshToken;
    });
    
    it('should logout successfully', async () => {
      const response = await request(server)
        .post(`${config.server.apiBaseUrl}/auth/logout`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          refreshToken
        })
        .expect(200);
      
      expect(response.body).to.have.property('success', true);
      expect(response.body).to.have.property('message');
    });
    
    it('should not access protected routes after logout', async () => {
      const response = await request(server)
        .get(`${config.server.apiBaseUrl}/auth/me`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(401);
      
      expect(response.body).to.have.property('success', false);
      expect(response.body).to.have.property('error');
    });
  });
});