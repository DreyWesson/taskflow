// src/components/core/EditModals/AttireEditor.jsx
import React, { useState, useEffect } from 'react';
import { Modal } from './Modal';

const AttireEditor = ({ isOpen, onClose, onSave, currentAttire }) => {
  const [title, setTitle] = useState('Aso-ebi & Formal Wear');
  const [description, setDescription] = useState('');
  const [orderByDate, setOrderByDate] = useState('');
  const [fabricOptions, setFabricOptions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Color options for the fabric selections
  const colorOptions = [
    { name: 'Purple', value: 'bg-purple-800' },
    { name: 'Navy', value: 'bg-blue-900' },
    { name: 'Gold', value: 'bg-yellow-700' },
    { name: 'Green', value: 'bg-green-800' },
    { name: 'Black', value: 'bg-gray-900' },
    { name: 'Red', value: 'bg-red-800' },
    { name: 'Pink', value: 'bg-pink-600' },
    { name: 'Blue', value: 'bg-blue-600' },
    { name: 'Teal', value: 'bg-teal-600' }
  ];
  
  // Initialize form when modal opens
  useEffect(() => {
    if (isOpen && currentAttire) {
      setTitle(currentAttire.title || 'Aso-ebi & Formal Wear');
      setDescription(currentAttire.description || '');
      setOrderByDate(currentAttire.orderByDate || '');
      
      // Initialize fabric options, or use defaults if none exist
      const options = currentAttire.fabricOptions?.length > 0
        ? [...currentAttire.fabricOptions]
        : [
            { id: 'bride-women', color: 'bg-purple-800', label1: "Bride's Side", label2: 'Women' },
            { id: 'bride-men', color: 'bg-blue-900', label1: "Bride's Side", label2: 'Men' },
            { id: 'groom-women', color: 'bg-yellow-700', label1: "Groom's Side", label2: 'Women' },
            { id: 'groom-men', color: 'bg-green-800', label1: "Groom's Side", label2: 'Men' },
            { id: 'formal', color: 'bg-gray-900', label1: 'Formal', label2: "Men's Suits" }
          ];
      
      setFabricOptions(options);
      setError(null);
    }
  }, [isOpen, currentAttire]);
  
  // Create an empty fabric option
  const createEmptyOption = () => ({
    id: `fabric_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
    color: 'bg-gray-900',
    label1: '',
    label2: ''
  });
  
  // Add a new fabric option
  const addFabricOption = () => {
    setFabricOptions([...fabricOptions, createEmptyOption()]);
  };
  
  // Remove a fabric option
  const removeFabricOption = (index) => {
    if (fabricOptions.length > 1) {
      const updatedOptions = [...fabricOptions];
      updatedOptions.splice(index, 1);
      setFabricOptions(updatedOptions);
    }
  };
  
  // Update a fabric option field
  const updateFabricOption = (index, field, value) => {
    const updatedOptions = [...fabricOptions];
    updatedOptions[index] = { ...updatedOptions[index], [field]: value };
    setFabricOptions(updatedOptions);
  };
  
  // Format date for date input
  const formatDateForInput = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toISOString().split('T')[0];
  };
  
  // Handle save
  const handleSave = async () => {
    // Validate
    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    
    if (!description.trim()) {
      setError('Description is required');
      return;
    }
    
    if (!orderByDate) {
      setError('Order by date is required');
      return;
    }
    
    // Validate fabric options
    for (let i = 0; i < fabricOptions.length; i++) {
      const option = fabricOptions[i];
      if (!option.label1.trim() || !option.label2.trim()) {
        setError(`Fabric option ${i + 1}: Both labels are required`);
        return;
      }
    }
    
    setIsLoading(true);
    
    try {
      await onSave({
        title,
        description,
        orderByDate,
        fabricOptions
      });
      
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to save attire information');
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Attire Information">
      <div className="space-y-4">
        {/* Title */}
        <div>
          <label htmlFor="attire-title" className="block text-sm font-medium text-gray-700 mb-1">
            Section Title
          </label>
          <input
            id="attire-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
            placeholder="Aso-ebi & Formal Wear"
            disabled={isLoading}
          />
        </div>
        
        {/* Description */}
        <div>
          <label htmlFor="attire-description" className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            id="attire-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
            placeholder="Describe the attire options for your event"
            disabled={isLoading}
          />
        </div>
        
        {/* Order By Date */}
        <div>
          <label htmlFor="order-by-date" className="block text-sm font-medium text-gray-700 mb-1">
            Order By Date
          </label>
          <input
            id="order-by-date"
            type="date"
            value={formatDateForInput(orderByDate)}
            onChange={(e) => setOrderByDate(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
            disabled={isLoading}
          />
          <p className="mt-1 text-sm text-gray-500">
            The date by which guests should place their orders
          </p>
        </div>
        
        {/* Fabric Options */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-medium text-gray-700">
              Fabric Options
            </label>
            
            {/* Add fabric option button */}
            <button
              type="button"
              onClick={addFabricOption}
              className="text-blue-600 hover:text-blue-800 text-sm flex items-center"
              disabled={isLoading}
            >
              <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Add Option
            </button>
          </div>
          
          <div className="space-y-3">
            {fabricOptions.map((option, index) => (
              <div 
                key={option.id} 
                className="p-3 border border-gray-200 rounded-lg relative"
              >
                <div className="flex items-center mb-3">
                  {/* Color preview */}
                  <div 
                    className={`w-10 h-10 rounded-lg ${option.color} mr-3 shadow-sm flex-shrink-0`}
                  ></div>
                  
                  {/* Color selector */}
                  <div className="flex-grow">
                    <label className="block text-xs text-gray-700 mb-1">
                      Color
                    </label>
                    <select
                      value={option.color}
                      onChange={(e) => updateFabricOption(index, 'color', e.target.value)}
                      className="w-full border border-gray-300 rounded-md px-2 py-1 text-sm"
                      disabled={isLoading}
                    >
                      {colorOptions.map(color => (
                        <option key={color.value} value={color.value}>
                          {color.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  {/* Remove button */}
                  {fabricOptions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeFabricOption(index)}
                      className="ml-2 text-gray-400 hover:text-red-500 flex-shrink-0"
                      disabled={isLoading}
                      aria-label="Remove fabric option"
                    >
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  {/* Label 1 */}
                  <div>
                    <label className="block text-xs text-gray-700 mb-1">
                      Primary Label
                    </label>
                    <input
                      type="text"
                      value={option.label1}
                      onChange={(e) => updateFabricOption(index, 'label1', e.target.value)}
                      className="w-full border border-gray-300 rounded-md px-2 py-1 text-sm"
                      placeholder="e.g. Bride's Side"
                      disabled={isLoading}
                    />
                  </div>
                  
                  {/* Label 2 */}
                  <div>
                    <label className="block text-xs text-gray-700 mb-1">
                      Secondary Label
                    </label>
                    <input
                      type="text"
                      value={option.label2}
                      onChange={(e) => updateFabricOption(index, 'label2', e.target.value)}
                      className="w-full border border-gray-300 rounded-md px-2 py-1 text-sm"
                      placeholder="e.g. Women"
                      disabled={isLoading}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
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

export default AttireEditor;