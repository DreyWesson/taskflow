// src/components/WeddingFloorPlan/ZoomControls.jsx
import React from 'react';

const ZoomControls = ({ zoomLevel, setZoomLevel }) => (
  <div className="absolute left-4 top-20 bg-white p-1.5 rounded-lg shadow-md border border-gray-200 flex flex-col gap-1">
    <button 
      className="p-1 text-gray-600 hover:bg-gray-50 rounded"
      onClick={() => setZoomLevel(prev => Math.min(prev + 0.1, 1.5))}
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
      </svg>
    </button>
    <button 
      className="p-1 text-gray-600 hover:bg-gray-50 rounded"
      onClick={() => setZoomLevel(1)}
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
      </svg>
    </button>
    <button 
      className="p-1 text-gray-600 hover:bg-gray-50 rounded"
      onClick={() => setZoomLevel(prev => Math.max(prev - 0.1, 0.5))}
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
      </svg>
    </button>
  </div>
);

export default ZoomControls;