// src/components/core/EditModals/BackgroundEditor.jsx
import React, { useState, useEffect } from 'react';
import { Modal } from './Modal';
import { useUserRole } from '../../../context/UserRoleContext';

const BackgroundEditor = ({ isOpen, onClose, onSave, currentImages = [] }) => {
  const { userId } = useUserRole();
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  
  // Initialize images when modal opens
  useEffect(() => {
    if (isOpen) {
      setImages(currentImages || []);
      setMessage('');
    }
  }, [isOpen, currentImages]);
  
  // Handle file selection
  const handleFileChange = (event) => {
    const files = Array.from(event.target.files);
    
    files.forEach(file => {
      if (!file.type.startsWith('image/')) {
        setMessage('Only image files are allowed.');
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (e) => {
        setImages(prevImages => [...prevImages, e.target.result]);
      };
      reader.readAsDataURL(file);
    });
    
    // Clear the input value so the same file can be selected again
    event.target.value = '';
  };
  
  // Handle drag and drop
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };
  
  const handleDragLeave = () => {
    setIsDragging(false);
  };
  
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    
    files.forEach(file => {
      if (!file.type.startsWith('image/')) {
        setMessage('Only image files are allowed.');
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (e) => {
        setImages(prevImages => [...prevImages, e.target.result]);
      };
      reader.readAsDataURL(file);
    });
  };
  
  // Remove an image
  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };
  
  // Reorder images
  const moveImage = (fromIndex, toIndex) => {
    const updatedImages = [...images];
    const [movedImage] = updatedImages.splice(fromIndex, 1);
    updatedImages.splice(toIndex, 0, movedImage);
    setImages(updatedImages);
  };
  
  // Handle save
  const handleSave = async () => {
    if (images.length === 0) {
      setMessage('Please add at least one image.');
      return;
    }
    
    setIsLoading(true);
    
    try {
      await onSave(images);
      onClose();
    } catch (error) {
      setMessage(`Error saving images: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Background Images">
      <div className="space-y-4">
        {/* Drag and drop area */}
        <div 
          className={`border-2 border-dashed p-6 rounded-lg text-center ${
            isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="flex flex-col items-center">
            <svg className="w-12 h-12 text-gray-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="mb-2 text-gray-700">
              Drag and drop images here, or
            </p>
            <label className="cursor-pointer bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md">
              Select Files
              <input 
                type="file" 
                className="hidden" 
                accept="image/*" 
                multiple
                onChange={handleFileChange}
                disabled={isLoading}
              />
            </label>
            <p className="mt-1 text-sm text-gray-500">
              Recommended size: 1920x1080 or larger
            </p>
          </div>
        </div>
        
        {/* Message area */}
        {message && (
          <div className="p-3 bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-md">
            {message}
          </div>
        )}
        
        {/* Image preview area */}
        {images.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-medium text-gray-700">Background Images ({images.length})</h3>
            <p className="text-sm text-gray-500">
              Drag to reorder. The first image will be shown first.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {images.map((image, index) => (
                <div 
                  key={index} 
                  className="relative group border border-gray-200 rounded-lg overflow-hidden"
                >
                  <img 
                    src={image} 
                    alt={`Background ${index + 1}`} 
                    className="w-full h-32 object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity flex items-center justify-center">
                    <button
                      onClick={() => removeImage(index)}
                      className="bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Remove image"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  {index > 0 && (
                    <button
                      onClick={() => moveImage(index, index - 1)}
                      className="absolute top-1 left-1 bg-white bg-opacity-70 p-1 rounded-full text-gray-700 hover:bg-opacity-100"
                      title="Move up"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                      </svg>
                    </button>
                  )}
                  {index < images.length - 1 && (
                    <button
                      onClick={() => moveImage(index, index + 1)}
                      className="absolute top-1 right-1 bg-white bg-opacity-70 p-1 rounded-full text-gray-700 hover:bg-opacity-100"
                      title="Move down"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  )}
                </div>
              ))}
            </div>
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
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
            disabled={isLoading}
          >
            {isLoading ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default BackgroundEditor;