import React, { useState } from 'react';

const WeddingFloorPlan = () => {
  const [hoveredTable, setHoveredTable] = useState(null);
  const [showGuestList, setShowGuestList] = useState(null);

  // Table data based on the arrangement
  const tables = {
    'VIP Table 1': {
      type: 'VIP',
      capacity: 4,
      filled: 4,
      shape: 'circle',
      position: { x: 250, y: 150 },
      guests: [
        { name: 'Chief Adebayo', hierarchy: 'VIP (Father)' },
        { name: 'Mrs. Adebayo', hierarchy: 'VIP (Mother)' },
        { name: 'Tunde Adebayo', hierarchy: 'General Guest' },
        { name: 'Bola Adebayo', hierarchy: 'General Guest' }
      ]
    },
    'VIP Table 2': {
      type: 'VIP',
      capacity: 4,
      filled: 4,
      shape: 'circle',
      position: { x: 450, y: 150 },
      guests: [
        { name: 'Governor Sanusi', hierarchy: 'VIP' },
        { name: 'Mrs. Sanusi', hierarchy: 'VIP' },
        { name: 'Amina Sanusi', hierarchy: 'Special Guest' },
        { name: 'Ibrahim Sanusi', hierarchy: 'Special Guest' }
      ]
    },
    'Accessibility Table': {
      type: 'Accessibility',
      capacity: 4,
      filled: 4,
      shape: 'circle',
      position: { x: 350, y: 280 },
      guests: [
        { name: 'Dr. Okonkwo', hierarchy: 'VIP', accessibility: true },
        { name: 'Mrs. Okonkwo', hierarchy: 'Special Guest' },
        { name: 'Mr. Ibrahim', hierarchy: 'Special Guest', accessibility: true },
        { name: 'Mrs. Ibrahim', hierarchy: 'Special Guest' }
      ]
    },
    'Standard Table 1': {
      type: 'Standard',
      capacity: 6,
      filled: 6,
      shape: 'circle',
      position: { x: 150, y: 350 },
      guests: [
        { name: 'Mr. Nnamdi', hierarchy: 'Special Guest' },
        { name: 'Mrs. Nnamdi', hierarchy: 'Special Guest' },
        { name: 'Chioma Nnamdi', hierarchy: 'General Guest' },
        { name: 'Emeka Nnamdi', hierarchy: 'General Guest' },
        { name: 'Uche Nnamdi', hierarchy: 'General Guest' },
        { name: 'Ngozi Nnamdi', hierarchy: 'General Guest' }
      ]
    },
    'Standard Table 2': {
      type: 'Standard',
      capacity: 6,
      filled: 6,
      shape: 'circle',
      position: { x: 350, y: 450 },
      guests: [
        { name: 'Mr. Johnson', hierarchy: 'General Guest' },
        { name: 'Mrs. Johnson', hierarchy: 'General Guest' },
        { name: 'Chief Eze', hierarchy: 'Special Guest' },
        { name: 'Mr. Chukwu', hierarchy: 'General Guest', accessibility: true },
        { name: 'Mrs. Okoli', hierarchy: 'General Guest', accessibility: true },
        { name: 'Mr. Adeleke', hierarchy: 'General Guest' }
      ]
    },
    'Standard Table 3': {
      type: 'Standard',
      capacity: 6,
      filled: 3,
      shape: 'circle',
      position: { x: 550, y: 350 },
      guests: [
        { name: 'Mr. Bakare', hierarchy: 'General Guest' },
        { name: 'Ms. Adeyemi', hierarchy: 'General Guest' },
        { name: 'Senator Okafor', hierarchy: 'VIP' }
      ]
    },
  };

  // Color scheme for table types
  const getTableColor = (type) => {
    switch (type) {
      case 'VIP': return '#f87171'; // Red
      case 'Accessibility': return '#60a5fa'; // Blue
      case 'Standard': return '#4ade80'; // Green
      default: return '#d1d5db'; // Gray
    }
  };

  const getTableSize = (capacity) => {
    return capacity * 8 + 20; // Scale table size based on capacity
  };

  // Toggle guest list visibility
  const toggleGuestList = (tableName) => {
    if (showGuestList === tableName) {
      setShowGuestList(null);
    } else {
      setShowGuestList(tableName);
    }
  };

  // Render guest list panel
  const GuestListPanel = ({ tableName }) => {
    const table = tables[tableName];
    if (!table) return null;

    return (
      <div className="absolute right-4 top-4 bg-white p-4 rounded-lg shadow-lg border border-gray-200 z-10 w-64">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-bold text-gray-800">{tableName}</h3>
          <button 
            className="text-gray-500 hover:text-gray-700"
            onClick={() => setShowGuestList(null)}
          >
            ✕
          </button>
        </div>
        <div className="text-sm text-gray-600 mb-2">
          {table.filled} of {table.capacity} seats filled
        </div>
        <ul className="text-sm space-y-2">
          {table.guests.map((guest, index) => (
            <li key={index} className="flex items-start">
              <div className="w-2 h-2 mt-1.5 mr-2 rounded-full bg-gray-400 flex-shrink-0"></div>
              <div>
                <div className="font-medium">{guest.name}</div>
                <div className="text-xs text-gray-500">{guest.hierarchy}</div>
                {guest.accessibility && (
                  <span className="inline-block bg-blue-100 text-blue-800 text-xs px-1.5 py-0.5 rounded mt-1">
                    Accessibility
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  // Legend component
  const Legend = () => (
    <div className="absolute left-4 top-4 bg-white p-3 rounded-lg shadow-md border border-gray-200">
      <h3 className="font-medium text-sm mb-2 text-gray-700">Legend</h3>
      <div className="space-y-1.5">
        <div className="flex items-center">
          <div className="w-4 h-4 rounded-full bg-red-400 mr-2"></div>
          <span className="text-xs">VIP Tables</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 rounded-full bg-blue-400 mr-2"></div>
          <span className="text-xs">Accessibility Table</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 rounded-full bg-green-400 mr-2"></div>
          <span className="text-xs">Standard Tables</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative w-full h-full bg-gray-50 overflow-hidden" style={{ minHeight: '600px' }}>
      {/* Main floor area */}
      <div className="absolute inset-0 bg-gray-100 m-4 rounded-xl shadow-inner border border-gray-200">
        {/* Stage/Head table area */}
        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-1/3 h-16 bg-gray-300 rounded-lg flex items-center justify-center">
          <span className="font-medium text-gray-700">Stage / Head Table</span>
        </div>
        
        {/* Dance floor */}
        <div className="absolute top-32 left-1/2 transform -translate-x-1/2 w-28 h-28 bg-yellow-100 rounded-full border-2 border-yellow-300 flex items-center justify-center">
          <span className="font-medium text-yellow-700 text-sm">Dance Floor</span>
        </div>
        
        {/* Entrance */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-6 flex items-center justify-center">
          <div className="w-16 h-1 bg-gray-400"></div>
          <span className="absolute -top-6 text-xs text-gray-500">Entrance</span>
        </div>
        
        {/* Tables */}
        {Object.entries(tables).map(([tableName, table]) => {
          const { position, type, capacity, filled, shape } = table;
          const size = getTableSize(capacity);
          const color = getTableColor(type);
          const isHovered = hoveredTable === tableName;
          
          return (
            <div key={tableName}>
              {/* Table */}
              <div 
                className={`absolute rounded-full flex items-center justify-center transition-all cursor-pointer ${isHovered ? 'ring-2 ring-offset-2 ring-gray-400' : ''}`}
                style={{
                  left: position.x,
                  top: position.y,
                  width: size,
                  height: size,
                  backgroundColor: color,
                  transform: 'translate(-50%, -50%)'
                }}
                onMouseEnter={() => setHoveredTable(tableName)}
                onMouseLeave={() => setHoveredTable(null)}
                onClick={() => toggleGuestList(tableName)}
              >
                <div className="absolute inset-2 rounded-full bg-white opacity-60"></div>
                <div className="relative z-10 text-xs font-medium text-center">
                  <div>{tableName}</div>
                  <div className="opacity-75">{filled}/{capacity}</div>
                </div>
              </div>
              
              {/* Seats */}
              {Array.from({ length: capacity }).map((_, index) => {
                const angle = (index / capacity) * 2 * Math.PI;
                const seatSize = 8;
                const distance = size / 2 + 10;
                const seatX = position.x + Math.cos(angle) * distance;
                const seatY = position.y + Math.sin(angle) * distance;
                const isFilled = index < filled;
                
                return (
                  <div
                    key={`${tableName}-seat-${index}`}
                    className={`absolute rounded-full ${isFilled ? 'bg-gray-600' : 'bg-gray-300'}`}
                    style={{
                      left: seatX,
                      top: seatY,
                      width: seatSize,
                      height: seatSize,
                      transform: 'translate(-50%, -50%)'
                    }}
                  />
                );
              })}
            </div>
          );
        })}
      </div>
      
      {/* Guest list popup */}
      {showGuestList && <GuestListPanel tableName={showGuestList} />}
      
      {/* Legend */}
      <Legend />
      
      {/* Instructions */}
      <div className="absolute right-4 bottom-4 bg-white p-3 rounded-lg shadow-md border border-gray-200 text-xs text-gray-600">
        Click on any table to see assigned guests
      </div>
    </div>
  );
};

export default WeddingFloorPlan;