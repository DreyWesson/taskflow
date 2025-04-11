// module.exports = {
//     testEnvironment: 'node',
//     testMatch: ['**/__tests__/**/*.js', '**/?(*.)+(spec|test).js'],
//     collectCoverage: true,
//     coverageDirectory: 'coverage',
//     coveragePathIgnorePatterns: ['/node_modules/', '/tests/'],
//     verbose: true,
//     forceExit: true,
//     clearMocks: true,
//     resetMocks: true,
//     restoreMocks: true,
//     setupFilesAfterEnv: ['./tests/setup.js']
//   };
// jest.config.js
module.exports = {
    testEnvironment: 'node',
    setupFilesAfterEnv: ['./tests/setup.js'],
    testMatch: ['**/__tests__/**/*.js', '**/*.test.js'],
    clearMocks: true,
    collectCoverage: true,
    coverageDirectory: 'coverage',
    coverageReporters: ['text', 'lcov'],
    verbose: true,
    testTimeout: 10000 // Increase timeout if needed
  };