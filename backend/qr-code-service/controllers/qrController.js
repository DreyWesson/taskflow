const {
  DEFAULT_QR_TYPES,
  QR_ACTIONS,
  parseDuration,
} = require("../constants/qrTypes");
const crypto = require("crypto");
const { v4: uuidv4 } = require("uuid");
const QRCode = require("qrcode");
const { ApiError } = require("../utils/apiError");
const config = require("../config");

class QRController {
  constructor(redisClient) {
    this.redis = redisClient;

    // Add debug command logging
    const originalPipeline = this.redis.pipeline;
    this.redis.pipeline = function () {
      const pipeline = originalPipeline.apply(this, arguments);

      // Wrap the exec method to log commands
      const originalExec = pipeline.exec;
      pipeline.exec = async function () {
        // Safely log commands with null checks
        if (pipeline && pipeline.queue) {
          console.log(
            "Executing pipeline commands:",
            pipeline.queue.map((cmd) => ({
              command: cmd.command,
              args: cmd.args,
            }))
          );
        } else {
          console.log("Executing pipeline commands: queue not available");
        }

        try {
          const results = await originalExec.apply(this, arguments);
          return results;
        } catch (error) {
          console.error("Pipeline execution error:", error);

          // Safely log failed commands with null checks
          if (pipeline && pipeline.queue) {
            console.error(
              "Failed commands:",
              pipeline.queue.map((cmd) => ({
                command: cmd.command,
                args: cmd.args,
              }))
            );
          } else {
            console.error("Failed commands: queue not available");
          }

          throw error;
        }
      };

      return pipeline;
    };

    // Ensure encryption key exists
    if (!config.QR_ENCRYPTION_KEY) {
      console.warn(
        "QR_ENCRYPTION_KEY not set in config, generating temporary key"
      );
      this.masterKey = crypto.randomBytes(32).toString("hex");
    } else {
      this.masterKey = config.QR_ENCRYPTION_KEY;
    }
  }

  /**
   * Generate QR Code (Universal or Specific Type)
   * Supports both event-wide and guest-specific codes
   */
  // async generateQRCode(req, res, next) {
  //   try {
  //     const { eventId, guestId, qrType, coupleName, baseUrl, customOptions } =
  //       req.body;

  //     if (!eventId) {
  //       throw new ApiError(400, "Event ID is required");
  //     }

  //     // Get event-specific config with Redis caching
  //     const eventConfig = await this.getEventConfig(eventId);

  //     // IMPORTANT: Use Object.values() only when DEFAULT_QR_TYPES is an object with named keys
  //     // Check if DEFAULT_QR_TYPES is properly defined
  //     console.log("DEFAULT_QR_TYPES:", DEFAULT_QR_TYPES);

  //     // Make sure we have a valid array of QR types
  //     let qrTypes;
  //     if (
  //       eventConfig &&
  //       eventConfig.qrTypes &&
  //       Array.isArray(eventConfig.qrTypes)
  //     ) {
  //       qrTypes = eventConfig.qrTypes;
  //     } else if (DEFAULT_QR_TYPES) {
  //       // Convert the object to an array of values
  //       qrTypes = Object.values(DEFAULT_QR_TYPES);
  //     } else {
  //       // Fallback to an empty array if everything fails
  //       qrTypes = [];
  //       console.error("No QR types available!");
  //     }

  //     console.log("QR Types:", JSON.stringify(qrTypes));

  //     // Validate if specific type requested
  //     if (
  //       qrType &&
  //       qrTypes.length > 0 &&
  //       !qrTypes.some((t) => t && t.name === qrType)
  //     ) {
  //       const availableTypes = qrTypes
  //         .filter((t) => t && t.name)
  //         .map((t) => t.name)
  //         .join(", ");
  //       throw new ApiError(
  //         400,
  //         `Invalid QR type '${qrType}'. Available: ${availableTypes || "none"}`
  //       );
  //     }

  //     const qrId = uuidv4();

  //     // Create base payload
  //     const payload = {
  //       qrId,
  //       eventId,
  //       isUniversal: !qrType,
  //       ...(qrType && { qrType }),
  //       ...(guestId && { guestId }),
  //       timestamp: Date.now(),
  //     };

  //     // Initialize status tracking
  //     const status = {};

  //     // Process QR types and their expiration settings
  //     if (qrTypes && qrTypes.length > 0) {
  //       for (const type of qrTypes) {
  //         if (!type || !type.name) continue;

  //         let expirySeconds = null;

  //         if (type.expiresAfter) {
  //           expirySeconds = parseDuration(type.expiresAfter);
  //         }

  //         status[type.name] = {
  //           used: false,
  //           usedCount: 0,
  //           ...(expirySeconds && {
  //             expiresAt: new Date(
  //               Date.now() + expirySeconds * 1000
  //             ).toISOString(),
  //           }),
  //         };
  //       }
  //     } else {
  //       // If no QR types, at least create a default status
  //       status["default"] = {
  //         used: false,
  //         usedCount: 0,
  //       };
  //     }

  //     // Create URL if needed for redirect actions
  //     let url;
  //     if (qrTypes && qrTypes.length > 0 && (qrType === "rsvp" || !qrType)) {
  //       const typeConfig =
  //         qrTypes.find((t) => t && t.name === "rsvp") || qrTypes[0];
  //       if (
  //         typeConfig &&
  //         typeConfig.action === QR_ACTIONS.REDIRECT &&
  //         typeConfig.redirectUrl
  //       ) {
  //         url = `${
  //           baseUrl || `https://${coupleName || eventId}.oporify.com`
  //         }${this.interpolateUrl(typeConfig.redirectUrl, { guestId })}`;
  //       }
  //     }
  //     const fallbackCode = await this.generateFallbackCode(qrId, guestId, eventId);

  //     // Create full QR data object
  //     const qrData = {
  //       ...payload,
  //       status,
  //       url,
  //       fallbackCode, // Store fallback code with QR data
  //       createdAt: new Date().toISOString(),
  //     };

  //     // // Create full QR data object
  //     // const qrData = {
  //     //   ...payload,
  //     //   status,
  //     //   url,
  //     //   createdAt: new Date().toISOString(),
  //     // };

  //     // Store in Redis with pipeline
  //     const pipeline = this.redis.pipeline();

  //     // Store main QR data with optional TTL
  //     const longestExpiry =
  //       qrTypes && qrTypes.length > 0 ? this.findLongestExpiry(qrTypes) : null;
  //     if (longestExpiry) {
  //       pipeline.set(`qr:${qrId}`, JSON.stringify(qrData), "EX", longestExpiry);
  //     } else {
  //       pipeline.set(`qr:${qrId}`, JSON.stringify(qrData));
  //     }

  //     // Add to event indices
  //     pipeline.sadd(`event:${eventId}:qrcodes`, qrId);

  //     // Add to guest index if guest-specific
  //     if (guestId) {
  //       pipeline.sadd(`event:${eventId}:guest:${guestId}:qrcodes`, qrId);
  //       pipeline.sadd(`guest:${guestId}:qrcodes`, qrId);
  //     }

  //     // Log generation
  //     pipeline.hincrby(`event:${eventId}:stats`, "qrCodesGenerated", 1);

  //     // Execute all Redis commands and capture results
  //     const pipelineResults = await pipeline.exec();
  //     console.log(
  //       "Pipeline execution results:",
  //       JSON.stringify(pipelineResults)
  //     );

  //     // Secure and encrypt the QR payload
  //     const securePayload = await this.createSecurePayload(payload, eventId);

  //     // Generate the QR code image
  //     const qrCodeData = await this.generateQRImage(
  //       securePayload,
  //       customOptions
  //     );

  //     // Prepare available actions from QR types
  //     let availableActions = [];
  //     if (qrTypes && Array.isArray(qrTypes)) {
  //       availableActions = qrTypes
  //         .filter((t) => t && t.name)
  //         .map((t) => ({
  //           name: t.name,
  //           description: t.description || "",
  //           ...(t.maxUses !== undefined &&
  //             t.maxUses !== null && { maxUses: t.maxUses }),
  //         }));
  //     }

  //     // Return response
  //     res.status(200).json({
  //       qrId,
  //       eventId,
  //       qrType: qrType || "universal",
  //       ...(guestId && { guestId }),
  //       qrCodeData,
  //       availableActions,
  //       expiresAt: longestExpiry
  //         ? new Date(Date.now() + longestExpiry * 1000).toISOString()
  //         : null,
  //     });
  //   } catch (error) {
  //     console.error("Error in generateQRCode:", error);
  //     next(error);
  //   }
  // }
  /**
 * Generate QR Code with Fallback Code
 * Updated to include fallback code generation
 */
async generateQRCode(req, res, next) {
  try {
    const { eventId, guestId, qrType, coupleName, baseUrl, customOptions } =
      req.body;

    if (!eventId) {
      throw new ApiError(400, "Event ID is required");
    }

    // Get event-specific config with Redis caching
    const eventConfig = await this.getEventConfig(eventId);

    // Make sure we have a valid array of QR types
    let qrTypes;
    if (
      eventConfig &&
      eventConfig.qrTypes &&
      Array.isArray(eventConfig.qrTypes)
    ) {
      qrTypes = eventConfig.qrTypes;
    } else if (DEFAULT_QR_TYPES) {
      // Convert the object to an array of values
      qrTypes = Object.values(DEFAULT_QR_TYPES);
    } else {
      // Fallback to an empty array if everything fails
      qrTypes = [];
      console.error("No QR types available!");
    }

    // Validate if specific type requested
    if (
      qrType &&
      qrTypes.length > 0 &&
      !qrTypes.some((t) => t && t.name === qrType)
    ) {
      const availableTypes = qrTypes
        .filter((t) => t && t.name)
        .map((t) => t.name)
        .join(", ");
      throw new ApiError(
        400,
        `Invalid QR type '${qrType}'. Available: ${availableTypes || "none"}`
      );
    }

    const qrId = uuidv4();

    // Create base payload
    const payload = {
      qrId,
      eventId,
      isUniversal: !qrType,
      ...(qrType && { qrType }),
      ...(guestId && { guestId }),
      timestamp: Date.now(),
    };

    // Initialize status tracking
    const status = {};

    // Process QR types and their expiration settings
    if (qrTypes && qrTypes.length > 0) {
      for (const type of qrTypes) {
        if (!type || !type.name) continue;

        let expirySeconds = null;

        if (type.expiresAfter) {
          expirySeconds = parseDuration(type.expiresAfter);
        }

        status[type.name] = {
          used: false,
          usedCount: 0,
          ...(expirySeconds && {
            expiresAt: new Date(
              Date.now() + expirySeconds * 1000
            ).toISOString(),
          }),
        };
      }
    } else {
      // If no QR types, at least create a default status
      status["default"] = {
        used: false,
        usedCount: 0,
      };
    }

    // Create URL if needed for redirect actions
    let url;
    if (qrTypes && qrTypes.length > 0 && (qrType === "rsvp" || !qrType)) {
      const typeConfig =
        qrTypes.find((t) => t && t.name === "rsvp") || qrTypes[0];
      if (
        typeConfig &&
        typeConfig.action === QR_ACTIONS.REDIRECT &&
        typeConfig.redirectUrl
      ) {
        url = `${
          baseUrl || `https://${coupleName || eventId}.oporify.com`
        }${this.interpolateUrl(typeConfig.redirectUrl, { guestId })}`;
      }
    }

    // Generate a fallback code
    const fallbackCode = await this.generateFallbackCode(qrId, guestId, eventId);

    // Create full QR data object
    const qrData = {
      ...payload,
      status,
      url,
      fallbackCode, // Store fallback code with QR data
      createdAt: new Date().toISOString(),
    };

    // Store in Redis with pipeline
    const pipeline = this.redis.pipeline();

    // Store main QR data with optional TTL
    const longestExpiry =
      qrTypes && qrTypes.length > 0 ? this.findLongestExpiry(qrTypes) : null;
    if (longestExpiry) {
      pipeline.set(`qr:${qrId}`, JSON.stringify(qrData), "EX", longestExpiry);
    } else {
      pipeline.set(`qr:${qrId}`, JSON.stringify(qrData));
    }

    // Add to event indices
    pipeline.sadd(`event:${eventId}:qrcodes`, qrId);

    // Add to guest index if guest-specific
    if (guestId) {
      pipeline.sadd(`event:${eventId}:guest:${guestId}:qrcodes`, qrId);
      pipeline.sadd(`guest:${guestId}:qrcodes`, qrId);
    }

    // Log generation
    pipeline.hincrby(`event:${eventId}:stats`, "qrCodesGenerated", 1);

    // Execute all Redis commands and capture results
    const pipelineResults = await pipeline.exec();

    // Secure and encrypt the QR payload
    const securePayload = await this.createSecurePayload(payload, eventId);

    // Generate the QR code image
    const qrCodeData = await this.generateQRImage(
      securePayload,
      customOptions
    );

    // Prepare available actions from QR types
    let availableActions = [];
    if (qrTypes && Array.isArray(qrTypes)) {
      availableActions = qrTypes
        .filter((t) => t && t.name)
        .map((t) => ({
          name: t.name,
          description: t.description || "",
          ...(t.maxUses !== undefined &&
            t.maxUses !== null && { maxUses: t.maxUses }),
        }));
    }

    // Return response with fallback code
    res.status(200).json({
      qrId,
      eventId,
      qrType: qrType || "universal",
      ...(guestId && { guestId }),
      qrCodeData,
      fallbackCode, // Include fallback code in response
      availableActions,
      expiresAt: longestExpiry
        ? new Date(Date.now() + longestExpiry * 1000).toISOString()
        : null,
    });
  } catch (error) {
    console.error("Error in generateQRCode:", error);
    next(error);
  }
}

/**
 * Generate a short, unique fallback code for a QR code
 * Uses a combination of characters that are easy to read and type
 * @param {string} qrId - The UUID of the QR code
 * @param {string} guestId - The guest ID (optional, for added uniqueness)
 * @param {string} eventId - The event ID
 * @returns {string} A short, unique code (e.g., "ABC123")
 */
async generateFallbackCode(qrId, guestId, eventId) {
  // Characters to use (excluding similar-looking ones like 0/O, 1/I, etc.)
  const CHARS = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  
  // Create a hash of the inputs
  const input = `${qrId}:${guestId || ''}:${eventId}:${this.masterKey.substring(0, 8)}`;
  const hash = crypto
    .createHash('sha256')
    .update(input)
    .digest('hex');
  
  // Use first 4 bytes (8 hex chars) of hash to create a 6-character code
  // This gives us 4 bytes = 32 bits of entropy
  const hexValue = hash.substring(0, 8);
  const decValue = parseInt(hexValue, 16);
  
  // Convert to our character set (base-32 encoding with chosen characters)
  let code = '';
  let value = decValue;
  const base = CHARS.length;
  
  // Generate 6 characters
  for (let i = 0; i < 6; i++) {
    const index = value % base;
    code = CHARS[index] + code;
    value = Math.floor(value / base);
  }
  
  // Format as XXX-XXX for readability
  const formattedCode = `${code.substring(0, 3)}-${code.substring(3, 6)}`;
  
  // Ensure this code is unique for this event by checking Redis
  const codeExists = await this.redis.sismember(`event:${eventId}:fallback_codes`, formattedCode);
  
  if (codeExists) {
    // Very unlikely collision - add a character and try again
    // This is like Git adding more characters when short SHA isn't unique
    return this.generateFallbackCode(qrId + '1', guestId, eventId);
  }
  
  // Store the code in a set for the event (for uniqueness checking)
  await this.redis.sadd(`event:${eventId}:fallback_codes`, formattedCode);
  
  // Create a mapping between the code and the QR ID
  await this.redis.set(`fallback:${eventId}:${formattedCode}`, qrId);
  
  // Add expiry matching the QR code if possible
  const qrData = await this.redis.get(`qr:${qrId}`);
  if (qrData) {
    const ttl = await this.redis.ttl(`qr:${qrId}`);
    if (ttl > 0) {
      await this.redis.expire(`fallback:${eventId}:${formattedCode}`, ttl);
    }
  }
  
  return formattedCode;
}

/**
 * Validate a fallback code and perform the same action as scanning the QR code
 */
async validateFallbackCode(req, res, next) {
  try {
    const { eventId, fallbackCode, intendedAction, locationId } = req.body;
    
    if (!eventId || !fallbackCode) {
      throw new ApiError(400, 'Event ID and fallback code are required');
    }
    
    // Remove any spaces or dashes for flexibility in input
    const cleanCode = fallbackCode.replace(/[-\s]/g, '').toUpperCase();
    
    // Re-add the dash for lookup
    const formattedCode = `${cleanCode.substring(0, 3)}-${cleanCode.substring(3, 6)}`;
    
    // Apply rate limiting
    if (!(await this.checkRateLimit('validate_fallback', req.ip))) {
      throw new ApiError(429, 'Rate limit exceeded. Try again later.');
    }
    
    // Look up the QR ID associated with this fallback code
    const qrId = await this.redis.get(`fallback:${eventId}:${formattedCode}`);
    
    if (!qrId) {
      throw new ApiError(404, 'Invalid or expired fallback code');
    }
    
    // Get the QR data
    const qrData = await this.redis.get(`qr:${qrId}`);
    if (!qrData) {
      throw new ApiError(404, 'QR code not found or expired');
    }
    
    const parsedData = JSON.parse(qrData);
    const { guestId } = parsedData;
    
    // Get event config for action validation
    const eventConfig = await this.getEventConfig(eventId);
    const qrTypes = eventConfig.qrTypes || Object.values(DEFAULT_QR_TYPES);
    
    // Determine which action to take
    let processedAction = intendedAction;
    
    // If no action specified, determine based on context
    if (!processedAction) {
      processedAction = this.determineDefaultAction(parsedData, qrTypes);
    }
    // Check for auto-fallback (e.g., check-in → attendance)
    else {
      processedAction = this.determineFallbackAction(processedAction, parsedData, qrTypes);
    }
    
    // Get the configuration for this action
    const actionConfig = qrTypes.find(t => t.name === processedAction);
    if (!actionConfig) {
      throw new ApiError(400, `Invalid action: ${processedAction}`);
    }
    
    // Validate if action is allowed
    this.validateAction(processedAction, actionConfig, parsedData);
    
    // Update QR status
    const [qrUpdateErr, updatedData] = await this.updateQRStatus(
      qrId,
      parsedData,
      processedAction,
      actionConfig
    );
    
    if (qrUpdateErr) {
      throw new ApiError(500, 'Failed to update status');
    }
    
    // Record analytics
    await this.recordAnalytics(eventId, guestId, processedAction, locationId);
    
    // Execute the action
    const result = await this.executeQRAction(processedAction, actionConfig, {
      qrId,
      eventId,
      guestId,
      locationId,
    });
    
    // Update cache
    const cacheKey = `cache:qr:${qrId}`;
    await this.redis.set(cacheKey, JSON.stringify(updatedData), 'EX', 5);
    
    // Return success response with guest info
    res.status(200).json({
      success: true,
      action: processedAction,
      qrId,
      guestId,
      fallbackCode: formattedCode,
      timestamp: new Date().toISOString(),
      ...result,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Look up a guest by their fallback code
 */
async getGuestByFallbackCode(req, res, next) {
  try {
    const { eventId, fallbackCode } = req.params;
    
    if (!eventId || !fallbackCode) {
      throw new ApiError(400, 'Event ID and fallback code are required');
    }
    
    // Remove any spaces or dashes for flexibility in input
    const cleanCode = fallbackCode.replace(/[-\s]/g, '').toUpperCase();
    
    // Re-add the dash for lookup
    const formattedCode = `${cleanCode.substring(0, 3)}-${cleanCode.substring(3, 6)}`;
    
    // Look up the QR ID associated with this fallback code
    const qrId = await this.redis.get(`fallback:${eventId}:${formattedCode}`);
    
    if (!qrId) {
      throw new ApiError(404, 'Invalid or expired fallback code');
    }
    
    // Get the QR data
    const qrData = await this.redis.get(`qr:${qrId}`);
    if (!qrData) {
      throw new ApiError(404, 'QR code not found or expired');
    }
    
    const parsedData = JSON.parse(qrData);
    
    // Return guest information
    res.status(200).json({
      success: true,
      qrId: parsedData.qrId,
      eventId: parsedData.eventId,
      guestId: parsedData.guestId,
      guestName: parsedData.guestName,
      fallbackCode: formattedCode,
      status: parsedData.status,
      createdAt: parsedData.createdAt,
    });
  } catch (error) {
    next(error);
  }
}

  /**
   * Validate QR Code with Dynamic Action Handling
   * Supports action resolution, prerequisites, and rate limiting
   */
  async validateQRCode(req, res, next) {
    try {
      let { qrPayload, intendedAction, locationId } = req.body;

      if (!qrPayload) {
        throw new ApiError(400, "QR payload is required");
      }

      // Handle qrPayload whether it's a string or object
      if (typeof qrPayload === "string") {
        // Remove any surrounding quotes that shouldn't be there
        qrPayload = qrPayload.replace(/^"+|"+$/g, "");

        // Attempt to parse it as JSON to ensure it's valid
        try {
          // Just validate it's valid JSON, but keep it as a string for decryption
          JSON.parse(qrPayload);
        } catch (parseError) {
          req.logger.error("QR payload JSON parse error:", parseError);
          throw new ApiError(400, "Invalid QR payload format: malformed JSON");
        }
      } else if (typeof qrPayload === "object") {
        // If it's already an object, stringify it for the decryption process
        qrPayload = JSON.stringify(qrPayload);
      }

      // Apply rate limiting for validation API
      if (!(await this.checkRateLimit("validate_qr", req.ip))) {
        throw new ApiError(429, "Rate limit exceeded. Try again later.");
      }

      // Decrypt and verify the payload
      const payload = await this.decryptQRPayload(qrPayload);
      const { qrId, eventId, guestId } = payload;

      // Get QR data with cache check
      const cacheKey = `cache:qr:${qrId}`;
      let qrData;

      // Try fast cache first (5 seconds)
      const cachedData = await this.redis.get(cacheKey);
      if (cachedData) {
        qrData = JSON.parse(cachedData);
      } else {
        // Fetch from main storage
        const storedData = await this.redis.get(`qr:${qrId}`);
        if (!storedData) {
          throw new ApiError(404, "QR code not found or expired");
        }
        qrData = JSON.parse(storedData);

        // Update fast cache
        await this.redis.set(cacheKey, storedData, "EX", 5);
      }

      // Get event config for action validation
      const eventConfig = await this.getEventConfig(eventId);
      const qrTypes = eventConfig.qrTypes || Object.values(DEFAULT_QR_TYPES);

      // Determine which action to take
      let processedAction = intendedAction;

      // If no action specified, determine based on context
      if (!processedAction) {
        processedAction = this.determineDefaultAction(qrData, qrTypes);
      }
      // Check for auto-fallback (e.g., check-in → attendance)
      else {
        processedAction = this.determineFallbackAction(
          processedAction,
          qrData,
          qrTypes
        );
      }

      // Get the configuration for this action
      const actionConfig = qrTypes.find((t) => t.name === processedAction);
      if (!actionConfig) {
        throw new ApiError(400, `Invalid action: ${processedAction}`);
      }

      // Validate if action is allowed
      this.validateAction(processedAction, actionConfig, qrData);

      // Update QR status atomically using Redis transaction
      const [qrUpdateErr, updatedData] = await this.updateQRStatus(
        qrId,
        qrData,
        processedAction,
        actionConfig
      );

      if (qrUpdateErr) {
        throw new ApiError(500, "Failed to update QR status");
      }

      // Record analytics
      await this.recordAnalytics(eventId, guestId, processedAction, locationId);

      // Execute the action
      const result = await this.executeQRAction(processedAction, actionConfig, {
        qrId,
        eventId,
        guestId,
        locationId,
      });

      // Update the fast cache with new status
      await this.redis.set(cacheKey, JSON.stringify(updatedData), "EX", 5);

      // Return success response
      res.status(200).json({
        success: true,
        action: processedAction,
        guestId,
        timestamp: new Date().toISOString(),
        ...result,
      });
    } catch (error) {
      // Let the global error handler deal with it
      next(error);
    }
  }

  /**
   * Generate QR codes in batch for multiple guests
   * Optimized with Redis pipelining
   */
  // async generateBatchQRCodes(req, res, next) {
  //   try {
  //     const { eventId, qrType, coupleName, baseUrl, guests, customOptions } =
  //       req.body;

  //     if (!eventId || !guests || !Array.isArray(guests)) {
  //       throw new ApiError(400, "Event ID and guest array are required");
  //     }

  //     // Get event-specific config
  //     const eventConfig = await this.getEventConfig(eventId);
  //     const qrTypes = eventConfig.qrTypes || Object.values(DEFAULT_QR_TYPES);

  //     // Validate if specific type requested
  //     if (qrType && !qrTypes.some((t) => t.name === qrType)) {
  //       throw new ApiError(
  //         400,
  //         `Invalid QR type. Available: ${qrTypes.map((t) => t.name).join(", ")}`
  //       );
  //     }

  //     // Find the longest expiry for this batch
  //     const longestExpiry = this.findLongestExpiry(qrTypes);

  //     // Process each guest's QR code with optimizations
  //     const batchResults = await Promise.all(
  //       guests.map(async (guest) => {
  //         try {
  //           if (!guest.guestId) {
  //             throw new Error("Guest ID is required");
  //           }

  //           const qrId = uuidv4();

  //           // Create base payload
  //           const payload = {
  //             qrId,
  //             eventId,
  //             guestId: guest.guestId,
  //             isUniversal: !qrType,
  //             ...(qrType && { qrType }),
  //             timestamp: Date.now(),
  //           };

  //           // Initialize status tracking
  //           const status = {};

  //           // Process QR types and their expiration settings
  //           for (const type of qrTypes) {
  //             let expirySeconds = null;

  //             if (type.expiresAfter) {
  //               expirySeconds = parseDuration(type.expiresAfter);
  //             }

  //             status[type.name] = {
  //               used: false,
  //               usedCount: 0,
  //               ...(expirySeconds && {
  //                 expiresAt: new Date(
  //                   Date.now() + expirySeconds * 1000
  //                 ).toISOString(),
  //               }),
  //             };
  //           }

  //           // Create URL if needed for redirect actions
  //           let url;
  //           if (qrType === "rsvp" || !qrType) {
  //             const typeConfig =
  //               qrTypes.find((t) => t.name === "rsvp") || qrTypes[0];
  //             if (
  //               typeConfig.action === QR_ACTIONS.REDIRECT &&
  //               typeConfig.redirectUrl
  //             ) {
  //               url = `${
  //                 baseUrl || `https://${coupleName || eventId}.oporify.com`
  //               }${this.interpolateUrl(typeConfig.redirectUrl, {
  //                 guestId: guest.guestId,
  //               })}`;
  //             }
  //           }

  //           // Create full QR data object
  //           const qrData = {
  //             ...payload,
  //             guestName: guest.displayName,
  //             status,
  //             url,
  //             createdAt: new Date().toISOString(),
  //           };

  //           // Secure and encrypt the QR payload
  //           const securePayload = await this.createSecurePayload(
  //             payload,
  //             eventId
  //           );

  //           // Generate the QR code image
  //           const qrCodeData = await this.generateQRImage(
  //             securePayload,
  //             customOptions
  //           );

  //           return {
  //             qrId,
  //             eventId,
  //             guestId: guest.guestId,
  //             guestName: guest.displayName,
  //             qrType: qrType || "universal",
  //             qrCodeData,
  //             qrData,
  //             expiresAt: longestExpiry
  //               ? new Date(Date.now() + longestExpiry * 1000).toISOString()
  //               : null,
  //           };
  //         } catch (error) {
  //           return {
  //             guestId: guest.guestId,
  //             error: error.message,
  //             success: false,
  //           };
  //         }
  //       })
  //     );

  //     // Separate successful and failed generations
  //     const successful = batchResults.filter((result) => !result.error);
  //     const failed = batchResults.filter((result) => result.error);

  //     // Use Redis pipeline for efficient batch storage
  //     if (successful.length > 0) {
  //       const pipeline = this.redis.pipeline();

  //       for (const result of successful) {
  //         // Store main QR data with optional TTL
  //         if (longestExpiry) {
  //           pipeline.set(
  //             `qr:${result.qrId}`,
  //             JSON.stringify(result.qrData),
  //             "EX",
  //             longestExpiry
  //           );
  //         } else {
  //           pipeline.set(`qr:${result.qrId}`, JSON.stringify(result.qrData));
  //         }

  //         // Add to event indices
  //         pipeline.sadd(`event:${eventId}:qrcodes`, result.qrId);

  //         // Add to guest index
  //         pipeline.sadd(
  //           `event:${eventId}:guest:${result.guestId}:qrcodes`,
  //           result.qrId
  //         );
  //         pipeline.sadd(`guest:${result.guestId}:qrcodes`, result.qrId);

  //         // Clean up qrData from response
  //         delete result.qrData;
  //       }

  //       // Increment stats
  //       pipeline.hincrby(
  //         `event:${eventId}:stats`,
  //         "qrCodesGenerated",
  //         successful.length
  //       );

  //       // Execute all Redis commands
  //       await pipeline.exec();
  //     }

  //     // Return success response
  //     res.status(200).json({
  //       success: true,
  //       total: guests.length,
  //       successful: successful.length,
  //       failed: failed.length,
  //       qrCodes: successful,
  //       errors: failed,
  //     });
  //   } catch (error) {
  //     next(error);
  //   }
  // }

  async generateBatchQRCodes(req, res, next) {
    try {
      const { eventId, qrType, coupleName, baseUrl, guests, customOptions } =
        req.body;
  
      if (!eventId || !guests || !Array.isArray(guests)) {
        throw new ApiError(400, "Event ID and guest array are required");
      }
  
      // Get event-specific config
      const eventConfig = await this.getEventConfig(eventId);
      const qrTypes = eventConfig.qrTypes || Object.values(DEFAULT_QR_TYPES);
  
      // Validate if specific type requested
      if (qrType && !qrTypes.some((t) => t.name === qrType)) {
        throw new ApiError(
          400,
          `Invalid QR type. Available: ${qrTypes.map((t) => t.name).join(", ")}`
        );
      }
  
      // Find the longest expiry for this batch
      const longestExpiry = this.findLongestExpiry(qrTypes);
  
      // Process each guest's QR code with optimizations
      const batchResults = await Promise.all(
        guests.map(async (guest) => {
          try {
            if (!guest.guestId) {
              throw new Error("Guest ID is required");
            }
  
            const qrId = uuidv4();
  
            // Create base payload
            const payload = {
              qrId,
              eventId,
              guestId: guest.guestId,
              isUniversal: !qrType,
              ...(qrType && { qrType }),
              timestamp: Date.now(),
            };
  
            // Initialize status tracking
            const status = {};
  
            // Process QR types and their expiration settings
            for (const type of qrTypes) {
              let expirySeconds = null;
  
              if (type.expiresAfter) {
                expirySeconds = parseDuration(type.expiresAfter);
              }
  
              status[type.name] = {
                used: false,
                usedCount: 0,
                ...(expirySeconds && {
                  expiresAt: new Date(
                    Date.now() + expirySeconds * 1000
                  ).toISOString(),
                }),
              };
            }
  
            // Create URL if needed for redirect actions
            let url;
            if (qrType === "rsvp" || !qrType) {
              const typeConfig =
                qrTypes.find((t) => t.name === "rsvp") || qrTypes[0];
              if (
                typeConfig.action === QR_ACTIONS.REDIRECT &&
                typeConfig.redirectUrl
              ) {
                url = `${
                  baseUrl || `https://${coupleName || eventId}.oporify.com`
                }${this.interpolateUrl(typeConfig.redirectUrl, {
                  guestId: guest.guestId,
                })}`;
              }
            }
            
            // Generate a fallback code
            const fallbackCode = await this.generateFallbackCode(qrId, guest.guestId, eventId);
  
            // Create full QR data object
            const qrData = {
              ...payload,
              guestName: guest.displayName,
              status,
              url,
              fallbackCode, // Store fallback code
              createdAt: new Date().toISOString(),
            };
  
            // Secure and encrypt the QR payload
            const securePayload = await this.createSecurePayload(
              payload,
              eventId
            );
  
            // Generate the QR code image
            const qrCodeData = await this.generateQRImage(
              securePayload,
              customOptions
            );
  
            return {
              qrId,
              eventId,
              guestId: guest.guestId,
              guestName: guest.displayName,
              qrType: qrType || "universal",
              qrCodeData,
              fallbackCode, // Include fallback code in response
              qrData,
              expiresAt: longestExpiry
                ? new Date(Date.now() + longestExpiry * 1000).toISOString()
                : null,
            };
          } catch (error) {
            return {
              guestId: guest.guestId,
              error: error.message,
              success: false,
            };
          }
        })
      );
  
      // Separate successful and failed generations
      const successful = batchResults.filter((result) => !result.error);
      const failed = batchResults.filter((result) => result.error);
  
      // Use Redis pipeline for efficient batch storage
      if (successful.length > 0) {
        const pipeline = this.redis.pipeline();
  
        for (const result of successful) {
          // Store main QR data with optional TTL
          if (longestExpiry) {
            pipeline.set(
              `qr:${result.qrId}`,
              JSON.stringify(result.qrData),
              "EX",
              longestExpiry
            );
          } else {
            pipeline.set(`qr:${result.qrId}`, JSON.stringify(result.qrData));
          }
  
          // Add to event indices
          pipeline.sadd(`event:${eventId}:qrcodes`, result.qrId);
  
          // Add to guest index
          pipeline.sadd(
            `event:${eventId}:guest:${result.guestId}:qrcodes`,
            result.qrId
          );
          pipeline.sadd(`guest:${result.guestId}:qrcodes`, result.qrId);
  
          // Clean up qrData from response
          delete result.qrData;
        }
  
        // Increment stats
        pipeline.hincrby(
          `event:${eventId}:stats`,
          "qrCodesGenerated",
          successful.length
        );
  
        // Execute all Redis commands
        await pipeline.exec();
      }
  
      // Return success response
      res.status(200).json({
        success: true,
        total: guests.length,
        successful: successful.length,
        failed: failed.length,
        qrCodes: successful,
        errors: failed,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get QR code by ID
   */
  // async getQRCodeById(req, res, next) {
  //   try {
  //     const { qrId } = req.params;

  //     if (!qrId) {
  //       throw new ApiError(400, "QR ID is required");
  //     }

  //     // Get QR data from Redis
  //     const qrData = await this.redis.get(`qr:${qrId}`);

  //     if (!qrData) {
  //       throw new ApiError(404, "QR code not found or expired");
  //     }

  //     const parsedData = JSON.parse(qrData);

  //     // Create a payload for QR regeneration
  //     const payload = {
  //       qrId: parsedData.qrId,
  //       eventId: parsedData.eventId,
  //       guestId: parsedData.guestId,
  //       isUniversal: parsedData.isUniversal,
  //       ...(parsedData.qrType && { qrType: parsedData.qrType }),
  //       timestamp: Date.now(),
  //     };

  //     // Secure and encrypt the QR payload
  //     const securePayload = await this.createSecurePayload(
  //       payload,
  //       parsedData.eventId
  //     );

  //     // Generate a fresh QR code image
  //     const qrCodeData = await this.generateQRImage(securePayload);

  //     // Get remaining TTL
  //     const ttl = await this.redis.ttl(`qr:${qrId}`);

  //     // Return QR code data
  //     res.status(200).json({
  //       qrId: parsedData.qrId,
  //       eventId: parsedData.eventId,
  //       guestId: parsedData.guestId,
  //       guestName: parsedData.guestName,
  //       qrType: parsedData.qrType || "universal",
  //       qrCodeData,
  //       status: parsedData.status,
  //       url: parsedData.url,
  //       createdAt: parsedData.createdAt,
  //       remainingTTL: ttl > 0 ? ttl : null,
  //     });
  //   } catch (error) {
  //     next(error);
  //   }
  // }

  async getQRCodeById(req, res, next) {
    try {
      const { qrId } = req.params;
  
      if (!qrId) {
        throw new ApiError(400, "QR ID is required");
      }
  
      // Get QR data from Redis
      const qrData = await this.redis.get(`qr:${qrId}`);
  
      if (!qrData) {
        throw new ApiError(404, "QR code not found or expired");
      }
  
      const parsedData = JSON.parse(qrData);
  
      // Create a payload for QR regeneration
      const payload = {
        qrId: parsedData.qrId,
        eventId: parsedData.eventId,
        guestId: parsedData.guestId,
        isUniversal: parsedData.isUniversal,
        ...(parsedData.qrType && { qrType: parsedData.qrType }),
        timestamp: Date.now(),
      };
  
      // Secure and encrypt the QR payload
      const securePayload = await this.createSecurePayload(
        payload,
        parsedData.eventId
      );
  
      // Generate a fresh QR code image
      const qrCodeData = await this.generateQRImage(securePayload);
  
      // Get remaining TTL
      const ttl = await this.redis.ttl(`qr:${qrId}`);
  
      // If fallback code doesn't exist, generate one
      let fallbackCode = parsedData.fallbackCode;
      if (!fallbackCode) {
        fallbackCode = await this.generateFallbackCode(
          qrId, 
          parsedData.guestId, 
          parsedData.eventId
        );
        
        // Update QR data with fallback code
        parsedData.fallbackCode = fallbackCode;
        await this.redis.set(`qr:${qrId}`, JSON.stringify(parsedData));
      }
  
      // Return QR code data
      res.status(200).json({
        qrId: parsedData.qrId,
        eventId: parsedData.eventId,
        guestId: parsedData.guestId,
        guestName: parsedData.guestName,
        qrType: parsedData.qrType || "universal",
        qrCodeData,
        fallbackCode,
        status: parsedData.status,
        url: parsedData.url,
        createdAt: parsedData.createdAt,
        remainingTTL: ttl > 0 ? ttl : null,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get event QR code statistics
   */
  async getEventQRStats(req, res, next) {
    try {
      const { eventId } = req.params;

      if (!eventId) {
        throw new ApiError(400, "Event ID is required");
      }

      // Use Redis for efficient stats collection
      const pipeline = this.redis.pipeline();

      // Get overall event stats
      pipeline.hgetall(`event:${eventId}:stats`);

      // Get count of QR codes for this event
      pipeline.scard(`event:${eventId}:qrcodes`);

      // Get counts by type (stored in sorted set)
      pipeline.zrange(`event:${eventId}:qrtype_counts`, 0, -1, "WITHSCORES");

      // Get recent check-ins (time series)
      pipeline.xrange(`event:${eventId}:checkins`, "-", "+", "COUNT", 100);

      // Get venue movement data
      pipeline.hgetall(`event:${eventId}:locations`);

      // Execute and process results
      const [
        eventStats,
        totalQRCodes,
        qrTypeCounts,
        recentCheckIns,
        locationData,
      ] = await pipeline.exec();

      // Format QR type counts
      const formattedTypeCounts = {};
      for (let i = 0; i < qrTypeCounts[1].length; i += 2) {
        formattedTypeCounts[qrTypeCounts[1][i]] = parseInt(
          qrTypeCounts[1][i + 1]
        );
      }

      // Format check-in data
      const checkInsByHour = {};
      const checkInsByLocation = {};
      const uniqueGuests = new Set();

      for (const checkIn of recentCheckIns[1] || []) {
        const data = checkIn[1];
        uniqueGuests.add(data.guestId);

        // Group by hour
        const timestamp = new Date(parseInt(data.timestamp));
        const hourKey = `${timestamp.getFullYear()}-${String(
          timestamp.getMonth() + 1
        ).padStart(2, "0")}-${String(timestamp.getDate()).padStart(
          2,
          "0"
        )} ${String(timestamp.getHours()).padStart(2, "0")}:00`;

        checkInsByHour[hourKey] = (checkInsByHour[hourKey] || 0) + 1;

        // Group by location
        if (data.locationId) {
          checkInsByLocation[data.locationId] =
            (checkInsByLocation[data.locationId] || 0) + 1;
        }
      }

      // Return all stats
      res.status(200).json({
        eventId,
        totalQRCodes: totalQRCodes[1] || 0,
        qrCodesByType: formattedTypeCounts,
        checkInStats: {
          totalCheckIns: parseInt(eventStats[1].checkInsCount || 0),
          uniqueGuestsCheckedIn: uniqueGuests.size,
          checkInsByHour,
          checkInsByLocation,
        },
        locationStats: locationData[1] || {},
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Generate QR code image
   */
  async generateQRImage(data, options = {}) {
    const defaultOptions = {
      errorCorrectionLevel: "H",
      type: "image/png",
      margin: 1,
      width: 300,
      color: {
        dark: "#000000",
        light: "#FFFFFF",
      },
      ...options,
    };

    try {
      return await QRCode.toDataURL(data, defaultOptions);
    } catch (error) {
      throw new Error(`QR code generation failed: ${error.message}`);
    }
  }

  /**
   * Create a secure, encrypted payload for QR codes
   */
  async createSecurePayload(payload, eventId) {
    // Get event encryption key
    const eventKey = await this.getEventEncryptionKey(eventId);

    // Add timestamp, nonce, and version for security
    const enhancedPayload = {
      ...payload,
      nonce: crypto.randomBytes(8).toString("hex"),
      version: "1.0",
    };

    // Create a signature
    const signature = crypto
      .createHmac("sha256", this.masterKey)
      .update(JSON.stringify(enhancedPayload))
      .digest("hex");

    // Create the signed payload
    const signedPayload = {
      data: enhancedPayload,
      signature,
    };

    // Encrypt the data
    const encrypted = this.encryptData(signedPayload, eventKey);

    // Return the final payload
    return JSON.stringify({
      v: "1", // Version
      d: encrypted, // Encrypted data
      i: payload.qrId, // QR ID for lookups
    });
  }

  /**
   * Decrypt and verify a QR payload
   */
  async decryptQRPayload(qrPayload) {
    try {
      // Parse the QR payload
      let parsedPayload;
      try {
        parsedPayload = JSON.parse(qrPayload);
      } catch (error) {
        console.error("JSON parse error:", error);
        throw new ApiError(400, "Invalid QR payload format: " + error.message);
      }

      // Validate format
      if (!parsedPayload.v || !parsedPayload.d || !parsedPayload.i) {
        throw new ApiError(
          400,
          "Invalid QR payload structure: missing required fields"
        );
      }

      console.log("QR payload parsed successfully:", {
        version: parsedPayload.v,
        id: parsedPayload.i,
        dataPresent: !!parsedPayload.d,
      });

      // Get the QR data to find the event ID
      const qrDataKey = `qr:${parsedPayload.i}`;
      const qrData = await this.redis.get(qrDataKey);

      if (!qrData) {
        throw new ApiError(404, "QR code not found or expired");
      }

      let qrDataObj;
      try {
        qrDataObj = JSON.parse(qrData);
      } catch (error) {
        console.error("Error parsing QR data from Redis:", error);
        throw new ApiError(500, "Internal server error: corrupted QR data");
      }

      const { eventId } = qrDataObj;
      if (!eventId) {
        throw new ApiError(500, "Invalid QR data: missing event ID");
      }

      // Get event encryption key
      const eventKey = await this.getEventEncryptionKey(eventId);
      if (!eventKey) {
        throw new ApiError(500, "Could not retrieve encryption key for event");
      }

      console.log("Retrieved event key successfully for event:", eventId);

      // Decrypt the data
      let decrypted;
      try {
        decrypted = this.decryptData(parsedPayload.d, eventKey);
      } catch (error) {
        console.error("Decryption error:", error);
        throw new ApiError(
          401,
          "QR payload decryption failed: " + error.message
        );
      }

      // Verify signature
      const { data, signature } = decrypted;
      if (!data || !signature) {
        throw new ApiError(401, "Invalid decrypted data structure");
      }

      console.log("Data decrypted successfully, verifying signature");

      try {
        const expectedSignature = crypto
          .createHmac("sha256", this.masterKey)
          .update(JSON.stringify(data))
          .digest("hex");

        console.log("Signature verification:", {
          receivedLength: signature ? signature.length : 0,
          expectedLength: expectedSignature.length,
          match: signature === expectedSignature,
        });

        if (signature !== expectedSignature) {
          throw new ApiError(401, "Invalid QR code signature");
        }
      } catch (error) {
        if (error instanceof ApiError) {
          throw error;
        }
        console.error("Signature verification error:", error);
        throw new ApiError(
          401,
          "Signature verification failed: " + error.message
        );
      }

      return data;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError(
        400,
        `QR payload verification failed: ${error.message}`
      );
    }
  }

  /**
   * Get or generate an event-specific encryption key
   */
  async getEventEncryptionKey(eventId) {
    const keyName = `event:${eventId}:encryption_key`;

    // Try to get existing key
    let encryptionKey = await this.redis.get(keyName);

    if (!encryptionKey) {
      // Generate a new key derived from the master key and event ID
      encryptionKey = crypto
        .createHmac("sha256", this.masterKey)
        .update(
          `${eventId}:${Date.now()}:${crypto.randomBytes(8).toString("hex")}`
        )
        .digest("hex");

      // Store it for future use
      await this.redis.set(keyName, encryptionKey);
    }

    return encryptionKey;
  }

  /**
   * Encrypt data using an event-specific key
   */
  encryptData(data, eventKey) {
    // Convert data to string
    const dataString =
      typeof data === "object" ? JSON.stringify(data) : String(data);

    // Generate a random initialization vector
    const iv = crypto.randomBytes(16);

    // Create cipher
    const encryptionKey = Buffer.from(eventKey, "hex");
    const cipher = crypto.createCipheriv("aes-256-gcm", encryptionKey, iv);

    // Encrypt the data
    let encrypted = cipher.update(dataString, "utf8", "base64");
    encrypted += cipher.final("base64");

    // Get the authentication tag
    const authTag = cipher.getAuthTag().toString("base64");

    // Return encrypted data with IV and tag
    return {
      iv: iv.toString("base64"),
      data: encrypted,
      tag: authTag,
    };
  }

  /**
   * Decrypt data using an event-specific key
   */
  decryptData(encryptedData, eventKey) {
    try {
      // Parse the encrypted data
      const { iv, data, tag } = encryptedData;

      // Convert base64 strings back to buffers
      const ivBuffer = Buffer.from(iv, "base64");
      const tagBuffer = Buffer.from(tag, "base64");
      const encryptionKey = Buffer.from(eventKey, "hex");

      // Create decipher
      const decipher = crypto.createDecipheriv(
        "aes-256-gcm",
        encryptionKey,
        ivBuffer
      );
      decipher.setAuthTag(tagBuffer);

      // Decrypt the data
      let decrypted = decipher.update(data, "base64", "utf8");
      decrypted += decipher.final("utf8");

      // Parse as JSON if possible
      try {
        return JSON.parse(decrypted);
      } catch (e) {
        return decrypted;
      }
    } catch (error) {
      throw new Error(`Decryption failed: ${error.message}`);
    }
  }

  /**
   * Get event-specific configuration from Redis
   */
  async getEventConfig(eventId) {
    // Try fast cache first
    const cacheKey = `cache:event:${eventId}:config`;
    const cachedConfig = await this.redis.get(cacheKey);

    if (cachedConfig) {
      return JSON.parse(cachedConfig);
    }

    // Get from main storage
    const config = await this.redis.get(`event:${eventId}:config`);
    const parsedConfig = config ? JSON.parse(config) : {};

    // Update cache with short TTL
    await this.redis.set(cacheKey, JSON.stringify(parsedConfig), "EX", 30);

    return parsedConfig;
  }

  /**
   * Find the longest expiry time among QR types
   */
  findLongestExpiry(qrTypes) {
    let longestExpiry = 0;

    for (const type of qrTypes) {
      if (type.expiresAfter) {
        const expiry = parseDuration(type.expiresAfter);
        if (expiry > longestExpiry) {
          longestExpiry = expiry;
        }
      }
    }

    return longestExpiry > 0 ? longestExpiry : null;
  }

  /**
   * Determine the default action for a QR code
   */
  determineDefaultAction(qrData, qrTypes) {
    // If a specific type QR code, use that
    if (qrData.qrType) {
      return qrData.qrType;
    }

    // For universal QR codes, find first available action
    for (const type of qrTypes) {
      const status = qrData.status[type.name];

      // If this action has prerequisites
      if (type.requires) {
        const prerequisiteStatus = qrData.status[type.requires];
        if (!prerequisiteStatus || !prerequisiteStatus.used) {
          continue; // Skip if prerequisite not met
        }
      }

      // Check if unused or has uses remaining
      if (!status.used || (type.maxUses && status.usedCount < type.maxUses)) {
        // Check if not expired
        if (!status.expiresAt || new Date(status.expiresAt) > new Date()) {
          return type.name;
        }
      }
    }

    // If no valid action found, return first type as fallback
    return qrTypes[0].name;
  }

  /**
   * Determine fallback action if primary is unavailable
   */
  determineFallbackAction(requestedAction, qrData, qrTypes) {
    const actionConfig = qrTypes.find((t) => t.name === requestedAction);
    const status = qrData.status[requestedAction];

    // If action doesn't exist, is expired, or maxed out
    if (
      !status ||
      (status.expiresAt && new Date(status.expiresAt) < new Date()) ||
      (actionConfig.maxUses && status.usedCount >= actionConfig.maxUses)
    ) {
      // Special handling for check-in → attendance fallback
      if (requestedAction === "check-in" && qrData.status["attendance"]) {
        return "attendance";
      }

      // Otherwise find next available action
      for (const type of qrTypes) {
        // Skip the requested action
        if (type.name === requestedAction) continue;

        const typeStatus = qrData.status[type.name];

        // Check prerequisites
        if (type.requires) {
          const prerequisiteStatus = qrData.status[type.requires];
          if (!prerequisiteStatus || !prerequisiteStatus.used) {
            continue;
          }
        }

        // Check availability
        if (
          !typeStatus.expiresAt ||
          new Date(typeStatus.expiresAt) > new Date()
        ) {
          if (!type.maxUses || typeStatus.usedCount < type.maxUses) {
            return type.name;
          }
        }
      }
    }

    // If no fallback found, return original
    return requestedAction;
  }

  /**
   * Validate if an action can be performed
   */
  validateAction(action, config, qrData) {
    if (!config) {
      throw new ApiError(400, `Action ${action} not configured`);
    }

    const status = qrData.status[action];
    if (!status) {
      throw new ApiError(
        400,
        `Action ${action} not available for this QR code`
      );
    }

    // Check prerequisites
    if (config.requires) {
      const prerequisiteStatus = qrData.status[config.requires];
      if (!prerequisiteStatus || !prerequisiteStatus.used) {
        throw new ApiError(403, `Must complete ${config.requires} first`);
      }
    }

    // Check expiration
    if (status.expiresAt && new Date(status.expiresAt) < new Date()) {
      throw new ApiError(410, `Action ${action} has expired`);
    }

    // Check max uses
    if (config.maxUses && status.usedCount >= config.maxUses) {
      throw new ApiError(429, `Maximum uses reached for ${action}`);
    }
  }

  /**
   * Update QR status atomically with Redis transaction
   */
  async updateQRStatus(qrId, qrData, action, actionConfig) {
    const key = `qr:${qrId}`;

    try {
      // Get the latest QR data to ensure we're working with current state
      const latestQrDataStr = await this.redis.get(key);
      if (!latestQrDataStr) {
        throw new Error("QR code data not found");
      }

      const latestQrData = JSON.parse(latestQrDataStr);

      // Update action status in our local copy
      if (!latestQrData.status[action]) {
        latestQrData.status[action] = {
          used: false,
          usedCount: 0,
        };
      }

      latestQrData.status[action].used = true;
      latestQrData.status[action].usedCount =
        (latestQrData.status[action].usedCount || 0) + 1;
      latestQrData.status[action].lastUsed = Date.now();

      // Create pipeline for atomic operations
      const pipeline = this.redis.pipeline();

      // Set the updated data
      pipeline.set(key, JSON.stringify(latestQrData));

      // Update type-specific counters
      pipeline.zincrby(
        `event:${latestQrData.eventId}:qrtype_counts`,
        1,
        action
      );

      // Execute pipeline
      await pipeline.exec();

      return [null, latestQrData]; // No error, return updated data
    } catch (error) {
      console.error("Error updating QR status:", error);
      return [error, null]; // Return error
    }
  }

  /**
   * Execute the appropriate action based on QR type
   */
  async executeQRAction(
    action,
    config,
    { qrId, eventId, guestId, locationId }
  ) {
    const timestamp = Date.now();

    switch (config.action) {
      case QR_ACTIONS.REDIRECT:
        // For redirects, return URL
        return {
          redirectUrl: this.interpolateUrl(config.redirectUrl, {
            qrId,
            eventId,
            guestId,
          }),
        };

      case QR_ACTIONS.MARK_ATTENDANCE:
        // Record attendance
        await this.recordAttendance(eventId, guestId, locationId, timestamp);
        return { message: "Attendance recorded successfully" };

      case QR_ACTIONS.TRACK_MOVEMENT:
        // Record movement
        const movementId = await this.recordMovement(
          eventId,
          guestId,
          locationId,
          timestamp
        );
        return {
          message: "Movement recorded",
          movementId,
        };

      default:
        throw new ApiError(400, `Unknown action type: ${config.action}`);
    }
  }

  /**
   * Record attendance in Redis
   */
  async recordAttendance(eventId, guestId, locationId, timestamp) {
    const pipeline = this.redis.pipeline();

    // Mark guest as checked in
    pipeline.set(`event:${eventId}:guest:${guestId}:checked_in`, timestamp);

    // Add to attendance list
    pipeline.sadd(`event:${eventId}:attendance`, guestId);

    // Increment attendance counter
    pipeline.hincrby(`event:${eventId}:stats`, "checkInsCount", 1);

    // Add to time series for real-time analytics
    pipeline.xadd(
      `event:${eventId}:checkins`,
      "*", // Auto-assign ID
      "guestId",
      guestId,
      "locationId",
      locationId || "entrance",
      "timestamp",
      timestamp.toString(),
      "action",
      "check-in"
    );

    // Update location stats if provided
    if (locationId) {
      pipeline.hincrby(`event:${eventId}:locations`, locationId, 1);
    }

    // Execute commands
    await pipeline.exec();
  }

  /**
   * Record movement in Redis
   */
  async recordMovement(eventId, guestId, locationId, timestamp) {
    if (!locationId) {
      locationId = "unknown";
    }

    const movementId = uuidv4();

    const pipeline = this.redis.pipeline();

    // Record movement entry
    pipeline.set(
      `movement:${movementId}`,
      JSON.stringify({
        id: movementId,
        eventId,
        guestId,
        locationId,
        timestamp,
      }),
      "EX",
      60 * 60 * 24 * 7 // Keep for 7 days
    );

    // Add to guest's movement history
    pipeline.zadd(
      `event:${eventId}:guest:${guestId}:movements`,
      timestamp,
      movementId
    );

    // Add to location tracking
    pipeline.zadd(
      `event:${eventId}:location:${locationId}:visitors`,
      timestamp,
      guestId
    );

    // Update current location for guest
    pipeline.set(`event:${eventId}:guest:${guestId}:location`, locationId);

    // Add to time series
    pipeline.xadd(
      `event:${eventId}:movements`,
      "*",
      "guestId",
      guestId,
      "locationId",
      locationId,
      "timestamp",
      timestamp.toString(),
      "movementId",
      movementId
    );

    // Execute commands
    await pipeline.exec();

    return movementId;
  }

  /**
   * Record analytics data
   */
  async recordAnalytics(eventId, guestId, action, locationId) {
    try {
      const timestamp = Date.now();

      // Use Redis time series for analytics
      await this.redis.xadd(
        `analytics:${eventId}`,
        "*",
        "timestamp",
        timestamp.toString(),
        "guestId",
        guestId || "unknown",
        "action",
        action,
        "locationId",
        locationId || "unknown"
      );

      // Trim the stream to prevent unbounded growth
      await this.redis.xtrim(`analytics:${eventId}`, "MAXLEN", "~", 10000);
    } catch (error) {
      // Non-critical - just log the error
      console.error("Analytics recording error:", error);
    }
  }

  /**
   * Rate limiting implementation
   */
  async checkRateLimit(action, identifier, limit = 100, windowSeconds = 60) {
    const key = `ratelimit:${action}:${identifier}`;

    // Increment counter
    const count = await this.redis.incr(key);

    // Set expiry on first increment
    if (count === 1) {
      await this.redis.expire(key, windowSeconds);
    }

    // Check if over limit
    return count <= limit;
  }

  /**
   * Replace variables in URL templates
   */
  interpolateUrl(url, data) {
    return url.replace(/\${([^}]+)}/g, (match, key) => {
      return data[key] || match;
    });
  }
}

/**
 * Event Configuration Controller
 * Manages event-specific QR settings
 */
class EventController {
  constructor(redisClient) {
    this.redis = redisClient;
  }

  /**
   * Configure QR types for an event
   */
  async configureQRTypes(req, res, next) {
    try {
      const { eventId, qrTypes } = req.body;

      if (!eventId || !qrTypes || !Array.isArray(qrTypes)) {
        throw new ApiError(400, "Event ID and QR types array are required");
      }

      // Validate types
      const validActions = Object.values(QR_ACTIONS);
      qrTypes.forEach((type) => {
        if (!type.name) {
          throw new ApiError(400, "Each QR type must have a name");
        }

        if (!validActions.includes(type.action)) {
          throw new ApiError(400, `Invalid action: ${type.action}`);
        }

        if (type.requires && !qrTypes.some((t) => t.name === type.requires)) {
          throw new ApiError(400, `Prerequisite ${type.requires} not found`);
        }
      });

      // Merge with defaults (don't override if not specified)
      const finalTypes = qrTypes.map((customType) => {
        const defaultType =
          Object.values(DEFAULT_QR_TYPES).find(
            (t) => t.name === customType.name
          ) || {};

        return {
          ...defaultType,
          ...customType,
        };
      });

      // Store configuration in Redis
      await this.redis.set(
        `event:${eventId}:config`,
        JSON.stringify({ qrTypes: finalTypes }),
        "EX",
        60 * 60 * 24 * 30 // 30 days
      );

      // Clear cache
      await this.redis.del(`cache:event:${eventId}:config`);

      res.status(200).json({
        success: true,
        qrTypes: finalTypes,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get QR types for an event
   */
  async getQRTypes(req, res, next) {
    try {
      const { eventId } = req.params;

      if (!eventId) {
        throw new ApiError(400, "Event ID is required");
      }

      // Check cache first
      const cacheKey = `cache:event:${eventId}:config`;
      const cachedConfig = await this.redis.get(cacheKey);

      if (cachedConfig) {
        const config = JSON.parse(cachedConfig);
        return res.status(200).json({
          qrTypes: config.qrTypes || Object.values(DEFAULT_QR_TYPES),
        });
      }

      // Get from main storage
      const config = await this.redis.get(`event:${eventId}:config`);
      const parsedConfig = config ? JSON.parse(config) : {};

      // Update cache
      await this.redis.set(cacheKey, JSON.stringify(parsedConfig), "EX", 30);

      res.status(200).json({
        qrTypes: parsedConfig.qrTypes || Object.values(DEFAULT_QR_TYPES),
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get event statistics
   */
  async getEventStats(req, res, next) {
    try {
      const { eventId } = req.params;

      if (!eventId) {
        throw new ApiError(400, "Event ID is required");
      }

      // Get stats with optimized fetching
      const pipeline = this.redis.pipeline();

      // Get overall stats
      pipeline.hgetall(`event:${eventId}:stats`);

      // Get attendance count
      pipeline.scard(`event:${eventId}:attendance`);

      // Get recent check-ins
      pipeline.xrange(`event:${eventId}:checkins`, "-", "+", "COUNT", 10);

      // Get location data
      pipeline.hgetall(`event:${eventId}:locations`);

      // Execute pipeline
      const [stats, attendanceCount, recentCheckIns, locationData] =
        await pipeline.exec();

      res.status(200).json({
        stats: stats[1] || {},
        attendanceCount: attendanceCount[1] || 0,
        recentCheckIns: recentCheckIns[1] || [],
        locationData: locationData[1] || {},
      });
    } catch (error) {
      next(error);
    }
  }
}

// Create route handler factory
const createRoutes = (redisClient) => {
  const express = require("express");
  const router = express.Router();

  // Initialize controllers
  const qrController = new QRController(redisClient);
  const eventController = new EventController(redisClient);

  // QR Code Operations
  router.post("/generate", qrController.generateQRCode.bind(qrController));
  router.post("/validate", qrController.validateQRCode.bind(qrController));
  router.post("/batch", qrController.generateBatchQRCodes.bind(qrController));
  router.get("/:qrId", qrController.getQRCodeById.bind(qrController));

  // QR Type Configuration
  router.post(
    "/events/:eventId/configure",
    eventController.configureQRTypes.bind(eventController)
  );
  router.get(
    "/events/:eventId/types",
    eventController.getQRTypes.bind(eventController)
  );
  router.get(
    "/events/:eventId/stats",
    eventController.getEventStats.bind(eventController)
  );

  return router;
};

module.exports = {
  QRController,
  EventController,
  createRoutes,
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