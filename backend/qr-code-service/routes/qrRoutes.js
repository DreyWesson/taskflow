// routes/qrRoutes.js
const express = require('express');
const router = express.Router();
const qrController = require('../controllers/qrController');
const { checkRole } = require('../middleware/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: QR Codes
 *   description: QR code generation and validation
 */

// Generate a single QR code
router.post('/generate', qrController.generateQRCode);

// Validate a QR code
router.post('/validate', qrController.validateQRCode);

// Generate batch QR codes
router.post('/batch', qrController.generateBatchQRCodes);

// Get a specific QR code by ID
router.get('/:qrId', qrController.getQRCodeById);

// Process check-in with a QR code
router.post('/check-in', checkRole('event-staff'), qrController.processCheckIn);

// Get QR code statistics for an event
router.get('/event/:eventId/stats', checkRole(['event-owner', 'admin']), qrController.getEventQRStats);

module.exports = router;