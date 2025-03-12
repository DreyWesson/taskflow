// src/services/delegation.js
/**
 * API services for delegating access to sections
 * 
 * In a real application, these functions would make actual API calls to a backend.
 * This is a mocked version for demonstration purposes.
 */

// In-memory storage for delegations (would be a database in a real app)
let delegations = [
    { 
      id: 'sample1', 
      email: 'designer@example.com', 
      sectionId: 'background', 
      token: 'sampleToken1', 
      createdAt: '2023-09-20T15:00:00Z',
      createdBy: 'host1'
    },
    { 
      id: 'sample2', 
      email: 'contentwriter@example.com', 
      sectionId: 'story', 
      token: 'sampleToken2', 
      createdAt: '2023-10-05T12:30:00Z',
      createdBy: 'host1'
    }
  ];
  
  /**
   * Create a new delegation
   * @param {string} email - Email of the person being delegated to
   * @param {string[]} sectionIds - IDs of sections to delegate
   * @param {string} createdBy - ID of the host creating the delegation
   * @param {string} token - Generated delegation token
   * @returns {Promise<Object>} - Created delegation info
   */
  export const createDelegation = async (email, sectionIds, createdBy, token) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Create delegations for each section
    const newDelegations = sectionIds.map(sectionId => {
      const newDelegation = {
        id: `delegation_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
        email,
        sectionId,
        token,
        createdAt: new Date().toISOString(),
        createdBy
      };
      
      delegations.push(newDelegation);
      return newDelegation;
    });
    
    return { success: true, delegations: newDelegations };
  };
  
  /**
   * Get all delegations for a section
   * @param {string} sectionId - ID of the section
   * @returns {Promise<Array>} - Array of delegations
   */
  export const getDelegationsForSection = async (sectionId) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Filter delegations by section ID
    const sectionDelegations = delegations.filter(d => d.sectionId === sectionId);
    
    return sectionDelegations;
  };
  
  /**
   * Revoke a delegation
   * @param {string} delegationId - ID of the delegation to revoke
   * @returns {Promise<Object>} - Result of the operation
   */
  export const revokeDelegation = async (delegationId) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Find and remove the delegation
    const index = delegations.findIndex(d => d.id === delegationId);
    
    if (index !== -1) {
      const revoked = delegations[index];
      delegations.splice(index, 1);
      return { success: true, revoked };
    } else {
      throw new Error('Delegation not found');
    }
  };
  
  /**
   * Verify a delegation token
   * @param {string} token - Token to verify
   * @returns {Promise<Object>} - Verification result
   */
  export const verifyDelegationToken = async (token) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Find the delegation by token
    const delegation = delegations.find(d => d.token === token);
    
    if (delegation) {
      return { 
        success: true,
        sectionId: delegation.sectionId,
        email: delegation.email
      };
    } else {
      throw new Error('Invalid or expired token');
    }
  };