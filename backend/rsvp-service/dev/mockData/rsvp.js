const { v4: uuidv4 } = require('uuid');

const createMockRsvp = (guestId, eventId, scheduleItemId) => ({
  id: uuidv4(),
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
});

module.exports = createMockRsvp;