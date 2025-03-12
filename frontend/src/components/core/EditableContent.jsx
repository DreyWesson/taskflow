// src/components/core/EditableContent.jsx
import React, { useState } from 'react';
import { useUserRole } from '../../context/UserRoleContext';
import { DelegationManager } from './DelegationManager';

const EditableContent = ({ id, sectionType, sectionName, onEdit, children }) => {
  const { isHost, canEdit } = useUserRole();
  const [showDelegationManager, setShowDelegationManager] = useState(false);
  
  // Only show edit options if user has permission to edit this section
  const hasEditPermission = canEdit(id);
  
  if (!hasEditPermission) {
    // If user doesn't have permission, just render children without edit controls
    return <>{children}</>;
  }
  
  return (
    <div className="relative group">
      {children}
      
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-80 transition-opacity z-40 flex space-x-1">
        {/* Edit button */}
        <button 
          onClick={() => onEdit(id, sectionType)} 
          className="bg-white rounded-full shadow-md p-1.5 hover:opacity-100"
          aria-label={`Edit ${sectionType}`}
          title="Edit this section"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-600" viewBox="0 0 20 20" fill="currentColor">
            <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
          </svg>
        </button>
        
        {/* Delegation button - only for main host */}
        {isHost && (
          <button 
            onClick={() => setShowDelegationManager(true)} 
            className="bg-white rounded-full shadow-md p-1.5 hover:opacity-100"
            aria-label={`Manage editors for ${sectionType}`}
            title="Manage editors for this section"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-600" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
            </svg>
          </button>
        )}
      </div>
      
      {/* Delegation Manager Modal */}
      <DelegationManager 
        isOpen={showDelegationManager}
        onClose={() => setShowDelegationManager(false)}
        sectionId={id}
        sectionName={sectionName || sectionType}
      />
    </div>
  );
};

export default EditableContent;