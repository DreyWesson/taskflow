// const {
//   DEFAULT_QR_TYPES,
//   QR_ACTIONS,
//   parseDuration,
// } = require("../constants/qrTypes");
// const crypto = require("crypto");
// const { v4: uuidv4 } = require("uuid");
// const QRCode = require("qrcode");
// const { ApiError } = require("../utils/apiError");
// const config = require("../config");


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
const NodeCache = require('node-cache'); // Add this to your dependencies

class QRController {
  // constructor(redisClient) {
  //   this.redis = redisClient;
    
  //   // In-memory cache for ultra-hot data (30 sec TTL default)
  //   this.memCache = new NodeCache({ stdTTL: 30, checkperiod: 60 });
    
  //   // QR code generation cache (5 min TTL)
  //   this.qrImageCache = new NodeCache({ stdTTL: 300, checkperiod: 120 });
    
  //   // Add debug command logging
  //   const originalPipeline = this.redis.pipeline;
  //   this.redis.pipeline = function () {
  //     const pipeline = originalPipeline.apply(this, arguments);

  //     // Wrap the exec method to log commands
  //     const originalExec = pipeline.exec;
  //     pipeline.exec = async function () {
  //       // Safely log commands with null checks
  //       if (pipeline && pipeline.queue) {
  //         console.log(
  //           "Executing pipeline commands:",
  //           pipeline.queue.map((cmd) => ({
  //             command: cmd.command,
  //             args: cmd.args,
  //           }))
  //         );
  //       } else {
  //         console.log("Executing pipeline commands: queue not available");
  //       }

  //       try {
  //         const results = await originalExec.apply(this, arguments);
  //         return results;
  //       } catch (error) {
  //         console.error("Pipeline execution error:", error);

  //         // Safely log failed commands with null checks
  //         if (pipeline && pipeline.queue) {
  //           console.error(
  //             "Failed commands:",
  //             pipeline.queue.map((cmd) => ({
  //               command: cmd.command,
  //               args: cmd.args,
  //             }))
  //           );
  //         } else {
  //           console.error("Failed commands: queue not available");
  //         }

  //         throw error;
  //       }
  //     };

  //     return pipeline;
  //   };

  //   // Ensure encryption key exists
  //   if (!config.QR_ENCRYPTION_KEY) {
  //     console.warn(
  //       "QR_ENCRYPTION_KEY not set in config, generating temporary key"
  //     );
  //     this.masterKey = crypto.randomBytes(32).toString("hex");
  //   } else {
  //     this.masterKey = config.QR_ENCRYPTION_KEY;
  //   }
  // }
  constructor(redisClient) {
    this.redis = redisClient;
    
    // In-memory cache for ultra-hot data (30 sec TTL default)
    this.memCache = new NodeCache({ 
      stdTTL: 30, 
      checkperiod: 60,
      maxKeys: 5000 // Add maximum keys limit to prevent unbounded growth
    });
    
    // QR code generation cache (5 min TTL)
    this.qrImageCache = new NodeCache({ 
      stdTTL: 300, 
      checkperiod: 120,
      maxKeys: 1000 // Add maximum keys limit
    });
    
    // Add debug command logging with proper safeguards
    const originalPipeline = this.redis.pipeline;
    this.redis.pipeline = function () {
      const pipeline = originalPipeline.apply(this, arguments);
      
      // Skip patching if pipeline is not an object
      if (!pipeline || typeof pipeline !== 'object') {
        console.warn("Failed to create Redis pipeline, returning original");
        return pipeline;
      }

      // Wrap the exec method to log commands
      const originalExec = pipeline.exec;
      if (typeof originalExec === 'function') {
        pipeline.exec = async function () {
          // Safely log commands with null checks
          if (pipeline && pipeline.queue && Array.isArray(pipeline.queue)) {
            console.log(
              "Executing pipeline commands:",
              pipeline.queue.map((cmd) => ({
                command: cmd.command,
                args: cmd.args,
              }))
            );
          } else {
            console.log("Executing pipeline with unavailable queue structure");
          }

          try {
            const results = await originalExec.apply(this, arguments);
            return results;
          } catch (error) {
            console.error("Pipeline execution error:", error);

            // Safely log failed commands with null checks
            if (pipeline && pipeline.queue && Array.isArray(pipeline.queue)) {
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
      }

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
   * Generate QR Code with Fallback Code
   * Updated with performance optimizations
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

  //     // Generate QR image and fallback code in parallel for performance
  //     const [fallbackCode, securePayload] = await Promise.all([
  //       this.generateFallbackCode(qrId, guestId, eventId),
  //       this.createSecurePayload(payload, eventId)
  //     ]);

  //     // Create full QR data object
  //     const qrData = {
  //       ...payload,
  //       status,
  //       url,
  //       fallbackCode,
  //       createdAt: new Date().toISOString(),
  //     };

  //     // Find longest expiry for storage
  //     const longestExpiry =
  //       qrTypes && qrTypes.length > 0 ? this.findLongestExpiry(qrTypes) : null;

  //     // Generate the QR code image with caching
  //     const qrCodeData = await this.generateQRImage(securePayload, customOptions);
      
  //     // Use pipeline for all Redis operations
  //     const pipeline = this.redis.pipeline();

  //     // Store main QR data with optional TTL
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

  //     // Execute all Redis commands in a single round-trip
  //     await pipeline.exec();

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

  //     // Return response with fallback code
  //     res.status(200).json({
  //       qrId,
  //       eventId,
  //       qrType: qrType || "universal",
  //       ...(guestId && { guestId }),
  //       qrCodeData,
  //       fallbackCode,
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

      // Generate QR image and fallback code in parallel for performance
      const [fallbackCode, securePayload] = await Promise.all([
        this.generateFallbackCode(qrId, guestId, eventId),
        this.createSecurePayload(payload, eventId)
      ]);

      // Create full QR data object
      const qrData = {
        ...payload,
        status,
        url,
        fallbackCode,
        createdAt: new Date().toISOString(),
      };

      // Find longest expiry for storage
      const longestExpiry =
        qrTypes && qrTypes.length > 0 ? this.findLongestExpiry(qrTypes) : null;

      // Generate the QR code image with caching
      const qrCodeData = await this.generateQRImage(securePayload, customOptions);
      
      // Check if Redis connection is valid before creating pipeline
      if (!this.redis || typeof this.redis.pipeline !== 'function') {
        throw new ApiError(500, "Redis connection is invalid");
      }
      
      // Use pipeline for all Redis operations
      const pipeline = this.redis.pipeline();

      // Store main QR data with optional TTL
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

      // Execute all Redis commands in a single round-trip
      await pipeline.exec();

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
        fallbackCode,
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
   * Optimized version with pipelining
   */
  // async generateFallbackCode(qrId, guestId, eventId) {
  //   // Characters to use (excluding similar-looking ones like 0/O, 1/I, etc.)
  //   const CHARS = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
    
  //   // Create a hash of the inputs
  //   const input = `${qrId}:${guestId || ''}:${eventId}:${this.masterKey.substring(0, 8)}`;
  //   const hash = crypto
  //     .createHash('sha256')
  //     .update(input)
  //     .digest('hex');
    
  //   // Use first 4 bytes (8 hex chars) of hash to create a 6-character code
  //   // This gives us 4 bytes = 32 bits of entropy
  //   const hexValue = hash.substring(0, 8);
  //   const decValue = parseInt(hexValue, 16);
    
  //   // Convert to our character set (base-32 encoding with chosen characters)
  //   let code = '';
  //   let value = decValue;
  //   const base = CHARS.length;
    
  //   // Generate 6 characters
  //   for (let i = 0; i < 6; i++) {
  //     const index = value % base;
  //     code = CHARS[index] + code;
  //     value = Math.floor(value / base);
  //   }
    
  //   // Format as XXX-XXX for readability
  //   const formattedCode = `${code.substring(0, 3)}-${code.substring(3, 6)}`;
    
  //   // Create a pipeline for checking operations
  //   const checkPipeline = this.redis.pipeline();
    
  //   // Check if code exists first
  //   checkPipeline.sismember(`event:${eventId}:fallback_codes`, formattedCode);
    
  //   // Get QR TTL for expiry matching
  //   checkPipeline.ttl(`qr:${qrId}`);
    
  //   // Execute checks in one round-trip
  //   const [codeExistsResult, ttlResult] = await checkPipeline.exec();
  //   const codeExists = codeExistsResult[1] === 1;
  //   const ttl = ttlResult[1] > 0 ? ttlResult[1] : null;
    
  //   if (codeExists) {
  //     // Very unlikely collision - add a character and try again
  //     return this.generateFallbackCode(qrId + '1', guestId, eventId);
  //   }
    
  //   // Now perform all storage operations in a single pipeline
  //   const storePipeline = this.redis.pipeline();
    
  //   // Store the code in a set for the event (for uniqueness checking)
  //   storePipeline.sadd(`event:${eventId}:fallback_codes`, formattedCode);
    
  //   // Create a mapping between the code and the QR ID with expiry if available
  //   if (ttl) {
  //     storePipeline.set(`fallback:${eventId}:${formattedCode}`, qrId, 'EX', ttl);
  //   } else {
  //     storePipeline.set(`fallback:${eventId}:${formattedCode}`, qrId);
  //   }
    
  //   // Execute storage operations in one round-trip
  //   await storePipeline.exec();
    
  //   return formattedCode;
  // }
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
    
    try {
      // Create a pipeline for checking operations
      const checkPipeline = this.redis.pipeline();
      
      // Check if code exists first
      checkPipeline.sismember(`event:${eventId}:fallback_codes`, formattedCode);
      
      // Get QR TTL for expiry matching
      checkPipeline.ttl(`qr:${qrId}`);
      
      // Execute checks in one round-trip
      const results = await checkPipeline.exec();
      
      if (!results || !Array.isArray(results) || results.length < 2) {
        throw new Error("Invalid pipeline results");
      }
      
      const codeExistsResult = results[0];
      const ttlResult = results[1];
      
      if (!codeExistsResult || !ttlResult || 
          !Array.isArray(codeExistsResult) || !Array.isArray(ttlResult)) {
        throw new Error("Malformed pipeline results");
      }
      
      const codeExists = codeExistsResult[1] === 1;
      const ttl = ttlResult[1] > 0 ? ttlResult[1] : null;
      
      if (codeExists) {
        // Very unlikely collision - add a character and try again
        return this.generateFallbackCode(qrId + '1', guestId, eventId);
      }
      
      // Now perform all storage operations in a single pipeline
      const storePipeline = this.redis.pipeline();
      
      // Store the code in a set for the event (for uniqueness checking)
      storePipeline.sadd(`event:${eventId}:fallback_codes`, formattedCode);
      
      // Create a mapping between the code and the QR ID with expiry if available
      if (ttl) {
        storePipeline.set(`fallback:${eventId}:${formattedCode}`, qrId, 'EX', ttl);
      } else {
        storePipeline.set(`fallback:${eventId}:${formattedCode}`, qrId);
      }
      
      // Execute storage operations in one round-trip
      await storePipeline.exec();
      
      return formattedCode;
    } catch (error) {
      console.error("Error generating fallback code:", error);
      // Fallback to just using the formatted code without checking or storing
      return formattedCode;
    }
  }

  /**
   * Validate a fallback code and perform the same action as scanning the QR code
   * Optimized with pipelining
   */
  // async validateFallbackCode(req, res, next) {
  //   try {
  //     const { eventId, fallbackCode, intendedAction, locationId } = req.body;
      
  //     if (!eventId || !fallbackCode) {
  //       throw new ApiError(400, 'Event ID and fallback code are required');
  //     }
      
  //     // Remove any spaces or dashes for flexibility in input
  //     const cleanCode = fallbackCode.replace(/[-\s]/g, '').toUpperCase();
      
  //     // Re-add the dash for lookup
  //     const formattedCode = `${cleanCode.substring(0, 3)}-${cleanCode.substring(3, 6)}`;
      
  //     // Apply rate limiting
  //     if (!(await this.checkRateLimit('validate_fallback', req.ip))) {
  //       throw new ApiError(429, 'Rate limit exceeded. Try again later.');
  //     }
      
  //     // Start a pipeline for initial lookups
  //     const lookupPipeline = this.redis.pipeline();
      
  //     // Look up the QR ID associated with this fallback code
  //     lookupPipeline.get(`fallback:${eventId}:${formattedCode}`);
      
  //     // Execute initial lookup
  //     const [qrIdResult] = await lookupPipeline.exec();
  //     const qrId = qrIdResult[1];
      
  //     if (!qrId) {
  //       throw new ApiError(404, 'Invalid or expired fallback code');
  //     }
      
  //     // Check cache for QR data first
  //     const cacheKey = `cache:qr:${qrId}`;
  //     let qrData;
      
  //     // Try in-memory cache first
  //     const memCacheKey = `qr:${qrId}`;
  //     if (this.memCache.has(memCacheKey)) {
  //       qrData = this.memCache.get(memCacheKey);
  //     } else {
  //       // Try Redis cache
  //       const cachedData = await this.redis.get(cacheKey);
  //       if (cachedData) {
  //         qrData = JSON.parse(cachedData);
  //         // Warm the memory cache
  //         this.memCache.set(memCacheKey, qrData);
  //       } else {
  //         // Fetch from main storage
  //         const storedData = await this.redis.get(`qr:${qrId}`);
  //         if (!storedData) {
  //           throw new ApiError(404, 'QR code not found or expired');
  //         }
  //         qrData = JSON.parse(storedData);
          
  //         // Update both caches
  //         this.memCache.set(memCacheKey, qrData);
  //         await this.redis.set(cacheKey, storedData, "EX", 5);
  //       }
  //     }
      
  //     const { guestId } = qrData;
      
  //     // Get event config for action validation
  //     const eventConfig = await this.getEventConfig(eventId);
  //     const qrTypes = eventConfig.qrTypes || Object.values(DEFAULT_QR_TYPES);
      
  //     // Determine which action to take
  //     let processedAction = intendedAction;
      
  //     // If no action specified, determine based on context
  //     if (!processedAction) {
  //       processedAction = this.determineDefaultAction(qrData, qrTypes);
  //     }
  //     // Check for auto-fallback (e.g., check-in → attendance)
  //     else {
  //       processedAction = this.determineFallbackAction(processedAction, qrData, qrTypes);
  //     }
      
  //     // Get the configuration for this action
  //     const actionConfig = qrTypes.find(t => t.name === processedAction);
  //     if (!actionConfig) {
  //       throw new ApiError(400, `Invalid action: ${processedAction}`);
  //     }
      
  //     // Validate if action is allowed
  //     this.validateAction(processedAction, actionConfig, qrData);
      
  //     // Update QR status
  //     const [qrUpdateErr, updatedData] = await this.updateQRStatus(
  //       qrId,
  //       qrData,
  //       processedAction,
  //       actionConfig
  //     );
      
  //     if (qrUpdateErr) {
  //       throw new ApiError(500, 'Failed to update status');
  //     }
      
  //     // Record analytics and execute action in parallel for performance
  //     const [result] = await Promise.all([
  //       this.executeQRAction(processedAction, actionConfig, {
  //         qrId,
  //         eventId,
  //         guestId,
  //         locationId,
  //       }),
  //       this.recordAnalytics(eventId, guestId, processedAction, locationId)
  //     ]);
      
  //     // Update both caches
  //     this.memCache.set(memCacheKey, updatedData);
  //     await this.redis.set(cacheKey, JSON.stringify(updatedData), 'EX', 5);
      
  //     // Return success response with guest info
  //     res.status(200).json({
  //       success: true,
  //       action: processedAction,
  //       qrId,
  //       guestId,
  //       fallbackCode: formattedCode,
  //       timestamp: new Date().toISOString(),
  //       ...result,
  //     });
  //   } catch (error) {
  //     next(error);
  //   }
  // }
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
      
      // Start a pipeline for initial lookups
      const lookupPipeline = this.redis.pipeline();
      
      // Look up the QR ID associated with this fallback code
      lookupPipeline.get(`fallback:${eventId}:${formattedCode}`);
      
      // Execute initial lookup
      const [qrIdResult] = await lookupPipeline.exec();
      const qrId = qrIdResult[1];
      
      if (!qrId) {
        throw new ApiError(404, 'Invalid or expired fallback code');
      }
      
      // Check cache for QR data first
      const cacheKey = `cache:qr:${qrId}`;
      let qrData;
      
      // Try in-memory cache first
      const memCacheKey = `qr:${qrId}`;
      if (this.memCache.has(memCacheKey)) {
        qrData = this.memCache.get(memCacheKey);
      } else {
        // Try Redis cache
        const cachedData = await this.redis.get(cacheKey);
        if (cachedData) {
          qrData = JSON.parse(cachedData);
          // Warm the memory cache
          this.memCache.set(memCacheKey, qrData);
        } else {
          // Fetch from main storage
          const storedData = await this.redis.get(`qr:${qrId}`);
          if (!storedData) {
            throw new ApiError(404, 'QR code not found or expired');
          }
          qrData = JSON.parse(storedData);
          
          // Update both caches
          this.memCache.set(memCacheKey, qrData);
          await this.redis.set(cacheKey, storedData, "EX", 5);
        }
      }
      
      const { guestId } = qrData;
      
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
        processedAction = this.determineFallbackAction(processedAction, qrData, qrTypes);
      }
      
      // Get the configuration for this action
      const actionConfig = qrTypes.find(t => t.name === processedAction);
      if (!actionConfig) {
        throw new ApiError(400, `Invalid action: ${processedAction}`);
      }
      
      // Validate if action is allowed
      this.validateAction(processedAction, actionConfig, qrData);
      
      // Update QR status
      const [qrUpdateErr, updatedData] = await this.updateQRStatus(
        qrId,
        qrData,
        processedAction,
        actionConfig
      );
      
      if (qrUpdateErr) {
        throw new ApiError(500, 'Failed to update status');
      }
      
      // Record analytics and execute action in parallel for performance
      const [result] = await Promise.all([
        this.executeQRAction(processedAction, actionConfig, {
          qrId,
          eventId,
          guestId,
          locationId,
        }),
        this.recordAnalytics(eventId, guestId, processedAction, locationId)
      ]);
      
      // Update both caches
      this.memCache.set(memCacheKey, updatedData);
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
   * Optimized with in-memory caching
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
      
      // Check in-memory cache first
      const memCacheKey = `fallback:${eventId}:${formattedCode}`;
      let qrId;
      
      if (this.memCache.has(memCacheKey)) {
        qrId = this.memCache.get(memCacheKey);
      } else {
        // Look up the QR ID associated with this fallback code
        qrId = await this.redis.get(`fallback:${eventId}:${formattedCode}`);
        
        if (qrId) {
          // Cache the result
          this.memCache.set(memCacheKey, qrId);
        } else {
          throw new ApiError(404, 'Invalid or expired fallback code');
        }
      }
      
      // Try both caches for QR data
      const qrMemCacheKey = `qr:${qrId}`;
      let parsedData;
      
      if (this.memCache.has(qrMemCacheKey)) {
        parsedData = this.memCache.get(qrMemCacheKey);
      } else {
        // Check Redis cache
        const cacheKey = `cache:qr:${qrId}`;
        const cachedData = await this.redis.get(cacheKey);
        
        if (cachedData) {
          parsedData = JSON.parse(cachedData);
          this.memCache.set(qrMemCacheKey, parsedData);
        } else {
          // Get from main storage
          const qrData = await this.redis.get(`qr:${qrId}`);
          
          if (!qrData) {
            throw new ApiError(404, 'QR code not found or expired');
          }
          
          parsedData = JSON.parse(qrData);
          
          // Update both caches
          this.memCache.set(qrMemCacheKey, parsedData);
          await this.redis.set(cacheKey, qrData, 'EX', 5);
        }
      }
      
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
   * Optimized for performance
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

      // Get QR data with tiered caching
      const qrMemCacheKey = `qr:${qrId}`;
      let qrData;
      
      // Try in-memory cache first (fastest)
      if (this.memCache.has(qrMemCacheKey)) {
        qrData = this.memCache.get(qrMemCacheKey);
      } else {
        // Try Redis cache
        const cacheKey = `cache:qr:${qrId}`;
        const cachedData = await this.redis.get(cacheKey);
        
        if (cachedData) {
          qrData = JSON.parse(cachedData);
          // Update memory cache
          this.memCache.set(qrMemCacheKey, qrData);
        } else {
          // Fetch from main storage
          const storedData = await this.redis.get(`qr:${qrId}`);
          if (!storedData) {
            throw new ApiError(404, "QR code not found or expired");
          }
          qrData = JSON.parse(storedData);

          // Update both caches
          this.memCache.set(qrMemCacheKey, qrData);
          await this.redis.set(cacheKey, storedData, "EX", 5);
        }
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

      // Execute action and record analytics in parallel for better performance
      const [result] = await Promise.all([
        this.executeQRAction(processedAction, actionConfig, {
          qrId,
          eventId,
          guestId,
          locationId,
        }),
        this.recordAnalytics(eventId, guestId, processedAction, locationId)
      ]);

      // Update both caches with new status
      this.memCache.set(qrMemCacheKey, updatedData);
      await this.redis.set(`cache:qr:${qrId}`, JSON.stringify(updatedData), "EX", 5);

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
   * Optimized for large batches
   */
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
  
      // Process all guest QR codes - with a chunking mechanism for very large batches
      const CHUNK_SIZE = 100; // Process in chunks of 100 guests
      const totalGuests = guests.length;
      const successful = [];
      const failed = [];
      
      // Process in chunks for better memory management
      for (let i = 0; i < totalGuests; i += CHUNK_SIZE) {
        const chunk = guests.slice(i, i + CHUNK_SIZE);
        
        // Process each chunk in parallel
        const chunkPromises = chunk.map(async (guest) => {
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
            
            // Generate payload and fallback code in parallel
            const [fallbackCode, securePayload] = await Promise.all([
              this.generateFallbackCode(qrId, guest.guestId, eventId),
              this.createSecurePayload(payload, eventId)
            ]);
  
            // Create full QR data object
            const qrData = {
              ...payload,
              guestName: guest.displayName,
              status,
              url,
              fallbackCode,
              createdAt: new Date().toISOString(),
            };
  
            // Generate the QR code image with caching
            const qrCodeData = await this.generateQRImage(securePayload, customOptions);
  
            return {
              qrId,
              eventId,
              guestId: guest.guestId,
              guestName: guest.displayName,
              qrType: qrType || "universal",
              qrCodeData,
              fallbackCode,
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
        });
        
        // Wait for chunk to complete
        const chunkResults = await Promise.all(chunkPromises);
        
        // Sort results
        const chunkSuccessful = chunkResults.filter((result) => !result.error);
        const chunkFailed = chunkResults.filter((result) => result.error);
        
// Add to overall results
successful.push(...chunkSuccessful);
failed.push(...chunkFailed);

// If there are successful QR codes in this chunk, store them in Redis
if (chunkSuccessful.length > 0) {
  // Prepare a single pipeline for all Redis operations in this chunk
  const pipeline = this.redis.pipeline();
  
  for (const result of chunkSuccessful) {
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
  
  // Execute all Redis commands in a single round-trip
  await pipeline.exec();
}
}

// Once all chunks are processed, increment stats just once
if (successful.length > 0) {
await this.redis.hincrby(
  `event:${eventId}:stats`,
  "qrCodesGenerated",
  successful.length
);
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
* Optimized with tiered caching
*/
async getQRCodeById(req, res, next) {
try {
const { qrId } = req.params;

if (!qrId) {
throw new ApiError(400, "QR ID is required");
}

// Try in-memory cache first
const memCacheKey = `qr:${qrId}`;
let parsedData;

if (this.memCache.has(memCacheKey)) {
parsedData = this.memCache.get(memCacheKey);
} else {
// Try Redis cache
const cacheKey = `cache:qr:${qrId}`;
const cachedData = await this.redis.get(cacheKey);

if (cachedData) {
  parsedData = JSON.parse(cachedData);
  this.memCache.set(memCacheKey, parsedData);
} else {
  // Get QR data from main Redis storage
  const qrData = await this.redis.get(`qr:${qrId}`);

  if (!qrData) {
    throw new ApiError(404, "QR code not found or expired");
  }
  
  parsedData = JSON.parse(qrData);
  
  // Update both caches
  this.memCache.set(memCacheKey, parsedData);
  await this.redis.set(cacheKey, qrData, "EX", 5);
}
}

// Create a payload for QR regeneration
const payload = {
qrId: parsedData.qrId,
eventId: parsedData.eventId,
guestId: parsedData.guestId,
isUniversal: parsedData.isUniversal,
...(parsedData.qrType && { qrType: parsedData.qrType }),
timestamp: Date.now(),
};

// Get operations that can be done in parallel
const [securePayload, ttl] = await Promise.all([
this.createSecurePayload(payload, parsedData.eventId),
this.redis.ttl(`qr:${qrId}`)
]);

// Generate a fresh QR code image with caching
const qrCodeData = await this.generateQRImage(securePayload);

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

// Update in Redis and caches
const updatedData = JSON.stringify(parsedData);
await Promise.all([
  this.redis.set(`qr:${qrId}`, updatedData),
  this.redis.set(`cache:qr:${qrId}`, updatedData, "EX", 5)
]);

// Update memory cache
this.memCache.set(memCacheKey, parsedData);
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
* Get event QR code statistics with optimized Redis access
*/
async getEventQRStats(req, res, next) {
try {
const { eventId } = req.params;

if (!eventId) {
throw new ApiError(400, "Event ID is required");
}

// Try in-memory cache for statistics
const statsCacheKey = `event:${eventId}:stats:cached`;
if (this.memCache.has(statsCacheKey)) {
return res.status(200).json(this.memCache.get(statsCacheKey));
}

// Use Redis pipelining for efficient stats collection
const pipeline = this.redis.pipeline();

// Get overall event stats
pipeline.hgetall(`event:${eventId}:stats`);

// Get count of QR codes for this event
pipeline.scard(`event:${eventId}:qrcodes`);

// Get counts by type (stored in sorted set)
pipeline.zrange(`event:${eventId}:qrtype_counts`, 0, -1, "WITHSCORES");

// Get recent check-ins (time series) - limit to 100 most recent
pipeline.xrange(`event:${eventId}:checkins`, "-", "+", "COUNT", 100);

// Get venue movement data
pipeline.hgetall(`event:${eventId}:locations`);

// Execute and process results in a single round-trip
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

// Process check-in data efficiently
const checkInsByHour = {};
const checkInsByLocation = {};
const uniqueGuests = new Set();

// Using a more efficient for loop instead of forEach
const checkIns = recentCheckIns[1] || [];
for (let i = 0; i < checkIns.length; i++) {
const data = checkIns[i][1];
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

// Prepare response data
const responseData = {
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
};

// Cache the stats for 30 seconds
this.memCache.set(statsCacheKey, responseData, 30);

// Return all stats
res.status(200).json(responseData);
} catch (error) {
next(error);
}
}

/**
* Generate QR code image with caching
*/
async generateQRImage(data, options = {}) {
// Create a cache key based on data and options
const cacheKey = `qr:img:${crypto.createHash('md5').update(data + JSON.stringify(options)).digest('hex')}`;

// Check if image is in cache
if (this.qrImageCache.has(cacheKey)) {
return this.qrImageCache.get(cacheKey);
}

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
const qrCodeData = await QRCode.toDataURL(data, defaultOptions);

// Cache the generated QR code
this.qrImageCache.set(cacheKey, qrCodeData);

return qrCodeData;
} catch (error) {
throw new Error(`QR code generation failed: ${error.message}`);
}
}

/**
* Create a secure, encrypted payload for QR codes
* With caching for event keys
*/
// async createSecurePayload(payload, eventId) {
// // Get event encryption key with memory caching
// const eventKeyCacheKey = `eventKey:${eventId}`;
// let eventKey;

// if (this.memCache.has(eventKeyCacheKey)) {
// eventKey = this.memCache.get(eventKeyCacheKey);
// } else {
// eventKey = await this.getEventEncryptionKey(eventId);
// // Cache for 5 minutes
// this.memCache.set(eventKeyCacheKey, eventKey, 300);
// }

// // Add timestamp, nonce, and version for security
// const enhancedPayload = {
// ...payload,
// nonce: crypto.randomBytes(8).toString("hex"),
// version: "1.0",
// };

// // Create a signature
// const signature = crypto
// .createHmac("sha256", this.masterKey)
// .update(JSON.stringify(enhancedPayload))
// .digest("hex");

// // Create the signed payload
// const signedPayload = {
// data: enhancedPayload,
// signature,
// };

// // Encrypt the data
// const encrypted = this.encryptData(signedPayload, eventKey);

// // Return the final payload
// return JSON.stringify({
// v: "1", // Version
// d: encrypted, // Encrypted data
// i: payload.qrId, // QR ID for lookups
// });
// }
async createSecurePayload(payload, eventId) {
  // Get event encryption key with memory caching
  const eventKeyCacheKey = `eventKey:${eventId}`;
  let eventKey;

  if (this.memCache.has(eventKeyCacheKey)) {
    eventKey = this.memCache.get(eventKeyCacheKey);
  } else {
    eventKey = await this.getEventEncryptionKey(eventId);
    // Cache for 5 minutes
    this.memCache.set(eventKeyCacheKey, eventKey, 300);
  }

  // Ensure the key is exactly 32 bytes (required for AES-256)
  if (eventKey.length < 32) {
    // Pad the key if needed
    eventKey = eventKey.padEnd(32, '0');
  } else if (eventKey.length > 32) {
    // Or truncate it
    eventKey = eventKey.substring(0, 32);
  }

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
* Optimized with in-memory caching
*/
// async decryptQRPayload(qrPayload) {
// try {
// // Parse the QR payload
// let parsedPayload;
// try {
// parsedPayload = JSON.parse(qrPayload);
// } catch (error) {
// console.error("JSON parse error:", error);
// throw new ApiError(400, "Invalid QR payload format: " + error.message);
// }

// // Validate format
// if (!parsedPayload.v || !parsedPayload.d || !parsedPayload.i) {
// throw new ApiError(
//   400,
//   "Invalid QR payload structure: missing required fields"
// );
// }

// // Get the QR data to find the event ID
// const qrId = parsedPayload.i;

// // Try in-memory cache first
// const memCacheKey = `qr:${qrId}`;
// let qrDataObj;

// if (this.memCache.has(memCacheKey)) {
// qrDataObj = this.memCache.get(memCacheKey);
// } else {
// // Check Redis cache
// const cacheKey = `cache:qr:${qrId}`;
// const cachedData = await this.redis.get(cacheKey);

// if (cachedData) {
//   qrDataObj = JSON.parse(cachedData);
//   this.memCache.set(memCacheKey, qrDataObj);
// } else {
//   // Get from main storage
//   const qrData = await this.redis.get(`qr:${qrId}`);
  
//   if (!qrData) {
//     throw new ApiError(404, "QR code not found or expired");
//   }
  
//   try {
//     qrDataObj = JSON.parse(qrData);
    
//     // Update both caches
//     this.memCache.set(memCacheKey, qrDataObj);
//     await this.redis.set(cacheKey, qrData, "EX", 5);
//   } catch (error) {
//     console.error("Error parsing QR data from Redis:", error);
//     throw new ApiError(500, "Internal server error: corrupted QR data");
//   }
// }
// }

// const { eventId } = qrDataObj;
// if (!eventId) {
// throw new ApiError(500, "Invalid QR data: missing event ID");
// }

// // Get event encryption key with memory caching
// const eventKeyCacheKey = `eventKey:${eventId}`;
// let eventKey;

// if (this.memCache.has(eventKeyCacheKey)) {
// eventKey = this.memCache.get(eventKeyCacheKey);
// } else {
// eventKey = await this.getEventEncryptionKey(eventId);
// // Cache the key
// this.memCache.set(eventKeyCacheKey, eventKey, 300);
// }

// if (!eventKey) {
// throw new ApiError(500, "Could not retrieve encryption key for event");
// }

// // Decrypt the data
// let decrypted;
// try {
// decrypted = this.decryptData(parsedPayload.d, eventKey);
// } catch (error) {
// console.error("Decryption error:", error);
// throw new ApiError(
//   401,
//   "QR payload decryption failed: " + error.message
// );
// }

// // Verify signature
// const { data, signature } = decrypted;
// if (!data || !signature) {
// throw new ApiError(401, "Invalid decrypted data structure");
// }

// try {
// const expectedSignature = crypto
//   .createHmac("sha256", this.masterKey)
//   .update(JSON.stringify(data))
//   .digest("hex");

// if (signature !== expectedSignature) {
//   throw new ApiError(401, "Invalid QR code signature");
// }
// } catch (error) {
// if (error instanceof ApiError) {
//   throw error;
// }
// throw new ApiError(
//   401,
//   "Signature verification failed: " + error.message
// );
// }

// return data;
// } catch (error) {
// if (error instanceof ApiError) {
// throw error;
// }
// throw new ApiError(
// 400,
// `QR payload verification failed: ${error.message}`
// );
// }
// }

/**
 * Decrypt and verify a QR payload
 * Optimized with in-memory caching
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

    // Get the QR data to find the event ID
    const qrId = parsedPayload.i;

    // Try in-memory cache first
    const memCacheKey = `qr:${qrId}`;
    let qrDataObj;

    if (this.memCache.has(memCacheKey)) {
      qrDataObj = this.memCache.get(memCacheKey);
    } else {
      // Check Redis cache
      const cacheKey = `cache:qr:${qrId}`;
      const cachedData = await this.redis.get(cacheKey);

      if (cachedData) {
        try {
          qrDataObj = JSON.parse(cachedData);
          this.memCache.set(memCacheKey, qrDataObj);
        } catch (parseError) {
          console.error("Error parsing cached QR data:", parseError);
          throw new ApiError(500, "Internal server error: corrupted cached QR data");
        }
      } else {
        // Get from main storage
        const qrData = await this.redis.get(`qr:${qrId}`);
        
        if (!qrData) {
          throw new ApiError(404, "QR code not found or expired");
        }
        
        try {
          qrDataObj = JSON.parse(qrData);
          
          // Update both caches
          this.memCache.set(memCacheKey, qrDataObj);
          await this.redis.set(cacheKey, qrData, "EX", 5);
        } catch (error) {
          console.error("Error parsing QR data from Redis:", error);
          throw new ApiError(500, "Internal server error: corrupted QR data");
        }
      }
    }

    const { eventId } = qrDataObj;
    if (!eventId) {
      throw new ApiError(500, "Invalid QR data: missing event ID");
    }

    // Get event encryption key with memory caching
    const eventKeyCacheKey = `eventKey:${eventId}`;
    let eventKey;

    if (this.memCache.has(eventKeyCacheKey)) {
      eventKey = this.memCache.get(eventKeyCacheKey);
    } else {
      eventKey = await this.getEventEncryptionKey(eventId);
      // Cache the key
      this.memCache.set(eventKeyCacheKey, eventKey, 300);
    }

    if (!eventKey) {
      throw new ApiError(500, "Could not retrieve encryption key for event");
    }

    // Decrypt the data
    let decrypted;
    try {
      decrypted = this.decryptData(parsedPayload.d, eventKey);
    } catch (error) {
      console.error("Decryption error:", error);
      
      // If decryption fails with one key, try with master key as fallback
      try {
        decrypted = this.decryptData(parsedPayload.d, this.masterKey.substring(0, 32));
        console.log("Successfully decrypted with master key fallback");
      } catch (fallbackError) {
        console.error("Master key fallback decryption failed:", fallbackError);
        throw new ApiError(
          401,
          "QR payload decryption failed: " + error.message
        );
      }
    }

    // Verify signature
    const { data, signature } = decrypted;
    if (!data || !signature) {
      throw new ApiError(401, "Invalid decrypted data structure");
    }

    try {
      const expectedSignature = crypto
        .createHmac("sha256", this.masterKey)
        .update(JSON.stringify(data))
        .digest("hex");

      if (signature !== expectedSignature) {
        throw new ApiError(401, "Invalid QR code signature");
      }
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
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
* Optimized with memory caching
*/
// async getEventEncryptionKey(eventId) {
// const keyName = `event:${eventId}:encryption_key`;

// // Check in-memory cache first
// const cacheKey = `eventEncryptionKey:${eventId}`;
// if (this.memCache.has(cacheKey)) {
// return this.memCache.get(cacheKey);
// }

// // Try to get existing key from Redis
// let encryptionKey = await this.redis.get(keyName);

// if (!encryptionKey) {
// // Generate a new key derived from the master key and event ID
// encryptionKey = crypto
// .createHmac("sha256", this.masterKey)
// .update(
//   `${eventId}:${Date.now()}:${crypto.randomBytes(8).toString("hex")}`
// )
// .digest("hex");

// // Store it for future use
// await this.redis.set(keyName, encryptionKey);
// }

// // Store in memory cache (5 min TTL)
// this.memCache.set(cacheKey, encryptionKey, 300);

// return encryptionKey;
// }
async getEventEncryptionKey(eventId) {
  const keyName = `event:${eventId}:encryption_key`;

  // Check in-memory cache first
  const cacheKey = `eventEncryptionKey:${eventId}`;
  if (this.memCache.has(cacheKey)) {
    return this.memCache.get(cacheKey);
  }

  // Try to get existing key from Redis
  let encryptionKey = await this.redis.get(keyName);

  if (!encryptionKey) {
    // Generate a new key derived from the master key and event ID
    encryptionKey = crypto
      .createHmac("sha256", this.masterKey)
      .update(
        `${eventId}:${Date.now()}:${crypto.randomBytes(8).toString("hex")}`
      )
      .digest("hex")
      .substring(0, 32); // Ensure it's 32 bytes (256 bits)

    // Store it for future use
    await this.redis.set(keyName, encryptionKey);
  }

  // Make sure key is exactly 32 bytes
  if (encryptionKey.length !== 32) {
    if (encryptionKey.length > 32) {
      encryptionKey = encryptionKey.substring(0, 32);
    } else {
      encryptionKey = encryptionKey.padEnd(32, '0');
    }
  }

  // Store in memory cache (5 min TTL)
  this.memCache.set(cacheKey, encryptionKey, 300);

  return encryptionKey;
}

/**
* Encrypt data using an event-specific key
*/
// encryptData(data, eventKey) {
// // Convert data to string
// const dataString =
// typeof data === "object" ? JSON.stringify(data) : String(data);

// // Generate a random initialization vector
// const iv = crypto.randomBytes(16);

// // Create cipher
// const encryptionKey = Buffer.from(eventKey, "hex");
// const cipher = crypto.createCipheriv("aes-256-gcm", encryptionKey, iv);

// // Encrypt the data
// let encrypted = cipher.update(dataString, "utf8", "base64");
// encrypted += cipher.final("base64");

// // Get the authentication tag
// const authTag = cipher.getAuthTag().toString("base64");

// // Return encrypted data with IV and tag
// return {
// iv: iv.toString("base64"),
// data: encrypted,
// tag: authTag,
// };
// }

/**
* Decrypt data using an event-specific key
*/
// decryptData(encryptedData, eventKey) {
// try {
// // Parse the encrypted data
// const { iv, data, tag } = encryptedData;

// // Convert base64 strings back to buffers
// const ivBuffer = Buffer.from(iv, "base64");
// const tagBuffer = Buffer.from(tag, "base64");
// const encryptionKey = Buffer.from(eventKey, "hex");

// // Create decipher
// const decipher = crypto.createDecipheriv(
// "aes-256-gcm",
// encryptionKey,
// ivBuffer
// );
// decipher.setAuthTag(tagBuffer);

// // Decrypt the data
// let decrypted = decipher.update(data, "base64", "utf8");
// decrypted += decipher.final("utf8");

// // Parse as JSON if possible
// try {
// return JSON.parse(decrypted);
// } catch (e) {
// return decrypted;
// }
// } catch (error) {
// throw new Error(`Decryption failed: ${error.message}`);
// }
// }
encryptData(data, eventKey) {
  try {
    // Convert data to string
    const dataString =
      typeof data === "object" ? JSON.stringify(data) : String(data);

    // Generate a random initialization vector
    const iv = crypto.randomBytes(16);

    // Create cipher - ensure key is Buffer of exact length
    const encryptionKey = Buffer.from(eventKey).slice(0, 32);
    
    // Verify the key length is exactly 32 bytes (256 bits)
    if (encryptionKey.length !== 32) {
      console.warn(`Key length incorrect: ${encryptionKey.length} bytes, expected 32`);
      // Adjust key length if necessary
      const adjustedKey = Buffer.alloc(32);
      encryptionKey.copy(adjustedKey);
      encryptionKey = adjustedKey;
    }
    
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
  } catch (error) {
    console.error("Encryption error:", error);
    throw new Error(`Encryption failed: ${error.message}`);
  }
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
    
    // Ensure key is exactly 32 bytes (256 bits)
    const encryptionKey = Buffer.from(eventKey).slice(0, 32);
    
    // Verify the key length
    if (encryptionKey.length !== 32) {
      console.warn(`Decryption key length incorrect: ${encryptionKey.length} bytes, expected 32`);
      // Adjust key length if necessary
      const adjustedKey = Buffer.alloc(32);
      encryptionKey.copy(adjustedKey);
      encryptionKey = adjustedKey;
    }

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
* Optimized with tiered caching
*/
async getEventConfig(eventId) {
// First check in-memory cache (fastest)
const memCacheKey = `eventConfig:${eventId}`;
if (this.memCache.has(memCacheKey)) {
return this.memCache.get(memCacheKey);
}

// Try Redis cache next
const cacheKey = `cache:event:${eventId}:config`;
const cachedConfig = await this.redis.get(cacheKey);

if (cachedConfig) {
const config = JSON.parse(cachedConfig);
// Update memory cache
this.memCache.set(memCacheKey, config, 30);
return config;
}

// Get from main storage as last resort
const config = await this.redis.get(`event:${eventId}:config`);
const parsedConfig = config ? JSON.parse(config) : {};

// Update both caches
this.memCache.set(memCacheKey, parsedConfig, 30);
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
* Optimized with pipelining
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

// Update both caches
pipeline.set(`cache:qr:${qrId}`, JSON.stringify(latestQrData), "EX", 5);

// Execute pipeline in a single round-trip
await pipeline.exec();

// Update in-memory cache
this.memCache.set(`qr:${qrId}`, latestQrData);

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
* Optimized with pipelining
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

// Execute all commands in a single round-trip
await pipeline.exec();

// Clear stats cache to ensure fresh data
this.memCache.del(`event:${eventId}:stats:cached`);
}

/**
* Record movement in Redis
* Optimized with pipelining
*/
async recordMovement(eventId, guestId, locationId, timestamp) {
if (!locationId) {
locationId = "unknown";
}

const movementId = uuidv4();
const pipeline = this.redis.pipeline();

// Record movement entry
const movementData = JSON.stringify({
id: movementId,
eventId,
guestId,
locationId,
timestamp,
});

// Store with 7-day expiry
pipeline.set(
`movement:${movementId}`,
movementData,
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

    // Execute all commands in a single round-trip
    await pipeline.exec();
    
    // Clear stats cache to ensure fresh data
    this.memCache.del(`event:${eventId}:stats:cached`);

    return movementId;
  }

  /**
   * Record analytics data
   * Non-blocking implementation for better performance
   */
  async recordAnalytics(eventId, guestId, action, locationId) {
    try {
      const timestamp = Date.now();

      // Process asynchronously without awaiting
      const analyticsPromise = Promise.resolve().then(async () => {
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
      });
      
      // Handle errors without blocking the main flow
      analyticsPromise.catch(error => {
        console.error("Analytics recording error:", error);
      });
      
      return true;
    } catch (error) {
      // Non-critical - just log the error
      console.error("Analytics recording error:", error);
      return false;
    }
  }

  /**
   * Rate limiting implementation with memory cache
   */
  async checkRateLimit(action, identifier, limit = 100, windowSeconds = 60) {
    // Create a unique key for this rate limit
    const key = `ratelimit:${action}:${identifier}`;
    
    // Try memory cache first for fastest performance
    const memCacheKey = `${key}:count`;
    let count = this.memCache.get(memCacheKey) || 0;
    
    if (count === 0) {
      // Check Redis if not in memory cache
      count = await this.redis.get(key) || 0;
      count = parseInt(count, 10);
    }
    
    // Increment counter
    count++;
    
    // Update memory cache
    this.memCache.set(memCacheKey, count, windowSeconds);
    
    // Update Redis in background
    this.redis.setex(key, windowSeconds, count);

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
    // In-memory cache for ultra-hot data
    this.memCache = new NodeCache({ stdTTL: 30, checkperiod: 60 });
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

      // Store configuration in Redis and clear caches
      const pipeline = this.redis.pipeline();
      
      // Store configuration in Redis
      pipeline.set(
        `event:${eventId}:config`,
        JSON.stringify({ qrTypes: finalTypes }),
        "EX",
        60 * 60 * 24 * 30 // 30 days
      );

      // Clear Redis cache
      pipeline.del(`cache:event:${eventId}:config`);
      
      // Execute in one round-trip
      await pipeline.exec();
      
      // Clear memory cache
      this.memCache.del(`eventConfig:${eventId}`);

      // Return success response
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
   * Optimized with tiered caching
   */
  async getQRTypes(req, res, next) {
    try {
      const { eventId } = req.params;

      if (!eventId) {
        throw new ApiError(400, "Event ID is required");
      }

      // Check memory cache first (fastest)
      const memCacheKey = `eventConfig:${eventId}`;
      if (this.memCache.has(memCacheKey)) {
        const config = this.memCache.get(memCacheKey);
        return res.status(200).json({
          qrTypes: config.qrTypes || Object.values(DEFAULT_QR_TYPES),
        });
      }

      // Check Redis cache next
      const cacheKey = `cache:event:${eventId}:config`;
      const cachedConfig = await this.redis.get(cacheKey);

      if (cachedConfig) {
        const config = JSON.parse(cachedConfig);
        // Update memory cache
        this.memCache.set(memCacheKey, config);
        
        return res.status(200).json({
          qrTypes: config.qrTypes || Object.values(DEFAULT_QR_TYPES),
        });
      }

      // Get from main storage as last resort
      const config = await this.redis.get(`event:${eventId}:config`);
      const parsedConfig = config ? JSON.parse(config) : {};

      // Update both caches
      this.memCache.set(memCacheKey, parsedConfig);
      await this.redis.set(cacheKey, JSON.stringify(parsedConfig), "EX", 30);

      // Return response
      res.status(200).json({
        qrTypes: parsedConfig.qrTypes || Object.values(DEFAULT_QR_TYPES),
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get event statistics
   * Optimized with pipelining and caching
   */
  async getEventStats(req, res, next) {
    try {
      const { eventId } = req.params;

      if (!eventId) {
        throw new ApiError(400, "Event ID is required");
      }

      // Check memory cache first
      const cacheKey = `eventStats:${eventId}`;
      if (this.memCache.has(cacheKey)) {
        return res.status(200).json(this.memCache.get(cacheKey));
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

      // Execute pipeline in a single round-trip
      const [stats, attendanceCount, recentCheckIns, locationData] =
        await pipeline.exec();
        
      // Format the response
      const response = {
        stats: stats[1] || {},
        attendanceCount: attendanceCount[1] || 0,
        recentCheckIns: recentCheckIns[1] || [],
        locationData: locationData[1] || {},
      };
      
      // Cache the result
      this.memCache.set(cacheKey, response, 15); // 15 seconds TTL
      
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }
}



module.exports = {
  QRController,
  EventController,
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
 *           enum: [universal, rsvp, check-in, attendance]
 *           description: Type of QR code
 *         qrCodeData:
 *           type: string
 *           description: Base64 encoded QR code image (contains encrypted data)
 *         fallbackCode:
 *           type: string
 *           description: Alphanumeric code that can be used in place of scanning the QR code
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
 *         fallbackCode: "ABC-123"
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
 *             fallbackCode:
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
 *     GuestByFallbackCodeResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           description: Whether the operation was successful
 *         qrId:
 *           type: string
 *           description: ID of the associated QR code
 *         eventId:
 *           type: string
 *           description: ID of the event
 *         guestId:
 *           type: string
 *           description: ID of the guest
 *         guestName:
 *           type: string
 *           description: Name of the guest
 *         fallbackCode:
 *           type: string
 *           description: The fallback code that was used
 *         status:
 *           type: object
 *           description: Status information for various actions
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: When the QR code was created
 */

/**
 * @swagger
 * /api/v1/qr/generate:
 *   post:
 *     summary: Generate a new QR code with encryption and fallback code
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
 *                 enum: [rsvp, check-in, attendance]
 *                 description: Type of QR code (optional, defaults to universal)
 *               coupleName:
 *                 type: string
 *                 description: Preferred name for the couple (for URL generation)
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
 *               intendedAction:
 *                 type: string
 *                 description: Specific action to perform (optional)
 *               locationId:
 *                 type: string
 *                 description: Location identifier for movement tracking (optional)
 *     responses:
 *       200:
 *         description: QR code validation result
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 action:
 *                   type: string
 *                 guestId:
 *                   type: string
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                 redirectUrl:
 *                   type: string
 *                   description: URL to redirect to (for redirect actions)
 *                 message:
 *                   type: string
 *                   description: Action result message
 *                 movementId:
 *                   type: string
 *                   description: ID of recorded movement (for tracking actions)
 *       400:
 *         description: Invalid QR code payload
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: QR code not found or expired
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /api/v1/qr/validate/fallback:
 *   post:
 *     summary: Validate a fallback code instead of scanning QR code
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
 *               - fallbackCode
 *             properties:
 *               eventId:
 *                 type: string
 *                 description: ID of the event
 *               fallbackCode:
 *                 type: string
 *                 description: The fallback code (format XXX-XXX)
 *               intendedAction:
 *                 type: string
 *                 description: Specific action to perform (optional)
 *               locationId:
 *                 type: string
 *                 description: Location identifier for movement tracking (optional)
 *     responses:
 *       200:
 *         description: Fallback code validation result
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 action:
 *                   type: string
 *                 qrId:
 *                   type: string
 *                 guestId:
 *                   type: string
 *                 fallbackCode:
 *                   type: string
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                 redirectUrl:
 *                   type: string
 *                   description: URL to redirect to (for redirect actions)
 *                 message:
 *                   type: string
 *                   description: Action result message
 *                 movementId:
 *                   type: string
 *                   description: ID of recorded movement (for tracking actions)
 *       400:
 *         description: Invalid fallback code or event ID
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Invalid or expired fallback code
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /api/v1/qr/fallback/{eventId}/{fallbackCode}:
 *   get:
 *     summary: Look up a guest by their fallback code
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
 *       - in: path
 *         name: fallbackCode
 *         required: true
 *         schema:
 *           type: string
 *         description: The fallback code to look up (format XXX-XXX)
 *     responses:
 *       200:
 *         description: Guest information retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GuestByFallbackCodeResponse'
 *       400:
 *         description: Invalid parameters
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Invalid or expired fallback code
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
 *               - guests
 *             properties:
 *               eventId:
 *                 type: string
 *                 description: ID of the event
 *               qrType:
 *                 type: string
 *                 enum: [rsvp, check-in, attendance]
 *                 description: Type of QR code (optional, defaults to universal)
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
 *                     type: object
 *                     properties:
 *                       qrId:
 *                         type: string
 *                       eventId:
 *                         type: string
 *                       guestId:
 *                         type: string
 *                       guestName:
 *                         type: string
 *                       qrType:
 *                         type: string
 *                       qrCodeData:
 *                         type: string
 *                       fallbackCode:
 *                         type: string
 *                       expiresAt:
 *                         type: string
 *                         format: date-time
 *                 errors:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       guestId:
 *                         type: string
 *                       error:
 *                         type: string
 *                       success:
 *                         type: boolean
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
 *               type: object
 *               properties:
 *                 qrId:
 *                   type: string
 *                 eventId:
 *                   type: string
 *                 guestId:
 *                   type: string
 *                 guestName:
 *                   type: string
 *                 qrType:
 *                   type: string
 *                 qrCodeData:
 *                   type: string
 *                 fallbackCode:
 *                   type: string
 *                 status:
 *                   type: object
 *                 url:
 *                   type: string
 *                 createdAt:
 *                   type: string
 *                   format: date-time
 *                 remainingTTL:
 *                   type: integer
 *                   nullable: true
 *       404:
 *         description: QR code not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /api/v1/qr/events/{eventId}/qrstats:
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
 *                 eventId:
 *                   type: string
 *                 totalQRCodes:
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
 *                     checkInsByLocation:
 *                       type: object
 *                 locationStats:
 *                   type: object
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Event not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /api/v1/qr/events/{eventId}/configure:
 *   post:
 *     summary: Configure QR types for an event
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
 *                   type: object
 *                   required:
 *                     - name
 *                     - action
 *                   properties:
 *                     name:
 *                       type: string
 *                     description:
 *                       type: string
 *                     action:
 *                       type: string
 *                       enum: [redirect, mark-attendance, track-movement]
 *                     maxUses:
 *                       type: integer
 *                       nullable: true
 *                     requires:
 *                       type: string
 *                       nullable: true
 *                     expiresAfter:
 *                       type: string
 *                     redirectUrl:
 *                       type: string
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
 * /api/v1/qr/events/{eventId}/types:
 *   get:
 *     summary: Get QR types for an event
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
 *         description: QR types retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 qrTypes:
 *                   type: array
 *                   items:
 *                     type: object
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /api/v1/qr/events/{eventId}/stats:
 *   get:
 *     summary: Get event statistics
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
 *         description: Event statistics retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 stats:
 *                   type: object
 *                 attendanceCount:
 *                   type: number
 *                 recentCheckIns:
 *                   type: array
 *                   items:
 *                     type: object
 *                 locationData:
 *                   type: object
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Event not found
 *       500:
 *         description: Server error
 */