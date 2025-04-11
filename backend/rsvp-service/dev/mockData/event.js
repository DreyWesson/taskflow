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
    maxPlusOnesPerGuest: 2
  },
  status: 'published',
  visibility: 'public'
});

module.exports = createMockEvent;