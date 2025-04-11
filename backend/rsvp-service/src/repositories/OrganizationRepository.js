const BaseRepository = require('./BaseRepository');
const models = require('../models');
const { NotFoundError } = require('../errors');

/**
 * Repository for Organization model
 */
class OrganizationRepository extends BaseRepository {
  constructor() {
    // Organization model doesn't require tenant scoping
    super(models.Organization, { tenantRequired: false });
  }

  /**
   * Find organization by slug
   * @param {string} slug - Organization slug
   * @param {Object} options - Query options
   * @returns {Promise<Object>} Organization
   * @throws {NotFoundError} If organization not found
   */
  async findBySlug(slug, options = {}) {
    const organization = await this.model.findOne({
      ...options,
      where: {
        ...options.where,
        slug
      }
    });

    if (!organization) {
      throw new NotFoundError(`Organization with slug "${slug}" not found`);
    }

    return organization;
  }

  /**
   * Find organization by slug if active
   * @param {string} slug - Organization slug
   * @param {Object} options - Query options
   * @returns {Promise<Object>} Organization
   * @throws {NotFoundError} If organization not found or inactive
   */
  async findActiveBySlug(slug, options = {}) {
    const organization = await this.model.findOne({
      ...options,
      where: {
        ...options.where,
        slug,
        isActive: true
      }
    });

    if (!organization) {
      throw new NotFoundError(`Organization with slug "${slug}" not found or inactive`);
    }

    return organization;
  }

  /**
   * Update organization settings
   * @param {string} id - Organization ID
   * @param {Object} settings - Settings to update
   * @param {Object} options - Query options
   * @returns {Promise<Object>} Updated organization
   */
  async updateSettings(id, settings, options = {}) {
    const organization = await this.findById(id, options);
    
    // Merge existing settings with new settings
    const updatedSettings = {
      ...(organization.settings || {}),
      ...settings
    };
    
    return this.update(id, { settings: updatedSettings }, options);
  }

  /**
   * Update organization theme settings
   * @param {string} id - Organization ID
   * @param {Object} themeSettings - Theme settings to update
   * @param {Object} options - Query options
   * @returns {Promise<Object>} Updated organization
   */
  async updateThemeSettings(id, themeSettings, options = {}) {
    const organization = await this.findById(id, options);
    
    // Merge existing theme settings with new theme settings
    const updatedThemeSettings = {
      ...(organization.defaultThemeSettings || {}),
      ...themeSettings
    };
    
    return this.update(id, { defaultThemeSettings: updatedThemeSettings }, options);
  }
}

module.exports = new OrganizationRepository();