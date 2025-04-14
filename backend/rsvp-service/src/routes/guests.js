
// src/routes/guests.js
const express = require('express');
const guestController = require('../controllers/guestController');
const validate = require('../middleware/validationMiddleware');
const { resolveOrganizationTenant, resolveEventTenant, verifyTenantAccess } = require('../middleware/tenantMiddleware');
const { createGuestSchema, updateGuestSchema, plusOneSchema, bulkImportSchema, guestFilterSchema, markInvitationSchema } = require('../validation/guestValidation');

const router = express.Router({ mergeParams: true });

/**
 * @swagger
 * tags:
 *   name: Guests
 *   description: Guest management
 */

/**
 * @swagger
 * /organizations/{organizationSlug}/events/{eventId}/guests:
 *   get:
 *     summary: List guests for an event
 *     description: Retrieve a list of guests with pagination and filtering
 *     tags: [Guests]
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
 *         name: name
 *         schema:
 *           type: string
 *         description: Filter by guest name (partial match)
 *       - in: query
 *         name: email
 *         schema:
 *           type: string
 *         description: Filter by guest email (partial match)
 *       - in: query
 *         name: group
 *         schema:
 *           type: string
 *         description: Filter by guest group
 *       - in: query
 *         name: table
 *         schema:
 *           type: string
 *         description: Filter by assigned table
 *       - in: query
 *         name: relationshipCategory
 *         schema:
 *           type: string
 *         description: Filter by relationship category
 *       - in: query
 *         name: invitationStatus
 *         schema:
 *           type: string
 *           enum: [not_sent, sent, delivered, failed]
 *         description: Filter by invitation status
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
 *                     $ref: '#/components/schemas/Guest'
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
  resolveEventTenant(),
  verifyTenantAccess(),
  validate(guestFilterSchema, 'query'),
  guestController.listGuests
);

/**
 * @swagger
 * /organizations/{organizationSlug}/events/{eventId}/guests/statistics:
 *   get:
 *     summary: Get guest statistics
 *     description: Retrieve statistics about guests for an event
 *     tags: [Guests]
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
 *                     total:
 *                       type: integer
 *                       example: 150
 *                     byRelationship:
 *                       type: object
 *                       example:
 *                         Family: 50
 *                         Friends: 75
 *                         Colleagues: 25
 *                     byInvitationStatus:
 *                       type: object
 *                       example:
 *                         not_sent: 25
 *                         sent: 100
 *                         delivered: 20
 *                         failed: 5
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
  guestController.getGuestStatistics
);

/**
 * @swagger
 * /organizations/{organizationSlug}/events/{eventId}/guests/{guestId}:
 *   get:
 *     summary: Get guest by ID
 *     description: Retrieve a specific guest by their ID
 *     tags: [Guests]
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
 *                   $ref: '#/components/schemas/Guest'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */
router.get('/:guestId',
  resolveOrganizationTenant(),
  resolveEventTenant(),
  verifyTenantAccess(),
  guestController.getGuestById
);

/**
 * @swagger
 * /organizations/{organizationSlug}/events/{eventId}/guests:
 *   post:
 *     summary: Create a new guest
 *     description: Add a new guest to an event
 *     tags: [Guests]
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
 *             $ref: '#/components/schemas/GuestInput'
 *     responses:
 *       201:
 *         description: Guest created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   $ref: '#/components/schemas/Guest'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       409:
 *         description: Guest with this email already exists
 *       422:
 *         $ref: '#/components/responses/ValidationError'
 */
router.post('/',
  resolveOrganizationTenant(),
  resolveEventTenant(),
  verifyTenantAccess(),
  validate(createGuestSchema),
  guestController.createGuest
);

/**
 * @swagger
 * /organizations/{organizationSlug}/events/{eventId}/guests/bulk-import:
 *   post:
 *     summary: Bulk import guests
 *     description: Add multiple guests to an event in a single operation
 *     tags: [Guests]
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
 *             required:
 *               - guests
 *             properties:
 *               guests:
 *                 type: array
 *                 items:
 *                   $ref: '#/components/schemas/GuestInput'
 *     responses:
 *       200:
 *         description: Guests imported successfully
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
 *                     successful:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Guest'
 *                     failed:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           data:
 *                             $ref: '#/components/schemas/GuestInput'
 *                           error:
 *                             type: string
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       422:
 *         $ref: '#/components/responses/ValidationError'
 */
router.post('/bulk-import',
  resolveOrganizationTenant(),
  resolveEventTenant(),
  verifyTenantAccess(),
  validate(bulkImportSchema),
  guestController.bulkImportGuests
);

/**
 * @swagger
 * /organizations/{organizationSlug}/events/{eventId}/guests/{guestId}:
 *   put:
 *     summary: Update a guest
 *     description: Update a guest's information
 *     tags: [Guests]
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
 *             $ref: '#/components/schemas/GuestUpdateInput'
 *     responses:
 *       200:
 *         description: Guest updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   $ref: '#/components/schemas/Guest'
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
router.put('/:guestId',
  resolveOrganizationTenant(),
  resolveEventTenant(),
  verifyTenantAccess(),
  validate(updateGuestSchema),
  guestController.updateGuest
);

/**
 * @swagger
 * /organizations/{organizationSlug}/events/{eventId}/guests/{guestId}:
 *   delete:
 *     summary: Delete a guest
 *     description: Soft delete a guest
 *     tags: [Guests]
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
 *         description: Guest deleted successfully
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
router.delete('/:guestId',
  resolveOrganizationTenant(),
  resolveEventTenant(),
  verifyTenantAccess(),
  guestController.deleteGuest
);

/**
 * @swagger
 * /organizations/{organizationSlug}/events/{eventId}/guests/{guestId}/plus-ones:
 *   post:
 *     summary: Create a plus-one guest
 *     description: Add a plus-one guest for a primary guest
 *     tags: [Guests]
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
 *         description: ID of the primary guest
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PlusOneInput'
 *     responses:
 *       201:
 *         description: Plus-one guest created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   $ref: '#/components/schemas/Guest'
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
router.post('/:guestId/plus-ones',
  resolveOrganizationTenant(),
  resolveEventTenant(),
  verifyTenantAccess(),
  validate(plusOneSchema),
  guestController.createPlusOne
);

/**
 * @swagger
 * /organizations/{organizationSlug}/events/{eventId}/guests/{guestId}/plus-ones:
 *   get:
 *     summary: Get plus-ones for a guest
 *     description: Retrieve all plus-ones for a primary guest
 *     tags: [Guests]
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
 *         description: ID of the primary guest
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
 *                     $ref: '#/components/schemas/Guest'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */
router.get('/:guestId/plus-ones',
  resolveOrganizationTenant(),
  resolveEventTenant(),
  verifyTenantAccess(),
  guestController.getPlusOnes
);

/**
 * @swagger
 * /organizations/{organizationSlug}/events/{eventId}/guests/{guestId}/mark-invitation-sent:
 *   post:
 *     summary: Mark guest invitation as sent
 *     description: Update a guest's invitation status to "sent"
 *     tags: [Guests]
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
 *             type: object
 *             properties:
 *               method:
 *                 type: string
 *                 enum: [email, sms, physical]
 *                 default: email
 *                 description: Method of invitation delivery
 *     responses:
 *       200:
 *         description: Invitation marked as sent successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   $ref: '#/components/schemas/Guest'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *       422:
 *         $ref: '#/components/responses/ValidationError'
 */
router.post('/:guestId/mark-invitation-sent',
  resolveOrganizationTenant(),
  resolveEventTenant(),
  verifyTenantAccess(),
  validate(markInvitationSchema),
  guestController.markInvitationSent
);

module.exports = router;