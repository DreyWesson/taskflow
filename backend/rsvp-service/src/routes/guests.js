const express = require('express');
const { resolveOrganizationTenant, resolveEventTenant, verifyTenantAccess } = require('../middleware/tenantMiddleware');
const { guestService } = require('../services');
const { NotFoundError } = require('../errors');

const router = express.Router({ mergeParams: true });

/**
 * @route   GET /api/v1/organizations/:organizationSlug/events/:eventId/guests
 * @desc    Get all guests for an event
 * @access  Private
 */
router.get('/',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
    try {
      // Set eventId in context for tenant scoping
      req.requestContext.setEventId(req.params.eventId);
      
      const filters = {
        name: req.query.name,
        email: req.query.email,
        group: req.query.group,
        table: req.query.table,
        relationshipCategory: req.query.relationshipCategory
      };
      
      const guests = await guestService.findAllWithFilters(filters);
      
      res.json({
        status: 'success',
        data: guests
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * @route   GET /api/v1/organizations/:organizationSlug/events/:eventId/guests/:id
 * @desc    Get guest by ID
 * @access  Private
 */
router.get('/:id',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
    try {
      // Set eventId in context for tenant scoping
      req.requestContext.setEventId(req.params.eventId);
      
      const guest = await guestService.findById(req.params.id);
      
      res.json({
        status: 'success',
        data: guest
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * @route   POST /api/v1/organizations/:organizationSlug/events/:eventId/guests
 * @desc    Create a new guest
 * @access  Private
 */
router.post('/',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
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
);

/**
 * @route   PUT /api/v1/organizations/:organizationSlug/events/:eventId/guests/:id
 * @desc    Update a guest
 * @access  Private
 */
router.put('/:id',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
    try {
      // Set eventId in context for tenant scoping
      req.requestContext.setEventId(req.params.eventId);
      
      const guest = await guestService.update(req.params.id, req.body);
      
      res.json({
        status: 'success',
        data: guest
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * @route   DELETE /api/v1/organizations/:organizationSlug/events/:eventId/guests/:id
 * @desc    Delete a guest
 * @access  Private
 */
router.delete('/:id',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
    try {
      // Set eventId in context for tenant scoping
      req.requestContext.setEventId(req.params.eventId);
      
      await guestService.delete(req.params.id);
      
      res.json({
        status: 'success',
        data: null
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * @route   POST /api/v1/organizations/:organizationSlug/events/:eventId/guests/:id/plus-ones
 * @desc    Create a plus-one for a guest
 * @access  Private
 */
router.post('/:id/plus-ones',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
    try {
      // Set eventId in context for tenant scoping
      req.requestContext.setEventId(req.params.eventId);
      
      const plusOne = await guestService.createPlusOne(req.params.id, req.body);
      
      res.status(201).json({
        status: 'success',
        data: plusOne
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * @route   GET /api/v1/organizations/:organizationSlug/events/:eventId/guests/:id/plus-ones
 * @desc    Get plus-ones for a guest
 * @access  Private
 */
router.get('/:id/plus-ones',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
    try {
      // Set eventId in context for tenant scoping
      req.requestContext.setEventId(req.params.eventId);
      
      const plusOnes = await guestService.findPlusOnes(req.params.id);
      
      res.json({
        status: 'success',
        data: plusOnes
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * @route   POST /api/v1/organizations/:organizationSlug/events/:eventId/guests/:id/mark-invitation-sent
 * @desc    Mark guest invitation as sent
 * @access  Private
 */
router.post('/:id/mark-invitation-sent',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
    try {
      // Set eventId in context for tenant scoping
      req.requestContext.setEventId(req.params.eventId);
      
      const method = req.body.method || 'email';
      const guest = await guestService.markInvitationSent(req.params.id, method);
      
      res.json({
        status: 'success',
        data: guest
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * @route   GET /api/v1/organizations/:organizationSlug/events/:eventId/guests/statistics
 * @desc    Get guest statistics
 * @access  Private
 */
router.get('/statistics',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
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
);

/**
 * @route   POST /api/v1/organizations/:organizationSlug/events/:eventId/guests/bulk-import
 * @desc    Bulk import guests
 * @access  Private
 */
router.post('/bulk-import',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
    try {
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
);

module.exports = router;