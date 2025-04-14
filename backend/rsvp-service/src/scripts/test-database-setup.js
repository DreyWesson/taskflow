/**
 * Test database setup script
 * 
 * Creates test data for integration tests
 */

const { sequelize } = require('../models');
const logger = require('../utils/logger');
const { v4: uuidv4 } = require('uuid');

// Import models
const Organization = require('../models/organization');
const Event = require('../models/event');
const Guest = require('../models/guest');
const RSVP = require('../models/rsvp');
const ScheduleItem = require('../models/schedule-item');
const User = require('../models/user');

/**
 * Setup the test database
 */
async function setupTestDatabase() {
  try {
    logger.info('Starting test database setup');
    
    // Sync all tables (force: true will drop tables if they exist)
    await sequelize.sync({ force: true });
    logger.info('Database schema synchronized');
    
    // Create a test organization
    const testOrg = await Organization.create({
      name: 'Test Organization',
      slug: 'test-org',
      email: 'test@example.org',
      phone: '+1234567890',
      website: 'https://example.org',
      isActive: true,
      defaultThemeSettings: {
        theme: 'light',
        accentColor: '#6d28d9',
        fontFamily: 'Inter, sans-serif',
        buttonStyle: 'rounded',
        animations: true,
      },
      settings: {
        events: {
          defaultVisibility: 'private',
          enableRSVP: true,
          enableQRCodes: true,
        },
      },
      plan: 'premium',
      planLimits: {
        maxEvents: 50,
        maxGuestsPerEvent: 500,
        maxFileStorage: 5000,
        features: ['basic', 'advanced', 'premium'],
      },
      subscriptionStatus: 'active',
    });
    logger.info(`Test organization created with ID: ${testOrg.id}`);
    
    // Create a test user
    const testUser = await User.create({
      organizationId: testOrg.id,
      email: 'admin@example.org',
      passwordHash: 'test-password-hash',
      firstName: 'Admin',
      lastName: 'User',
      role: 'admin',
      status: 'active',
      permissions: {
        events: ['create', 'read', 'update', 'delete'],
        guests: ['create', 'read', 'update', 'delete'],
        users: ['create', 'read', 'update', 'delete'],
      },
    });
    logger.info(`Test user created with ID: ${testUser.id}`);
    
    // Create a test event
    const testEvent = await Event.create({
      organizationId: testOrg.id,
      title: 'Test Event',
      slug: 'test-event',
      eventType: 'Conference',
      description: 'A test event for integration testing',
      themeColor: '#6d28d9',
      accentColor: '#f3f4f6',
      fontFamily: 'Inter, sans-serif',
      startDate: new Date(2025, 3, 25), // April 25, 2025
      endDate: new Date(2025, 3, 26), // April 26, 2025
      timezone: 'UTC',
      status: 'published',
      visibility: 'public',
      rsvpDeadline: new Date(2025, 2, 25), // March 25, 2025
      settings: {
        rsvp: {
          allowPlusOnes: true,
          maxGuestsPerInvitation: 2,
        },
      },
    });
    logger.info(`Test event created with ID: ${testEvent.id}`);
    
    // Create a test schedule item
    const testScheduleItem = await ScheduleItem.create({
      eventId: testEvent.id,
      title: 'Opening Session',
      date: new Date(2025, 3, 25), // April 25, 2025
      formattedDate: 'April 25, 2025',
      startTime: '09:00',
      endTime: '10:30',
      description: 'Opening session of the conference',
      locationName: 'Main Hall',
      locationAddress: '123 Conference St, City',
      order: 1,
    });
    logger.info(`Test schedule item created with ID: ${testScheduleItem.id}`);
    
    // Create a test guest
    const testGuest = await Guest.create({
      eventId: testEvent.id,
      firstName: 'John',
      lastName: 'Doe',
      fullName: 'John Doe',
      email: 'john.doe@example.org',
      phone: '+1234567890',
      invitationCode: 'TESTCODE',
      allowedPlusOnes: 1,
      invitationStatus: 'sent',
      invitationSentAt: new Date(),
      type: 'primary',
      relationshipCategory: 'colleague',
    });
    logger.info(`Test guest created with ID: ${testGuest.id}`);
    
    // Create a test RSVP
    const testRSVP = await RSVP.create({
      guestId: testGuest.id,
      eventId: testEvent.id,
      status: 'attending',
      responseDate: new Date(),
      plusOneCount: 1,
      comments: 'Looking forward to it!',
    });
    logger.info(`Test RSVP created with ID: ${testRSVP.id}`);
    
    // Create a plus-one guest
    const testPlusOneGuest = await Guest.create({
      eventId: testEvent.id,
      firstName: 'Jane',
      lastName: 'Smith',
      fullName: 'Jane Smith',
      email: 'jane.smith@example.org',
      invitationCode: 'PLUSONE',
      type: 'plus_one',
      primaryGuestId: testGuest.id,
      invitationStatus: 'sent',
      invitationSentAt: new Date(),
    });
    logger.info(`Test plus-one guest created with ID: ${testPlusOneGuest.id}`);
    
    // Store test data IDs in global object
    global.testData = {
      organizationId: testOrg.id,
      organizationSlug: testOrg.slug,
      userId: testUser.id,
      eventId: testEvent.id,
      eventSlug: testEvent.slug,
      scheduleItemId: testScheduleItem.id,
      guestId: testGuest.id,
      plusOneGuestId: testPlusOneGuest.id,
      rsvpId: testRSVP.id,
    };
    
    logger.info('Test database setup complete');
    logger.info('Test data:', global.testData);
    
    return global.testData;
  } catch (error) {
    logger.error('Error setting up test database:', error);
    throw error;
  }
}

// Execute if run directly
if (require.main === module) {
  setupTestDatabase()
    .then(() => {
      logger.info('Test setup completed successfully');
      if (process.env.NODE_ENV !== 'test') {
        process.exit(0);
      }
    })
    .catch(error => {
      logger.error('Test setup failed:', error);
      process.exit(1);
    });
} else {
  // Export for importing in tests
  module.exports = setupTestDatabase;
}