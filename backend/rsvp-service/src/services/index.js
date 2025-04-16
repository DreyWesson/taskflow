// /**
//  * Export all services for easy importing
//  */
// const organizationService = require('./OrganizationService');
// const eventService = require('./EventService');
// const guestService = require('./GuestService');
// const rsvpService = require('./RSVPService');

// module.exports = {
//   organizationService,
//   eventService,
//   guestService,
//   rsvpService
// };

const { organizationRepository, eventRepository, guestRepository, rsvpRepository } = require('../repositories');

const OrganizationService = require('./OrganizationService');
const EventService = require('./EventService');
const GuestService = require('./GuestService');
const RSVPService = require('./RSVPService');

module.exports = {
  organizationService: new OrganizationService(organizationRepository),
  eventService: new EventService(eventRepository),
  guestService: new GuestService(guestRepository),
  rsvpService: new RSVPService(rsvpRepository, guestRepository)
};