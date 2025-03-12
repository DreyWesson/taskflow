// src/hooks/useEditPermissions.js
/**
 * Hook to simplify checking and managing edit permissions
 */
import { useMemo } from 'react';
import { useUserRole } from '../context/UserRoleContext';

export const useEditPermissions = () => {
  const { isHost, userPermissions, canEdit, delegateAccess, revokeAccess } = useUserRole();
  
  // Memoize common permission checks
  const permissions = useMemo(() => {
    return {
      // Check if user can edit any section
      canEditAnything: isHost || userPermissions.length > 0,
      
      // Check if user can edit specific sections
      canEditBackground: canEdit('background'),
      canEditStory: canEdit('story'),
      canEditEventInfo: canEdit('eventInfo'),
      canEditVenues: canEdit('venues'),
      canEditAttire: canEdit('attire'),
      
      // Check if user is main host
      isMainHost: isHost,
      
      // Get all permissions
      allPermissions: userPermissions
    };
  }, [isHost, userPermissions, canEdit]);
  
  return {
    ...permissions,
    canEdit,
    delegateAccess,
    revokeAccess
  };
};

export default useEditPermissions;