const { v4: uuidv4 } = require('uuid');

const createMockScheduleItem = (eventId) => ({
  id: uuidv4(),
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
});

module.exports = createMockScheduleItem;