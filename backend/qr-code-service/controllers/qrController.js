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
const NodeCache = require("node-cache");
const dbQueries = require("../db/queries");

/**
 * QR Controller Class
 * Handles QR code generation, validation, and management
 */
class QRController {
  /**
   * Constructor - initialize Redis and database connections
   * @param {Object} redisClient - Redis client instance
   * @param {Object} db - Database connection and models
   */
  constructor(redisClient, db) {
    this.redis = redisClient;
    this.db = db;

    console.log("QRController constructor received DB:", !!db);
    console.log("DB has sequelize:", !!(db && db.sequelize));

    // In-memory cache for ultra-hot data (30 sec TTL default)
    this.memCache = new NodeCache({
      stdTTL: 30,
      checkperiod: 60,
      maxKeys: 5000, // Add maximum keys limit to prevent unbounded growth
    });

    // QR code generation cache (5 min TTL)
    this.qrImageCache = new NodeCache({
      stdTTL: 300,
      checkperiod: 120,
      maxKeys: 1000, // Add maximum keys limit
    });

    // Enhance Redis pipeline with logging
    this._enhanceRedisPipeline();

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
   * Enhance Redis pipeline with logging
   * @private
   */
  _enhanceRedisPipeline() {
    const originalPipeline = this.redis.pipeline;
    this.redis.pipeline = function () {
      const pipeline = originalPipeline.apply(this, arguments);

      // Skip patching if pipeline is not an object
      if (!pipeline || typeof pipeline !== "object") {
        console.warn("Failed to create Redis pipeline, returning original");
        return pipeline;
      }

      // Wrap the exec method to log commands
      const originalExec = pipeline.exec;
      if (typeof originalExec === "function") {
        pipeline.exec = async function () {
          // For IORedis, we can use the command property of the pipeline
          if (pipeline.command && Array.isArray(pipeline.command.commands)) {
            console.log(
              "Executing pipeline commands:",
              pipeline.command.commands.map((cmd) => ({
                name: cmd.name,
                args: cmd.args,
              }))
            );
          } else {
            // Fallback for when commands aren't available
            console.log("Executing pipeline (commands not accessible)");
          }

          try {
            const results = await originalExec.apply(this, arguments);
            return results;
          } catch (error) {
            console.error("Pipeline execution error:", error);

            // Try to access commands again for error logging
            if (pipeline.command && Array.isArray(pipeline.command.commands)) {
              console.error(
                "Failed commands:",
                pipeline.command.commands.map((cmd) => ({
                  name: cmd.name,
                  args: cmd.args,
                }))
              );
            }

            throw error;
          }
        };
      }

      return pipeline;
    };
  }

  /**
   * Generate a QR code
   * @param {Object} req - Express request
   * @param {Object} res - Express response
   * @param {Function} next - Express next middleware
   */
  async generateQRCode(req, res, next) {
    try {
      console.log("DB status before operation:", {
        hasDB: !!this.db,
        hasSequelize: !!(this.db && this.db.sequelize),
        hasAuthenticate: !!(
          this.db &&
          this.db.sequelize &&
          typeof this.db.sequelize.authenticate === "function"
        ),
        hasModels: !!(this.db && this.db.models),
        modelKeys: this.db && this.db.models ? Object.keys(this.db.models) : [],
      });
      const { eventId, guestId, qrType, coupleName, baseUrl, customOptions } =
        req.body;

      if (!eventId) {
        throw new ApiError(400, "Event ID is required");
      }

      // Get event-specific config with Redis caching
      const eventConfig = await this._getEventConfig(eventId);

      // Validate and get QR types
      const qrTypes = this._getValidQRTypes(eventConfig, qrType);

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

      // Process QR types and initialize status tracking
      const { status, expiresAt } = this._processQRTypesAndStatus(qrTypes);

      // Create URL if needed for redirect actions
      const url = this._createRedirectUrl(
        qrTypes,
        qrType,
        guestId,
        eventId,
        coupleName,
        baseUrl
      );

      // Generate QR image and fallback code in parallel for performance
      const [fallbackCode, securePayload] = await Promise.all([
        this._generateFallbackCode(qrId, guestId, eventId),
        this._createSecurePayload(payload, eventId),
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
      const longestExpiry = this._findLongestExpiry(qrTypes);

      // Generate the QR code image with caching
      const qrCodeData = await this._generateQRImage(
        securePayload,
        customOptions
      );

      // Store in Redis and PostgreSQL in parallel
      await Promise.all([
        this._storeQRDataInRedis(qrId, qrData, eventId, guestId, longestExpiry),
        this._storeQRDataInPostgreSQL(
          qrId,
          qrData,
          eventId,
          guestId,
          qrTypes,
          expiresAt
        ),
      ]);

      // Prepare available actions from QR types
      const availableActions = this._prepareAvailableActions(qrTypes);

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
   * Validate a QR code
   * @param {Object} req - Express request
   * @param {Object} res - Express response
   * @param {Function} next - Express next middleware
   */
  async validateQRCode(req, res, next) {
    try {
      let { qrPayload, intendedAction, locationId } = req.body;

      if (!qrPayload) {
        throw new ApiError(400, "QR payload is required");
      }

      // Process QR payload format
      qrPayload = this._processQRPayloadFormat(qrPayload);

      // Apply rate limiting for validation API
      if (!(await this._checkRateLimit("validate_qr", req.ip))) {
        throw new ApiError(429, "Rate limit exceeded. Try again later.");
      }

      // Decrypt and verify the payload
      const payload = await this._decryptQRPayload(qrPayload);
      const { qrId, eventId, guestId } = payload;

      // Get QR data with tiered caching
      const qrData = await this._getQRData(qrId);

      // Get event config for action validation
      const eventConfig = await this._getEventConfig(eventId);
      const qrTypes = eventConfig.qrTypes || Object.values(DEFAULT_QR_TYPES);

      // Determine which action to take
      const processedAction = this._determineAction(
        intendedAction,
        qrData,
        qrTypes
      );

      // Get the configuration for this action
      const actionConfig = qrTypes.find((t) => t.name === processedAction);
      if (!actionConfig) {
        throw new ApiError(400, `Invalid action: ${processedAction}`);
      }

      // Validate if action is allowed
      this._validateAction(processedAction, actionConfig, qrData);

      // Update QR status in Redis
      const [qrUpdateErr, updatedData] = await this._updateQRStatus(
        qrId,
        qrData,
        processedAction,
        actionConfig
      );

      if (qrUpdateErr) {
        throw new ApiError(500, "Failed to update QR status");
      }

      // Update PostgreSQL and execute other actions in parallel
      const [result] = await Promise.all([
        this._executeQRAction(processedAction, actionConfig, {
          qrId,
          eventId,
          guestId,
          locationId,
        }),
        this._recordAnalytics(eventId, guestId, processedAction, locationId),
        this._updatePostgreSQLStatus(
          qrId,
          updatedData,
          eventId,
          processedAction,
          locationId,
          req
        ),
      ]);

      // Update caches with new status
      this._updateCaches(qrId, updatedData);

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
   * Validate a fallback code
   * @param {Object} req - Express request
   * @param {Object} res - Express response
   * @param {Function} next - Express next middleware
   */
  async validateFallbackCode(req, res, next) {
    try {
      const { eventId, fallbackCode, intendedAction, locationId } = req.body;

      if (!eventId || !fallbackCode) {
        throw new ApiError(400, "Event ID and fallback code are required");
      }

      // Process the fallback code
      const formattedCode = this._processAndFormatFallbackCode(fallbackCode);

      // Apply rate limiting
      if (!(await this._checkRateLimit("validate_fallback", req.ip))) {
        throw new ApiError(429, "Rate limit exceeded. Try again later.");
      }

      // Get QR ID from fallback code
      const qrId = await this._getQRIdFromFallbackCode(eventId, formattedCode);

      // Get QR data
      const qrData = await this._getQRData(qrId);
      const { guestId } = qrData;

      // Determine action and validate
      const eventConfig = await this._getEventConfig(eventId);
      const qrTypes = eventConfig.qrTypes || Object.values(DEFAULT_QR_TYPES);
      const processedAction = this._determineAction(
        intendedAction,
        qrData,
        qrTypes
      );

      // Validate action
      const actionConfig = qrTypes.find((t) => t.name === processedAction);
      if (!actionConfig) {
        throw new ApiError(400, `Invalid action: ${processedAction}`);
      }

      this._validateAction(processedAction, actionConfig, qrData);

      // Update QR status
      const [qrUpdateErr, updatedData] = await this._updateQRStatus(
        qrId,
        qrData,
        processedAction,
        actionConfig
      );

      if (qrUpdateErr) {
        throw new ApiError(500, "Failed to update status");
      }

      // Record analytics and execute action in parallel
      const [result] = await Promise.all([
        this._executeQRAction(processedAction, actionConfig, {
          qrId,
          eventId,
          guestId,
          locationId,
        }),
        this._recordAnalytics(eventId, guestId, processedAction, locationId),
        this._updatePostgreSQLStatus(
          qrId,
          updatedData,
          eventId,
          processedAction,
          locationId,
          req
        ),
      ]);

      // Update caches
      this._updateCaches(qrId, updatedData);

      // Return success response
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
   * Get QR code by ID
   * @param {Object} req - Express request
   * @param {Object} res - Express response
   * @param {Function} next - Express next middleware
   */
  async getQRCodeById(req, res, next) {
    try {
      const { qrId } = req.params;

      if (!qrId) {
        throw new ApiError(400, "QR ID is required");
      }

      // Get QR data from cache or storage
      const parsedData = await this._getQRData(qrId);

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
        this._createSecurePayload(payload, parsedData.eventId),
        this.redis.ttl(`qr:${qrId}`),
      ]);

      // Generate a fresh QR code image
      const qrCodeData = await this._generateQRImage(securePayload);

      // Ensure fallback code exists
      const fallbackCode = await this._ensureFallbackCode(qrId, parsedData);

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
   * Get guest by fallback code
   * @param {Object} req - Express request
   * @param {Object} res - Express response
   * @param {Function} next - Express next middleware
   */
  async getGuestByFallbackCode(req, res, next) {
    try {
      const { eventId, fallbackCode } = req.params;

      if (!eventId || !fallbackCode) {
        throw new ApiError(400, "Event ID and fallback code are required");
      }

      // Process the fallback code
      const formattedCode = this._processAndFormatFallbackCode(fallbackCode);

      // Get QR ID from fallback code
      const qrId = await this._getQRIdFromFallbackCode(eventId, formattedCode);

      // Get QR data
      const parsedData = await this._getQRData(qrId);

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
   * Generate QR codes in batch for multiple guests
   * @param {Object} req - Express request
   * @param {Object} res - Express response
   * @param {Function} next - Express next middleware
   */
  async generateBatchQRCodes(req, res, next) {
    try {
      const { eventId, qrType, coupleName, baseUrl, guests, customOptions } =
        req.body;

      if (!eventId || !guests || !Array.isArray(guests)) {
        throw new ApiError(400, "Event ID and guest array are required");
      }

      // Get event-specific config
      const eventConfig = await this._getEventConfig(eventId);
      const qrTypes = eventConfig.qrTypes || Object.values(DEFAULT_QR_TYPES);

      // Validate if specific type requested
      if (qrType && !qrTypes.some((t) => t.name === qrType)) {
        throw new ApiError(
          400,
          `Invalid QR type. Available: ${qrTypes.map((t) => t.name).join(", ")}`
        );
      }

      // Find the longest expiry for this batch
      const longestExpiry = this._findLongestExpiry(qrTypes);

      // Process in chunks for better memory management
      const results = await this._processBatchInChunks(
        guests,
        eventId,
        qrType,
        qrTypes,
        coupleName,
        baseUrl,
        customOptions,
        longestExpiry
      );

      // Return success response
      res.status(200).json({
        success: true,
        total: guests.length,
        successful: results.successful.length,
        failed: results.failed.length,
        qrCodes: results.successful,
        errors: results.failed,
      });
    } catch (error) {
      next(error);
    }
  }

  // ===== HELPER METHODS =====

  /**
   * Process a QR payload format
   * @param {string|Object} qrPayload - QR payload
   * @returns {string} Processed payload
   * @private
   */
  _processQRPayloadFormat(qrPayload) {
    if (typeof qrPayload === "string") {
      // Remove any surrounding quotes that shouldn't be there
      qrPayload = qrPayload.replace(/^"+|"+$/g, "");

      // Attempt to parse it as JSON to ensure it's valid
      try {
        // Just validate it's valid JSON, but keep it as a string for decryption
        JSON.parse(qrPayload);
      } catch (parseError) {
        console.error("QR payload JSON parse error:", parseError);
        throw new ApiError(400, "Invalid QR payload format: malformed JSON");
      }
    } else if (typeof qrPayload === "object") {
      // If it's already an object, stringify it for the decryption process
      qrPayload = JSON.stringify(qrPayload);
    }

    return qrPayload;
  }

  /**
   * Get valid QR types and validate requested type
   * @param {Object} eventConfig - Event configuration
   * @param {string} qrType - Requested QR type
   * @returns {Array} Array of valid QR types
   * @private
   */
  _getValidQRTypes(eventConfig, qrType) {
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

    return qrTypes;
  }

  /**
   * Process QR types and build status object
   * @param {Array} qrTypes - Array of QR types
   * @returns {Object} Status object and expiresAt date
   * @private
   */
  _processQRTypesAndStatus(qrTypes) {
    // Initialize status tracking
    const status = {};
    let expiresAt = null;

    if (qrTypes && qrTypes.length > 0) {
      for (const type of qrTypes) {
        if (!type || !type.name) continue;

        let expirySeconds = null;

        if (type.expiresAfter) {
          expirySeconds = parseDuration(type.expiresAfter);

          // Track the latest expiry time for the database
          if (expirySeconds) {
            const typeExpiryTime = new Date(Date.now() + expirySeconds * 1000);
            if (!expiresAt || typeExpiryTime > expiresAt) {
              expiresAt = typeExpiryTime;
            }
          }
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

    return { status, expiresAt };
  }

  /**
   * Create a redirect URL if needed
   * @param {Array} qrTypes - Array of QR types
   * @param {string} qrType - Requested QR type
   * @param {string} guestId - Guest ID
   * @param {string} eventId - Event ID
   * @param {string} coupleName - Couple name
   * @param {string} baseUrl - Base URL for redirect
   * @returns {string} Redirect URL or null
   * @private
   */
  _createRedirectUrl(qrTypes, qrType, guestId, eventId, coupleName, baseUrl) {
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
        }${this._interpolateUrl(typeConfig.redirectUrl, { guestId })}`;
      }
    }
    return url;
  }

  /**
   * Store QR data in Redis
   * @param {string} qrId - QR code ID
   * @param {Object} qrData - QR code data
   * @param {string} eventId - Event ID
   * @param {string} guestId - Guest ID
   * @param {number} longestExpiry - Longest expiry time in seconds
   * @returns {Promise} Promise resolving when Redis operations complete
   * @private
   */
  async _storeQRDataInRedis(qrId, qrData, eventId, guestId, longestExpiry) {
    // Check if Redis connection is valid before creating pipeline
    if (!this.redis || typeof this.redis.pipeline !== "function") {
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
    return pipeline.exec();
  }

  /**
   * Store QR data in PostgreSQL
   * @param {string} qrId - QR code ID
   * @param {Object} qrData - QR code data
   * @param {string} eventId - Event ID
   * @param {string} guestId - Guest ID
   * @param {Array} qrTypes - Array of QR types
   * @param {Date} expiresAt - Expiration date
   * @returns {Promise} Promise resolving when PostgreSQL operations complete
   * @private
   */
  async _storeQRDataInPostgreSQL(
    qrId,
    qrData,
    eventId,
    guestId,
    qrTypes,
    expiresAt
  ) {
    // Store in PostgreSQL database - using transaction for data consistency
    return this.db.sequelize.transaction(async (t) => {
      // First verify the event exists in the database
      await dbQueries.findOrCreateEvent(
        this.db,
        eventId,
        `Event ${eventId}`,
        { qrTypes },
        t
      );

      // If guest ID is provided, verify the guest exists
      if (guestId) {
        await dbQueries.findOrCreateGuest(
          this.db,
          guestId,
          eventId,
          `Guest ${guestId}`,
          t
        );
      }

      // Create QR code in database
      await dbQueries.createOrUpdateQRCode(
        this.db,
        {
          qrId,
          eventId,
          guestId: guestId || null,
          qrType: qrData.qrType || null,
          isUniversal: qrData.isUniversal,
          fallbackCode: qrData.fallbackCode,
          status: qrData.status,
          url: qrData.url,
          expiresAt: expiresAt,
        },
        t
      );
    });
  }

  /**
   * Prepare available actions from QR types
   * @param {Array} qrTypes - Array of QR types
   * @returns {Array} Array of available actions
   * @private
   */
  _prepareAvailableActions(qrTypes) {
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
    return availableActions;
  }

  /**
   * Process and format fallback code
   * @param {string} fallbackCode - Raw fallback code
   * @returns {string} Formatted fallback code
   * @private
   */
  _processAndFormatFallbackCode(fallbackCode) {
    // Remove any spaces or dashes for flexibility in input
    const cleanCode = fallbackCode.replace(/[-\s]/g, "").toUpperCase();

    // Re-add the dash for lookup
    return `${cleanCode.substring(0, 3)}-${cleanCode.substring(3, 6)}`;
  }

  /**
   * Check if PostgreSQL is available
   * @returns {boolean} Whether PostgreSQL is available
   * @private
   */
  // _isPostgreSQLAvailable() {
  //   return this.db &&
  //          this.db.sequelize &&
  //          typeof this.db.sequelize.authenticate === 'function' &&
  //          this.db.models;
  // }

  // _isPostgreSQLAvailable() {
  //   console.log('Checking PostgreSQL availability:');
  //   console.log('- this.db exists:', !!this.db);
  //   console.log('- this.db.sequelize exists:', !!(this.db && this.db.sequelize));
  //   console.log('- authenticate method exists:', !!(this.db && this.db.sequelize && typeof this.db.sequelize.authenticate === 'function'));
  //   console.log('- models exist:', !!(this.db && this.db.models));
  //   try {
  //     return (
  //       this.db &&
  //       this.db.sequelize &&
  //       typeof this.db.sequelize.authenticate === 'function' &&
  //       this.db.models &&
  //       Object.keys(this.db.models).length > 0
  //     );
  //   } catch (error) {
  //     console.error('Error checking PostgreSQL availability:', error);
  //     return false;
  //   }
  // }

  _isPostgreSQLAvailable() {
    try {
      const hasDB = !!this.db;
      const hasSequelize = !!(this.db && this.db.sequelize);
      const hasAuthenticate = !!(
        hasSequelize && typeof this.db.sequelize.authenticate === "function"
      );
      const hasModels = !!(this.db && this.db.models);

      console.log("PostgreSQL availability check details:", {
        hasDB,
        hasSequelize,
        hasAuthenticate,
        hasModels,
        modelKeys: hasModels ? Object.keys(this.db.models) : [],
      });

      return hasDB && hasSequelize && hasAuthenticate && hasModels;
    } catch (error) {
      console.error("Error checking PostgreSQL availability:", error);
      return false;
    }
  }

  /**
   * Get QR ID from fallback code
   * @param {string} eventId - Event ID
   * @param {string} formattedCode - Formatted fallback code
   * @returns {Promise<string>} QR ID
   * @private
   */
  async _getQRIdFromFallbackCode(eventId, formattedCode) {
    // Look up the QR ID associated with this fallback code
    const qrId = await this.redis.get(`fallback:${eventId}:${formattedCode}`);

    if (!qrId) {
      // Try to find in PostgreSQL if not in Redis
      try {
        if (this._isPostgreSQLAvailable()) {
          const qrCode = await this.db.models.QRCode.findOne({
            where: {
              eventId,
              fallbackCode: formattedCode,
            },
            attributes: ["qrId"],
          });

          if (qrCode) {
            // Store in Redis for future lookups
            await this.redis.set(
              `fallback:${eventId}:${formattedCode}`,
              qrCode.qrId
            );
            return qrCode.qrId;
          }
        } else {
          console.warn(
            "PostgreSQL not available - skipping database operation"
          );
        }
      } catch (dbError) {
        console.error("Database error looking up fallback code:", dbError);
      }

      throw new ApiError(404, "Invalid or expired fallback code");
    }

    return qrId;
  }

  /**
   * Update PostgreSQL status and record check-in
   * @param {string} qrId - QR code ID
   * @param {Object} updatedData - Updated QR data
   * @param {string} eventId - Event ID
   * @param {string} action - Action performed
   * @param {string} locationId - Location ID
   * @param {Object} req - Express request
   * @returns {Promise} Promise resolving when update is complete
   * @private
   */
  async _updatePostgreSQLStatus(
    qrId,
    updatedData,
    eventId,
    action,
    locationId,
    req
  ) {
    return this.db.sequelize.transaction(async (t) => {
      // Update QR status in PostgreSQL
      if (this._isPostgreSQLAvailable()) {
        const dbQrCode = await this.db.models.QRCode.findByPk(qrId, {
          transaction: t,
        });

        if (dbQrCode) {
          // Update status in the database
          dbQrCode.status = updatedData.status;
          dbQrCode.updatedAt = new Date();
          await dbQrCode.save({ transaction: t });
        } else {
          // If not found, create it (should be rare after the initial implementation period)
          await dbQueries.createOrUpdateQRCode(
            this.db,
            {
              qrId,
              eventId,
              guestId: updatedData.guestId || null,
              qrType: updatedData.qrType || null,
              isUniversal: updatedData.isUniversal || false,
              fallbackCode: updatedData.fallbackCode,
              status: updatedData.status,
              url: updatedData.url,
              expiresAt: null,
            },
            t
          );
        }

        // Record check-in in PostgreSQL
        await dbQueries.recordCheckIn(
          this.db,
          {
            eventId,
            guestId: updatedData.guestId || null,
            qrId,
            locationId: locationId || "default",
            action,
            metadata: {
              userAgent: req.headers ? req.headers["user-agent"] : undefined,
              ipAddress: req.ip,
            },
          },
          t
        );
      } else {
        console.warn("PostgreSQL not available - skipping database operation");
      }
    });
  }

  /**
   * Update caches with new QR data
   * @param {string} qrId - QR code ID
   * @param {Object} updatedData - Updated QR data
   * @private
   */
  _updateCaches(qrId, updatedData) {
    const qrMemCacheKey = `qr:${qrId}`;

    // Update memory cache
    this.memCache.set(qrMemCacheKey, updatedData);

    // Update Redis cache
    this.redis.set(`cache:qr:${qrId}`, JSON.stringify(updatedData), "EX", 5);
  }

  /**
   * Determine action to take for QR code
   * @param {string} intendedAction - Intended action
   * @param {Object} qrData - QR code data
   * @param {Array} qrTypes - Array of QR types
   * @returns {string} Processed action
   * @private
   */
  _determineAction(intendedAction, qrData, qrTypes) {
    let processedAction = intendedAction;

    // If no action specified, determine based on context
    if (!processedAction) {
      processedAction = this._determineDefaultAction(qrData, qrTypes);
    }
    // Check for auto-fallback (e.g., check-in → attendance)
    else {
      processedAction = this._determineFallbackAction(
        processedAction,
        qrData,
        qrTypes
      );
    }

    return processedAction;
  }

  /**
   * Get QR data from cache or storage
   * @param {string} qrId - QR code ID
   * @returns {Promise<Object>} QR data
   * @private
   */
  async _getQRData(qrId) {
    // Try in-memory cache first (fastest)
    const qrMemCacheKey = `qr:${qrId}`;
    let qrData;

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
        // Try to fetch from PostgreSQL if not in Redis
        try {
          const dbQrCode = await dbQueries.findQRCodeById(this.db, qrId);

          if (dbQrCode) {
            // Convert from database model to the expected format
            qrData = {
              qrId: dbQrCode.qrId,
              eventId: dbQrCode.eventId,
              guestId: dbQrCode.guestId,
              qrType: dbQrCode.qrType,
              isUniversal: dbQrCode.isUniversal,
              status: dbQrCode.status,
              url: dbQrCode.url,
              fallbackCode: dbQrCode.fallbackCode,
              createdAt: dbQrCode.createdAt.toISOString(),
            };

            // Update Redis and memory cache
            this.memCache.set(qrMemCacheKey, qrData);
            await this.redis.set(`qr:${qrId}`, JSON.stringify(qrData));
            await this.redis.set(cacheKey, JSON.stringify(qrData), "EX", 5);
            return qrData;
          }
        } catch (dbError) {
          console.error("Database error getting QR data:", dbError);
        }

        // Fetch from main Redis storage as last resort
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

    return qrData;
  }

  /**
   * Generate a short, unique fallback code for a QR code
   * @param {string} qrId - QR code ID
   * @param {string} guestId - Guest ID
   * @param {string} eventId - Event ID
   * @returns {Promise<string>} Fallback code
   * @private
   */
  async _generateFallbackCode(qrId, guestId, eventId) {
    // Characters to use (excluding similar-looking ones like 0/O, 1/I, etc.)
    const CHARS = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";

    // Create a hash of the inputs
    const input = `${qrId}:${
      guestId || ""
    }:${eventId}:${this.masterKey.substring(0, 8)}`;
    const hash = crypto.createHash("sha256").update(input).digest("hex");

    // Use first 4 bytes (8 hex chars) of hash to create a 6-character code
    const hexValue = hash.substring(0, 8);
    const decValue = parseInt(hexValue, 16);

    // Convert to our character set (base-32 encoding with chosen characters)
    let code = "";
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

      if (
        !codeExistsResult ||
        !ttlResult ||
        !Array.isArray(codeExistsResult) ||
        !Array.isArray(ttlResult)
      ) {
        throw new Error("Malformed pipeline results");
      }

      const codeExists = codeExistsResult[1] === 1;
      const ttl = ttlResult[1] > 0 ? ttlResult[1] : null;

      if (codeExists) {
        // Check if the code exists in PostgreSQL
        try {
          if (this._isPostgreSQLAvailable()) {
            const existingCode = await this.db.models.QRCode.findOne({
              where: {
                eventId,
                fallbackCode: formattedCode,
                qrId: { [this.db.Sequelize.Op.ne]: qrId }, // Not this QR code
              },
            });

            if (existingCode) {
              // Very unlikely collision - add a character and try again
              return this._generateFallbackCode(qrId + "1", guestId, eventId);
            }
          } else {
            console.warn(
              "PostgreSQL not available - skipping database operation"
            );
            // Provide fallback behavior if needed
          }
        } catch (dbError) {
          console.error("Database error checking fallback code:", dbError);
        }
      }

      // Now perform all storage operations in a single pipeline
      const storePipeline = this.redis.pipeline();

      // Store the code in a set for the event (for uniqueness checking)
      storePipeline.sadd(`event:${eventId}:fallback_codes`, formattedCode);

      // Create a mapping between the code and the QR ID with expiry if available
      if (ttl) {
        storePipeline.set(
          `fallback:${eventId}:${formattedCode}`,
          qrId,
          "EX",
          ttl
        );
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
   * Ensure a QR code has a fallback code
   * @param {string} qrId - QR code ID
   * @param {Object} parsedData - QR data
   * @returns {Promise<string>} Fallback code
   * @private
   */
  async _ensureFallbackCode(qrId, parsedData) {
    // If fallback code doesn't exist, generate one
    let fallbackCode = parsedData.fallbackCode;
    if (!fallbackCode) {
      fallbackCode = await this._generateFallbackCode(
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
        this.redis.set(`cache:qr:${qrId}`, updatedData, "EX", 5),
      ]);

      // Update memory cache
      this.memCache.set(`qr:${qrId}`, parsedData);

      // Update in PostgreSQL
      try {
        if (this._isPostgreSQLAvailable()) {
          const dbQrCode = await this.db.models.QRCode.findByPk(qrId);
          if (dbQrCode) {
            dbQrCode.fallbackCode = fallbackCode;
            await dbQrCode.save();
          }
        } else {
          console.warn(
            "PostgreSQL not available - skipping database operation"
          );
          // Provide fallback behavior if needed
        }
      } catch (dbError) {
        console.error("Database error updating fallback code:", dbError);
      }
    }

    return fallbackCode;
  }

  /**
   * Process batch of QR codes in chunks
   * @param {Array} guests - Array of guests
   * @param {string} eventId - Event ID
   * @param {string} qrType - QR type
   * @param {Array} qrTypes - Array of QR types
   * @param {string} coupleName - Couple name
   * @param {string} baseUrl - Base URL
   * @param {Object} customOptions - Custom QR options
   * @param {number} longestExpiry - Longest expiry time
   * @returns {Promise<Object>} Results of batch processing
   * @private
   */
  async _processBatchInChunks(
    guests,
    eventId,
    qrType,
    qrTypes,
    coupleName,
    baseUrl,
    customOptions,
    longestExpiry
  ) {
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
          const { status, expiresAt } = this._processQRTypesAndStatus(qrTypes);

          // Create URL if needed for redirect actions
          const url = this._createRedirectUrl(
            qrTypes,
            qrType,
            guest.guestId,
            eventId,
            coupleName,
            baseUrl
          );

          // Generate payload and fallback code in parallel
          const [fallbackCode, securePayload] = await Promise.all([
            this._generateFallbackCode(qrId, guest.guestId, eventId),
            this._createSecurePayload(payload, eventId),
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
          const qrCodeData = await this._generateQRImage(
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

      // If there are successful QR codes in this chunk, store them
      if (chunkSuccessful.length > 0) {
        // Prepare a single pipeline for all Redis operations in this chunk
        const pipeline = this.redis.pipeline();

        // Create a transaction for PostgreSQL operations
        const pgPromise = this.db.sequelize.transaction(async (t) => {
          // Get or create event first
          await dbQueries.findOrCreateEvent(
            this.db,
            eventId,
            `Event ${eventId}`,
            { qrTypes },
            t
          );

          // Process each QR code
          for (const result of chunkSuccessful) {
            // Find or create guest
            await dbQueries.findOrCreateGuest(
              this.db,
              result.guestId,
              eventId,
              result.guestName || `Guest ${result.guestId}`,
              t
            );

            // Create QR code
            await dbQueries.createOrUpdateQRCode(
              this.db,
              {
                qrId: result.qrId,
                eventId,
                guestId: result.guestId,
                qrType: result.qrType !== "universal" ? result.qrType : null,
                isUniversal: result.qrType === "universal",
                fallbackCode: result.fallbackCode,
                status: result.qrData.status,
                url: result.qrData.url,
                expiresAt: result.expiresAt ? new Date(result.expiresAt) : null,
              },
              t
            );
          }
        });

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

        // Execute Redis and PostgreSQL operations in parallel
        await Promise.all([pipeline.exec(), pgPromise]);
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

    return { successful, failed };
  }

  /**
   * Get event-specific configuration
   * @param {string} eventId - Event ID
   * @returns {Promise<Object>} Event configuration
   * @private
   */
  async _getEventConfig(eventId) {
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

    // Try to get from PostgreSQL
    try {
      if (this._isPostgreSQLAvailable()) {
        const event = await this.db.models.Event.findByPk(eventId);
        if (event && event.config) {
          // Update both caches
          this.memCache.set(memCacheKey, event.config, 30);
          await this.redis.set(
            cacheKey,
            JSON.stringify(event.config),
            "EX",
            30
          );
          return event.config;
        }
      } else {
        console.warn("PostgreSQL not available - skipping database operation");
        // Provide fallback behavior if needed
      }
    } catch (dbError) {
      console.error("Database error getting event config:", dbError);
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
   * @param {Array} qrTypes - Array of QR types
   * @returns {number|null} Longest expiry time in seconds
   * @private
   */
  _findLongestExpiry(qrTypes) {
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
   * Generate QR code image
   * @param {string} data - Data to encode
   * @param {Object} options - QR code options
   * @returns {Promise<string>} QR code data URL
   * @private
   */
  async _generateQRImage(data, options = {}) {
    // Create a cache key based on data and options
    const cacheKey = `qr:img:${crypto
      .createHash("md5")
      .update(data + JSON.stringify(options))
      .digest("hex")}`;

    // Check if image is in cache
    if (this.qrImageCache.has(cacheKey)) {
      return this.qrImageCache.get(cacheKey);
    }

    // const defaultOptions = {
    //   errorCorrectionLevel: "H",
    //   type: "image/png",
    //   margin: 1,
    //   width: 300,
    //   color: {
    //     dark: "#000000",
    //     light: "#FFFFFF",
    //   },
    //   ...options,
    // };
    const defaultOptions = {
      errorCorrectionLevel: "H", // Highest error correction
      type: "image/png",
      margin: 1, // Thin margin
      width: 300, // Compact size
      color: {
        dark: "#000000", // Pure black for dark modules
        light: "#FFFFFF", // Pure white background
      },
      scale: 5, // Good resolution
      rendererOpts: {
        quality: 1, // Maximum quality
      },
    };
    // To add a logo or custom design in the center
    const logoOptions = {
      // Optional logo placement
      logo: "/path/to/small/logo.png",
      logoWidth: 50,
      logoHeight: 50,
      logoBackgroundTransparent: true,
    };

    const allOptions = { 
      ...defaultOptions, 
      ...logoOptions, 
      ...options 
    };

    try {
      const qrCodeData = await QRCode.toDataURL(data, allOptions);

      // Cache the generated QR code
      this.qrImageCache.set(cacheKey, qrCodeData);

      return qrCodeData;
    } catch (error) {
      throw new Error(`QR code generation failed: ${error.message}`);
    }
  }

  /**
   * Create a secure, encrypted payload for QR codes
   * @param {Object} payload - Payload data
   * @param {string} eventId - Event ID
   * @returns {Promise<string>} Secure payload
   * @private
   */
  async _createSecurePayload(payload, eventId) {
    // Get event encryption key with memory caching
    const eventKeyCacheKey = `eventKey:${eventId}`;
    let eventKey;

    if (this.memCache.has(eventKeyCacheKey)) {
      eventKey = this.memCache.get(eventKeyCacheKey);
    } else {
      eventKey = await this._getEventEncryptionKey(eventId);
      // Cache for 5 minutes
      this.memCache.set(eventKeyCacheKey, eventKey, 300);
    }

    // Ensure the key is exactly 32 bytes (required for AES-256)
    if (eventKey.length < 32) {
      // Pad the key if needed
      eventKey = eventKey.padEnd(32, "0");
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
    const encrypted = this._encryptData(signedPayload, eventKey);

    // Return the final payload
    return JSON.stringify({
      v: "1", // Version
      d: encrypted, // Encrypted data
      i: payload.qrId, // QR ID for lookups
    });
  }

  /**
   * Decrypt QR payload
   * @param {string} qrPayload - Encrypted QR payload
   * @returns {Promise<Object>} Decrypted payload
   * @private
   */
  async _decryptQRPayload(qrPayload) {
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
      const qrData = await this._getQRData(qrId);

      const { eventId } = qrData;
      if (!eventId) {
        throw new ApiError(500, "Invalid QR data: missing event ID");
      }

      // Get event encryption key with memory caching
      const eventKeyCacheKey = `eventKey:${eventId}`;
      let eventKey;

      if (this.memCache.has(eventKeyCacheKey)) {
        eventKey = this.memCache.get(eventKeyCacheKey);
      } else {
        eventKey = await this._getEventEncryptionKey(eventId);
        // Cache the key
        this.memCache.set(eventKeyCacheKey, eventKey, 300);
      }

      if (!eventKey) {
        throw new ApiError(500, "Could not retrieve encryption key for event");
      }

      // Decrypt the data
      let decrypted;
      try {
        decrypted = this._decryptData(parsedPayload.d, eventKey);
      } catch (error) {
        console.error("Decryption error:", error);

        // If decryption fails with one key, try with master key as fallback
        try {
          decrypted = this._decryptData(
            parsedPayload.d,
            this.masterKey.substring(0, 32)
          );
          console.log("Successfully decrypted with master key fallback");
        } catch (fallbackError) {
          console.error(
            "Master key fallback decryption failed:",
            fallbackError
          );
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
   * @param {string} eventId - Event ID
   * @returns {Promise<string>} Encryption key
   * @private
   */
  async _getEventEncryptionKey(eventId) {
    const keyName = `event:${eventId}:encryption_key`;

    // Check in-memory cache first
    const cacheKey = `eventEncryptionKey:${eventId}`;
    if (this.memCache.has(cacheKey)) {
      return this.memCache.get(cacheKey);
    }

    // Try to get existing key from Redis
    let encryptionKey = await this.redis.get(keyName);

    if (!encryptionKey) {
      // Try to get from PostgreSQL
      try {
        if (this._isPostgreSQLAvailable()) {
          const event = await this.db.models.Event.findByPk(eventId);
          if (event && event.config && event.config.encryptionKey) {
            encryptionKey = event.config.encryptionKey;
          }
        } else {
          console.warn(
            "PostgreSQL not available - skipping database operation"
          );
          // Provide fallback behavior if needed
        }
      } catch (dbError) {
        console.error("Database error getting encryption key:", dbError);
      }

      if (!encryptionKey) {
        // Generate a new key derived from the master key and event ID
        encryptionKey = crypto
          .createHmac("sha256", this.masterKey)
          .update(
            `${eventId}:${Date.now()}:${crypto.randomBytes(8).toString("hex")}`
          )
          .digest("hex")
          .substring(0, 32); // Ensure it's 32 bytes (256 bits)

        // Store it in Redis
        await this.redis.set(keyName, encryptionKey);

        // Store in PostgreSQL too
        try {
          if (this._isPostgreSQLAvailable()) {
            const event = await this.db.models.Event.findByPk(eventId);
            if (event) {
              const config = event.config || {};
              config.encryptionKey = encryptionKey;
              await event.update({ config });
            }
          } else {
            console.warn(
              "PostgreSQL not available - skipping database operation"
            );
            // Provide fallback behavior if needed
          }
        } catch (dbError) {
          console.error("Database error storing encryption key:", dbError);
        }
      }
    }

    // Make sure key is exactly 32 bytes
    if (encryptionKey.length !== 32) {
      if (encryptionKey.length > 32) {
        encryptionKey = encryptionKey.substring(0, 32);
      } else {
        encryptionKey = encryptionKey.padEnd(32, "0");
      }
    }

    // Store in memory cache (5 min TTL)
    this.memCache.set(cacheKey, encryptionKey, 300);

    return encryptionKey;
  }

  /**
   * Encrypt data using an event-specific key
   * @param {Object|string} data - Data to encrypt
   * @param {string} eventKey - Encryption key
   * @returns {Object} Encrypted data
   * @private
   */
  _encryptData(data, eventKey) {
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
        console.warn(
          `Key length incorrect: ${encryptionKey.length} bytes, expected 32`
        );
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
   * @param {Object} encryptedData - Encrypted data
   * @param {string} eventKey - Encryption key
   * @returns {Object} Decrypted data
   * @private
   */
  _decryptData(encryptedData, eventKey) {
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
        console.warn(
          `Decryption key length incorrect: ${encryptionKey.length} bytes, expected 32`
        );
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
   * Determine the default action for a QR code
   * @param {Object} qrData - QR data
   * @param {Array} qrTypes - QR types
   * @returns {string} Default action
   * @private
   */
  _determineDefaultAction(qrData, qrTypes) {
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
   * @param {string} requestedAction - Requested action
   * @param {Object} qrData - QR data
   * @param {Array} qrTypes - QR types
   * @returns {string} Fallback action
   * @private
   */
  _determineFallbackAction(requestedAction, qrData, qrTypes) {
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
   * @param {string} action - Action to validate
   * @param {Object} config - Action configuration
   * @param {Object} qrData - QR data
   * @throws {ApiError} If action is not valid
   * @private
   */
  _validateAction(action, config, qrData) {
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
   * Update QR status atomically with Redis
   * @param {string} qrId - QR ID
   * @param {Object} qrData - QR data
   * @param {string} action - Action
   * @param {Object} actionConfig - Action configuration
   * @returns {Promise<Array>} [error, updatedData]
   * @private
   */
  async _updateQRStatus(qrId, qrData, action, actionConfig) {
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
   * @param {string} action - Action to execute
   * @param {Object} config - Action configuration
   * @param {Object} params - Action parameters
   * @returns {Promise<Object>} Action result
   * @private
   */
  async _executeQRAction(
    action,
    config,
    { qrId, eventId, guestId, locationId }
  ) {
    const timestamp = Date.now();

    switch (config.action) {
      case QR_ACTIONS.REDIRECT:
        // For redirects, return URL
        return {
          redirectUrl: this._interpolateUrl(config.redirectUrl, {
            qrId,
            eventId,
            guestId,
          }),
        };

      case QR_ACTIONS.MARK_ATTENDANCE:
        // Record attendance in both Redis and PostgreSQL
        await this._recordAttendance(eventId, guestId, locationId, timestamp);
        return { message: "Attendance recorded successfully" };

      case QR_ACTIONS.TRACK_MOVEMENT:
        // Record movement in both Redis and PostgreSQL
        const movementId = await this._recordMovement(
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
   * Record attendance in Redis and PostgreSQL
   * @param {string} eventId - Event ID
   * @param {string} guestId - Guest ID
   * @param {string} locationId - Location ID
   * @param {number} timestamp - Timestamp
   * @returns {Promise<void>}
   * @private
   */
  async _recordAttendance(eventId, guestId, locationId, timestamp) {
    // Create a timestamp Date object
    const timestampDate = new Date(timestamp);

    // Record in Redis (for real-time operations)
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
    const redisPromise = pipeline.exec();

    // Record in PostgreSQL (for persistence and reporting)
    const pgPromise = this.db.sequelize.transaction(async (t) => {
      // Ensure location exists
      await dbQueries.findOrCreateLocation(
        this.db,
        eventId,
        locationId || "entrance",
        locationId ? `Location ${locationId}` : "Main Entrance",
        t
      );

      // Create check-in record
      await dbQueries.recordCheckIn(
        this.db,
        {
          eventId,
          guestId,
          locationId: locationId || "entrance",
          action: "check-in",
          timestamp: timestampDate,
        },
        t
      );
    });

    // Execute both operations in parallel
    await Promise.all([redisPromise, pgPromise]);

    // Clear stats cache to ensure fresh data
    this.memCache.del(`event:${eventId}:stats:cached`);
  }

  /**
   * Record movement in Redis and PostgreSQL
   * @param {string} eventId - Event ID
   * @param {string} guestId - Guest ID
   * @param {string} locationId - Location ID
   * @param {number} timestamp - Timestamp
   * @returns {Promise<string>} Movement ID
   * @private
   */
  async _recordMovement(eventId, guestId, locationId, timestamp) {
    if (!locationId) {
      locationId = "unknown";
    }

    const movementId = uuidv4();
    const timestampDate = new Date(timestamp);

    // Redis operations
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

    // Execute Redis commands
    const redisPromise = pipeline.exec();

    // Record in PostgreSQL for permanent storage
    const pgPromise = this.db.sequelize.transaction(async (t) => {
      // Ensure location exists
      await dbQueries.findOrCreateLocation(
        this.db,
        eventId,
        locationId,
        `Location ${locationId}`,
        t
      );

      // Create check-in record
      await dbQueries.recordCheckIn(
        this.db,
        {
          eventId,
          guestId,
          locationId,
          action: "movement",
          metadata: { movementId },
          timestamp: timestampDate,
        },
        t
      );
    });

    // Execute both operations in parallel
    await Promise.all([redisPromise, pgPromise]);

    // Clear stats cache to ensure fresh data
    this.memCache.del(`event:${eventId}:stats:cached`);

    return movementId;
  }

  /**
   * Record analytics data
   * @param {string} eventId - Event ID
   * @param {string} guestId - Guest ID
   * @param {string} action - Action
   * @param {string} locationId - Location ID
   * @returns {Promise<boolean>} Success
   * @private
   */
  async _recordAnalytics(eventId, guestId, action, locationId) {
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
      analyticsPromise.catch((error) => {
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
   * @param {string} action - Action to rate limit
   * @param {string} identifier - Identifier (e.g. IP address)
   * @param {number} limit - Rate limit
   * @param {number} windowSeconds - Window in seconds
   * @returns {Promise<boolean>} Whether rate limit was exceeded
   * @private
   */
  async _checkRateLimit(action, identifier, limit = 100, windowSeconds = 60) {
    // Create a unique key for this rate limit
    const key = `ratelimit:${action}:${identifier}`;

    // Try memory cache first for fastest performance
    const memCacheKey = `${key}:count`;
    let count = this.memCache.get(memCacheKey) || 0;

    if (count === 0) {
      // Check Redis if not in memory cache
      count = (await this.redis.get(key)) || 0;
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
   * @param {string} url - URL template
   * @param {Object} data - Data to interpolate
   * @returns {string} Interpolated URL
   * @private
   */
  _interpolateUrl(url, data) {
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
  /**
   * Constructor
   * @param {Object} redisClient - Redis client
   * @param {Object} db - Database connection
   */
  constructor(redisClient, db) {
    this.redis = redisClient;
    this.db = db;

    // In-memory cache for ultra-hot data
    this.memCache = new NodeCache({ stdTTL: 30, checkperiod: 60 });
  }

  _isPostgreSQLAvailable() {
    return (
      this.db &&
      this.db.sequelize &&
      typeof this.db.sequelize.authenticate === "function"
    );
  }

  /**
   * Configure QR types for an event
   * @param {Object} req - Express request
   * @param {Object} res - Express response
   * @param {Function} next - Express next middleware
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
      const redisPromise = pipeline.exec();

      // Store in PostgreSQL
      const pgPromise = this.db.sequelize.transaction(async (t) => {
        const event = await dbQueries.findOrCreateEvent(
          this.db,
          eventId,
          `Event ${eventId}`,
          { qrTypes: finalTypes },
          t
        );

        if (event) {
          // Make sure we update the config if the event already existed
          const config = { ...(event.config || {}), qrTypes: finalTypes };
          await event.update({ config }, { transaction: t });
        }
      });

      // Execute both operations in parallel
      await Promise.all([redisPromise, pgPromise]);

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
   * @param {Object} req - Express request
   * @param {Object} res - Express response
   * @param {Function} next - Express next middleware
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

      // Try to get from PostgreSQL first
      let config = {};
      try {
        if (this._isPostgreSQLAvailable()) {
          const event = await this.db.models.Event.findByPk(eventId);
          if (event && event.config && event.config.qrTypes) {
            config = event.config;
          }
        } else {
          console.warn(
            "PostgreSQL not available - skipping database operation"
          );
          // Provide fallback behavior if needed
        }
      } catch (dbError) {
        console.error("Database error getting event config:", dbError);
      }

      // If not found in PostgreSQL, try Redis
      if (!config.qrTypes) {
        const redisConfig = await this.redis.get(`event:${eventId}:config`);
        if (redisConfig) {
          config = JSON.parse(redisConfig);
        }
      }

      // Update both caches
      this.memCache.set(memCacheKey, config);
      await this.redis.set(cacheKey, JSON.stringify(config), "EX", 30);

      // Return response
      res.status(200).json({
        qrTypes: config.qrTypes || Object.values(DEFAULT_QR_TYPES),
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get event QR statistics with both Redis and PostgreSQL data
   * @param {Object} req - Express request
   * @param {Object} res - Express response
   * @param {Function} next - Express next middleware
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

      // Use Redis pipelining for real-time stats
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

      // Get historical data from PostgreSQL
      const pgDataPromise = this.db.sequelize.transaction(async (t) => {
        // Get total unique guests who have checked in
        const uniqueGuests = await dbQueries.getUniqueGuestCount(
          this.db,
          eventId,
          t
        );

        // Get check-ins by hour (for historical charts)
        const checkInsByHour = await dbQueries.getCheckInsByHour(
          this.db,
          eventId,
          t
        );

        // Get check-ins by location
        const checkInsByLocation = await dbQueries.getCheckInsByLocation(
          this.db,
          eventId,
          t
        );

        // Get QR codes by type
        const qrCodesByType = await dbQueries.getQRCodesByType(
          this.db,
          eventId,
          t
        );

        return {
          uniqueGuests,
          checkInsByHour,
          checkInsByLocation,
          qrCodesByType,
        };
      });

      // Format QR type counts from Redis
      const formattedTypeCounts = {};
      for (let i = 0; i < qrTypeCounts[1].length; i += 2) {
        formattedTypeCounts[qrTypeCounts[1][i]] = parseInt(
          qrTypeCounts[1][i + 1]
        );
      }

      // Process check-in data efficiently from Redis
      const checkInsByHourRedis = {};
      const checkInsByLocationRedis = {};
      const uniqueGuestsRedis = new Set();

      // Using a more efficient for loop instead of forEach
      const checkIns = recentCheckIns[1] || [];
      for (let i = 0; i < checkIns.length; i++) {
        const data = checkIns[i][1];
        uniqueGuestsRedis.add(data.guestId);

        // Group by hour
        const timestamp = new Date(parseInt(data.timestamp));
        const hourKey = `${timestamp.getFullYear()}-${String(
          timestamp.getMonth() + 1
        ).padStart(2, "0")}-${String(timestamp.getDate()).padStart(
          2,
          "0"
        )} ${String(timestamp.getHours()).padStart(2, "0")}:00`;

        checkInsByHourRedis[hourKey] = (checkInsByHourRedis[hourKey] || 0) + 1;

        // Group by location
        if (data.locationId) {
          checkInsByLocationRedis[data.locationId] =
            (checkInsByLocationRedis[data.locationId] || 0) + 1;
        }
      }

      // Get historical data from PostgreSQL
      const pgData = await pgDataPromise;

      // Get additional historical data
      const [checkInsByDay, topLocations] = await Promise.all([
        dbQueries.getCheckInsByDay(this.db, eventId),
        dbQueries.getTopLocations(this.db, eventId, 5),
      ]);

      // Merge real-time Redis data with historical PostgreSQL data
      const responseData = {
        eventId,
        totalQRCodes: Math.max(
          totalQRCodes[1] || 0,
          await this.db.models.QRCode.count({ where: { eventId } })
        ),
        qrCodesByType: formattedTypeCounts,
        checkInStats: {
          totalCheckIns: Math.max(
            parseInt(eventStats[1]?.checkInsCount || 0),
            await this.db.models.CheckIn.count({
              where: {
                eventId,
                action: "check-in",
              },
            })
          ),
          uniqueGuestsCheckedIn: Math.max(
            uniqueGuestsRedis.size,
            pgData.uniqueGuests
          ),
          // Combine Redis real-time data with historical data
          checkInsByHour: {
            ...Object.fromEntries(
              pgData.checkInsByHour.map((row) => [
                new Date(row.hour).toISOString(),
                row.count,
              ])
            ),
            ...checkInsByHourRedis,
          },
          checkInsByLocation: {
            ...Object.fromEntries(
              pgData.checkInsByLocation.map((row) => [
                row.locationId,
                row.count,
              ])
            ),
            ...checkInsByLocationRedis,
          },
        },
        locationStats: locationData[1] || {},
        // Include historical data
        historicalData: {
          checkInsByDay,
          topLocations,
        },
      };

      // Cache the stats for 30 seconds
      this.memCache.set(statsCacheKey, responseData, 30);

      // Return all stats
      res.status(200).json(responseData);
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
