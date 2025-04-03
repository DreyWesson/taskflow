// src/controllers/authController.js
const authService = require('../services/authService');
const { ApiError } = require('../utils/apiError');
const config = require('../config');
const validator = require('validator');

/**
 * Validate user input
 * @param {Object} input - Input to validate
 * @param {string} type - Type of validation 
 * @throws {ApiError} If validation fails
 */
const validateInput = (input, type) => {
  switch (type) {
    case 'email':
      if (!input || !validator.isEmail(input)) {
        throw new ApiError(400, 'Valid email is required');
      }
      break;
    case 'password':
      if (!input || typeof input !== 'string' || input.length < config.PASSWORD_MIN_LENGTH) {
        throw new ApiError(400, `Password must be at least ${config.PASSWORD_MIN_LENGTH} characters`);
      }
      break;
    case 'token':
      if (!input || typeof input !== 'string' || !validator.isHexadecimal(input)) {
        throw new ApiError(400, 'Valid token is required');
      }
      break;
    case 'userId':
      if (!input || !validator.isInt(String(input))) {
        throw new ApiError(400, 'Valid user ID is required');
      }
      break;
    case 'sessionId':
      if (!input || !validator.isInt(String(input))) {
        throw new ApiError(400, 'Valid session ID is required');
      }
      break;
    case 'mfaCode':
      if (!input || typeof input !== 'string' || !/^\d{6}$/.test(input)) {
        throw new ApiError(400, 'Valid 6-digit MFA code is required');
      }
      break;
  }
};

/**
 * Register a new user
 * @route POST /api/v1/auth/register
 */
const register = async (req, res, next) => {
  try {
    const { email, username, password, first_name, last_name } = req.body;
    
    // Basic validation
    validateInput(email, 'email');
    validateInput(password, 'password');
    
    // Register user
    const user = await authService.registerUser({
      email,
      username,
      password,
      first_name,
      last_name
    });
    
    res.status(201).json({
      success: true,
      message: config.EMAIL_VERIFICATION_REQUIRED 
        ? 'Registration successful. Please verify your email.'
        : 'Registration successful',
      user
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Log in a user
 * @route POST /api/v1/auth/login
 */
const login = async (req, res, next) => {
  try {
    const { email, password, mfa_code, use_backup_code } = req.body;
    
    // Basic validation
    validateInput(email, 'email');
    validateInput(password, 'password');
    
    if (mfa_code && !use_backup_code) {
      validateInput(mfa_code, 'mfaCode');
    }
    
    // Get request info
    const reqInfo = {
      ipAddress: req.ip,
      userAgent: req.headers['user-agent']
    };
    
    // Authenticate user
    const result = await authService.authenticateUser(
      email, 
      password, 
      mfa_code, 
      reqInfo,
      !!use_backup_code
    );
    
    // Return early if MFA required
    if (!result.success && result.mfaRequired) {
      return res.status(200).json({
        success: false,
        message: 'MFA code required',
        mfaRequired: true
      });
    }
    
    // Set HTTP-only cookie with refresh token
    res.cookie('refreshToken', result.refreshToken, {
      httpOnly: true,
      secure: config.COOKIE_SECURE,
      sameSite: config.COOKIE_SAME_SITE,
      domain: config.COOKIE_DOMAIN,
      maxAge: config.COOKIE_MAX_AGE,
      path: '/api/v1/auth' // Limit cookie to auth routes only
    });
    
    // Return access token and user info
    res.status(200).json({
      success: true,
      message: 'Login successful',
      accessToken: result.accessToken,
      user: result.user,
      expiresIn: result.expiresIn,
      newDevice: result.newDevice || false
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Handle MFA login with backup code
 * @route POST /api/v1/auth/mfa-backup
 */
const mfaBackupLogin = async (req, res, next) => {
  try {
    const { email, password, backup_code } = req.body;
    
    // Basic validation
    validateInput(email, 'email');
    validateInput(password, 'password');
    
    if (!backup_code || typeof backup_code !== 'string') {
      throw new ApiError(400, 'Valid backup code is required');
    }
    
    // Get request info
    const reqInfo = {
      ipAddress: req.ip,
      userAgent: req.headers['user-agent']
    };
    
    // Authenticate user with backup code
    const result = await authService.authenticateUser(
      email,
      password,
      backup_code,
      reqInfo,
      true // Use backup code
    );
    
    // Set HTTP-only cookie with refresh token
    res.cookie('refreshToken', result.refreshToken, {
      httpOnly: true,
      secure: config.COOKIE_SECURE,
      sameSite: config.COOKIE_SAME_SITE,
      domain: config.COOKIE_DOMAIN,
      maxAge: config.COOKIE_MAX_AGE,
      path: '/api/v1/auth' // Limit cookie to auth routes only
    });
    
    // Return access token and user info
    res.status(200).json({
      success: true,
      message: 'Login successful',
      accessToken: result.accessToken,
      user: result.user,
      expiresIn: result.expiresIn,
      newDevice: result.newDevice || false
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Refresh access token using refresh token
 * @route POST /api/v1/auth/refresh-token
 */
const refreshToken = async (req, res, next) => {
  try {
    // Get refresh token from middleware
    const refreshToken = req.refreshToken;
    
    if (!refreshToken) {
      throw new ApiError(401, 'Refresh token not found in cookie');
    }
    
    // Get request info for security tracking
    const reqInfo = {
      ipAddress: req.ip,
      userAgent: req.headers['user-agent']
    };
    
    // Refresh access token
    const result = await authService.refreshAccessToken(
      refreshToken,
      reqInfo.ipAddress,
      reqInfo.userAgent
    );
    
    // Return new access token
    res.status(200).json({
      success: true,
      accessToken: result.accessToken,
      user: result.user,
      expiresIn: result.expiresIn
    });
  } catch (error) {
    // Clear invalid refresh token cookie on error
    if (error instanceof ApiError && error.statusCode === 401) {
      res.clearCookie('refreshToken', {
        httpOnly: true,
        secure: config.COOKIE_SECURE,
        sameSite: config.COOKIE_SAME_SITE,
        domain: config.COOKIE_DOMAIN,
        path: '/api/v1/auth'
      });
    }
    next(error);
  }
};

/**
 * Log out a user
 * @route POST /api/v1/auth/logout
 */
const logout = async (req, res, next) => {
  try {
    // Get refresh token from middleware
    const refreshToken = req.refreshToken;
    
    // Get access token from authorization header
    let accessToken = null;
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      accessToken = authHeader.split(' ')[1];
    }
    
    // Log out user
    await authService.logoutUser(refreshToken, accessToken, req.redisClient);
    
    // Clear the refresh token cookie
    res.clearCookie('refreshToken', {
      httpOnly: true,
      secure: config.COOKIE_SECURE,
      sameSite: config.COOKIE_SAME_SITE,
      domain: config.COOKIE_DOMAIN,
      path: '/api/v1/auth'
    });
    
    res.status(200).json({
      success: true,
      message: 'Logout successful'
    });
  } catch (error) {
    // Always clear cookie even if there's an error
    res.clearCookie('refreshToken', {
      httpOnly: true,
      secure: config.COOKIE_SECURE,
      sameSite: config.COOKIE_SAME_SITE,
      domain: config.COOKIE_DOMAIN,
      path: '/api/v1/auth'
    });
    
    next(error);
  }
};

/**
 * Verify a user's email
 * @route POST /api/v1/auth/verify-email
 */
const verifyEmail = async (req, res, next) => {
  try {
    const { token } = req.body;
    
    // Validate token
    validateInput(token, 'token');
    
    // Verify email
    const user = await authService.verifyEmail(token);
    
    res.status(200).json({
      success: true,
      message: 'Email verified successfully',
      user
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Request password reset
 * @route POST /api/v1/auth/forgot-password
 */
const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    
    // Validate email
    validateInput(email, 'email');
    
    // Request password reset
    await authService.requestPasswordReset(email);
    
    // Always return success to prevent email enumeration
    res.status(200).json({
      success: true,
      message: 'If your email is registered, you will receive password reset instructions'
    });
  } catch (error) {
    // For security, return generic success message regardless of error
    res.status(200).json({
      success: true,
      message: 'If your email is registered, you will receive password reset instructions'
    });
  }
};

/**
 * Reset password using token
 * @route POST /api/v1/auth/reset-password
 */
const resetPassword = async (req, res, next) => {
  try {
    const { token, password } = req.body;
    
    // Validate input
    validateInput(token, 'token');
    validateInput(password, 'password');
    
    // Reset password
    await authService.resetPassword(token, password);
    
    res.status(200).json({
      success: true,
      message: 'Password reset successful'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get current user profile
 * @route GET /api/v1/auth/me
 */
const getMe = async (req, res, next) => {
  try {
    // Get user ID from authenticated request
    const userId = req.user.id;
    
    // Get user profile
    const result = await authService.getUserProfile(userId);
    
    // Generate CSRF token if not already in session
    if (req.session && !req.session.csrfToken) {
      req.session.csrfToken = require('crypto').randomBytes(32).toString('hex');
    }
    
    res.status(200).json({
      success: true,
      user: result.user,
      sessions: result.sessions,
      csrfToken: req.session ? req.session.csrfToken : null
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Revoke a specific session
 * @route POST /api/v1/auth/revoke-session
 */
const revokeSession = async (req, res, next) => {
  try {
    const { sessionId } = req.body;
    const userId = req.user.id;
    
    // Validate input
    validateInput(sessionId, 'sessionId');
    
    // Revoke session
    await authService.revokeSession(sessionId, userId);
    
    res.status(200).json({
      success: true,
      message: 'Session revoked successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Revoke all sessions except current one
 * @route POST /api/v1/auth/revoke-all-sessions
 */
const revokeAllSessions = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const currentRefreshToken = req.refreshToken;
    
    if (!currentRefreshToken) {
      throw new ApiError(400, 'Current session not found');
    }
    
    // Revoke all sessions
    const revokedCount = await authService.revokeAllSessions(userId, currentRefreshToken);
    
    res.status(200).json({
      success: true,
      message: `${revokedCount} sessions revoked successfully`,
      revokedCount
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Change user password
 * @route POST /api/v1/auth/change-password
 */
const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const userId = req.user.id;
    const currentRefreshToken = req.refreshToken;
    
    // Validate input
    validateInput(currentPassword, 'password');
    validateInput(newPassword, 'password');
    
    if (currentPassword === newPassword) {
      throw new ApiError(400, 'New password must be different from current password');
    }
    
    // Get request info for security alert
    const reqInfo = {
      ipAddress: req.ip,
      userAgent: req.headers['user-agent']
    };
    
    // Change password
    await authService.changePassword(
      userId, 
      currentPassword, 
      newPassword, 
      currentRefreshToken,
      reqInfo
    );
    
    res.status(200).json({
      success: true,
      message: 'Password changed successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Set up MFA (generate secret and QR code)
 * @route POST /api/v1/auth/setup-mfa
 */
const setupMfa = async (req, res, next) => {
  try {
    const userId = req.user.id;
    
    // Set up MFA
    const result = await authService.setupMfa(userId);
    
    res.status(200).json({
      success: true,
      secret: result.secret,
      qrCode: result.qrCode,
      backupCodes: result.backupCodes
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Verify MFA code and enable MFA
 * @route POST /api/v1/auth/verify-mfa
 */
const verifyMfa = async (req, res, next) => {
  try {
    const { code } = req.body;
    const userId = req.user.id;
    
    // Validate input
    validateInput(code, 'mfaCode');
    
    // Verify and enable MFA
    await authService.verifyAndEnableMfa(userId, code);
    
    res.status(200).json({
      success: true,
      message: 'MFA enabled successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Disable MFA
 * @route POST /api/v1/auth/disable-mfa
 */
const disableMfa = async (req, res, next) => {
  try {
    const { code, use_backup_code } = req.body;
    const userId = req.user.id;
    
    if (!use_backup_code) {
      validateInput(code, 'mfaCode');
    }
    
    // Disable MFA
    await authService.disableMfa(userId, code, !!use_backup_code);
    
    res.status(200).json({
      success: true,
      message: 'MFA disabled successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Recover MFA access using backup code
 * @route POST /api/v1/auth/recover-mfa
 */
const recoverMfa = async (req, res, next) => {
  try {
    const { backup_code } = req.body;
    const userId = req.user.id;
    
    if (!backup_code || typeof backup_code !== 'string') {
      throw new ApiError(400, 'Valid backup code is required');
    }
    
    // Recover MFA access
    await authService.recoverMfaWithBackupCode(userId, backup_code);
    
    res.status(200).json({
      success: true,
      message: 'MFA recovery successful'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  mfaBackupLogin,
  refreshToken,
  logout,
  verifyEmail,
  forgotPassword,
  resetPassword,
  getMe,
  revokeSession,
  revokeAllSessions,
  changePassword,
  setupMfa,
  verifyMfa,
  disableMfa,
  recoverMfa
};