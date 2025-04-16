// src/services/organizationService.js
const BaseService = require('./BaseService');
const { organizationRepository } = require('../repositories');
const { 
  createOrganizationSchema, 
  updateOrganizationSchema, 
  organizationSettingsSchema, 
  organizationThemeSettingsSchema 
} = require('../validation/organizationValidation');

/**
 * Service for Organization functionality
 */
class OrganizationService extends BaseService {
  constructor(organizationRepository) {
    super(organizationRepository);
  }

  /**
   * Create a new organization
   * @param {Object} data - Organization data
   * @returns {Promise<Object>} Created organization
   */
  async create(data) {
    const validatedData = this.validate(data, createOrganizationSchema);
    return this.repository.create(validatedData);
  }

  /**
   * Update an organization
   * @param {string} id - Organization ID
   * @param {Object} data - Organization data
   * @returns {Promise<Object>} Updated organization
   */
  async update(id, data) {
    const validatedData = this.validate(data, updateOrganizationSchema);
    return this.repository.update(id, validatedData);
  }

  /**
   * Update organization settings
   * @param {string} id - Organization ID
   * @param {Object} settings - Settings to update
   * @returns {Promise<Object>} Updated organization
   */
  async updateSettings(id, settings) {
    const validatedSettings = this.validate(settings, organizationSettingsSchema);
    return this.repository.updateSettings(id, validatedSettings);
  }

  /**
   * Update organization theme settings
   * @param {string} id - Organization ID
   * @param {Object} themeSettings - Theme settings to update
   * @returns {Promise<Object>} Updated organization
   */
  async updateThemeSettings(id, themeSettings) {
    const validatedThemeSettings = this.validate(themeSettings, organizationThemeSettingsSchema);
    return this.repository.updateThemeSettings(id, validatedThemeSettings);
  }

  /**
   * Find organization by slug
   * @param {string} slug - Organization slug
   * @returns {Promise<Object>} Found organization
   */
  async findBySlug(slug) {
    return this.repository.findBySlug(slug);
  }
  
  /**
   * Find and count organizations with filters (for pagination)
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
}
// module.exports = new OrganizationService(organizationRepository);
module.exports = OrganizationService;
