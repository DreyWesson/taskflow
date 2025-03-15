// src/components/WeddingFloorPlan/ViewModeSelector.jsx
import React from 'react';

const ViewModeSelector = ({ viewMode, setViewMode }) => (
  <div className="absolute left-4 top-4 bg-white p-2 rounded-xl shadow-md border border-gray-200 flex gap-1">
    <button 
      className={`px-3 py-1.5 text-xs rounded-lg transition-colors ${viewMode === 'default' ? 'bg-blue-100 text-blue-800' : 'text-gray-600 hover:bg-gray-50'}`}
      onClick={() => setViewMode('default')}
    >
      Default
    </button>
    <button 
      className={`px-3 py-1.5 text-xs rounded-lg transition-colors ${viewMode === 'heatmap' ? 'bg-blue-100 text-blue-800' : 'text-gray-600 hover:bg-gray-50'}`}
      onClick={() => setViewMode('heatmap')}
    >
      Satisfaction
    </button>
    <button 
      className={`px-3 py-1.5 text-xs rounded-lg transition-colors ${viewMode === 'groups' ? 'bg-blue-100 text-blue-800' : 'text-gray-600 hover:bg-gray-50'}`}
      onClick={() => setViewMode('groups')}
    >
      Sides
    </button>
  </div>
);

export default ViewModeSelector;






