// src/routes/publicEvents.js
const express = require('express');
const { resolveEventTenant } = require('../middleware/tenantMiddleware');
const publicEventController = require('../controllers/publicEventController');
const validate = require('../middleware/validationMiddleware');
const { publicRSVPSchema, eventPasswordSchema } = require('../validation/publicEventValidation');

const router = express.Router();

/**
 * @swagger
 * /public/events/{eventSlug}:
 *   get:
 *     summary: Get public event details by slug
 *     description: Retrieve detailed information about a public event
 *     tags: [Public]
 *     security: []
 *     parameters:
 *       - in: path
 *         name: eventSlug
 *         required: true
 *         schema:
 *           type: string
 *         description: Slug of the event
 *       - in: query
 *         name: password
 *         schema:
 *           type: string
 *         description: Password for password-protected events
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
 *       403:
 *         description: Private or password-protected event
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Event not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/:eventSlug',
  validate(eventPasswordSchema, 'query'),
  publicEventController.getEventBySlug
);

/**
 * @swagger
 * /public/events/{eventSlug}/rsvp:
 *   post:
 *     summary: Submit RSVP by invitation code
 *     description: Submit an RSVP response for an event using the guest's invitation code
 *     tags: [Public]
 *     security: []
 *     parameters:
 *       - in: path
 *         name: eventSlug
 *         required: true
 *         schema:
 *           type: string
 *         description: Slug of the event
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - invitationCode
 *               - status
 *             properties:
 *               invitationCode:
 *                 type: string
 *                 example: ABCDEF
 *               status:
 *                 type: string
 *                 enum: [attending, not_attending, pending]
 *                 example: attending
 *               plusOneCount:
 *                 type: integer
 *                 example: 1
 *               mealPreferences:
 *                 type: object
 *                 example:
 *                   main: Beef
 *                   dessert: Cake
 *               dietaryRestrictions:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: [Gluten-free, Peanut allergy]
 *               comments:
 *                 type: string
 *                 example: Looking forward to it!
 *               songRequests:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: [Afrobeats, Hip Hop]
 *               scheduleItems:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                     attending:
 *                       type: boolean
 *                 example:
 *                   - id: 123e4567-e89b-12d3-a456-426614174004
 *                     attending: true
 *               formResponses:
 *                 type: object
 *                 example:
 *                   customQuestion1: Answer 1
 *                   customQuestion2: Answer 2
 *     responses:
 *       200:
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
 *         description: Invalid invitation code or event not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       422:
 *         $ref: '#/components/responses/ValidationError'
 */
router.post('/:eventSlug/rsvp',
  resolveEventTenant(),
  validate(publicRSVPSchema),
  publicEventController.submitRSVP
);

/**
 * @swagger
 * /public/events/{eventSlug}/guests/{invitationCode}:
 *   get:
 *     summary: Verify invitation code and return guest info
 *     description: Verifies an invitation code and returns basic guest information
 *     tags: [Public]
 *     security: []
 *     parameters:
 *       - in: path
 *         name: eventSlug
 *         required: true
 *         schema:
 *           type: string
 *         description: Slug of the event
 *       - in: path
 *         name: invitationCode
 *         required: true
 *         schema:
 *           type: string
 *         description: Guest invitation code
 *     responses:
 *       200:
 *         description: Invitation code verified successfully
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
 *                         allowedPlusOnes:
 *                           type: integer
 *                     rsvp:
 *                       oneOf:
 *                         - $ref: '#/components/schemas/RSVP'
 *                         - type: 'null'
 *       404:
 *         description: Invalid invitation code
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/:eventSlug/guests/:invitationCode',
  resolveEventTenant(),
  publicEventController.verifyInvitationCode
);

module.exports = router;