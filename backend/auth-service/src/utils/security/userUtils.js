// src/utils/security/userUtils.js

/**
 * Sanitize user object for safe return
 * @param {Object} user - User object
 * @returns {Object} Sanitized user object
 */
function sanitizeUser(user) {
    if (!user) return null;
    
    return {
      id: user.id,
      email: user.email,
      username: user.username,
      first_name: user.first_name,
      last_name: user.last_name,
      is_verified: user.is_verified,
      mfa_enabled: user.mfa_enabled,
      roles: user.roles
    };
  }
  
  /**
   * Check if a user email is from a trusted domain
   * @param {string} email - User email
   * @param {string[]} trustedDomains - List of trusted domains
   * @returns {boolean} True if from trusted domain
   */
  function isFromTrustedDomain(email, trustedDomains = []) {
    if (!email || !email.includes('@')) return false;
    
    const domain = email.split('@')[1].toLowerCase();
    return trustedDomains.some(trusted => domain === trusted);
  }
  
  /**
   * Get user's display name
   * @param {Object} user - User object
   * @returns {string} Display name
   */
  function getDisplayName(user) {
    if (!user) return 'Guest';
    
    if (user.first_name && user.last_name) {
      return `${user.first_name} ${user.last_name}`;
    }
    
    if (user.first_name) {
      return user.first_name;
    }
    
    if (user.username) {
      return user.username;
    }
    
    // Return email with domain part masked
    if (user.email) {
      const parts = user.email.split('@');
      if (parts.length === 2) {
        return `${parts[0]}@***`;
      }
    }
    
    return 'User';
  }
  
  /**
   * Generate a random username based on email
   * @param {string} email - User email
   * @returns {string} Generated username
   */
  function generateUsername(email) {
    if (!email || !email.includes('@')) {
      return `user_${Math.floor(Math.random() * 10000)}`;
    }
    
    const base = email.split('@')[0];
    const random = Math.floor(Math.random() * 1000);
    
    // Remove special characters and truncate if needed
    const cleanBase = base.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
    const username = cleanBase.substring(0, 15) + random;
    
    return username;
  }
  
  module.exports = {
    sanitizeUser,
    isFromTrustedDomain,
    getDisplayName,
    generateUsername
  };