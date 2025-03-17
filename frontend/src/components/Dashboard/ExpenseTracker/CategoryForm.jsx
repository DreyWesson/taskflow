// components/CategoryForm.jsx
import React, { useState } from 'react';
import { X } from 'lucide-react';

const defaultColors = [
  '#3b82f6', '#10b981', '#8b5cf6', '#ef4444', '#f59e0b', '#06b6d4',
  '#ec4899', '#64748b', '#84cc16', '#6366f1', '#0ea5e9', '#14b8a6',
  '#a855f7', '#f43f5e', '#eab308', '#22d3ee'
];

const CategoryForm = ({ onClose, onSave }) => {
  const [formData, setFormData] = useState({ name: '', color: defaultColors[0] });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      name: e.target.value
    });
  };

  const handleColorSelect = (color) => {
    setFormData({
      ...formData,
      color
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name) {
      alert('Please enter a category name');
      return;
    }
    
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium">Add New Category</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category Name</label>
            <input
              type="text"
              className="w-full p-2 border rounded"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Color</label>
            <div className="flex flex-wrap gap-2">
              {defaultColors.map((color, index) => (
                <div 
                  key={index}
                  onClick={() => handleColorSelect(color)}
                  className={`w-8 h-8 rounded-full cursor-pointer ${formData.color === color ? 'ring-2 ring-offset-2 ring-gray-500' : ''}`}
                  style={{backgroundColor: color}}
                />
              ))}
            </div>
          </div>
          
          <div className="flex justify-end space-x-2 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="py-2 px-4 border border-gray-300 rounded text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="py-2 px-4 bg-blue-500 text-white rounded text-sm"
            >
              Add Category
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CategoryForm;