// src/controllers/publicEventController.js
const { eventService, rsvpService, guestService } = require('../services');
const { ForbiddenError, NotFoundError } = require('../errors');

/**
 * Controller for handling public event-related requests
 */
class PublicEventController {
  /**
   * Get public event details by slug
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async getEventBySlug(req, res, next) {
    try {
      const event = await eventService.findBySlugWithDetails(req.params.eventSlug);
      
      // Check if event is public or handle password protection
      if (event.visibility === 'private') {
        throw new ForbiddenError('This event is private');
      }
      
      // If password protected, ensure password is provided in query
      if (event.visibility === 'password-protected' && 
          event.settings?.passwordProtection?.password) {
        
        const providedPassword = req.query.password;
        const correctPassword = event.settings.passwordProtection.password;
        
        if (!providedPassword || providedPassword !== correctPassword) {
          throw new ForbiddenError('This event requires a password');
        }
      }
      
      // Filter out sensitive information
      const filteredEvent = {
        id: event.id,
        title: event.title,
        slug: event.slug,
        eventType: event.eventType,
        description: event.description,
        location: event.location,
        themeColor: event.themeColor,
        accentColor: event.accentColor,
        fontFamily: event.fontFamily,
        startDate: event.startDate,
        endDate: event.endDate,
        timezone: event.timezone,
        images: event.images,
        scheduleItems: event.scheduleItems,
        sections: event.sections,
        formConfig: event.formConfigs?.[0],
        attires: event.attires,
        registryItems: event.registryItems,
        organization: {
          name: event.organization.name,
          slug: event.organization.slug
        }
      };
      
      res.json({
        status: 'success',
        data: filteredEvent
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Submit RSVP by invitation code (public)
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async submitRSVP(req, res, next) {
    try {
      // Set eventId in context based on the event slug
      req.requestContext.setEventId(req.event.id);
      
      const { invitationCode, ...rsvpData } = req.body;
      
      if (!invitationCode) {
        throw new NotFoundError('Invitation code is required');
      }
      
      const result = await rsvpService.submitRSVPByInvitationCode(invitationCode, rsvpData);
      
      res.json({
        status: 'success',
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Verify invitation code and return guest info
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async verifyInvitationCode(req, res, next) {
    try {
      // Set eventId in context based on the event slug
      req.requestContext.setEventId(req.event.id);
      
      const { invitationCode } = req.params;
      
      // Get the guest by invitation code
      const guest = await guestService.findByInvitationCode(invitationCode);
      
      // Get the RSVP if it exists
      const rsvp = await rsvpService.findByGuestId(guest.id);
      
      // Return filtered guest data
      res.json({
        status: 'success',
        data: {
          guest: {
            id: guest.id,
            fullName: guest.fullName,
            invitationCode: guest.invitationCode,
            allowedPlusOnes: guest.allowedPlusOnes
          },
          rsvp: rsvp || null
        }
      });
    } catch (error) {
      // Always return the same error for invitation codes to prevent enumeration
      if (error instanceof NotFoundError) {
        return next(new NotFoundError('Invalid invitation code'));
      }
      next(error);
    }
  }
}

module.exports = new PublicEventController();