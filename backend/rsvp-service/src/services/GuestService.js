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
  constructor(guestRepository) {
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
// module.exports = new GuestService(guestRepository);
module.exports = GuestService;
