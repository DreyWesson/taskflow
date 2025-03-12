// // src/utils/token.js
// // Simple token utilities for delegation
// // Note: In a real app, use a proper JWT library and cryptographic signing

// export const generateToken = (sections) => {
//     // Create token payload
//     const payload = {
//       sections,
//       expires: Date.now() + (7 * 24 * 60 * 60 * 1000), // 7 days from now
//       created: Date.now()
//     };
    
//     // In a real app, this would be cryptographically signed
//     const stringified = JSON.stringify(payload);
    
//     // Simple base64 encoding (use a proper JWT library in production)
//     return btoa(stringified);
//   };
  
//   export const decodeToken = (token) => {
//     try {
//       // Decode the base64 token
//       const decoded = atob(token);
      
//       // Parse the JSON
//       return JSON.parse(decoded);
//     } catch (error) {
//       throw new Error('Invalid token format');
//     }
//   };
  
//   export const validateToken = (tokenData) => {
//     // Check if token has required fields
//     if (!tokenData.sections || !tokenData.expires) {
//       return false;
//     }
    
//     // Check if token has expired
//     if (tokenData.expires < Date.now()) {
//       return false;
//     }
    
//     // Additional validation logic would go here in a real app
    
//     return true;
//   };

// src/utils/token.js
/**
 * Utility functions for handling delegation tokens
 * 
 * Note: In a production app, you would use JWT or a similar token system with
 * proper cryptographic signatures. This is a simplified version for demonstration.
 */

/**
 * Generate a token for section delegation
 * @param {string[]} sections - Array of section IDs to grant access to
 * @returns {string} - Encoded token
 */
export const generateToken = (sections) => {
    // Create token payload
    const payload = {
      sections,
      expires: Date.now() + (7 * 24 * 60 * 60 * 1000), // 7 days from now
      created: Date.now(),
      // In a real app, include a signature or hash here
      nonce: Math.random().toString(36).substring(2, 15)
    };
    
    // Convert to JSON and encode as base64
    const stringified = JSON.stringify(payload);
    return btoa(stringified);
  };
  
  /**
   * Decode a delegation token
   * @param {string} token - Base64 encoded token
   * @returns {Object} - Decoded token data
   */
  export const decodeToken = (token) => {
    try {
      // Decode from base64
      const decoded = atob(token);
      
      // Parse JSON
      return JSON.parse(decoded);
    } catch (error) {
      throw new Error('Invalid token format');
    }
  };
  
  /**
   * Validate a decoded token
   * @param {Object} tokenData - The decoded token data
   * @returns {boolean} - Whether the token is valid
   */
  export const validateToken = (tokenData) => {
    // Check if token has required fields
    if (!tokenData.sections || !tokenData.expires || !tokenData.created) {
      return false;
    }
    
    // Check if token has expired
    if (tokenData.expires < Date.now()) {
      return false;
    }
    
    // Check if token was created in the past
    if (tokenData.created > Date.now()) {
      return false;
    }
    
    // In a real app, verify cryptographic signature here
    
    return true;
  };