// const BaseService = require('./BaseService');
// const { guestRepository } = require('../repositories');
// const Joi = require('joi');
// const { NotFoundError } = require('../errors');

// /**
//  * Service for Guest functionality
//  */
// class GuestService extends BaseService {
//   constructor() {
//     super(guestRepository);
//   }

//   /**
//    * Create a new guest
//    * @param {Object} data - Guest data
//    * @returns {Promise<Object>} Created guest
//    */
//   async create(data) {
//     const validatedData = this.validate(data, this.createSchema);
    
//     // Generate full name if not provided
//     if (!validatedData.fullName && validatedData.firstName && validatedData.lastName) {
//       validatedData.fullName = `${validatedData.firstName} ${validatedData.lastName}`;
//     }
    
//     return this.repository.create(validatedData);
//   }

//   /**
//    * Update a guest
//    * @param {string} id - Guest ID
//    * @param {Object} data - Guest data
//    * @returns {Promise<Object>} Updated guest
//    */
//   async update(id, data) {
//     const validatedData = this.validate(data, this.updateSchema);
    
//     // Update full name if first or last name is changing
//     if ((validatedData.firstName || validatedData.lastName) && !validatedData.fullName) {
//       const guest = await this.repository.findById(id);
//       const firstName = validatedData.firstName || guest.firstName;
//       const lastName = validatedData.lastName || guest.lastName;
      
//       if (firstName && lastName) {
//         validatedData.fullName = `${firstName} ${lastName}`;
//       }
//     }
    
//     return this.repository.update(id, validatedData);
//   }

//   /**
//    * Find guest by invitation code
//    * @param {string} invitationCode - Invitation code
//    * @returns {Promise<Object>} Found guest
//    */
//   async findByInvitationCode(invitationCode) {
//     return this.repository.findByInvitationCode(invitationCode);
//   }

//   /**
//    * Find guests with filters
//    * @param {Object} filters - Filters to apply
//    * @returns {Promise<Array>} List of guests
//    */
//   async findAllWithFilters(filters = {}) {
//     return this.repository.findAllWithFilters(filters);
//   }

//   /**
//    * Find primary guests (not plus-ones)
//    * @returns {Promise<Array>} List of primary guests
//    */
//   async findPrimaryGuests() {
//     return this.repository.findPrimaryGuests();
//   }

//   /**
//    * Find plus-ones for a primary guest
//    * @param {string} primaryGuestId - Primary guest ID
//    * @returns {Promise<Array>} List of plus-one guests
//    */
//   async findPlusOnes(primaryGuestId) {
//     return this.repository.findPlusOnes(primaryGuestId);
//   }

//   /**
//    * Create a plus-one guest
//    * @param {string} primaryGuestId - Primary guest ID
//    * @param {Object} data - Plus-one guest data
//    * @returns {Promise<Object>} Created plus-one guest
//    */
//   async createPlusOne(primaryGuestId, data) {
//     // Verify primary guest exists
//     const primaryGuest = await this.repository.findById(primaryGuestId);
    
//     const validatedData = this.validate(data, this.plusOneSchema);
    
//     // Set required fields for plus-one
//     validatedData.primaryGuestId = primaryGuestId;
//     validatedData.type = 'plus_one';
//     validatedData.eventId = primaryGuest.eventId;
    
//     // Generate full name if not provided
//     if (!validatedData.fullName && validatedData.firstName && validatedData.lastName) {
//       validatedData.fullName = `${validatedData.firstName} ${validatedData.lastName}`;
//     }
    
//     return this.repository.create(validatedData);
//   }

//   /**
//    * Mark invitation as sent
//    * @param {string} id - Guest ID
//    * @param {string} method - Sending method (email, sms, physical)
//    * @returns {Promise<Object>} Updated guest
//    */
//   async markInvitationSent(id, method = 'email') {
//     return this.repository.update(id, {
//       invitationStatus: 'sent',
//       invitationSentAt: new Date(),
//       invitationMethod: method
//     });
//   }

//   /**
//    * Get guest statistics
//    * @returns {Promise<Object>} Guest statistics
//    */
//   async getGuestStatistics() {
//     return this.repository.getGuestStatistics();
//   }

//   /**
//    * Bulk import guests
//    * @param {Array} guests - Array of guest data
//    * @returns {Promise<Object>} Import results
//    */
//   async bulkImport(guests) {
//     const results = {
//       successful: [],
//       failed: []
//     };
    
//     await this.repository.withTransaction(async (transaction) => {
//       for (const guestData of guests) {
//         try {
//           const validatedData = this.validate(guestData, this.createSchema);
          
//           // Generate full name if not provided
//           if (!validatedData.fullName && validatedData.firstName && validatedData.lastName) {
//             validatedData.fullName = `${validatedData.firstName} ${validatedData.lastName}`;
//           }
          
//           const guest = await this.repository.create(validatedData, { transaction });
//           results.successful.push(guest);
//         } catch (error) {
//           results.failed.push({
//             data: guestData,
//             error: error.message
//           });
//         }
//       }
//     });
    
//     return results;
//   }

//   /**
//    * Joi schema for creating a guest
//    */
//   get createSchema() {
//     return Joi.object({
//       eventId: Joi.string().required(),
//       firstName: Joi.string().max(50),
//       lastName: Joi.string().max(50),
//       fullName: Joi.string().max(100),
//       email: Joi.string().email().allow(null, ''),
//       phone: Joi.string().allow(null, ''),
//       invitationCode: Joi.string(),
//       coupleConnection: Joi.string().allow(null, ''),
//       relationshipCategory: Joi.string().allow(null, ''),
//       specificRelationship: Joi.string().allow(null, ''),
//       group: Joi.string().allow(null, ''),
//       table: Joi.string().allow(null, ''),
//       type: Joi.string().valid('primary', 'plus_one').default('primary'),
//       primaryGuestId: Joi.string().allow(null),
//       allowedPlusOnes: Joi.number().integer().min(0).default(0),
//       invitationStatus: Joi.string().valid('not_sent', 'sent', 'delivered', 'failed').default('not_sent')
//     })
//     .or('firstName', 'fullName')
//     .custom((value, helpers) => {
//       // Ensure both firstName and lastName are present if fullName is not
//       if (!value.fullName && (!value.firstName || !value.lastName)) {
//         return helpers.error('custom.nameRequired');
//       }
//       return value;
//     })
//     .messages({
//       'custom.nameRequired': 'Either fullName or both firstName and lastName must be provided'
//     });
//   }

//   /**
//    * Joi schema for updating a guest
//    */
//   get updateSchema() {
//     return Joi.object({
//       firstName: Joi.string().max(50),
//       lastName: Joi.string().max(50),
//       fullName: Joi.string().max(100),
//       email: Joi.string().email().allow(null, ''),
//       phone: Joi.string().allow(null, ''),
//       coupleConnection: Joi.string().allow(null, ''),
//       relationshipCategory: Joi.string().allow(null, ''),
//       specificRelationship: Joi.string().allow(null, ''),
//       group: Joi.string().allow(null, ''),
//       table: Joi.string().allow(null, ''),
//       allowedPlusOnes: Joi.number().integer().min(0),
//       invitationStatus: Joi.string().valid('not_sent', 'sent', 'delivered', 'failed')
//     });
//   }

//   /**
//    * Joi schema for creating a plus-one guest
//    */
//   get plusOneSchema() {
//     return Joi.object({
//       firstName: Joi.string().max(50),
//       lastName: Joi.string().max(50),
//       fullName: Joi.string().max(100),
//       email: Joi.string().email().allow(null, ''),
//       phone: Joi.string().allow(null, ''),
//       relationshipCategory: Joi.string().allow(null, ''),
//       specificRelationship: Joi.string().allow(null, '')
//     })
//     .or('firstName', 'fullName')
//     .custom((value, helpers) => {
//       // Ensure both firstName and lastName are present if fullName is not
//       if (!value.fullName && (!value.firstName || !value.lastName)) {
//         return helpers.error('custom.nameRequired');
//       }
//       return value;
//     })
//     .messages({
//       'custom.nameRequired': 'Either fullName or both firstName and lastName must be provided'
//     });
//   }
// }

// module.exports = new GuestService();


// src/services/guestService.js
const BaseService = require('./BaseService');
const { guestRepository } = require('../repositories');
const { 
  createGuestSchema, 
  updateGuestSchema, 
  plusOneSchema 
} = require('../validation/guestValidation');
const { NotFoundError } = require('../errors');

/**
 * Service for Guest functionality
 */
class GuestService extends BaseService {
  constructor() {
    super(guestRepository);
  }

  /**
   * Create a new guest
   * @param {Object} data - Guest data
   * @returns {Promise<Object>} Created guest
   */
  async create(data) {
    const validatedData = this.validate(data, createGuestSchema);
    
    // Generate full name if not provided
    if (!validatedData.fullName && validatedData.firstName && validatedData.lastName) {
      validatedData.fullName = `${validatedData.firstName} ${validatedData.lastName}`;
    }
    
    return this.repository.create(validatedData);
  }

  /**
   * Update a guest
   * @param {string} id - Guest ID
   * @param {Object} data - Guest data
   * @returns {Promise<Object>} Updated guest
   */
  async update(id, data) {
    const validatedData = this.validate(data, updateGuestSchema);
    
    // Update full name if first or last name is changing
    if ((validatedData.firstName || validatedData.lastName) && !validatedData.fullName) {
      const guest = await this.repository.findById(id);
      const firstName = validatedData.firstName || guest.firstName;
      const lastName = validatedData.lastName || guest.lastName;
      
      if (firstName && lastName) {
        validatedData.fullName = `${firstName} ${lastName}`;
      }
    }
    
    return this.repository.update(id, validatedData);
  }

  /**
   * Find guest by invitation code
   * @param {string} invitationCode - Invitation code
   * @returns {Promise<Object>} Found guest
   */
  async findByInvitationCode(invitationCode) {
    return this.repository.findByInvitationCode(invitationCode);
  }

  /**
   * Find guests with filters
   * @param {Object} filters - Filters to apply
   * @returns {Promise<Array>} List of guests
   */
  async findAllWithFilters(filters = {}) {
    // Clean up filters to remove undefined values
    Object.keys(filters).forEach(key => {
      if (filters[key] === undefined || filters[key] === '') {
        delete filters[key];
      }
    });
    
    return this.repository.findAllWithFilters(filters);
  }

  /**
   * Find and count guests with filters (for pagination)
   * @param {Object} filters - Filters to apply
   * @param {Object} options - Query options (limit, offset)
   * @returns {Promise<Object>} Object with rows and count
   */
  async findAndCountAllWithFilters(filters = {}, options = {}) {
    // Clean up filters to remove undefined values
    Object.keys(filters).forEach(key => {
      if (filters[key] === undefined || filters[key] === '') {
        delete filters[key];
      }
    });
    
    return this.repository.findAndCountAllWithFilters(filters, options);
  }

  /**
   * Find primary guests (not plus-ones)
   * @returns {Promise<Array>} List of primary guests
   */
  async findPrimaryGuests() {
    return this.repository.findPrimaryGuests();
  }

  /**
   * Find plus-ones for a primary guest
   * @param {string} primaryGuestId - Primary guest ID
   * @returns {Promise<Array>} List of plus-one guests
   */
  async findPlusOnes(primaryGuestId) {
    return this.repository.findPlusOnes(primaryGuestId);
  }

  /**
   * Create a plus-one guest
   * @param {string} primaryGuestId - Primary guest ID
   * @param {Object} data - Plus-one guest data
   * @returns {Promise<Object>} Created plus-one guest
   */
  async createPlusOne(primaryGuestId, data) {
    // Verify primary guest exists
    const primaryGuest = await this.repository.findById(primaryGuestId);
    
    // Verify that primary guest has available plus-ones
    const existingPlusOnes = await this.repository.findPlusOnes(primaryGuestId);
    if (existingPlusOnes.length >= primaryGuest.allowedPlusOnes) {
      throw new Error(`Guest has reached the maximum number of allowed plus-ones (${primaryGuest.allowedPlusOnes})`);
    }
    
    const validatedData = this.validate(data, plusOneSchema);
    
    // Set required fields for plus-one
    validatedData.primaryGuestId = primaryGuestId;
    validatedData.type = 'plus_one';
    validatedData.eventId = primaryGuest.eventId;
    
    // Generate full name if not provided
    if (!validatedData.fullName && validatedData.firstName && validatedData.lastName) {
      validatedData.fullName = `${validatedData.firstName} ${validatedData.lastName}`;
    }
    
    return this.repository.create(validatedData);
  }

  /**
   * Mark invitation as sent
   * @param {string} id - Guest ID
   * @param {string} method - Sending method (email, sms, physical)
   * @returns {Promise<Object>} Updated guest
   */
  async markInvitationSent(id, method = 'email') {
    return this.repository.update(id, {
      invitationStatus: 'sent',
      invitationSentAt: new Date(),
      invitationMethod: method
    });
  }

  /**
   * Get guest statistics
   * @returns {Promise<Object>} Guest statistics
   */
  async getGuestStatistics() {
    return this.repository.getGuestStatistics();
  }

  /**
   * Bulk import guests
   * @param {Array} guests - Array of guest data
   * @returns {Promise<Object>} Import results
   */
  async bulkImport(guests) {
    const results = {
      successful: [],
      failed: []
    };
    
    await this.repository.withTransaction(async (transaction) => {
      for (const guestData of guests) {
        try {
          const validatedData = this.validate(guestData, createGuestSchema);
          
          // Generate full name if not provided
          if (!validatedData.fullName && validatedData.firstName && validatedData.lastName) {
            validatedData.fullName = `${validatedData.firstName} ${validatedData.lastName}`;
          }
          
          const guest = await this.repository.create(validatedData, { transaction });
          results.successful.push(guest);
        } catch (error) {
          results.failed.push({
            data: guestData,
            error: error.message
          });
        }
      }
    });
    
    return results;
  }
}

module.exports = new GuestService();