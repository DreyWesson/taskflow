/**
 * Server configurations for different environments
 * @param {Object} config - Application configuration
 * @returns {Array} Server configurations
 */
module.exports = (config) => [
    {
      url: `http://localhost:${config.server.port}${config.server.apiBaseUrl}`,
      description: 'Development server'
    },
    {
      url: `{protocol}://{hostname}${config.server.apiBaseUrl}`,
      description: 'Custom server',
      variables: {
        protocol: {
          enum: ['http', 'https'],
          default: 'https'
        },
        hostname: {
          default: 'api.auth-service.com'
        }
      }
    }
  ];