// src/middlewares/security/securityHeadersMiddleware.js
const helmet = require('helmet');
const config = require('../../config');

/**
 * Configure and apply security headers using helmet
 * @returns {Function} Express middleware
 */
const securityHeaders = () => {
  return helmet({
    contentSecurityPolicy: {
      useDefaults: true,
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'"], // Allow inline scripts
        styleSrc: ["'self'", "'unsafe-inline'"], // Allow inline styles
        imgSrc: ["'self'", 'data:'], // Allow data URLs for images
        connectSrc: ["'self'"], // API connections
        fontSrc: ["'self'", 'data:'], // Allow data URLs for fonts
        objectSrc: ["'none'"], // Disable object tags
        frameSrc: ["'none'"], // Disable frames
        upgradeInsecureRequests: config.NODE_ENV === 'production' ? [] : null // Force HTTPS in production
      }
    },
    crossOriginEmbedderPolicy: config.NODE_ENV === 'production', // Block cross-origin content in production
    crossOriginOpenerPolicy: { policy: 'same-origin' }, // Isolate cross-origin windows
    crossOriginResourcePolicy: { policy: 'same-origin' }, // Restrict resource sharing
    dnsPrefetchControl: { allow: false }, // Disable DNS prefetching
    expectCt: {
      maxAge: 86400, // 24 hours
      enforce: config.NODE_ENV === 'production' // Only enforce in production
    },
    frameguard: { action: 'deny' }, // Prevent clickjacking
    hsts: {
      maxAge: 15552000, // 180 days
      includeSubDomains: true,
      preload: true
    },
    ieNoOpen: true, // Prevent IE from executing downloads
    noSniff: true, // Prevent MIME type sniffing
    originAgentCluster: true, // Improve isolation in browser
    permittedCrossDomainPolicies: { permittedPolicies: 'none' }, // Restrict Adobe Flash and Acrobat
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' }, // Control referrer information
    xssFilter: true // Enable XSS protection
  });
};

/**
 * Add custom security headers not provided by helmet
 * @returns {Function} Express middleware
 */
const additionalSecurityHeaders = () => {
  return (req, res, next) => {
    // Add Feature-Policy/Permissions-Policy header
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
    
    // Prevent Safari from trying to detect if strings look like phone numbers
    res.setHeader('X-Apple-Mobile-Web-App-Capable', 'yes');
    
    // Remove the X-Powered-By header if it's still there (Express adds this by default)
    res.removeHeader('X-Powered-By');
    
    // Additional CORS headers for preflights
    if (req.method === 'OPTIONS') {
      res.setHeader('Access-Control-Max-Age', '86400'); // 24 hours
    }
    
    next();
  };
};

/**
 * Add security headers for file downloads
 * @returns {Function} Express middleware
 */
const downloadSecurityHeaders = () => {
  return (req, res, next) => {
    // Instruct browsers to download files rather than trying to open them
    const downloadExtensions = ['.pdf', '.doc', '.docx', '.xls', '.xlsx', '.csv', '.zip'];
    const url = req.url.toLowerCase();
    
    if (downloadExtensions.some(ext => url.endsWith(ext))) {
      res.setHeader('Content-Disposition', `attachment; filename="${url.split('/').pop()}"`);
      res.setHeader('X-Content-Type-Options', 'nosniff');
    }
    
    next();
  };
};

/**
 * Set Cache-Control headers for different types of resources
 * @returns {Function} Express middleware
 */
const cacheControlHeaders = () => {
  return (req, res, next) => {
    // Default: no cache for API responses
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    
    // Static assets: cache for 1 week
    const staticExtensions = ['.js', '.css', '.png', '.jpg', '.jpeg', '.gif', '.svg', '.woff', '.woff2', '.ttf'];
    const url = req.url.toLowerCase();
    
    if (staticExtensions.some(ext => url.endsWith(ext))) {
      res.setHeader('Cache-Control', 'public, max-age=604800, immutable');
      res.removeHeader('Pragma');
      res.removeHeader('Expires');
    }
    
    next();
  };
};

/**
 * Combined security headers middleware
 */
const applySecurityHeaders = [
  securityHeaders(),
  additionalSecurityHeaders(),
  downloadSecurityHeaders(),
  cacheControlHeaders()
];

module.exports = {
  securityHeaders,
  additionalSecurityHeaders,
  downloadSecurityHeaders,
  cacheControlHeaders,
  applySecurityHeaders
};