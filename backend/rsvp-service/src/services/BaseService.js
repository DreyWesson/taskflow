const { ValidationError } = require('../errors');

/**
 * Base service class with common functionality for all services
 */
class BaseService {
  /**
   * Create a new service instance
   * @param {Object} repository - The repository to use
   */
  constructor(repository) {
    this.repository = repository;
  }

  /**
   * Validate input data against a schema
   * @param {Object} data - Data to validate
   * @param {Object} schema - Joi schema for validation
   * @returns {Object} Validated data
   * @throws {ValidationError} If validation fails
   */
  validate(data, schema) {
    const { error, value } = schema.validate(data, {
      abortEarly: false,
      stripUnknown: true
    });

    if (error) {
      const errors = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));

      throw new ValidationError('Validation failed', errors);
    }

    return value;
  }

  /**
   * Find all records
   * @param {Object} options - Query options
   * @returns {Promise<Array>} Found records
   */
  async findAll(options = {}) {
    return this.repository.findAll(options);
  }

  /**
   * Find a record by ID
   * @param {string} id - Record ID
   * @param {Object} options - Query options
   * @returns {Promise<Object>} Found record
   */
  async findById(id, options = {}) {
    return this.repository.findById(id, options);
  }

  /**
   * Create a new record
   * @param {Object} data - Record data
   * @param {Object} options - Create options
   * @returns {Promise<Object>} Created record
   */
  async create(data, options = {}) {
    return this.repository.create(data, options);
  }

  /**
   * Update a record
   * @param {string} id - Record ID
   * @param {Object} data - Record data
   * @param {Object} options - Update options
   * @returns {Promise<Object>} Updated record
   */
  async update(id, data, options = {}) {
    return this.repository.update(id, data, options);
  }

  /**
   * Delete a record
   * @param {string} id - Record ID
   * @param {Object} options - Delete options
   * @returns {Promise<boolean>} True if successful
   */
  async delete(id, options = {}) {
    return this.repository.delete(id, options);
  }
}

module.exports = BaseService;