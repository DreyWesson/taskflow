const models = require('../../src/models');
const logger = require('../../src/utils/logger');
const createMockOrganization = require('../mockData/organization');
const createMockEvent = require('../mockData/event');
const createMockGuest = require('../mockData/guest');
const createMockRsvp = require('../mockData/rsvp');
const createMockScheduleItem = require('../mockData/scheduleItem');

async function createRsvp() {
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

      // Create schedule item
      const mockScheduleItem = createMockScheduleItem(event.id);
      const scheduleItem = await models.ScheduleItem.create(mockScheduleItem, { transaction });
      logger.info(`Created mock schedule item: ${scheduleItem.title}`);

      // Create guest
      const mockGuest = createMockGuest(event.id);
      const guest = await models.Guest.create(mockGuest, { transaction });
      logger.info(`Created mock guest: ${guest.fullName}`);

      // Create RSVP
      const mockRsvp = createMockRsvp(guest.id, event.id, scheduleItem.id);
      const rsvp = await models.RSVP.create(mockRsvp, { transaction });
      logger.info(`Created mock RSVP for guest: ${guest.fullName}`);

      return rsvp;
    });
  } catch (error) {
    logger.error('Error creating RSVP:', error);
    console.error('Detailed error:', error);
  } finally {
    await models.sequelize.close();
  }
}

module.exports = createRsvp;