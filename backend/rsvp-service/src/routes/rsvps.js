// const express = require('express');
// const { resolveOrganizationTenant, verifyTenantAccess } = require('../middleware/tenantMiddleware');
// const { rsvpService } = require('../services');
// const { NotFoundError } = require('../errors');

// const router = express.Router({ mergeParams: true });

// /**
//  * @route   GET /api/v1/organizations/:organizationSlug/events/:eventId/rsvps
//  * @desc    Get all RSVPs for an event with guest info
//  * @access  Private
//  */
// router.get('/',
//   resolveOrganizationTenant(),
//   verifyTenantAccess(),
//   async (req, res, next) => {
//     try {
//       // Set eventId in context for tenant scoping
//       req.requestContext.setEventId(req.params.eventId);
      
//       const filters = {
//         status: req.query.status,
//         guestName: req.query.guestName,
//         scheduleItemId: req.query.scheduleItemId
//       };
      
//       const rsvps = await rsvpService.findAllWithGuestInfo(filters);
      
//       res.json({
//         status: 'success',
//         data: rsvps
//       });
//     } catch (error) {
//       next(error);
//     }
//   }
// );

// /**
//  * @route   GET /api/v1/organizations/:organizationSlug/events/:eventId/rsvps/:id
//  * @desc    Get RSVP by ID
//  * @access  Private
//  */
// router.get('/:id',
//   resolveOrganizationTenant(),
//   verifyTenantAccess(),
//   async (req, res, next) => {
//     try {
//       // Set eventId in context for tenant scoping
//       req.requestContext.setEventId(req.params.eventId);
      
//       const rsvp = await rsvpService.findById(req.params.id);
      
//       res.json({
//         status: 'success',
//         data: rsvp
//       });
//     } catch (error) {
//       next(error);
//     }
//   }
// );

// /**
//  * @route   PUT /api/v1/organizations/:organizationSlug/events/:eventId/rsvps/:id
//  * @desc    Update an RSVP
//  * @access  Private
//  */
// router.put('/:id',
//   resolveOrganizationTenant(),
//   verifyTenantAccess(),
//   async (req, res, next) => {
//     try {
//       // Set eventId in context for tenant scoping
//       req.requestContext.setEventId(req.params.eventId);
      
//       const rsvp = await rsvpService.update(req.params.id, req.body);
      
//       res.json({
//         status: 'success',
//         data: rsvp
//       });
//     } catch (error) {
//       next(error);
//     }
//   }
// );

// /**
//  * @route   PATCH /api/v1/organizations/:organizationSlug/events/:eventId/rsvps/:id/status
//  * @desc    Update RSVP status
//  * @access  Private
//  */
// router.patch('/:id/status',
//   resolveOrganizationTenant(),
//   verifyTenantAccess(),
//   async (req, res, next) => {
//     try {
//       // Set eventId in context for tenant scoping
//       req.requestContext.setEventId(req.params.eventId);
      
//       const { status } = req.body;
      
//       if (!status || !['attending', 'not_attending', 'pending'].includes(status)) {
//         throw new ValidationError('Invalid status value');
//       }
      
//       const rsvp = await rsvpService.updateStatus(req.params.id, status);
      
//       res.json({
//         status: 'success',
//         data: rsvp
//       });
//     } catch (error) {
//       next(error);
//     }
//   }
// );

// /**
//  * @route   PATCH /api/v1/organizations/:organizationSlug/events/:eventId/rsvps/:id/schedule-items/:scheduleItemId
//  * @desc    Update RSVP schedule item attendance
//  * @access  Private
//  */
// router.patch('/:id/schedule-items/:scheduleItemId',
//   resolveOrganizationTenant(),
//   verifyTenantAccess(),
//   async (req, res, next) => {
//     try {
//       // Set eventId in context for tenant scoping
//       req.requestContext.setEventId(req.params.eventId);
      
//       const { attending } = req.body;
      
//       if (attending === undefined) {
//         throw new ValidationError('Attending status is required');
//       }
      
//       const rsvp = await rsvpService.updateScheduleItemAttendance(
//         req.params.id,
//         req.params.scheduleItemId,
//         !!attending
//       );
      
//       res.json({
//         status: 'success',
//         data: rsvp
//       });
//     } catch (error) {
//       next(error);
//     }
//   }
// );

// /**
//  * @route   GET /api/v1/organizations/:organizationSlug/events/:eventId/rsvps/statistics
//  * @desc    Get RSVP statistics
//  * @access  Private
//  */
// router.get('/statistics',
//   resolveOrganizationTenant(),
//   verifyTenantAccess(),
//   async (req, res, next) => {
//     try {
//       // Set eventId in context for tenant scoping
//       req.requestContext.setEventId(req.params.eventId);
      
//       const statistics = await rsvpService.getRSVPStatistics();
      
//       res.json({
//         status: 'success',
//         data: statistics
//       });
//     } catch (error) {
//       next(error);
//     }
//   }
// );

// module.exports = router;

// src/routes/rsvps.js
const express = require('express');
const rsvpController = require('../controllers/rsvpController');
const validate = require('../middleware/validationMiddleware');
const { resolveOrganizationTenant, resolveEventTenant, verifyTenantAccess } = require('../middleware/tenantMiddleware');
const { 
  submitRSVPSchema, 
  updateRSVPSchema, 
  updateRSVPStatusSchema, 
  updateScheduleItemSchema,
  rsvpFilterSchema,
  rsvpByInvitationCodeSchema
} = require('../validation/rsvpValidation');

const router = express.Router({ mergeParams: true });

/**
 * @swagger
 * tags:
 *   name: RSVPs
 *   description: RSVP management
 */

/**
 * @swagger
 * /api/v1/organizations/{organizationSlug}/events/{eventId}/rsvps:
 *   get:
 *     summary: List RSVPs
 *     description: Retrieve a list of RSVPs with guest information, pagination, and filtering
 *     tags: [RSVPs]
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
 *           enum: [attending, not_attending, pending, maybe]
 *         description: Filter by RSVP status
 *       - in: query
 *         name: guestName
 *         schema:
 *           type: string
 *         description: Filter by guest name (partial match)
 *       - in: query
 *         name: scheduleItemId
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter by schedule item attendance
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
 *                     $ref: '#/components/schemas/RSVPWithGuest'
 *                 pagination:
 *                   $ref: '#/components/schemas/Pagination'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */
router.get('/',
  resolveOrganizationTenant(),
  resolveEventTenant(),
  verifyTenantAccess(),
  validate(rsvpFilterSchema, 'query'),
  rsvpController.listRSVPs
);

/**
 * @swagger
 * /api/v1/organizations/{organizationSlug}/events/{eventId}/rsvps/statistics:
 *   get:
 *     summary: Get RSVP statistics
 *     description: Retrieve statistics about RSVPs for an event
 *     tags: [RSVPs]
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
 *                   type: object
 *                   properties:
 *                     byStatus:
 *                       type: object
 *                       properties:
 *                         attending:
 *                           type: object
 *                           properties:
 *                             count:
 *                               type: integer
 *                               example: 45
 *                             plusOnes:
 *                               type: integer
 *                               example: 15
 *                         not_attending:
 *                           type: object
 *                           properties:
 *                             count:
 *                               type: integer
 *                               example: 20
 *                             plusOnes:
 *                               type: integer
 *                               example: 0
 *                         pending:
 *                           type: object
 *                           properties:
 *                             count:
 *                               type: integer
 *                               example: 35
 *                             plusOnes:
 *                               type: integer
 *                               example: 0
 *                         maybe:
 *                           type: object
 *                           properties:
 *                             count:
 *                               type: integer
 *                               example: 10
 *                             plusOnes:
 *                               type: integer
 *                               example: 0
 *                     totalAttending:
 *                       type: integer
 *                       example: 60
 *                     totalResponded:
 *                       type: integer
 *                       example: 75
 *                     totalGuests:
 *                       type: integer
 *                       example: 110
 *                     responseRate:
 *                       type: integer
 *                       example: 68
 *                     dietaryRestrictions:
 *                       type: object
 *                       example:
 *                         "Vegetarian": 15
 *                         "Vegan": 5
 *                         "Gluten-free": 8
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */
router.get('/statistics',
  resolveOrganizationTenant(),
  resolveEventTenant(),
  verifyTenantAccess(),
  rsvpController.getRSVPStatistics
);

/**
 * @swagger
 * /api/v1/organizations/{organizationSlug}/events/{eventId}/rsvps/{id}:
 *   get:
 *     summary: Get RSVP by ID
 *     description: Retrieve a specific RSVP by its ID
 *     tags: [RSVPs]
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
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the RSVP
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
 *                   $ref: '#/components/schemas/RSVP'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */
router.get('/:id',
  resolveOrganizationTenant(),
  resolveEventTenant(),
  verifyTenantAccess(),
  rsvpController.getRSVPById
);

/**
 * @swagger
 * /api/v1/organizations/{organizationSlug}/events/{eventId}/guests/{guestId}/rsvp:
 *   get:
 *     summary: Get RSVP by guest ID
 *     description: Retrieve RSVP information for a specific guest
 *     tags: [RSVPs]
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
 *       - in: path
 *         name: guestId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the guest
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
 *                   $ref: '#/components/schemas/RSVP'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */
router.get('/guests/:guestId/rsvp',
  resolveOrganizationTenant(),
  resolveEventTenant(),
  verifyTenantAccess(),
  rsvpController.getRSVPByGuestId
);

/**
 * @swagger
 * /api/v1/organizations/{organizationSlug}/events/{eventId}/guests/{guestId}/rsvp:
 *   post:
 *     summary: Submit RSVP for a guest
 *     description: Submit or update an RSVP for a specific guest
 *     tags: [RSVPs]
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
 *       - in: path
 *         name: guestId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the guest
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RSVPInput'
 *     responses:
 *       201:
 *         description: RSVP submitted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   $ref: '#/components/schemas/RSVP'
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
router.post('/guests/:guestId/rsvp',
  resolveOrganizationTenant(),
  resolveEventTenant(),
  verifyTenantAccess(),
  validate(submitRSVPSchema),
  rsvpController.submitRSVP
);

/**
 * @swagger
 * /api/v1/rsvp/{invitationCode}:
 *   post:
 *     summary: Submit RSVP by invitation code
 *     description: Public endpoint to submit RSVP using an invitation code
 *     tags: [RSVPs]
 *     parameters:
 *       - in: path
 *         name: invitationCode
 *         required: true
 *         schema:
 *           type: string
 *         description: Guest invitation code
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RSVPInput'
 *     responses:
 *       201:
 *         description: RSVP submitted successfully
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
 *                     rsvp:
 *                       $ref: '#/components/schemas/RSVP'
 *                     guest:
 *                       type: object
 *                       properties:
 *                         id:
 *                           type: string
 *                           format: uuid
 *                         fullName:
 *                           type: string
 *                         invitationCode:
 *                           type: string
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *       422:
 *         $ref: '#/components/responses/ValidationError'
 */
router.post('/invitation/:invitationCode',
  validate(submitRSVPSchema),
  rsvpController.submitRSVPByInvitationCode
);

/**
 * @swagger
 * /api/v1/organizations/{organizationSlug}/events/{eventId}/rsvps/{id}:
 *   put:
 *     summary: Update an RSVP
 *     description: Update an existing RSVP
 *     tags: [RSVPs]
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
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the RSVP
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RSVPUpdateInput'
 *     responses:
 *       200:
 *         description: RSVP updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   $ref: '#/components/schemas/RSVP'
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
router.put('/:id',
  resolveOrganizationTenant(),
  resolveEventTenant(),
  verifyTenantAccess(),
  validate(updateRSVPSchema),
  rsvpController.updateRSVP
);

/**
 * @swagger
 * /api/v1/organizations/{organizationSlug}/events/{eventId}/rsvps/{id}/status:
 *   patch:
 *     summary: Update RSVP status
 *     description: Update the status of an RSVP
 *     tags: [RSVPs]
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
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the RSVP
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [attending, not_attending, pending, maybe]
 *                 example: attending
 *     responses:
 *       200:
 *         description: RSVP status updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   $ref: '#/components/schemas/RSVP'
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
router.patch('/:id/status',
  resolveOrganizationTenant(),
  resolveEventTenant(),
  verifyTenantAccess(),
  validate(updateRSVPStatusSchema),
  rsvpController.updateRSVPStatus
);

/**
 * @swagger
 * /api/v1/organizations/{organizationSlug}/events/{eventId}/rsvps/{id}/schedule-items/{scheduleItemId}:
 *   patch:
 *     summary: Update schedule item attendance
 *     description: Update a guest's attendance for a specific schedule item
 *     tags: [RSVPs]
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
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the RSVP
 *       - in: path
 *         name: scheduleItemId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the schedule item
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - attending
 *             properties:
 *               attending:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: Schedule item attendance updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   $ref: '#/components/schemas/RSVP'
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
router.patch('/:id/schedule-items/:scheduleItemId',
  resolveOrganizationTenant(),
  resolveEventTenant(),
  verifyTenantAccess(),
  validate(updateScheduleItemSchema),
  rsvpController.updateScheduleItemAttendance
);

/**
 * @swagger
 * components:
 *   schemas:
 *     RSVP:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           description: Unique identifier for the RSVP
 *         guestId:
 *           type: string
 *           format: uuid
 *           description: ID of the guest this RSVP belongs to
 *         eventId:
 *           type: string
 *           format: uuid
 *           description: ID of the event
 *         status:
 *           type: string
 *           enum: [pending, attending, not_attending, maybe]
 *           description: RSVP status
 *         responseDate:
 *           type: string
 *           format: date-time
 *           description: Date when the RSVP was submitted
 *         plusOneCount:
 *           type: integer
 *           minimum: 0
 *           description: Number of additional guests
 *         scheduleItems:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               id:
 *                 type: string
 *                 format: uuid
 *                 description: ID of the schedule item
 *               attending:
 *                 type: boolean
 *                 description: Whether the guest is attending this item
 *           description: Schedule items the guest will attend
 *         mealPreferences:
 *           type: object
 *           description: Meal selection preferences
 *         dietaryRestrictions:
 *           type: array
 *           items:
 *             type: string
 *           description: List of dietary restrictions
 *         attireChoices:
 *           type: object
 *           description: Attire preferences or selections
 *         formResponses:
 *           type: object
 *           description: Responses to custom form fields
 *         comments:
 *           type: string
 *           description: Additional comments from the guest
 *         songRequests:
 *           type: array
 *           items:
 *             type: string
 *           description: Song requests from the guest
 *         notificationSettings:
 *           type: object
 *           properties:
 *             email:
 *               type: boolean
 *             sms:
 *               type: boolean
 *           description: Guest notification preferences
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *       example:
 *         id: "123e4567-e89b-12d3-a456-426614174000"
 *         guestId: "123e4567-e89b-12d3-a456-426614174001"
 *         eventId: "123e4567-e89b-12d3-a456-426614174002"
 *         status: "attending"
 *         responseDate: "2023-01-15T14:30:00Z"
 *         plusOneCount: 1
 *         scheduleItems: [
 *           {
 *             id: "123e4567-e89b-12d3-a456-426614174010",
 *             attending: true
 *           },
 *           {
 *             id: "123e4567-e89b-12d3-a456-426614174011",
 *             attending: false
 *           }
 *         ]
 *         mealPreferences: {
 *           main: "chicken",
 *           dessert: "cake"
 *         }
 *         dietaryRestrictions: ["Gluten-free"]
 *         comments: "Looking forward to the event!"
 *         songRequests: ["Dancing Queen", "Sweet Caroline"]
 *         notificationSettings: {
 *           email: true,
 *           sms: false
 *         }
 *         createdAt: "2023-01-10T12:00:00Z"
 *         updatedAt: "2023-01-15T14:30:00Z"
 *     
 *     RSVPWithGuest:
 *       allOf:
 *         - $ref: '#/components/schemas/RSVP'
 *         - type: object
 *           properties:
 *             guest:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   format: uuid
 *                 fullName:
 *                   type: string
 *                 firstName:
 *                   type: string
 *                 lastName:
 *                   type: string
 *                 email:
 *                   type: string
 *                   format: email
 *                 invitationCode:
 *                   type: string
 *                 type:
 *                   type: string
 *                   enum: [primary, plus_one]
 *                 allowedPlusOnes:
 *                   type: integer
 *                   minimum: 0
 *               description: Guest information
 *           example:
 *             guest:
 *               id: "123e4567-e89b-12d3-a456-426614174001"
 *               fullName: "John Doe"
 *               firstName: "John"
 *               lastName: "Doe"
 *               email: "john.doe@example.com"
 *               invitationCode: "ABC123"
 *               type: "primary"
 *               allowedPlusOnes: 2
 *     
 *     RSVPInput:
 *       type: object
 *       required:
 *         - status
 *       properties:
 *         status:
 *           type: string
 *           enum: [attending, not_attending, pending, maybe]
 *           description: RSVP status
 *         plusOneCount:
 *           type: integer
 *           minimum: 0
 *           default: 0
 *           description: Number of additional guests
 *         mealPreferences:
 *           type: object
 *           description: Meal selection preferences
 *         dietaryRestrictions:
 *           type: array
 *           items:
 *             type: string
 *           description: List of dietary restrictions
 *         comments:
 *           type: string
 *           description: Additional comments from the guest
 *         songRequests:
 *           type: array
 *           items:
 *             type: string
 *           description: Song requests from the guest
 *         scheduleItems:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               id:
 *                 type: string
 *                 format: uuid
 *               attending:
 *                 type: boolean
 *           description: Schedule items the guest will attend
 *         attireChoices:
 *           type: object
 *           description: Attire preferences or selections
 *         formResponses:
 *           type: object
 *           description: Responses to custom form fields
 *         notificationSettings:
 *           type: object
 *           properties:
 *             email:
 *               type: boolean
 *               default: true
 *             sms:
 *               type: boolean
 *               default: false
 *           description: Guest notification preferences
 *       example:
 *         status: "attending"
 *         plusOneCount: 1
 *         mealPreferences: {
 *           main: "chicken",
 *           dessert: "cake"
 *         }
 *         dietaryRestrictions: ["Gluten-free"]
 *         comments: "Looking forward to the event!"
 *         songRequests: ["Dancing Queen", "Sweet Caroline"]
 *         scheduleItems: [
 *           {
 *             id: "123e4567-e89b-12d3-a456-426614174010",
 *             attending: true
 *           },
 *           {
 *             id: "123e4567-e89b-12d3-a456-426614174011",
 *             attending: false
 *           }
 *         ]
 *         notificationSettings: {
 *           email: true,
 *           sms: false
 *         }
 *     
 *     RSVPUpdateInput:
 *       type: object
 *       properties:
 *         status:
 *           type: string
 *           enum: [attending, not_attending, pending, maybe]
 *           description: RSVP status
 *         plusOneCount:
 *           type: integer
 *           minimum: 0
 *           description: Number of additional guests
 *         mealPreferences:
 *           type: object
 *           description: Meal selection preferences
 *         dietaryRestrictions:
 *           type: array
 *           items:
 *             type: string
 *           description: List of dietary restrictions
 *         comments:
 *           type: string
 *           description: Additional comments from the guest
 *         songRequests:
 *           type: array
 *           items:
 *             type: string
 *           description: Song requests from the guest
 *         scheduleItems:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               id:
 *                 type: string
 *                 format: uuid
 *               attending:
 *                 type: boolean
 *           description: Schedule items the guest will attend
 *         attireChoices:
 *           type: object
 *           description: Attire preferences or selections
 *         formResponses:
 *           type: object
 *           description: Responses to custom form fields
 *         notificationSettings:
 *           type: object
 *           properties:
 *             email:
 *               type: boolean
 *             sms:
 *               type: boolean
 *           description: Guest notification preferences
 *       example:
 *         status: "attending"
 *         plusOneCount: 1
 *         mealPreferences: {
 *           main: "vegetarian",
 *           dessert: "ice cream"
 *         }
 *         dietaryRestrictions: ["Lactose-intolerant"]
 *         comments: "Can I get a seat near the stage?"
 *     
 *     Pagination:
 *       type: object
 *       properties:
 *         page:
 *           type: integer
 *           example: 1
 *         limit:
 *           type: integer
 *           example: 10
 *         totalItems:
 *           type: integer
 *           example: 25
 *         totalPages:
 *           type: integer
 *           example: 3
 *         hasNextPage:
 *           type: boolean
 *           example: true
 *         hasPreviousPage:
 *           type: boolean
 *           example: false
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 *   responses:
 *     BadRequest:
 *       description: Bad request error
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 example: error
 *               message:
 *                 type: string
 *                 example: Bad request
 *     Unauthorized:
 *       description: Authentication error
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 example: error
 *               message:
 *                 type: string
 *                 example: Unauthorized
 *     Forbidden:
 *       description: Permission error
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 example: error
 *               message:
 *                 type: string
 *                 example: Forbidden
 *     NotFound:
 *       description: Resource not found
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 example: error
 *               message:
 *                 type: string
 *                 example: Resource not found
 *     ValidationError:
 *       description: Validation error
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 example: error
 *               message:
 *                 type: string
 *                 example: Validation error
 *               errors:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     field:
 *                       type: string
 *                       example: status
 *                     message:
 *                       type: string
 *                       example: must be one of [attending, not_attending, pending, maybe]
 */

module.exports = router;