// src/hooks/useEditableContent.js
import { useState, useEffect, useCallback } from 'react';
import { useUserRole } from '../context/UserRoleContext';
import { getSectionContent, updateSectionContent, trackEdit } from '../services/contentApi';

/**
 * Hook for managing editable content for a specific section
 * @param {string} sectionId - ID of the section
 * @returns {Object} - Content, loading state, and edit functions
 */
export const useEditableContent = (sectionId) => {
  const { userId, canEdit } = useUserRole();
  const [content, setContent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);
  
  // Check if user can edit this section
  const hasEditPermission = canEdit(sectionId);
  
  // Load section content
  useEffect(() => {
    let isMounted = true;
    
    const loadContent = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const data = await getSectionContent(sectionId);
        
        if (isMounted) {
          setContent(data);
          setLastSaved(data.lastUpdated);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Failed to load content');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };
    
    loadContent();
    
    return () => {
      isMounted = false;
    };
  }, [sectionId]);
  
  // Save content updates
  const saveContent = useCallback(async (updatedContent) => {
    if (!hasEditPermission) {
      throw new Error('You do not have permission to edit this section');
    }
    
    setIsSaving(true);
    setError(null);
    
    try {
      const result = await updateSectionContent(sectionId, updatedContent, userId);
      
      // Track this edit
      await trackEdit(sectionId, userId, 'Current User');
      
      // Update local state
      setContent(result);
      setLastSaved(result.lastUpdated);
      
      return { success: true, data: result };
    } catch (err) {
      setError(err.message || 'Failed to save content');
      return { success: false, error: err.message };
    } finally {
      setIsSaving(false);
    }
  }, [sectionId, userId, hasEditPermission]);
  
  return {
    content,
    isLoading,
    error,
    isSaving,
    lastSaved,
    hasEditPermission,
    saveContent,
    // Helper to format the last saved time
    lastSavedFormatted: lastSaved ? new Date(lastSaved).toLocaleString() : 'Never'
  };
};

export default useEditableContent;