// const BaseService = require('./BaseService');
// const { organizationRepository } = require('../repositories');
// const Joi = require('joi');

// /**
//  * Service for Organization functionality
//  */
// class OrganizationService extends BaseService {
//   constructor() {
//     super(organizationRepository);
//   }

//   /**
//    * Create a new organization
//    * @param {Object} data - Organization data
//    * @returns {Promise<Object>} Created organization
//    */
//   async create(data) {
//     const validatedData = this.validate(data, this.createSchema);
//     return this.repository.create(validatedData);
//   }

//   /**
//    * Update an organization
//    * @param {string} id - Organization ID
//    * @param {Object} data - Organization data
//    * @returns {Promise<Object>} Updated organization
//    */
//   async update(id, data) {
//     const validatedData = this.validate(data, this.updateSchema);
//     return this.repository.update(id, validatedData);
//   }

//   /**
//    * Update organization settings
//    * @param {string} id - Organization ID
//    * @param {Object} settings - Settings to update
//    * @returns {Promise<Object>} Updated organization
//    */
//   async updateSettings(id, settings) {
//     const validatedSettings = this.validate(settings, this.settingsSchema);
//     return this.repository.updateSettings(id, validatedSettings);
//   }

//   /**
//    * Update organization theme settings
//    * @param {string} id - Organization ID
//    * @param {Object} themeSettings - Theme settings to update
//    * @returns {Promise<Object>} Updated organization
//    */
//   async updateThemeSettings(id, themeSettings) {
//     const validatedThemeSettings = this.validate(themeSettings, this.themeSettingsSchema);
//     return this.repository.updateThemeSettings(id, validatedThemeSettings);
//   }

//   /**
//    * Find organization by slug
//    * @param {string} slug - Organization slug
//    * @returns {Promise<Object>} Found organization
//    */
//   async findBySlug(slug) {
//     return this.repository.findBySlug(slug);
//   }

//   /**
//    * Joi schema for creating an organization
//    */
//   get createSchema() {
//     return Joi.object({
//       name: Joi.string().required().max(100),
//       slug: Joi.string().required().pattern(/^[a-z0-9-]+$/).max(50),
//       email: Joi.string().email().required(),
//       phone: Joi.string().allow(null, ''),
//       website: Joi.string().uri().allow(null, ''),
//       logoUrl: Joi.string().uri().allow(null, ''),
//       isActive: Joi.boolean().default(true),
//       defaultThemeSettings: Joi.object().default({}),
//       settings: Joi.object().default({}),
//       plan: Joi.string().default('free'),
//       planLimits: Joi.object().default({})
//     });
//   }

//   /**
//    * Joi schema for updating an organization
//    */
//   get updateSchema() {
//     return Joi.object({
//       name: Joi.string().max(100),
//       email: Joi.string().email(),
//       phone: Joi.string().allow(null, ''),
//       website: Joi.string().uri().allow(null, ''),
//       logoUrl: Joi.string().uri().allow(null, ''),
//       isActive: Joi.boolean()
//     });
//   }

//   /**
//    * Joi schema for updating organization settings
//    */
//   get settingsSchema() {
//     return Joi.object({
//       emailNotifications: Joi.boolean(),
//       smsNotifications: Joi.boolean(),
//       language: Joi.string(),
//       timeFormat: Joi.string().valid('12h', '24h'),
//       dateFormat: Joi.string(),
//       customDomain: Joi.string(),
//       privacySettings: Joi.object()
//     }).min(1);
//   }

//   /**
//    * Joi schema for updating organization theme settings
//    */
//   get themeSettingsSchema() {
//     return Joi.object({
//       primaryColor: Joi.string().regex(/^#[0-9A-F]{6}$/i),
//       secondaryColor: Joi.string().regex(/^#[0-9A-F]{6}$/i),
//       accentColor: Joi.string().regex(/^#[0-9A-F]{6}$/i),
//       fontFamily: Joi.string(),
//       headerStyle: Joi.string(),
//       buttonStyle: Joi.string(),
//       customCss: Joi.string()
//     }).min(1);
//   }
// }

// module.exports = new OrganizationService();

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
  constructor() {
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

module.exports = new OrganizationService();