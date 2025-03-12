// src/components/core/EditModals/VenuesEditor.jsx
import React, { useState, useEffect } from 'react';
import { Modal } from './Modal';

const VenuesEditor = ({ isOpen, onClose, onSave, currentVenues = [] }) => {
  const [venues, setVenues] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Initialize form when modal opens
  useEffect(() => {
    if (isOpen) {
      setVenues(currentVenues.length > 0 ? [...currentVenues] : [createEmptyVenue()]);
      setError(null);
    }
  }, [isOpen, currentVenues]);
  
  // Create an empty venue object
  const createEmptyVenue = () => ({
    id: `venue_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
    venueName: '',
    venueAddress: '',
    eventType: '',
    eventTime: '',
    iconType: 'church'
  });
  
  // Add a new venue
  const addVenue = () => {
    setVenues([...venues, createEmptyVenue()]);
  };
  
  // Remove a venue
  const removeVenue = (index) => {
    if (venues.length > 1) {
      const updatedVenues = [...venues];
      updatedVenues.splice(index, 1);
      setVenues(updatedVenues);
    }
  };
  
  // Update a venue field
  const updateVenue = (index, field, value) => {
    const updatedVenues = [...venues];
    updatedVenues[index] = { ...updatedVenues[index], [field]: value };
    setVenues(updatedVenues);
  };
  
  // Handle save
  const handleSave = async () => {
    // Validate venues
    for (let i = 0; i < venues.length; i++) {
      const venue = venues[i];
      if (!venue.venueName.trim()) {
        setError(`Venue ${i + 1}: Name is required`);
        return;
      }
      if (!venue.venueAddress.trim()) {
        setError(`Venue ${i + 1}: Address is required`);
        return;
      }
      if (!venue.eventType.trim()) {
        setError(`Venue ${i + 1}: Event type is required`);
        return;
      }
      if (!venue.eventTime.trim()) {
        setError(`Venue ${i + 1}: Time is required`);
        return;
      }
    }
    
    setIsLoading(true);
    
    try {
      await onSave(venues);
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to save venues');
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Venues">
      <div className="space-y-6">
        {venues.map((venue, index) => (
          <div 
            key={venue.id} 
            className="p-4 border border-gray-200 rounded-lg relative"
          >
            <h3 className="font-medium text-gray-800 mb-3">Venue {index + 1}</h3>
            
            {/* Remove button */}
            {venues.length > 1 && (
              <button
                type="button"
                onClick={() => removeVenue(index)}
                className="absolute top-2 right-2 text-gray-400 hover:text-red-500"
                disabled={isLoading}
                aria-label="Remove venue"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Venue Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Venue Name
                </label>
                <input
                  type="text"
                  value={venue.venueName}
                  onChange={(e) => updateVenue(index, 'venueName', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  placeholder="e.g. St. Paul's Cathedral"
                  disabled={isLoading}
                />
              </div>
              
              {/* Venue Address */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Address
                </label>
                <input
                  type="text"
                  value={venue.venueAddress}
                  onChange={(e) => updateVenue(index, 'venueAddress', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  placeholder="e.g. 123 Church Road, Lagos"
                  disabled={isLoading}
                />
              </div>
              
              {/* Event Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Event Type
                </label>
                <input
                  type="text"
                  value={venue.eventType}
                  onChange={(e) => updateVenue(index, 'eventType', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  placeholder="e.g. Ceremony, Reception"
                  disabled={isLoading}
                />
              </div>
              
              {/* Event Time */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Time
                </label>
                <input
                  type="text"
                  value={venue.eventTime}
                  onChange={(e) => updateVenue(index, 'eventTime', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  placeholder="e.g. 2:00 PM"
                  disabled={isLoading}
                />
              </div>
              
              {/* Icon Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Venue Icon
                </label>
                <select
                  value={venue.iconType}
                  onChange={(e) => updateVenue(index, 'iconType', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  disabled={isLoading}
                >
                  <option value="church">Church</option>
                  <option value="reception">Reception Hall</option>
                </select>
              </div>
            </div>
          </div>
        ))}
        
        {/* Add venue button */}
        <button
          type="button"
          onClick={addVenue}
          className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-gray-400 hover:text-gray-700 flex items-center justify-center"
          disabled={isLoading}
        >
          <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Add Another Venue
        </button>
        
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

export default VenuesEditor;