const BaseService = require("./BaseService");
const { eventRepository } = require("../repositories");
const Joi = require("joi");
const slugify = require("slugify");
const { ConflictError } = require("../errors");
const requestContext = require("../utils/RequestContext");

/**
 * Service for Event functionality
 */
class EventService extends BaseService {
  constructor(eventRepository) {
    super(eventRepository);
  }

  /**
   * Create a new event
   * @param {Object} data - Event data
   * @returns {Promise<Object>} Created event
   */
  async create(data) {
    const validatedData = this.validate(data, this.createSchema);

    // Generate slug if not provided
    if (!validatedData.slug) {
      validatedData.slug = this.generateSlug(validatedData.title);
    }

    // Verify slug uniqueness
    const existingEvent = await this.repository.findOne({
      where: { slug: validatedData.slug },
    });

    if (existingEvent) {
      throw new ConflictError(
        `Event with slug "${validatedData.slug}" already exists`
      );
    }

    return this.repository.create(validatedData);
  }

  /**
   * Update an event
   * @param {string} id - Event ID
   * @param {Object} data - Event data
   * @returns {Promise<Object>} Updated event
   */
  async update(id, data) {
    const validatedData = this.validate(data, this.updateSchema);

    // Check slug uniqueness if slug is being updated
    if (validatedData.slug) {
      const existingEvent = await this.repository.findOne({
        where: {
          slug: validatedData.slug,
          id: { [models.Sequelize.Op.ne]: id },
        },
      });

      if (existingEvent) {
        throw new ConflictError(
          `Event with slug "${validatedData.slug}" already exists`
        );
      }
    }

    return this.repository.update(id, validatedData);
  }

  /**
   * Update event settings
   * @param {string} id - Event ID
   * @param {Object} settings - Settings to update
   * @returns {Promise<Object>} Updated event
   */
  async updateSettings(id, settings) {
    const validatedSettings = this.validate(settings, this.settingsSchema);
    return this.repository.updateSettings(id, validatedSettings);
  }

  /**
   * Find event by slug
   * @param {string} slug - Event slug
   * @returns {Promise<Object>} Found event
   */
  async findBySlug(slug) {
    return this.repository.findBySlug(slug);
  }

  /**
   * Find event by slug with all related data (for public view)
   * @param {string} slug - Event slug
   * @returns {Promise<Object>} Event with related data
   */
  async findBySlugWithDetails(slug) {
    return this.repository.findBySlugWithDetails(slug);
  }

  /**
   * Get all events with filters
   * @param {Object} filters - Filters to apply
   * @returns {Promise<Array>} List of events
   */
  async findAllWithFilters(filters = {}) {
    return this.repository.findAllWithFilters(filters);
  }

  /**
   * Get event statistics
   * @param {string} id - Event ID
   * @returns {Promise<Object>} Event statistics
   */
  async getEventStatistics(id) {
    return this.repository.getEventStatistics(id);
  }

  /**
   * Publish an event
   * @param {string} id - Event ID
   * @returns {Promise<Object>} Updated event
   */
  async publishEvent(id) {
    return this.repository.update(id, { status: "published" });
  }

  /**
   * Unpublish an event
   * @param {string} id - Event ID
   * @returns {Promise<Object>} Updated event
   */
  async unpublishEvent(id) {
    return this.repository.update(id, { status: "draft" });
  }

  /**
   * Archive an event
   * @param {string} id - Event ID
   * @returns {Promise<Object>} Updated event
   */
  async archiveEvent(id) {
    return this.repository.update(id, { status: "archived" });
  }

  /**
   * Generate a slug from the event title
   * @param {string} title - Event title
   * @returns {string} Generated slug
   */
  generateSlug(title) {
    return slugify(title, {
      lower: true,
      strict: true,
      trim: true,
    });
  }

  /**
   * Joi schema for creating an event
   */
  get createSchema() {
    return Joi.object({
      title: Joi.string().required().max(100),
      slug: Joi.string()
        .pattern(/^[a-z0-9-]+$/)
        .max(50),
      eventType: Joi.string().required(),
      description: Joi.string().allow(null, ""),
      location: Joi.object({
        name: Joi.string().allow(null, ""),
        address: Joi.string().allow(null, ""),
        coordinates: Joi.object({
          latitude: Joi.number(),
          longitude: Joi.number(),
        }).allow(null),
      }).allow(null),
      themeColor: Joi.string()
        .regex(/^#[0-9A-F]{6}$/i)
        .allow(null, ""),
      accentColor: Joi.string()
        .regex(/^#[0-9A-F]{6}$/i)
        .allow(null, ""),
      fontFamily: Joi.string().allow(null, ""),
      startDate: Joi.date().iso().required(),
      endDate: Joi.date().iso().min(Joi.ref("startDate")),
      timezone: Joi.string().default("UTC"),
      rsvpDeadline: Joi.date().iso(),
      settings: Joi.object().default({}),
      status: Joi.string()
        .valid("draft", "published", "archived")
        .default("draft"),
      visibility: Joi.string()
        .valid("public", "private", "password-protected")
        .default("private"),
    });
  }

  /**
   * Joi schema for updating an event
   */
  get updateSchema() {
    return Joi.object({
      title: Joi.string().max(100),
      slug: Joi.string()
        .pattern(/^[a-z0-9-]+$/)
        .max(50),
      eventType: Joi.string(),
      description: Joi.string().allow(null, ""),
      location: Joi.object({
        name: Joi.string().allow(null, ""),
        address: Joi.string().allow(null, ""),
        coordinates: Joi.object({
          latitude: Joi.number(),
          longitude: Joi.number(),
        }).allow(null),
      }).allow(null),
      themeColor: Joi.string()
        .regex(/^#[0-9A-F]{6}$/i)
        .allow(null, ""),
      accentColor: Joi.string()
        .regex(/^#[0-9A-F]{6}$/i)
        .allow(null, ""),
      fontFamily: Joi.string().allow(null, ""),
      startDate: Joi.date().iso(),
      endDate: Joi.date().iso().min(Joi.ref("startDate")),
      timezone: Joi.string(),
      rsvpDeadline: Joi.date().iso(),
      status: Joi.string().valid("draft", "published", "archived"),
      visibility: Joi.string().valid("public", "private", "password-protected"),
    });
  }

  /**
   * Joi schema for updating event settings
   */
  get settingsSchema() {
    return Joi.object({
      allowPlusOnes: Joi.boolean(),
      maxPlusOnesPerGuest: Joi.number().integer().min(0),
      collectMealPreferences: Joi.boolean(),
      collectDietaryRestrictions: Joi.boolean(),
      collectSongRequests: Joi.boolean(),
      passwordProtection: Joi.object({
        enabled: Joi.boolean(),
        password: Joi.string(),
      }),
      customQuestions: Joi.array().items(
        Joi.object({
          id: Joi.string().required(),
          type: Joi.string().required(),
          label: Joi.string().required(),
          required: Joi.boolean().default(false),
          options: Joi.array().items(Joi.string()),
        })
      ),
      emailSettings: Joi.object({
        sendThankYou: Joi.boolean(),
        sendReminders: Joi.boolean(),
        reminderDays: Joi.number().integer().min(1),
      }),
    }).min(1);
  }

  /**
   * Find and count all events with filters
   * @param {Object} filters - Filters to apply
   * @param {Object} options - Query options including pagination
   * @returns {Promise<Object>} Object with count and rows properties
   */
  async findAndCountAllWithFilters(filters = {}, options = {}) {
    return this.repository.findAndCountAll(filters, options);
  }
}

// module.exports = new EventService(eventRepository);
module.exports = EventService;
