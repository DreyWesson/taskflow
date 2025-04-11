// tests/scripts/setupTestData.js
const models = require('../../src/models');
const logger = require('../../src/utils/logger');
const createMockOrganization = require('../mockData/organization');
const { 
  createMockEvent, 
  createMockEvents, 
  createMockGuests, 
  createMockRSVPs 
} = require('../mockData/event');

/**
 * Set up comprehensive test data for events testing
 */
async function setupTestData() {
  try {
    await models.sequelize.authenticate();
    logger.info('Database connection established');
    
    // Sync database (caution: this will drop tables in development/test environment)
    await models.sequelize.sync({ force: true });
    logger.info('Database synchronized');

    await models.sequelize.transaction(async (transaction) => {
      // Create organization
      const mockOrg = createMockOrganization();
      const organization = await models.Organization.create(mockOrg, { transaction });
      logger.info(`Created mock organization: ${organization.name}`);

      // Create a main event
      const mockEvent = createMockEvent(organization.id);
      const event = await models.Event.create(mockEvent, { transaction });
      logger.info(`Created main mock event: ${event.title}`);

      // Create multiple events with different statuses
      const mockEvents = createMockEvents(organization.id, 10);
      const events = await models.Event.bulkCreate(mockEvents, { transaction });
      logger.info(`Created ${events.length} additional mock events`);

      // Create guests for the main event
      const mockGuests = createMockGuests(event.id, 15);
      const guests = await models.Guest.bulkCreate(mockGuests, { transaction });
      logger.info(`Created ${guests.length} mock guests`);

      // Create RSVPs for the guests
      const guestIds = guests.map(guest => guest.id);
      const mockRSVPs = createMockRSVPs(event.id, guestIds);
      const rsvps = await models.RSVP.bulkCreate(mockRSVPs, { transaction });
      logger.info(`Created ${rsvps.length} mock RSVPs`);

      // Also create some guests and RSVPs for additional events
      for (let i = 0; i < 3; i++) {
        const additionalEvent = events[i];
        const additionalGuests = createMockGuests(additionalEvent.id, 5);
        const createdGuests = await models.Guest.bulkCreate(additionalGuests, { transaction });
        
        const additionalGuestIds = createdGuests.map(guest => guest.id);
        const additionalRSVPs = createMockRSVPs(additionalEvent.id, additionalGuestIds);
        await models.RSVP.bulkCreate(additionalRSVPs, { transaction });
        
        logger.info(`Created guests and RSVPs for additional event: ${additionalEvent.title}`);
      }

      // Create schedule items for the main event
      const scheduleItems = [
        {
          eventId: event.id,
          title: 'Wedding Ceremony',
          description: 'Exchange of vows and rings',
          startTime: new Date('2025-06-15T16:00:00Z'),
          endTime: new Date('2025-06-15T17:00:00Z'),
          location: 'Main Hall',
          order: 1
        },
        {
          eventId: event.id,
          title: 'Cocktail Hour',
          description: 'Drinks and appetizers',
          startTime: new Date('2025-06-15T17:00:00Z'),
          endTime: new Date('2025-06-15T18:00:00Z'),
          location: 'Garden',
          order: 2
        },
        {
          eventId: event.id,
          title: 'Reception',
          description: 'Dinner and dancing',
          startTime: new Date('2025-06-15T18:00:00Z'),
          endTime: new Date('2025-06-15T22:00:00Z'),
          location: 'Grand Ballroom',
          order: 3
        }
      ];
      
      if (models.ScheduleItem) {
        await models.ScheduleItem.bulkCreate(scheduleItems, { transaction });
        logger.info(`Created schedule items for main event`);
      }

      logger.info('Test data setup complete!');
      return { organization, event, events, guests, rsvps };
    });
  } catch (error) {
    logger.error('Error setting up test data:', error);
    console.error('Detailed error:', error);
    throw error;
  } finally {
    await models.sequelize.close();
    logger.info('Database connection closed');
  }
}

// Run the script if called directly
if (require.main === module) {
  setupTestData()
    .then(() => {
      process.exit(0);
    })
    .catch((err) => {
      console.error('Failed to set up test data:', err);
      process.exit(1);
    });
}

module.exports = setupTestData;