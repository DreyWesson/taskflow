// src/components/core/EditModals/EventInfoEditor.jsx
import React, { useState, useEffect } from 'react';
import { Modal } from './Modal';

const EventInfoEditor = ({ isOpen, onClose, onSave, currentEventInfo }) => {
  const [title, setTitle] = useState('Event Information');
  const [date, setDate] = useState('');
  const [ceremonyTime, setCeremonyTime] = useState('');
  const [eventType, setEventType] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Initialize form when modal opens
  useEffect(() => {
    if (isOpen && currentEventInfo) {
      setTitle(currentEventInfo.title || 'Event Information');
      setDate(currentEventInfo.date || '');
      setCeremonyTime(currentEventInfo.ceremonyTime || '');
      setEventType(currentEventInfo.eventType || '');
      setError(null);
    }
  }, [isOpen, currentEventInfo]);
  
  // Handle save
  const handleSave = async () => {
    // Validate
    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    
    if (!date) {
      setError('Date is required');
      return;
    }
    
    if (!ceremonyTime) {
      setError('Time is required');
      return;
    }
    
    if (!eventType.trim()) {
      setError('Event type is required');
      return;
    }
    
    setIsLoading(true);
    
    try {
      await onSave({
        title,
        date,
        ceremonyTime,
        eventType
      });
      
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to save event information');
    } finally {
      setIsLoading(false);
    }
  };
  
  // Format date for date input
  const formatDateForInput = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toISOString().split('T')[0];
  };
  
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Event Information">
      <div className="space-y-4">
        {/* Title */}
        <div>
          <label htmlFor="event-title" className="block text-sm font-medium text-gray-700 mb-1">
            Section Title
          </label>
          <input
            id="event-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
            placeholder="Event Information"
            disabled={isLoading}
          />
        </div>
        
        {/* Date */}
        <div>
          <label htmlFor="event-date" className="block text-sm font-medium text-gray-700 mb-1">
            Event Date
          </label>
          <input
            id="event-date"
            type="date"
            value={formatDateForInput(date)}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
            disabled={isLoading}
          />
        </div>
        
        {/* Event Type */}
        <div>
          <label htmlFor="event-type" className="block text-sm font-medium text-gray-700 mb-1">
            Event Type
          </label>
          <input
            id="event-type"
            type="text"
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
            placeholder="Traditional Ceremony"
            disabled={isLoading}
          />
          <p className="mt-1 text-sm text-gray-500">
            Examples: Traditional Ceremony, White Wedding, Reception
          </p>
        </div>
        
        {/* Time */}
        <div>
          <label htmlFor="event-time" className="block text-sm font-medium text-gray-700 mb-1">
            Ceremony Time
          </label>
          <input
            id="event-time"
            type="time"
            value={ceremonyTime}
            onChange={(e) => setCeremonyTime(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
            disabled={isLoading}
          />
        </div>
        
        {/* Error message */}
        {error && (
          <div className="p-3 bg-red-50 text-red-700 rounded-md">
            {error}
          </div>
        )}
        
        {/* Buttons */}
        <div className="flex justify-end space-x-3 pt-4 border-t border-gray-100">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50"
            disabled={isLoading}
          >
            {isLoading ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default EventInfoEditor;