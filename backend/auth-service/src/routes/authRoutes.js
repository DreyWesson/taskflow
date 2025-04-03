// src/routes/authRoutes.js
const express = require('express');
const rateLimit = require('express-rate-limit');
const authController = require('../controllers/authController');
const { 
  authenticate, 
  refreshTokenMiddleware,
  generateCsrfToken,
  csrfProtection
} = require('../middlewares/authMiddleware');

const router = express.Router();

// Apply rate limiting to all auth routes
const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  message: 'Too many authentication attempts, please try again later'
});

// More stringent rate limiting for sensitive routes
const loginRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10, // limit each IP to 10 login requests per hour
  standardHeaders: true,
  legacyHeaders: false,
  message: 'Too many login attempts, please try again later'
});

// Public routes
router.post('/register', authRateLimiter, generateCsrfToken, csrfProtection, authController.register);
router.post('/login', loginRateLimiter, generateCsrfToken, csrfProtection, authController.login);
router.post('/refresh-token', authRateLimiter, refreshTokenMiddleware, authController.refreshToken);
router.post('/verify-email', authRateLimiter, authController.verifyEmail);
router.post('/forgot-password', authRateLimiter, authController.forgotPassword);
router.post('/reset-password', authRateLimiter, csrfProtection, authController.resetPassword);

// Protected routes - require authentication
router.use(refreshTokenMiddleware);  // Middleware to extract refresh token from cookie

router.post('/logout', authenticate, authController.logout);
router.get('/me', authenticate, generateCsrfToken, authController.getMe);
router.post('/revoke-session', authenticate, csrfProtection, authController.revokeSession);
router.post('/revoke-all-sessions', authenticate, csrfProtection, authController.revokeAllSessions);
router.post('/change-password', authenticate, csrfProtection, authController.changePassword);
router.post('/setup-mfa', authenticate, csrfProtection, authController.setupMfa);
router.post('/verify-mfa', authenticate, csrfProtection, authController.verifyMfa);
router.post('/disable-mfa', authenticate, csrfProtection, authController.disableMfa);

// Social authentication routes (if implemented)
// router.get('/social/google', authController.googleAuth);
// router.get('/social/google/callback', authController.googleCallback);
// router.get('/social/facebook', authController.facebookAuth);
// router.get('/social/facebook/callback', authController.facebookCallback);

module.exports = router;