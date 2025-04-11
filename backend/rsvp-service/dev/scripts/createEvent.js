const models = require('../../src/models');
const logger = require('../../src/utils/logger');
const createMockOrganization = require('../mockData/organization');
const createMockEvent = require('../mockData/event');

async function createEvent() {
  try {
    await models.sequelize.authenticate();
    logger.info('Database connection established');

    await models.sequelize.sync({ force: true });
    logger.info('Database synchronized');

    await models.sequelize.transaction(async (transaction) => {
      // Create organization first
      const mockOrg = createMockOrganization();
      const organization = await models.Organization.create(mockOrg, { transaction });
      logger.info(`Created mock organization: ${organization.name}`);

      // Create event using the organization ID
      const mockEvent = createMockEvent(organization.id);
      const event = await models.Event.create(mockEvent, { transaction });
      logger.info(`Created mock event: ${event.title}`);

      return event;
    });
  } catch (error) {
    logger.error('Error creating event:', error);
    console.error('Detailed error:', error);
  } finally {
    await models.sequelize.close();
  }
}

module.exports = createEvent;