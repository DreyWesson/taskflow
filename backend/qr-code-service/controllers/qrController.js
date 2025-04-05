// // controllers/qrController.js
const QRCode = require('qrcode');
const crypto = require('crypto');
const config = require('../config');
const { v4: uuidv4 } = require('uuid');
const axios = require('axios');
const { ApiError } = require('../utils/apiError');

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

// Add the missing storeQRCodeData function
const storeQRCodeData = async (qrId, qrData, expiry, redisClient) => {
  try {
    // Ensure expiry is a valid number
    const expirySeconds = Math.floor(Number(expiry));
    if (isNaN(expirySeconds) || expirySeconds <= 0) {
      throw new Error('Invalid expiry time: must be a positive number');
    }
    
    // Add security metadata
    const enhancedData = {
      ...qrData,
      created: Date.now(),
      lastUpdated: Date.now(),
      accessCount: 0
    };
    
    await redisClient.set(`qr:${qrId}`, JSON.stringify(enhancedData), {
      EX: expirySeconds
    });
  } catch (error) {
    throw new Error(`Failed to store QR data: ${error.message}`);
  }
};

// /**
//  * Encrypt data using AES-256-GCM
//  * @param {string|object} data - Data to encrypt (objects will be stringified)
//  * @returns {string} - Encrypted data as base64 string with IV and auth tag
//  */
// const encryptData = (data) => {
//   // Convert data to string if it's an object
//   const dataString = typeof data === 'object' ? JSON.stringify(data) : String(data);
  
//   // Generate a random initialization vector
//   const iv = crypto.randomBytes(16);
  
//   // Create cipher using QR_ENCRYPTION_KEY from config
//   const encryptionKey = Buffer.from(config.QR_ENCRYPTION_KEY, 'hex');
//   const cipher = crypto.createCipheriv('aes-256-gcm', encryptionKey, iv);
  
//   // Encrypt the data
//   let encrypted = cipher.update(dataString, 'utf8', 'base64');
//   encrypted += cipher.final('base64');
  
//   // Get the authentication tag
//   const authTag = cipher.getAuthTag().toString('base64');
  
//   // Combine IV, encrypted data, and auth tag
//   return JSON.stringify({
//     iv: iv.toString('base64'),
//     data: encrypted,
//     tag: authTag
//   });
// };

// /**
//  * Decrypt data that was encrypted with encryptData
//  * @param {string} encryptedData - Encrypted data string
//  * @returns {string|object} - Decrypted data
//  */
// const decryptData = (encryptedData) => {
//   try {
//     // Parse the encrypted data
//     const { iv, data, tag } = JSON.parse(encryptedData);
    
//     // Convert base64 strings back to buffers
//     const ivBuffer = Buffer.from(iv, 'base64');
//     const tagBuffer = Buffer.from(tag, 'base64');
//     const encryptionKey = Buffer.from(config.QR_ENCRYPTION_KEY, 'hex');
    
//     // Create decipher
//     const decipher = crypto.createDecipheriv('aes-256-gcm', encryptionKey, ivBuffer);
//     decipher.setAuthTag(tagBuffer);
    
//     // Decrypt the data
//     let decrypted = decipher.update(data, 'base64', 'utf8');
//     decrypted += decipher.final('utf8');
    
//     // Try to parse as JSON, return as is if not valid JSON
//     try {
//       return JSON.parse(decrypted);
//     } catch (e) {
//       return decrypted;
//     }
//   } catch (error) {
//     throw new Error(`Decryption failed: ${error.message}`);
//   }
// };

// /**
//  * @swagger
//  * components:
//  *   schemas:
//  *     QRCode:
//  *       type: object
//  *       required:
//  *         - qrId
//  *         - eventId
//  *         - guestId
//  *         - qrCodeData
//  *       properties:
//  *         qrId:
//  *           type: string
//  *           description: Unique identifier for the QR code
//  *         eventId:
//  *           type: string
//  *           description: ID of the associated event
//  *         guestId:
//  *           type: string
//  *           description: ID of the guest (may be null for event QR codes)
//  *         qrType:
//  *           type: string
//  *           enum: [event, rsvp, check-in, attendance]
//  *           description: Type of QR code
//  *         qrCodeData:
//  *           type: string
//  *           description: Base64 encoded QR code image
//  *         expiresAt:
//  *           type: string
//  *           format: date-time
//  *           description: Expiration time of the QR code
//  *       example:
//  *         qrId: "7c452d4a-34a2-4f7c-b17b-fb3e8e6b8f7a"
//  *         eventId: "wedding-2025-04-26"
//  *         guestId: "g-123456"
//  *         qrType: "check-in"
//  *         qrCodeData: "data:image/png;base64,iVBORw0KGgoAA..."
//  *         expiresAt: "2025-04-26T23:59:59.999Z"
//  */

// /**
//  * Generate a QR code for a specific event and purpose
//  * @param {object} data - The data to be encoded in the QR code
//  * @param {object} options - QR code generation options
//  * @returns {Promise<string>} - Base64 encoded QR code image
//  */
// const generateQRCodeImage = async (data, options = {}) => {
//   const defaultOptions = {
//     errorCorrectionLevel: 'H',
//     type: 'image/png',
//     margin: 1,
//     width: 300,
//     color: {
//       dark: '#000000',
//       light: '#FFFFFF',
//     },
//     ...options,
//   };

//   try {
//     return await QRCode.toDataURL(data, defaultOptions);
//   } catch (error) {
//     throw new Error(`QR code generation failed: ${error.message}`);
//   }
// };

// /**
//  * Create a signed payload for secure QR codes
//  * @param {object} payload - The data to be encoded in the QR code
//  * @returns {string} - JSON string with signed payload
//  */

// const createSecurePayload = (payload) => {
//   // Add timestamp, nonce, and version for security
//   const enhancedPayload = {
//     ...payload,
//     timestamp: Date.now(),
//     nonce: crypto.randomBytes(8).toString('hex'),
//     version: '1.0' // For future compatibility
//   };

//   // Create a signature using HMAC with the secret key
//   const signature = crypto
//     .createHmac('sha256', config.QR_SECRET_KEY)
//     .update(JSON.stringify(enhancedPayload))
//     .digest('hex');
  
//   // Create the signed payload
//   const signedPayload = {
//     data: enhancedPayload,
//     signature
//   };
  
//   // Encrypt the entire payload
//   const encryptedPayload = encryptData(signedPayload);
  
//   // Return the final payload with minimal identifying info
//   return JSON.stringify({
//     v: '1', // Version
//     d: encryptedPayload, // Encrypted data
//     i: enhancedPayload.qrId // Only expose QR ID for lookups
//   });
// };

// /**
//  * Store QR code data in Redis cache
//  * @param {string} qrId - Unique ID for the QR code
//  * @param {object} qrData - QR code data to store
//  * @param {number} expiry - Expiry time in seconds
//  * @param {object} redisClient - Redis client instance
//  */

// const storeQRCodeData = async (qrId, qrData, expiry, redisClient) => {
//   try {
//     // Ensure expiry is a valid number
//     const expirySeconds = Math.floor(Number(expiry));
//     if (isNaN(expirySeconds) || expirySeconds <= 0) {
//       throw new Error('Invalid expiry time: must be a positive number');
//     }
    
//     // Add security metadata
//     const enhancedData = {
//       ...qrData,
//       created: Date.now(),
//       lastUpdated: Date.now(),
//       accessCount: 0
//     };
    
//     await redisClient.set(`qr:${qrId}`, JSON.stringify(enhancedData), {
//       EX: expirySeconds
//     });
//   } catch (error) {
//     throw new Error(`Failed to store QR data: ${error.message}`);
//   }
// };

// const generateQRCode = async (req, res, next) => {
//   try {
//     const { 
//       eventId, 
//       guestId, 
//       qrType, 
//       coupleName, 
//       baseUrl, 
//       expiryHours,
//       customOptions 
//     } = req.body;
    
//     if (!eventId || !qrType) {
//       throw new ApiError(400, 'Event ID and QR type are required');
//     }
    
//     // Validate qrType
//     const validTypes = ['event', 'rsvp', 'check-in', 'attendance'];
//     if (!validTypes.includes(qrType)) {
//       throw new ApiError(400, `Invalid QR type. Must be one of: ${validTypes.join(', ')}`);
//     }
    
//     // Generate a unique ID for this QR code
//     const qrId = uuidv4();
    
//     // Use expiry from config if not provided in the request
//     const expirySeconds = expiryHours 
//       ? Math.floor(Number(expiryHours) * 60 * 60) 
//       : config.QR_CODE_EXPIRY;
    
//     if (isNaN(expirySeconds) || expirySeconds <= 0) {
//       throw new ApiError(400, 'Invalid expiry time: must be a positive number');
//     }
    
//     const expiresAt = new Date(Date.now() + expirySeconds * 1000).toISOString();
    
//     // Create payload based on QR type
//     let url;
//     let payload;
    
//     switch(qrType) {
//       case 'event':
//         // General event QR code
//         url = `${baseUrl || `https://${coupleName || eventId}.oporify.com`}/rsvp`;
//         payload = createSecurePayload({ 
//           qrId, 
//           eventId, 
//           type: qrType,
//           url 
//         });
//         break;
        
//       case 'rsvp':
//         // RSVP-specific QR code
//         url = `${baseUrl || `https://${coupleName || eventId}.oporify.com`}/rsvp`;
//         if (guestId) {
//           url += `?guest=${guestId}`;
//         }
//         payload = createSecurePayload({ 
//           qrId, 
//           eventId, 
//           guestId,
//           type: qrType,
//           url 
//         });
//         break;
        
//       case 'check-in':
//         // Check-in QR code for the event staff
//         payload = createSecurePayload({
//           qrId,
//           eventId,
//           guestId,
//           type: qrType,
//           timestamp: Date.now()
//         });
//         break;
        
//       case 'attendance':
//         // Attendance tracking QR code
//         payload = createSecurePayload({
//           qrId,
//           eventId,
//           guestId,
//           type: qrType,
//           timestamp: Date.now(),
//           permission: 'attendance-tracking'
//         });
//         break;
//     }
    
//     // Generate the QR code image
//     const qrCodeData = await generateQRCodeImage(payload, customOptions);
    
//     // Store QR code information in Redis for fast lookup
//     // Don't store sensitive info - we'll reconstruct it when needed
//     const qrData = {
//       qrId,
//       eventId,
//       guestId,
//       qrType,
//       createdAt: new Date().toISOString(),
//       expiresAt,
//       payload: qrType === 'event' || qrType === 'rsvp' ? url : undefined
//     };
    
//     await storeQRCodeData(qrId, qrData, expirySeconds, req.redisClient);
    
//     // Add an access token for API validation
//     const accessToken = crypto
//       .createHmac('sha256', config.QR_SECRET_KEY)
//       .update(`${qrId}:${Date.now()}`)
//       .digest('hex')
//       .substring(0, 16);
    
//     // Return the QR code data
//     res.status(200).json({
//       qrId,
//       eventId,
//       qrType,
//       qrCodeData,
//       expiresAt,
//       accessToken
//     });
    
//   } catch (error) {
//     next(error);
//   }
// };

// const validateQRCode = async (req, res, next) => {
//   try {
//     const { qrPayload } = req.body;
    
//     if (!qrPayload) {
//       throw new ApiError(400, 'QR payload is required');
//     }
    
//     // Parse the QR payload
//     let parsedPayload;
//     try {
//       parsedPayload = JSON.parse(qrPayload);
//     } catch (error) {
//       throw new ApiError(400, 'Invalid QR payload format');
//     }
    
//     // Check for version and encrypted data
//     if (!parsedPayload.v || !parsedPayload.d || !parsedPayload.i) {
//       throw new ApiError(400, 'Invalid QR payload structure');
//     }
    
//     // Get the qrId directly from the payload
//     const { i: qrId } = parsedPayload;
    
//     // Get the QR data from Redis
//     const storedData = await req.redisClient.get(`qr:${qrId}`);
    
//     if (!storedData) {
//       return res.status(200).json({
//         valid: false,
//         reason: 'QR code not found or expired'
//       });
//     }
    
//     const qrData = JSON.parse(storedData);
    
//     // Decrypt and verify the payload
//     try {
//       const decryptedPayload = decryptData(parsedPayload.d);
//       const { data, signature } = decryptedPayload;
      
//       // Verify the signature
//       const expectedSignature = crypto
//         .createHmac('sha256', config.QR_SECRET_KEY)
//         .update(JSON.stringify(data))
//         .digest('hex');
        
//       if (signature !== expectedSignature) {
//         return res.status(200).json({
//           valid: false,
//           reason: 'Invalid signature'
//         });
//       }
      
//       // Update access count for analytics
//       qrData.accessCount = (qrData.accessCount || 0) + 1;
//       qrData.lastAccessed = Date.now();
      
//       // For check-in and attendance QR codes, mark as used (one-time use)
//       let remainingUses = null;
//       if (qrData.qrType === 'check-in' || qrData.qrType === 'attendance') {
//         // If maxUses is defined, decrement it
//         if (qrData.maxUses !== undefined) {
//           qrData.maxUses--;
//           remainingUses = qrData.maxUses;
          
//           // If no uses remain, delete the QR code
//           if (qrData.maxUses <= 0) {
//             await req.redisClient.del(`qr:${qrId}`);
//           } else {
//             // Otherwise update the QR code data
//             await req.redisClient.set(
//               `qr:${qrId}`, 
//               JSON.stringify(qrData),
//               { KEEPTTL: true } // Maintain existing expiry
//             );
//           }
//         } else {
//           // Traditional one-time use behavior
//           await req.redisClient.del(`qr:${qrId}`);
//         }
        
//         // Log the usage
//         if (req.logger) {
//           req.logger.info(`QR code ${qrId} has been used for ${qrData.qrType}`);
//         }
//       } else {
//         // For non-one-time QR codes, just update the access count
//         await req.redisClient.set(
//           `qr:${qrId}`, 
//           JSON.stringify(qrData),
//           { KEEPTTL: true } // Maintain existing expiry
//         );
//       }
      
//       // Generate an authentication token for subsequent operations
//       const authToken = crypto
//         .createHmac('sha256', config.QR_SECRET_KEY)
//         .update(`${qrId}:${Date.now()}:auth`)
//         .digest('hex')
//         .substring(0, 24);
      
//       // Get TTL of the QR code for client awareness
//       const ttl = await req.redisClient.ttl(`qr:${qrId}`);
      
//       return res.status(200).json({
//         valid: true,
//         data: {
//           ...qrData,
//           accessCount: qrData.accessCount,
//           lastAccessed: qrData.lastAccessed,
//           remainingTTL: ttl > 0 ? ttl : null,
//           remainingUses: remainingUses
//         },
//         authToken
//       });
      
//     } catch (error) {
//       return res.status(200).json({
//         valid: false,
//         reason: `Validation error: ${error.message}`
//       });
//     }
    
//   } catch (error) {
//     next(error);
//   }
// };

// const generateBatchQRCodes = async (req, res, next) => {
//   try {
//     const { 
//       eventId, 
//       qrType, 
//       coupleName, 
//       baseUrl, 
//       guests, 
//       expiryHours,
//       customOptions,
//       maxUses
//     } = req.body;
    
//     if (!eventId || !qrType || !guests || !Array.isArray(guests)) {
//       throw new ApiError(400, 'Event ID, QR type, and guest array are required');
//     }
    
//     // Validate qrType
//     const validTypes = ['event', 'rsvp', 'check-in', 'attendance'];
//     if (!validTypes.includes(qrType)) {
//       throw new ApiError(400, `Invalid QR type. Must be one of: ${validTypes.join(', ')}`);
//     }
    
//     // Use expiry from config if not provided in the request
//     const expirySeconds = expiryHours 
//       ? Math.floor(Number(expiryHours) * 60 * 60) 
//       : config.QR_CODE_EXPIRY;
    
//     // Process each guest's QR code in parallel
//     const qrCodePromises = guests.map(async (guest) => {
//       try {
//         if (!guest.guestId) {
//           throw new Error('Guest ID is required');
//         }
        
//         // Generate a unique ID for this QR code
//         const qrId = uuidv4();
//         const expiresAt = new Date(Date.now() + expirySeconds * 1000).toISOString();
        
//         // Create the appropriate payload
//         let url;
//         let payload;
        
//         switch(qrType) {
//           case 'rsvp':
//             url = `${baseUrl || `https://${coupleName || eventId}.oporify.com`}/rsvp?guest=${guest.guestId}`;
//             payload = createSecurePayload({ 
//               qrId, 
//               eventId, 
//               guestId: guest.guestId,
//               guestName: guest.displayName,
//               type: qrType,
//               url 
//             });
//             break;
            
//           case 'check-in':
//             payload = createSecurePayload({
//               qrId,
//               eventId,
//               guestId: guest.guestId,
//               guestName: guest.displayName,
//               type: qrType,
//               timestamp: Date.now()
//             });
//             break;
            
//           default:
//             payload = createSecurePayload({
//               qrId,
//               eventId,
//               guestId: guest.guestId,
//               guestName: guest.displayName,
//               type: qrType,
//               timestamp: Date.now()
//             });
//         }
        
//         // Generate the QR code image
//         const qrCodeData = await generateQRCodeImage(payload, customOptions);
        
//         // Store QR code information in Redis
//         const qrData = {
//           qrId,
//           eventId,
//           guestId: guest.guestId,
//           guestName: guest.displayName,
//           qrType,
//           createdAt: new Date().toISOString(),
//           expiresAt,
//           payload: qrType === 'rsvp' ? url : undefined,
//           // Add maxUses if specified (for multiple uses of check-in/attendance codes)
//           ...(maxUses !== undefined && { maxUses: parseInt(maxUses) })
//         };
        
//         await storeQRCodeData(qrId, qrData, expirySeconds, req.redisClient);
        
//         // Create an access token for this QR code
//         const accessToken = crypto
//           .createHmac('sha256', config.QR_SECRET_KEY)
//           .update(`${qrId}:${Date.now()}`)
//           .digest('hex')
//           .substring(0, 16);
        
//         return {
//           qrId,
//           eventId,
//           guestId: guest.guestId,
//           guestName: guest.displayName,
//           qrType,
//           qrCodeData,
//           expiresAt,
//           accessToken
//         };
//       } catch (error) {
//         return {
//           guestId: guest.guestId,
//           error: error.message,
//           success: false
//         };
//       }
//     });
    
//     const results = await Promise.all(qrCodePromises);
    
//     // Separate successful and failed QR code generations
//     const successful = results.filter(result => !result.error);
//     const failed = results.filter(result => result.error);
    
//     res.status(200).json({
//       success: true,
//       total: guests.length,
//       successful: successful.length,
//       failed: failed.length,
//       qrCodes: successful,
//       errors: failed
//     });
    
//   } catch (error) {
//     next(error);
//   }
// };

// const getQRCodeById = async (req, res, next) => {
//   try {
//     const { qrId } = req.params;
    
//     if (!qrId) {
//       throw new ApiError(400, 'QR ID is required');
//     }
    
//     // Get the QR data from Redis
//     const storedData = await req.redisClient.get(`qr:${qrId}`);
    
//     if (!storedData) {
//       throw new ApiError(404, 'QR code not found or expired');
//     }
    
//     const qrData = JSON.parse(storedData);
    
//     // Regenerate the QR code image if needed
//     let payload;
    
//     switch(qrData.qrType) {
//       case 'event':
//       case 'rsvp':
//         // For URL-based QR codes, use the stored URL
//         payload = qrData.payload;
//         break;
        
//       default:
//         // For other types, recreate the signed payload
//         payload = createSignedPayload({
//           qrId: qrData.qrId,
//           eventId: qrData.eventId,
//           guestId: qrData.guestId,
//           type: qrData.qrType,
//           timestamp: Date.now() // Refreshed timestamp
//         });
//     }
    
//     // Generate a fresh QR code
//     const qrCodeData = await generateQRCodeImage(payload);
    
//     res.status(200).json({
//       ...qrData,
//       qrCodeData
//     });
    
//   } catch (error) {
//     next(error);
//   }
// };


// const processCheckIn = async (req, res, next) => {
//   try {
//     const { qrPayload, eventId, checkInNotes } = req.body;
    
//     if (!qrPayload || !eventId) {
//       throw new ApiError(400, 'QR payload and event ID are required');
//     }
    
//     // Validate the QR code first
//     const validationResult = await validateQRPayload(qrPayload, req.redisClient);
    
//     if (!validationResult.valid) {
//       return res.status(200).json({
//         success: false,
//         reason: validationResult.reason
//       });
//     }
    
//     const { data: qrData } = validationResult;
    
//     // Verify the event ID matches
//     if (qrData.eventId !== eventId) {
//       return res.status(200).json({
//         success: false,
//         reason: 'QR code is for a different event'
//       });
//     }
    
//     // Generate a unique check-in ID
//     const checkInId = uuidv4();
//     const timestamp = new Date().toISOString();
    
//     // Create check-in record
//     const checkInRecord = {
//       checkInId,
//       eventId,
//       guestId: qrData.guestId,
//       guestName: qrData.guestName,
//       timestamp,
//       notes: checkInNotes || '',
//       qrId: qrData.qrId,
//       staffId: req.user.id, // The staff member who processed the check-in
//     };
    
//     // Store check-in in Redis (for immediate access)
//     await req.redisClient.set(
//       `checkin:${checkInId}`, 
//       JSON.stringify(checkInRecord)
//     );
    
//     // Add to the event's check-in list
//     await req.redisClient.sAdd(
//       `event:${eventId}:checkins`, 
//       checkInId
//     );
    
//     // Register the guest as checked in
//     await req.redisClient.set(
//       `event:${eventId}:guest:${qrData.guestId}:checkedin`,
//       timestamp
//     );
    
//     // Send check-in data to the event service for persistent storage
//     // This is asynchronous - don't wait for the response
//     try {
//       axios.post(
//         `${config.EVENT_SERVICE_URL}/api/v1/events/${eventId}/check-in`,
//         checkInRecord,
//         {
//           headers: {
//             'Authorization': req.headers.authorization,
//             'Content-Type': 'application/json'
//           }
//         }
//       ).catch(error => {
//         // Log the error, but don't fail the check-in
//         req.logger.error(`Failed to send check-in to event service: ${error.message}`);
//       });
//     } catch (error) {
//       req.logger.error(`Error sending check-in to event service: ${error.message}`);
//     }
    
//     // Return success response
//     res.status(200).json({
//       success: true,
//       checkInId,
//       guestId: qrData.guestId,
//       guestName: qrData.guestName,
//       eventId,
//       timestamp
//     });
    
//   } catch (error) {
//     next(error);
//   }
// };

// // Helper function to validate QR payload
// const validateQRPayload = async (qrPayload, redisClient) => {
//   try {
//     // Parse the QR payload
//     let parsedPayload;
//     try {
//       parsedPayload = JSON.parse(qrPayload);
//     } catch (error) {
//       return { valid: false, reason: 'Invalid QR payload format' };
//     }
    
//     const { data, signature } = parsedPayload;
    
//     if (!data || !signature) {
//       return { valid: false, reason: 'Invalid QR payload structure' };
//     }
    
//     // Verify the signature
//     const expectedSignature = crypto
//       .createHmac('sha256', config.QR_SECRET_KEY)
//       .update(JSON.stringify(data))
//       .digest('hex');
      
//     if (signature !== expectedSignature) {
//       return { valid: false, reason: 'Invalid signature' };
//     }
    
//     // Check if the QR code exists in Redis
//     const { qrId } = data;
    
//     if (!qrId) {
//       return { valid: false, reason: 'Missing QR ID in payload' };
//     }
    
//     const storedData = await redisClient.get(`qr:${qrId}`);
    
//     if (!storedData) {
//       return { valid: false, reason: 'QR code not found or expired' };
//     }
    
//     // The QR code is valid
//     return { 
//       valid: true, 
//       data: JSON.parse(storedData)
//     };
//   } catch (error) {
//     return { 
//       valid: false, 
//       reason: `Validation error: ${error.message}` 
//     };
//   }
// };

// const getEventQRStats = async (req, res, next) => {
//   try {
//     const { eventId } = req.params;
    
//     if (!eventId) {
//       throw new ApiError(400, 'Event ID is required');
//     }
    
//     // Get all QR codes for this event (using Redis SCAN for large datasets)
//     let cursor = '0';
//     const pattern = `qr:*`;
//     const qrCodes = [];
    
//     do {
//       const reply = await req.redisClient.scan(cursor, {
//         MATCH: pattern,
//         COUNT: 100
//       });
      
//       cursor = reply.cursor;
      
//       if (reply.keys.length > 0) {
//         const values = await req.redisClient.mGet(reply.keys);
        
//         // Filter for QR codes related to this event
//         for (let i = 0; i < values.length; i++) {
//           if (values[i]) {
//             const qrData = JSON.parse(values[i]);
//             if (qrData.eventId === eventId) {
//               qrCodes.push(qrData);
//             }
//           }
//         }
//       }
//     } while (cursor !== '0');
    
//     // Get check-in data for this event
//     const checkInKeys = await req.redisClient.sMembers(`event:${eventId}:checkins`);
//     const checkIns = [];
    
//     if (checkInKeys.length > 0) {
//       const checkInValues = await req.redisClient.mGet(
//         checkInKeys.map(key => `checkin:${key}`)
//       );
      
//       for (const value of checkInValues) {
//         if (value) {
//           checkIns.push(JSON.parse(value));
//         }
//       }
//     }
    
//     // Calculate statistics
//     const now = Date.now();
//     const totalQRCodes = qrCodes.length;
//     const activeQRCodes = qrCodes.filter(qr => new Date(qr.expiresAt).getTime() > now).length;
    
//     // Group QR codes by type
//     const qrCodesByType = qrCodes.reduce((acc, qr) => {
//       acc[qr.qrType] = (acc[qr.qrType] || 0) + 1;
//       return acc;
//     }, {});
    
//     // Check-in statistics
//     const checkInCount = checkIns.length;
//     const uniqueGuestsCheckedIn = new Set(checkIns.map(c => c.guestId)).size;
    
//     // Group check-ins by hour
//     const checkInsByHour = checkIns.reduce((acc, checkIn) => {
//       const date = new Date(checkIn.timestamp);
//       const hourKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:00`;
      
//       acc[hourKey] = (acc[hourKey] || 0) + 1;
//       return acc;
//     }, {});
    
//     // Return the statistics
//     res.status(200).json({
//       totalQRCodes,
//       activeQRCodes,
//       qrCodesByType,
//       checkInStats: {
//         totalCheckIns: checkInCount,
//         uniqueGuestsCheckedIn,
//         checkInsByHour
//       }
//     });
    
//   } catch (error) {
//     next(error);
//   }
// };

// Encryption utility functions for QR codes
// const crypto = require('crypto');
// const config = require('../config');


/**
 * Get QR code by ID using per-event encryption
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 * @param {function} next - Express next middleware function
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
    
    // Track this access
    qrData.accessCount = (qrData.accessCount || 0) + 1;
    qrData.lastAccessed = Date.now();
    
    // Update the stored data with access metrics
    await req.redisClient.set(
      `qr:${qrId}`, 
      JSON.stringify(qrData),
      { KEEPTTL: true } // Maintain existing expiry
    );
    
    // Regenerate the QR code image if needed
    let payload;
    
    switch(qrData.qrType) {
      case 'event':
      case 'rsvp':
        // For URL-based QR codes, recreate the secure payload
        payload = await createSecurePayload({
          qrId: qrData.qrId,
          eventId: qrData.eventId,
          type: qrData.qrType,
          url: qrData.payload
        }, req.redisClient);
        break;
        
      default:
        // For other types, recreate the signed payload
        payload = await createSecurePayload({
          qrId: qrData.qrId,
          eventId: qrData.eventId,
          guestId: qrData.guestId,
          guestName: qrData.guestName,
          type: qrData.qrType,
          timestamp: Date.now() // Refreshed timestamp
        }, req.redisClient);
    }
    
    // Generate a fresh QR code
    const qrCodeData = await generateQRCodeImage(payload);
    
    // Generate an access token for this retrieval
    const accessToken = crypto
      .createHmac('sha256', config.QR_SECRET_KEY)
      .update(`${qrId}:${Date.now()}:retrieve`)
      .digest('hex')
      .substring(0, 16);
    
    // Get TTL of the QR code
    const ttl = await req.redisClient.ttl(`qr:${qrId}`);
    
    res.status(200).json({
      ...qrData,
      qrCodeData,
      accessToken,
      remainingTTL: ttl > 0 ? ttl : null
    });
    
  } catch (error) {
    next(error);
  }
};

/**
 * Process guest check-in with an encrypted QR code
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 * @param {function} next - Express next middleware function
 */
const processCheckIn = async (req, res, next) => {
  try {
    const { qrPayload, eventId, checkInNotes, authToken } = req.body;
    
    if (!qrPayload || !eventId) {
      throw new ApiError(400, 'QR payload and event ID are required');
    }
    
    // Parse the QR payload
    let parsedPayload;
    try {
      parsedPayload = JSON.parse(qrPayload);
    } catch (error) {
      throw new ApiError(400, 'Invalid QR payload format');
    }
    
    // Check for version and encrypted data
    if (!parsedPayload.v || !parsedPayload.d || !parsedPayload.i) {
      throw new ApiError(400, 'Invalid QR payload structure');
    }
    
    // Get the qrId directly from the payload
    const { i: qrId } = parsedPayload;
    
    // Get the QR data from Redis
    const storedData = await req.redisClient.get(`qr:${qrId}`);
    
    if (!storedData) {
      return res.status(200).json({
        success: false,
        reason: 'QR code not found or expired'
      });
    }
    
    const qrData = JSON.parse(storedData);
    
    // Verify the event ID matches
    if (qrData.eventId !== eventId) {
      return res.status(200).json({
        success: false,
        reason: 'QR code is for a different event'
      });
    }
    
    // Decrypt and verify the payload
    try {
      const decryptedPayload = await decryptData(parsedPayload.d, req.redisClient);
      const { data, signature } = decryptedPayload;
      
      // Verify the signature
      const expectedSignature = crypto
        .createHmac('sha256', config.QR_SECRET_KEY)
        .update(JSON.stringify(data))
        .digest('hex');
        
      if (signature !== expectedSignature) {
        return res.status(200).json({
          success: false,
          reason: 'Invalid signature'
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
        staffId: req.user?.id, // The staff member who processed the check-in
        checkedInBy: req.user?.email || 'Unknown'
      };
      
      // Handle usage limits for the QR code
      let remainingUses = null;
      if (qrData.maxUses !== undefined) {
        qrData.maxUses--;
        remainingUses = qrData.maxUses;
        
        // If no uses remain, delete the QR code
        if (qrData.maxUses <= 0) {
          await req.redisClient.del(`qr:${qrId}`);
          checkInRecord.usedUp = true;
        } else {
          // Otherwise update the QR code data
          await req.redisClient.set(
            `qr:${qrId}`, 
            JSON.stringify({
              ...qrData,
              lastCheckedIn: timestamp,
              accessCount: (qrData.accessCount || 0) + 1
            }),
            { KEEPTTL: true } // Maintain existing expiry
          );
        }
      } else if (qrData.qrType === 'check-in' || qrData.qrType === 'attendance') {
        // One-time use QR codes
        await req.redisClient.del(`qr:${qrId}`);
        checkInRecord.usedUp = true;
      }
      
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
      
      // Increment check-in counters
      await req.redisClient.incr(`event:${eventId}:checkin_count`);
      
      // Add to time series for real-time analytics
      try {
        await req.redisClient.xAdd(
          `event:${eventId}:checkin_stream`,
          '*',  // Auto-assign ID
          {
            timestamp,
            guestId: qrData.guestId,
            staffId: req.user?.id || 'unknown',
            qrType: qrData.qrType
          }
        );
      } catch (error) {
        // Non-critical error, just log it
        console.error('Error recording check-in stream:', error);
      }
      
      // Return success response
      res.status(200).json({
        success: true,
        checkInId,
        guestId: qrData.guestId,
        guestName: qrData.guestName,
        eventId,
        timestamp,
        remainingUses
      });
      
    } catch (error) {
      return res.status(200).json({
        success: false,
        reason: `Check-in error: ${error.message}`
      });
    }
    
  } catch (error) {
    next(error);
  }
};

/**
 * Get QR code statistics for an event
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 * @param {function} next - Express next middleware function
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
            try {
              const qrData = JSON.parse(values[i]);
              if (qrData.eventId === eventId) {
                qrCodes.push(qrData);
              }
            } catch (e) {
              // Skip invalid JSON
              console.error(`Invalid QR data for key ${reply.keys[i]}`);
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
          try {
            checkIns.push(JSON.parse(value));
          } catch (e) {
            // Skip invalid JSON
            console.error('Invalid check-in data');
          }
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
    
    // Advanced guest analytics
    const uniqueGuests = new Set(qrCodes.filter(qr => qr.guestId).map(qr => qr.guestId));
    const uniqueGuestsCount = uniqueGuests.size;
    
    // Check-in statistics
    const checkInCount = checkIns.length;
    const uniqueGuestsCheckedIn = new Set(checkIns.map(c => c.guestId)).size;
    
    // Get check-in rate
    const checkInRate = uniqueGuestsCount > 0 
      ? Math.round((uniqueGuestsCheckedIn / uniqueGuestsCount) * 100) 
      : 0;
    
    // Group check-ins by hour
    const checkInsByHour = checkIns.reduce((acc, checkIn) => {
      const date = new Date(checkIn.timestamp);
      const hourKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:00`;
      
      acc[hourKey] = (acc[hourKey] || 0) + 1;
      return acc;
    }, {});
    
    // Staff performance metrics
    const checkInsByStaff = checkIns.reduce((acc, checkIn) => {
      const staffId = checkIn.staffId || 'unknown';
      acc[staffId] = (acc[staffId] || 0) + 1;
      return acc;
    }, {});
    
    // Return the statistics
    res.status(200).json({
      totalQRCodes,
      activeQRCodes,
      uniqueGuestsCount,
      qrCodesByType,
      checkInStats: {
        totalCheckIns: checkInCount,
        uniqueGuestsCheckedIn,
        checkInRate: `${checkInRate}%`,
        checkInsByHour,
        checkInsByStaff
      },
      // Include encryption key info for admins
      encryptionInfo: {
        eventHasKey: !!(await req.redisClient.exists(`event:${eventId}:encryption_key`))
      }
    });
    
  } catch (error) {
    next(error);
  }
};

/**
 * Generate or retrieve an encryption key for a specific event
 * @param {string} eventId - Event identifier
 * @param {object} redisClient - Redis client for storage
 * @returns {Promise<string>} - Hex encryption key for the event
 */
const getEventEncryptionKey = async (eventId, redisClient) => {
  const keyName = `event:${eventId}:encryption_key`;
  
  // Try to get existing key
  let encryptionKey = await redisClient.get(keyName);
  
  if (!encryptionKey) {
    // Generate a new key derived from the master key and event ID
    encryptionKey = crypto
      .createHmac('sha256', config.QR_ENCRYPTION_KEY)
      .update(`${eventId}:${Date.now()}:${crypto.randomBytes(8).toString('hex')}`)
      .digest('hex');
    
    // Store it for future use with no expiration (or set expiry if needed)
    await redisClient.set(keyName, encryptionKey);
  }
  
  return encryptionKey;
};

/**
 * Encrypt data using AES-256-GCM with an event-specific key
 * @param {string|object} data - Data to encrypt (objects will be stringified)
 * @param {string} eventId - Event identifier
 * @param {object} redisClient - Redis client instance
 * @returns {Promise<string>} - Encrypted data as base64 string with IV and auth tag
 */
const encryptData = async (data, eventId, redisClient) => {
  try {
    // Convert data to string if it's an object
    const dataString = typeof data === 'object' ? JSON.stringify(data) : String(data);
    
    // Get the event-specific encryption key
    const eventKey = await getEventEncryptionKey(eventId, redisClient);
    
    // Generate a random initialization vector
    const iv = crypto.randomBytes(16);
    
    // Create cipher using the event key
    const encryptionKey = Buffer.from(eventKey, 'hex');
    const cipher = crypto.createCipheriv('aes-256-gcm', encryptionKey, iv);
    
    // Encrypt the data
    let encrypted = cipher.update(dataString, 'utf8', 'base64');
    encrypted += cipher.final('base64');
    
    // Get the authentication tag
    const authTag = cipher.getAuthTag().toString('base64');
    
    // Combine IV, encrypted data, auth tag, and event ID for reference
    return JSON.stringify({
      iv: iv.toString('base64'),
      data: encrypted,
      tag: authTag,
      eid: eventId // Include event ID reference for decryption
    });
  } catch (error) {
    throw new Error(`Encryption failed: ${error.message}`);
  }
};

/**
 * Decrypt data that was encrypted with encryptData
 * @param {string} encryptedData - Encrypted data string
 * @param {object} redisClient - Redis client instance
 * @returns {Promise<string|object>} - Decrypted data
 */
const decryptData = async (encryptedData, redisClient) => {
  try {
    // Parse the encrypted data
    const { iv, data, tag, eid } = JSON.parse(encryptedData);
    
    if (!eid) {
      throw new Error('Event ID not found in encrypted data');
    }
    
    // Get the event-specific encryption key
    const eventKey = await getEventEncryptionKey(eid, redisClient);
    
    // Convert base64 strings back to buffers
    const ivBuffer = Buffer.from(iv, 'base64');
    const tagBuffer = Buffer.from(tag, 'base64');
    const encryptionKey = Buffer.from(eventKey, 'hex');
    
    // Create decipher
    const decipher = crypto.createDecipheriv('aes-256-gcm', encryptionKey, ivBuffer);
    decipher.setAuthTag(tagBuffer);
    
    // Decrypt the data
    let decrypted = decipher.update(data, 'base64', 'utf8');
    decrypted += decipher.final('utf8');
    
    // Try to parse as JSON, return as is if not valid JSON
    try {
      return JSON.parse(decrypted);
    } catch (e) {
      return decrypted;
    }
  } catch (error) {
    throw new Error(`Decryption failed: ${error.message}`);
  }
};

/**
 * Create a secure payload for QR codes with event-based encryption
 * @param {object} payload - The data to be encoded in the QR code
 * @param {object} redisClient - Redis client instance
 * @returns {Promise<string>} - Secure, signed, and encrypted payload
 */
const createSecurePayload = async (payload, redisClient) => {
  // Make sure we have event ID
  if (!payload.eventId) {
    throw new Error('Event ID is required for secure payload creation');
  }

  // Add timestamp, nonce, and version for security
  const enhancedPayload = {
    ...payload,
    timestamp: Date.now(),
    nonce: crypto.randomBytes(8).toString('hex'),
    version: '1.0' // For future compatibility
  };

  // Create a signature using HMAC with the secret key
  const signature = crypto
    .createHmac('sha256', config.QR_SECRET_KEY)
    .update(JSON.stringify(enhancedPayload))
    .digest('hex');
  
  // Create the signed payload
  const signedPayload = {
    data: enhancedPayload,
    signature
  };
  
  // Encrypt the entire payload with event-specific key
  const encryptedPayload = await encryptData(signedPayload, payload.eventId, redisClient);
  
  // Return the final payload with minimal identifying info
  return JSON.stringify({
    v: '1', // Version
    d: encryptedPayload, // Encrypted data
    i: enhancedPayload.qrId // Only expose QR ID for lookups
  });
};

// Main QR code generation function (modified to use event-based encryption)
const generateQRCode = async (req, res, next) => {
  try {
    const { 
      eventId, 
      guestId, 
      qrType, 
      coupleName, 
      baseUrl, 
      expiryHours,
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
    
    // Use expiry from config if not provided in the request
    const expirySeconds = expiryHours 
      ? Math.floor(Number(expiryHours) * 60 * 60) 
      : config.QR_CODE_EXPIRY;
    
    if (isNaN(expirySeconds) || expirySeconds <= 0) {
      throw new ApiError(400, 'Invalid expiry time: must be a positive number');
    }
    
    const expiresAt = new Date(Date.now() + expirySeconds * 1000).toISOString();
    
    // Create payload based on QR type
    let url;
    let payload;
    
    switch(qrType) {
      case 'event':
        // General event QR code
        url = `${baseUrl || `https://${coupleName || eventId}.oporify.com`}/rsvp`;
        payload = await createSecurePayload({ 
          qrId, 
          eventId, 
          type: qrType,
          url 
        }, req.redisClient);
        break;
        
      case 'rsvp':
        // RSVP-specific QR code
        url = `${baseUrl || `https://${coupleName || eventId}.oporify.com`}/rsvp`;
        if (guestId) {
          url += `?guest=${guestId}`;
        }
        payload = await createSecurePayload({ 
          qrId, 
          eventId, 
          guestId,
          type: qrType,
          url 
        }, req.redisClient);
        break;
        
      case 'check-in':
        // Check-in QR code for the event staff
        payload = await createSecurePayload({
          qrId,
          eventId,
          guestId,
          type: qrType,
          timestamp: Date.now()
        }, req.redisClient);
        break;
        
      case 'attendance':
        // Attendance tracking QR code
        payload = await createSecurePayload({
          qrId,
          eventId,
          guestId,
          type: qrType,
          timestamp: Date.now(),
          permission: 'attendance-tracking'
        }, req.redisClient);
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
    
    // Add an access token for API validation
    const accessToken = crypto
      .createHmac('sha256', config.QR_SECRET_KEY)
      .update(`${qrId}:${Date.now()}`)
      .digest('hex')
      .substring(0, 16);
    
    // Return the QR code data
    res.status(200).json({
      qrId,
      eventId,
      qrType,
      qrCodeData,
      expiresAt,
      accessToken
    });
    
  } catch (error) {
    next(error);
  }
};

// Modified validation function to use event-based encryption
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
    
    // Check for version and encrypted data
    if (!parsedPayload.v || !parsedPayload.d || !parsedPayload.i) {
      throw new ApiError(400, 'Invalid QR payload structure');
    }
    
    // Get the qrId directly from the payload
    const { i: qrId } = parsedPayload;
    
    // Get the QR data from Redis
    const storedData = await req.redisClient.get(`qr:${qrId}`);
    
    if (!storedData) {
      return res.status(200).json({
        valid: false,
        reason: 'QR code not found or expired'
      });
    }
    
    const qrData = JSON.parse(storedData);
    
    // Decrypt and verify the payload
    try {
      const decryptedPayload = await decryptData(parsedPayload.d, req.redisClient);
      const { data, signature } = decryptedPayload;
      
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
      
      // Update access count for analytics
      qrData.accessCount = (qrData.accessCount || 0) + 1;
      qrData.lastAccessed = Date.now();
      
      // For check-in and attendance QR codes, handle usage limits
      let remainingUses = null;
      if (qrData.qrType === 'check-in' || qrData.qrType === 'attendance') {
        // If maxUses is defined, decrement it
        if (qrData.maxUses !== undefined) {
          qrData.maxUses--;
          remainingUses = qrData.maxUses;
          
          // If no uses remain, delete the QR code
          if (qrData.maxUses <= 0) {
            await req.redisClient.del(`qr:${qrId}`);
          } else {
            // Otherwise update the QR code data
            await req.redisClient.set(
              `qr:${qrId}`, 
              JSON.stringify(qrData),
              { KEEPTTL: true } // Maintain existing expiry
            );
          }
        } else {
          // Traditional one-time use behavior
          await req.redisClient.del(`qr:${qrId}`);
        }
        
        // Log the usage
        if (req.logger) {
          req.logger.info(`QR code ${qrId} has been used for ${qrData.qrType}`);
        }
      } else {
        // For non-one-time QR codes, just update the access count
        await req.redisClient.set(
          `qr:${qrId}`, 
          JSON.stringify(qrData),
          { KEEPTTL: true } // Maintain existing expiry
        );
      }
      
      // Generate an authentication token for subsequent operations
      const authToken = crypto
        .createHmac('sha256', config.QR_SECRET_KEY)
        .update(`${qrId}:${Date.now()}:auth`)
        .digest('hex')
        .substring(0, 24);
      
      // Get TTL of the QR code for client awareness
      const ttl = await req.redisClient.ttl(`qr:${qrId}`);
      
      return res.status(200).json({
        valid: true,
        data: {
          ...qrData,
          accessCount: qrData.accessCount,
          lastAccessed: qrData.lastAccessed,
          remainingTTL: ttl > 0 ? ttl : null,
          remainingUses: remainingUses
        },
        authToken
      });
      
    } catch (error) {
      return res.status(200).json({
        valid: false,
        reason: `Validation error: ${error.message}`
      });
    }
    
  } catch (error) {
    next(error);
  }
};

/**
 * Generate QR codes in batch for multiple guests with per-event encryption
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 * @param {function} next - Express next middleware function
 */
const generateBatchQRCodes = async (req, res, next) => {
  try {
    const { 
      eventId, 
      qrType, 
      coupleName, 
      baseUrl, 
      guests, 
      expiryHours,
      customOptions,
      maxUses
    } = req.body;
    
    if (!eventId || !qrType || !guests || !Array.isArray(guests)) {
      throw new ApiError(400, 'Event ID, QR type, and guest array are required');
    }
    
    // Validate qrType
    const validTypes = ['event', 'rsvp', 'check-in', 'attendance'];
    if (!validTypes.includes(qrType)) {
      throw new ApiError(400, `Invalid QR type. Must be one of: ${validTypes.join(', ')}`);
    }
    
    // Use expiry from config if not provided in the request
    const expirySeconds = expiryHours 
      ? Math.floor(Number(expiryHours) * 60 * 60) 
      : config.QR_CODE_EXPIRY;
    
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
            url = `${baseUrl || `https://${coupleName || eventId}.oporify.com`}/rsvp?guest=${guest.guestId}`;
            payload = await createSecurePayload({ 
              qrId, 
              eventId, 
              guestId: guest.guestId,
              guestName: guest.displayName,
              type: qrType,
              url 
            }, req.redisClient);
            break;
            
          case 'check-in':
            payload = await createSecurePayload({
              qrId,
              eventId,
              guestId: guest.guestId,
              guestName: guest.displayName,
              type: qrType,
              timestamp: Date.now()
            }, req.redisClient);
            break;
            
          default:
            payload = await createSecurePayload({
              qrId,
              eventId,
              guestId: guest.guestId,
              guestName: guest.displayName,
              type: qrType,
              timestamp: Date.now()
            }, req.redisClient);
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
          payload: qrType === 'rsvp' ? url : undefined,
          // Add maxUses if specified (for multiple uses of check-in/attendance codes)
          ...(maxUses !== undefined && { maxUses: parseInt(maxUses) })
        };
        
        await storeQRCodeData(qrId, qrData, expirySeconds, req.redisClient);
        
        // Create an access token for this QR code
        const accessToken = crypto
          .createHmac('sha256', config.QR_SECRET_KEY)
          .update(`${qrId}:${Date.now()}`)
          .digest('hex')
          .substring(0, 16);
        
        return {
          qrId,
          eventId,
          guestId: guest.guestId,
          guestName: guest.displayName,
          qrType,
          qrCodeData,
          expiresAt,
          accessToken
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
    
    // Add analytics for batch generation
    try {
      await req.redisClient.incr(`event:${eventId}:batch_generations`);
      await req.redisClient.incrBy(`event:${eventId}:total_qr_codes`, successful.length);
      
      // Track batch generation in a time series if needed
      const timestamp = new Date().toISOString();
      await req.redisClient.xAdd(
        `event:${eventId}:batch_logs`,
        '*',  // Auto-assign ID
        {
          timestamp,
          count: guests.length,
          successful: successful.length,
          qrType
        }
      );
    } catch (error) {
      // Non-critical error, just log it
      console.error('Error recording batch analytics:', error);
    }
    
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
 * Helper function to monitor encryption key usage and rotation
 * This can be used with a scheduled job to ensure keys are rotated periodically
 */
const monitorEventEncryptionKeys = async (redisClient) => {
  try {
    // Get all event encryption keys
    let cursor = '0';
    const pattern = `event:*:encryption_key`;
    const eventKeys = [];
    
    do {
      const reply = await redisClient.scan(cursor, {
        MATCH: pattern,
        COUNT: 100
      });
      
      cursor = reply.cursor;
      eventKeys.push(...reply.keys);
    } while (cursor !== '0');
    
    // Check key age and usage metrics
    const results = [];
    const now = Date.now();
    
    for (const keyName of eventKeys) {
      try {
        // Extract the event ID from the key name
        const eventId = keyName.split(':')[1];
        
        // Get key metadata if available
        const metadata = await redisClient.get(`${keyName}:metadata`);
        const parsedMetadata = metadata ? JSON.parse(metadata) : { 
          created: now,
          lastUsed: null,
          useCount: 0
        };
        
        // Check key age
        const keyAgeInDays = (now - parsedMetadata.created) / (1000 * 60 * 60 * 24);
        
        results.push({
          eventId,
          keyAgeInDays: Math.round(keyAgeInDays * 10) / 10,
          lastUsed: parsedMetadata.lastUsed ? new Date(parsedMetadata.lastUsed).toISOString() : null,
          useCount: parsedMetadata.useCount
        });
        
        // Recommend rotation for keys older than 30 days with active usage
        if (keyAgeInDays > 30 && parsedMetadata.useCount > 0) {
          console.log(`Event ${eventId} encryption key is ${keyAgeInDays.toFixed(1)} days old with ${parsedMetadata.useCount} uses - consider rotation`);
        }
      } catch (error) {
        console.error(`Error checking key ${keyName}:`, error);
      }
    }
    
    return results;
  } catch (error) {
    console.error('Error monitoring encryption keys:', error);
    return [];
  }
};

/**
 * Rotate the encryption key for an event
 * This creates a new key but preserves the old one for a transition period
 */
const rotateEventEncryptionKey = async (eventId, redisClient, transitionPeriodHours = 24) => {
  try {
    const keyName = `event:${eventId}:encryption_key`;
    
    // Get existing key if any
    const existingKey = await redisClient.get(keyName);
    
    if (existingKey) {
      // Store the old key with an expiration for transition period
      await redisClient.set(
        `${keyName}:previous`, 
        existingKey,
        { EX: transitionPeriodHours * 60 * 60 }
      );
    }
    
    // Generate a new key
    const newKey = crypto
      .createHmac('sha256', config.QR_ENCRYPTION_KEY)
      .update(`${eventId}:${Date.now()}:${crypto.randomBytes(8).toString('hex')}:rotation`)
      .digest('hex');
    
    // Store it with metadata
    await redisClient.set(keyName, newKey);
    await redisClient.set(
      `${keyName}:metadata`,
      JSON.stringify({ 
        created: Date.now(),
        lastUsed: null,
        useCount: 0,
        rotated: true,
        previousExpires: new Date(Date.now() + transitionPeriodHours * 60 * 60 * 1000).toISOString()
      })
    );
    
    return { 
      success: true, 
      message: `Key rotated for event ${eventId}. Previous key available for ${transitionPeriodHours} hours.` 
    };
  } catch (error) {
    throw new Error(`Failed to rotate encryption key: ${error.message}`);
  }
};


/**
 * @swagger
 * components:
 *   schemas:
 *     QRCode:
 *       type: object
 *       required:
 *         - qrId
 *         - eventId
 *         - qrType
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
 *           enum: [event, rsvp, check-in, attendance]
 *           description: Type of QR code
 *         qrCodeData:
 *           type: string
 *           description: Base64 encoded QR code image (contains encrypted data)
 *         expiresAt:
 *           type: string
 *           format: date-time
 *           description: Expiration time of the QR code
 *         accessToken:
 *           type: string
 *           description: Token for additional operations with this QR code
 *       example:
 *         qrId: "7c452d4a-34a2-4f7c-b17b-fb3e8e6b8f7a"
 *         eventId: "wedding-2025-04-26"
 *         qrType: "check-in"
 *         qrCodeData: "data:image/png;base64,iVBORw0KGgoAA..."
 *         expiresAt: "2025-04-26T23:59:59.999Z"
 *         accessToken: "8f7b34e2a6c5d019"
 *     QRPayload:
 *       type: object
 *       required:
 *         - v
 *         - d
 *         - i
 *       properties:
 *         v:
 *           type: string
 *           description: Version identifier for the payload format
 *         d:
 *           type: string
 *           description: Encrypted data payload (contains signature and actual data)
 *         i:
 *           type: string
 *           description: QR identifier for lookup
 *     QRValidationResponse:
 *       type: object
 *       required:
 *         - valid
 *       properties:
 *         valid:
 *           type: boolean
 *           description: Whether the QR code is valid
 *         data:
 *           type: object
 *           description: QR code data if valid
 *           properties:
 *             qrId:
 *               type: string
 *             eventId:
 *               type: string
 *             guestId:
 *               type: string
 *             guestName:
 *               type: string
 *             qrType:
 *               type: string
 *             createdAt:
 *               type: string
 *               format: date-time
 *             expiresAt:
 *               type: string
 *               format: date-time
 *             accessCount:
 *               type: integer
 *               description: Number of times this QR code has been accessed
 *             lastAccessed:
 *               type: integer
 *               description: Timestamp of last access
 *             remainingTTL:
 *               type: integer
 *               description: Remaining time-to-live in seconds
 *             remainingUses:
 *               type: integer
 *               description: Remaining number of uses for multi-use QR codes
 *         reason:
 *           type: string
 *           description: Error reason if not valid
 *         authToken:
 *           type: string
 *           description: Authentication token for subsequent operations
 */

/**
 * @swagger
 * /api/v1/qr/generate:
 *   post:
 *     summary: Generate a new QR code with encryption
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
 *                 description: Hours until QR code expires (default from config)
 *               maxUses:
 *                 type: integer
 *                 description: For check-in/attendance codes, max number of times it can be used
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
 *     summary: Validate an encrypted QR code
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
 *     responses:
 *       200:
 *         description: QR code validation result
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/QRValidationResponse'
 *       400:
 *         description: Invalid QR code payload
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /api/v1/qr/batch:
 *   post:
 *     summary: Generate encrypted QR codes in batch for multiple guests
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
 *                 description: Hours until QR code expires (default from config)
 *               maxUses:
 *                 type: integer
 *                 description: For check-in/attendance codes, max number of times each can be used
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
 *                 total:
 *                   type: integer
 *                 successful:
 *                   type: integer
 *                 failed:
 *                   type: integer
 *                 qrCodes:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/QRCode'
 *                 errors:
 *                   type: array
 *                   items:
 *                     type: object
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

/**
 * @swagger
 * /api/v1/qr/check-in:
 *   post:
 *     summary: Process guest check-in with encrypted QR code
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
 *                 description: The encrypted payload extracted from the QR code
 *               eventId:
 *                 type: string
 *                 description: ID of the event
 *               checkInNotes:
 *                 type: string
 *                 description: Optional notes for check-in
 *               authToken:
 *                 type: string
 *                 description: Authentication token from validation step (optional)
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
 *                 guestName:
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
 *                   properties:
 *                     totalCheckIns:
 *                       type: number
 *                     uniqueGuestsCheckedIn:
 *                       type: number
 *                     checkInsByHour:
 *                       type: object
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Event not found
 *       500:
 *         description: Server error
 */


// Add this at the end of your qrController.js file
module.exports = {
  generateQRCode,
  validateQRCode,
  generateBatchQRCodes,
  getQRCodeById,
  processCheckIn,
  getEventQRStats,
  encryptData,
  decryptData,
  createSecurePayload,
  monitorEventEncryptionKeys,
  rotateEventEncryptionKey
};