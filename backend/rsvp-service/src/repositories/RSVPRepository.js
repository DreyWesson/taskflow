// const BaseRepository = require('./BaseRepository');
// const models = require('../models');
// const { NotFoundError } = require('../errors');
// const requestContext = require('../utils/RequestContext');

// /**
//  * Repository for RSVP model
//  */
// class RSVPRepository extends BaseRepository {
//   constructor() {
//     // Note: RSVPs are scoped by eventId rather than organizationId
//     super(models.RSVP, { tenantField: 'eventId', tenantRequired: true });
//   }

//   /**
//    * Override getTenantId to use eventId from context
//    * @returns {string} Event ID
//    */
//   getTenantId() {
//     return requestContext.getEventId();
//   }

//   /**
//    * Find RSVP by guest ID
//    * @param {string} guestId - Guest ID
//    * @param {Object} options - Query options
//    * @returns {Promise<Object>} RSVP or null if not found
//    */
//   async findByGuestId(guestId, options = {}) {
//     const scopedOptions = this.applyTenantScope({
//       ...options,
//       where: {
//         ...options.where,
//         guestId
//       }
//     });

//     return this.model.findOne(scopedOptions);
//   }

//   /**
//    * Create or update RSVP for a guest
//    * @param {string} guestId - Guest ID
//    * @param {Object} data - RSVP data
//    * @param {Object} options - Query options
//    * @returns {Promise<Object>} Created or updated RSVP
//    */
//   async createOrUpdate(guestId, data, options = {}) {
//     const eventId = this.getTenantId();
    
//     // Find existing RSVP
//     const existingRSVP = await this.findByGuestId(guestId, options);
    
//     if (existingRSVP) {
//       // Update existing RSVP
//       return this.update(existingRSVP.id, {
//         ...data,
//         responseDate: new Date()
//       }, options);
//     } else {
//       // Create new RSVP
//       return this.create({
//         ...data,
//         guestId,
//         eventId,
//         responseDate: new Date()
//       }, options);
//     }
//   }

//   /**
//    * Get RSVPs by status
//    * @param {string} status - RSVP status
//    * @param {Object} options - Query options
//    * @returns {Promise<Array>} List of RSVPs
//    */
//   async findByStatus(status, options = {}) {
//     return this.findAll({
//       ...options,
//       where: {
//         ...options.where,
//         status
//       }
//     });
//   }

//   /**
//    * Get RSVPs with guest information
//    * @param {Object} filters - Filters to apply
//    * @param {string} filters.status - Filter by RSVP status
//    * @param {string} filters.guestName - Filter by guest name
//    * @param {string} filters.scheduleItemId - Filter by schedule item
//    * @param {Object} options - Query options
//    * @returns {Promise<Array>} List of RSVPs with guest information
//    */
//   async findAllWithGuestInfo(filters = {}, options = {}) {
//     const eventId = this.getTenantId();
//     const where = { eventId };
//     const guestWhere = {};
    
//     if (filters.status) {
//       where.status = filters.status;
//     }
    
//     if (filters.scheduleItemId) {
//       where.scheduleItems = {
//         [models.Sequelize.Op.contains]: [{
//           id: filters.scheduleItemId,
//           attending: true
//         }]
//       };
//     }
    
//     if (filters.guestName) {
//       guestWhere[models.Sequelize.Op.or] = [
//         { firstName: { [models.Sequelize.Op.iLike]: `%${filters.guestName}%` } },
//         { lastName: { [models.Sequelize.Op.iLike]: `%${filters.guestName}%` } },
//         { fullName: { [models.Sequelize.Op.iLike]: `%${filters.guestName}%` } }
//       ];
//     }
    
//     return this.model.findAll({
//       ...options,
//       where: {
//         ...options.where,
//         ...where
//       },
//       include: [{
//         model: models.Guest,
//         as: 'guest',
//         where: guestWhere,
//         required: true
//       }]
//     });
//   }

//   /**
//    * Get RSVP statistics
//    * @returns {Promise<Object>} RSVP statistics
//    */
//   async getRSVPStatistics() {
//     const eventId = this.getTenantId();
    
//     // Count RSVPs by status
//     const statusStats = await this.model.findAll({
//       attributes: [
//         'status',
//         [models.sequelize.fn('COUNT', models.sequelize.col('id')), 'count'],
//         [models.sequelize.fn('SUM', models.sequelize.col('plusOneCount')), 'plusOneTotal']
//       ],
//       where: { eventId },
//       group: ['status']
//     });
    
//     // Format status stats
//     const statusCounts = {
//       attending: { count: 0, plusOnes: 0 },
//       not_attending: { count: 0, plusOnes: 0 },
//       pending: { count: 0, plusOnes: 0 }
//     };
    
//     statusStats.forEach(stat => {
//       const status = stat.status;
//       const count = parseInt(stat.get('count'), 10);
//       const plusOnes = parseInt(stat.get('plusOneTotal') || 0, 10);
      
//       if (statusCounts[status]) {
//         statusCounts[status].count = count;
//         statusCounts[status].plusOnes = plusOnes;
//       }
//     });
    
//     // Count dietary restrictions
//     const dietaryStats = await this.model.findAll({
//       attributes: [
//         [models.sequelize.literal(`jsonb_array_elements_text("dietaryRestrictions")`), 'restriction'],
//         [models.sequelize.fn('COUNT', models.sequelize.col('id')), 'count']
//       ],
//       where: { 
//         eventId,
//         status: 'attending',
//         dietaryRestrictions: { [models.Sequelize.Op.ne]: null }
//       },
//       group: [models.sequelize.literal(`jsonb_array_elements_text("dietaryRestrictions")`)],
//       raw: true
//     });
    
//     // Format dietary stats
//     const dietaryRestrictions = {};
//     dietaryStats.forEach(stat => {
//       const restriction = stat.restriction;
//       const count = parseInt(stat.count, 10);
//       dietaryRestrictions[restriction] = count;
//     });
    
//     return {
//       byStatus: statusCounts,
//       totalAttending: statusCounts.attending.count + statusCounts.attending.plusOnes,
//       totalResponded: statusCounts.attending.count + statusCounts.not_attending.count,
//       dietaryRestrictions
//     };
//   }
// }

// module.exports = new RSVPRepository();

// src/repositories/rsvpRepository.js
const BaseRepository = require('./BaseRepository');
const models = require('../models');
const { NotFoundError } = require('../errors');
const requestContext = require('../utils/RequestContext');
const { Op } = require('sequelize');

/**
 * Repository for RSVP model
 */
class RSVPRepository extends BaseRepository {
  constructor() {
    // Note: RSVPs are scoped by eventId rather than organizationId
    super(models.RSVP, { tenantField: 'eventId', tenantRequired: true });
  }

  /**
   * Override getTenantId to use eventId from context
   * @returns {string} Event ID
   */
  getTenantId() {
    return requestContext.getEventId();
  }

  /**
   * Find RSVP by guest ID
   * @param {string} guestId - Guest ID
   * @param {Object} options - Query options
   * @returns {Promise<Object>} RSVP or null if not found
   */
  async findByGuestId(guestId, options = {}) {
    const scopedOptions = this.applyTenantScope({
      ...options,
      where: {
        ...options.where,
        guestId
      }
    });

    return this.model.findOne(scopedOptions);
  }

  /**
   * Create or update RSVP for a guest
   * @param {string} guestId - Guest ID
   * @param {Object} data - RSVP data
   * @param {Object} options - Query options
   * @returns {Promise<Object>} Created or updated RSVP
   */
  async createOrUpdate(guestId, data, options = {}) {
    const eventId = this.getTenantId();
    
    // Find existing RSVP
    const existingRSVP = await this.findByGuestId(guestId, options);
    
    if (existingRSVP) {
      // Update existing RSVP
      return this.update(existingRSVP.id, {
        ...data,
        responseDate: new Date()
      }, options);
    } else {
      // Create new RSVP
      return this.create({
        ...data,
        guestId,
        eventId,
        responseDate: new Date()
      }, options);
    }
  }

  /**
   * Get RSVPs by status
   * @param {string} status - RSVP status
   * @param {Object} options - Query options
   * @returns {Promise<Array>} List of RSVPs
   */
  async findByStatus(status, options = {}) {
    return this.findAll({
      ...options,
      where: {
        ...options.where,
        status
      }
    });
  }

  /**
   * Get RSVPs with guest information
   * @param {Object} filters - Filters to apply
   * @param {string} filters.status - Filter by RSVP status
   * @param {string} filters.guestName - Filter by guest name
   * @param {string} filters.scheduleItemId - Filter by schedule item
   * @param {Object} options - Query options
   * @returns {Promise<Array>} List of RSVPs with guest information
   */
  async findAllWithGuestInfo(filters = {}, options = {}) {
    const eventId = this.getTenantId();
    const where = { eventId };
    const guestWhere = {};
    
    if (filters.status) {
      where.status = filters.status;
    }
    
    if (filters.scheduleItemId) {
      where.scheduleItems = {
        [Op.contains]: [{
          id: filters.scheduleItemId,
          attending: true
        }]
      };
    }
    
    if (filters.guestName) {
      guestWhere[Op.or] = [
        { firstName: { [Op.iLike]: `%${filters.guestName}%` } },
        { lastName: { [Op.iLike]: `%${filters.guestName}%` } },
        { fullName: { [Op.iLike]: `%${filters.guestName}%` } }
      ];
    }
    
    return this.model.findAll({
      ...options,
      where: {
        ...options.where,
        ...where
      },
      include: [{
        model: models.Guest,
        as: 'guest',
        where: guestWhere,
        required: true
      }]
    });
  }

  /**
   * Find and count RSVPs with guest information (for pagination)
   * @param {Object} filters - Filters to apply
   * @param {Object} options - Query options (limit, offset)
   * @returns {Promise<Object>} Object with rows and count
   */
  async findAndCountAllWithGuestInfo(filters = {}, options = {}) {
    const eventId = this.getTenantId();
    const where = { eventId };
    const guestWhere = {};
    
    if (filters.status) {
      where.status = filters.status;
    }
    
    if (filters.scheduleItemId) {
      where.scheduleItems = {
        [Op.contains]: [{
          id: filters.scheduleItemId,
          attending: true
        }]
      };
    }
    
    if (filters.guestName) {
      guestWhere[Op.or] = [
        { firstName: { [Op.iLike]: `%${filters.guestName}%` } },
        { lastName: { [Op.iLike]: `%${filters.guestName}%` } },
        { fullName: { [Op.iLike]: `%${filters.guestName}%` } }
      ];
    }
    
    // Handle sorting
    const order = [];
    if (filters.sort) {
      const direction = filters.order === 'desc' ? 'DESC' : 'ASC';
      order.push([filters.sort, direction]);
    } else {
      // Default sorting by response date
      order.push(['responseDate', 'DESC']);
    }
    
    return this.model.findAndCountAll({
      ...options,
      where: {
        ...options.where,
        ...where
      },
      include: [{
        model: models.Guest,
        as: 'guest',
        where: guestWhere,
        required: true
      }],
      order,
      distinct: true
    });
  }

  /**
   * Get RSVP statistics
   * @returns {Promise<Object>} RSVP statistics
   */
  async getRSVPStatistics() {
    const eventId = this.getTenantId();
    
    // Count RSVPs by status
    const statusStats = await this.model.findAll({
      attributes: [
        'status',
        [models.sequelize.fn('COUNT', models.sequelize.col('id')), 'count'],
        [models.sequelize.fn('SUM', models.sequelize.col('plusOneCount')), 'plusOneTotal']
      ],
      where: { eventId },
      group: ['status']
    });
    
    // Format status stats
    const statusCounts = {
      attending: { count: 0, plusOnes: 0 },
      not_attending: { count: 0, plusOnes: 0 },
      pending: { count: 0, plusOnes: 0 },
      maybe: { count: 0, plusOnes: 0 }
    };
    
    statusStats.forEach(stat => {
      const status = stat.status;
      const count = parseInt(stat.get('count'), 10);
      const plusOnes = parseInt(stat.get('plusOneTotal') || 0, 10);
      
      if (statusCounts[status]) {
        statusCounts[status].count = count;
        statusCounts[status].plusOnes = plusOnes;
      }
    });
    
    // Count dietary restrictions
    const dietaryStats = await this.model.findAll({
      attributes: [
        [models.sequelize.literal(`jsonb_array_elements_text("dietaryRestrictions")`), 'restriction'],
        [models.sequelize.fn('COUNT', models.sequelize.col('id')), 'count']
      ],
      where: { 
        eventId,
        status: 'attending',
        dietaryRestrictions: { [Op.ne]: null }
      },
      group: [models.sequelize.literal(`jsonb_array_elements_text("dietaryRestrictions")`)],
      raw: true
    });
    
    // Format dietary stats
    const dietaryRestrictions = {};
    dietaryStats.forEach(stat => {
      const restriction = stat.restriction;
      const count = parseInt(stat.count, 10);
      dietaryRestrictions[restriction] = count;
    });
    
    // Get total guest count for the event
    const totalGuests = await models.Guest.count({
      where: { eventId }
    });
    
    return {
      byStatus: statusCounts,
      totalAttending: statusCounts.attending.count + statusCounts.attending.plusOnes,
      totalResponded: statusCounts.attending.count + statusCounts.not_attending.count + statusCounts.maybe.count,
      totalGuests,
      responseRate: totalGuests > 0 ? 
        Math.round((statusCounts.attending.count + statusCounts.not_attending.count + statusCounts.maybe.count) / totalGuests * 100) : 
        0,
      dietaryRestrictions
    };
  }
}

module.exports = new RSVPRepository();