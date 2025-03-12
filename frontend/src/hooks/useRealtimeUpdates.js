// src/hooks/useRealtimeUpdates.js
import { useState, useEffect } from 'react';

/**
 * Hook to subscribe to real-time updates for a section
 * In a real app, this would use WebSockets or Server-Sent Events
 * This is a simplified mock version
 */
export const useRealtimeUpdates = (sectionId) => {
  const [updates, setUpdates] = useState([]);
  const [hasNewUpdates, setHasNewUpdates] = useState(false);
  
  // Simulate real-time updates with a timer
  useEffect(() => {
    // Only in development for demo
    if (process.env.NODE_ENV !== 'development') return;
    
    // Mock update every 30 seconds
    const mockUpdateInterval = setInterval(() => {
      const shouldSendUpdate = Math.random() > 0.7; // 30% chance of update
      
      if (shouldSendUpdate) {
        const editors = ['Venue Coordinator', 'Party Planner', 'Designer'];
        const messages = [
          'Background images updated',
          'Event details modified',
          'New venue information added',
          'Attire options changed'
        ];
        
        const newUpdate = {
          id: Date.now(),
          sectionId,
          editor: editors[Math.floor(Math.random() * editors.length)],
          message: messages[Math.floor(Math.random() * messages.length)],
          timestamp: new Date().toISOString()
        };
        
        setUpdates(prev => [newUpdate, ...prev]);
        setHasNewUpdates(true);
      }
    }, 30000);
    
    return () => clearInterval(mockUpdateInterval);
  }, [sectionId]);
  
  // Mark all updates as seen
  const markAllAsSeen = () => {
    setHasNewUpdates(false);
  };
  
  // Remove an update
  const removeUpdate = (updateId) => {
    setUpdates(prev => prev.filter(update => update.id !== updateId));
  };
  
  return {
    updates,
    hasNewUpdates,
    markAllAsSeen,
    removeUpdate
  };
};

export default useRealtimeUpdates;