/**
 * @swagger
 * components:
 *   schemas:
 *     QRCode:
 *       type: object
 *       required:
 *         - qrId
 *         - eventId
 *         - qrCodeData
 *       properties:
 *         qrId:
 *           type: string
 *           description: Unique identifier for the QR code
 *         eventId:
 *           type: string
 *           description: ID of the associated event
 *         guestId:
 *           type: string
 *           description: ID of the guest (may be null for event QR codes)
 *         guestName:
 *           type: string
 *           description: Name of the guest (may be null for event QR codes)
 *         qrType:
 *           type: string
 *           description: Type of QR code or 'universal' for multi-purpose QR codes
 *         qrCodeData:
 *           type: string
 *           description: Base64 encoded QR code image (contains encrypted data)
 *         availableActions:
 *           type: array
 *           description: Actions that can be performed with this QR code
 *           items:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               maxUses:
 *                 type: integer
 *         expiresAt:
 *           type: string
 *           format: date-time
 *           description: Expiration time of the QR code (may be null if no expiration)
 *       example:
 *         qrId: "7c452d4a-34a2-4f7c-b17b-fb3e8e6b8f7a"
 *         eventId: "wedding-2025-04-26"
 *         qrType: "universal"
 *         qrCodeData: "data:image/png;base64,iVBORw0KGgoAA..."
 *         availableActions: [
 *           { "name": "rsvp", "description": "Pre-event RSVP submission" },
 *           { "name": "check-in", "description": "Initial venue entry" }
 *         ]
 *         expiresAt: "2025-04-26T23:59:59.999Z"
 *     
 *     QRType:
 *       type: object
 *       required:
 *         - name
 *         - action
 *       properties:
 *         name:
 *           type: string
 *           description: Unique name for this QR type
 *         maxUses:
 *           type: integer
 *           description: Maximum times this action can be used (null for unlimited)
 *         requires:
 *           type: string
 *           description: Name of another action that must be completed first
 *         expiresAfter:
 *           type: string
 *           description: Duration after which this action expires (e.g., "24h", "30d")
 *         action:
 *           type: string
 *           enum: [redirect, mark-attendance, track-movement]
 *           description: What happens when this QR code is scanned
 *         redirectUrl:
 *           type: string
 *           description: URL template for redirect actions
 *         description:
 *           type: string
 *           description: Human-readable description of this QR type
 *       example:
 *         name: "check-in"
 *         maxUses: 1
 *         requires: "rsvp"
 *         expiresAfter: "24h"
 *         action: "mark-attendance"
 *         description: "Initial venue entry"
 *     
 *     ValidationResponse:
 *       type: object
 *       required:
 *         - success
 *       properties:
 *         success:
 *           type: boolean
 *           description: Whether the QR code validation was successful
 *         action:
 *           type: string
 *           description: The action that was performed
 *         timestamp:
 *           type: string
 *           format: date-time
 *           description: When the validation occurred
 *         guestId:
 *           type: string
 *           description: The guest associated with this QR code
 *         message:
 *           type: string
 *           description: Success message
 *         redirectUrl:
 *           type: string
 *           description: URL to redirect to (for redirect actions)
 *         movementId:
 *           type: string
 *           description: ID of the recorded movement (for movement tracking)
 *         reason:
 *           type: string
 *           description: Error reason if validation failed
 *       example:
 *         success: true
 *         action: "check-in"
 *         guestId: "guest-123"
 *         timestamp: "2025-04-05T12:34:56.789Z"
 *         message: "Attendance recorded successfully"
 *     
 *     BatchQRResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *         total:
 *           type: integer
 *           description: Total number of QR codes requested
 *         successful:
 *           type: integer
 *           description: Number of QR codes successfully generated
 *         failed:
 *           type: integer
 *           description: Number of QR codes that failed to generate
 *         qrCodes:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/QRCode'
 *         errors:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               guestId:
 *                 type: string
 *               error:
 *                 type: string
 *       example:
 *         success: true
 *         total: 3
 *         successful: 2
 *         failed: 1
 *         qrCodes: [{...}, {...}]
 *         errors: [{"guestId": "invalid-id", "error": "Guest ID is required"}]
 *     
 *     EventStats:
 *       type: object
 *       properties:
 *         eventId:
 *           type: string
 *         totalQRCodes:
 *           type: integer
 *         qrCodesByType:
 *           type: object
 *         checkInStats:
 *           type: object
 *           properties:
 *             totalCheckIns:
 *               type: integer
 *             uniqueGuestsCheckedIn:
 *               type: integer
 *             checkInsByHour:
 *               type: object
 *             checkInsByLocation:
 *               type: object
 *         locationStats:
 *           type: object
 *       example:
 *         eventId: "wedding-2025-04-26"
 *         totalQRCodes: 150
 *         qrCodesByType: {"rsvp": 50, "check-in": 100}
 *         checkInStats: {
 *           "totalCheckIns": 75,
 *           "uniqueGuestsCheckedIn": 65,
 *           "checkInsByHour": {"2025-04-26 18:00": 45, "2025-04-26 19:00": 30}
 *         }
 */

/**
 * @swagger
 * tags:
 *   name: QR Codes
 *   description: QR code generation and validation
 */

/**
 * @swagger
 * tags:
 *   name: Event Configuration
 *   description: Event-specific QR code configuration
 */

/**
 * @swagger
 * /api/v1/qr/generate:
 *   post:
 *     summary: Generate a QR code
 *     tags: [QR Codes]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - eventId
 *             properties:
 *               eventId:
 *                 type: string
 *                 description: ID of the event
 *               guestId:
 *                 type: string
 *                 description: ID of the guest (optional)
 *               qrType:
 *                 type: string
 *                 description: Specific QR type or leave empty for universal QR code
 *               coupleName:
 *                 type: string
 *                 description: Name for subdomain generation
 *               baseUrl:
 *                 type: string
 *                 description: Base URL for the generated QR code
 *               customOptions:
 *                 type: object
 *                 description: Custom options for QR code generation
 *     responses:
 *       200:
 *         description: QR code generated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/QRCode'
 *       400:
 *         description: Invalid input parameters
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /api/v1/qr/validate:
 *   post:
 *     summary: Validate a QR code and perform its action
 *     tags: [QR Codes]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - qrPayload
 *             properties:
 *               qrPayload:
 *                 type: string
 *                 description: The encrypted payload extracted from the QR code
 *               intendedAction:
 *                 type: string
 *                 description: The specific action to perform (optional, will auto-detect if not provided)
 *               locationId:
 *                 type: string
 *                 description: ID of the location where the QR code was scanned (optional)
 *     responses:
 *       200:
 *         description: QR code validated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ValidationResponse'
 *       400:
 *         description: Invalid QR payload or action
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Prerequisites not met for the requested action
 *       404:
 *         description: QR code not found
 *       410:
 *         description: QR code expired
 *       429:
 *         description: Maximum uses reached or rate limited
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /api/v1/qr/batch:
 *   post:
 *     summary: Generate QR codes in batch for multiple guests
 *     tags: [QR Codes]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - eventId
 *               - guests
 *             properties:
 *               eventId:
 *                 type: string
 *                 description: ID of the event
 *               qrType:
 *                 type: string
 *                 description: Specific QR type or leave empty for universal QR codes
 *               coupleName:
 *                 type: string
 *                 description: Name for subdomain generation
 *               baseUrl:
 *                 type: string
 *                 description: Base URL for the generated QR codes
 *               guests:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required:
 *                     - guestId
 *                   properties:
 *                     guestId:
 *                       type: string
 *                     displayName:
 *                       type: string
 *               customOptions:
 *                 type: object
 *                 description: Custom options for QR code generation
 *     responses:
 *       200:
 *         description: QR codes generated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BatchQRResponse'
 *       400:
 *         description: Invalid input parameters
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /api/v1/qr/{qrId}:
 *   get:
 *     summary: Get a QR code by its ID
 *     tags: [QR Codes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: qrId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the QR code
 *     responses:
 *       200:
 *         description: QR code retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/QRCode'
 *       404:
 *         description: QR code not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /api/v1/qr/events/{eventId}/configure:
 *   post:
 *     summary: Configure QR types for an event
 *     tags: [Event Configuration]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: eventId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the event
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - qrTypes
 *             properties:
 *               qrTypes:
 *                 type: array
 *                 items:
 *                   $ref: '#/components/schemas/QRType'
 *     responses:
 *       200:
 *         description: QR types configured successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 qrTypes:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/QRType'
 *       400:
 *         description: Invalid input parameters
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Insufficient permissions
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /api/v1/qr/events/{eventId}/types:
 *   get:
 *     summary: Get QR types for an event
 *     tags: [Event Configuration]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: eventId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the event
 *     responses:
 *       200:
 *         description: QR types retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 qrTypes:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/QRType'
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /api/v1/qr/events/{eventId}/stats:
 *   get:
 *     summary: Get QR code statistics for an event
 *     tags: [Event Configuration]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: eventId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the event
 *     responses:
 *       200:
 *         description: Event statistics retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/EventStats'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Insufficient permissions
 *       404:
 *         description: Event not found
 *       500:
 *         description: Server error
 */