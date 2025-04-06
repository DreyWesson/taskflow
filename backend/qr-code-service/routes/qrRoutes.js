const express = require('express');
const { QRController, EventController } = require('../controllers/qrController');
const { checkRole } = require('../middleware/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: QR Codes
 *   description: QR code generation and validation
 */

// Create route handler factory
// const createRoutes = (redisClient) => {
//   const express = require("express");
//   const router = express.Router();

//   // Initialize controllers
//   const qrController = new QRController(redisClient);
//   const eventController = new EventController(redisClient);

//   // QR Code Operations
//   router.post("/generate", qrController.generateQRCode.bind(qrController));
//   router.post("/validate", qrController.validateQRCode.bind(qrController));
//   router.post("/batch", qrController.generateBatchQRCodes.bind(qrController));
//   router.get("/:qrId", qrController.getQRCodeById.bind(qrController));
  
//   // Fallback Code Operations
//   router.post("/validate/fallback", qrController.validateFallbackCode.bind(qrController));
//   router.get("/fallback/:eventId/:fallbackCode", qrController.getGuestByFallbackCode.bind(qrController));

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
const createRoutes = (redisClient) => {
  const express = require("express");
  const router = express.Router();

  // Initialize controllers
  const qrController = new QRController(redisClient);
  const eventController = new EventController(redisClient);

  // QR Code Operations
  router.post("/generate", qrController.generateQRCode.bind(qrController));
  router.post("/validate", qrController.validateQRCode.bind(qrController));
  router.post("/validate/fallback", qrController.validateFallbackCode.bind(qrController));
  router.post("/batch", qrController.generateBatchQRCodes.bind(qrController));
  router.get("/:qrId", qrController.getQRCodeById.bind(qrController));
  router.get("/fallback/:eventId/:fallbackCode", qrController.getGuestByFallbackCode.bind(qrController));
  router.get("/events/:eventId/qrstats", qrController.getEventQRStats.bind(qrController));

  // QR Type Configuration
  router.post(
    "/events/:eventId/configure",
    eventController.configureQRTypes.bind(eventController)
  );
  router.get(
    "/events/:eventId/types",
    eventController.getQRTypes.bind(eventController)
  );
  router.get(
    "/events/:eventId/stats",
    eventController.getEventStats.bind(eventController)
  );

  return router;
};
module.exports = createRoutes;
