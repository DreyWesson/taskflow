// // src/utils/paginationUtils.js

// /**
//  * Default pagination values
//  */
// const DEFAULT_PAGE = 1;
// const DEFAULT_LIMIT = 10;
// const MAX_LIMIT = 100;

// /**
//  * Extract pagination options from query parameters
//  * @param {Object} query - Express query object
//  * @returns {Object} Pagination options with page, limit, and offset
//  */
// function getPaginationOptions(query) {
//   // Parse page and limit from query, using defaults if not provided
//   const page = Math.max(1, parseInt(query.page) || DEFAULT_PAGE);
//   const limit = Math.min(MAX_LIMIT, Math.max(1, parseInt(query.limit) || DEFAULT_LIMIT));
  
//   // Calculate offset for database query
//   const offset = (page - 1) * limit;
  
//   return {
//     page,
//     limit,
//     offset
//   };
// }

// /**
//  * Generate pagination metadata
//  * @param {Object} options - Pagination options from getPaginationOptions()
//  * @param {number} totalItems - Total count of items
//  * @returns {Object} Pagination metadata
//  */
// function getPaginationMetadata(options, totalItems) {
//   const { page, limit } = options;
  
//   // Calculate total pages
//   const totalPages = Math.ceil(totalItems / limit);
  
//   // Determine if there are previous/next pages
//   const hasNextPage = page < totalPages;
//   const hasPreviousPage = page > 1;
  
//   return {
//     page,
//     limit,
//     totalItems,
//     totalPages,
//     hasNextPage,
//     hasPreviousPage
//   };
// }

// module.exports = {
//   getPaginationOptions,
//   getPaginationMetadata
// };
// src/utils/paginationUtils.js

/**
 * Default pagination values
 */
const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 100;

/**
 * Extract pagination options from query parameters
 * @param {Object} query - Express query object
 * @returns {Object} Pagination options with page, limit, and offset
 */
function getPaginationOptions(query) {
  // Parse page and limit from query, using defaults if not provided
  const parsedPage = parseInt(query.page);
  const parsedLimit = parseInt(query.limit);
  
  const page = Math.max(1, isNaN(parsedPage) ? DEFAULT_PAGE : parsedPage);
  const limit = Math.min(MAX_LIMIT, Math.max(1, isNaN(parsedLimit) ? DEFAULT_LIMIT : parsedLimit));
  
  // Calculate offset for database query
  const offset = (page - 1) * limit;
  
  return {
    page,
    limit,
    offset
  };
}

/**
 * Generate pagination metadata
 * @param {Object} options - Pagination options from getPaginationOptions()
 * @param {number} totalItems - Total count of items
 * @returns {Object} Pagination metadata
 */
function getPaginationMetadata(options, totalItems) {
  const { page, limit } = options;
  
  // Calculate total pages
  const totalPages = Math.ceil(totalItems / limit);
  
  // Determine if there are previous/next pages
  const hasNextPage = page < totalPages;
  const hasPreviousPage = page > 1;
  
  return {
    page,
    limit,
    totalItems,
    totalPages,
    hasNextPage,
    hasPreviousPage
  };
}

module.exports = {
  getPaginationOptions,
  getPaginationMetadata
};