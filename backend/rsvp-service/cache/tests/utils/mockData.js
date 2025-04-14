/**
 * Mock data helpers for testing
 */
const { v4: uuidv4 } = require('uuid');

/**
 * Create mock data for testing
 */
const mockData = {
  /**
   * Generate a valid organization object
   * @param {Object} overrides - Properties to override default values
   * @returns {Object} Organization data
   */
  createOrganization(overrides = {}) {
    const timestamp = Date.now();
    return {
      name: `Test Organization ${timestamp}`,
      slug: `test-org-${timestamp}`,
      email: `test-${timestamp}@example.org`,
      phone: '+1234567890',
      website: 'https://example.org',
      logoUrl: 'https://example.org/logo.png',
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
        dashboard: {
          analyticsEnabled: true,
          defaultReportsPeriod: '30d',
        },
        communications: {
          enableWhatsApp: false,
          enableSMS: false,
        },
      },
      plan: 'free',
      ...overrides
    };
  },

  /**
   * Generate a valid event object
   * @param {string} organizationId - Organization ID
   * @param {Object} overrides - Properties to override default values
   * @returns {Object} Event data
   */
  createEvent(organizationId, overrides = {}) {
    const timestamp = Date.now();
    return {
      organizationId,
      title: `Test Event ${timestamp}`,
      slug: `test-event-${timestamp}`,
      eventType: 'Conference',
      description: 'This is a test event',
      themeColor: '#6d28d9',
      accentColor: '#f3f4f6',
      fontFamily: 'Inter, sans-serif',
      startDate: new Date(Date.now() + 86400000), // Tomorrow
      endDate: new Date(Date.now() + 172800000), // Day after tomorrow
      timezone: 'UTC',
      status: 'draft',
      visibility: 'private',
      rsvpDeadline: new Date(Date.now() + 43200000), // 12 hours from now
      settings: {
        rsvp: {
          allowPlusOnes: true,
          maxGuestsPerInvitation: 2,
        },
      },
      ...overrides
    };
  },

  /**
   * Generate a valid guest object
   * @param {string} eventId - Event ID
   * @param {Object} overrides - Properties to override default values
   * @returns {Object} Guest data
   */
  createGuest(eventId, overrides = {}) {
    const timestamp = Date.now();
    return {
      eventId,
      firstName: 'Test',
      lastName: `Guest ${timestamp}`,
      fullName: `Test Guest ${timestamp}`,
      email: `guest-${timestamp}@example.org`,
      phone: '+1234567890',
      invitationCode: `TEST${timestamp.toString(36).substr(-6).toUpperCase()}`,
      allowedPlusOnes: 1,
      invitationStatus: 'sent',
      invitationSentAt: new Date(),
      type: 'primary',
      relationshipCategory: 'colleague',
      specificRelationship: '',
      group: '',
      table: '',
      ageGroup: 'adult',
      preferredContactMethod: 'email',
      notes: '',
      tags: [],
      isVIP: false,
      ...overrides
    };
  },

  /**
   * Generate a valid RSVP object
   * @param {string} guestId - Guest ID
   * @param {string} eventId - Event ID
   * @param {Object} overrides - Properties to override default values
   * @returns {Object} RSVP data
   */
  createRSVP(guestId, eventId, overrides = {}) {
    return {
      guestId,
      eventId,
      status: 'attending',
      responseDate: new Date(),
      plusOneCount: 0,
      scheduleItems: [],
      mealPreferences: {},
      dietaryRestrictions: [],
      comments: 'Looking forward to the event!',
      songRequests: [],
      notificationSettings: {
        email: true,
        sms: false
      },
      ...overrides
    };
  },

  /**
   * Generate a valid schedule item
   * @param {string} eventId - Event ID
   * @param {Object} overrides - Properties to override default values
   * @returns {Object} Schedule item data
   */
  createScheduleItem(eventId, overrides = {}) {
    const timestamp = Date.now();
    return {
      eventId,
      title: `Test Schedule Item ${timestamp}`,
      date: new Date(Date.now() + 86400000), // Tomorrow
      formattedDate: new Date(Date.now() + 86400000).toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }),
      startTime: '10:00',
      endTime: '12:00',
      description: 'Test schedule item description',
      locationName: 'Test Venue',
      locationAddress: '123 Test Street, Test City',
      order: 1,
      ...overrides
    };
  },

  /**
   * Generate a valid user object
   * @param {string} organizationId - Organization ID
   * @param {Object} overrides - Properties to override default values
   * @returns {Object} User data
   */
  createUser(organizationId, overrides = {}) {
    const timestamp = Date.now();
    return {
      organizationId,
      email: `user-${timestamp}@example.org`,
      passwordHash: 'test-password-hash',
      firstName: 'Test',
      lastName: `User ${timestamp}`,
      role: 'staff',
      status: 'active',
      permissions: {
        events: ['read'],
        guests: ['read', 'update'],
        users: ['read'],
      },
      ...overrides
    };
  },

  /**
   * Utility for generating random test data
   */
  random: {
    uuid() {
      return uuidv4();
    },
    
    email() {
      return `test-${Date.now()}@example.org`;
    },
    
    name() {
      const names = ['John', 'Jane', 'Alice', 'Bob', 'Charlie', 'David', 'Emma', 'Frank'];
      return names[Math.floor(Math.random() * names.length)];
    },
    
    phone() {
      return `+1${Math.floor(1000000000 + Math.random() * 9000000000)}`;
    },
    
    invitationCode() {
      const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      let result = '';
      for (let i = 0; i < 6; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      return result;
    }
  }
};

module.exports = mockData;