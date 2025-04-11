// tests/mockData/organization.js
const { v4: uuidv4 } = require('uuid');

const createMockOrganization = () => ({
  id: uuidv4(),
  name: 'Test Organization',
  slug: 'test-organization',
  email: 'contact@testorg.com',
  phone: '+1234567890',
  website: 'https://testorg.com',
  address: {
    street: '123 Test Street',
    city: 'Test City',
    state: 'Test State',
    zipCode: '12345',
    country: 'Test Country'
  },
  logo: null,
  primaryColor: '#4285F4',
  isActive: true,
  createdAt: new Date(),
  updatedAt: new Date()
});

module.exports = createMockOrganization;

// tests/mockData/event.js
const { v4: uuidv4 } = require('uuid');

const createMockEvent = (orgId) => ({
  id: uuidv4(),
  organizationId: orgId,
  title: 'John & Sarah Wedding',
  slug: 'john-sarah-wedding',
  eventType: 'wedding',
  description: 'Join us for our special day',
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
    maxPlusOnesPerGuest: 2,
    collectMealPreferences: false,
    collectDietaryRestrictions: false,
    collectSongRequests: true
  },
  status: 'published',
  visibility: 'public',
  createdAt: new Date(),
  updatedAt: new Date()
});

// Helper function to create events with different statuses
const createMockEvents = (orgId, count = 5) => {
  const events = [];
  const statuses = ['draft', 'published', 'archived'];
  const eventTypes = ['wedding', 'birthday', 'conference', 'meetup', 'workshop'];
  const visibilities = ['public', 'private', 'password-protected'];
  
  for (let i = 0; i < count; i++) {
    const status = statuses[i % statuses.length];
    const eventType = eventTypes[i % eventTypes.length];
    const visibility = visibilities[i % visibilities.length];
    
    events.push({
      id: uuidv4(),
      organizationId: orgId,
      title: `Test Event ${i + 1}`,
      slug: `test-event-${i + 1}`,
      eventType,
      description: `Description for test event ${i + 1}`,
      location: {
        name: `Venue ${i + 1}`,
        address: `${i + 1} Test St, Test City`,
        coordinates: {
          latitude: 9.081 + (i * 0.001),
          longitude: 7.493 + (i * 0.001)
        }
      },
      themeColor: '#3f51b5',
      accentColor: '#f50057',
      fontFamily: 'Roboto',
      startDate: new Date(Date.now() + (86400000 * (i + 30))), // 30+ days in the future
      endDate: new Date(Date.now() + (86400000 * (i + 30)) + (3600000 * 6)), // 6 hours after start
      timezone: 'UTC',
      rsvpDeadline: new Date(Date.now() + (86400000 * (i + 15))), // 15+ days in the future
      settings: {
        allowPlusOnes: i % 2 === 0,
        maxPlusOnesPerGuest: i % 2 === 0 ? 2 : 0,
        collectMealPreferences: i % 3 === 0,
        collectDietaryRestrictions: i % 4 === 0
      },
      status,
      visibility,
      createdAt: new Date(),
      updatedAt: new Date()
    });
  }
  
  return events;
};

// Helper to create mock guests
const createMockGuests = (eventId, count = 10) => {
  const guests = [];
  
  for (let i = 0; i < count; i++) {
    guests.push({
      id: uuidv4(),
      eventId,
      firstName: `Guest${i + 1}`,
      lastName: `LastName${i + 1}`,
      email: `guest${i + 1}@example.com`,
      phone: `+123456789${i}`,
      group: i % 3 === 0 ? 'Family' : (i % 3 === 1 ? 'Friends' : 'Colleagues'),
      notes: i % 2 === 0 ? `Note for guest ${i + 1}` : null,
      createdAt: new Date(),
      updatedAt: new Date()
    });
  }
  
  return guests;
};

// Helper to create mock RSVPs
const createMockRSVPs = (eventId, guestIds) => {
  const statuses = ['attending', 'not_attending', 'pending'];
  
  return guestIds.map((guestId, index) => {
    const status = statuses[index % statuses.length];
    return {
      id: uuidv4(),
      eventId,
      guestId,
      status,
      plusOneCount: status === 'attending' ? (index % 3) : 0,
      mealPreference: status === 'attending' ? (index % 2 === 0 ? 'Vegetarian' : 'Standard') : null,
      dietaryRestrictions: status === 'attending' && index % 5 === 0 ? 'Gluten-free' : null,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  });
};

module.exports = {
  createMockEvent,
  createMockEvents,
  createMockGuests,
  createMockRSVPs
};