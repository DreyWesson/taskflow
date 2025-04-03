// src/utils/security/deviceUtils.js
const UAParser = require('ua-parser-js');
const geoip = require('geoip-lite');

/**
 * Parse device information from user agent string
 * @param {string} userAgent - User agent string
 * @returns {Object} Parsed device info
 */
function parseDeviceInfo(userAgent) {
  if (!userAgent) {
    return {
      browser: 'Unknown',
      browserVersion: 'Unknown',
      os: 'Unknown',
      osVersion: 'Unknown',
      device: 'Unknown',
      deviceType: 'Unknown',
      deviceVendor: 'Unknown',
      isMobile: false,
      isTablet: false,
      isDesktop: false
    };
  }
  
  const parser = new UAParser(userAgent);
  const result = parser.getResult();
  
  // Determine device type
  const deviceType = result.device.type || 
    (result.device.model ? 'mobile' : 'desktop');
  
  const isMobile = deviceType === 'mobile' || deviceType === 'wearable';
  const isTablet = deviceType === 'tablet';
  const isDesktop = !isMobile && !isTablet;
  
  return {
    browser: result.browser.name || 'Unknown',
    browserVersion: result.browser.version || 'Unknown',
    os: result.os.name || 'Unknown',
    osVersion: result.os.version || 'Unknown',
    device: result.device.model ?
      `${result.device.vendor || ''} ${result.device.model || ''}`.trim() :
      'Unknown',
    deviceType: deviceType || 'Unknown',
    deviceVendor: result.device.vendor || 'Unknown',
    isMobile,
    isTablet,
    isDesktop
  };
}

/**
 * Get location information from IP address
 * @param {string} ip - IP address
 * @returns {Object} Location data
 */
function getLocationFromIp(ip) {
  try {
    // Handle special cases
    if (!ip || 
        ip === '127.0.0.1' || 
        ip === '::1' || 
        ip.startsWith('::ffff:127.0.0.1') ||
        ip.startsWith('192.168.') ||
        ip.startsWith('10.')) {
      return { 
        country: 'Local', 
        region: 'Local', 
        city: 'Local',
        timezone: 'Local',
        isLocal: true
      };
    }
    
    const geo = geoip.lookup(ip);
    
    if (!geo) {
      return { 
        country: 'Unknown', 
        region: 'Unknown', 
        city: 'Unknown',
        timezone: 'Unknown',
        isLocal: false
      };
    }
    
    return {
      country: geo.country || 'Unknown',
      countryName: getCountryName(geo.country) || 'Unknown',
      region: geo.region || 'Unknown',
      city: geo.city || 'Unknown',
      timezone: geo.timezone || 'Unknown',
      latitude: geo.ll ? geo.ll[0] : null,
      longitude: geo.ll ? geo.ll[1] : null,
      isLocal: false
    };
  } catch (error) {
    console.error('Error getting location from IP:', error);
    return { 
      country: 'Unknown', 
      region: 'Unknown', 
      city: 'Unknown',
      timezone: 'Unknown',
      isLocal: false,
      error: error.message
    };
  }
}

/**
 * Get location string from location object
 * @param {Object} location - Location data
 * @returns {string} Formatted location string
 */
function formatLocation(location) {
  if (!location) return 'Unknown location';
  
  if (location.isLocal) return 'Local network';
  
  const parts = [];
  
  if (location.city && location.city !== 'Unknown') {
    parts.push(location.city);
  }
  
  if (location.region && location.region !== 'Unknown') {
    parts.push(location.region);
  }
  
  if (location.countryName && location.countryName !== 'Unknown') {
    parts.push(location.countryName);
  } else if (location.country && location.country !== 'Unknown') {
    parts.push(location.country);
  }
  
  return parts.length > 0 ? parts.join(', ') : 'Unknown location';
}

/**
 * Check if the device+location combination is new for a user
 * @param {number} userId - User ID
 * @param {Object} deviceInfo - Device information
 * @param {Object} location - Location information
 * @param {Object} db - Database connection
 * @returns {Promise<boolean>} True if new device or location
 */
async function isNewDeviceOrLocation(userId, deviceInfo, location, db) {
  try {
    // Get recent successful logins
    const recentLogins = await db.query(
      `SELECT device_info, location 
       FROM login_attempts
       WHERE user_id = $1 AND status = 'success'
       ORDER BY created_at DESC
       LIMIT 5`,
      [userId]
    );
    
    if (recentLogins.rows.length === 0) {
      return true; // First login
    }
    
    // Check for matching device and location in recent logins
    for (const login of recentLogins.rows) {
      const loginDevice = typeof login.device_info === 'string'
        ? JSON.parse(login.device_info)
        : login.device_info;
      
      const loginLocation = typeof login.location === 'string'
        ? JSON.parse(login.location)
        : login.location;
      
      // If device and location match, not a new device
      if (loginDevice && loginLocation &&
          loginDevice.browser === deviceInfo.browser &&
          loginDevice.os === deviceInfo.os &&
          (loginDevice.device === deviceInfo.device || 
           loginDevice.device === 'Unknown' || 
           deviceInfo.device === 'Unknown') &&
          loginLocation.country === location.country) {
        return false;
      }
    }
    
    // If no matches found, it's a new device/location
    return true;
  } catch (error) {
    console.error('Error checking for new device or location:', error);
    return true; // Err on the side of caution
  }
}

/**
 * Get country name from country code
 * @param {string} countryCode - ISO country code
 * @returns {string|null} Country name or null if not found
 * @private
 */
function getCountryName(countryCode) {
  if (!countryCode) return null;
  
  const countries = {
    'US': 'United States',
    'CA': 'Canada',
    'GB': 'United Kingdom',
    'AU': 'Australia',
    'DE': 'Germany',
    'FR': 'France',
    'JP': 'Japan',
    'CN': 'China',
    'IN': 'India',
    'BR': 'Brazil',
    'RU': 'Russia',
    'ZA': 'South Africa',
    'MX': 'Mexico',
    'ES': 'Spain',
    'IT': 'Italy',
    // Add more as needed
  };
  
  return countries[countryCode] || null;
}

module.exports = {
  parseDeviceInfo,
  getLocationFromIp,
  formatLocation,
  isNewDeviceOrLocation
};