const { v4: uuidv4 } = require('uuid');

const createMockOrganization = () => ({
  id: uuidv4(),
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
});

module.exports = createMockOrganization;