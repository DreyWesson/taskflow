// // const express = require('express');
// // const { resolveOrganizationTenant, verifyTenantAccess } = require('../middleware/tenantMiddleware');
// // const { eventService } = require('../services');
// // const { NotFoundError, ForbiddenError } = require('../errors');

// // const router = express.Router({ mergeParams: true });


// // /**
// //  * @swagger
// //  * tags:
// //  *   name: Events
// //  *   description: Event management
// //  */

// // /**
// //  * @swagger
// //  * /organizations/{organizationSlug}/events:
// //  *   get:
// //  *     summary: Get all events for an organization
// //  *     description: Retrieve all events for a specific organization with optional filters
// //  *     tags: [Events]
// //  *     security:
// //  *       - bearerAuth: []
// //  *     parameters:
// //  *       - in: path
// //  *         name: organizationSlug
// //  *         required: true
// //  *         schema:
// //  *           type: string
// //  *         description: Slug of the organization
// //  *       - in: query
// //  *         name: status
// //  *         schema:
// //  *           type: string
// //  *           enum: [draft, published, archived]
// //  *         description: Filter by event status
// //  *       - in: query
// //  *         name: visibility
// //  *         schema:
// //  *           type: string
// //  *           enum: [public, private, password-protected]
// //  *         description: Filter by event visibility
// //  *       - in: query
// //  *         name: eventType
// //  *         schema:
// //  *           type: string
// //  *         description: Filter by event type
// //  *     responses:
// //  *       200:
// //  *         description: Successful operation
// //  *         content:
// //  *           application/json:
// //  *             schema:
// //  *               type: object
// //  *               properties:
// //  *                 status:
// //  *                   type: string
// //  *                   example: success
// //  *                 data:
// //  *                   type: array
// //  *                   items:
// //  *                     $ref: '#/components/schemas/Event'
// //  *       401:
// //  *         $ref: '#/components/responses/Unauthorized'
// //  *       403:
// //  *         $ref: '#/components/responses/Forbidden'
// //  *       404:
// //  *         $ref: '#/components/responses/NotFound'
// //  */

// // /**
// //  * @swagger
// //  * /organizations/{organizationSlug}/events/{id}:
// //  *   get:
// //  *     summary: Get event by ID
// //  *     description: Retrieve a specific event by its ID
// //  *     tags: [Events]
// //  *     security:
// //  *       - bearerAuth: []
// //  *     parameters:
// //  *       - in: path
// //  *         name: organizationSlug
// //  *         required: true
// //  *         schema:
// //  *           type: string
// //  *         description: Slug of the organization
// //  *       - in: path
// //  *         name: id
// //  *         required: true
// //  *         schema:
// //  *           type: string
// //  *           format: uuid
// //  *         description: ID of the event
// //  *     responses:
// //  *       200:
// //  *         description: Successful operation
// //  *         content:
// //  *           application/json:
// //  *             schema:
// //  *               type: object
// //  *               properties:
// //  *                 status:
// //  *                   type: string
// //  *                   example: success
// //  *                 data:
// //  *                   $ref: '#/components/schemas/Event'
// //  *       401:
// //  *         $ref: '#/components/responses/Unauthorized'
// //  *       403:
// //  *         $ref: '#/components/responses/Forbidden'
// //  *       404:
// //  *         $ref: '#/components/responses/NotFound'
// //  */

// // /**
// //  * @swagger
// //  * /organizations/{organizationSlug}/events:
// //  *   post:
// //  *     summary: Create a new event
// //  *     description: Create a new event for an organization
// //  *     tags: [Events]
// //  *     security:
// //  *       - bearerAuth: []
// //  *     parameters:
// //  *       - in: path
// //  *         name: organizationSlug
// //  *         required: true
// //  *         schema:
// //  *           type: string
// //  *         description: Slug of the organization
// //  *     requestBody:
// //  *       required: true
// //  *       content:
// //  *         application/json:
// //  *           schema:
// //  *             type: object
// //  *             required:
// //  *               - title
// //  *               - eventType
// //  *               - startDate
// //  *             properties:
// //  *               title:
// //  *                 type: string
// //  *                 example: John & Sarah Wedding
// //  *               slug:
// //  *                 type: string
// //  *                 example: john-sarah-wedding
// //  *               eventType:
// //  *                 type: string
// //  *                 example: wedding
// //  *               description:
// //  *                 type: string
// //  *                 example: Join us for our special day
// //  *               location:
// //  *                 type: object
// //  *                 properties:
// //  *                   name:
// //  *                     type: string
// //  *                     example: Transcorp Hilton
// //  *                   address:
// //  *                     type: string
// //  *                     example: 1 Aguiyi Ironsi St, Maitama, Abuja
// //  *                   coordinates:
// //  *                     type: object
// //  *                     properties:
// //  *                       latitude:
// //  *                         type: number
// //  *                         example: 9.081999
// //  *                       longitude:
// //  *                         type: number
// //  *                         example: 7.493500
// //  *               themeColor:
// //  *                 type: string
// //  *                 example: '#3f51b5'
// //  *               accentColor:
// //  *                 type: string
// //  *                 example: '#f50057'
// //  *               fontFamily:
// //  *                 type: string
// //  *                 example: Roboto
// //  *               startDate:
// //  *                 type: string
// //  *                 format: date-time
// //  *                 example: 2025-06-15T16:00:00Z
// //  *               endDate:
// //  *                 type: string
// //  *                 format: date-time
// //  *                 example: 2025-06-15T22:00:00Z
// //  *               timezone:
// //  *                 type: string
// //  *                 example: Africa/Lagos
// //  *               rsvpDeadline:
// //  *                 type: string
// //  *                 format: date-time
// //  *                 example: 2025-06-01T23:59:59Z
// //  *               settings:
// //  *                 type: object
// //  *                 example:
// //  *                   allowPlusOnes: true
// //  *                   maxPlusOnesPerGuest: 2
// //  *               status:
// //  *                 type: string
// //  *                 enum: [draft, published, archived]
// //  *                 example: draft
// //  *               visibility:
// //  *                 type: string
// //  *                 enum: [public, private, password-protected]
// //  *                 example: private
// //  *     responses:
// //  *       201:
// //  *         description: Event created successfully
// //  *         content:
// //  *           application/json:
// //  *             schema:
// //  *               type: object
// //  *               properties:
// //  *                 status:
// //  *                   type: string
// //  *                   example: success
// //  *                 data:
// //  *                   $ref: '#/components/schemas/Event'
// //  *       400:
// //  *         $ref: '#/components/responses/BadRequest'
// //  *       401:
// //  *         $ref: '#/components/responses/Unauthorized'
// //  *       403:
// //  *         $ref: '#/components/responses/Forbidden'
// //  *       409:
// //  *         description: Event with this slug already exists
// //  *         content:
// //  *           application/json:
// //  *             schema:
// //  *               $ref: '#/components/schemas/Error'
// //  *       422:
// //  *         $ref: '#/components/responses/ValidationError'
// //  */

// // /**
// //  * @swagger
// //  * /organizations/{organizationSlug}/events/{id}/statistics:
// //  *   get:
// //  *     summary: Get event statistics
// //  *     description: Retrieve statistics for a specific event
// //  *     tags: [Events]
// //  *     security:
// //  *       - bearerAuth: []
// //  *     parameters:
// //  *       - in: path
// //  *         name: organizationSlug
// //  *         required: true
// //  *         schema:
// //  *           type: string
// //  *         description: Slug of the organization
// //  *       - in: path
// //  *         name: id
// //  *         required: true
// //  *         schema:
// //  *           type: string
// //  *           format: uuid
// //  *         description: ID of the event
// //  *     responses:
// //  *       200:
// //  *         description: Successful operation
// //  *         content:
// //  *           application/json:
// //  *             schema:
// //  *               type: object
// //  *               properties:
// //  *                 status:
// //  *                   type: string
// //  *                   example: success
// //  *                 data:
// //  *                   type: object
// //  *                   properties:
// //  *                     event:
// //  *                       type: object
// //  *                       properties:
// //  *                         id:
// //  *                           type: string
// //  *                           format: uuid
// //  *                         title:
// //  *                           type: string
// //  *                         status:
// //  *                           type: string
// //  *                     guests:
// //  *                       type: object
// //  *                       properties:
// //  *                         total:
// //  *                           type: integer
// //  *                     rsvp:
// //  *                       type: object
// //  *                       properties:
// //  *                         attending:
// //  *                           type: integer
// //  *                         notAttending:
// //  *                           type: integer
// //  *                         pending:
// //  *                           type: integer
// //  *                         total:
// //  *                           type: integer
// //  *                     attendees:
// //  *                       type: object
// //  *                       properties:
// //  *                         confirmed:
// //  *                           type: integer
// //  *                         plusOnes:
// //  *                           type: integer
// //  *                         total:
// //  *                           type: integer
// //  *       401:
// //  *         $ref: '#/components/responses/Unauthorized'
// //  *       403:
// //  *         $ref: '#/components/responses/Forbidden'
// //  *       404:
// //  *         $ref: '#/components/responses/NotFound'
// //  */

// // /**
// //  * @route   GET /api/v1/organizations/:organizationSlug/events
// //  * @desc    Get all events for an organization
// //  * @access  Private
// //  */
// // router.get('/',
// //   resolveOrganizationTenant(),
// //   verifyTenantAccess(),
// //   async (req, res, next) => {
// //     try {
// //       const filters = {
// //         status: req.query.status,
// //         visibility: req.query.visibility,
// //         eventType: req.query.eventType
// //       };
      
// //       const events = await eventService.findAllWithFilters(filters);
      
// //       res.json({
// //         status: 'success',
// //         data: events
// //       });
// //     } catch (error) {
// //       next(error);
// //     }
// //   }
// // );

// // /**
// //  * @route   GET /api/v1/organizations/:organizationSlug/events/:id
// //  * @desc    Get event by ID
// //  * @access  Private
// //  */
// // router.get('/:id',
// //   resolveOrganizationTenant(),
// //   verifyTenantAccess(),
// //   async (req, res, next) => {
// //     try {
// //       const event = await eventService.findById(req.params.id);
      
// //       res.json({
// //         status: 'success',
// //         data: event
// //       });
// //     } catch (error) {
// //       next(error);
// //     }
// //   }
// // );

// // /**
// //  * @route   POST /api/v1/organizations/:organizationSlug/events
// //  * @desc    Create a new event
// //  * @access  Private
// //  */
// // router.post('/',
// //   resolveOrganizationTenant(),
// //   verifyTenantAccess(),
// //   async (req, res, next) => {
// //     try {
// //       const event = await eventService.create(req.body);
      
// //       res.status(201).json({
// //         status: 'success',
// //         data: event
// //       });
// //     } catch (error) {
// //       next(error);
// //     }
// //   }
// // );

// // /**
// //  * @route   PUT /api/v1/organizations/:organizationSlug/events/:id
// //  * @desc    Update an event
// //  * @access  Private
// //  */
// // router.put('/:id',
// //   resolveOrganizationTenant(),
// //   verifyTenantAccess(),
// //   async (req, res, next) => {
// //     try {
// //       const event = await eventService.update(req.params.id, req.body);
      
// //       res.json({
// //         status: 'success',
// //         data: event
// //       });
// //     } catch (error) {
// //       next(error);
// //     }
// //   }
// // );

// // /**
// //  * @route   PATCH /api/v1/organizations/:organizationSlug/events/:id/settings
// //  * @desc    Update event settings
// //  * @access  Private
// //  */
// // router.patch('/:id/settings',
// //   resolveOrganizationTenant(),
// //   verifyTenantAccess(),
// //   async (req, res, next) => {
// //     try {
// //       const event = await eventService.updateSettings(req.params.id, req.body);
      
// //       res.json({
// //         status: 'success',
// //         data: event
// //       });
// //     } catch (error) {
// //       next(error);
// //     }
// //   }
// // );

// // /**
// //  * @route   DELETE /api/v1/organizations/:organizationSlug/events/:id
// //  * @desc    Delete an event
// //  * @access  Private
// //  */
// // router.delete('/:id',
// //   resolveOrganizationTenant(),
// //   verifyTenantAccess(),
// //   async (req, res, next) => {
// //     try {
// //       await eventService.delete(req.params.id);
      
// //       res.json({
// //         status: 'success',
// //         data: null
// //       });
// //     } catch (error) {
// //       next(error);
// //     }
// //   }
// // );

// // /**
// //  * @route   POST /api/v1/organizations/:organizationSlug/events/:id/publish
// //  * @desc    Publish an event
// //  * @access  Private
// //  */
// // router.post('/:id/publish',
// //   resolveOrganizationTenant(),
// //   verifyTenantAccess(),
// //   async (req, res, next) => {
// //     try {
// //       const event = await eventService.publishEvent(req.params.id);
      
// //       res.json({
// //         status: 'success',
// //         data: event
// //       });
// //     } catch (error) {
// //       next(error);
// //     }
// //   }
// // );

// // /**
// //  * @route   POST /api/v1/organizations/:organizationSlug/events/:id/unpublish
// //  * @desc    Unpublish an event
// //  * @access  Private
// //  */
// // router.post('/:id/unpublish',
// //   resolveOrganizationTenant(),
// //   verifyTenantAccess(),
// //   async (req, res, next) => {
// //     try {
// //       const event = await eventService.unpublishEvent(req.params.id);
      
// //       res.json({
// //         status: 'success',
// //         data: event
// //       });
// //     } catch (error) {
// //       next(error);
// //     }
// //   }
// // );

// // /**
// //  * @route   GET /api/v1/organizations/:organizationSlug/events/:id/statistics
// //  * @desc    Get event statistics
// //  * @access  Private
// //  */
// // router.get('/:id/statistics',
// //   resolveOrganizationTenant(),
// //   verifyTenantAccess(),
// //   async (req, res, next) => {
// //     try {
// //       const statistics = await eventService.getEventStatistics(req.params.id);
      
// //       res.json({
// //         status: 'success',
// //         data: statistics
// //       });
// //     } catch (error) {
// //       next(error);
// //     }
// //   }
// // );

// // module.exports = router;

// // src/routes/events.js
// const express = require('express');
// const eventController = require('../controllers/eventController');
// const validate = require('../middleware/validationMiddleware');
// const { 
//   createEventSchema, 
//   updateEventSchema, 
//   updateEventSettingsSchema,
//   eventFilterSchema
// } = require('../validation/eventValidation');
// const { resolveOrganizationTenant, verifyTenantAccess } = require('../middleware/tenantMiddleware');

// const router = express.Router({ mergeParams: true });

// /**
//  * @swagger
//  * tags:
//  *   name: Events
//  *   description: Event management
//  */

// /**
//  * @swagger
//  * /organizations/{organizationSlug}/events:
//  *   get:
//  *     summary: List events for an organization
//  *     description: Retrieve a list of events with pagination and filtering
//  *     tags: [Events]
//  *     security:
//  *       - bearerAuth: []
//  *     parameters:
//  *       - in: path
//  *         name: organizationSlug
//  *         required: true
//  *         schema:
//  *           type: string
//  *         description: Slug of the organization
//  *       - in: query
//  *         name: page
//  *         schema:
//  *           type: integer
//  *           minimum: 1
//  *           default: 1
//  *         description: Page number
//  *       - in: query
//  *         name: limit
//  *         schema:
//  *           type: integer
//  *           minimum: 1
//  *           maximum: 100
//  *           default: 10
//  *         description: Number of items per page
//  *       - in: query
//  *         name: status
//  *         schema:
//  *           type: string
//  *           enum: [draft, published, archived]
//  *         description: Filter by event status
//  *       - in: query
//  *         name: eventType
//  *         schema:
//  *           type: string
//  *         description: Filter by event type
//  *       - in: query
//  *         name: visibility
//  *         schema:
//  *           type: string
//  *           enum: [public, private, password-protected]
//  *         description: Filter by event visibility
//  *     responses:
//  *       200:
//  *         description: Successful operation
//  *         content:
//  *           application/json:
//  *             schema:
//  *               type: object
//  *               properties:
//  *                 status:
//  *                   type: string
//  *                   example: success
//  *                 data:
//  *                   type: array
//  *                   items:
//  *                     $ref: '#/components/schemas/Event'
//  *                 pagination:
//  *                   type: object
//  *                   properties:
//  *                     page:
//  *                       type: integer
//  *                       example: 1
//  *                     limit:
//  *                       type: integer
//  *                       example: 10
//  *                     totalItems:
//  *                       type: integer
//  *                       example: 25
//  *                     totalPages:
//  *                       type: integer
//  *                       example: 3
//  *                     hasNextPage:
//  *                       type: boolean
//  *                       example: true
//  *                     hasPreviousPage:
//  *                       type: boolean
//  *                       example: false
//  *       401:
//  *         $ref: '#/components/responses/Unauthorized'
//  *       403:
//  *         $ref: '#/components/responses/Forbidden'
//  *       404:
//  *         $ref: '#/components/responses/NotFound'
//  */
// router.get('/',
//   resolveOrganizationTenant(),
//   verifyTenantAccess(),
//   validate(eventFilterSchema, 'query'),
//   eventController.listEvents
// );

// /**
//  * @swagger
//  * /organizations/{organizationSlug}/events/{eventId}:
//  *   get:
//  *     summary: Get event by ID
//  *     description: Retrieve a specific event by its ID
//  *     tags: [Events]
//  *     security:
//  *       - bearerAuth: []
//  *     parameters:
//  *       - in: path
//  *         name: organizationSlug
//  *         required: true
//  *         schema:
//  *           type: string
//  *         description: Slug of the organization
//  *       - in: path
//  *         name: eventId
//  *         required: true
//  *         schema:
//  *           type: string
//  *           format: uuid
//  *         description: ID of the event
//  *     responses:
//  *       200:
//  *         description: Successful operation
//  *         content:
//  *           application/json:
//  *             schema:
//  *               type: object
//  *               properties:
//  *                 status:
//  *                   type: string
//  *                   example: success
//  *                 data:
//  *                   $ref: '#/components/schemas/Event'
//  *       401:
//  *         $ref: '#/components/responses/Unauthorized'
//  *       403:
//  *         $ref: '#/components/responses/Forbidden'
//  *       404:
//  *         $ref: '#/components/responses/NotFound'
//  */
// router.get('/:eventId',
//   resolveOrganizationTenant(),
//   verifyTenantAccess(),
//   eventController.getEventBySlug
// );

// /**
//  * @swagger
//  * /organizations/{organizationSlug}/events:
//  *   post:
//  *     summary: Create a new event
//  *     description: Create a new event for an organization
//  *     tags: [Events]
//  *     security:
//  *       - bearerAuth: []
//  *     parameters:
//  *       - in: path
//  *         name: organizationSlug
//  *         required: true
//  *         schema:
//  *           type: string
//  *         description: Slug of the organization
//  *     requestBody:
//  *       required: true
//  *       content:
//  *         application/json:
//  *           schema:
//  *             type: object
//  *             required:
//  *               - title
//  *               - eventType
//  *               - startDate
//  *             properties:
//  *               title:
//  *                 type: string
//  *                 maxLength: 100
//  *                 example: John & Sarah's Wedding
//  *               slug:
//  *                 type: string
//  *                 pattern: ^[a-z0-9-]+$
//  *                 maxLength: 50
//  *                 example: john-sarah-wedding
//  *               eventType:
//  *                 type: string
//  *                 example: wedding
//  *               description:
//  *                 type: string
//  *                 example: Join us for our special day
//  *               location:
//  *                 type: object
//  *                 properties:
//  *                   name:
//  *                     type: string
//  *                     example: Transcorp Hilton
//  *                   address:
//  *                     type: string
//  *                     example: 1 Aguiyi Ironsi St, Maitama, Abuja
//  *                   googleMapsUrl:
//  *                     type: string
//  *                     format: uri
//  *                     example: https://goo.gl/maps/example123
//  *                   coordinates:
//  *                     type: object
//  *                     properties:
//  *                       latitude:
//  *                         type: number
//  *                         example: 9.081999
//  *                       longitude:
//  *                         type: number
//  *                         example: 7.493500
//  *               themeColor:
//  *                 type: string
//  *                 pattern: ^#[0-9A-F]{6}$
//  *                 example: '#3f51b5'
//  *               accentColor:
//  *                 type: string
//  *                 pattern: ^#[0-9A-F]{6}$
//  *                 example: '#f50057'
//  *               fontFamily:
//  *                 type: string
//  *                 example: Roboto
//  *               startDate:
//  *                 type: string
//  *                 format: date-time
//  *                 example: 2025-06-15T16:00:00Z
//  *               endDate:
//  *                 type: string
//  *                 format: date-time
//  *                 example: 2025-06-15T22:00:00Z
//  *               timezone:
//  *                 type: string
//  *                 example: Africa/Lagos
//  *               rsvpDeadline:
//  *                 type: string
//  *                 format: date-time
//  *                 example: 2025-06-01T23:59:59Z
//  *               settings:
//  *                 type: object
//  *                 example:
//  *                   allowPlusOnes: true
//  *                   maxPlusOnesPerGuest: 2
//  *               status:
//  *                 type: string
//  *                 enum: [draft, published, archived]
//  *                 default: draft
//  *                 example: draft
//  *               visibility:
//  *                 type: string
//  *                 enum: [public, private, password-protected]
//  *                 default: private
//  *                 example: private
//  *     responses:
//  *       201:
//  *         description: Event created successfully
//  *         content:
//  *           application/json:
//  *             schema:
//  *               type: object
//  *               properties:
//  *                 status:
//  *                   type: string
//  *                   example: success
//  *                 data:
//  *                   $ref: '#/components/schemas/Event'
//  *       400:
//  *         $ref: '#/components/responses/BadRequest'
//  *       401:
//  *         $ref: '#/components/responses/Unauthorized'
//  *       403:
//  *         $ref: '#/components/responses/Forbidden'
//  *       409:
//  *         description: Event with this slug already exists
//  *         content:
//  *           application/json:
//  *             schema:
//  *               $ref: '#/components/schemas/Error'
//  *       422:
//  *         $ref: '#/components/responses/ValidationError'
//  */
// router.post('/',
//   resolveOrganizationTenant(),
//   verifyTenantAccess(),
//   validate(createEventSchema),
//   eventController.createEvent
// );

// /**
//  * @swagger
//  * /organizations/{organizationSlug}/events/{eventId}:
//  *   put:
//  *     summary: Update an event
//  *     description: Update an existing event
//  *     tags: [Events]
//  *     security:
//  *       - bearerAuth: []
//  *     parameters:
//  *       - in: path
//  *         name: organizationSlug
//  *         required: true
//  *         schema:
//  *           type: string
//  *         description: Slug of the organization
//  *       - in: path
//  *         name: eventId
//  *         required: true
//  *         schema:
//  *           type: string
//  *           format: uuid
//  *         description: ID of the event
//  *     requestBody:
//  *       required: true
//  *       content:
//  *         application/json:
//  *           schema:
//  *             type: object
//  *             properties:
//  *               title:
//  *                 type: string
//  *                 maxLength: 100
//  *               slug:
//  *                 type: string
//  *                 pattern: ^[a-z0-9-]+$
//  *                 maxLength: 50
//  *               eventType:
//  *                 type: string
//  *               description:
//  *                 type: string
//  *               location:
//  *                 type: object
//  *                 properties:
//  *                   name:
//  *                     type: string
//  *                   address:
//  *                     type: string
//  *                   googleMapsUrl:
//  *                     type: string
//  *                     format: uri
//  *                   coordinates:
//  *                     type: object
//  *                     properties:
//  *                       latitude:
//  *                         type: number
//  *                       longitude:
//  *                         type: number
//  *               themeColor:
//  *                 type: string
//  *                 pattern: ^#[0-9A-F]{6}$
//  *               accentColor:
//  *                 type: string
//  *                 pattern: ^#[0-9A-F]{6}$
//  *               fontFamily:
//  *                 type: string
//  *               startDate:
//  *                 type: string
//  *                 format: date-time
//  *               endDate:
//  *                 type: string
//  *                 format: date-time
//  *               timezone:
//  *                 type: string
//  *               rsvpDeadline:
//  *                 type: string
//  *                 format: date-time
//  *               status:
//  *                 type: string
//  *                 enum: [draft, published, archived]
//  *               visibility:
//  *                 type: string
//  *                 enum: [public, private, password-protected]
//  *     responses:
//  *       200:
//  *         description: Event updated successfully
//  *         content:
//  *           application/json:
//  *             schema:
//  *               type: object
//  *               properties:
//  *                 status:
//  *                   type: string
//  *                   example: success
//  *                 data:
//  *                   $ref: '#/components/schemas/Event'
//  *       400:
//  *         $ref: '#/components/responses/BadRequest'
//  *       401:
//  *         $ref: '#/components/responses/Unauthorized'
//  *       403:
//  *         $ref: '#/components/responses/Forbidden'
//  *       404:
//  *         $ref: '#/components/responses/NotFound'
//  *       409:
//  *         description: Event with this slug already exists
//  *         content:
//  *           application/json:
//  *             schema:
//  *               $ref: '#/components/schemas/Error'
//  *       422:
//  *         $ref: '#/components/responses/ValidationError'
//  */
// router.put('/:eventId',
//   resolveOrganizationTenant(),
//   verifyTenantAccess(),
//   validate(updateEventSchema),
//   eventController.updateEvent
// );

// /**
//  * @swagger
//  * /organizations/{organizationSlug}/events/{eventId}/settings:
//  *   patch:
//  *     summary: Update event settings
//  *     description: Update settings for an existing event
//  *     tags: [Events]
//  *     security:
//  *       - bearerAuth: []
//  *     parameters:
//  *       - in: path
//  *         name: organizationSlug
//  *         required: true
//  *         schema:
//  *           type: string
//  *         description: Slug of the organization
//  *       - in: path
//  *         name: eventId
//  *         required: true
//  *         schema:
//  *           type: string
//  *           format: uuid
//  *         description: ID of the event
//  *     requestBody:
//  *       required: true
//  *       content:
//  *         application/json:
//  *           schema:
//  *             type: object
//  *             minProperties: 1
//  *             properties:
//  *               allowPlusOnes:
//  *                 type: boolean
//  *               maxPlusOnesPerGuest:
//  *                 type: integer
//  *                 minimum: 0
//  *               collectMealPreferences:
//  *                 type: boolean
//  *               collectDietaryRestrictions:
//  *                 type: boolean
//  *               collectSongRequests:
//  *                 type: boolean
//  *               passwordProtection:
//  *                 type: object
//  *                 properties:
//  *                   enabled:
//  *                     type: boolean
//  *                   password:
//  *                     type: string
//  *               customQuestions:
//  *                 type: array
//  *                 items:
//  *                   type: object
//  *                   required:
//  *                     - id
//  *                     - type
//  *                     - label
//  *                   properties:
//  *                     id:
//  *                       type: string
//  *                     type:
//  *                       type: string
//  *                     label:
//  *                       type: string
//  *                     required:
//  *                       type: boolean
//  *                       default: false
//  *                     options:
//  *                       type: array
//  *                       items:
//  *                         type: string
//  *               emailSettings:
//  *                 type: object
//  *                 properties:
//  *                   sendThankYou:
//  *                     type: boolean
//  *                   sendReminders:
//  *                     type: boolean
//  *                   reminderDays:
//  *                     type: integer
//  *                     minimum: 1
//  *     responses:
//  *       200:
//  *         description: Event settings updated successfully
//  *         content:
//  *           application/json:
//  *             schema:
//  *               type: object
//  *               properties:
//  *                 status:
//  *                   type: string
//  *                   example: success
//  *                 data:
//  *                   $ref: '#/components/schemas/Event'
//  *       400:
//  *         $ref: '#/components/responses/BadRequest'
//  *       401:
//  *         $ref: '#/components/responses/Unauthorized'
//  *       403:
//  *         $ref: '#/components/responses/Forbidden'
//  *       404:
//  *         $ref: '#/components/responses/NotFound'
//  *       422:
//  *         $ref: '#/components/responses/ValidationError'
//  */
// router.patch('/:eventId/settings',
//   resolveOrganizationTenant(),
//   verifyTenantAccess(),
//   validate(updateEventSettingsSchema),
//   eventController.updateEventSettings
// );

// /**
//  * @swagger
//  * /organizations/{organizationSlug}/events/{eventId}:
//  *   delete:
//  *     summary: Delete an event
//  *     description: Soft delete an event
//  *     tags: [Events]
//  *     security:
//  *       - bearerAuth: []
//  *     parameters:
//  *       - in: path
//  *         name: organizationSlug
//  *         required: true
//  *         schema:
//  *           type: string
//  *         description: Slug of the organization
//  *       - in: path
//  *         name: eventId
//  *         required: true
//  *         schema:
//  *           type: string
//  *           format: uuid
//  *         description: ID of the event
//  *     responses:
//  *       200:
//  *         description: Event deleted successfully
//  *         content:
//  *           application/json:
//  *             schema:
//  *               type: object
//  *               properties:
//  *                 status:
//  *                   type: string
//  *                   example: success
//  *                 data:
//  *                   type: null
//  *       401:
//  *         $ref: '#/components/responses/Unauthorized'
//  *       403:
//  *         $ref: '#/components/responses/Forbidden'
//  *       404:
//  *         $ref: '#/components/responses/NotFound'
//  */
// router.delete('/:eventId',
//   resolveOrganizationTenant(),
//   verifyTenantAccess(),
//   eventController.deleteEvent
// );

// /**
//  * @swagger
//  * /organizations/{organizationSlug}/events/{eventId}/statistics:
//  *   get:
//  *     summary: Get event statistics
//  *     description: Get statistics for an event including guest and RSVP counts
//  *     tags: [Events]
//  *     security:
//  *       - bearerAuth: []
//  *     parameters:
//  *       - in: path
//  *         name: organizationSlug
//  *         required: true
//  *         schema:
//  *           type: string
//  *         description: Slug of the organization
//  *       - in: path
//  *         name: eventId
//  *         required: true
//  *         schema:
//  *           type: string
//  *           format: uuid
//  *         description: ID of the event
//  *     responses:
//  *       200:
//  *         description: Event statistics retrieved successfully
//  *         content:
//  *           application/json:
//  *             schema:
//  *               type: object
//  *               properties:
//  *                 status:
//  *                   type: string
//  *                   example: success
//  *                 data:
//  *                   type: object
//  *                   properties:
//  *                     event:
//  *                       type: object
//  *                       properties:
//  *                         id:
//  *                           type: string
//  *                           format: uuid
//  *                         title:
//  *                           type: string
//  *                         status:
//  *                           type: string
//  *                     guests:
//  *                       type: object
//  *                       properties:
//  *                         total:
//  *                           type: integer
//  *                     rsvp:
//  *                       type: object
//  *                       properties:
//  *                         attending:
//  *                           type: integer
//  *                         notAttending:
//  *                           type: integer
//  *                         pending:
//  *                           type: integer
//  *                         total:
//  *                           type: integer
//  *                     attendees:
//  *                       type: object
//  *                       properties:
//  *                         confirmed:
//  *                           type: integer
//  *                         plusOnes:
//  *                           type: integer
//  *                         total:
//  *                           type: integer
//  *       401:
//  *         $ref: '#/components/responses/Unauthorized'
//  *       403:
//  *         $ref: '#/components/responses/Forbidden'
//  *       404:
//  *         $ref: '#/components/responses/NotFound'
//  */
// router.get('/:eventId/statistics',
//   resolveOrganizationTenant(),
//   verifyTenantAccess(),
//   eventController.getEventStatistics
// );

// /**
//  * @swagger
//  * /organizations/{organizationSlug}/events/{eventId}/publish:
//  *   post:
//  *     summary: Publish an event
//  *     description: Change an event's status to published
//  *     tags: [Events]
//  *     security:
//  *       - bearerAuth: []
//  *     parameters:
//  *       - in: path
//  *         name: organizationSlug
//  *         required: true
//  *         schema:
//  *           type: string
//  *         description: Slug of the organization
//  *       - in: path
//  *         name: eventId
//  *         required: true
//  *         schema:
//  *           type: string
//  *           format: uuid
//  *         description: ID of the event
//  *     responses:
//  *       200:
//  *         description: Event published successfully
//  *         content:
//  *           application/json:
//  *             schema:
//  *               type: object
//  *               properties:
//  *                 status:
//  *                   type: string
//  *                   example: success
//  *                 data:
//  *                   $ref: '#/components/schemas/Event'
//  *       401:
//  *         $ref: '#/components/responses/Unauthorized'
//  *       403:
//  *         $ref: '#/components/responses/Forbidden'
//  *       404:
//  *         $ref: '#/components/responses/NotFound'
//  */
// router.post('/:eventId/publish',
//   resolveOrganizationTenant(),
//   verifyTenantAccess(),
//   eventController.publishEvent
// );


// router.post('/:eventId/unpublish',
//   resolveOrganizationTenant(),
//   verifyTenantAccess(),
//   eventController.unpublishEvent
// );

// router.post('/:eventId/archive',
//   resolveOrganizationTenant(),
//   verifyTenantAccess(),
//   eventController.archiveEvent
// );

// module.exports = router;

// src/routes/events.js
const express = require('express');
const eventController = require('../controllers/eventController');
const validate = require('../middleware/validationMiddleware');
const { 
  createEventSchema, 
  updateEventSchema, 
  updateEventSettingsSchema,
  eventFilterSchema
} = require('../validation/eventValidation');
const { resolveOrganizationTenant, verifyTenantAccess } = require('../middleware/tenantMiddleware');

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
 *     summary: List events for an organization
 *     description: Retrieve a list of events with pagination and filtering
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
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 10
 *         description: Number of items per page
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [draft, published, archived]
 *         description: Filter by event status
 *       - in: query
 *         name: eventType
 *         schema:
 *           type: string
 *         description: Filter by event type
 *       - in: query
 *         name: visibility
 *         schema:
 *           type: string
 *           enum: [public, private, password-protected]
 *         description: Filter by event visibility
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
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     page:
 *                       type: integer
 *                       example: 1
 *                     limit:
 *                       type: integer
 *                       example: 10
 *                     totalItems:
 *                       type: integer
 *                       example: 25
 *                     totalPages:
 *                       type: integer
 *                       example: 3
 *                     hasNextPage:
 *                       type: boolean
 *                       example: true
 *                     hasPreviousPage:
 *                       type: boolean
 *                       example: false
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */
router.get('/',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  validate(eventFilterSchema, 'query'),
  eventController.listEvents
);

/**
 * @swagger
 * /organizations/{organizationSlug}/events/{eventId}:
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
 *         name: eventId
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
router.get('/:eventId',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  eventController.getEventById
);

/**
 * @swagger
 * /organizations/{organizationSlug}/events/slug/{eventSlug}:
 *   get:
 *     summary: Get event by slug
 *     description: Retrieve a specific event by its slug with detailed information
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
 *         name: eventSlug
 *         required: true
 *         schema:
 *           type: string
 *         description: Slug of the event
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
router.get('/slug/:eventSlug',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  eventController.getEventBySlug
);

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
 *                 maxLength: 100
 *                 example: John & Sarah's Wedding
 *               slug:
 *                 type: string
 *                 pattern: ^[a-z0-9-]+$
 *                 maxLength: 50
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
 *                   googleMapsUrl:
 *                     type: string
 *                     format: uri
 *                     example: https://goo.gl/maps/example123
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
 *                 pattern: ^#[0-9A-F]{6}$
 *                 example: '#3f51b5'
 *               accentColor:
 *                 type: string
 *                 pattern: ^#[0-9A-F]{6}$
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
 *                 default: draft
 *                 example: draft
 *               visibility:
 *                 type: string
 *                 enum: [public, private, password-protected]
 *                 default: private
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
router.post('/',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  validate(createEventSchema),
  eventController.createEvent
);

/**
 * @swagger
 * /organizations/{organizationSlug}/events/{eventId}:
 *   put:
 *     summary: Update an event
 *     description: Update an existing event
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
 *         name: eventId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the event
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 maxLength: 100
 *               slug:
 *                 type: string
 *                 pattern: ^[a-z0-9-]+$
 *                 maxLength: 50
 *               eventType:
 *                 type: string
 *               description:
 *                 type: string
 *               location:
 *                 type: object
 *                 properties:
 *                   name:
 *                     type: string
 *                   address:
 *                     type: string
 *                   googleMapsUrl:
 *                     type: string
 *                     format: uri
 *                   coordinates:
 *                     type: object
 *                     properties:
 *                       latitude:
 *                         type: number
 *                       longitude:
 *                         type: number
 *               themeColor:
 *                 type: string
 *                 pattern: ^#[0-9A-F]{6}$
 *               accentColor:
 *                 type: string
 *                 pattern: ^#[0-9A-F]{6}$
 *               fontFamily:
 *                 type: string
 *               startDate:
 *                 type: string
 *                 format: date-time
 *               endDate:
 *                 type: string
 *                 format: date-time
 *               timezone:
 *                 type: string
 *               rsvpDeadline:
 *                 type: string
 *                 format: date-time
 *               status:
 *                 type: string
 *                 enum: [draft, published, archived]
 *               visibility:
 *                 type: string
 *                 enum: [public, private, password-protected]
 *     responses:
 *       200:
 *         description: Event updated successfully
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
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *       409:
 *         description: Event with this slug already exists
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       422:
 *         $ref: '#/components/responses/ValidationError'
 */
router.put('/:eventId',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  validate(updateEventSchema),
  eventController.updateEvent
);

/**
 * @swagger
 * /organizations/{organizationSlug}/events/{eventId}/settings:
 *   patch:
 *     summary: Update event settings
 *     description: Update settings for an existing event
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
 *         name: eventId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the event
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             minProperties: 1
 *             properties:
 *               allowPlusOnes:
 *                 type: boolean
 *               maxPlusOnesPerGuest:
 *                 type: integer
 *                 minimum: 0
 *               collectMealPreferences:
 *                 type: boolean
 *               collectDietaryRestrictions:
 *                 type: boolean
 *               collectSongRequests:
 *                 type: boolean
 *               passwordProtection:
 *                 type: object
 *                 properties:
 *                   enabled:
 *                     type: boolean
 *                   password:
 *                     type: string
 *               customQuestions:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required:
 *                     - id
 *                     - type
 *                     - label
 *                   properties:
 *                     id:
 *                       type: string
 *                     type:
 *                       type: string
 *                     label:
 *                       type: string
 *                     required:
 *                       type: boolean
 *                       default: false
 *                     options:
 *                       type: array
 *                       items:
 *                         type: string
 *               emailSettings:
 *                 type: object
 *                 properties:
 *                   sendThankYou:
 *                     type: boolean
 *                   sendReminders:
 *                     type: boolean
 *                   reminderDays:
 *                     type: integer
 *                     minimum: 1
 *     responses:
 *       200:
 *         description: Event settings updated successfully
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
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *       422:
 *         $ref: '#/components/responses/ValidationError'
 */
router.patch('/:eventId/settings',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  validate(updateEventSettingsSchema),
  eventController.updateEventSettings
);

/**
 * @swagger
 * /organizations/{organizationSlug}/events/{eventId}:
 *   delete:
 *     summary: Delete an event
 *     description: Soft delete an event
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
 *         name: eventId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the event
 *     responses:
 *       200:
 *         description: Event deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: null
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */
router.delete('/:eventId',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  eventController.deleteEvent
);

/**
 * @swagger
 * /organizations/{organizationSlug}/events/{eventId}/statistics:
 *   get:
 *     summary: Get event statistics
 *     description: Get statistics for an event including guest and RSVP counts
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
 *         name: eventId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the event
 *     responses:
 *       200:
 *         description: Event statistics retrieved successfully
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
router.get('/:eventId/statistics',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  eventController.getEventStatistics
);

/**
 * @swagger
 * /organizations/{organizationSlug}/events/{eventId}/publish:
 *   post:
 *     summary: Publish an event
 *     description: Change an event's status to published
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
 *         name: eventId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the event
 *     responses:
 *       200:
 *         description: Event published successfully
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
router.post('/:eventId/publish',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  eventController.publishEvent
);

/**
 * @swagger
 * /organizations/{organizationSlug}/events/{eventId}/unpublish:
 *   post:
 *     summary: Unpublish an event
 *     description: Change an event's status to draft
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
 *         name: eventId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the event
 *     responses:
 *       200:
 *         description: Event unpublished successfully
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
router.post('/:eventId/unpublish',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  eventController.unpublishEvent
);

/**
 * @swagger
 * /organizations/{organizationSlug}/events/{eventId}/archive:
 *   post:
 *     summary: Archive an event
 *     description: Change an event's status to archived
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
 *         name: eventId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the event
 *     responses:
 *       200:
 *         description: Event archived successfully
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
router.post('/:eventId/archive',
  resolveOrganizationTenant(),
  verifyTenantAccess(),
  eventController.archiveEvent
);

module.exports = router;