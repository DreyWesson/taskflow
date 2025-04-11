// // // src/controllers/eventController.js
// // const { eventService } = require('../services');
// // const { getPaginationOptions, getPaginationMetadata } = require('../utils/paginationUtils');

// // /**
// //  * Event controller responsible for handling event-related requests
// //  */
// // class EventController {
// //   /**
// //    * Get event by slug
// //    * @param {Object} req - Express request object
// //    * @param {Object} res - Express response object
// //    * @param {Function} next - Express next function
// //    */
// //   async getEventBySlug(req, res, next) {
// //     try {
// //       const { eventSlug } = req.params;
// //       const event = await eventService.findBySlugWithDetails(eventSlug);
      
// //       res.json({
// //         status: 'success',
// //         data: event
// //       });
// //     } catch (error) {
// //       next(error);
// //     }
// //   }

// //   /**
// //    * Get event statistics
// //    * @param {Object} req - Express request object
// //    * @param {Object} res - Express response object
// //    * @param {Function} next - Express next function
// //    */
// //   async getEventStatistics(req, res, next) {
// //     try {
// //       const { eventSlug } = req.params;
// //       const event = await eventService.findBySlug(eventSlug);
// //       const statistics = await eventService.getEventStatistics(event.id);
      
// //       res.json({
// //         status: 'success',
// //         data: statistics
// //       });
// //     } catch (error) {
// //       next(error);
// //     }
// //   }

// //   /**
// //    * List events with pagination and filtering
// //    * @param {Object} req - Express request object
// //    * @param {Object} res - Express response object
// //    * @param {Function} next - Express next function
// //    */
// //   async listEvents(req, res, next) {
// //     try {
// //       // Get pagination options from query params
// //       const paginationOptions = getPaginationOptions(req.query);
      
// //       // Get filter options
// //       const filters = {
// //         status: req.query.status,
// //         eventType: req.query.eventType,
// //         visibility: req.query.visibility
// //       };
      
// //       // Get events with count
// //       const { count, rows: events } = await eventService.findAndCountAllWithFilters(
// //         filters, 
// //         { 
// //           limit: paginationOptions.limit, 
// //           offset: paginationOptions.offset 
// //         }
// //       );
      
// //       // Get pagination metadata
// //       const pagination = getPaginationMetadata(paginationOptions, count);
      
// //       res.json({
// //         status: 'success',
// //         data: events,
// //         pagination
// //       });
// //     } catch (error) {
// //       next(error);
// //     }
// //   }

// //   /**
// //    * Create a new event
// //    * @param {Object} req - Express request object
// //    * @param {Object} res - Express response object
// //    * @param {Function} next - Express next function
// //    */
// //   async createEvent(req, res, next) {
// //     try {
// //       const event = await eventService.create(req.body);
      
// //       res.status(201).json({
// //         status: 'success',
// //         data: event
// //       });
// //     } catch (error) {
// //       next(error);
// //     }
// //   }

// //   /**
// //    * Update an event
// //    * @param {Object} req - Express request object
// //    * @param {Object} res - Express response object
// //    * @param {Function} next - Express next function
// //    */
// //   async updateEvent(req, res, next) {
// //     try {
// //       const { eventId } = req.params;
// //       const event = await eventService.update(eventId, req.body);
      
// //       res.json({
// //         status: 'success',
// //         data: event
// //       });
// //     } catch (error) {
// //       next(error);
// //     }
// //   }

// //   /**
// //    * Delete an event (soft delete)
// //    * @param {Object} req - Express request object
// //    * @param {Object} res - Express response object
// //    * @param {Function} next - Express next function
// //    */
// //   async deleteEvent(req, res, next) {
// //     try {
// //       const { eventId } = req.params;
// //       await eventService.delete(eventId);
      
// //       res.json({
// //         status: 'success',
// //         data: null
// //       });
// //     } catch (error) {
// //       next(error);
// //     }
// //   }

// //   /**
// //    * Publish an event
// //    * @param {Object} req - Express request object
// //    * @param {Object} res - Express response object
// //    * @param {Function} next - Express next function
// //    */
// //   async publishEvent(req, res, next) {
// //     try {
// //       const { eventId } = req.params;
// //       const event = await eventService.publishEvent(eventId);
      
// //       res.json({
// //         status: 'success',
// //         data: event
// //       });
// //     } catch (error) {
// //       next(error);
// //     }
// //   }
// // }

// // module.exports = new EventController();

// // src/controllers/eventController.js
// const { eventService } = require('../services');
// const { getPaginationOptions, getPaginationMetadata } = require('../utils/paginationUtils');

// /**
//  * Event controller responsible for handling event-related requests
//  */
// class EventController {
//   /**
//    * Get event by ID
//    * @param {Object} req - Express request object
//    * @param {Object} res - Express response object
//    * @param {Function} next - Express next function
//    */
//   async getEventById(req, res, next) {
//     try {
//       const { eventId } = req.params;
//       const event = await eventService.findById(eventId);
      
//       res.json({
//         status: 'success',
//         data: event
//       });
//     } catch (error) {
//       next(error);
//     }
//   }

//   /**
//    * Get event by slug
//    * @param {Object} req - Express request object
//    * @param {Object} res - Express response object
//    * @param {Function} next - Express next function
//    */
//   async getEventBySlug(req, res, next) {
//     try {
//       const { eventId } = req.params;
//       const event = await eventService.findBySlugWithDetails(eventId);
      
//       res.json({
//         status: 'success',
//         data: event
//       });
//     } catch (error) {
//       next(error);
//     }
//   }

//   /**
//    * Get event statistics
//    * @param {Object} req - Express request object
//    * @param {Object} res - Express response object
//    * @param {Function} next - Express next function
//    */
//   async getEventStatistics(req, res, next) {
//     try {
//       const { eventId } = req.params;
//       const statistics = await eventService.getEventStatistics(eventId);
      
//       res.json({
//         status: 'success',
//         data: statistics
//       });
//     } catch (error) {
//       next(error);
//     }
//   }

//   /**
//    * List events with pagination and filtering
//    * @param {Object} req - Express request object
//    * @param {Object} res - Express response object
//    * @param {Function} next - Express next function
//    */
//   async listEvents(req, res, next) {
//     try {
//       // Get pagination options from query params
//       const paginationOptions = getPaginationOptions(req.query);
      
//       // Get filter options
//       const filters = {
//         status: req.query.status,
//         eventType: req.query.eventType,
//         visibility: req.query.visibility
//       };
      
//       // Get events with count
//       const { count, rows: events } = await eventService.findAndCountAllWithFilters(
//         filters, 
//         { 
//           limit: paginationOptions.limit, 
//           offset: paginationOptions.offset,
//           order: [['createdAt', 'DESC']]
//         }
//       );
      
//       // Get pagination metadata
//       const pagination = getPaginationMetadata(paginationOptions, count);
      
//       res.json({
//         status: 'success',
//         data: events,
//         pagination
//       });
//     } catch (error) {
//       next(error);
//     }
//   }

//   /**
//    * Create a new event
//    * @param {Object} req - Express request object
//    * @param {Object} res - Express response object
//    * @param {Function} next - Express next function
//    */
//   async createEvent(req, res, next) {
//     try {
//       const event = await eventService.create(req.body);
      
//       res.status(201).json({
//         status: 'success',
//         data: event
//       });
//     } catch (error) {
//       next(error);
//     }
//   }

//   /**
//    * Update an event
//    * @param {Object} req - Express request object
//    * @param {Object} res - Express response object
//    * @param {Function} next - Express next function
//    */
//   async updateEvent(req, res, next) {
//     try {
//       const { eventId } = req.params;
//       const event = await eventService.update(eventId, req.body);
      
//       res.json({
//         status: 'success',
//         data: event
//       });
//     } catch (error) {
//       next(error);
//     }
//   }

//   /**
//    * Update event settings
//    * @param {Object} req - Express request object
//    * @param {Object} res - Express response object
//    * @param {Function} next - Express next function
//    */
//   async updateEventSettings(req, res, next) {
//     try {
//       const { eventId } = req.params;
//       const event = await eventService.updateSettings(eventId, req.body);
      
//       res.json({
//         status: 'success',
//         data: event
//       });
//     } catch (error) {
//       next(error);
//     }
//   }

//   /**
//    * Delete an event (soft delete)
//    * @param {Object} req - Express request object
//    * @param {Object} res - Express response object
//    * @param {Function} next - Express next function
//    */
//   async deleteEvent(req, res, next) {
//     try {
//       const { eventId } = req.params;
//       await eventService.delete(eventId);
      
//       res.json({
//         status: 'success',
//         data: null
//       });
//     } catch (error) {
//       next(error);
//     }
//   }

//   /**
//    * Publish an event
//    * @param {Object} req - Express request object
//    * @param {Object} res - Express response object
//    * @param {Function} next - Express next function
//    */
//   async publishEvent(req, res, next) {
//     try {
//       const { eventId } = req.params;
//       const event = await eventService.publishEvent(eventId);
      
//       res.json({
//         status: 'success',
//         data: event
//       });
//     } catch (error) {
//       next(error);
//     }
//   }

//   /**
//    * Unpublish an event
//    * @param {Object} req - Express request object
//    * @param {Object} res - Express response object
//    * @param {Function} next - Express next function
//    */
//   async unpublishEvent(req, res, next) {
//     try {
//       const { eventId } = req.params;
//       const event = await eventService.unpublishEvent(eventId);
      
//       res.json({
//         status: 'success',
//         data: event
//       });
//     } catch (error) {
//       next(error);
//     }
//   }

//   /**
//    * Archive an event
//    * @param {Object} req - Express request object
//    * @param {Object} res - Express response object
//    * @param {Function} next - Express next function
//    */
//   async archiveEvent(req, res, next) {
//     try {
//       const { eventId } = req.params;
//       const event = await eventService.archiveEvent(eventId);
      
//       res.json({
//         status: 'success',
//         data: event
//       });
//     } catch (error) {
//       next(error);
//     }
//   }
// }

// module.exports = new EventController();
// src/controllers/eventController.js
const { eventService } = require('../services');
const { getPaginationOptions, getPaginationMetadata } = require('../utils/paginationUtils');

/**
 * Event controller responsible for handling event-related requests
 */
class EventController {
  /**
   * Get event by ID
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async getEventById(req, res, next) {
    try {
      const { eventId } = req.params;
      const event = await eventService.findById(eventId);
      
      res.json({
        status: 'success',
        data: event
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get event by slug
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async getEventBySlug(req, res, next) {
    try {
      const { eventSlug } = req.params;
      const event = await eventService.findBySlugWithDetails(eventSlug);
      
      res.json({
        status: 'success',
        data: event
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get event statistics
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async getEventStatistics(req, res, next) {
    try {
      const { eventId } = req.params;
      const statistics = await eventService.getEventStatistics(eventId);
      
      res.json({
        status: 'success',
        data: statistics
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * List events with pagination and filtering
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async listEvents(req, res, next) {
    try {
      // Get pagination options from query params
      const paginationOptions = getPaginationOptions(req.query);
      
      // Get filter options
      const filters = {
        status: req.query.status,
        eventType: req.query.eventType,
        visibility: req.query.visibility
      };
      
      // Get events with count
      const { count, rows: events } = await eventService.findAndCountAllWithFilters(
        filters, 
        { 
          limit: paginationOptions.limit, 
          offset: paginationOptions.offset,
          order: [['createdAt', 'DESC']]
        }
      );
      
      // Get pagination metadata
      const pagination = getPaginationMetadata(paginationOptions, count);
      
      res.json({
        status: 'success',
        data: events,
        pagination
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Create a new event
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async createEvent(req, res, next) {
    try {
      const event = await eventService.create(req.body);
      
      res.status(201).json({
        status: 'success',
        data: event
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Update an event
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async updateEvent(req, res, next) {
    try {
      const { eventId } = req.params;
      const event = await eventService.update(eventId, req.body);
      
      res.json({
        status: 'success',
        data: event
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Update event settings
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async updateEventSettings(req, res, next) {
    try {
      const { eventId } = req.params;
      const event = await eventService.updateSettings(eventId, req.body);
      
      res.json({
        status: 'success',
        data: event
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Delete an event (soft delete)
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async deleteEvent(req, res, next) {
    try {
      const { eventId } = req.params;
      await eventService.delete(eventId);
      
      res.json({
        status: 'success',
        data: null
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Publish an event
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async publishEvent(req, res, next) {
    try {
      const { eventId } = req.params;
      const event = await eventService.publishEvent(eventId);
      
      res.json({
        status: 'success',
        data: event
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Unpublish an event
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async unpublishEvent(req, res, next) {
    try {
      const { eventId } = req.params;
      const event = await eventService.unpublishEvent(eventId);
      
      res.json({
        status: 'success',
        data: event
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Archive an event
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  async archiveEvent(req, res, next) {
    try {
      const { eventId } = req.params;
      const event = await eventService.archiveEvent(eventId);
      
      res.json({
        status: 'success',
        data: event
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new EventController();