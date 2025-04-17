/**
 * User Model
 * Main entry point for user management operations
 */

// Import helper modules
const coreHelpers = require('./user/coreHelpers');
const passwordHelpers = require('./user/passwordHelpers');
const emailHelpers = require('./user/emailHelpers');
const mfaHelpers = require('./user/mfaHelpers');

/**
 * User model that provides all user management functionality
 */
const User = {
  // Core user management
  createUser: coreHelpers.createUser,
  getUserById: coreHelpers.getUserById,
  getUserByEmail: coreHelpers.getUserByEmail,
  authenticateUser: coreHelpers.authenticateUser,
  updateUser: coreHelpers.updateUser,
  updateLoginTimestamp: coreHelpers.updateLoginTimestamp,
  deleteUser: coreHelpers.deleteUser,
  searchUsers: coreHelpers.searchUsers,
  getUserStats: coreHelpers.getUserStats,
  mapUserRecord: coreHelpers.mapUserRecord,
  
  // Password management
  changePassword: passwordHelpers.changePassword,
  createPasswordResetToken: passwordHelpers.createPasswordResetToken,
  resetPassword: passwordHelpers.resetPassword,
  validatePasswordComplexity: passwordHelpers.validatePasswordComplexity,
  hashPassword: passwordHelpers.hashPassword,
  validatePassword: passwordHelpers.validatePassword,
  
  // Email operations
  verifyEmail: emailHelpers.verifyEmail,
  requestVerificationEmail: emailHelpers.requestVerificationEmail,
  initiateEmailChange: emailHelpers.initiateEmailChange,
  completeEmailChange: emailHelpers.completeEmailChange,
  cancelEmailChange: emailHelpers.cancelEmailChange,
  
  // MFA operations
  initiateMfaSetup: mfaHelpers.initiateMfaSetup,
  verifyMfaSetup: mfaHelpers.verifyMfaSetup,
  enableMfa: mfaHelpers.enableMfa,
  disableMfa: mfaHelpers.disableMfa,
  verifyMfaToken: mfaHelpers.verifyMfaToken,
  generateMfaBackupCodes: mfaHelpers.generateMfaBackupCodes,
  verifyMfaBackupCode: mfaHelpers.verifyMfaBackupCode
};

module.exports = User;