// const BaseService = require('./BaseService');
// const { rsvpRepository, guestRepository } = require('../repositories');
// const Joi = require('joi');
// const { NotFoundError, ValidationError } = require('../errors');

// /**
//  * Service for RSVP functionality
//  */
// class RSVPService extends BaseService {
//   constructor() {
//     super(rsvpRepository);
//     this.guestRepository = guestRepository;
//   }

//   /**
//    * Submit an RSVP for a guest
//    * @param {string} guestId - Guest ID
//    * @param {Object} data - RSVP data
//    * @returns {Promise<Object>} Submitted RSVP
//    */
//   async submitRSVP(guestId, data) {
//     // First, verify that the guest exists
//     const guest = await this.guestRepository.findById(guestId);
    
//     const validatedData = this.validate(data, this.rsvpSchema);
    
//     // Add event ID to the data
//     validatedData.eventId = guest.eventId;
    
//     // Validate plus-one count
//     if (validatedData.status === 'attending' && 
//         validatedData.plusOneCount > guest.allowedPlusOnes) {
//       throw new ValidationError('Plus-one count exceeds allowed limit', [{
//         field: 'plusOneCount',
//         message: `Maximum allowed plus-ones is ${guest.allowedPlusOnes}`
//       }]);
//     }
    
//     // Create or update the RSVP
//     return this.repository.createOrUpdate(guestId, validatedData);
//   }

//   /**
//    * Submit RSVP by invitation code
//    * @param {string} invitationCode - Invitation code
//    * @param {Object} data - RSVP data
//    * @returns {Promise<Object>} Submitted RSVP with guest info
//    */
//   async submitRSVPByInvitationCode(invitationCode, data) {
//     try {
//       // Find the guest by invitation code
//       const guest = await this.guestRepository.findByInvitationCode(invitationCode);
      
//       // Submit the RSVP
//       const rsvp = await this.submitRSVP(guest.id, data);
      
//       // Return combined response
//       return {
//         rsvp,
//         guest: {
//           id: guest.id,
//           fullName: guest.fullName,
//           invitationCode: guest.invitationCode
//         }
//       };
//     } catch (error) {
//       if (error instanceof NotFoundError) {
//         throw new NotFoundError('Invalid invitation code');
//       }
//       throw error;
//     }
//   }

//   /**
//    * Find RSVP by guest ID
//    * @param {string} guestId - Guest ID
//    * @returns {Promise<Object>} RSVP
//    */
//   async findByGuestId(guestId) {
//     return this.repository.findByGuestId(guestId);
//   }

//   /**
//    * Get RSVPs with guest information
//    * @param {Object} filters - Filters to apply
//    * @returns {Promise<Array>} List of RSVPs with guest information
//    */
//   async findAllWithGuestInfo(filters = {}) {
//     return this.repository.findAllWithGuestInfo(filters);
//   }

//   /**
//    * Update RSVP status
//    * @param {string} id - RSVP ID
//    * @param {string} status - New status
//    * @returns {Promise<Object>} Updated RSVP
//    */
//   async updateStatus(id, status) {
//     return this.repository.update(id, { 
//       status,
//       responseDate: new Date()
//     });
//   }

//   /**
//    * Get RSVP statistics
//    * @returns {Promise<Object>} RSVP statistics
//    */
//   async getRSVPStatistics() {
//     return this.repository.getRSVPStatistics();
//   }

//   /**
//    * Update RSVP schedule item attendance
//    * @param {string} id - RSVP ID
//    * @param {string} scheduleItemId - Schedule item ID
//    * @param {boolean} attending - Whether guest is attending this item
//    * @returns {Promise<Object>} Updated RSVP
//    */
//   async updateScheduleItemAttendance(id, scheduleItemId, attending) {
//     const rsvp = await this.repository.findById(id);
    
//     // Initialize scheduleItems array if it doesn't exist
//     const scheduleItems = rsvp.scheduleItems || [];
    
//     // Check if schedule item already exists in the array
//     const existingIndex = scheduleItems.findIndex(item => item.id === scheduleItemId);
    
//     if (existingIndex !== -1) {
//       // Update existing item
//       scheduleItems[existingIndex].attending = attending;
//     } else {
//       // Add new item
//       scheduleItems.push({
//         id: scheduleItemId,
//         attending
//       });
//     }
    
//     return this.repository.update(id, { scheduleItems });
//   }

//   /**
//    * Joi schema for RSVP submission
//    */
//   get rsvpSchema() {
//     return Joi.object({
//       status: Joi.string().valid('attending', 'not_attending', 'pending').required(),
//       plusOneCount: Joi.number().integer().min(0).default(0),
//       mealPreferences: Joi.object().allow(null),
//       dietaryRestrictions: Joi.array().items(Joi.string()).allow(null),
//       comments: Joi.string().allow(null, ''),
//       songRequests: Joi.array().items(Joi.string()).allow(null),
//       scheduleItems: Joi.array().items(
//         Joi.object({
//           id: Joi.string().required(),
//           attending: Joi.boolean().required()
//         })
//       ),
//       formResponses: Joi.object().allow(null)
//     });
//   }
// }

// module.exports = new RSVPService();

// src/services/rsvpService.js
const BaseService = require('./BaseService');
const { rsvpRepository, guestRepository } = require('../repositories');
const { 
  submitRSVPSchema, 
  updateRSVPSchema,
  updateRSVPStatusSchema,
  updateScheduleItemSchema
} = require('../validation/rsvpValidation');
const { NotFoundError, ValidationError } = require('../errors');

/**
 * Service for RSVP functionality
 */
class RSVPService extends BaseService {
  constructor() {
    super(rsvpRepository);
    this.guestRepository = guestRepository;
  }

  /**
   * Submit an RSVP for a guest
   * @param {string} guestId - Guest ID
   * @param {Object} data - RSVP data
   * @returns {Promise<Object>} Submitted RSVP
   */
  async submitRSVP(guestId, data) {
    // First, verify that the guest exists
    const guest = await this.guestRepository.findById(guestId);
    
    const validatedData = this.validate(data, submitRSVPSchema);
    
    // Add event ID to the data
    validatedData.eventId = guest.eventId;
    
    // Validate plus-one count
    if (validatedData.status === 'attending' && 
        validatedData.plusOneCount > guest.allowedPlusOnes) {
      throw new ValidationError('Plus-one count exceeds allowed limit', [{
        field: 'plusOneCount',
        message: `Maximum allowed plus-ones is ${guest.allowedPlusOnes}`
      }]);
    }
    
    // Create or update the RSVP
    return this.repository.createOrUpdate(guestId, validatedData);
  }

  /**
   * Submit RSVP by invitation code
   * @param {string} invitationCode - Invitation code
   * @param {Object} data - RSVP data
   * @returns {Promise<Object>} Submitted RSVP with guest info
   */
  async submitRSVPByInvitationCode(invitationCode, data) {
    try {
      // Find the guest by invitation code
      const guest = await this.guestRepository.findByInvitationCode(invitationCode);
      
      // Submit the RSVP
      const rsvp = await this.submitRSVP(guest.id, data);
      
      // Return combined response
      return {
        rsvp,
        guest: {
          id: guest.id,
          fullName: guest.fullName,
          invitationCode: guest.invitationCode
        }
      };
    } catch (error) {
      if (error instanceof NotFoundError) {
        throw new NotFoundError('Invalid invitation code');
      }
      throw error;
    }
  }

  /**
   * Find RSVP by guest ID
   * @param {string} guestId - Guest ID
   * @returns {Promise<Object>} RSVP
   */
  async findByGuestId(guestId) {
    return this.repository.findByGuestId(guestId);
  }

  /**
   * Update an RSVP
   * @param {string} id - RSVP ID
   * @param {Object} data - RSVP data to update
   * @returns {Promise<Object>} Updated RSVP
   */
  async update(id, data) {
    const validatedData = this.validate(data, updateRSVPSchema);
    
    // Set response date to now
    validatedData.responseDate = new Date();
    
    return this.repository.update(id, validatedData);
  }

  /**
   * Get RSVPs with guest information
   * @param {Object} filters - Filters to apply
   * @param {Object} options - Query options (pagination, etc.)
   * @returns {Promise<Array>} List of RSVPs with guest information
   */
  async findAllWithGuestInfo(filters = {}, options = {}) {
    return this.repository.findAllWithGuestInfo(filters, options);
  }

  /**
   * Find and count RSVPs with guest information (for pagination)
   * @param {Object} filters - Filters to apply
   * @param {Object} options - Query options (limit, offset)
   * @returns {Promise<Object>} Object with rows and count
   */
  async findAndCountAllWithGuestInfo(filters = {}, options = {}) {
    // Clean up filters to remove undefined values
    Object.keys(filters).forEach(key => {
      if (filters[key] === undefined || filters[key] === '') {
        delete filters[key];
      }
    });
    
    return this.repository.findAndCountAllWithGuestInfo(filters, options);
  }

  /**
   * Update RSVP status
   * @param {string} id - RSVP ID
   * @param {string} status - New status
   * @returns {Promise<Object>} Updated RSVP
   */
  async updateStatus(id, status) {
    const validatedData = this.validate({ status }, updateRSVPStatusSchema);
    
    return this.repository.update(id, { 
      status: validatedData.status,
      responseDate: new Date()
    });
  }

  /**
   * Get RSVP statistics
   * @returns {Promise<Object>} RSVP statistics
   */
  async getRSVPStatistics() {
    return this.repository.getRSVPStatistics();
  }

  /**
   * Update RSVP schedule item attendance
   * @param {string} id - RSVP ID
   * @param {string} scheduleItemId - Schedule item ID
   * @param {boolean} attending - Whether guest is attending this item
   * @returns {Promise<Object>} Updated RSVP
   */
  async updateScheduleItemAttendance(id, scheduleItemId, attending) {
    const validatedData = this.validate({ attending }, updateScheduleItemSchema);
    
    const rsvp = await this.repository.findById(id);
    
    // Initialize scheduleItems array if it doesn't exist
    const scheduleItems = rsvp.scheduleItems || [];
    
    // Check if schedule item already exists in the array
    const existingIndex = scheduleItems.findIndex(item => item.id === scheduleItemId);
    
    if (existingIndex !== -1) {
      // Update existing item
      scheduleItems[existingIndex].attending = validatedData.attending;
    } else {
      // Add new item
      scheduleItems.push({
        id: scheduleItemId,
        attending: validatedData.attending
      });
    }
    
    return this.repository.update(id, { 
      scheduleItems,
      responseDate: new Date()
    });
  }
}

module.exports = new RSVPService();