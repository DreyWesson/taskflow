/**
 * Export all repositories for easy importing
 */
// const { organizationRepository }= require('./OrganizationRepository');
// const { eventRepository } = require('./EventRepository');
// const{ guestRepository} = require('./GuestRepository');
// const { rsvpRepository } = require('./RSVPRepository');

// module.exports = {
//   organizationRepository,
//   eventRepository,
//   guestRepository,
//   rsvpRepository
// };
const OrganizationRepository = require('./OrganizationRepository');
const EventRepository = require('./EventRepository');
const GuestRepository = require('./GuestRepository');
const RSVPRepository = require('./RSVPRepository');

module.exports = {
  organizationRepository: new OrganizationRepository(),
  eventRepository: new EventRepository(),
  guestRepository: new GuestRepository(),
  rsvpRepository: new RSVPRepository()
};