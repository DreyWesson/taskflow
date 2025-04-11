const { sequelize } = require('../src/models');

// Global setup
beforeAll(async () => {
  // Sync database before tests (force: true will drop tables and recreate them)
  await sequelize.sync({ force: true });
});

// Global teardown
afterAll(async () => {
  // Close database connection after all tests
  await sequelize.close();
});

// Reset database between tests
afterEach(async () => {
  // Clean up all tables between tests
  const tableNames = Object.keys(sequelize.models);
  for (const model of tableNames) {
    await sequelize.models[model].destroy({ truncate: { cascade: true } });
  }
});