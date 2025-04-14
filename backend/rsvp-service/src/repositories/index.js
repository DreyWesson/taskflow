/**
 * Export all repositories for easy importing
 */
const { organizationRepository }= require('./OrganizationRepository');
const { eventRepository } = require('./EventRepository');
const{ guestRepository} = require('./GuestRepository');
const { rsvpRepository } = require('./RSVPRepository');

module.exports = {
  organizationRepository,
  eventRepository,
  guestRepository,
  rsvpRepository
};