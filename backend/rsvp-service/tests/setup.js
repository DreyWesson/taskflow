// // // tests/setup.js - Combined setup for all tests
// // const { sequelize } = require('../src/models');
// // const logger = require('../src/utils/logger');

// // // Set test environment variables if not already set
// // if (!process.env.NODE_ENV) {
// //   process.env.NODE_ENV = 'test';
// // }
// // if (!process.env.DB_NAME) {
// //   process.env.DB_NAME = 'rsvp_service_test';
// // }

// // // Setup function for database initialization - only used for integration tests
// // const setupDatabase = async () => {
// //   if (process.env.JEST_WORKER_ID && process.env.JEST_WORKER_ID !== 'integration') {
// //     // Skip for unit tests
// //     return;
// //   }
  
// //   try {
// //     // Silence the logger during tests
// //     jest.spyOn(logger, 'info').mockImplementation(() => {});
// //     jest.spyOn(logger, 'error').mockImplementation(() => {});
// //     jest.spyOn(logger, 'warn').mockImplementation(() => {});
// //     jest.spyOn(logger, 'debug').mockImplementation(() => {});
    
// //     await sequelize.authenticate();
// //     console.log('Database connection established.');
    
// //     // Sync the database with force: true to clear all tables
// //     await sequelize.sync({ force: true });
// //     console.log('Database synchronized.');
// //   } catch (error) {
// //     console.error('Unable to set up database for testing:', error);
// //     throw error;
// //   }
// // };

// // // For integration tests, this gets called by Jest's globalSetup
// // module.exports = setupDatabase;

// // // For both test types, these hooks run for each test file
// // beforeAll(async () => {
// //   // For unit tests, mock dependencies
// //   if (process.env.JEST_WORKER_ID && process.env.JEST_WORKER_ID !== 'integration') {
// //     // Mock code for unit tests would go here
// //   } else {
// //     // Integration test setup if needed
// //   }
// // });

// // // Global cleanup after each test
// // afterEach(async () => {
// //   // Clear all mock calls between tests
// //   jest.clearAllMocks();
// // });

// // // Global teardown after all tests
// // afterAll(async () => {
// //   // Close the database connection for integration tests
// //   if (process.env.JEST_WORKER_ID && process.env.JEST_WORKER_ID === 'integration') {
// //     await sequelize.close();
// //   }
// // });
// // tests/setup.js - Improved setup for tests
// const { sequelize } = require('../src/models');
// const logger = require('../src/utils/logger');

// // Set test environment variables if not already set
// process.env.NODE_ENV = process.env.NODE_ENV || 'test';
// process.env.DB_NAME = process.env.DB_NAME || 'rsvp_service_test';

// // Determine test type
// const isIntegrationTest = process.env.TEST_TYPE === 'integration';

// // Setup function for database initialization
// const setupDatabase = async () => {
//   try {
//     // Silence the logger during tests
//     jest.spyOn(logger, 'info').mockImplementation(() => {});
//     jest.spyOn(logger, 'error').mockImplementation(() => {});
//     jest.spyOn(logger, 'warn').mockImplementation(() => {});
//     jest.spyOn(logger, 'debug').mockImplementation(() => {});

//     // For integration tests, authenticate and sync
//     if (isIntegrationTest) {
//       await sequelize.authenticate();
//       console.log('Database connection established.');
      
//       // Sync the database with force: true to clear all tables
//       await sequelize.sync({ force: true });
//       console.log('Database synchronized.');
//     }
//   } catch (error) {
//     console.error('Unable to set up database for testing:', error);
//     throw error;
//   }
// };

// // Global setup
// module.exports = setupDatabase;

// // Hooks for all tests
// beforeAll(async () => {
//   // Ensure database is set up for both unit and integration tests
//   await setupDatabase();
// });

// // Global cleanup after each test
// afterEach(async () => {
//   // Clear all mock calls between tests
//   jest.clearAllMocks();
// });

// // Global teardown after all tests
// afterAll(async () => {
//   // Close the database connection for integration tests
//   if (isIntegrationTest) {
//     await sequelize.close();
//   }
// });

// // For unit tests that need database mocking
// if (!isIntegrationTest) {
//   // Mock Sequelize transaction for unit tests
//   jest.mock('../src/models', () => ({
//     sequelize: {
//       transaction: jest.fn().mockImplementation(() => ({
//         commit: jest.fn(),
//         rollback: jest.fn()
//       }))
//     }
//   }));
// }

const { sequelize } = require('../src/models');
const logger = require('../src/utils/logger');

// Set test environment variables if not already set
process.env.NODE_ENV = process.env.NODE_ENV || 'test';
process.env.DB_NAME = process.env.DB_NAME || 'rsvp_service_test';

// Determine test type
const isIntegrationTest = process.env.TEST_TYPE === 'integration';

// Setup function for database initialization
const setupDatabase = async () => {
  try {
    // Silence the logger during tests
    jest.spyOn(logger, 'info').mockImplementation(() => {});
    jest.spyOn(logger, 'error').mockImplementation(() => {});
    jest.spyOn(logger, 'warn').mockImplementation(() => {});
    jest.spyOn(logger, 'debug').mockImplementation(() => {});

    // ONLY set up the database for integration tests, NOT for unit tests
    if (isIntegrationTest) {
      await sequelize.authenticate();
      console.log('Database connection established.');
      
      // Just create the tables without dropping them
      await sequelize.sync({ force: false });
      console.log('Database synchronized.');
    }
  } catch (error) {
    console.error('Unable to set up database for testing:', error);
    
    // Only throw the error for integration tests, not unit tests
    if (isIntegrationTest) {
      throw error;
    }
  }
};

// Global setup
module.exports = setupDatabase;

// Hooks for all tests
beforeAll(async () => {
  // Ensure database is set up for integration tests only
  await setupDatabase();
});

// Global cleanup after each test
afterEach(async () => {
  // Clear all mock calls between tests
  jest.clearAllMocks();
});

// Global teardown after all tests
afterAll(async () => {
  // Close the database connection for integration tests
  if (isIntegrationTest) {
    await sequelize.close();
  }
});

// For unit tests that need database mocking
if (!isIntegrationTest) {
  // Mock Sequelize transaction for unit tests
  jest.mock('../src/models', () => ({
    sequelize: {
      transaction: jest.fn().mockImplementation(() => ({
        commit: jest.fn(),
        rollback: jest.fn()
      }))
    }
  }));
}