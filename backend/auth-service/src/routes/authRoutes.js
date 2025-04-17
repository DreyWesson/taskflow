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
 * @swagger
 * tags:
 *   name: Authentication
 *   description: User authentication and authorization operations
 */
/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new user
 *     description: Create a new user account with email and password
 *     tags: [Authentication]
 *     security:
 *       - csrf: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *               - confirmPassword
 *               - firstName
 *               - lastName
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: user@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 minLength: 8
 *                 example: "securePassword123!"
 *               confirmPassword:
 *                 type: string
 *                 format: password
 *                 example: "securePassword123!"
 *               firstName:
 *                 type: string
 *                 example: "John"
 *               lastName:
 *                 type: string
 *                 example: "Doe"
 *     responses:
 *       201:
 *         description: User registered successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "User registered successfully"
 *                 requireEmailVerification:
 *                   type: boolean
 *                   example: true
 *                 user:
 *                   $ref: '#/components/schemas/User'
 *       400:
 *         description: Bad request (validation errors)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             examples:
 *               passwordMismatch:
 *                 value:
 *                   error:
 *                     code: "VALIDATION_ERROR"
 *                     message: "Password and confirmPassword do not match"
 *               invalidEmail:
 *                 value:
 *                   error:
 *                     code: "VALIDATION_ERROR"
 *                     message: "Email must be a valid email address"
 *       409:
 *         description: Email already in use
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             example:
 *               error:
 *                 code: "CONFLICT_ERROR"
 *                 message: "Email is already registered"
 *       403:
 *         description: CSRF token validation failed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             example:
 *               error:
 *                 code: "AUTHORIZATION_ERROR"
 *                 message: "CSRF token validation failed"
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
 * @swagger
 * /auth/login:
 *   post:
 *     summary: User login
 *     description: Authenticate user credentials and generate tokens
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 description: User's email address
 *               password:
 *                 type: string
 *                 description: User's password
 *                 format: password
 *               rememberMe:
 *                 type: boolean
 *                 default: false
 *                 description: Extend token validity if true
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Login successful"
 *                 user:
 *                   $ref: '#/components/schemas/User'
 *                 tokens:
 *                   type: object
 *                   properties:
 *                     accessToken:
 *                       type: string
 *                       description: JWT access token
 *                     refreshToken:
 *                       type: string
 *                       description: JWT refresh token
 *       400:
 *         description: Bad request (e.g., missing credentials)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Authentication failed
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: "Invalid email or password"
 *       403:
 *         description: Account is inactive or email not verified
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   examples:
 *                     emailNotVerified:
 *                       value: "Email not verified"
 *                     accountInactive:
 *                       value: "Account is inactive"
 *                 requiresMfa:
 *                   type: boolean
 *                   description: Indicates if MFA is required
 *                   example: false
 *       429:
 *         description: Too many login attempts
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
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
 * @swagger
 * /auth/mfa/verify:
 *   post:
 *     summary: Verify MFA token
 *     description: Verify multi-factor authentication token for user login
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - token
 *             properties:
 *               userId:
 *                 type: string
 *               token:
 *                 type: string
 *     responses:
 *       200:
 *         description: MFA verification successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 user:
 *                   $ref: '#/components/schemas/User'
 *                 tokens:
 *                   type: object
 *                   properties:
 *                     accessToken:
 *                       type: string
 *                     refreshToken:
 *                       type: string
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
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
 * @swagger
 * /auth/mfa/verify-backup:
 *   post:
 *     summary: Verify MFA backup code
 *     description: Verify multi-factor authentication backup code for user login
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - backupCode
 *             properties:
 *               userId:
 *                 type: string
 *               backupCode:
 *                 type: string
 *     responses:
 *       200:
 *         description: Backup code verification successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 user:
 *                   $ref: '#/components/schemas/User'
 *                 tokens:
 *                   type: object
 *                   properties:
 *                     accessToken:
 *                       type: string
 *                     refreshToken:
 *                       type: string
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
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
 * @swagger
 * /auth/refresh-token:
 *   post:
 *     summary: Refresh authentication tokens
 *     description: Generate new access and refresh tokens using a valid refresh token
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               refreshToken:
 *                 type: string
 *                 description: Valid refresh token (not required if using HTTP-only cookies)
 *     responses:
 *       200:
 *         description: Tokens refreshed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 tokens:
 *                   type: object
 *                   properties:
 *                     accessToken:
 *                       type: string
 *                     refreshToken:
 *                       type: string
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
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
 * @swagger
 * /auth/logout:
 *   post:
 *     summary: User logout
 *     description: Logout user and invalidate tokens
 *     tags: [Authentication]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               refreshToken:
 *                 type: string
 *                 description: Refresh token (not required if using HTTP-only cookies)
 *               allDevices:
 *                 type: boolean
 *                 default: false
 *                 description: Logout from all devices
 *     responses:
 *       200:
 *         description: Logout successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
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
 * @swagger
 * /auth/verify-email:
 *   post:
 *     summary: Verify email address
 *     description: Verify user email using a token sent during registration
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - token
 *             properties:
 *               token:
 *                 type: string
 *     responses:
 *       200:
 *         description: Email verified successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       400:
 *         $ref: '#/components/responses/NotFound'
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
 * @swagger
 * /auth/resend-verification:
 *   post:
 *     summary: Resend email verification
 *     description: Request a new verification email to be sent
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *     responses:
 *       200:
 *         description: Verification email sent if account exists
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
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
 * @swagger
 * /auth/forgot-password:
 *   post:
 *     summary: Request password reset
 *     description: Initiate password reset process by sending reset instructions to email
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *     responses:
 *       200:
 *         description: Password reset instructions sent if account exists
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       429:
 *         description: Too many password reset attempts
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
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
 * @swagger
 * /auth/reset-password:
 *   post:
 *     summary: Reset password
 *     description: Complete password reset process using a valid reset token
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - token
 *               - password
 *               - confirmPassword
 *             properties:
 *               token:
 *                 type: string
 *               password:
 *                 type: string
 *                 minLength: 8
 *               confirmPassword:
 *                 type: string
 *     responses:
 *       200:
 *         description: Password reset successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       400:
 *         $ref: '#/components/responses/NotFound'
 *       429:
 *         description: Too many password reset attempts
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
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
 * @swagger
 * /auth/change-password:
 *   post:
 *     summary: Change password
 *     description: Change user's password after authentication
 *     tags: [Authentication]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - currentPassword
 *               - newPassword
 *               - confirmPassword
 *             properties:
 *               currentPassword:
 *                 type: string
 *               newPassword:
 *                 type: string
 *                 minLength: 8
 *               confirmPassword:
 *                 type: string
 *     responses:
 *       200:
 *         description: Password changed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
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
 * @swagger
 * /auth/sessions:
 *   get:
 *     summary: Get active user sessions
 *     description: Retrieve list of active sessions for the authenticated user
 *     tags: [Authentication]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of active sessions retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 sessions:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                       ipAddress:
 *                         type: string
 *                       userAgent:
 *                         type: string
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                       lastActivity:
 *                         type: string
 *                         format: date-time
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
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
 * @swagger
 * /auth/sessions/{sessionId}:
 *   delete:
 *     summary: Terminate a specific session
 *     description: Terminate a specific active session for the authenticated user
 *     tags: [Authentication]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: sessionId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Session terminated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       404:
 *         $ref: '#/components/responses/NotFound'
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
 * @swagger
 * /auth/security-events:
 *   get:
 *     summary: Get user security events
 *     description: Retrieve list of security-related events for the authenticated user
 *     tags: [Authentication]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 50
 *           minimum: 1
 *           maximum: 100
 *       - in: query
 *         name: offset
 *         schema:
 *           type: integer
 *           default: 0
 *           minimum: 0
 *     responses:
 *       200:
 *         description: Security events retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 events:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                       activityType:
 *                         type: string
 *                       ipAddress:
 *                         type: string
 *                       success:
 *                         type: boolean
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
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
 * @swagger
 * /auth/mfa/setup:
 *   post:
 *     summary: Initiate MFA setup
 *     description: Start the multi-factor authentication setup process
 *     tags: [Authentication]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: MFA setup initiated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 secret:
 *                   type: string
 *                   description: MFA secret for TOTP configuration
 *                 qrCode:
 *                   type: string
 *                   description: Base64 encoded QR code for MFA setup
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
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
 * @swagger
 * /auth/mfa/confirm:
 *   post:
 *     summary: Confirm MFA setup
 *     description: Verify and complete the multi-factor authentication setup
 *     tags: [Authentication]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - token
 *             properties:
 *               token:
 *                 type: string
 *                 description: TOTP token for verification
 *     responses:
 *       200:
 *         description: MFA setup completed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 backupCodes:
 *                   type: array
 *                   items:
 *                     type: string
 *                   description: One-time backup codes for MFA
 *       400:
 *         description: Invalid token or setup failed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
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
 * @swagger
 * /auth/mfa:
 *   delete:
 *     summary: Disable Multi-Factor Authentication
 *     description: Disable MFA for the authenticated user
 *     tags: [Authentication]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - password
 *             properties:
 *               password:
 *                 type: string
 *                 description: User's current password for confirmation
 *     responses:
 *       200:
 *         description: MFA disabled successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       400:
 *         description: Invalid password or MFA not enabled
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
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
 * @swagger
 * /auth/me:
 *   get:
 *     summary: Get current user profile
 *     description: Retrieve details of the authenticated user
 *     tags: [Authentication]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successfully retrieved user profile
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 user:
 *                   $ref: '#/components/schemas/User'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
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