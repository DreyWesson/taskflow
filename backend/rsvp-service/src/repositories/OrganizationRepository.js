// const BaseRepository = require('./BaseRepository');
// const models = require('../models');
// const { NotFoundError } = require('../errors');

// /**
//  * Repository for Organization model
//  */
// class OrganizationRepository extends BaseRepository {
//   constructor() {
//     // Organization model doesn't require tenant scoping
//     super(models.Organization, { tenantRequired: false });
//   }

//   /**
//    * Find organization by slug
//    * @param {string} slug - Organization slug
//    * @param {Object} options - Query options
//    * @returns {Promise<Object>} Organization
//    * @throws {NotFoundError} If organization not found
//    */
//   async findBySlug(slug, options = {}) {
//     const organization = await this.model.findOne({
//       ...options,
//       where: {
//         ...options.where,
//         slug
//       }
//     });

//     if (!organization) {
//       throw new NotFoundError(`Organization with slug "${slug}" not found`);
//     }

//     return organization;
//   }

//   /**
//    * Find organization by slug if active
//    * @param {string} slug - Organization slug
//    * @param {Object} options - Query options
//    * @returns {Promise<Object>} Organization
//    * @throws {NotFoundError} If organization not found or inactive
//    */
//   async findActiveBySlug(slug, options = {}) {
//     const organization = await this.model.findOne({
//       ...options,
//       where: {
//         ...options.where,
//         slug,
//         isActive: true
//       }
//     });

//     if (!organization) {
//       throw new NotFoundError(`Organization with slug "${slug}" not found or inactive`);
//     }

//     return organization;
//   }

//   /**
//    * Update organization settings
//    * @param {string} id - Organization ID
//    * @param {Object} settings - Settings to update
//    * @param {Object} options - Query options
//    * @returns {Promise<Object>} Updated organization
//    */
//   async updateSettings(id, settings, options = {}) {
//     const organization = await this.findById(id, options);
    
//     // Merge existing settings with new settings
//     const updatedSettings = {
//       ...(organization.settings || {}),
//       ...settings
//     };
    
//     return this.update(id, { settings: updatedSettings }, options);
//   }

//   /**
//    * Update organization theme settings
//    * @param {string} id - Organization ID
//    * @param {Object} themeSettings - Theme settings to update
//    * @param {Object} options - Query options
//    * @returns {Promise<Object>} Updated organization
//    */
//   async updateThemeSettings(id, themeSettings, options = {}) {
//     const organization = await this.findById(id, options);
    
//     // Merge existing theme settings with new theme settings
//     const updatedThemeSettings = {
//       ...(organization.defaultThemeSettings || {}),
//       ...themeSettings
//     };
    
//     return this.update(id, { defaultThemeSettings: updatedThemeSettings }, options);
//   }
// }

// module.exports = new OrganizationRepository();

// src/repositories/organizationRepository.js
const BaseRepository = require('./BaseRepository');
const models = require('../models');
const { NotFoundError } = require('../errors');
const { Op } = require('sequelize');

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
   * Find and count organizations with filters (for pagination)
   * @param {Object} filters - Filters to apply
   * @param {string} filters.name - Filter by name (partial match)
   * @param {boolean} filters.isActive - Filter by active status
   * @param {string} filters.plan - Filter by subscription plan
   * @param {Object} options - Query options (limit, offset)
   * @returns {Promise<Object>} Object with rows and count
   */
  async findAndCountAllWithFilters(filters = {}, options = {}) {
    const where = {};
    
    if (filters.name) {
      where.name = { [Op.iLike]: `%${filters.name}%` };
    }
    
    if (filters.isActive !== undefined) {
      where.isActive = filters.isActive;
    }
    
    if (filters.plan) {
      where.plan = filters.plan;
    }
    
    // Handle sorting
    const order = [];
    if (filters.sort) {
      const direction = filters.order === 'desc' ? 'DESC' : 'ASC';
      order.push([filters.sort, direction]);
    } else {
      // Default sorting by creation date
      order.push(['createdAt', 'DESC']);
    }
    
    return this.model.findAndCountAll({
      ...options,
      where: {
        ...options.where,
        ...where
      },
      order
    });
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