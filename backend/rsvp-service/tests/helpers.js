const { v4: uuidv4 } = require('uuid');
const models = require('../src/models');
const createMockOrganization = require('./mockData/organization');
const { createMockEvent, createMockGuests, createMockRSVPs } = require('./mockData/event');

// Generate a mock JWT token for testing
const generateAuthToken = (userId, organizationId) => {
  // In a real app, you would use a JWT library to sign a token
  // For testing, a mock token is sufficient
  return `mock-auth-token-${userId}-${organizationId}`;
};

// Set up a test organization and return the organization data
const setupTestOrganization = async () => {
  const mockOrg = createMockOrganization();
  return await models.Organization.create(mockOrg);
};

// Set up a test event and return the event data
const setupTestEvent = async (organizationId) => {
  const mockEvent = createMockEvent(organizationId);
  return await models.Event.create(mockEvent);
};

// Set up test guests and return guest data
const setupTestGuests = async (eventId, count = 5) => {
  const mockGuests = createMockGuests(eventId, count);
  return await models.Guest.bulkCreate(mockGuests);
};

// Set up test RSVPs and return RSVP data
const setupTestRSVPs = async (eventId, guestIds) => {
  const mockRSVPs = createMockRSVPs(eventId, guestIds);
  return await models.RSVP.bulkCreate(mockRSVPs);
};

// Set up a complete test environment with organization, event, guests, and RSVPs
const setupTestEnvironment = async (guestCount = 5) => {
  const organization = await setupTestOrganization();
  const event = await setupTestEvent(organization.id);
  const guests = await setupTestGuests(event.id, guestCount);
  const guestIds = guests.map(guest => guest.id);
  const rsvps = await setupTestRSVPs(event.id, guestIds);
  
  return { organization, event, guests, rsvps };
};

module.exports = {
  generateAuthToken,
  setupTestOrganization,
  setupTestEvent,
  setupTestGuests,
  setupTestRSVPs,
  setupTestEnvironment
};