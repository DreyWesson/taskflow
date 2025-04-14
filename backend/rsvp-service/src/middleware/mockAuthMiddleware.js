// /**
//  * Mock authentication middleware for development and testing
//  * This should NOT be used in production
//  */
// const { UnauthorizedError } = require('../errors');

// /**
//  * Mock authentication middleware that accepts "Bearer mock-token" in Authorization header
//  * or "mock-token" as bearer_token query parameter
//  */
// function mockAuth(req, res, next) {
//   // Skip auth for public routes
// //   if (req.path.startsWith('/public/')) {
// //     return next();
// //   }
// if (
//     req.path === '/health' || 
//     req.path === '/version' || 
//     req.path.startsWith('/api-docs') ||
//     req.path.startsWith('/api/v1/public/')
//   ) {
//     return next();
//   }

//   // Get token from header or query parameter
//   const authHeader = req.headers.authorization;
//   const queryToken = req.query.bearer_token;
  
//   let token;
  
//   if (authHeader && authHeader.startsWith('Bearer ')) {
//     token = authHeader.split(' ')[1];
//   } else if (queryToken) {
//     token = queryToken;
//   }

//   // Check if token is the mock token
//   if (token === 'mock-token') {
//     // Set mock user in request
//     req.user = {
//       id: 'mock-user-id',
//       email: 'mock-user@example.com',
//       firstName: 'Mock',
//       lastName: 'User',
//       role: 'admin',
//       organizationId: req.params.organizationId || 'mock-org-id'
//     };
    
//     return next();
//   }

//   // No token or invalid token
//   return next(new UnauthorizedError('Authentication required'));
// }

// module.exports = mockAuth;
/**
 * Mock authentication middleware for development and testing
 * This should NOT be used in production
 */
const { UnauthorizedError } = require('../errors');

/**
 * Mock authentication middleware that accepts "Bearer mock-token" in Authorization header
 * or "mock-token" as bearer_token query parameter
 */
function mockAuth(req, res, next) {
  // Skip auth for public routes
  if (
    req.path === '/health' ||
    req.path === '/version' ||
    req.path.startsWith('/api-docs') ||
    req.path.startsWith('/api/v1/public/')
  ) {
    return next();
  }

  // Get token from header or query parameter
  const authHeader = req.headers.authorization;
  const queryToken = req.query.bearer_token;
  let token;

  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split(' ')[1];
  } else if (queryToken) {
    token = queryToken;
  }

  // Check if token is the mock token
  if (token === 'mock-token') {
    // Set mock user in request
    req.user = {
      id: 'mock-user-id',
      email: 'mock-user@example.com',
      firstName: 'Mock',
      lastName: 'User',
      role: 'admin',
      // Use optional chaining and nullish coalescing to handle undefined params
      organizationId: req.params?.organizationId ?? 'mock-org-id'
    };
    return next();
  }

  // No token or invalid token
  return next(new UnauthorizedError('Authentication required'));
}

module.exports = mockAuth;