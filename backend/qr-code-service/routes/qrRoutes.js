// const express = require('express');
// const { QRController, EventController } = require('../controllers/qrController');
// const { checkRole } = require('../middleware/authMiddleware');

// /**
//  * @swagger
//  * tags:
//  *   name: QR Codes
//  *   description: QR code generation and validation
//  */

// // Create route handler factory
// // const createRoutes = (redisClient) => {
// //   const express = require("express");
// //   const router = express.Router();

// //   // Initialize controllers
// //   const qrController = new QRController(redisClient);
// //   const eventController = new EventController(redisClient);

// //   // QR Code Operations
// //   router.post("/generate", qrController.generateQRCode.bind(qrController));
// //   router.post("/validate", qrController.validateQRCode.bind(qrController));
// //   router.post("/batch", qrController.generateBatchQRCodes.bind(qrController));
// //   router.get("/:qrId", qrController.getQRCodeById.bind(qrController));
  
// //   // Fallback Code Operations
// //   router.post("/validate/fallback", qrController.validateFallbackCode.bind(qrController));
// //   router.get("/fallback/:eventId/:fallbackCode", qrController.getGuestByFallbackCode.bind(qrController));

// //   // QR Type Configuration
// //   router.post(
// //     "/events/:eventId/configure",
// //     eventController.configureQRTypes.bind(eventController)
// //   );
// //   router.get(
// //     "/events/:eventId/types",
// //     eventController.getQRTypes.bind(eventController)
// //   );
// //   router.get(
// //     "/events/:eventId/stats",
// //     eventController.getEventStats.bind(eventController)
// //   );

// //   return router;
// // };
// const createRoutes = (redisClient) => {
//   const express = require("express");
//   const router = express.Router();

//   // Initialize controllers
//   const qrController = new QRController(redisClient);
//   const eventController = new EventController(redisClient);

//   // QR Code Operations
//   router.post("/generate", qrController.generateQRCode.bind(qrController));
//   router.post("/validate", qrController.validateQRCode.bind(qrController));
//   router.post("/validate/fallback", qrController.validateFallbackCode.bind(qrController));
//   router.post("/batch", qrController.generateBatchQRCodes.bind(qrController));
//   router.get("/:qrId", qrController.getQRCodeById.bind(qrController));
//   router.get("/fallback/:eventId/:fallbackCode", qrController.getGuestByFallbackCode.bind(qrController));
//   router.get("/events/:eventId/qrstats", qrController.getEventQRStats.bind(qrController));

//   // QR Type Configuration
//   router.post(
//     "/events/:eventId/configure",
//     eventController.configureQRTypes.bind(eventController)
//   );
//   router.get(
//     "/events/:eventId/types",
//     eventController.getQRTypes.bind(eventController)
//   );
//   router.get(
//     "/events/:eventId/stats",
//     eventController.getEventStats.bind(eventController)
//   );

//   return router;
// };
// module.exports = createRoutes;

const express = require('express');
const { QRController, EventController } = require('../controllers/qrController');
const { authMiddleware, checkRole } = require('../middleware/authMiddleware');

// TEMPORARY FAKE AUTH MIDDLEWARE
function fakeAuthMiddleware(req, res, next) {
  // Simulate a decoded user object (you can customize this)
  req.user = {
    id: "fake-user-id",
    email: "fakeuser@example.com",
    role: "admin",
  };
  // Continue to the next middleware or route
  next();
}

/**
 * Create QR code routes with Redis and PostgreSQL connections
 * @param {Object} redisClient - Redis client instance
 * @param {Object} db - Database connection and models
 * @returns {Object} Express router
 */
function createQrRoutes(redisClient, db) {
  const router = express.Router();

  console.log('Creating routes with DB:', !!db);
  console.log('DB has sequelize:', !!(db && db.sequelize));
  
  // Initialize controllers with Redis and PostgreSQL
  const qrController = new QRController(redisClient, db);
  const eventController = new EventController(redisClient, db);
  
  // QR code generation and management
  // router.post('/generate', authMiddleware, qrController.generateQRCode.bind(qrController));
  // router.post('/batch', authMiddleware, qrController.generateBatchQRCodes.bind(qrController));
  // router.get('/:qrId', authMiddleware, qrController.getQRCodeById.bind(qrController));

  router.post('/generate', fakeAuthMiddleware, qrController.generateQRCode.bind(qrController));
  router.post('/batch', fakeAuthMiddleware, qrController.generateBatchQRCodes.bind(qrController));
  router.get('/:qrId', fakeAuthMiddleware, qrController.getQRCodeById.bind(qrController));
  
  // QR code validation
  router.post('/validate', qrController.validateQRCode.bind(qrController));
  router.post('/validate/fallback', qrController.validateFallbackCode.bind(qrController));
  
  // Guest lookup by fallback code
  router.get('/guest/:eventId/:fallbackCode', authMiddleware, qrController.getGuestByFallbackCode.bind(qrController));
  
  // Event configuration
  router.post('/event/config', authMiddleware, checkRole(['admin', 'event-owner']), eventController.configureQRTypes.bind(eventController));
  router.get('/event/:eventId/config', authMiddleware, eventController.getQRTypes.bind(eventController));
  router.get('/event/:eventId/stats', authMiddleware, eventController.getEventQRStats.bind(eventController));
  
  return router;
}

module.exports = createQrRoutes;