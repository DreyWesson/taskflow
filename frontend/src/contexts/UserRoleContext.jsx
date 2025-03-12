// src/context/UserRoleContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
// import { generateToken, decodeToken, validateToken } from '../utils/token';
import { createDelegation, revokeDelegation } from '../services/delegation';
import { validateToken } from '../../utils/token';

// Create context with default values
const UserRoleContext = createContext({
  isHost: false,
  userPermissions: [],
  userId: null,
  canEdit: () => false,
  delegateAccess: () => {},
  revokeAccess: () => {}
});

export const UserRoleProvider = ({ children }) => {
  const [isHost, setIsHost] = useState(false);
  const [userPermissions, setUserPermissions] = useState([]);
  const [userId, setUserId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // Check authorization status on component mount
    const checkAuthStatus = async () => {
      setIsLoading(true);
      
      try {
        // Parse URL parameters
        const urlParams = new URLSearchParams(window.location.search);
        
        // Check if user is host via URL parameter (for testing)
        // In a real app, this would be an authenticated session check
        const isMainHost = urlParams.get('mode') === 'edit';
        
        // Check for delegation token
        const delegationToken = urlParams.get('delegate');
        
        // Mock user ID - in a real app this would come from authentication
        const mockUserId = `user_${Date.now()}`;
        setUserId(mockUserId);
        
        if (isMainHost) {
          // Main host has full permissions
          setIsHost(true);
          setUserPermissions(['background', 'story', 'eventInfo', 'venues', 'attire']);
        } else if (delegationToken) {
          // Verify the delegation token
          try {
            // In a real app, this would be a server call to validate the token
            const tokenData = decodeToken(delegationToken);
            
            if (validateToken(tokenData)) {
              setIsHost(false); // Not a main host, but has permissions
              setUserPermissions(tokenData.sections);
            }
          } catch (error) {
            console.error('Invalid delegation token:', error);
          }
        }
      } catch (error) {
        console.error('Error checking auth status:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    checkAuthStatus();
  }, []);
  
  // Function to check if user can edit a specific section
  const canEdit = (sectionId) => {
    return isHost || userPermissions.includes(sectionId);
  };
  
  // Function to delegate access to a section
  const delegateAccess = async (email, sectionIds) => {
    if (!isHost) {
      return { success: false, message: 'Only hosts can delegate access' };
    }
    
    try {
      // Create a token for the delegated access
      const token = generateToken(sectionIds);
      
      // Create the delegation link
      const baseUrl = window.location.origin + window.location.pathname;
      const delegationLink = `${baseUrl}?delegate=${token}`;
      
      // In a real app, save the delegation to the database and send an email
      // For now, we'll just simulate it
      // await createDelegation(email, sectionIds, userId, token);
      console.log(`Delegated access to ${email} for sections: ${sectionIds.join(', ')}`);
      
      return {
        success: true,
        delegationLink,
        message: `Access delegated to ${email} successfully`
      };
    } catch (error) {
      console.error('Error delegating access:', error);
      return {
        success: false,
        message: 'Failed to delegate access: ' + error.message
      };
    }
  };
  
  // Function to revoke previously delegated access
  const revokeAccess = async (delegationId, email, sectionId) => {
    if (!isHost) {
      return { success: false, message: 'Only hosts can revoke access' };
    }
    
    try {
      // In a real app, delete the delegation from the database
      // await revokeDelegation(delegationId);
      console.log(`Revoked access from ${email} for section: ${sectionId}`);
      
      return {
        success: true,
        message: `Access revoked from ${email} successfully`
      };
    } catch (error) {
      console.error('Error revoking access:', error);
      return {
        success: false,
        message: 'Failed to revoke access: ' + error.message
      };
    }
  };
  
  // Return loading state while checking auth
  if (isLoading) {
    return <div>Loading...</div>;
  }
  
  return (
    <UserRoleContext.Provider value={{
      isHost,
      userPermissions,
      userId,
      canEdit,
      delegateAccess,
      revokeAccess
    }}>
      {children}
    </UserRoleContext.Provider>
  );
};

export const useUserRole = () => useContext(UserRoleContext);