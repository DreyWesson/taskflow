const express = require('express');
const { resolveOrganizationTenant, verifyTenantAccess } = require('../middleware/tenantMiddleware');
const { eventService } = require('../services');
const { NotFoundError, ForbiddenError } = require('../errors');

const router = express.Router({ mergeParams: true });


/**
 * @swagger
 * tags:
 *   name: Events
 *   description: Event management
 */

/**
 * @swagger
 * /organizations/{organizationSlug}/events:
 *   get:
 *     summary: Get all events for an organization
 *     description: Retrieve all events for a specific organization with optional filters
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: organizationSlug
 *         required: true
 *         schema:
 *           type: string
 *         description: Slug of the organization
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [draft, published, archived]
 *         description: Filter by event status
 *       - in: query
 *         name: visibility
 *         schema:
 *           type: string
 *           enum: [public, private, password-protected]
 *         description: Filter by event visibility
 *       - in: query
 *         name: eventType
 *         schema:
 *           type: string
 *         description: Filter by event type
 *     responses:
 *       200:
 *         description: Successful operation
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Event'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */

/**
 * @swagger
 * /organizations/{organizationSlug}/events/{id}:
 *   get:
 *     summary: Get event by ID
 *     description: Retrieve a specific event by its ID
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: organizationSlug
 *         required: true
 *         schema:
 *           type: string
 *         description: Slug of the organization
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the event
 *     responses:
 *       200:
 *         description: Successful operation
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   $ref: '#/components/schemas/Event'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */

/**
 * @swagger
 * /organizations/{organizationSlug}/events:
 *   post:
 *     summary: Create a new event
 *     description: Create a new event for an organization
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: organizationSlug
 *         required: true
 *         schema:
 *           type: string
 *         description: Slug of the organization
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - eventType
 *               - startDate
 *             properties:
 *               title:
 *                 type: string
 *                 example: John & Sarah Wedding
 *               slug:
 *                 type: string
 *                 example: john-sarah-wedding
 *               eventType:
 *                 type: string
 *                 example: wedding
 *               description:
 *                 type: string
 *                 example: Join us for our special day
 *               location:
 *                 type: object
 *                 properties:
 *                   name:
 *                     type: string
 *                     example: Transcorp Hilton
 *                   address:
 *                     type: string
 *                     example: 1 Aguiyi Ironsi St, Maitama, Abuja
 *                   coordinates:
 *                     type: object
 *                     properties:
 *                       latitude:
 *                         type: number
 *                         example: 9.081999
 *                       longitude:
 *                         type: number
 *                         example: 7.493500
 *               themeColor:
 *                 type: string
 *                 example: '#3f51b5'
 *               accentColor:
 *                 type: string
 *                 example: '#f50057'
 *               fontFamily:
 *                 type: string
 *                 example: Roboto
 *               startDate:
 *                 type: string
 *                 format: date-time
 *                 example: 2025-06-15T16:00:00Z
 *               endDate:
 *                 type: string
 *                 format: date-time
 *                 example: 2025-06-15T22:00:00Z
 *               timezone:
 *                 type: string
 *                 example: Africa/Lagos
 *               rsvpDeadline:
 *                 type: string
 *                 format: date-time
 *                 example: 2025-06-01T23:59:59Z
 *               settings:
 *                 type: object
 *                 example:
 *                   allowPlusOnes: true
 *                   maxPlusOnesPerGuest: 2
 *               status:
 *                 type: string
 *                 enum: [draft, published, archived]
 *                 example: draft
 *               visibility:
 *                 type: string
 *                 enum: [public, private, password-protected]
 *                 example: private
 *     responses:
 *       201:
 *         description: Event created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   $ref: '#/components/schemas/Event'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       409:
 *         description: Event with this slug already exists
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       422:
 *         $ref: '#/components/responses/ValidationError'
 */

/**
 * @swagger
 * /organizations/{organizationSlug}/events/{id}/statistics:
 *   get:
 *     summary: Get event statistics
 *     description: Retrieve statistics for a specific event
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: organizationSlug
 *         required: true
 *         schema:
 *           type: string
 *         description: Slug of the organization
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the event
 *     responses:
 *       200:
 *         description: Successful operation
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: object
 *                   properties:
 *                     event:
 *                       type: object
 *                       properties:
 *                         id:
 *                           type: string
 *                           format: uuid
 *                         title:
 *                           type: string
 *                         status:
 *                           type: string
 *                     guests:
 *                       type: object
 *                       properties:
 *                         total:
 *                           type: integer
 *                     rsvp:
 *                       type: object
 *                       properties:
 *                         attending:
 *                           type: integer
 *                         notAttending:
 *                           type: integer
 *                         pending:
 *                           type: integer
 *                         total:
 *                           type: integer
 *                     attendees:
 *                       type: object
 *                       properties:
 *                         confirmed:
 *                           type: integer
 *                         plusOnes:
 *                           type: integer
 *                         total:
 *                           type: integer
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */

/**
 * @route   GET /api/v1/organizations/:organizationSlug/events
 * @desc    Get all events for an organization
 * @access  Private
 */
router.get('/',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
    try {
      const filters = {
        status: req.query.status,
        visibility: req.query.visibility,
        eventType: req.query.eventType
      };
      
      const events = await eventService.findAllWithFilters(filters);
      
      res.json({
        status: 'success',
        data: events
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * @route   GET /api/v1/organizations/:organizationSlug/events/:id
 * @desc    Get event by ID
 * @access  Private
 */
router.get('/:id',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
    try {
      const event = await eventService.findById(req.params.id);
      
      res.json({
        status: 'success',
        data: event
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * @route   POST /api/v1/organizations/:organizationSlug/events
 * @desc    Create a new event
 * @access  Private
 */
router.post('/',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
    try {
      const event = await eventService.create(req.body);
      
      res.status(201).json({
        status: 'success',
        data: event
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * @route   PUT /api/v1/organizations/:organizationSlug/events/:id
 * @desc    Update an event
 * @access  Private
 */
router.put('/:id',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
    try {
      const event = await eventService.update(req.params.id, req.body);
      
      res.json({
        status: 'success',
        data: event
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * @route   PATCH /api/v1/organizations/:organizationSlug/events/:id/settings
 * @desc    Update event settings
 * @access  Private
 */
router.patch('/:id/settings',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
    try {
      const event = await eventService.updateSettings(req.params.id, req.body);
      
      res.json({
        status: 'success',
        data: event
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * @route   DELETE /api/v1/organizations/:organizationSlug/events/:id
 * @desc    Delete an event
 * @access  Private
 */
router.delete('/:id',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
    try {
      await eventService.delete(req.params.id);
      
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
 * @route   POST /api/v1/organizations/:organizationSlug/events/:id/publish
 * @desc    Publish an event
 * @access  Private
 */
router.post('/:id/publish',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
    try {
      const event = await eventService.publishEvent(req.params.id);
      
      res.json({
        status: 'success',
        data: event
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * @route   POST /api/v1/organizations/:organizationSlug/events/:id/unpublish
 * @desc    Unpublish an event
 * @access  Private
 */
router.post('/:id/unpublish',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
    try {
      const event = await eventService.unpublishEvent(req.params.id);
      
      res.json({
        status: 'success',
        data: event
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * @route   GET /api/v1/organizations/:organizationSlug/events/:id/statistics
 * @desc    Get event statistics
 * @access  Private
 */
router.get('/:id/statistics',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  async (req, res, next) => {
    try {
      const statistics = await eventService.getEventStatistics(req.params.id);
      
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