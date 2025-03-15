// // // src/components/WeddingFloorPlan/EnhancedWeddingFloorPlan.jsx
// // import React, { useState, useEffect } from 'react';
// // import { AnimatePresence } from 'framer-motion';
// // import { initialFilledTables } from '../EventSeating/seed';
// // import TableComponent from './TableComponent';
// // import DetailsPanel from './DetailsPanel';
// // import OptimizationTipsPanel from './OptimizationTipsPanel';
// // import ViewModeSelector from './ViewModeSelector';
// // import ZoomControls from './ZoomControls';
// // import StatusBar from './StatusBar';
// // import SmartLegend from './SmartLegend';
// // import ActionButtons from './ActionButtons';
// // import { getTableColor, getTableDominantSide, getTableSize } from './utils';

// // const EnhancedWeddingFloorPlan = () => {
// //   const [selectedTable, setSelectedTable] = useState(null);
// //   const [showDetailsPanel, setShowDetailsPanel] = useState(false);
// //   const [viewMode, setViewMode] = useState('default'); // 'default', 'heatmap', 'groups'
// //   const [draggingTable, setDraggingTable] = useState(null);
// //   const [tablePositions, setTablePositions] = useState({});
// //   const [zoomLevel, setZoomLevel] = useState(1);
// //   const [showOptimizationTips, setShowOptimizationTips] = useState(false);
// //   const [tables, setTables] = useState(initialFilledTables);

// //   // Load saved table positions from localStorage on init
// //   useEffect(() => {
// //     const savedPositions = localStorage.getItem('tablePositions');
// //     if (savedPositions) {
// //       setTablePositions(JSON.parse(savedPositions));
// //     } else {
// //       // Initialize with default positions
// //       const positions = {};
// //       Object.entries(tables).forEach(([tableName, table]) => {
// //         positions[tableName] = table.position;
// //       });
// //       setTablePositions(positions);
// //     }
// //   }, []);

// //   // Save positions to localStorage when they change
// //   useEffect(() => {
// //     if (Object.keys(tablePositions).length > 0) {
// //       localStorage.setItem('tablePositions', JSON.stringify(tablePositions));
// //     }
// //   }, [tablePositions]);

// //   // Handle drag start
// //   const handleDragStart = (tableName) => {
// //     setDraggingTable(tableName);
// //   };

// //   // Handle drag end
// //   const handleDragEnd = (tableName, newPosition) => {
// //     setDraggingTable(null);
// //     setTablePositions(prev => ({
// //       ...prev,
// //       [tableName]: newPosition
// //     }));
// //   };

// //   // Reset positions to default
// //   const resetPositions = () => {
// //     const defaultPositions = {};
// //     Object.entries(tables).forEach(([tableName, table]) => {
// //       defaultPositions[tableName] = table.position;
// //     });
// //     setTablePositions(defaultPositions);
// //     localStorage.setItem('tablePositions', JSON.stringify(defaultPositions));
// //   };

// //   // Get optimization tips
// //   const getOptimizationTips = () => {
// //     const tips = [];
    
// //     // Check Standard Table 3 with low occupancy
// //     if (tables['Standard Table 3'].filled < tables['Standard Table 3'].capacity * 0.75) {
// //       tips.push({
// //         severity: 'warning',
// //         message: 'Standard Table 3 is only half occupied. Consider adding more guests.',
// //         action: 'Fill'
// //       });
// //     }
    
// //     // Check for VIPs at non-VIP tables
// //     const standardTables = Object.entries(tables).filter(([name]) => name.includes('Standard'));
// //     for (const [tableName, table] of standardTables) {
// //       const vipGuests = table.guests.filter(guest => guest.hierarchy.includes('VIP'));
// //       if (vipGuests.length > 0) {
// //         tips.push({
// //           severity: 'info',
// //           message: `${tableName} has VIP guests (${vipGuests.map(g => g.name).join(', ')}). Consider moving to VIP tables if space becomes available.`,
// //           action: 'Review'
// //         });
// //       }
// //     }
    
// //     // Check for accessibility needs not at accessibility tables
// //     const nonAccessibilityTables = Object.entries(tables).filter(([name]) => !name.includes('Accessibility'));
// //     for (const [tableName, table] of nonAccessibilityTables) {
// //       const guestsWithAccessibilityNeeds = table.guests.filter(guest => guest.accessibility);
// //       if (guestsWithAccessibilityNeeds.length > 0) {
// //         tips.push({
// //           severity: 'medium',
// //           message: `${tableName} has guests with accessibility needs (${guestsWithAccessibilityNeeds.map(g => g.name).join(', ')}). Monitor if they need accommodation.`,
// //           action: 'Monitor'
// //         });
// //       }
// //     }
    
// //     return tips;
// //   };
// // // Add this at the top of EnhancedWeddingFloorPlan.jsx, just before returning JSX
// // useEffect(() => {
// //     console.log("EnhancedWeddingFloorPlan - tables:", tables);
// //     // Check if any tables are undefined or have missing properties
// //     Object.entries(tables).forEach(([tableName, table]) => {
// //       if (!table) {
// //         console.error(`Table ${tableName} is undefined`);
// //       } else if (table.capacity === undefined) {
// //         console.error(`Table ${tableName} is missing capacity property`, table);
// //       } else if (table.filled === undefined) {
// //         console.error(`Table ${tableName} is missing filled property`, table);
// //       }
// //     });
// //   }, [tables]);
// //   return (
// //     <div className="relative w-full h-full bg-gray-50 overflow-hidden" style={{ minHeight: '600px' }}>
// //       {/* Main floor area with zoom */}
// //       <div 
// //         className="absolute inset-0 bg-gray-100 m-4 rounded-xl shadow-inner border border-gray-200 overflow-hidden"
// //         style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'center center' }}
// //       >
// //         {/* Stage/Head table area */}
// //         <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-1/3 h-16 bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-100 rounded-lg flex items-center justify-center shadow-sm border border-indigo-200">
// //           <span className="font-medium text-indigo-700">Stage / Head Table</span>
// //         </div>
        
// //         {/* Dance floor */}
// //         <div className="absolute top-32 left-1/2 transform -translate-x-1/2 w-28 h-28 rounded-full border-4 border-yellow-200 flex items-center justify-center" style={{ background: 'radial-gradient(circle, rgba(254,249,195,1) 0%, rgba(254,240,138,1) 100%)' }}>
// //           <div className="absolute inset-0 rounded-full" style={{ background: 'repeating-radial-gradient(circle, transparent, transparent 5px, rgba(250,204,21,0.2) 5px, rgba(250,204,21,0.2) 10px)' }}></div>
// //           <span className="font-medium text-yellow-700 text-sm relative z-10">Dance Floor</span>
// //         </div>
        
// //         {/* Entrance */}
// //         <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-10 flex flex-col items-center justify-end">
// //           <span className="text-xs text-gray-500 mb-1">Entrance</span>
// //           <div className="w-24 h-1.5 bg-gray-400 rounded-t-lg"></div>
// //         </div>
        
// //         {/* Tables */}
// //         {Object.entries(tables).map(([tableName, table]) => {
// //           const tablePos = tablePositions[tableName] || table.position;
          
// //           return (
// //             <TableComponent 
// //               key={tableName}
// //               tableName={tableName}
// //               table={table}
// //               position={tablePos}
// //               viewMode={viewMode}
// //               selectedTable={selectedTable}
// //               getTableColor={getTableColor}
// //               getTableDominantSide={getTableDominantSide}
// //               getTableSize={getTableSize}
// //               isDraggable={viewMode === 'default'}
// //               onDragStart={() => handleDragStart(tableName)}
// //               onDragEnd={(_, info) => {
// //                 handleDragEnd(tableName, {
// //                   x: tablePos.x + info.offset.x,
// //                   y: tablePos.y + info.offset.y
// //                 });
// //               }}
// //               onClick={() => {
// //                 setSelectedTable(tableName);
// //                 setShowDetailsPanel(true);
// //               }}
// //               showName={false} // Per user request, hiding table names
// //             />
// //           );
// //         })}
// //       </div>
      
// //       {/* UI Controls and Info Panels */}
// //       <ViewModeSelector viewMode={viewMode} setViewMode={setViewMode} />
// //       <ZoomControls zoomLevel={zoomLevel} setZoomLevel={setZoomLevel} />
// //       <StatusBar tables={tables} />
// //       <SmartLegend viewMode={viewMode} getTableColor={getTableColor} />
// //       <ActionButtons 
// //         showOptimizationTips={showOptimizationTips} 
// //         setShowOptimizationTips={setShowOptimizationTips} 
// //         resetPositions={resetPositions}  // Added reset button
// //       />
      
// //       {/* Interactive Panels with Animations */}
// //       <AnimatePresence>
// //         {showDetailsPanel && selectedTable && (
// //           <DetailsPanel 
// //             tables={tables}
// //             selectedTable={selectedTable}
// //             getTableColor={getTableColor}
// //             onClose={() => {
// //               setSelectedTable(null);
// //               setShowDetailsPanel(false);
// //             }}
// //           />
// //         )}
// //         {showOptimizationTips && (
// //           <OptimizationTipsPanel 
// //             tips={getOptimizationTips()} 
// //             onClose={() => setShowOptimizationTips(false)} 
// //           />
// //         )}
// //       </AnimatePresence>
// //     </div>
// //   );
// // };

// // export default EnhancedWeddingFloorPlan;

// import React, { useState, useEffect } from 'react';
// import { AnimatePresence } from 'framer-motion';
// import { initialFilledTables } from '../EventSeating/seed';
// import TableComponent from './TableComponent';
// import DetailsPanel from './DetailsPanel';
// import OptimizationTipsPanel from './OptimizationTipsPanel';
// import ViewModeSelector from './ViewModeSelector';
// import ZoomControls from './ZoomControls';
// import StatusBar from './StatusBar';
// import SmartLegend from './SmartLegend';
// import ActionButtons from './ActionButtons';
// import { getTableColor, getTableDominantSide, getTableSize } from './utils';

// const EnhancedWeddingFloorPlan = () => {
//   const [selectedTable, setSelectedTable] = useState(null);
//   const [showDetailsPanel, setShowDetailsPanel] = useState(false);
//   const [viewMode, setViewMode] = useState('default'); // 'default', 'heatmap', 'groups'
//   const [draggingTable, setDraggingTable] = useState(null);
//   const [tablePositions, setTablePositions] = useState({});
//   const [zoomLevel, setZoomLevel] = useState(1);
//   const [showOptimizationTips, setShowOptimizationTips] = useState(false);
//   // This appears to be a dashboard object that contains tables and other data
//   const [dashboard, setDashboard] = useState({
//     tables: initialFilledTables,
//     venueLayouts: {},
//     savedLayouts: [],
//     metrics: {}
//   });

//   // Load saved table positions from localStorage on init
//   useEffect(() => {
//     const savedPositions = localStorage.getItem('tablePositions');
//     if (savedPositions) {
//       setTablePositions(JSON.parse(savedPositions));
//     } else {
//       // Initialize with default positions
//       const positions = {};
//       // Use dashboard.tables instead of tables
//       Object.entries(dashboard.tables).forEach(([tableName, table]) => {
//         positions[tableName] = table.position;
//       });
//       setTablePositions(positions);
//     }
//   }, []);

//   // Save positions to localStorage when they change
//   useEffect(() => {
//     if (Object.keys(tablePositions).length > 0) {
//       localStorage.setItem('tablePositions', JSON.stringify(tablePositions));
//     }
//   }, [tablePositions]);

//   // Handle drag start
//   const handleDragStart = (tableName) => {
//     setDraggingTable(tableName);
//   };

//   // Handle drag end
//   const handleDragEnd = (tableName, newPosition) => {
//     setDraggingTable(null);
//     setTablePositions(prev => ({
//       ...prev,
//       [tableName]: newPosition
//     }));
//   };

//   // Reset positions to default
//   const resetPositions = () => {
//     const defaultPositions = {};
//     // Use dashboard.tables instead of tables
//     Object.entries(dashboard.tables).forEach(([tableName, table]) => {
//       defaultPositions[tableName] = table.position;
//     });
//     setTablePositions(defaultPositions);
//     localStorage.setItem('tablePositions', JSON.stringify(defaultPositions));
//   };

//   // Get optimization tips
//   const getOptimizationTips = () => {
//     const tips = [];
//     // Use dashboard.tables instead of tables
//     const actualTables = dashboard.tables;
    
//     // Check Standard Table 3 with low occupancy
//     if (actualTables['Standard Table 3'].filled < actualTables['Standard Table 3'].capacity * 0.75) {
//       tips.push({
//         severity: 'warning',
//         message: 'Standard Table 3 is only half occupied. Consider adding more guests.',
//         action: 'Fill'
//       });
//     }
    
//     // Check for VIPs at non-VIP tables
//     const standardTables = Object.entries(actualTables).filter(([name]) => name.includes('Standard'));
//     for (const [tableName, table] of standardTables) {
//       const vipGuests = table.guests.filter(guest => guest.hierarchy.includes('VIP'));
//       if (vipGuests.length > 0) {
//         tips.push({
//           severity: 'info',
//           message: `${tableName} has VIP guests (${vipGuests.map(g => g.name).join(', ')}). Consider moving to VIP tables if space becomes available.`,
//           action: 'Review'
//         });
//       }
//     }
    
//     // Check for accessibility needs not at accessibility tables
//     const nonAccessibilityTables = Object.entries(actualTables).filter(([name]) => !name.includes('Accessibility'));
//     for (const [tableName, table] of nonAccessibilityTables) {
//       const guestsWithAccessibilityNeeds = table.guests.filter(guest => guest.accessibility);
//       if (guestsWithAccessibilityNeeds.length > 0) {
//         tips.push({
//           severity: 'medium',
//           message: `${tableName} has guests with accessibility needs (${guestsWithAccessibilityNeeds.map(g => g.name).join(', ')}). Monitor if they need accommodation.`,
//           action: 'Monitor'
//         });
//       }
//     }
    
//     return tips;
//   };

//   return (
//     <div className="relative w-full h-full bg-gray-50 overflow-hidden" style={{ minHeight: '600px' }}>
//       {/* Main floor area with zoom */}
//       <div 
//         className="absolute inset-0 bg-gray-100 m-4 rounded-xl shadow-inner border border-gray-200 overflow-hidden"
//         style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'center center' }}
//       >
//         {/* Stage/Head table area */}
//         <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-1/3 h-16 bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-100 rounded-lg flex items-center justify-center shadow-sm border border-indigo-200">
//           <span className="font-medium text-indigo-700">Stage / Head Table</span>
//         </div>
        
//         {/* Dance floor */}
//         <div className="absolute top-32 left-1/2 transform -translate-x-1/2 w-28 h-28 rounded-full border-4 border-yellow-200 flex items-center justify-center" style={{ background: 'radial-gradient(circle, rgba(254,249,195,1) 0%, rgba(254,240,138,1) 100%)' }}>
//           <div className="absolute inset-0 rounded-full" style={{ background: 'repeating-radial-gradient(circle, transparent, transparent 5px, rgba(250,204,21,0.2) 5px, rgba(250,204,21,0.2) 10px)' }}></div>
//           <span className="font-medium text-yellow-700 text-sm relative z-10">Dance Floor</span>
//         </div>
        
//         {/* Entrance */}
//         <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-10 flex flex-col items-center justify-end">
//           <span className="text-xs text-gray-500 mb-1">Entrance</span>
//           <div className="w-24 h-1.5 bg-gray-400 rounded-t-lg"></div>
//         </div>
        
//         {/* Tables - FIXED: Only render actual tables from dashboard.tables */}
//         {Object.entries(dashboard.tables).map(([tableName, table]) => {
//           const tablePos = tablePositions[tableName] || table.position;
          
//           return (
//             <TableComponent 
//               key={tableName}
//               tableName={tableName}
//               table={table}  // Pass the individual table, not the whole dashboard
//               position={tablePos}
//               viewMode={viewMode}
//               selectedTable={selectedTable}
//               getTableColor={getTableColor}
//               getTableDominantSide={getTableDominantSide}
//               getTableSize={getTableSize}
//               isDraggable={viewMode === 'default'}
//               onDragStart={() => handleDragStart(tableName)}
//               onDragEnd={(_, info) => {
//                 handleDragEnd(tableName, {
//                   x: tablePos.x + info.offset.x,
//                   y: tablePos.y + info.offset.y
//                 });
//               }}
//               onClick={() => {
//                 setSelectedTable(tableName);
//                 setShowDetailsPanel(true);
//               }}
//               showName={false} // Per user request, hiding table names
//             />
//           );
//         })}
//       </div>
      
//       {/* UI Controls and Info Panels */}
//       <ViewModeSelector viewMode={viewMode} setViewMode={setViewMode} />
//       <ZoomControls zoomLevel={zoomLevel} setZoomLevel={setZoomLevel} />
//       {/* FIXED: Pass only the tables object to StatusBar */}
//       <StatusBar tables={dashboard.tables} />
//       <SmartLegend viewMode={viewMode} getTableColor={getTableColor} />
//       <ActionButtons 
//         showOptimizationTips={showOptimizationTips} 
//         setShowOptimizationTips={setShowOptimizationTips} 
//         resetPositions={resetPositions}  // Added reset button
//       />
      
//       {/* Interactive Panels with Animations */}
//       <AnimatePresence>
//         {showDetailsPanel && selectedTable && (
//           <DetailsPanel 
//             tables={dashboard.tables}  // FIXED: Pass only the tables object
//             selectedTable={selectedTable}
//             getTableColor={getTableColor}
//             onClose={() => {
//               setSelectedTable(null);
//               setShowDetailsPanel(false);
//             }}
//           />
//         )}
//         {showOptimizationTips && (
//           <OptimizationTipsPanel 
//             tips={getOptimizationTips()} 
//             onClose={() => setShowOptimizationTips(false)} 
//           />
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default EnhancedWeddingFloorPlan;

import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { initialFilledTables } from '../EventSeating/seed';
import TableComponent from './TableComponent';
import DetailsPanel from './DetailsPanel';
import OptimizationTipsPanel from './OptimizationTipsPanel';
import ViewModeSelector from './ViewModeSelector';
import ZoomControls from './ZoomControls';
import StatusBar from './StatusBar';
import SmartLegend from './SmartLegend';
import ActionButtons from './ActionButtons';
import { getTableColor, getTableDominantSide, getTableSize } from './utils';

const EnhancedWeddingFloorPlan = () => {
  const [selectedTable, setSelectedTable] = useState(null);
  const [showDetailsPanel, setShowDetailsPanel] = useState(false);
  const [viewMode, setViewMode] = useState('default'); // 'default', 'heatmap', 'groups'
  const [draggingTable, setDraggingTable] = useState(null);
  const [tablePositions, setTablePositions] = useState({});
  const [zoomLevel, setZoomLevel] = useState(1);
  const [showOptimizationTips, setShowOptimizationTips] = useState(false);
  // Updated to use the full initialFilledTables structure
  const [dashboard, setDashboard] = useState(initialFilledTables);

  // Load saved table positions from localStorage on init
  useEffect(() => {
    const savedPositions = localStorage.getItem('tablePositions');
    if (savedPositions) {
      setTablePositions(JSON.parse(savedPositions));
    } else {
      // Initialize with default positions
      const positions = {};
      // Use dashboard.tables for tables
      Object.entries(dashboard.tables).forEach(([tableName, table]) => {
        positions[tableName] = table.position;
      });
      setTablePositions(positions);
    }
  }, []);

  // Save positions to localStorage when they change
  useEffect(() => {
    if (Object.keys(tablePositions).length > 0) {
      localStorage.setItem('tablePositions', JSON.stringify(tablePositions));
    }
  }, [tablePositions]);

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

  // Reset positions to default
  const resetPositions = () => {
    const defaultPositions = {};
    // Use dashboard.tables for tables
    Object.entries(dashboard.tables).forEach(([tableName, table]) => {
      defaultPositions[tableName] = table.position;
    });
    setTablePositions(defaultPositions);
    localStorage.setItem('tablePositions', JSON.stringify(defaultPositions));
  };

  // Get optimization tips
  const getOptimizationTips = () => {
    const tips = [];
    // Use dashboard.tables for tables
    const tables = dashboard.tables;
    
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
      const guestsWithAccessibilityNeeds = table.guests.filter(guest => guest.hasDisability);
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
        
        {/* Tables - Render from dashboard.tables */}
        {Object.entries(dashboard.tables).map(([tableName, table]) => {
          const tablePos = tablePositions[tableName] || table.position;
          
          return (
            <TableComponent 
              key={tableName}
              tableName={tableName}
              table={table}
              position={tablePos}
              viewMode={viewMode}
              selectedTable={selectedTable}
              getTableColor={getTableColor}
              getTableDominantSide={getTableDominantSide}
              getTableSize={getTableSize}
              isDraggable={viewMode === 'default'}
              onDragStart={() => handleDragStart(tableName)}
              onDragEnd={(_, info) => {
                handleDragEnd(tableName, {
                  x: tablePos.x + info.offset.x,
                  y: tablePos.y + info.offset.y
                });
              }}
              onClick={() => {
                setSelectedTable(tableName);
                setShowDetailsPanel(true);
              }}
              showName={false} // Per user request, hiding table names
            />
          );
        })}
      </div>
      
      {/* UI Controls and Info Panels */}
      <ViewModeSelector viewMode={viewMode} setViewMode={setViewMode} />
      <ZoomControls zoomLevel={zoomLevel} setZoomLevel={setZoomLevel} />
      <StatusBar tables={dashboard.tables} />
      <SmartLegend viewMode={viewMode} getTableColor={getTableColor} />
      <ActionButtons 
        showOptimizationTips={showOptimizationTips} 
        setShowOptimizationTips={setShowOptimizationTips} 
        resetPositions={resetPositions}
      />
      
      {/* Interactive Panels with Animations */}
      <AnimatePresence>
        {showDetailsPanel && selectedTable && (
          <DetailsPanel 
            tables={dashboard.tables}
            selectedTable={selectedTable}
            getTableColor={getTableColor}
            onClose={() => {
              setSelectedTable(null);
              setShowDetailsPanel(false);
            }}
          />
        )}
        {showOptimizationTips && (
          <OptimizationTipsPanel 
            tips={getOptimizationTips()} 
            onClose={() => setShowOptimizationTips(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default EnhancedWeddingFloorPlan;