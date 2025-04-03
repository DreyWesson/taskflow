// src/services/auth/activityHelper.js
const db = require('../../db/postgres');
const { ApiError } = require('../../utils/apiError');
const deviceUtils = require('../../utils/security/deviceUtils');

/**
 * Record login attempt
 * @param {string|number} userId - User ID
 * @param {Object} data - Login attempt data
 * @returns {Promise<boolean>} Success indicator
 */
async function recordLoginAttempt(userId, data) {
  try {
    // Insert login attempt
    await db.query(
      `INSERT INTO login_attempts (
        user_id, ip_address, user_agent, device_info, location, status
      ) VALUES ($1, $2, $3, $4, $5, $6)`,
      [
        userId,
        data.ipAddress,
        data.userAgent,
        JSON.stringify(data.deviceInfo || {}),
        JSON.stringify(data.location || {}),
        data.status
      ]
    );
    
    // If successful login, update last login timestamp
    if (data.status === 'success') {
      await db.query(
        `UPDATE users SET last_login = NOW() WHERE id = $1`,
        [userId]
      );
    }
    
    return true;
  } catch (error) {
    console.error('Error recording login attempt:', error);
    return false;
  }
}

/**
 * Get recent login activity for a user
 * @param {string|number} userId - User ID
 * @param {number} limit - Maximum number of entries to return
 * @returns {Promise<Array>} Recent login activity
 */
async function getRecentActivity(userId, limit = 10) {
  try {
    const result = await db.query(
      `SELECT ip_address, user_agent, device_info, location, status, created_at
       FROM login_attempts
       WHERE user_id = $1
       ORDER BY created_at DESC
       LIMIT $2`,
      [userId, limit]
    );
    
    // Format activity for response
    return result.rows.map(row => ({
      ipAddress: row.ip_address,
      deviceInfo: typeof row.device_info === 'string' 
        ? JSON.parse(row.device_info) 
        : row.device_info,
      location: typeof row.location === 'string'
        ? JSON.parse(row.location)
        : row.location,
      status: row.status,
      timestamp: row.created_at,
      formattedLocation: deviceUtils.formatLocation(
        typeof row.location === 'string' ? JSON.parse(row.location) : row.location
      )
    }));
  } catch (error) {
    console.error('Error getting recent activity:', error);
    return [];
  }
}

/**
 * Get failed login attempts within time window
 * @param {string|number} userId - User ID
 * @param {number} minutes - Time window in minutes
 * @returns {Promise<number>} Number of failed attempts
 */
async function getFailedLoginAttempts(userId, minutes = 30) {
  try {
    const result = await db.query(
      `SELECT COUNT(*) as count
       FROM login_attempts
       WHERE user_id = $1
       AND status = 'failed'
       AND created_at > NOW() - INTERVAL '${minutes} minutes'`,
      [userId]
    );
    
    return parseInt(result.rows[0].count);
  } catch (error) {
    console.error('Error getting failed login attempts:', error);
    return 0;
  }
}

/**
 * Check for suspicious login activity
 * @param {string|number} userId - User ID
 * @returns {Promise<Object>} Suspicious activity report
 */
async function checkSuspiciousActivity(userId) {
  try {
    const suspiciousActivity = {
      unusualLocations: [],
      failedAttempts: 0,
      multipleDevices: false,
      rapidLocationChanges: false
    };
    
    // Get recent successful logins
    const successfulLogins = await db.query(
      `SELECT ip_address, location, device_info, created_at
       FROM login_attempts
       WHERE user_id = $1 AND status = 'success'
       ORDER BY created_at DESC
       LIMIT 10`,
      [userId]
    );
    
    // Skip if user has no login history
    if (successfulLogins.rows.length < 2) {
      return suspiciousActivity;
    }
    
    // Check for login from multiple countries
    const countries = new Set();
    for (const login of successfulLogins.rows) {
      const location = typeof login.location === 'string' 
        ? JSON.parse(login.location) 
        : login.location;
      
      if (location && location.country && location.country !== 'Unknown' && location.country !== 'Local') {
        countries.add(location.country);
      }
    }
    
    // More than 2 countries might be suspicious
    if (countries.size > 2) {
      suspiciousActivity.unusualLocations = Array.from(countries);
    }
    
    // Check for rapid location changes
    const last24HoursLogins = successfulLogins.rows.filter(login => {
      const loginTime = new Date(login.created_at);
      const now = new Date();
      return (now - loginTime) < 24 * 60 * 60 * 1000;
    });
    
    // Check if logins from different countries happened within 24 hours
    if (last24HoursLogins.length >= 2) {
      const countriesIn24Hours = new Set();
      for (const login of last24HoursLogins) {
        const location = typeof login.location === 'string' 
          ? JSON.parse(login.location) 
          : login.location;
        
        if (location && location.country && location.country !== 'Unknown' && location.country !== 'Local') {
          countriesIn24Hours.add(location.country);
        }
      }
      
      if (countriesIn24Hours.size > 1) {
        suspiciousActivity.rapidLocationChanges = true;
      }
    }
    
    // Check for failed attempts
    suspiciousActivity.failedAttempts = await getFailedLoginAttempts(userId);
    
    // Check for multiple device types
    const deviceTypes = new Set();
    for (const login of successfulLogins.rows) {
      const deviceInfo = typeof login.device_info === 'string' 
        ? JSON.parse(login.device_info) 
        : login.device_info;
      
      if (deviceInfo && deviceInfo.deviceType) {
        deviceTypes.add(deviceInfo.deviceType);
      }
    }
    
    suspiciousActivity.multipleDevices = deviceTypes.size > 2;
    
    return suspiciousActivity;
  } catch (error) {
    console.error('Error checking suspicious activity:', error);
    return {
      unusualLocations: [],
      failedAttempts: 0,
      multipleDevices: false,
      rapidLocationChanges: false
    };
  }
}

/**
 * Create security timeline for user
 * @param {string|number} userId - User ID
 * @param {number} limit - Maximum number of entries to return
 * @returns {Promise<Array>} Security timeline events
 */
async function getSecurityTimeline(userId, limit = 20) {
  try {
    // Get login attempts
    const loginAttempts = await db.query(
      `SELECT 'login' as event_type, ip_address, status, device_info, location, created_at
       FROM login_attempts
       WHERE user_id = $1`,
      [userId]
    );
    
    // Get password changes
    const passwordChanges = await db.query(
      `SELECT 'password_change' as event_type, created_at
       FROM password_history
       WHERE user_id = $1`,
      [userId]
    );
    
    // Get MFA events (if there's a separate table, otherwise use login_attempts)
    const mfaEvents = await db.query(
      `SELECT 'mfa' as event_type, status, created_at
       FROM login_attempts
       WHERE user_id = $1 AND (status = 'mfa_failed' OR status = 'mfa_success')`,
      [userId]
    );
    
    // Get role changes
    const roleEvents = await db.query(
      `SELECT 'role_change' as event_type, action, role_name, created_at
       FROM role_audit
       WHERE target_id = $1`,
      [userId]
    );
    
    // Combine all events
    let allEvents = [
      ...loginAttempts.rows.map(row => ({
        type: row.event_type,
        status: row.status,
        ipAddress: row.ip_address,
        deviceInfo: typeof row.device_info === 'string' ? JSON.parse(row.device_info) : row.device_info,
        location: typeof row.location === 'string' ? JSON.parse(row.location) : row.location,
        timestamp: row.created_at
      })),
      
      ...passwordChanges.rows.map(row => ({
        type: row.event_type,
        timestamp: row.created_at
      })),
      
      ...mfaEvents.rows.map(row => ({
        type: row.event_type,
        status: row.status,
        timestamp: row.created_at
      })),
      
      ...roleEvents.rows.map(row => ({
        type: row.event_type,
        action: row.action,
        roleName: row.role_name,
        timestamp: row.created_at
      }))
    ];
    
    // Sort by timestamp (newest first)
    allEvents.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    // Limit the number of events
    return allEvents.slice(0, limit);
  } catch (error) {
    console.error('Error getting security timeline:', error);
    return [];
  }
}

/**
 * Log security event
 * @param {string|number} userId - User ID
 * @param {string} eventType - Type of security event
 * @param {Object} eventData - Event data
 * @returns {Promise<boolean>} Success indicator
 */
async function logSecurityEvent(userId, eventType, eventData = {}) {
  try {
    await db.query(
      `INSERT INTO security_events (
        user_id, event_type, event_data, created_at
      ) VALUES ($1, $2, $3, NOW())`,
      [
        userId,
        eventType,
        JSON.stringify(eventData)
      ]
    );
    
    return true;
  } catch (error) {
    console.error(`Error logging security event (${eventType}):`, error);
    return false;
  }
}

module.exports = {
  recordLoginAttempt,
  getRecentActivity,
  getFailedLoginAttempts,
  checkSuspiciousActivity,
  getSecurityTimeline,
  logSecurityEvent
};