// // tests/jest.config.js
// module.exports = {
//     testEnvironment: 'node',
//     verbose: true,
//     collectCoverage: true,
//     collectCoverageFrom: [
//       'src/**/*.js',
//       '!src/models/index.js',
//       '!src/server.js',
//       '!src/config/**/*.js'
//     ],
//     coverageDirectory: 'coverage',
//     coverageReporters: ['text', 'lcov'],
//     coverageThreshold: {
//       global: {
//         branches: 80,
//         functions: 80,
//         lines: 80,
//         statements: 80
//       }
//     },
//     // Match both unit and integration tests
//     testMatch: [
//       '**/tests/unit/**/*.test.js',
//       '**/tests/integration/**/*.test.js'
//     ],
//     // Setup for specific test types
//     setupFilesAfterEnv: [
//       './setup.js'
//     ],
//     // Longer timeout for integration tests
//     testTimeout: 30000,
//     // Use Jest projects to separate unit and integration tests
//     projects: [
//       {
//         displayName: 'unit',
//         testMatch: ['**/tests/unit/**/*.test.js'],
//         setupFilesAfterEnv: ['<rootDir>/tests/setup.js']
//       },
//       {
//         displayName: 'integration',
//         testMatch: ['**/tests/integration/**/*.test.js'],
//         setupFilesAfterEnv: ['<rootDir>/tests/setup.js'],
//         globalSetup: '<rootDir>/tests/setup.js'
//       }
//     ]
//   };