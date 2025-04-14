// /**
//  * Test environment setup
//  */
// const sinon = require('sinon');
// const { expect } = require('chai');
// const { sequelize } = require('../../src/models');
// const logger = require('../../src/utils/logger');
// const setupTestDatabase = require('../../src/scripts/test-database-setup');

// // Ensure we're in test mode
// process.env.NODE_ENV = 'test';

// // Reduce logging noise during tests
// logger.level = process.env.LOG_LEVEL || 'error';

// // Store test data for all test files
// let testData = {};

// // Setup hooks for test suite
// before(async function() {
//   // Increase timeout for database setup
//   this.timeout(30000);
  
//   console.log('Setting up test environment...');
  
//   try {
//     // Connect to test database
//     await sequelize.authenticate();
//     console.log('Connected to test database');
    
//     // Setup test database and create test data
//     testData = await setupTestDatabase();
    
//     // Store test data globally for all test files
//     global.testData = testData;
    
//     console.log('Test environment setup complete');
//   } catch (error) {
//     console.error('Test environment setup failed:', error);
//     throw error;
//   }
// });

// // Cleanup after all tests
// after(async function() {
//   this.timeout(10000);
//   console.log('Cleaning up test environment...');
  
//   try {
//     // Close database connections
//     await sequelize.close();
//     console.log('Database connections closed');
//   } catch (error) {
//     console.error('Error during test environment cleanup:', error);
//   }
// });

// // Clear sinon stubs after each test
// afterEach(function() {
//   sinon.restore();
// });

// // Export test utilities
// module.exports = {
//   testData,
//   expect
// };
// tests/integration/setup.js
const supertest = require('supertest');
const { sequelize } = require('../../../src/models');
const app = require('../../../src/app');
const { v4: uuidv4 } = require('uuid');

const request = supertest(app);

// Helper to clean database
async function cleanDatabase() {
  // Clear all tables in reverse order to respect foreign key constraints
  await sequelize.query('TRUNCATE TABLE rsvps CASCADE');
  await sequelize.query('TRUNCATE TABLE guests CASCADE');
  await sequelize.query('TRUNCATE TABLE events CASCADE');
  await sequelize.query('TRUNCATE TABLE organizations CASCADE');
  await sequelize.query('TRUNCATE TABLE users CASCADE');
}

// Mock authentication token
const MOCK_TOKEN = 'mock-token';

// Test data generators
function generateOrganization() {
  return {
    name: `Test Org ${uuidv4().substring(0, 8)}`,
    slug: `test-org-${Date.now()}`,
    email: `org-${Date.now()}@example.com`,
    phone: '+1234567890',
    website: 'https://example.com',
    isActive: true
  };
}

function generateEvent(organizationId) {
  return {
    title: `Test Event ${uuidv4().substring(0, 8)}`,
    slug: `test-event-${Date.now()}`,
    eventType: 'wedding',
    organizationId,
    startDate: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
    endDate: new Date(Date.now() + 172800000).toISOString(), // Day after tomorrow
    timezone: 'UTC',
    visibility: 'public'
  };
}

function generateGuest(eventId) {
  return {
    eventId,
    firstName: `Test`,
    lastName: `Guest ${uuidv4().substring(0, 8)}`,
    email: `guest-${Date.now()}@example.com`,
    allowedPlusOnes: 2
  };
}

function generateRSVP(guestId, eventId) {
  return {
    guestId,
    eventId,
    status: 'attending',
    plusOneCount: 1,
    mealPreferences: {
      main: 'chicken',
      dessert: 'cake'
    },
    dietaryRestrictions: ['Gluten-free']
  };
}

// Auth header helper
function authHeader() {
  return { Authorization: `Bearer ${MOCK_TOKEN}` };
}

module.exports = {
  request,
  cleanDatabase,
  authHeader,
  generateOrganization,
  generateEvent,
  generateGuest,
  generateRSVP,
  MOCK_TOKEN
};