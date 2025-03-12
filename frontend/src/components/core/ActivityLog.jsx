// src/components/core/ActivityLog.jsx
import React, { useState, useEffect } from 'react';
import { Modal } from './EditModals/Modal';
import { getSectionEditHistory } from '../../services/contentApi';

const ActivityLog = ({ isOpen, onClose, sectionId, sectionName }) => {
  const [activities, setActivities] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    if (!isOpen) return;
    
    const fetchHistory = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const history = await getSectionEditHistory(sectionId);
        setActivities(history);
      } catch (err) {
        setError(err.message || 'Failed to load edit history');
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchHistory();
  }, [isOpen, sectionId]);
  
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      hour12: true
    }).format(date);
  };
  
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Edit History: ${sectionName}`}>
      <div className="space-y-4">
        {isLoading ? (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-200 border-t-blue-500"></div>
            <p className="mt-2 text-gray-600">Loading edit history...</p>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-md">
            {error}
          </div>
        ) : activities.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No edit history available for this section.
          </div>
        ) : (
          <div className="relative">
            {/* Timeline */}
            <div className="absolute top-0 bottom-0 left-5 w-0.5 bg-gray-200"></div>
            
            {/* Activities */}
            <ul className="space-y-4">
              {activities.map((activity) => (
                <li key={activity.id} className="relative pl-10">
                  {/* Timeline dot */}
                  <div className="absolute left-4 top-1.5 w-3 h-3 bg-blue-500 rounded-full transform -translate-x-1/2"></div>
                  
                  {/* Activity content */}
                  <div className="bg-white rounded-lg border border-gray-200 p-3">
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-900">
                        {activity.editorName}
                      </span>
                      <span className="text-sm text-gray-500">
                        {formatDate(activity.timestamp)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      Edited {sectionName.toLowerCase()}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
        
        <div className="flex justify-end pt-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ActivityLog;