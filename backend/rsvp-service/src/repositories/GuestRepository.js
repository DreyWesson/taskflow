const BaseRepository = require('./BaseRepository');
const models = require('../models');
const { sequelize } = models;
const { NotFoundError, ConflictError } = require('../errors');
const { Op } = require('sequelize');
const crypto = require('crypto');
const requestContext = require('../utils/RequestContext');

/**
 * Repository for Guest model
 */
class GuestRepository extends BaseRepository {
  constructor() {
    // Note: Guests are scoped by eventId rather than organizationId
    super(models.Guest, { tenantField: 'eventId', tenantRequired: true });
  }
  
  /**
   * Override getTenantId to use eventId from context
   * @returns {string} Event ID
   */
  getTenantId() {
    return requestContext.getEventId();
  }

  /**
   * Find guest by invitation code
   * @param {string} invitationCode - Invitation code
   * @param {Object} options - Query options
   * @returns {Promise<Object>} Guest
   * @throws {NotFoundError} If guest not found
   */
  async findByInvitationCode(invitationCode, options = {}) {
    const scopedOptions = this.applyTenantScope({
      ...options,
      where: {
        ...options.where,
        invitationCode
      }
    });

    const guest = await this.model.findOne(scopedOptions);

    if (!guest) {
      throw new NotFoundError(`Guest with invitation code "${invitationCode}" not found`);
    }

    return guest;
  }

  /**
   * Find guest by email
   * @param {string} email - Guest email
   * @param {Object} options - Query options
   * @returns {Promise<Object>} Guest or null if not found
   */
  async findByEmail(email, options = {}) {
    const scopedOptions = this.applyTenantScope({
      ...options,
      where: {
        ...options.where,
        email
      }
    });

    return this.model.findOne(scopedOptions);
  }

  /**
   * Create a new guest with auto-generated invitation code
   * @param {Object} data - Guest data
   * @param {Object} options - Create options
   * @returns {Promise<Object>} Created guest
   */
  async create(data, options = {}) {
    // Generate unique invitation code if not provided
    if (!data.invitationCode) {
      data.invitationCode = await this.generateUniqueInvitationCode();
    }
    
    // Check for duplicate email
    if (data.email) {
      const existingGuest = await this.findByEmail(data.email);
      if (existingGuest) {
        throw new ConflictError(`Guest with email "${data.email}" already exists`);
      }
    }
    
    return super.create(data, options);
  }

  /**
   * Generate a unique invitation code
   * @returns {Promise<string>} Unique invitation code
   */
  async generateUniqueInvitationCode() {
    const eventId = this.getTenantId();
    let isUnique = false;
    let code;
    
    while (!isUnique) {
      // Generate a 6-character alphanumeric code
      code = crypto.randomBytes(3).toString('hex').toUpperCase();
      
      // Check if code already exists for this event
      const existingGuest = await this.model.findOne({
        where: {
          eventId,
          invitationCode: code
        }
      });
      
      if (!existingGuest) {
        isUnique = true;
      }
    }
    
    return code;
  }

  /**
   * Find guests with filters
   * @param {Object} filters - Filters to apply
   * @param {string} filters.name - Filter by name (partial match)
   * @param {string} filters.email - Filter by email (partial match)
   * @param {string} filters.group - Filter by group
   * @param {string} filters.table - Filter by table
   * @param {string} filters.relationshipCategory - Filter by relationship category
   * @param {Object} options - Query options
   * @returns {Promise<Array>} List of guests
   */
  async findAllWithFilters(filters = {}, options = {}) {
    const where = {};
    
    if (filters.name) {
      where[Op.or] = [
        { firstName: { [Op.iLike]: `%${filters.name}%` } },
        { lastName: { [Op.iLike]: `%${filters.name}%` } },
        { fullName: { [Op.iLike]: `%${filters.name}%` } }
      ];
    }
    
    if (filters.email) {
      where.email = { [Op.iLike]: `%${filters.email}%` };
    }
    
    if (filters.group) {
      where.group = filters.group;
    }
    
    if (filters.table) {
      where.table = filters.table;
    }
    
    if (filters.relationshipCategory) {
      where.relationshipCategory = filters.relationshipCategory;
    }
    
    return this.findAll({
      ...options,
      where: {
        ...options.where,
        ...where
      }
    });
  }

  /**
   * Find primary guests (not plus-ones)
   * @param {Object} options - Query options
   * @returns {Promise<Array>} List of primary guests
   */
  async findPrimaryGuests(options = {}) {
    return this.findAll({
      ...options,
      where: {
        ...options.where,
        type: 'primary',
        primaryGuestId: null
      }
    });
  }

  /**
   * Find plus-ones for a primary guest
   * @param {string} primaryGuestId - Primary guest ID
   * @param {Object} options - Query options
   * @returns {Promise<Array>} List of plus-one guests
   */
  async findPlusOnes(primaryGuestId, options = {}) {
    return this.findAll({
      ...options,
      where: {
        ...options.where,
        primaryGuestId
      }
    });
  }

  /**
   * Get guest statistics
   * @returns {Promise<Object>} Guest statistics
   */
  async getGuestStatistics() {
    const eventId = this.getTenantId();
    
    // Count total guests
    const totalGuests = await this.count();
    
    // Count guests by relationship category
    const relationshipStats = await this.model.findAll({
      attributes: [
        'relationshipCategory',
        [sequelize.fn('COUNT', sequelize.col('id')), 'count']
      ],
      where: { eventId },
      group: ['relationshipCategory']
    });
    
    // Count guests by invitation status
    const invitationStats = await this.model.findAll({
      attributes: [
        'invitationStatus',
        [sequelize.fn('COUNT', sequelize.col('id')), 'count']
      ],
      where: { eventId },
      group: ['invitationStatus']
    });
    
    // Format relationship stats
    const relationshipCounts = {};
    relationshipStats.forEach(stat => {
      const category = stat.relationshipCategory || 'Uncategorized';
      const count = parseInt(stat.get('count'), 10);
      relationshipCounts[category] = count;
    });
    
    // Format invitation stats
    const invitationCounts = {
      sent: 0,
      not_sent: 0,
      delivered: 0,
      failed: 0
    };
    
    invitationStats.forEach(stat => {
      const status = stat.invitationStatus || 'not_sent';
      const count = parseInt(stat.get('count'), 10);
      invitationCounts[status] = count;
    });
    
    return {
      total: totalGuests,
      byRelationship: relationshipCounts,
      byInvitationStatus: invitationCounts
    };
  }
}

// module.exports = new GuestRepository();
const guestRepository = new GuestRepository();
module.exports = guestRepository;
module.exports.GuestRepository = GuestRepository;