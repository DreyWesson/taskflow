// // startDev();
// /**
//  * Development script to run the API with mock data
//  */
// const app = require('./src/app');
// const models = require('./src/models');
// const { sequelize } = models;
// const logger = require('./src/utils/logger');
// const { v4: uuidv4 } = require('uuid');

// // Set environment to development
// process.env.NODE_ENV = 'development';

// // Generate UUIDs to use consistently across models
// const orgId = uuidv4();
// const eventId = uuidv4();
// const guestId = uuidv4();
// const rsvpId = uuidv4();
// const scheduleItemId = uuidv4();

// // Mock organization data
// const mockOrg = {
//   id: orgId,
//   name: 'Acme Events',
//   slug: 'acme-events',
//   email: 'info@acmeevents.com',
//   phone: '+23480123456789',
//   website: 'https://acmeevents.com',
//   logoUrl: 'https://example.com/logo.png',
//   isActive: true,
//   defaultThemeSettings: {
//     primaryColor: '#3f51b5',
//     secondaryColor: '#f50057',
//     fontFamily: 'Roboto'
//   },
//   settings: {
//     emailNotifications: true,
//     language: 'en'
//   },
//   plan: 'premium',
//   planLimits: {
//     maxEvents: 10,
//     maxGuestsPerEvent: 500
//   }
// };

// // Mock event data
// const mockEvent = {
//   id: eventId,
//   organizationId: orgId,
//   title: 'John & Sarah Wedding',
//   slug: 'john-sarah-wedding',
//   eventType: 'wedding',
//   description: 'Join us for our special day',
//   location: {
//     name: 'Transcorp Hilton',
//     address: '1 Aguiyi Ironsi St, Maitama, Abuja',
//     coordinates: {
//       latitude: 9.081999,
//       longitude: 7.493500
//     }
//   },
//   themeColor: '#3f51b5',
//   accentColor: '#f50057',
//   fontFamily: 'Roboto',
//   startDate: new Date('2025-06-15T16:00:00Z'),
//   endDate: new Date('2025-06-15T22:00:00Z'),
//   timezone: 'Africa/Lagos',
//   rsvpDeadline: new Date('2025-06-01T23:59:59Z'),
//   settings: {
//     allowPlusOnes: true,
//     maxPlusOnesPerGuest: 2
//   },
//   status: 'published',
//   visibility: 'public'
// };

// // Mock schedule item data
// const mockScheduleItem = {
//   id: scheduleItemId,
//   eventId: eventId,
//   title: 'Wedding Ceremony',
//   date: new Date('2025-06-15T16:00:00Z'),
//   startTime: '16:00',
//   endTime: '18:00',
//   description: 'The main wedding ceremony',
//   locationName: 'Transcorp Hilton - Grand Ballroom',
//   locationAddress: '1 Aguiyi Ironsi St, Maitama, Abuja',
//   locationCoordinates: {
//     latitude: 9.081999,
//     longitude: 7.493500
//   },
//   order: 1
// };

// // Mock guest data
// const mockGuest = {
//   id: guestId,
//   eventId: eventId,
//   firstName: 'James',
//   lastName: 'Smith',
//   fullName: 'James Smith',
//   email: 'james.smith@example.com',
//   phone: '+23480987654321',
//   invitationCode: 'ABCDEF',
//   relationshipCategory: 'Friend',
//   specificRelationship: 'Friend of Groom',
//   group: 'Groom Friends',
//   table: 'Table 3',
//   type: 'primary',
//   allowedPlusOnes: 1,
//   invitationStatus: 'sent',
//   invitationSentAt: new Date('2025-05-15T10:00:00Z')
// };

// // Mock RSVP data
// const mockRsvp = {
//   id: rsvpId,
//   guestId: guestId,
//   eventId: eventId,
//   status: 'attending',
//   responseDate: new Date('2025-05-20T14:30:00Z'),
//   plusOneCount: 1,
//   mealPreferences: {
//     main: 'Beef',
//     dessert: 'Cake'
//   },
//   dietaryRestrictions: ['No Pork'],
//   comments: 'Looking forward to it!',
//   songRequests: ['Afrobeats', 'Hip Hop'],
//   scheduleItems: [
//     {
//       id: scheduleItemId,
//       attending: true
//     }
//   ],
//   formResponses: {
//     transport: 'Yes, I need transport',
//     accommodation: 'No, I have accommodation'
//   }
// };

// // Start the server and initialize mock data
// async function startDev() {
//   try {
//     const PORT = process.env.PORT || 3000;

//     // Test database connection
//     await sequelize.authenticate();
//     logger.info('Database connection established successfully');

//     // Sync models with database (force: true will drop tables if they exist)
//     await sequelize.sync({ force: true });
//     logger.info('Database synchronized');

//     // Create mock data with proper transaction handling
//     await sequelize.transaction(async (transaction) => {
//       // Create organization
//       const organization = await models.Organization.create(mockOrg, { transaction });
//       logger.info(`Created mock organization: ${organization.name}`);

//       // Create event
//       const event = await models.Event.create(mockEvent, { transaction });
//       logger.info(`Created mock event: ${event.title}`);

//       // Create schedule item
//       const scheduleItem = await models.ScheduleItem.create(mockScheduleItem, { transaction });
//       logger.info(`Created mock schedule item: ${scheduleItem.title}`);

//       // Create guest
//       const guest = await models.Guest.create(mockGuest, { transaction });
//       logger.info(`Created mock guest: ${guest.fullName}`);

//       // Create RSVP
//       const rsvp = await models.RSVP.create(mockRsvp, { transaction });
//       logger.info(`Created mock RSVP for guest: ${guest.fullName}`);

//       // Create form config
//       const formConfig = await models.FormConfig.create({
//         id: uuidv4(),
//         eventId: eventId,
//         version: 1,
//         isActive: true
//       }, { transaction });
//       logger.info(`Created mock form config`);

//       // Create event section
//       const eventSection = await models.EventSection.create({
//         id: uuidv4(),
//         eventId: eventId,
//         type: 'faq',
//         title: 'Frequently Asked Questions',
//         description: 'Common questions about our wedding',
//         order: 1,
//         isEnabled: true,
//         content: {
//           items: [
//             {
//               question: 'What should I wear?',
//               answer: 'Semi-formal attire is recommended.'
//             },
//             {
//               question: 'Is parking available?',
//               answer: 'Yes, complimentary valet parking is available.'
//             }
//           ]
//         }
//       }, { transaction });
//       logger.info(`Created mock event section: ${eventSection.title}`);
//     });

//     // Start the server
//     app.listen(PORT, () => {
//       logger.info(`Server running on port ${PORT}`);
//       logger.info(`Swagger UI available at http://localhost:${PORT}/api-docs`);
//       logger.info('Use "mock-token" as the bearer token to authenticate');
//     });
//   } catch (error) {
//     logger.error('Error starting development server:', error);
//     process.exit(1);
//   }
// }

// // Run the function
// startDev();

/**
 * Development script to run the API with mock data
 */
const app = require('./src/app');
const models = require('./src/models');
const { sequelize } = models;
const logger = require('./src/utils/logger');
const { v4: uuidv4 } = require('uuid');

// Set environment to development
process.env.NODE_ENV = 'development';

// Log available models for debugging
console.log('Available models:', Object.keys(models));

// Generate UUIDs to use consistently across models
const orgId = uuidv4();
const eventId = uuidv4();
const guestId = uuidv4();
const rsvpId = uuidv4();
const scheduleItemId = uuidv4();

// Mock organization data
const mockOrg = {
  id: orgId,
  name: 'Acme Events',
  slug: 'acme-events',
  email: 'info@acmeevents.com',
  phone: '+23480123456789',
  website: 'https://acmeevents.com',
  logoUrl: 'https://example.com/logo.png',
  isActive: true,
  defaultThemeSettings: {
    primaryColor: '#3f51b5',
    secondaryColor: '#f50057',
    fontFamily: 'Roboto'
  },
  settings: {
    emailNotifications: true,
    language: 'en'
  },
  plan: 'premium',
  planLimits: {
    maxEvents: 10,
    maxGuestsPerEvent: 500
  }
};

// Mock event data
const mockEvent = {
  id: eventId,
  organizationId: orgId,
  title: 'John & Sarah Wedding',
  slug: 'john-sarah-wedding',
  eventType: 'wedding',
  description: 'Join us for our special day',
  // Now we can use a JSON object since we changed the data type in the model
  location: {
    name: 'Transcorp Hilton',
    address: '1 Aguiyi Ironsi St, Maitama, Abuja',
    googleMapsUrl: 'https://goo.gl/maps/example123',
    coordinates: {
      latitude: 9.081999,
      longitude: 7.493500
    }
  },
  themeColor: '#3f51b5',
  accentColor: '#f50057',
  fontFamily: 'Roboto',
  startDate: new Date('2025-06-15T16:00:00Z'),
  endDate: new Date('2025-06-15T22:00:00Z'),
  timezone: 'Africa/Lagos',
  rsvpDeadline: new Date('2025-06-01T23:59:59Z'),
  settings: {
    allowPlusOnes: true,
    maxPlusOnesPerGuest: 2
  },
  status: 'published',
  visibility: 'public'
};

// Mock schedule item data
const mockScheduleItem = {
  id: scheduleItemId,
  eventId: eventId,
  title: 'Wedding Ceremony',
  date: new Date('2025-06-15T16:00:00Z'),
  startTime: '16:00',
  endTime: '18:00',
  description: 'The main wedding ceremony',
  locationName: 'Transcorp Hilton - Grand Ballroom',
  locationAddress: '1 Aguiyi Ironsi St, Maitama, Abuja',
  locationCoordinates: {
    latitude: 9.081999,
    longitude: 7.493500
  },
  order: 1
};

// Mock guest data
const mockGuest = {
  id: guestId,
  eventId: eventId,
  firstName: 'James',
  lastName: 'Smith',
  fullName: 'James Smith',
  email: 'james.smith@example.com',
  phone: '+23480987654321',
  invitationCode: 'ABCDEF',
  relationshipCategory: 'Friend',
  specificRelationship: 'Friend of Groom',
  group: 'Groom Friends',
  table: 'Table 3',
  type: 'primary',
  allowedPlusOnes: 1,
  invitationStatus: 'sent',
  invitationSentAt: new Date('2025-05-15T10:00:00Z')
};

// Mock RSVP data
const mockRsvp = {
  id: rsvpId,
  guestId: guestId,
  eventId: eventId,
  status: 'attending',
  responseDate: new Date('2025-05-20T14:30:00Z'),
  plusOneCount: 1,
  mealPreferences: {
    main: 'Beef',
    dessert: 'Cake'
  },
  dietaryRestrictions: ['No Pork'],
  comments: 'Looking forward to it!',
  songRequests: ['Afrobeats', 'Hip Hop'],
  scheduleItems: [
    {
      id: scheduleItemId,
      attending: true
    }
  ],
  formResponses: {
    transport: 'Yes, I need transport',
    accommodation: 'No, I have accommodation'
  }
};

// Start the server and initialize mock data
async function startDev() {
  try {
    const PORT = process.env.PORT || 3008;

    // Test database connection
    await sequelize.authenticate();
    logger.info('Database connection established successfully');

    // Sync models with database (force: true will drop tables if they exist)
    await sequelize.sync({ force: true });
    logger.info('Database synchronized');

    // Create mock data with proper transaction handling and error catching
    try {
      await sequelize.transaction(async (transaction) => {
        // Create organization
        const organization = await models.Organization.create(mockOrg, { transaction });
        logger.info(`Created mock organization: ${organization.name}`);

        // Create event
        const event = await models.Event.create(mockEvent, { transaction });
        logger.info(`Created mock event: ${event.title}`);

        // Create schedule item
        const scheduleItem = await models.ScheduleItem.create(mockScheduleItem, { transaction });
        logger.info(`Created mock schedule item: ${scheduleItem.title}`);

        // Create guest
        const guest = await models.Guest.create(mockGuest, { transaction });
        logger.info(`Created mock guest: ${guest.fullName}`);

        // Create RSVP
        const rsvp = await models.RSVP.create(mockRsvp, { transaction });
        logger.info(`Created mock RSVP for guest: ${guest.fullName}`);

        // Create form config
        const formConfig = await models.FormConfig.create({
          id: uuidv4(),
          eventId: eventId,
          version: 1,
          isActive: true
        }, { transaction });
        logger.info(`Created mock form config`);

        // Create event section
        const eventSection = await models.EventSection.create({
          id: uuidv4(),
          eventId: eventId,
          type: 'faq',
          title: 'Frequently Asked Questions',
          description: 'Common questions about our wedding',
          order: 1,
          isEnabled: true,
          content: {
            items: [
              {
                question: 'What should I wear?',
                answer: 'Semi-formal attire is recommended.'
              },
              {
                question: 'Is parking available?',
                answer: 'Yes, complimentary valet parking is available.'
              }
            ]
          }
        }, { transaction });
        logger.info(`Created mock event section: ${eventSection.title}`);
      });
    } catch (error) {
      logger.error('Error creating mock data:', error);
      console.error('Detailed creation error:', error);
      // Continue execution to start the server anyway
    }

    // Start the server
    app.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
      logger.info(`Swagger UI available at http://localhost:${PORT}/api-docs`);
      logger.info('Use "mock-token" as the bearer token to authenticate');
    });
  } catch (error) {
    logger.error('Error starting development server:', error);
    console.error('Detailed error:', error);
    process.exit(1);
  }
}

// Run the function
startDev();