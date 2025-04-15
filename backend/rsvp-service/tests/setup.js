// jest.setup.js
const { sequelize } = require('../src/models');
const logger = require('../src/utils/logger');

// Set test environment variables if not already set
process.env.NODE_ENV = process.env.NODE_ENV || 'test';
process.env.DB_NAME = process.env.DB_NAME || 'rsvp_service_test';

// Determine test type
const isIntegrationTest = process.env.TEST_TYPE === 'integration';

// Silence the logger during tests
jest.spyOn(logger, 'info').mockImplementation(() => {});
jest.spyOn(logger, 'error').mockImplementation(() => {});
jest.spyOn(logger, 'warn').mockImplementation(() => {});
jest.spyOn(logger, 'debug').mockImplementation(() => {});

// Setup function for database initialization
const setupDatabase = async () => {
  try {
    // ONLY set up the database for integration tests
    if (isIntegrationTest) {
      await sequelize.authenticate();
      console.log('Database connection established.');
      await sequelize.sync({ force: true });
      console.log('Database synchronized.');
    }
  } catch (error) {
    console.error('Unable to set up database for testing:', error);
    // Only throw the error for integration tests
    if (isIntegrationTest) {
      throw error;
    }
  }
};

// Hooks for all tests
// beforeAll(async () => {
//   await setupDatabase();
// });
beforeAll(async () => {
  console.log(`Running in ${process.env.TEST_TYPE || 'unknown'} test mode`);
  await setupDatabase();
});

// Global cleanup after each test
// afterEach(async () => {
//   jest.clearAllMocks();
// });
let transaction;

beforeEach(async () => {
  if (isIntegrationTest) {
    // Start a transaction before each test
    transaction = await sequelize.transaction();
  }
});

afterEach(async () => {
  jest.clearAllMocks();
  if (isIntegrationTest && transaction) {
    // Roll back the transaction after each test
    await transaction.rollback();
    transaction = null;
  }
});

// Global teardown after all tests
afterAll(async () => {
  if (isIntegrationTest) {
    await sequelize.close();
  }
});