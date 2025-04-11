const { models, sequelize } = require('../models');
const requestContext = require('../utils/RequestContext');
const { NotFoundError } = require('../errors');

/**
 * Base repository class with tenant-aware methods
 * Provides CRUD operations with automatic tenant filtering
 */
class BaseRepository {
  /**
   * Create a new repository instance
   * @param {Object} model - The Sequelize model
   * @param {Object} options - Repository options
   * @param {boolean} options.tenantRequired - Whether tenant scoping is required (default: true)
   * @param {string} options.tenantField - Field name for tenant scoping (default: 'organizationId')
   */
  constructor(model, options = {}) {
    this.model = model;
    this.options = {
      tenantRequired: true,
      tenantField: 'organizationId',
      ...options
    };
  }

  /**
   * Get tenant ID from request context
   * @returns {string|null} The tenant ID
   * @throws {Error} If tenant is required but not found
   */
  getTenantId() {
    const organizationId = requestContext.getOrganizationId();
    
    if (!organizationId && this.options.tenantRequired) {
      throw new Error('Tenant ID is required but not found in request context');
    }
    
    return organizationId;
  }

  /**
   * Apply tenant scope to query options
   * @param {Object} options - Query options
   * @returns {Object} Query options with tenant scope applied
   */
  applyTenantScope(options = {}) {
    const tenantId = this.getTenantId();
    
    if (!tenantId) {
      return options;
    }
    
    return {
      ...options,
      where: {
        ...options.where,
        [this.options.tenantField]: tenantId
      }
    };
  }

  /**
   * Find all records with tenant scope
   * @param {Object} options - Query options
   * @returns {Promise<Array>} Found records
   */
  async findAll(options = {}) {
    const scopedOptions = this.applyTenantScope(options);
    return this.model.findAll(scopedOptions);
  }

  /**
   * Find one record with tenant scope
   * @param {Object} options - Query options
   * @returns {Promise<Object|null>} Found record or null
   */
  async findOne(options = {}) {
    const scopedOptions = this.applyTenantScope(options);
    return this.model.findOne(scopedOptions);
  }

  /**
   * Find a record by ID with tenant scope
   * @param {string} id - Record ID
   * @param {Object} options - Query options
   * @returns {Promise<Object>} Found record
   * @throws {NotFoundError} If record not found
   */
  async findById(id, options = {}) {
    const scopedOptions = this.applyTenantScope({
      ...options,
      where: {
        ...options.where,
        id
      }
    });
    
    const record = await this.model.findOne(scopedOptions);
    
    if (!record) {
      throw new NotFoundError(`${this.model.name} with ID "${id}" not found`);
    }
    
    return record;
  }

  /**
   * Create a record with tenant scope
   * @param {Object} data - Record data
   * @param {Object} options - Create options
   * @returns {Promise<Object>} Created record
   */
  async create(data, options = {}) {
    const tenantId = this.getTenantId();
    
    if (tenantId) {
      data[this.options.tenantField] = tenantId;
    }
    
    return this.model.create(data, options);
  }

  /**
   * Update a record with tenant scope
   * @param {string} id - Record ID
   * @param {Object} data - Record data
   * @param {Object} options - Update options
   * @returns {Promise<Object>} Updated record
   * @throws {NotFoundError} If record not found
   */
  async update(id, data, options = {}) {
    const scopedOptions = this.applyTenantScope({
      ...options,
      where: {
        ...options.where,
        id
      }
    });
    
    const [affectedCount] = await this.model.update(data, scopedOptions);
    
    if (affectedCount === 0) {
      throw new NotFoundError(`${this.model.name} with ID "${id}" not found`);
    }
    
    return this.findById(id, options);
  }

  /**
   * Delete a record with tenant scope
   * @param {string} id - Record ID
   * @param {Object} options - Delete options
   * @returns {Promise<boolean>} True if successful
   * @throws {NotFoundError} If record not found
   */
  async delete(id, options = {}) {
    const scopedOptions = this.applyTenantScope({
      ...options,
      where: {
        ...options.where,
        id
      }
    });
    
    const affectedCount = await this.model.destroy(scopedOptions);
    
    if (affectedCount === 0) {
      throw new NotFoundError(`${this.model.name} with ID "${id}" not found`);
    }
    
    return true;
  }

  /**
   * Count records with tenant scope
   * @param {Object} options - Query options
   * @returns {Promise<number>} Count of records
   */
  async count(options = {}) {
    const scopedOptions = this.applyTenantScope(options);
    return this.model.count(scopedOptions);
  }

  /**
   * Execute a function within a transaction
   * @param {Function} callback - Function to execute (receives transaction object)
   * @returns {Promise<any>} Result of the callback
   */
  async withTransaction(callback) {
    const transaction = await sequelize.transaction();
    
    try {
      const result = await callback(transaction);
      await transaction.commit();
      return result;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }
}

module.exports = BaseRepository;