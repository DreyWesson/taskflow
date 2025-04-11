const { v4: uuidv4 } = require('uuid');

const createMockGuest = (eventId) => ({
  id: uuidv4(),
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
});

module.exports = createMockGuest;