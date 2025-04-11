// // src/controllers/organizationController.js
// const { organizationService } = require('../services');
// const { getPaginationOptions, getPaginationMetadata } = require('../utils/paginationUtils');

// /**
//  * Organization controller responsible for handling organization-related requests
//  */
// class OrganizationController {
//   /**
//    * List organizations with pagination and filtering
//    * @param {Object} req - Express request object
//    * @param {Object} res - Express response object
//    * @param {Function} next - Express next function
//    */
//   async listOrganizations(req, res, next) {
//     try {
//       // Get pagination options from query params
//       const paginationOptions = getPaginationOptions(req.query);
      
//       // Get filter options
//       const filters = {
//         name: req.query.name,
//         isActive: req.query.isActive,
//         plan: req.query.plan
//       };
      
//       // Get organizations with count
//       const result = await organizationService.findAndCountAllWithFilters(
//         filters,
//         {
//           limit: paginationOptions.limit,
//           offset: paginationOptions.offset
//         }
//       );
      
//       // Get pagination metadata
//       const pagination = getPaginationMetadata(paginationOptions, result.count);
      
//       res.json({
//         status: 'success',
//         data: result.rows,
//         pagination
//       });
//     } catch (error) {
//       next(error);
//     }
//   }

//   /**
//    * Get organization by ID
//    * @param {Object} req - Express request object
//    * @param {Object} res - Express response object
//    * @param {Function} next - Express next function
//    */
//   async getOrganizationById(req, res, next) {
//     try {
//       const organization = await organizationService.findById(req.params.organizationId);
      
//       res.json({
//         status: 'success',
//         data: organization
//       });
//     } catch (error) {
//       next(error);
//     }
//   }

//   /**
//    * Get organization by slug
//    * @param {Object} req - Express request object
//    * @param {Object} res - Express response object
//    * @param {Function} next - Express next function
//    */
//   async getOrganizationBySlug(req, res, next) {
//     try {
//       const organization = await organizationService.findBySlug(req.params.organizationSlug);
      
//       res.json({
//         status: 'success',
//         data: organization
//       });
//     } catch (error) {
//       next(error);
//     }
//   }

//   /**
//    * Create a new organization
//    * @param {Object} req - Express request object
//    * @param {Object} res - Express response object
//    * @param {Function} next - Express next function
//    */
//   async createOrganization(req, res, next) {
//     try {
//       const organization = await organizationService.create(req.body);
      
//       res.status(201).json({
//         status: 'success',
//         data: organization
//       });
//     } catch (error) {
//       next(error);
//     }
//   }

//   /**
//    * Update an organization
//    * @param {Object} req - Express request object
//    * @param {Object} res - Express response object
//    * @param {Function} next - Express next function
//    */
//   async updateOrganization(req, res, next) {
//     try {
//       const organization = await organizationService.update(req.params.organizationId, req.body);
      
//       res.json({
//         status: 'success',
//         data: organization
//       });
//     } catch (error) {
//       next(error);
//     }
//   }

//   /**
//    * Update organization settings
//    * @param {Object} req - Express request object
//    * @param {Object} res - Express response object
//    * @param {Function} next - Express next function
//    */
//   async updateOrganizationSettings(req, res, next) {
//     try {
//       const organization = await organizationService.updateSettings(req.params.organizationId, req.body);
      
//       res.json({
//         status: 'success',
//         data: organization
//       });
//     } catch (error) {
//       next(error);
//     }
//   }

//   /**
//    * Update organization theme settings
//    * @param {Object} req - Express request object
//    * @param {Object} res - Express response object
//    * @param {Function} next - Express next function
//    */
//   async updateOrganizationThemeSettings(req, res, next) {
//     try {
//       const organization = await organizationService.updateThemeSettings(req.params.organizationId, req.body);
      
//       res.json({
//         status: 'success',
//         data: organization
//       });
//     } catch (error) {
//       next(error);
//     }
//   }

//   /**
//    * Delete an organization
//    * @param {Object} req - Express request object
//    * @param {Object} res - Express response object
//    * @param {Function} next - Express next function
//    */
//   async deleteOrganization(req, res, next) {
//     try {
//       await organizationService.delete(req.params.organizationId);
      
//       res.json({
//         status: 'success',
//         data: null
//       });
//     } catch (error) {
//       next(error);
//     }
//   }
// }

// module.exports = new OrganizationController();

// src/controllers/organizationController.js
const { organizationService } = require('../services');
const { getPaginationOptions, getPaginationMetadata } = require('../utils/paginationUtils');

/**
 * Organization controller responsible for handling organization-related requests
 */
class OrganizationController {
  /**
   * List organizations with pagination and filtering
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async listOrganizations(req, res, next) {
    try {
      // Get pagination options from query params
      const paginationOptions = getPaginationOptions(req.query);
      
      // Get filter options
      const filters = {
        name: req.query.name,
        isActive: req.query.isActive,
        plan: req.query.plan,
        sort: req.query.sort,
        order: req.query.order
      };
      
      // Get organizations with count
      const result = await organizationService.findAndCountAllWithFilters(
        filters,
        {
          limit: paginationOptions.limit,
          offset: paginationOptions.offset
        }
      );
      
      // Get pagination metadata
      const pagination = getPaginationMetadata(paginationOptions, result.count);
      
      res.json({
        status: 'success',
        data: result.rows,
        pagination
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get organization by ID
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async getOrganizationById(req, res, next) {
    try {
      const organization = await organizationService.findById(req.params.organizationId);
      
      res.json({
        status: 'success',
        data: organization
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get organization by slug
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async getOrganizationBySlug(req, res, next) {
    try {
      // Organization is already loaded in the tenant middleware
      res.json({
        status: 'success',
        data: req.organization
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Create a new organization
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async createOrganization(req, res, next) {
    try {
      const organization = await organizationService.create(req.body);
      
      res.status(201).json({
        status: 'success',
        data: organization
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Update an organization
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async updateOrganization(req, res, next) {
    try {
      const organization = await organizationService.update(req.params.organizationId, req.body);
      
      res.json({
        status: 'success',
        data: organization
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Update organization settings
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async updateOrganizationSettings(req, res, next) {
    try {
      const organization = await organizationService.updateSettings(req.params.organizationId, req.body);
      
      res.json({
        status: 'success',
        data: organization
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Update organization theme settings
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async updateOrganizationThemeSettings(req, res, next) {
    try {
      const organization = await organizationService.updateThemeSettings(req.params.organizationId, req.body);
      
      res.json({
        status: 'success',
        data: organization
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Delete an organization
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async deleteOrganization(req, res, next) {
    try {
      await organizationService.delete(req.params.organizationId);
      
      res.json({
        status: 'success',
        data: null
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new OrganizationController();