const BaseRepository = require("./BaseRepository");
const models = require("../models");
const { NotFoundError } = require("../errors");

/**
 * Repository for Event model
 */
class EventRepository extends BaseRepository {
  constructor() {
    super(models.Event);
  }

  /**
   * Find event by slug within the current organization
   * @param {string} slug - Event slug
   * @param {Object} options - Query options
   * @returns {Promise<Object>} Event
   * @throws {NotFoundError} If event not found
   */
  async findBySlug(slug, options = {}) {
    const scopedOptions = this.applyTenantScope({
      ...options,
      where: {
        ...options.where,
        slug,
      },
    });

    const event = await this.model.findOne(scopedOptions);

    if (!event) {
      throw new NotFoundError(`Event with slug "${slug}" not found`);
    }

    return event;
  }

  /**
   * Find event by slug with all related data (for public view)
   * @param {string} slug - Event slug
   * @returns {Promise<Object>} Event with related data
   * @throws {NotFoundError} If event not found
   */
  async findBySlugWithDetails(slug) {
    const event = await this.model.findOne({
      where: { slug },
      include: [
        {
          model: models.Organization,
          as: "organization",
          attributes: ["id", "name", "slug", "isActive"],
        },
        {
          model: models.EventImage,
          as: "images",
        },
        {
          model: models.ScheduleItem,
          as: "scheduleItems",
        },
        {
          model: models.EventSection,
          as: "sections",
          where: { isEnabled: true },
          required: false,
        },
        {
          model: models.FormConfig,
          as: "formConfigs",
          where: { isActive: true },
          required: false,
          limit: 1,
        },
        {
          model: models.Attire,
          as: "attires",
          where: { scheduleItemId: null }, // Only event-level attires
          required: false,
        },
        {
          model: models.RegistryItem,
          as: "registryItems",
          required: false,
        },
      ],
    });

    if (!event) {
      throw new NotFoundError(`Event with slug "${slug}" not found`);
    }

    // Verify organization is active
    if (!event.organization.isActive) {
      throw new NotFoundError(
        `Event with slug "${slug}" belongs to an inactive organization`
      );
    }

    return event;
  }

  /**
   * Update event settings
   * @param {string} id - Event ID
   * @param {Object} settings - Settings to update
   * @param {Object} options - Query options
   * @returns {Promise<Object>} Updated event
   */
  async updateSettings(id, settings, options = {}) {
    const event = await this.findById(id, options);

    // Merge existing settings with new settings
    const updatedSettings = {
      ...(event.settings || {}),
      ...settings,
    };

    return this.update(id, { settings: updatedSettings }, options);
  }

  /**
   * Get all events for the current organization
   * @param {Object} filters - Filters to apply
   * @param {string} filters.status - Filter by status
   * @param {string} filters.visibility - Filter by visibility
   * @param {string} filters.eventType - Filter by event type
   * @param {Object} options - Query options
   * @returns {Promise<Array>} List of events
   */
  async findAllWithFilters(filters = {}, options = {}) {
    const where = {};

    if (filters.status) {
      where.status = filters.status;
    }

    if (filters.visibility) {
      where.visibility = filters.visibility;
    }

    if (filters.eventType) {
      where.eventType = filters.eventType;
    }

    return this.findAll({
      ...options,
      where: {
        ...options.where,
        ...where,
      },
    });
  }

  /**
   * Get event statistics (guest count, RSVP status, etc.)
   * @param {string} id - Event ID
   * @returns {Promise<Object>} Event statistics
   */
  async getEventStatistics(id) {
    const event = await this.findById(id);

    // Count guests
    const totalGuests = await models.Guest.count({
      where: { eventId: id },
    });

    // Count RSVPs by status
    const rsvpStats = await models.RSVP.findAll({
      attributes: [
        "status",
        [models.sequelize.fn("COUNT", models.sequelize.col("id")), "count"],
      ],
      where: { eventId: id },
      group: ["status"],
    });

    // Format RSVP stats
    const rsvpCounts = {
      attending: 0,
      notAttending: 0,
      pending: 0,
      total: 0,
    };

    rsvpStats.forEach((stat) => {
      const status = stat.status;
      const count = parseInt(stat.get("count"), 10);

      rsvpCounts.total += count;

      if (status === "attending") {
        rsvpCounts.attending += count;
      } else if (status === "not_attending") {
        rsvpCounts.notAttending += count;
      } else if (status === "pending") {
        rsvpCounts.pending += count;
      }
    });

    // Plus-one counts
    const plusOneCounts =
      (await models.RSVP.sum("plusOneCount", {
        where: {
          eventId: id,
          status: "attending",
        },
      })) || 0;

    return {
      event: {
        id: event.id,
        title: event.title,
        status: event.status,
      },
      guests: {
        total: totalGuests,
      },
      rsvp: rsvpCounts,
      attendees: {
        confirmed: rsvpCounts.attending,
        plusOnes: plusOneCounts,
        total: rsvpCounts.attending + plusOneCounts,
      },
    };
  }

  /**
   * Find and count all events with filters
   * @param {Object} filters - Filters to apply
   * @param {Object} options - Query options including pagination
   * @returns {Promise<Object>} Object with count and rows properties
   */
  async findAndCountAll(filters = {}, options = {}) {
    const where = {};

    if (filters.status) {
      where.status = filters.status;
    }

    if (filters.visibility) {
      where.visibility = filters.visibility;
    }

    if (filters.eventType) {
      where.eventType = filters.eventType;
    }

    const findOptions = {
      ...options,
      where: {
        ...options.where,
        ...where,
      },
    };

    return this.model.findAndCountAll(this.applyTenantScope(findOptions));
  }
}

// module.exports = new EventRepository();
const eventRepository = new EventRepository();
module.exports = eventRepository;
module.exports.EventRepository = EventRepository;
