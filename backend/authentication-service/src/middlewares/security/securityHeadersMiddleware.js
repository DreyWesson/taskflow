/**
 * Security Headers Middleware
 * Sets HTTP security headers to protect against common web vulnerabilities
 */

const helmet = require('helmet');
const config = require('../../config');

/**
 * Generate Content Security Policy based on environment
 * @returns {Object} CSP configuration
 */
const generateCSP = () => {
  // Base CSP directives common to all environments
  const baseDirectives = {
    'default-src': ["'self'"],
    'script-src': ["'self'"],
    'style-src': ["'self'", "'unsafe-inline'"],
    'img-src': ["'self'", 'data:'],
    'font-src': ["'self'"],
    'connect-src': ["'self'"],
    'object-src': ["'none'"],
    'base-uri': ["'self'"],
    'frame-ancestors': ["'none'"],
    'form-action': ["'self'"],
    'upgrade-insecure-requests': [],
    'block-all-mixed-content': [],
  };

  // Environment-specific directives
  if (config.server.isDevelopment) {
    // In development, relax certain policies for easier testing
    baseDirectives['script-src'].push("'unsafe-eval'");
    // Allow inline scripts in development for convenience
    baseDirectives['script-src'].push("'unsafe-inline'");
    // Remove upgrade-insecure-requests directive in development
    baseDirectives['upgrade-insecure-requests'] = null;
  }

  // Add reporting if configured
  if (config.security?.csp?.reportUri) {
    baseDirectives['report-uri'] = [config.security.csp.reportUri];
  }

  // Clean up null directives
  Object.keys(baseDirectives).forEach(key => {
    if (baseDirectives[key] === null) {
      delete baseDirectives[key];
    }
  });

  return baseDirectives;
};

/**
 * Configure Helmet options based on application config
 * @returns {Object} Helmet configuration
 */
const getHelmetOptions = () => {
  return {
    // Content Security Policy
    contentSecurityPolicy: config.security.csp.enabled ? {
      directives: generateCSP(),
      reportOnly: config.security?.csp?.reportOnly || false
    } : false,

    // Cross-Origin resource policy
    crossOriginResourcePolicy: {
      policy: 'same-origin'
    },

    // Cross-Origin Embedder Policy
    crossOriginEmbedderPolicy: config.server.isProduction,

    // Cache control
    cacheControl: config.server.isProduction,

    // DNS Prefetch Control
    dnsPrefetchControl: {
      allow: false
    },

    // X-Frame-Options
    frameguard: {
      action: 'deny'
    },

    // Strict Transport Security
    hsts: {
      maxAge: 15552000, // 180 days
      includeSubDomains: true,
      preload: true
    },

    // X-Content-Type-Options
    noSniff: true,

    // Origin-Agent-Cluster
    originAgentCluster: true,

    // Permission Policy (formerly Feature Policy)
    permittedCrossDomainPolicies: {
      permittedPolicies: 'none'
    },

    // Referrer-Policy
    referrerPolicy: {
      policy: 'strict-origin-when-cross-origin'
    },

    // X-XSS-Protection (deprecated but included for older browsers)
    xssFilter: true
  };
};

/**
 * Create Security Headers middleware
 * @returns {Function} Express middleware
 */
const securityHeadersMiddleware = () => {
  // Base Helmet middleware with our configuration
  const helmetMiddleware = helmet(getHelmetOptions());

  // Return a middleware that applies Helmet and any additional headers
  return (req, res, next) => {
    // Apply Helmet middleware first
    helmetMiddleware(req, res, () => {
      // Additional headers not covered by Helmet
      
      // Prevent browsers from detecting the MIME type of a file
      res.setHeader('X-Content-Type-Options', 'nosniff');
      
      // Permissions-Policy (formerly Feature-Policy)
      res.setHeader('Permissions-Policy', 
        'accelerometer=(), camera=(), geolocation=(), gyroscope=(), ' +
        'magnetometer=(), microphone=(), payment=(), usb=()'
      );
      
      // In production, add Clear-Site-Data header for logout endpoints
      if (config.server.isProduction && req.path.endsWith('/logout')) {
        res.setHeader('Clear-Site-Data', '"cache", "cookies", "storage"');
      }
      
      next();
    });
  };
};

module.exports = securityHeadersMiddleware;