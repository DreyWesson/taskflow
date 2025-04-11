const express = require('express');
const { resolveOrganizationTenant, verifyTenantAccess } = require('../middleware/tenantMiddleware');
const { rsvpService } = require('../services');
const { NotFoundError } = require('../errors');

const router = express.Router({ mergeParams: true });

/**
 * @route   GET /api/v1/organizations/:organizationSlug/events/:eventId/rsvps
 * @desc    Get all RSVPs for an event with guest info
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
        status: req.query.status,
        guestName: req.query.guestName,
        scheduleItemId: req.query.scheduleItemId
      };
      
      const rsvps = await rsvpService.findAllWithGuestInfo(filters);
      
      res.json({
        status: 'success',
        data: rsvps
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * @route   GET /api/v1/organizations/:organizationSlug/events/:eventId/rsvps/:id
 * @desc    Get RSVP by ID
 * @access  Private
 */
router.get('/:id',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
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
);

/**
 * @route   PUT /api/v1/organizations/:organizationSlug/events/:eventId/rsvps/:id
 * @desc    Update an RSVP
 * @access  Private
 */
router.put('/:id',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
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
);

/**
 * @route   PATCH /api/v1/organizations/:organizationSlug/events/:eventId/rsvps/:id/status
 * @desc    Update RSVP status
 * @access  Private
 */
router.patch('/:id/status',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
    try {
      // Set eventId in context for tenant scoping
      req.requestContext.setEventId(req.params.eventId);
      
      const { status } = req.body;
      
      if (!status || !['attending', 'not_attending', 'pending'].includes(status)) {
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
);

/**
 * @route   PATCH /api/v1/organizations/:organizationSlug/events/:eventId/rsvps/:id/schedule-items/:scheduleItemId
 * @desc    Update RSVP schedule item attendance
 * @access  Private
 */
router.patch('/:id/schedule-items/:scheduleItemId',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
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
);

/**
 * @route   GET /api/v1/organizations/:organizationSlug/events/:eventId/rsvps/statistics
 * @desc    Get RSVP statistics
 * @access  Private
 */
router.get('/statistics',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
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
);

module.exports = router;