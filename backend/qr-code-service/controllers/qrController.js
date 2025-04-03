// controllers/qrController.js
const QRCode = require('qrcode');
const crypto = require('crypto');
const config = require('../config');
const { v4: uuidv4 } = require('uuid');
const axios = require('axios');
const { ApiError } = require('../utils/apiError');

/**
 * @swagger
 * components:
 *   schemas:
 *     QRCode:
 *       type: object
 *       required:
 *         - qrId
 *         - eventId
 *         - guestId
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
 *         qrType:
 *           type: string
 *           enum: [event, rsvp, check-in, attendance]
 *           description: Type of QR code
 *         qrCodeData:
 *           type: string
 *           description: Base64 encoded QR code image
 *         expiresAt:
 *           type: string
 *           format: date-time
 *           description: Expiration time of the QR code
 *       example:
 *         qrId: "7c452d4a-34a2-4f7c-b17b-fb3e8e6b8f7a"
 *         eventId: "wedding-2025-04-26"
 *         guestId: "g-123456"
 *         qrType: "check-in"
 *         qrCodeData: "data:image/png;base64,iVBORw0KGgoAA..."
 *         expiresAt: "2025-04-26T23:59:59.999Z"
 */

/**
 * Generate a QR code for a specific event and purpose
 * @param {object} data - The data to be encoded in the QR code
 * @param {object} options - QR code generation options
 * @returns {Promise<string>} - Base64 encoded QR code image
 */
const generateQRCodeImage = async (data, options = {}) => {
  const defaultOptions = {
    errorCorrectionLevel: 'H',
    type: 'image/png',
    margin: 1,
    width: 300,
    color: {
      dark: '#000000',
      light: '#FFFFFF',
    },
    ...options,
  };

  try {
    return await QRCode.toDataURL(data, defaultOptions);
  } catch (error) {
    throw new Error(`QR code generation failed: ${error.message}`);
  }
};

/**
 * Create a signed payload for secure QR codes
 * @param {object} payload - The data to be encoded in the QR code
 * @returns {string} - JSON string with signed payload
 */
const createSignedPayload = (payload) => {
  // Add timestamp and random nonce for security
  const enhancedPayload = {
    ...payload,
    timestamp: Date.now(),
    nonce: crypto.randomBytes(8).toString('hex'),
  };

  // Create a signature using a secret key
  const signature = crypto
    .createHmac('sha256', config.QR_SECRET_KEY)
    .update(JSON.stringify(enhancedPayload))
    .digest('hex');

  // Return the complete signed payload
  return JSON.stringify({
    data: enhancedPayload,
    signature,
  });
};

/**
 * Store QR code data in Redis cache
 * @param {string} qrId - Unique ID for the QR code
 * @param {object} qrData - QR code data to store
 * @param {number} expiry - Expiry time in seconds
 * @param {object} redisClient - Redis client instance
 */
const storeQRCodeData = async (qrId, qrData, expiry, redisClient) => {
  try {
    await redisClient.set(`qr:${qrId}`, JSON.stringify(qrData), {
      EX: expiry,
    });
  } catch (error) {
    throw new Error(`Failed to store QR data: ${error.message}`);
  }
};

/**
 * @swagger
 * /api/v1/qr/generate:
 *   post:
 *     summary: Generate a new QR code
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
 *               - qrType
 *             properties:
 *               eventId:
 *                 type: string
 *                 description: ID of the event
 *               guestId:
 *                 type: string
 *                 description: ID of the guest (optional)
 *               qrType:
 *                 type: string
 *                 enum: [event, rsvp, check-in, attendance]
 *                 description: Type of QR code
 *               coupleName:
 *                 type: string
 *                 description: Preferred name for the couple (for URL generation)
 *               baseUrl:
 *                 type: string
 *                 description: Base URL for the generated QR code
 *               expiryHours:
 *                 type: number
 *                 description: Hours until QR code expires (default 24)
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
const generateQRCode = async (req, res, next) => {
  try {
    const { 
      eventId, 
      guestId, 
      qrType, 
      coupleName, 
      baseUrl, 
      expiryHours = 24,
      customOptions 
    } = req.body;
    
    if (!eventId || !qrType) {
      throw new ApiError(400, 'Event ID and QR type are required');
    }
    
    // Validate qrType
    const validTypes = ['event', 'rsvp', 'check-in', 'attendance'];
    if (!validTypes.includes(qrType)) {
      throw new ApiError(400, `Invalid QR type. Must be one of: ${validTypes.join(', ')}`);
    }
    
    // Generate a unique ID for this QR code
    const qrId = uuidv4();
    
    // Default expiry time
    const expirySeconds = expiryHours * 60 * 60;
    const expiresAt = new Date(Date.now() + expirySeconds * 1000).toISOString();
    
    // Create payload based on QR type
    let url;
    let payload;
    
    switch(qrType) {
      case 'event':
        // General event QR code
        url = `${baseUrl || 'https://oporify.com'}/${coupleName || eventId}/rsvp`;
        payload = createSignedPayload({ 
          qrId, 
          eventId, 
          type: qrType,
          url 
        });
        break;
        
      case 'rsvp':
        // RSVP-specific QR code
        url = `${baseUrl || 'https://oporify.com'}/${coupleName || eventId}/rsvp`;
        if (guestId) {
          url += `?guest=${guestId}`;
        }
        payload = createSignedPayload({ 
          qrId, 
          eventId, 
          guestId,
          type: qrType,
          url 
        });
        break;
        
      case 'check-in':
        // Check-in QR code for the event staff
        payload = createSignedPayload({
          qrId,
          eventId,
          guestId,
          type: qrType,
          timestamp: Date.now()
        });
        break;
        
      case 'attendance':
        // Attendance tracking QR code
        payload = createSignedPayload({
          qrId,
          eventId,
          guestId,
          type: qrType,
          timestamp: Date.now(),
          permission: 'attendance-tracking'
        });
        break;
    }
    
    // Generate the QR code image
    const qrCodeData = await generateQRCodeImage(payload, customOptions);
    
    // Store QR code information in Redis for fast lookup
    const qrData = {
      qrId,
      eventId,
      guestId,
      qrType,
      createdAt: new Date().toISOString(),
      expiresAt,
      payload: qrType === 'event' || qrType === 'rsvp' ? url : undefined
    };
    
    await storeQRCodeData(qrId, qrData, expirySeconds, req.redisClient);
    
    // Return the QR code data
    res.status(200).json({
      qrId,
      eventId,
      guestId,
      qrType,
      qrCodeData,
      expiresAt
    });
    
  } catch (error) {
    next(error);
  }
};

/**
 * @swagger
 * /api/v1/qr/validate:
 *   post:
 *     summary: Validate a QR code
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
 *                 description: The payload extracted from the QR code
 *     responses:
 *       200:
 *         description: QR code validated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 valid:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   description: QR code data if valid
 *       400:
 *         description: Invalid QR code payload
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
const validateQRCode = async (req, res, next) => {
  try {
    const { qrPayload } = req.body;
    
    if (!qrPayload) {
      throw new ApiError(400, 'QR payload is required');
    }
    
    // Parse the QR payload
    let parsedPayload;
    try {
      parsedPayload = JSON.parse(qrPayload);
    } catch (error) {
      throw new ApiError(400, 'Invalid QR payload format');
    }
    
    const { data, signature } = parsedPayload;
    
    if (!data || !signature) {
      throw new ApiError(400, 'Invalid QR payload structure');
    }
    
    // Verify the signature
    const expectedSignature = crypto
      .createHmac('sha256', config.QR_SECRET_KEY)
      .update(JSON.stringify(data))
      .digest('hex');
      
    if (signature !== expectedSignature) {
      return res.status(200).json({
        valid: false,
        reason: 'Invalid signature'
      });
    }
    
    // Check if the QR code has expired (timestamp + 24h by default)
    const { qrId, timestamp } = data;
    
    if (!qrId || !timestamp) {
      return res.status(200).json({
        valid: false,
        reason: 'Missing required fields in QR data'
      });
    }
    
    // Get the QR data from Redis
    const storedData = await req.redisClient.get(`qr:${qrId}`);
    
    if (!storedData) {
      return res.status(200).json({
        valid: false,
        reason: 'QR code not found or expired'
      });
    }
    
    const qrData = JSON.parse(storedData);
    
    // For check-in and attendance QR codes, mark as used (one-time use)
    if (qrData.qrType === 'check-in' || qrData.qrType === 'attendance') {
      // For one-time use QR codes, delete them after use
      await req.redisClient.del(`qr:${qrId}`);
      
      // Log the usage
      req.logger.info(`QR code ${qrId} has been used for ${qrData.qrType}`);
    }
    
    return res.status(200).json({
      valid: true,
      data: qrData
    });
    
  } catch (error) {
    next(error);
  }
};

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
 *               - qrType
 *               - guests
 *             properties:
 *               eventId:
 *                 type: string
 *                 description: ID of the event
 *               qrType:
 *                 type: string
 *                 enum: [event, rsvp, check-in, attendance]
 *                 description: Type of QR code
 *               coupleName:
 *                 type: string
 *                 description: Preferred name for the couple (for URL generation)
 *               baseUrl:
 *                 type: string
 *                 description: Base URL for the generated QR code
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
 *               expiryHours:
 *                 type: number
 *                 description: Hours until QR code expires (default 24)
 *               customOptions:
 *                 type: object
 *                 description: Custom options for QR code generation
 *     responses:
 *       200:
 *         description: Batch QR codes generated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 qrCodes:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/QRCode'
 *       400:
 *         description: Invalid input parameters
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
const generateBatchQRCodes = async (req, res, next) => {
  try {
    const { 
      eventId, 
      qrType, 
      coupleName, 
      baseUrl, 
      guests, 
      expiryHours = 24,
      customOptions 
    } = req.body;
    
    if (!eventId || !qrType || !guests || !Array.isArray(guests)) {
      throw new ApiError(400, 'Event ID, QR type, and guest array are required');
    }
    
    // Validate qrType
    const validTypes = ['event', 'rsvp', 'check-in', 'attendance'];
    if (!validTypes.includes(qrType)) {
      throw new ApiError(400, `Invalid QR type. Must be one of: ${validTypes.join(', ')}`);
    }
    
    // Default expiry time
    const expirySeconds = expiryHours * 60 * 60;
    
    // Process each guest's QR code in parallel
    const qrCodePromises = guests.map(async (guest) => {
      try {
        if (!guest.guestId) {
          throw new Error('Guest ID is required');
        }
        
        // Generate a unique ID for this QR code
        const qrId = uuidv4();
        const expiresAt = new Date(Date.now() + expirySeconds * 1000).toISOString();
        
        // Create the appropriate payload
        let url;
        let payload;
        
        switch(qrType) {
          case 'rsvp':
            url = `${baseUrl || 'https://oporify.com'}/${coupleName || eventId}/rsvp?guest=${guest.guestId}`;
            payload = createSignedPayload({ 
              qrId, 
              eventId, 
              guestId: guest.guestId,
              guestName: guest.displayName,
              type: qrType,
              url 
            });
            break;
            
          case 'check-in':
            payload = createSignedPayload({
              qrId,
              eventId,
              guestId: guest.guestId,
              guestName: guest.displayName,
              type: qrType,
              timestamp: Date.now()
            });
            break;
            
          // Add other types as needed
          default:
            payload = createSignedPayload({
              qrId,
              eventId,
              guestId: guest.guestId,
              guestName: guest.displayName,
              type: qrType,
              timestamp: Date.now()
            });
        }
        
        // Generate the QR code image
        const qrCodeData = await generateQRCodeImage(payload, customOptions);
        
        // Store QR code information in Redis
        const qrData = {
          qrId,
          eventId,
          guestId: guest.guestId,
          guestName: guest.displayName,
          qrType,
          createdAt: new Date().toISOString(),
          expiresAt,
          payload: qrType === 'rsvp' ? url : undefined
        };
        
        await storeQRCodeData(qrId, qrData, expirySeconds, req.redisClient);
        
        return {
          qrId,
          eventId,
          guestId: guest.guestId,
          guestName: guest.displayName,
          qrType,
          qrCodeData,
          expiresAt
        };
      } catch (error) {
        return {
          guestId: guest.guestId,
          error: error.message,
          success: false
        };
      }
    });
    
    const results = await Promise.all(qrCodePromises);
    
    // Separate successful and failed QR code generations
    const successful = results.filter(result => !result.error);
    const failed = results.filter(result => result.error);
    
    res.status(200).json({
      success: true,
      total: guests.length,
      successful: successful.length,
      failed: failed.length,
      qrCodes: successful,
      errors: failed
    });
    
  } catch (error) {
    next(error);
  }
};

/**
 * @swagger
 * /api/v1/qr/{qrId}:
 *   get:
 *     summary: Get QR code by ID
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
const getQRCodeById = async (req, res, next) => {
  try {
    const { qrId } = req.params;
    
    if (!qrId) {
      throw new ApiError(400, 'QR ID is required');
    }
    
    // Get the QR data from Redis
    const storedData = await req.redisClient.get(`qr:${qrId}`);
    
    if (!storedData) {
      throw new ApiError(404, 'QR code not found or expired');
    }
    
    const qrData = JSON.parse(storedData);
    
    // Regenerate the QR code image if needed
    let payload;
    
    switch(qrData.qrType) {
      case 'event':
      case 'rsvp':
        // For URL-based QR codes, use the stored URL
        payload = qrData.payload;
        break;
        
      default:
        // For other types, recreate the signed payload
        payload = createSignedPayload({
          qrId: qrData.qrId,
          eventId: qrData.eventId,
          guestId: qrData.guestId,
          type: qrData.qrType,
          timestamp: Date.now() // Refreshed timestamp
        });
    }
    
    // Generate a fresh QR code
    const qrCodeData = await generateQRCodeImage(payload);
    
    res.status(200).json({
      ...qrData,
      qrCodeData
    });
    
  } catch (error) {
    next(error);
  }
};

/**
 * @swagger
 * /api/v1/qr/check-in:
 *   post:
 *     summary: Process guest check-in with QR code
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
 *               - eventId
 *             properties:
 *               qrPayload:
 *                 type: string
 *                 description: The payload extracted from the QR code
 *               eventId:
 *                 type: string
 *                 description: ID of the event
 *               checkInNotes:
 *                 type: string
 *                 description: Optional notes for check-in
 *     responses:
 *       200:
 *         description: Check-in processed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 checkInId:
 *                   type: string
 *                 guestId:
 *                   type: string
 *                 eventId:
 *                   type: string
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *       400:
 *         description: Invalid QR payload or event ID
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
const processCheckIn = async (req, res, next) => {
  try {
    const { qrPayload, eventId, checkInNotes } = req.body;
    
    if (!qrPayload || !eventId) {
      throw new ApiError(400, 'QR payload and event ID are required');
    }
    
    // Validate the QR code first
    const validationResult = await validateQRPayload(qrPayload, req.redisClient);
    
    if (!validationResult.valid) {
      return res.status(200).json({
        success: false,
        reason: validationResult.reason
      });
    }
    
    const { data: qrData } = validationResult;
    
    // Verify the event ID matches
    if (qrData.eventId !== eventId) {
      return res.status(200).json({
        success: false,
        reason: 'QR code is for a different event'
      });
    }
    
    // Generate a unique check-in ID
    const checkInId = uuidv4();
    const timestamp = new Date().toISOString();
    
    // Create check-in record
    const checkInRecord = {
      checkInId,
      eventId,
      guestId: qrData.guestId,
      guestName: qrData.guestName,
      timestamp,
      notes: checkInNotes || '',
      qrId: qrData.qrId,
      staffId: req.user.id, // The staff member who processed the check-in
    };
    
    // Store check-in in Redis (for immediate access)
    await req.redisClient.set(
      `checkin:${checkInId}`, 
      JSON.stringify(checkInRecord)
    );
    
    // Add to the event's check-in list
    await req.redisClient.sAdd(
      `event:${eventId}:checkins`, 
      checkInId
    );
    
    // Register the guest as checked in
    await req.redisClient.set(
      `event:${eventId}:guest:${qrData.guestId}:checkedin`,
      timestamp
    );
    
    // Send check-in data to the event service for persistent storage
    // This is asynchronous - don't wait for the response
    try {
      axios.post(
        `${config.EVENT_SERVICE_URL}/api/v1/events/${eventId}/check-in`,
        checkInRecord,
        {
          headers: {
            'Authorization': req.headers.authorization,
            'Content-Type': 'application/json'
          }
        }
      ).catch(error => {
        // Log the error, but don't fail the check-in
        req.logger.error(`Failed to send check-in to event service: ${error.message}`);
      });
    } catch (error) {
      req.logger.error(`Error sending check-in to event service: ${error.message}`);
    }
    
    // Return success response
    res.status(200).json({
      success: true,
      checkInId,
      guestId: qrData.guestId,
      guestName: qrData.guestName,
      eventId,
      timestamp
    });
    
  } catch (error) {
    next(error);
  }
};

// Helper function to validate QR payload
const validateQRPayload = async (qrPayload, redisClient) => {
  try {
    // Parse the QR payload
    let parsedPayload;
    try {
      parsedPayload = JSON.parse(qrPayload);
    } catch (error) {
      return { valid: false, reason: 'Invalid QR payload format' };
    }
    
    const { data, signature } = parsedPayload;
    
    if (!data || !signature) {
      return { valid: false, reason: 'Invalid QR payload structure' };
    }
    
    // Verify the signature
    const expectedSignature = crypto
      .createHmac('sha256', config.QR_SECRET_KEY)
      .update(JSON.stringify(data))
      .digest('hex');
      
    if (signature !== expectedSignature) {
      return { valid: false, reason: 'Invalid signature' };
    }
    
    // Check if the QR code exists in Redis
    const { qrId } = data;
    
    if (!qrId) {
      return { valid: false, reason: 'Missing QR ID in payload' };
    }
    
    const storedData = await redisClient.get(`qr:${qrId}`);
    
    if (!storedData) {
      return { valid: false, reason: 'QR code not found or expired' };
    }
    
    // The QR code is valid
    return { 
      valid: true, 
      data: JSON.parse(storedData)
    };
  } catch (error) {
    return { 
      valid: false, 
      reason: `Validation error: ${error.message}` 
    };
  }
};

/**
 * @swagger
 * /api/v1/qr/event/{eventId}/stats:
 *   get:
 *     summary: Get QR code statistics for an event
 *     tags: [QR Codes]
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
 *         description: QR code statistics retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 totalQRCodes:
 *                   type: number
 *                 activeQRCodes:
 *                   type: number
 *                 qrCodesByType:
 *                   type: object
 *                 checkInStats:
 *                   type: object
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Event not found
 *       500:
 *         description: Server error
 */
const getEventQRStats = async (req, res, next) => {
  try {
    const { eventId } = req.params;
    
    if (!eventId) {
      throw new ApiError(400, 'Event ID is required');
    }
    
    // Get all QR codes for this event (using Redis SCAN for large datasets)
    let cursor = '0';
    const pattern = `qr:*`;
    const qrCodes = [];
    
    do {
      const reply = await req.redisClient.scan(cursor, {
        MATCH: pattern,
        COUNT: 100
      });
      
      cursor = reply.cursor;
      
      if (reply.keys.length > 0) {
        const values = await req.redisClient.mGet(reply.keys);
        
        // Filter for QR codes related to this event
        for (let i = 0; i < values.length; i++) {
          if (values[i]) {
            const qrData = JSON.parse(values[i]);
            if (qrData.eventId === eventId) {
              qrCodes.push(qrData);
            }
          }
        }
      }
    } while (cursor !== '0');
    
    // Get check-in data for this event
    const checkInKeys = await req.redisClient.sMembers(`event:${eventId}:checkins`);
    const checkIns = [];
    
    if (checkInKeys.length > 0) {
      const checkInValues = await req.redisClient.mGet(
        checkInKeys.map(key => `checkin:${key}`)
      );
      
      for (const value of checkInValues) {
        if (value) {
          checkIns.push(JSON.parse(value));
        }
      }
    }
    
    // Calculate statistics
    const now = Date.now();
    const totalQRCodes = qrCodes.length;
    const activeQRCodes = qrCodes.filter(qr => new Date(qr.expiresAt).getTime() > now).length;
    
    // Group QR codes by type
    const qrCodesByType = qrCodes.reduce((acc, qr) => {
      acc[qr.qrType] = (acc[qr.qrType] || 0) + 1;
      return acc;
    }, {});
    
    // Check-in statistics
    const checkInCount = checkIns.length;
    const uniqueGuestsCheckedIn = new Set(checkIns.map(c => c.guestId)).size;
    
    // Group check-ins by hour
    const checkInsByHour = checkIns.reduce((acc, checkIn) => {
      const date = new Date(checkIn.timestamp);
      const hourKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:00`;
      
      acc[hourKey] = (acc[hourKey] || 0) + 1;
      return acc;
    }, {});
    
    // Return the statistics
    res.status(200).json({
      totalQRCodes,
      activeQRCodes,
      qrCodesByType,
      checkInStats: {
        totalCheckIns: checkInCount,
        uniqueGuestsCheckedIn,
        checkInsByHour
      }
    });
    
  } catch (error) {
    next(error);
  }
};

module.exports = {
  generateQRCode,
  validateQRCode,
  generateBatchQRCodes,
  getQRCodeById,
  processCheckIn,
  getEventQRStats
};