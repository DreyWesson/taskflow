const models = require('../../src/models');
const logger = require('../../src/utils/logger');
const createMockOrganization = require('../mockData/organization');
const createMockEvent = require('../mockData/event');
const createMockGuest = require('../mockData/guest');

async function createGuest() {
  try {
    await models.sequelize.authenticate();
    logger.info('Database connection established');

    await models.sequelize.sync({ force: true });
    logger.info('Database synchronized');

    await models.sequelize.transaction(async (transaction) => {
      // Create organization
      const mockOrg = createMockOrganization();
      const organization = await models.Organization.create(mockOrg, { transaction });
      logger.info(`Created mock organization: ${organization.name}`);

      // Create event
      const mockEvent = createMockEvent(organization.id);
      const event = await models.Event.create(mockEvent, { transaction });
      logger.info(`Created mock event: ${event.title}`);

      // Create guest
      const mockGuest = createMockGuest(event.id);
      const guest = await models.Guest.create(mockGuest, { transaction });
      logger.info(`Created mock guest: ${guest.fullName}`);

      return guest;
    });
  } catch (error) {
    logger.error('Error creating guest:', error);
    console.error('Detailed error:', error);
  } finally {
    await models.sequelize.close();
  }
}

module.exports = createGuest;