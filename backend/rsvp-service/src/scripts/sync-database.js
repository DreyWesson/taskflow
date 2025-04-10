// // /**
// //  * Database synchronization script
// //  * 
// //  * This script synchronizes the Sequelize models with the database.
// //  * It can be used to initialize the database schema.
// //  * 
// //  * WARNING: Using {force: true} will drop tables if they exist!
// //  * Only use this in development or when you want to reset the database.
// //  */

// // const { sequelize } = require('../models');
// // const logger = require('../utils/logger');

// // // Import models to ensure they're registered with Sequelize
// // const {
// //   Organization,
// //   User,
// //   StaffPreference,
// //   Event,
// //   Guest,
// //   RSVP,
// //   EventImage,
// //   ScheduleItem,
// //   EventSection,
// //   FormConfig,
// //   QRCode,
// //   Attire,
// //   CheckIn,
// //   RegistryItem,
// // } = require('../models');

// // async function syncDatabase() {
// //   try {
// //     logger.info('Starting database synchronization...');
    
// //     // Sync all models with the database
// //     // Force: true will drop tables if they exist
// //     await sequelize.sync({ force: true });
    
// //     logger.info('Database synchronized successfully');
    
// //     // Create a test organization
// //     logger.info('Creating a test organization...');
// //     const testOrg = await Organization.create({
// //       name: 'Test Organization',
// //       slug: 'test-org',
// //       email: 'org@example.com',
// //       phone: '+1234567890',
// //       website: 'https://example.com',
// //       isActive: true,
// //     });
    
// //     logger.info(`Test organization created with ID: ${testOrg.id}`);
    
// //     // Create a test user
// //     logger.info('Creating a test user...');
// //     const testUser = await User.create({
// //       organizationId: testOrg.id,
// //       email: 'admin@example.com',
// //       passwordHash: 'test-password-hash', // In production, use proper password hashing
// //       firstName: 'Test',
// //       lastName: 'Admin',
// //       role: 'admin',
// //       status: 'active',
// //     });
    
// //     logger.info(`Test user created with ID: ${testUser.id}`);
    
// //     // Create a test event
// //     logger.info('Creating a test event...');
// //     const testEvent = await Event.create({
// //       organizationId: testOrg.id,
// //       title: 'Test Wedding Event',
// //       slug: 'test-wedding-event',
// //       eventType: 'Wedding',
// //       description: 'A test wedding event',
// //       themeColor: '#6d28d9',
// //       startDate: new Date(2025, 3, 25), // April 25, 2025
// //       endDate: new Date(2025, 3, 27),   // April 27, 2025
// //       timezone: 'Africa/Lagos',
// //       isActive: true,
// //       status: 'published',
// //       visibility: 'public',
// //     });
    
// //     logger.info(`Test event created with ID: ${testEvent.id}`);
    
// //     // Create test schedule items
// //     logger.info('Creating test schedule items...');
// //     const scheduleItems = await Promise.all([
// //       ScheduleItem.create({
// //         eventId: testEvent.id,
// //         title: 'Welcome Dinner',
// //         date: new Date(2025, 3, 25),
// //         formattedDate: 'Friday, April 25, 2025',
// //         startTime: '19:00',
// //         endTime: '22:00',
// //         description: 'Welcome dinner for guests',
// //         locationName: 'Beachfront Restaurant',
// //         locationAddress: 'Ocean Drive, Victoria Island, Lagos',
// //         order: 1,
// //       }),
// //       ScheduleItem.create({
// //         eventId: testEvent.id,
// //         title: 'Wedding Ceremony',
// //         date: new Date(2025, 3, 26),
// //         formattedDate: 'Saturday, April 26, 2025',
// //         startTime: '10:00',
// //         endTime: '12:00',
// //         description: 'Wedding ceremony',
// //         locationName: 'St. Paul\'s Cathedral',
// //         locationAddress: 'Cathedral Drive, Lagos',
// //         order: 2,
// //       }),
// //       ScheduleItem.create({
// //         eventId: testEvent.id,
// //         title: 'Reception',
// //         date: new Date(2025, 3, 26),
// //         formattedDate: 'Saturday, April 26, 2025',
// //         startTime: '14:00',
// //         endTime: '22:00',
// //         description: 'Wedding reception',
// //         locationName: 'Grand Ballroom',
// //         locationAddress: 'Eko Hotel & Suites, Victoria Island, Lagos',
// //         order: 3,
// //       }),
// //     ]);
    
// //     logger.info(`Created ${scheduleItems.length} test schedule items`);
    
// //     // Create a test guest
// //     logger.info('Creating test guests...');
// //     const primaryGuest = await Guest.create({
// //       eventId: testEvent.id,
// //       firstName: 'John',
// //       lastName: 'Doe',
// //       email: 'john.doe@example.com',
// //       phone: '+1234567890',
// //       invitationCode: 'INVITED123',
// //       allowedPlusOnes: 1,
// //       invitationStatus: 'sent',
// //       invitationSentAt: new Date(),
// //       type: 'primary',
// //       coupleConnection: 'groom',
// //       relationshipCategory: 'friend',
// //     });
    
// //     // Create a plus-one guest
// //     const plusOneGuest = await Guest.create({
// //       eventId: testEvent.id,
// //       firstName: 'Jane',
// //       lastName: 'Smith',
// //       email: 'jane.smith@example.com',
// //       phone: '+0987654321',
// //       invitationCode: 'PLUSONE123',
// //       allowedPlusOnes: 0,
// //       invitationStatus: 'sent',
// //       invitationSentAt: new Date(),
// //       type: 'plus_one',
// //       primaryGuestId: primaryGuest.id,
// //     });
    
// //     logger.info(`Created test guests with IDs: ${primaryGuest.id}, ${plusOneGuest.id}`);
    
// //     // Create RSVPs for guests
// //     logger.info('Creating test RSVPs...');
// //     const primaryRsvp = await RSVP.create({
// //       guestId: primaryGuest.id,
// //       eventId: testEvent.id,
// //       status: 'attending',
// //       responseDate: new Date(),
// //       plusOneCount: 1,
// //       dietaryRestrictions: 'No shellfish, please',
// //     });
    
// //     const plusOneRsvp = await RSVP.create({
// //       guestId: plusOneGuest.id,
// //       eventId: testEvent.id,
// //       status: 'attending',
// //       responseDate: new Date(),
// //     });
    
// //     logger.info(`Created test RSVPs with IDs: ${primaryRsvp.id}, ${plusOneRsvp.id}`);
    
// //     // Close the connection
// //     await sequelize.close();
// //     logger.info('Database connection closed. Sync complete!');
// //     process.exit(0);
// //   } catch (error) {
// //     logger.error('Error synchronizing database', { error });
    
// //     // Close the connection in case of error
// //     try {
// //       await sequelize.close();
// //     } catch (closeError) {
// //       logger.error('Error closing database connection', { error: closeError });
// //     }
    
// //     process.exit(1);
// //   }
// // }

// // // Run the function
// // syncDatabase();

// /**
//  * Database synchronization script
//  * 
//  * This script synchronizes the Sequelize models with the database.
//  * It can be used to initialize the database schema.
//  * 
//  * WARNING: Using {force: true} will drop tables if they exist!
//  * Only use this in development or when you want to reset the database.
//  */

// const { database } = require('../config');
// const logger = require('../utils/logger');

// // Import the original models
// const Organization = require('../models/organization');
// const Event = require('../models/event');
// const Guest = require('../models/guest');
// const RSVP = require('../models/rsvp');

// async function syncDatabase() {
//   try {
//     logger.info('Starting database synchronization...');
    
//     // Get the sequelize instance from database config
//     const { sequelize } = database;
    
//     // Sync all models with the database
//     // Force: true will drop tables if they exist
//     await sequelize.sync({ force: true });
    
//     logger.info('Database synchronized successfully');
    
//     // Create a test organization
//     logger.info('Creating a test organization...');
//     const testOrg = await Organization.create({
//       name: 'Test Organization',
//       slug: 'test-org',
//       email: 'org@example.com',
//       phone: '+1234567890',
//       website: 'https://example.com',
//       isActive: true,
//     });
    
//     logger.info(`Test organization created with ID: ${testOrg.id}`);
    
//     // Create a test event
//     logger.info('Creating a test event...');
//     const testEvent = await Event.create({
//       organizationId: testOrg.id,
//       title: 'Test Wedding Event',
//       slug: 'test-wedding-event',
//       description: 'A test wedding event',
//       startDate: new Date(2025, 3, 25), // April 25, 2025
//       endDate: new Date(2025, 3, 27),   // April 27, 2025
//       timezone: 'Africa/Lagos',
//       isActive: true,
//     });
    
//     logger.info(`Test event created with ID: ${testEvent.id}`);
    
//     // Create a test guest
//     logger.info('Creating test guests...');
//     const primaryGuest = await Guest.create({
//       eventId: testEvent.id,
//       firstName: 'John',
//       lastName: 'Doe',
//       email: 'john.doe@example.com',
//       phone: '+1234567890',
//       invitationCode: 'INVITED123',
//       allowedPlusOnes: 1,
//       invitationStatus: 'sent',
//       invitationSentAt: new Date(),
//       type: 'primary',
//     });
    
//     // Create a plus-one guest
//     const plusOneGuest = await Guest.create({
//       eventId: testEvent.id,
//       firstName: 'Jane',
//       lastName: 'Smith',
//       email: 'jane.smith@example.com',
//       phone: '+0987654321',
//       invitationCode: 'PLUSONE123',
//       allowedPlusOnes: 0,
//       invitationStatus: 'sent',
//       invitationSentAt: new Date(),
//       type: 'plus_one',
//       primaryGuestId: primaryGuest.id,
//     });
    
//     logger.info(`Created test guests with IDs: ${primaryGuest.id}, ${plusOneGuest.id}`);
    
//     // Create RSVPs for guests
//     logger.info('Creating test RSVPs...');
//     const primaryRsvp = await RSVP.create({
//       guestId: primaryGuest.id,
//       eventId: testEvent.id,
//       status: 'attending',
//       responseDate: new Date(),
//       plusOneCount: 1,
//       dietaryRestrictions: 'No shellfish, please',
//     });
    
//     const plusOneRsvp = await RSVP.create({
//       guestId: plusOneGuest.id,
//       eventId: testEvent.id,
//       status: 'attending',
//       responseDate: new Date(),
//     });
    
//     logger.info(`Created test RSVPs with IDs: ${primaryRsvp.id}, ${plusOneRsvp.id}`);
    
//     logger.info('Database seeding complete!');
    
//     // Close the connection
//     await sequelize.close();
//     logger.info('Database connection closed. Sync complete!');
//     process.exit(0);
//   } catch (error) {
//     logger.error('Error synchronizing database', { error });
    
//     // Close the connection in case of error
//     try {
//       await database.sequelize.close();
//     } catch (closeError) {
//       logger.error('Error closing database connection', { error: closeError });
//     }
    
//     process.exit(1);
//   }
// }

// // Run the function
// syncDatabase();

/**
 * Database synchronization script for enhanced models
 * 
 * This script synchronizes the enhanced Sequelize models with the database
 * and creates test data for development and testing.
 */

const { database } = require('../config');
const logger = require('../utils/logger');
const { v4: uuidv4 } = require('uuid');

// Import the enhanced models
const Organization = require('../models/organization');
const User = require('../models/user');
const StaffPreference = require('../models/staff-preference');
const Event = require('../models/event');
const Guest = require('../models/guest');
const RSVP = require('../models/rsvp');
const EventImage = require('../models/event-image');
const ScheduleItem = require('../models/schedule-item');
const EventSection = require('../models/event-section');
const FormConfig = require('../models/form-config');
const QRCode = require('../models/qr-code');
const Attire = require('../models/attire');
const CheckIn = require('../models/check-in');
const RegistryItem = require('../models/registry-item');

async function syncDatabase() {
  try {
    logger.info('Starting enhanced database synchronization...');
    
    // Get the sequelize instance from database config
    const { sequelize } = database;
    
    // Sync all models with the database
    // Force: true will drop tables if they exist
    await sequelize.sync({ force: true });
    
    logger.info('Database synchronized successfully');
    
    // Create a test organization
    logger.info('Creating a test organization...');
    const testOrg = await Organization.create({
      name: 'Test Organization',
      slug: 'test-org',
      email: 'org@example.com',
      phone: '+1234567890',
      website: 'https://example.com',
      isActive: true,
      defaultThemeSettings: {
        theme: 'light',
        accentColor: '#6d28d9',
        fontFamily: 'Cormorant Garamond, serif',
        buttonStyle: 'rounded',
        animations: true,
      },
      settings: {
        events: {
          defaultVisibility: 'private',
          enableRSVP: true,
          enableQRCodes: true,
          enableRegistry: true,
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
    
    // Create test users
    logger.info('Creating test users...');
    const adminUser = await User.create({
      organizationId: testOrg.id,
      email: 'admin@example.com',
      passwordHash: 'test-password-hash', // In production, use proper password hashing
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
    
    const staffUser = await User.create({
      organizationId: testOrg.id,
      email: 'staff@example.com',
      passwordHash: 'test-password-hash',
      firstName: 'Staff',
      lastName: 'User',
      role: 'staff',
      status: 'active',
      permissions: {
        events: ['read'],
        guests: ['read', 'update'],
        users: ['read'],
      },
    });
    
    logger.info(`Test users created with IDs: ${adminUser.id}, ${staffUser.id}`);
    
    // Create staff preferences
    logger.info('Creating staff preferences...');
    const adminPreferences = await StaffPreference.create({
      userId: adminUser.id,
      organizationId: testOrg.id,
      theme: 'dark',
      accentColor: '#8b5cf6',
      dashboardLayout: {
        widgets: ['events', 'guests', 'analytics'],
        layout: 'grid',
      },
    });
    
    const staffPreferences = await StaffPreference.create({
      userId: staffUser.id,
      organizationId: testOrg.id,
      theme: 'light',
      accentColor: '#6d28d9',
      dashboardLayout: {
        widgets: ['events', 'guests'],
        layout: 'list',
      },
    });
    
    logger.info(`Staff preferences created with IDs: ${adminPreferences.id}, ${staffPreferences.id}`);
    
    // Create a test event
    logger.info('Creating a test event...');
    const testEvent = await Event.create({
      organizationId: testOrg.id,
      title: 'Deborah & Damilare Wedding',
      slug: 'deborah-damilare-wedding',
      eventType: 'Wedding',
      description: 'Join us as we begin our forever journey together.',
      story: 'Deborah and Damilare\'s journey began three years ago when they met at a mutual friend\'s birthday celebration. What started as a casual conversation blossomed into a beautiful relationship based on mutual respect, shared values, and genuine love.',
      themeColor: '#6d28d9',
      accentColor: '#f3f4f6',
      fontFamily: 'Cormorant Garamond',
      startDate: new Date(2025, 3, 25), // April 25, 2025
      endDate: new Date(2025, 3, 27),   // April 27, 2025
      timezone: 'Africa/Lagos',
      isActive: true,
      status: 'published',
      visibility: 'public',
      rsvpDeadline: new Date(2025, 2, 26), // March 26, 2025
      settings: {
        privacy: {
          requirePassword: false,
          showGuestList: true,
        },
        rsvp: {
          allowPlusOnes: true,
          maxGuestsPerInvitation: 2,
          allowComments: true,
          showDietaryRestrictions: true,
        },
      },
    });
    
    logger.info(`Test event created with ID: ${testEvent.id}`);
    
    // Create event images
    logger.info('Creating event images...');
    const coverImage = await EventImage.create({
      eventId: testEvent.id,
      url: 'https://example.com/images/cover1.jpg',
      caption: 'Our engagement photo',
      type: 'cover',
      order: 1,
    });
    
    const galleryImage = await EventImage.create({
      eventId: testEvent.id,
      url: 'https://example.com/images/gallery1.jpg',
      caption: 'Where we first met',
      type: 'gallery',
      order: 1,
    });
    
    logger.info(`Event images created with IDs: ${coverImage.id}, ${galleryImage.id}`);
    
    // Create schedule items
    logger.info('Creating schedule items...');
    const scheduleItems = await Promise.all([
      ScheduleItem.create({
        eventId: testEvent.id,
        title: 'Welcome Dinner',
        date: new Date(2025, 3, 25),
        formattedDate: 'Friday, April 25, 2025',
        startTime: '19:00',
        endTime: '22:00',
        description: 'Welcome dinner for guests',
        locationName: 'Beachfront Restaurant',
        locationAddress: 'Ocean Drive, Victoria Island, Lagos',
        locationCoordinates: {
          latitude: 6.4281,
          longitude: 3.4219,
        },
        order: 1,
      }),
      ScheduleItem.create({
        eventId: testEvent.id,
        title: 'Wedding Ceremony',
        date: new Date(2025, 3, 26),
        formattedDate: 'Saturday, April 26, 2025',
        startTime: '10:00',
        endTime: '12:00',
        description: 'Wedding ceremony',
        locationName: 'St. Paul\'s Cathedral',
        locationAddress: 'Cathedral Drive, Lagos',
        locationCoordinates: {
          latitude: 6.4350,
          longitude: 3.4300,
        },
        order: 2,
      }),
      ScheduleItem.create({
        eventId: testEvent.id,
        title: 'Reception',
        date: new Date(2025, 3, 26),
        formattedDate: 'Saturday, April 26, 2025',
        startTime: '14:00',
        endTime: '22:00',
        description: 'Wedding reception',
        locationName: 'Grand Ballroom',
        locationAddress: 'Eko Hotel & Suites, Victoria Island, Lagos',
        locationCoordinates: {
          latitude: 6.4330,
          longitude: 3.4250,
        },
        order: 3,
      }),
      ScheduleItem.create({
        eventId: testEvent.id,
        title: 'Post-Wedding Brunch',
        date: new Date(2025, 3, 27),
        formattedDate: 'Sunday, April 27, 2025',
        startTime: '11:00',
        endTime: '14:00',
        description: 'Post-wedding brunch',
        locationName: 'Hotel Restaurant',
        locationAddress: 'Eko Hotel & Suites, Victoria Island, Lagos',
        locationCoordinates: {
          latitude: 6.4330,
          longitude: 3.4250,
        },
        order: 4,
      }),
    ]);
    
    logger.info(`Created ${scheduleItems.length} schedule items`);
    
    // Create event sections
    logger.info('Creating event sections...');
    const sections = await Promise.all([
      EventSection.create({
        eventId: testEvent.id,
        type: 'accommodations',
        title: 'Hotels',
        description: 'We\'ve arranged special rates at these hotels near our venues.',
        order: 1,
        isEnabled: true,
        content: {
          items: [
            {
              name: 'Radisson Blu Hotel',
              location: 'Victoria Island, Lagos',
              price: '₦65,000 per night',
              distance: '5 min to venue',
              bookingUrl: 'https://example.com/booking',
            },
            {
              name: 'Eko Hotel & Suites',
              location: 'Victoria Island, Lagos',
              price: '₦65,000 per night',
              distance: '10 min to venue',
              bookingUrl: 'https://example.com/booking',
            },
          ],
        },
      }),
      EventSection.create({
        eventId: testEvent.id,
        type: 'registry',
        title: 'Gift Registry',
        description: 'Your presence at our wedding is the greatest gift, but if you\'d like to honor us with a present, here are some suggestions.',
        order: 2,
        isEnabled: true,
        content: {
          categories: [
            {
              name: 'Kitchen Appliances',
              items: [
                'Stand Mixer (KitchenAid)',
                'Air Fryer (Ninja)',
                'Coffee Machine (Nespresso)',
              ],
            },
            {
              name: 'Home Decor',
              items: [
                'Luxury Bedding Set',
                'Art Pieces for Living Room',
                'Indoor Plants & Planters',
              ],
            },
          ],
        },
      }),
      EventSection.create({
        eventId: testEvent.id,
        type: 'faq',
        title: 'FAQ',
        description: 'Answers to frequently asked questions about our wedding',
        order: 3,
        isEnabled: true,
        content: {
          questions: [
            {
              question: 'Is there a dress code?',
              answer: 'Yes, please see the dress code information for each event day.',
            },
            {
              question: 'Can I bring a plus one?',
              answer: 'We have allocated plus ones where possible. Please check your invitation for details.',
            },
          ],
        },
      }),
    ]);
    
    logger.info(`Created ${sections.length} event sections`);
    
    // Create a form configuration
    logger.info('Creating form configuration...');
    const formConfig = await FormConfig.create({
      eventId: testEvent.id,
      version: 1,
      isActive: true,
      config: {
        steps: [
          {
            id: 'step1',
            title: 'Basic Information',
            fields: [
              {
                id: 'name',
                type: 'text',
                label: 'Your Name',
                placeholder: 'Enter your full name',
                required: true,
              },
              {
                id: 'email',
                type: 'email',
                label: 'Email Address',
                placeholder: 'Enter your email',
                required: true,
              },
              {
                id: 'attendance',
                type: 'radio',
                label: 'Will you attend?',
                options: [
                  { value: 'yes', label: 'Yes' },
                  { value: 'no', label: 'No' },
                ],
                required: true,
              },
            ],
          },
          {
            id: 'step2',
            title: 'Preferences',
            conditionalDisplay: { field: 'attendance', value: 'yes' },
            fields: [
              {
                id: 'dietaryRestrictions',
                type: 'textarea',
                label: 'Dietary Restrictions',
                placeholder: 'Please let us know if you have any allergies or dietary restrictions',
                required: false,
              },
            ],
          },
        ],
        subGuestFormTemplate: {
          fields: [
            {
              id: 'name',
              type: 'text',
              label: 'Guest Name',
              placeholder: 'Enter guest\'s name',
              required: true,
            },
          ],
        },
      },
    });
    
    logger.info(`Form configuration created with ID: ${formConfig.id}`);
    
    // Create Aso-ebi attire options
    logger.info('Creating attire options...');
    const attire = await Attire.create({
      eventId: testEvent.id,
      scheduleItemId: scheduleItems[1].id, // For the wedding ceremony
      title: 'Aso-ebi & Formal Wear',
      description: 'We\'ve selected beautiful fabrics for our celebration.',
      orderDeadline: new Date(2025, 3, 1), // April 1, 2025
      isRequired: false,
      isAsoEbi: true,
      dressCodeOptions: [
        {
          id: 'color1',
          name: 'Bride\'s Side Women',
          color: '#663399',
          description: 'Purple fabric',
        },
        {
          id: 'color2',
          name: 'Bride\'s Side Men',
          color: '#000080',
          description: 'Navy fabric',
        },
        {
          id: 'color3',
          name: 'Groom\'s Side Women',
          color: '#8B4513',
          description: 'Brown fabric',
        },
        {
          id: 'color4',
          name: 'Groom\'s Side Men',
          color: '#006400',
          description: 'Green fabric',
        },
      ],
      vendorContact: {
        name: 'Fabric Vendor',
        phone: '+2341234567890',
        email: 'vendor@example.com',
      },
    });
    
    logger.info(`Attire options created with ID: ${attire.id}`);
    
    // Create registry items
    logger.info('Creating registry items...');
    const registryItems = await Promise.all([
      RegistryItem.create({
        eventId: testEvent.id,
        type: 'gift',
        category: 'Kitchen',
        name: 'Stand Mixer',
        description: 'KitchenAid Stand Mixer - Red',
        price: 350.00,
        currency: 'USD',
        quantity: 1,
        status: 'available',
      }),
      RegistryItem.create({
        eventId: testEvent.id,
        type: 'monetary',
        name: 'Honeymoon Fund',
        description: 'Contribute to our dream honeymoon',
        targetAmount: 5000.00,
        currency: 'USD',
        status: 'available',
        paymentInfo: {
          methods: ['bank_transfer', 'paypal'],
          details: {
            bankName: 'First Bank',
            accountName: 'Deborah & Damilare Wedding',
            accountNumber: '1234567890',
          },
        },
      }),
    ]);
    
    logger.info(`Created ${registryItems.length} registry items`);
    
    // Create QR codes
    logger.info('Creating QR codes...');
    const qrCode = await QRCode.create({
      organizationId: testOrg.id,
      eventId: testEvent.id,
      scheduleItemId: scheduleItems[1].id, // For the wedding ceremony
      qrServiceReference: `qr-${uuidv4()}`,
      type: 'check-in',
      publicCode: 'EVENT-2025-04-26',
      status: 'active',
      data: {
        eventName: testEvent.title,
        scheduleName: scheduleItems[1].title,
        date: scheduleItems[1].formattedDate,
      },
      settings: {
        includeGuestName: true,
        includeEventDetails: true,
        allowMultipleScan: false,
      },
    });
    
    logger.info(`QR code created with ID: ${qrCode.id}`);
    
    // Create guests with enhanced attributes
    logger.info('Creating enhanced guests...');
    const primaryGuest = await Guest.create({
      eventId: testEvent.id,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: '+1234567890',
      invitationCode: 'INVITED123',
      allowedPlusOnes: 1,
      invitationStatus: 'sent',
      invitationSentAt: new Date(),
      type: 'primary',
      coupleConnection: 'bride',
      relationshipCategory: 'family',
      specificRelationship: 'cousin',
      group: 'Family Table 1',
      table: 'Table 5',
      ageGroup: 'adult',
      preferredContactMethod: 'email',
      isVIP: true,
      tags: ['family', 'close'],
    });
    
    // Create a plus-one guest
    const plusOneGuest = await Guest.create({
      eventId: testEvent.id,
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane.smith@example.com',
      phone: '+0987654321',
      invitationCode: 'PLUSONE123',
      allowedPlusOnes: 0,
      invitationStatus: 'sent',
      invitationSentAt: new Date(),
      type: 'plus_one',
      primaryGuestId: primaryGuest.id,
      coupleConnection: 'bride',
      relationshipCategory: 'family',
      group: 'Family Table 1',
      table: 'Table 5',
      ageGroup: 'adult',
      preferredContactMethod: 'email',
    });
    
    logger.info(`Created enhanced guests with IDs: ${primaryGuest.id}, ${plusOneGuest.id}`);
    
    // Create enhanced RSVPs
    logger.info('Creating enhanced RSVPs...');
    const primaryRsvp = await RSVP.create({
      guestId: primaryGuest.id,
      eventId: testEvent.id,
      status: 'attending',
      responseDate: new Date(),
      plusOneCount: 1,
      scheduleItems: [
        scheduleItems[0].id, // Welcome Dinner
        scheduleItems[1].id, // Wedding Ceremony
        scheduleItems[2].id, // Reception
      ],
      mealPreferences: {
        categories: ['soups', 'rice', 'meat'],
      },
      dietaryRestrictions: 'No shellfish, please',
      attireChoices: {
        selected: 'color2', // Bride's Side Men
      },
      formResponses: {
        attendance: 'yes',
        dietaryRestrictions: 'No shellfish, please',
      },
      songRequests: 'Sweet Love by Anita Baker',
      comments: 'Looking forward to celebrating with you!',
    });
    
    const plusOneRsvp = await RSVP.create({
      guestId: plusOneGuest.id,
      eventId: testEvent.id,
      status: 'attending',
      responseDate: new Date(),
      scheduleItems: [
        scheduleItems[1].id, // Wedding Ceremony
        scheduleItems[2].id, // Reception
      ],
      mealPreferences: {
        categories: ['rice', 'continental'],
      },
    });
    
    logger.info(`Created enhanced RSVPs with IDs: ${primaryRsvp.id}, ${plusOneRsvp.id}`);
    
    // Create check-in record
    logger.info('Creating check-in record...');
    const checkIn = await CheckIn.create({
      guestId: primaryGuest.id,
      eventId: testEvent.id,
      scheduleItemId: scheduleItems[0].id, // Welcome Dinner
      qrCodeId: qrCode.id,
      checkInTime: new Date(),
      checkInMethod: 'qr_scan',
      status: 'checked_in',
      performedBy: adminUser.id,
      performedByName: 'Admin User',
      location: {
        name: 'Entrance',
        coordinates: {
          latitude: 6.4281,
          longitude: 3.4219,
        },
      },
    });
    
    logger.info(`Check-in record created with ID: ${checkIn.id}`);
    
    logger.info('Enhanced database seeding complete!');
    
    // Close the connection
    await sequelize.close();
    logger.info('Database connection closed. Sync complete!');
    process.exit(0);
  } catch (error) {
    logger.error('Error synchronizing database', { error });
    
    // Close the connection in case of error
    try {
      await database.sequelize.close();
    } catch (closeError) {
      logger.error('Error closing database connection', { error: closeError });
    }
    
    process.exit(1);
  }
}

// Run the function
syncDatabase();