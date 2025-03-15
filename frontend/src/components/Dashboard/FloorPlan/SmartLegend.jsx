
// src/components/WeddingFloorPlan/SmartLegend.jsx
import React from 'react';

const SmartLegend = ({ viewMode }) => {
  let legendItems = [];
  
  if (viewMode === 'default') {
    legendItems = [
      { color: 'rgb(248, 113, 113)', label: 'VIP Tables' },
      { color: 'rgb(96, 165, 250)', label: 'Accessibility Table' },
      { color: 'rgb(74, 222, 128)', label: 'Standard Tables' },
    ];
  } else if (viewMode === 'heatmap') {
    legendItems = [
      { color: 'rgb(34, 197, 94)', label: 'High Satisfaction (95-100%)' },
      { color: 'rgb(250, 204, 21)', label: 'Medium Satisfaction (85-94%)' },
      { color: 'rgb(249, 115, 22)', label: 'Low Satisfaction (75-84%)' },
      { color: 'rgb(239, 68, 68)', label: 'Poor Satisfaction (<75%)' },
    ];
  } else if (viewMode === 'groups') {
    legendItems = [
      { color: 'rgb(244, 114, 182)', label: 'Bride Side' },
      { color: 'rgb(59, 130, 246)', label: 'Groom Side' },
      { color: 'rgb(168, 162, 158)', label: 'Mixed Sides' },
    ];
  }
  
  return (
    <div className="absolute right-4 top-20 bg-white p-3 rounded-lg shadow-md border border-gray-200">
      <h3 className="font-medium text-sm mb-2 text-gray-700">
        {viewMode === 'default' ? 'Table Types' : 
         viewMode === 'heatmap' ? 'Satisfaction Levels' : 'Guest Groups'}
      </h3>
      <div className="space-y-1.5">
        {legendItems.map((item, index) => (
          <div key={index} className="flex items-center">
            <div className="w-4 h-4 rounded-full mr-2" style={{ backgroundColor: item.color }}></div>
            <span className="text-xs text-gray-600">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SmartLegend;