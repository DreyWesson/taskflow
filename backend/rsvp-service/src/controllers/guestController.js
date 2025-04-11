// src/controllers/guestController.js
const { guestService } = require('../services');
const { getPaginationOptions, getPaginationMetadata } = require('../utils/paginationUtils');

/**
 * Guest controller responsible for handling guest-related requests
 */
class GuestController {
  /**
   * List guests with pagination and filtering
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async listGuests(req, res, next) {
    try {
      // Get pagination options from query params
      const paginationOptions = getPaginationOptions(req.query);
      
      // Set eventId in context for tenant scoping
      req.requestContext.setEventId(req.params.eventId);
      
      // Get filter options
      const filters = {
        name: req.query.name,
        email: req.query.email,
        group: req.query.group,
        table: req.query.table,
        relationshipCategory: req.query.relationshipCategory,
        invitationStatus: req.query.invitationStatus
      };
      
      // Get guests with count
      const result = await guestService.findAndCountAllWithFilters(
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
   * Get guest by ID
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async getGuestById(req, res, next) {
    try {
      // Set eventId in context for tenant scoping
      req.requestContext.setEventId(req.params.eventId);
      
      const guest = await guestService.findById(req.params.guestId);
      
      res.json({
        status: 'success',
        data: guest
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Create a new guest
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async createGuest(req, res, next) {
    try {
      // Set eventId for the new guest
      const guestData = {
        ...req.body,
        eventId: req.params.eventId
      };
      
      const guest = await guestService.create(guestData);
      
      res.status(201).json({
        status: 'success',
        data: guest
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Update a guest
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async updateGuest(req, res, next) {
    try {
      // Set eventId in context for tenant scoping
      req.requestContext.setEventId(req.params.eventId);
      
      const guest = await guestService.update(req.params.guestId, req.body);
      
      res.json({
        status: 'success',
        data: guest
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Delete a guest (soft delete)
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async deleteGuest(req, res, next) {
    try {
      // Set eventId in context for tenant scoping
      req.requestContext.setEventId(req.params.eventId);
      
      await guestService.delete(req.params.guestId);
      
      res.json({
        status: 'success',
        data: null
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Create a plus-one guest
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async createPlusOne(req, res, next) {
    try {
      // Set eventId in context for tenant scoping
      req.requestContext.setEventId(req.params.eventId);
      
      const plusOne = await guestService.createPlusOne(req.params.guestId, req.body);
      
      res.status(201).json({
        status: 'success',
        data: plusOne
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get plus-ones for a guest
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async getPlusOnes(req, res, next) {
    try {
      // Set eventId in context for tenant scoping
      req.requestContext.setEventId(req.params.eventId);
      
      // Verify primary guest exists
      await guestService.findById(req.params.guestId);
      
      // Get plus-ones for the guest
      const plusOnes = await guestService.findPlusOnes(req.params.guestId);
      
      res.json({
        status: 'success',
        data: plusOnes
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get guest statistics
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async getGuestStatistics(req, res, next) {
    try {
      // Set eventId in context for tenant scoping
      req.requestContext.setEventId(req.params.eventId);
      
      const statistics = await guestService.getGuestStatistics();
      
      res.json({
        status: 'success',
        data: statistics
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Bulk import guests
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async bulkImportGuests(req, res, next) {
    try {
      // Set eventId in context for tenant scoping
      req.requestContext.setEventId(req.params.eventId);
      
      // Ensure all guests have the correct eventId
      const guestsData = req.body.guests.map(guest => ({
        ...guest,
        eventId: req.params.eventId
      }));
      
      const result = await guestService.bulkImport(guestsData);
      
      res.json({
        status: 'success',
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Mark guest invitation as sent
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async markInvitationSent(req, res, next) {
    try {
      // Set eventId in context for tenant scoping
      req.requestContext.setEventId(req.params.eventId);
      
      const method = req.body.method || 'email';
      const guest = await guestService.markInvitationSent(req.params.guestId, method);
      
      res.json({
        status: 'success',
        data: guest
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new GuestController();