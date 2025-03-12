// src/components/core/EditorNotification.jsx
import React, { useState, useEffect } from 'react';

const EditorNotification = ({ message, editor, timestamp, onView, onDismiss }) => {
  const [isVisible, setIsVisible] = useState(false);
  
  // Animate in
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);
  
  // Format the time
  const timeAgo = () => {
    const now = new Date();
    const editTime = new Date(timestamp);
    const diffMs = now - editTime;
    const diffSec = Math.floor(diffMs / 1000);
    
    if (diffSec < 60) return 'just now';
    if (diffSec < 3600) return `${Math.floor(diffSec / 60)} min ago`;
    if (diffSec < 86400) return `${Math.floor(diffSec / 3600)} hours ago`;
    return `${Math.floor(diffSec / 86400)} days ago`;
  };
  
  // Handle dismiss
  const handleDismiss = () => {
    setIsVisible(false);
    setTimeout(() => {
      if (onDismiss) onDismiss();
    }, 300); // Wait for animation to complete
  };
  
  return (
    <div 
      className={`fixed bottom-4 right-4 bg-white rounded-lg shadow-lg border-l-4 border-blue-500 transition-all duration-300 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      } z-50 max-w-sm`}
    >
      <div className="p-4 pr-10">
        <h3 className="font-medium text-gray-900">{message}</h3>
        <p className="text-sm text-gray-600 mt-1">
          Updated by {editor} • {timeAgo()}
        </p>
        
        <button
          onClick={handleDismiss}
          className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
          aria-label="Dismiss notification"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        
        <button
          onClick={onView}
          className="mt-3 text-sm text-blue-600 hover:text-blue-800 font-medium"
        >
          View Changes
        </button>
      </div>
    </div>
  );
};

export default EditorNotification;