// src/controllers/rsvpController.js
const { rsvpService } = require('../services');
const { getPaginationOptions, getPaginationMetadata } = require('../utils/paginationUtils');
const { ValidationError } = require('../errors');

/**
 * RSVP controller responsible for handling RSVP-related requests
 */
class RSVPController {
  /**
   * List RSVPs with guest information
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async listRSVPs(req, res, next) {
    try {
      // Set eventId in context for tenant scoping
      req.requestContext.setEventId(req.params.eventId);
      
      // Get pagination options from query params
      const paginationOptions = getPaginationOptions(req.query);
      
      // Get filter options
      const filters = {
        status: req.query.status,
        guestName: req.query.guestName,
        scheduleItemId: req.query.scheduleItemId
      };
      
      // Get RSVPs with count
      const result = await rsvpService.findAndCountAllWithGuestInfo(
        filters,
        {
          limit: paginationOptions.limit,
          offset: paginationOptions.offset
        }
      );
      
      // Get pagination metadata
      const pagination = getPaginationMetadata(paginationOptions, result.count);
      
      res.json({
        status: 'success',
        data: result.rows,
        pagination
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get RSVP by ID
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async getRSVPById(req, res, next) {
    try {
      // Set eventId in context for tenant scoping
      req.requestContext.setEventId(req.params.eventId);
      
      const rsvp = await rsvpService.findById(req.params.id);
      
      res.json({
        status: 'success',
        data: rsvp
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get RSVP by guest ID
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async getRSVPByGuestId(req, res, next) {
    try {
      // Set eventId in context for tenant scoping
      req.requestContext.setEventId(req.params.eventId);
      
      const rsvp = await rsvpService.findByGuestId(req.params.guestId);
      
      res.json({
        status: 'success',
        data: rsvp
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Submit RSVP for a guest
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async submitRSVP(req, res, next) {
    try {
      // Set eventId in context for tenant scoping
      req.requestContext.setEventId(req.params.eventId);
      
      const rsvp = await rsvpService.submitRSVP(req.params.guestId, req.body);
      
      res.status(201).json({
        status: 'success',
        data: rsvp
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Submit RSVP by invitation code
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async submitRSVPByInvitationCode(req, res, next) {
    try {
      const result = await rsvpService.submitRSVPByInvitationCode(
        req.params.invitationCode,
        req.body
      );
      
      res.status(201).json({
        status: 'success',
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Update an RSVP
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async updateRSVP(req, res, next) {
    try {
      // Set eventId in context for tenant scoping
      req.requestContext.setEventId(req.params.eventId);
      
      const rsvp = await rsvpService.update(req.params.id, req.body);
      
      res.json({
        status: 'success',
        data: rsvp
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Update RSVP status
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async updateRSVPStatus(req, res, next) {
    try {
      // Set eventId in context for tenant scoping
      req.requestContext.setEventId(req.params.eventId);
      
      const { status } = req.body;
      
      if (!status || !['attending', 'not_attending', 'pending', 'maybe'].includes(status)) {
        throw new ValidationError('Invalid status value');
      }
      
      const rsvp = await rsvpService.updateStatus(req.params.id, status);
      
      res.json({
        status: 'success',
        data: rsvp
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Update schedule item attendance
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async updateScheduleItemAttendance(req, res, next) {
    try {
      // Set eventId in context for tenant scoping
      req.requestContext.setEventId(req.params.eventId);
      
      const { attending } = req.body;
      
      if (attending === undefined) {
        throw new ValidationError('Attending status is required');
      }
      
      const rsvp = await rsvpService.updateScheduleItemAttendance(
        req.params.id,
        req.params.scheduleItemId,
        !!attending
      );
      
      res.json({
        status: 'success',
        data: rsvp
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get RSVP statistics
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async getRSVPStatistics(req, res, next) {
    try {
      // Set eventId in context for tenant scoping
      req.requestContext.setEventId(req.params.eventId);
      
      const statistics = await rsvpService.getRSVPStatistics();
      
      res.json({
        status: 'success',
        data: statistics
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new RSVPController();