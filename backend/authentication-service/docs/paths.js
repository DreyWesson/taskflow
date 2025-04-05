/**
 * API Paths configuration importing route definitions
 */

// Import route groups
const healthRoutes = require('./paths/healthRoutes');
const authRoutes = require('./paths/authRoutes');
const userRoutes = require('./paths/userRoutes');
const roleRoutes = require('./paths/roleRoutes');

// Combine all routes
module.exports = {
  ...healthRoutes,
  ...authRoutes,
  ...userRoutes,
  ...roleRoutes
};