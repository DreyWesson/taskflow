import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { initialFilledTables } from './seed';

const EnhancedWeddingFloorPlan = () => {
  const [selectedTable, setSelectedTable] = useState(null);
  const [showDetailsPanel, setShowDetailsPanel] = useState(false);
  const [viewMode, setViewMode] = useState('default'); // 'default', 'heatmap', 'groups'
  const [draggingTable, setDraggingTable] = useState(null);
  const [tablePositions, setTablePositions] = useState({});
  const [zoomLevel, setZoomLevel] = useState(1);
  const [showOptimizationTips, setShowOptimizationTips] = useState(false);



  const [tables, setTables] = useState(initialFilledTables);

  // Initialize table positions
  useEffect(() => {
    const positions = {};
    Object.entries(tables).forEach(([tableName, table]) => {
      positions[tableName] = table.position;
    });
    setTablePositions(positions);
  }, []);

  // Color scheme for table types
  const getTableColor = (type, mode) => {
    if (mode === 'default') {
      switch (type) {
        case 'VIP': return 'rgb(248, 113, 113)'; // Red
        case 'Accessibility': return 'rgb(96, 165, 250)'; // Blue
        case 'Standard': return 'rgb(74, 222, 128)'; // Green
        default: return 'rgb(209, 213, 219)'; // Gray
      }
    } else if (mode === 'heatmap') {
      // In heatmap mode, color is based on satisfaction
      return (satisfaction) => {
        if (satisfaction >= 95) return 'rgb(34, 197, 94)'; // Green
        if (satisfaction >= 85) return 'rgb(250, 204, 21)'; // Yellow
        if (satisfaction >= 75) return 'rgb(249, 115, 22)'; // Orange
        return 'rgb(239, 68, 68)'; // Red
      };
    } else {
      // Group mode - color by bride/groom side
      return (side) => {
        if (side === 'Bride') return 'rgb(244, 114, 182)'; // Pink
        if (side === 'Groom') return 'rgb(59, 130, 246)'; // Blue
        return 'rgb(168, 162, 158)'; // Gray
      };
    }
  };

  const getTableSize = (capacity) => {
    return capacity * 8 + 20; // Scale table size based on capacity
  };

  // Handle drag start
  const handleDragStart = (tableName) => {
    setDraggingTable(tableName);
  };

  // Handle drag end
  const handleDragEnd = (tableName, newPosition) => {
    setDraggingTable(null);
    setTablePositions(prev => ({
      ...prev,
      [tableName]: newPosition
    }));
  };

  // Get table satisfaction score
  const getTableSatisfaction = (tableName) => {
    return tables[tableName]?.satisfaction || 0;
  };

  // Get dominant side of a table
  const getTableDominantSide = (tableName) => {
    const table = tables[tableName];
    if (!table) return 'Mixed';
    
    const brideCount = table.guests.filter(guest => guest.side === 'Bride').length;
    const groomCount = table.guests.filter(guest => guest.side === 'Groom').length;
    
    if (brideCount > groomCount) return 'Bride';
    if (groomCount > brideCount) return 'Groom';
    return 'Mixed';
  };

  // Get optimization tips
  const getOptimizationTips = () => {
    const tips = [];
    
    // Check Standard Table 3 with low occupancy
    if (tables['Standard Table 3'].filled < tables['Standard Table 3'].capacity * 0.75) {
      tips.push({
        severity: 'warning',
        message: 'Standard Table 3 is only half occupied. Consider adding more guests.',
        action: 'Fill'
      });
    }
    
    // Check for VIPs at non-VIP tables
    const standardTables = Object.entries(tables).filter(([name]) => name.includes('Standard'));
    for (const [tableName, table] of standardTables) {
      const vipGuests = table.guests.filter(guest => guest.hierarchy.includes('VIP'));
      if (vipGuests.length > 0) {
        tips.push({
          severity: 'info',
          message: `${tableName} has VIP guests (${vipGuests.map(g => g.name).join(', ')}). Consider moving to VIP tables if space becomes available.`,
          action: 'Review'
        });
      }
    }
    
    // Check for accessibility needs not at accessibility tables
    const nonAccessibilityTables = Object.entries(tables).filter(([name]) => !name.includes('Accessibility'));
    for (const [tableName, table] of nonAccessibilityTables) {
      const guestsWithAccessibilityNeeds = table.guests.filter(guest => guest.accessibility);
      if (guestsWithAccessibilityNeeds.length > 0) {
        tips.push({
          severity: 'medium',
          message: `${tableName} has guests with accessibility needs (${guestsWithAccessibilityNeeds.map(g => g.name).join(', ')}). Monitor if they need accommodation.`,
          action: 'Monitor'
        });
      }
    }
    
    return tips;
  };

  // Main details panel component
  const DetailsPanel = () => {
    if (!selectedTable) return null;
    const table = tables[selectedTable];
    if (!table) return null;

    return (
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 50 }}
        className="absolute right-4 top-4 bg-white p-5 rounded-xl shadow-lg border border-gray-200 z-10 w-80"
      >
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-lg font-bold text-gray-800">{selectedTable}</h3>
          <button 
            className="text-gray-500 hover:text-gray-700 transition-colors"
            onClick={() => {
              setSelectedTable(null);
              setShowDetailsPanel(false);
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
        
        <div className="flex items-center gap-3 mb-3">
          <div className={`w-4 h-4 rounded-full`} style={{ backgroundColor: getTableColor(table.type, 'default') }}></div>
          <span className="text-sm font-medium text-gray-700">{table.type} Table</span>
          <div className="flex-1"></div>
          <div className="text-sm text-gray-600">
            <span className="font-semibold">{table.filled}</span>/{table.capacity} seats
          </div>
        </div>
        
        <div className="mb-4">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-medium text-gray-500">Satisfaction Score</span>
            <span className={`text-xs font-medium ${
              table.satisfaction >= 90 ? 'text-green-600' : 
              table.satisfaction >= 80 ? 'text-yellow-600' : 'text-red-600'
            }`}>
              {table.satisfaction}%
            </span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full ${
                table.satisfaction >= 90 ? 'bg-green-500' : 
                table.satisfaction >= 80 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{ width: `${table.satisfaction}%` }}
            ></div>
          </div>
        </div>
        
        <div className="mb-2">
          <h4 className="font-medium text-sm text-gray-700 mb-1">Guest Breakdown</h4>
          <div className="flex gap-2 text-xs mb-2">
            <span className="inline-block px-2 py-1 rounded-full bg-blue-100 text-blue-800">{table.guests.filter(g => g.side === 'Groom').length} Groom</span>
            <span className="inline-block px-2 py-1 rounded-full bg-pink-100 text-pink-800">{table.guests.filter(g => g.side === 'Bride').length} Bride</span>
            <span className="inline-block px-2 py-1 rounded-full bg-purple-100 text-purple-800">
              {table.guests.filter(g => g.hierarchy.includes('VIP')).length} VIP
            </span>
            {table.guests.some(g => g.accessibility) && (
              <span className="inline-block px-2 py-1 rounded-full bg-indigo-100 text-indigo-800">♿ Needs</span>
            )}
          </div>
        </div>
        
        <div className="border-t border-gray-100 pt-3">
          <h4 className="font-medium text-sm text-gray-700 mb-2">Assigned Guests</h4>
          <ul className="space-y-3 max-h-60 overflow-y-auto pr-2">
            {table.guests.map((guest, index) => (
              <li key={index} className="flex items-start">
                <div 
                  className="w-2 h-2 mt-1.5 mr-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: guest.side === 'Bride' ? 'rgb(244, 114, 182)' : 'rgb(59, 130, 246)' }}
                ></div>
                <div className="flex-1">
                  <div className="font-medium text-sm">{guest.name}</div>
                  <div className="flex flex-wrap gap-1 mt-1">
                    <span className="text-xs px-1.5 py-0.5 bg-gray-100 text-gray-700 rounded">
                      {guest.hierarchy}
                    </span>
                    <span className="text-xs px-1.5 py-0.5 rounded"
                      style={{ backgroundColor: guest.side === 'Bride' ? 'rgb(252, 231, 243)' : 'rgb(219, 234, 254)', color: guest.side === 'Bride' ? 'rgb(157, 23, 77)' : 'rgb(29, 78, 216)' }}
                    >
                      {guest.side}
                    </span>
                    {guest.accessibility && (
                      <span className="text-xs px-1.5 py-0.5 bg-blue-100 text-blue-800 rounded">
                        Accessibility
                      </span>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    );
  };

  // Optimization Tips Panel
  const OptimizationTipsPanel = () => {
    const tips = getOptimizationTips();
    
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        className="absolute left-4 bottom-4 bg-white p-4 rounded-xl shadow-lg border border-gray-200 z-10 w-80"
      >
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-bold text-gray-800 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            Optimization Tips
          </h3>
          <button 
            className="text-gray-500 hover:text-gray-700"
            onClick={() => setShowOptimizationTips(false)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
        
        {tips.length === 0 ? (
          <p className="text-sm text-gray-600">No optimization suggestions at this time.</p>
        ) : (
          <ul className="space-y-2 max-h-40 overflow-y-auto pr-1">
            {tips.map((tip, index) => (
              <li key={index} className="text-xs p-2 rounded bg-gray-50 border border-gray-100">
                <div className="flex items-start gap-2">
                  <div className={`mt-0.5 w-2 h-2 rounded-full flex-shrink-0 ${
                    tip.severity === 'warning' ? 'bg-amber-500' :
                    tip.severity === 'medium' ? 'bg-orange-500' : 'bg-blue-500'
                  }`}></div>
                  <div>
                    <p className="text-gray-700">{tip.message}</p>
                    <div className="mt-1">
                      <span className={`inline-block px-1.5 py-0.5 rounded text-xs font-medium ${
                        tip.action === 'Fill' ? 'bg-green-100 text-green-800' :
                        tip.action === 'Monitor' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {tip.action}
                      </span>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </motion.div>
    );
  };

  // Mode selector component
  const ViewModeSelector = () => (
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

  // Zoom controls
  const ZoomControls = () => (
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

  // Action buttons
  const ActionButtons = () => (
    <div className="absolute right-4 bottom-4 flex gap-2">
      <button 
        className="px-3 py-2 bg-white rounded-lg shadow text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors border border-gray-200 flex items-center"
        onClick={() => setShowOptimizationTips(!showOptimizationTips)}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
        </svg>
        Optimization Tips
      </button>
      <button 
        className="px-3 py-2 bg-white rounded-lg shadow text-sm font-medium text-blue-600 hover:bg-blue-50 transition-colors border border-blue-200 flex items-center"
        onClick={() => window.print()}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5 4v3H4a2 2 0 00-2 2v3a2 2 0 002 2h1v2a2 2 0 002 2h6a2 2 0 002-2v-2h1a2 2 0 002-2V9a2 2 0 00-2-2h-1V4a2 2 0 00-2-2H7a2 2 0 00-2 2zm8 0H7v3h6V4zm0 8H7v4h6v-4z" clipRule="evenodd" />
        </svg>
        Print Layout
      </button>
    </div>
  );

  // Status bar component
// Status bar component (continuation)
const StatusBar = () => {
    const totalGuests = Object.values(tables).reduce((total, table) => total + table.filled, 0);
    const totalCapacity = Object.values(tables).reduce((total, table) => total + table.capacity, 0);
    const utilization = Math.round((totalGuests / totalCapacity) * 100);
    
    return (
      <div className="absolute left-1/2 top-4 transform -translate-x-1/2 bg-white px-4 py-2 rounded-full shadow-md border border-gray-200 flex items-center gap-3 text-xs text-gray-600">
        <div className="flex items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-500" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
          </svg>
          <span className="font-medium text-gray-700">{totalGuests}</span> guests
        </div>
        <div className="h-3 border-l border-gray-300"></div>
        <div className="flex items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
            <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
          </svg>
          <span className="font-medium text-gray-700">{Object.keys(tables).length}</span> tables
        </div>
        <div className="h-3 border-l border-gray-300"></div>
        <div className="flex items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-500" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <span className="font-medium text-gray-700">{utilization}%</span> utilization
        </div>
      </div>
    );
  };

  // Smart legend component that changes based on view mode
  const SmartLegend = () => {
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

  return (
    <div className="relative w-full h-full bg-gray-50 overflow-hidden" style={{ minHeight: '600px' }}>
      {/* Main floor area with zoom */}
      <div 
        className="absolute inset-0 bg-gray-100 m-4 rounded-xl shadow-inner border border-gray-200 overflow-hidden"
        style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'center center' }}
      >
        {/* Stage/Head table area */}
        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-1/3 h-16 bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-100 rounded-lg flex items-center justify-center shadow-sm border border-indigo-200">
          <span className="font-medium text-indigo-700">Stage / Head Table</span>
        </div>
        
        {/* Dance floor */}
        <div className="absolute top-32 left-1/2 transform -translate-x-1/2 w-28 h-28 rounded-full border-4 border-yellow-200 flex items-center justify-center" style={{ background: 'radial-gradient(circle, rgba(254,249,195,1) 0%, rgba(254,240,138,1) 100%)' }}>
          <div className="absolute inset-0 rounded-full" style={{ background: 'repeating-radial-gradient(circle, transparent, transparent 5px, rgba(250,204,21,0.2) 5px, rgba(250,204,21,0.2) 10px)' }}></div>
          <span className="font-medium text-yellow-700 text-sm relative z-10">Dance Floor</span>
        </div>
        
        {/* Entrance */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-10 flex flex-col items-center justify-end">
          <span className="text-xs text-gray-500 mb-1">Entrance</span>
          <div className="w-24 h-1.5 bg-gray-400 rounded-t-lg"></div>
        </div>
        
        {/* Tables */}
        {Object.entries(tables).map(([tableName, table]) => {
          const { position, type, capacity, filled, shape, guests } = table;
          const size = getTableSize(capacity);
          
          // Determine table color based on view mode
          let tableColor;
          if (viewMode === 'default') {
            tableColor = getTableColor(type, 'default');
          } else if (viewMode === 'heatmap') {
            tableColor = getTableColor(type, 'heatmap')(table.satisfaction);
          } else { // groups mode
            const dominantSide = getTableDominantSide(tableName);
            tableColor = getTableColor(type, 'groups')(dominantSide);
          }
          
          // Calculate table position, updating with any manual repositioning
          const tablePos = tablePositions[tableName] || position;
          
          return (
            <motion.div 
              key={tableName}
              initial={false}
              animate={{
                x: tablePos.x,
                y: tablePos.y,
                scale: selectedTable === tableName ? 1.05 : 1
              }}
              transition={{ 
                type: "spring", 
                stiffness: 300, 
                damping: 20 
              }}
              drag={viewMode === 'default'}
              dragConstraints={{ left: 50, right: 650, top: 100, bottom: 500 }}
              dragElastic={0.1}
              onDragStart={() => handleDragStart(tableName)}
              onDragEnd={(_, info) => {
                handleDragEnd(tableName, {
                  x: tablePos.x + info.offset.x,
                  y: tablePos.y + info.offset.y
                });
              }}
              className="absolute"
              style={{
                left: 0,
                top: 0,
                width: size,
                height: size,
                cursor: viewMode === 'default' ? 'grab' : 'pointer',
                zIndex: selectedTable === tableName ? 10 : 1
              }}
              onClick={() => {
                setSelectedTable(tableName);
                setShowDetailsPanel(true);
              }}
            >
              {/* Table background with shine effect */}
              <div 
                className={`absolute inset-0 rounded-full shadow-md transition-colors duration-300 ${selectedTable === tableName ? 'ring-2 ring-offset-2 ring-blue-400' : ''}`}
                style={{ backgroundColor: tableColor }}
              >
                <div className="absolute inset-2 rounded-full bg-white opacity-60"></div>
                {/* Decorative shine effect */}
                <div className="absolute top-1/4 left-1/4 w-1/4 h-1/4 rounded-full bg-white opacity-30 blur-sm"></div>
              </div>
              
              {/* Table content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xs font-semibold text-center text-gray-700">{tableName}</span>
                
                {/* Utilization indicator */}
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-xs font-medium text-gray-600">{filled}</span>
                  <div className="w-8 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gray-500 rounded-full"
                      style={{ width: `${(filled / capacity) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-xs font-medium text-gray-600">{capacity}</span>
                </div>
                
                {/* Additional indicators based on view mode */}
                {viewMode === 'heatmap' && (
                  <span className="mt-1 text-[10px] font-medium" style={{
                    color: table.satisfaction >= 90 ? 'rgb(21, 128, 61)' : 
                           table.satisfaction >= 80 ? 'rgb(161, 98, 7)' : 'rgb(185, 28, 28)'
                  }}>
                    {table.satisfaction}%
                  </span>
                )}
                
                {viewMode === 'groups' && (
                  <div className="mt-1 flex gap-0.5">
                    <span className="w-2 h-2 rounded-full bg-pink-400" style={{ 
                      opacity: guests.filter(g => g.side === 'Bride').length / capacity 
                    }}></span>
                    <span className="w-2 h-2 rounded-full bg-blue-400" style={{ 
                      opacity: guests.filter(g => g.side === 'Groom').length / capacity 
                    }}></span>
                  </div>
                )}
              </div>
              
              {/* Seats */}
              {Array.from({ length: capacity }).map((_, index) => {
                const angle = (index / capacity) * 2 * Math.PI;
                const seatSize = 8;
                const distance = size / 2 + 8;
                const seatX = Math.cos(angle) * distance;
                const seatY = Math.sin(angle) * distance;
                const isFilled = index < filled;
                
                return (
                  <motion.div
                    key={`${tableName}-seat-${index}`}
                    className={`absolute rounded-full ${isFilled ? 'bg-gray-700' : 'bg-gray-300'}`}
                    style={{
                      width: seatSize,
                      height: seatSize,
                      x: seatX,
                      y: seatY,
                      transform: 'translate(-50%, -50%)'
                    }}
                    initial={{ scale: 0.8 }}
                    animate={{ scale: isFilled ? 1 : 0.8 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  />
                );
              })}
            </motion.div>
          );
        })}
      </div>
      
      {/* UI Controls and Info Panels */}
      <ViewModeSelector />
      <ZoomControls />
      <StatusBar />
      <SmartLegend />
      <ActionButtons />
      
      {/* Interactive Panels with Animations */}
      <AnimatePresence>
        {showDetailsPanel && selectedTable && <DetailsPanel />}
        {showOptimizationTips && <OptimizationTipsPanel />}
      </AnimatePresence>
    </div>
  );
};

export default EnhancedWeddingFloorPlan;