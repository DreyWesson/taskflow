/**
 * Authentication API Routes
 * Handles authentication, registration, password management, and MFA
 */

const express = require('express');
const Joi = require('joi');
const { asyncHandler } = require('../utils/apiError');
const { validate } = require('../middlewares/validation/validationMiddleware');
const authMiddleware = require('../middlewares/auth/authMiddleware');
const rateLimiter = require('../middlewares/security/rateLimitMiddleware');
const { schemas } = require('../middlewares/validation/validationMiddleware');
const authService = require('../services/auth');
const userService = require('../services/user');
const config = require('../config');

const router = express.Router();

/**
 * Extract request context from the request
 * @param {Object} req - Express request object
 * @returns {Object} Request context
 */
const getRequestContext = (req) => {
  return {
    ip: req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress,
    userAgent: req.headers['user-agent'],
    device: req.body.device || { type: 'unknown' }
  };
};

/**
 * @route POST /auth/register
 * @desc Register a new user
 * @access Public
 */
router.post(
  '/register',
  rateLimiter.signup(),
  validate({ body: schemas.auth.register }),
  asyncHandler(async (req, res) => {
    const context = getRequestContext(req);
    const result = await authService.register(req.body, context);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      requireEmailVerification: result.requireEmailVerification,
      user: {
        id: result.user.id,
        email: result.user.email,
        firstName: result.user.firstName,
        lastName: result.user.lastName,
        isEmailVerified: result.user.isEmailVerified
      }
    });
  })
);

/**
 * @route POST /auth/login
 * @desc Authenticate a user
 * @access Public
 */
router.post(
  '/login',
  rateLimiter.login(),
  validate({ body: schemas.auth.login }),
  asyncHandler(async (req, res) => {
    const context = getRequestContext(req);
    const result = await authService.login(
      {
        email: req.body.email,
        password: req.body.password
      },
      context
    );

    // If MFA is required, don't send tokens yet
    if (result.requiresMfa) {
      return res.status(200).json({
        success: true,
        message: 'MFA verification required',
        requiresMfa: true,
        userId: result.user.id
      });
    }

    // Set refresh token as HTTP-only cookie if configured
    if (config.cookies.useHttpOnly) {
      res.cookie(config.cookies.refreshTokenName, result.tokens.refreshToken, {
        httpOnly: true,
        secure: config.cookies.secure,
        sameSite: config.cookies.sameSite,
        maxAge: config.cookies.maxAge
      });
    }

    // Send response with tokens (or just access token if using cookie for refresh)
    res.status(200).json({
      success: true,
      message: 'Login successful',
      user: {
        id: result.user.id,
        email: result.user.email,
        firstName: result.user.firstName,
        lastName: result.user.lastName,
        isEmailVerified: result.user.isEmailVerified
      },
      tokens: {
        accessToken: result.tokens.accessToken,
        ...(config.cookies.useHttpOnly ? {} : { refreshToken: result.tokens.refreshToken })
      }
    });
  })
);

/**
 * @route POST /auth/mfa/verify
 * @desc Verify MFA token
 * @access Public
 */
router.post(
  '/mfa/verify',
  rateLimiter.login(),
  validate({
    body: Joi.object({
      userId: Joi.string().required(),
      token: Joi.string().required()
    })
  }),
  asyncHandler(async (req, res) => {
    const context = getRequestContext(req);
    const result = await authService.verifyMfa(
      req.body.userId,
      req.body.token,
      context
    );

    // Set refresh token as HTTP-only cookie if configured
    if (config.cookies.useHttpOnly) {
      res.cookie(config.cookies.refreshTokenName, result.tokens.refreshToken, {
        httpOnly: true,
        secure: config.cookies.secure,
        sameSite: config.cookies.sameSite,
        maxAge: config.cookies.maxAge
      });
    }

    res.status(200).json({
      success: true,
      message: 'MFA verification successful',
      user: {
        id: result.user.id,
        email: result.user.email,
        firstName: result.user.firstName,
        lastName: result.user.lastName
      },
      tokens: {
        accessToken: result.tokens.accessToken,
        ...(config.cookies.useHttpOnly ? {} : { refreshToken: result.tokens.refreshToken })
      }
    });
  })
);

/**
 * @route POST /auth/mfa/verify-backup
 * @desc Verify MFA backup code
 * @access Public
 */
router.post(
  '/mfa/verify-backup',
  rateLimiter.login(),
  validate({
    body: Joi.object({
      userId: Joi.string().required(),
      backupCode: Joi.string().required()
    })
  }),
  asyncHandler(async (req, res) => {
    const context = getRequestContext(req);
    const result = await authService.verifyBackupCode(
      req.body.userId,
      req.body.backupCode,
      context
    );

    // Set refresh token as HTTP-only cookie if configured
    if (config.cookies.useHttpOnly) {
      res.cookie(config.cookies.refreshTokenName, result.tokens.refreshToken, {
        httpOnly: true,
        secure: config.cookies.secure,
        sameSite: config.cookies.sameSite,
        maxAge: config.cookies.maxAge
      });
    }

    res.status(200).json({
      success: true,
      message: 'Backup code verification successful',
      user: {
        id: result.user.id,
        email: result.user.email,
        firstName: result.user.firstName,
        lastName: result.user.lastName
      },
      tokens: {
        accessToken: result.tokens.accessToken,
        ...(config.cookies.useHttpOnly ? {} : { refreshToken: result.tokens.refreshToken })
      }
    });
  })
);

/**
 * @route POST /auth/refresh-token
 * @desc Refresh access token
 * @access Public
 */
router.post(
  '/refresh-token',
  rateLimiter.standard(),
  validate({
    body: Joi.object({
      refreshToken: Joi.string().when('$useHttpOnlyCookies', {
        is: true,
        then: Joi.forbidden(),
        otherwise: Joi.required()
      })
    }).unknown(true)
  }),
  asyncHandler(async (req, res) => {
    const context = getRequestContext(req);
    
    // Get refresh token from cookie or request body
    const refreshToken = config.cookies.useHttpOnly
      ? req.cookies[config.cookies.refreshTokenName]
      : req.body.refreshToken;
      
    if (!refreshToken) {
      return res.status(401).json({
        success: false,
        message: 'Refresh token is required'
      });
    }

    const tokens = await authService.refreshToken(refreshToken, context);

    // Update refresh token cookie if using HTTP-only cookies
    if (config.cookies.useHttpOnly) {
      res.cookie(config.cookies.refreshTokenName, tokens.refreshToken, {
        httpOnly: true,
        secure: config.cookies.secure,
        sameSite: config.cookies.sameSite,
        maxAge: config.cookies.maxAge
      });
    }

    res.status(200).json({
      success: true,
      message: 'Token refreshed successfully',
      tokens: {
        accessToken: tokens.accessToken,
        ...(config.cookies.useHttpOnly ? {} : { refreshToken: tokens.refreshToken })
      }
    });
  })
);

/**
 * @route POST /auth/logout
 * @desc Logout user
 * @access Private
 */
router.post(
  '/logout',
  authMiddleware.requireAuth(),
  validate({
    body: Joi.object({
      refreshToken: Joi.string().when('$useHttpOnlyCookies', {
        is: true,
        then: Joi.forbidden(),
        otherwise: Joi.string()
      }),
      allDevices: Joi.boolean().default(false)
    }).unknown(true)
  }),
  asyncHandler(async (req, res) => {
    const userId = req.user.id;
    const context = getRequestContext(req);
    
    // Get refresh token from cookie or request body
    const refreshToken = config.cookies.useHttpOnly
      ? req.cookies[config.cookies.refreshTokenName]
      : req.body.refreshToken;

    await authService.logout(
      userId,
      refreshToken,
      req.body.allDevices,
      context
    );

    // Clear refresh token cookie if using HTTP-only cookies
    if (config.cookies.useHttpOnly) {
      res.clearCookie(config.cookies.refreshTokenName);
    }

    res.status(200).json({
      success: true,
      message: 'Logout successful'
    });
  })
);

/**
 * @route POST /auth/verify-email
 * @desc Verify email with token
 * @access Public
 */
router.post(
  '/verify-email',
  rateLimiter.standard(),
  validate({
    body: schemas.auth.verifyEmail
  }),
  asyncHandler(async (req, res) => {
    await userService.verifyEmail(req.body.token);

    res.status(200).json({
      success: true,
      message: 'Email verified successfully'
    });
  })
);

/**
 * @route POST /auth/resend-verification
 * @desc Resend verification email
 * @access Public
 */
router.post(
  '/resend-verification',
  rateLimiter.standard(),
  validate({
    body: Joi.object({
      email: Joi.string().email().required()
    })
  }),
  asyncHandler(async (req, res) => {
    await userService.requestEmailVerification(req.body.email);

    res.status(200).json({
      success: true,
      message: 'Verification email sent if account exists'
    });
  })
);

/**
 * @route POST /auth/forgot-password
 * @desc Request password reset
 * @access Public
 */
router.post(
  '/forgot-password',
  rateLimiter.passwordReset(),
  validate({
    body: Joi.object({
      email: Joi.string().email().required()
    })
  }),
  asyncHandler(async (req, res) => {
    await userService.requestPasswordReset(req.body.email);

    res.status(200).json({
      success: true,
      message: 'Password reset instructions sent if account exists'
    });
  })
);

/**
 * @route POST /auth/reset-password
 * @desc Reset password with token
 * @access Public
 */
router.post(
  '/reset-password',
  rateLimiter.passwordReset(),
  validate({
    body: schemas.auth.resetPassword
  }),
  asyncHandler(async (req, res) => {
    await userService.resetPassword(req.body.token, req.body.password);

    res.status(200).json({
      success: true,
      message: 'Password reset successful'
    });
  })
);

/**
 * @route POST /auth/change-password
 * @desc Change user password
 * @access Private
 */
router.post(
  '/change-password',
  authMiddleware.requireAuth(),
  validate({
    body: schemas.auth.changePassword
  }),
  asyncHandler(async (req, res) => {
    await userService.changePassword(
      req.user.id,
      req.body.currentPassword,
      req.body.newPassword
    );

    res.status(200).json({
      success: true,
      message: 'Password changed successfully'
    });
  })
);

/**
 * @route GET /auth/sessions
 * @desc Get active sessions
 * @access Private
 */
router.get(
  '/sessions',
  authMiddleware.requireAuth(),
  asyncHandler(async (req, res) => {
    const sessions = await authService.getActiveSessions(req.user.id);

    res.status(200).json({
      success: true,
      sessions
    });
  })
);

/**
 * @route DELETE /auth/sessions/:sessionId
 * @desc Terminate a session
 * @access Private
 */
router.delete(
  '/sessions/:sessionId',
  authMiddleware.requireAuth(),
  asyncHandler(async (req, res) => {
    await authService.terminateSession(req.user.id, req.params.sessionId);

    res.status(200).json({
      success: true,
      message: 'Session terminated successfully'
    });
  })
);

/**
 * @route GET /auth/security-events
 * @desc Get security events for the current user
 * @access Private
 */
router.get(
  '/security-events',
  authMiddleware.requireAuth(),
  asyncHandler(async (req, res) => {
    const events = await authService.getSecurityEvents(req.user.id, {
      limit: req.query.limit ? parseInt(req.query.limit) : 50,
      offset: req.query.offset ? parseInt(req.query.offset) : 0
    });

    res.status(200).json({
      success: true,
      events
    });
  })
);

/**
 * MFA Setup and Management Routes
 */

/**
 * @route POST /auth/mfa/setup
 * @desc Initialize MFA setup
 * @access Private
 */
router.post(
  '/mfa/setup',
  authMiddleware.requireAuth(),
  asyncHandler(async (req, res) => {
    const setupInfo = await userService.initiateMfaSetup(req.user.id);

    res.status(200).json({
      success: true,
      message: 'MFA setup initiated',
      secret: setupInfo.secret,
      qrCode: setupInfo.qrCode
    });
  })
);

/**
 * @route POST /auth/mfa/confirm
 * @desc Complete MFA setup with verification
 * @access Private
 */
router.post(
  '/mfa/confirm',
  authMiddleware.requireAuth(),
  validate({
    body: Joi.object({
      token: Joi.string().required()
    })
  }),
  asyncHandler(async (req, res) => {
    const result = await userService.completeMfaSetup(req.user.id, req.body.token);

    res.status(200).json({
      success: true,
      message: 'MFA enabled successfully',
      backupCodes: result.backupCodes
    });
  })
);

/**
 * @route DELETE /auth/mfa
 * @desc Disable MFA
 * @access Private
 */
router.delete(
  '/mfa',
  authMiddleware.requireAuth(),
  validate({
    body: Joi.object({
      password: Joi.string().required()
    })
  }),
  asyncHandler(async (req, res) => {
    await userService.disableMfa(req.user.id, req.body.password);

    res.status(200).json({
      success: true,
      message: 'MFA disabled successfully'
    });
  })
);

/**
 * @route GET /auth/me
 * @desc Get current user profile
 * @access Private
 */
router.get(
  '/me',
  authMiddleware.requireAuth(),
  asyncHandler(async (req, res) => {
    res.status(200).json({
      success: true,
      user: req.user
    });
  })
);

module.exports = router;