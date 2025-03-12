// src/components/core/EditModals/StoryEditor.jsx
import React, { useState, useEffect } from 'react';
import { Modal } from './Modal';

const StoryEditor = ({ isOpen, onClose, onSave, currentContent }) => {
  const [title, setTitle] = useState("");
  const [paragraphs, setParagraphs] = useState([""]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Initialize form when modal opens
  useEffect(() => {
    if (isOpen && currentContent) {
      setTitle(currentContent.title || "Our Story");
      setParagraphs(currentContent.paragraphs || [""]);
      setError(null);
    }
  }, [isOpen, currentContent]);
  
  // Handle paragraph changes
  const handleParagraphChange = (index, value) => {
    const updatedParagraphs = [...paragraphs];
    updatedParagraphs[index] = value;
    setParagraphs(updatedParagraphs);
  };
  
  // Add a new paragraph
  const addParagraph = () => {
    setParagraphs([...paragraphs, ""]);
  };
  
  // Remove a paragraph
  const removeParagraph = (index) => {
    if (paragraphs.length > 1) {
      const updatedParagraphs = [...paragraphs];
      updatedParagraphs.splice(index, 1);
      setParagraphs(updatedParagraphs);
    }
  };
  
  // Handle save
  const handleSave = async () => {
    // Validate
    if (!title.trim()) {
      setError("Title is required");
      return;
    }
    
    if (paragraphs.every(p => !p.trim())) {
      setError("At least one paragraph with content is required");
      return;
    }
    
    setIsLoading(true);
    
    try {
      // Filter out empty paragraphs
      const filteredParagraphs = paragraphs.filter(p => p.trim());
      
      await onSave({
        title,
        paragraphs: filteredParagraphs
      });
      
      onClose();
    } catch (err) {
      setError(err.message || "Failed to save story");
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Our Story">
      <div className="space-y-4">
        {/* Title */}
        <div>
          <label htmlFor="story-title" className="block text-sm font-medium text-gray-700 mb-1">
            Title
          </label>
          <input
            id="story-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
            placeholder="Our Story"
            disabled={isLoading}
          />
        </div>
        
        {/* Paragraphs */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Story Paragraphs
          </label>
          
          {paragraphs.map((paragraph, index) => (
            <div key={index} className="mb-3 relative">
              <textarea
                value={paragraph}
                onChange={(e) => handleParagraphChange(index, e.target.value)}
                rows={3}
                className="w-full border border-gray-300 rounded-md px-3 py-2 pr-10"
                placeholder={`Paragraph ${index + 1}`}
                disabled={isLoading}
              />
              
              {/* Remove button */}
              {paragraphs.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeParagraph(index)}
                  className="absolute top-2 right-2 text-gray-400 hover:text-red-500"
                  disabled={isLoading}
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          ))}
          
          {/* Add paragraph button */}
          <button
            type="button"
            onClick={addParagraph}
            className="flex items-center text-blue-600 hover:text-blue-800"
            disabled={isLoading}
          >
            <svg className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Add Paragraph
          </button>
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

export default StoryEditor;