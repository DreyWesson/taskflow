// // // // // // // src/components/WeddingFloorPlan/EnhancedWeddingFloorPlan.jsx
// // // // // // import React, { useState, useEffect } from 'react';
// // // // // // import { AnimatePresence } from 'framer-motion';
// // // // // // import { initialFilledTables } from '../EventSeating/seed';
// // // // // // import TableComponent from './TableComponent';
// // // // // // import DetailsPanel from './DetailsPanel';
// // // // // // import OptimizationTipsPanel from './OptimizationTipsPanel';
// // // // // // import ViewModeSelector from './ViewModeSelector';
// // // // // // import ZoomControls from './ZoomControls';
// // // // // // import StatusBar from './StatusBar';
// // // // // // import SmartLegend from './SmartLegend';
// // // // // // import ActionButtons from './ActionButtons';
// // // // // // import { getTableColor, getTableDominantSide, getTableSize } from './utils';

// // // // // // const EnhancedWeddingFloorPlan = () => {
// // // // // //   const [selectedTable, setSelectedTable] = useState(null);
// // // // // //   const [showDetailsPanel, setShowDetailsPanel] = useState(false);
// // // // // //   const [viewMode, setViewMode] = useState('default'); // 'default', 'heatmap', 'groups'
// // // // // //   const [draggingTable, setDraggingTable] = useState(null);
// // // // // //   const [tablePositions, setTablePositions] = useState({});
// // // // // //   const [zoomLevel, setZoomLevel] = useState(1);
// // // // // //   const [showOptimizationTips, setShowOptimizationTips] = useState(false);
// // // // // //   const [tables, setTables] = useState(initialFilledTables);

// // // // // //   // Load saved table positions from localStorage on init
// // // // // //   useEffect(() => {
// // // // // //     const savedPositions = localStorage.getItem('tablePositions');
// // // // // //     if (savedPositions) {
// // // // // //       setTablePositions(JSON.parse(savedPositions));
// // // // // //     } else {
// // // // // //       // Initialize with default positions
// // // // // //       const positions = {};
// // // // // //       Object.entries(tables).forEach(([tableName, table]) => {
// // // // // //         positions[tableName] = table.position;
// // // // // //       });
// // // // // //       setTablePositions(positions);
// // // // // //     }
// // // // // //   }, []);

// // // // // //   // Save positions to localStorage when they change
// // // // // //   useEffect(() => {
// // // // // //     if (Object.keys(tablePositions).length > 0) {
// // // // // //       localStorage.setItem('tablePositions', JSON.stringify(tablePositions));
// // // // // //     }
// // // // // //   }, [tablePositions]);

// // // // // //   // Handle drag start
// // // // // //   const handleDragStart = (tableName) => {
// // // // // //     setDraggingTable(tableName);
// // // // // //   };

// // // // // //   // Handle drag end
// // // // // //   const handleDragEnd = (tableName, newPosition) => {
// // // // // //     setDraggingTable(null);
// // // // // //     setTablePositions(prev => ({
// // // // // //       ...prev,
// // // // // //       [tableName]: newPosition
// // // // // //     }));
// // // // // //   };

// // // // // //   // Reset positions to default
// // // // // //   const resetPositions = () => {
// // // // // //     const defaultPositions = {};
// // // // // //     Object.entries(tables).forEach(([tableName, table]) => {
// // // // // //       defaultPositions[tableName] = table.position;
// // // // // //     });
// // // // // //     setTablePositions(defaultPositions);
// // // // // //     localStorage.setItem('tablePositions', JSON.stringify(defaultPositions));
// // // // // //   };

// // // // // //   // Get optimization tips
// // // // // //   const getOptimizationTips = () => {
// // // // // //     const tips = [];
    
// // // // // //     // Check Standard Table 3 with low occupancy
// // // // // //     if (tables['Standard Table 3'].filled < tables['Standard Table 3'].capacity * 0.75) {
// // // // // //       tips.push({
// // // // // //         severity: 'warning',
// // // // // //         message: 'Standard Table 3 is only half occupied. Consider adding more guests.',
// // // // // //         action: 'Fill'
// // // // // //       });
// // // // // //     }
    
// // // // // //     // Check for VIPs at non-VIP tables
// // // // // //     const standardTables = Object.entries(tables).filter(([name]) => name.includes('Standard'));
// // // // // //     for (const [tableName, table] of standardTables) {
// // // // // //       const vipGuests = table.guests.filter(guest => guest.hierarchy.includes('VIP'));
// // // // // //       if (vipGuests.length > 0) {
// // // // // //         tips.push({
// // // // // //           severity: 'info',
// // // // // //           message: `${tableName} has VIP guests (${vipGuests.map(g => g.name).join(', ')}). Consider moving to VIP tables if space becomes available.`,
// // // // // //           action: 'Review'
// // // // // //         });
// // // // // //       }
// // // // // //     }
    
// // // // // //     // Check for accessibility needs not at accessibility tables
// // // // // //     const nonAccessibilityTables = Object.entries(tables).filter(([name]) => !name.includes('Accessibility'));
// // // // // //     for (const [tableName, table] of nonAccessibilityTables) {
// // // // // //       const guestsWithAccessibilityNeeds = table.guests.filter(guest => guest.accessibility);
// // // // // //       if (guestsWithAccessibilityNeeds.length > 0) {
// // // // // //         tips.push({
// // // // // //           severity: 'medium',
// // // // // //           message: `${tableName} has guests with accessibility needs (${guestsWithAccessibilityNeeds.map(g => g.name).join(', ')}). Monitor if they need accommodation.`,
// // // // // //           action: 'Monitor'
// // // // // //         });
// // // // // //       }
// // // // // //     }
    
// // // // // //     return tips;
// // // // // //   };
// // // // // // // Add this at the top of EnhancedWeddingFloorPlan.jsx, just before returning JSX
// // // // // // useEffect(() => {
// // // // // //     console.log("EnhancedWeddingFloorPlan - tables:", tables);
// // // // // //     // Check if any tables are undefined or have missing properties
// // // // // //     Object.entries(tables).forEach(([tableName, table]) => {
// // // // // //       if (!table) {
// // // // // //         console.error(`Table ${tableName} is undefined`);
// // // // // //       } else if (table.capacity === undefined) {
// // // // // //         console.error(`Table ${tableName} is missing capacity property`, table);
// // // // // //       } else if (table.filled === undefined) {
// // // // // //         console.error(`Table ${tableName} is missing filled property`, table);
// // // // // //       }
// // // // // //     });
// // // // // //   }, [tables]);
// // // // // //   return (
// // // // // //     <div className="relative w-full h-full bg-gray-50 overflow-hidden" style={{ minHeight: '600px' }}>
// // // // // //       {/* Main floor area with zoom */}
// // // // // //       <div 
// // // // // //         className="absolute inset-0 bg-gray-100 m-4 rounded-xl shadow-inner border border-gray-200 overflow-hidden"
// // // // // //         style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'center center' }}
// // // // // //       >
// // // // // //         {/* Stage/Head table area */}
// // // // // //         <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-1/3 h-16 bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-100 rounded-lg flex items-center justify-center shadow-sm border border-indigo-200">
// // // // // //           <span className="font-medium text-indigo-700">Stage / Head Table</span>
// // // // // //         </div>
        
// // // // // //         {/* Dance floor */}
// // // // // //         <div className="absolute top-32 left-1/2 transform -translate-x-1/2 w-28 h-28 rounded-full border-4 border-yellow-200 flex items-center justify-center" style={{ background: 'radial-gradient(circle, rgba(254,249,195,1) 0%, rgba(254,240,138,1) 100%)' }}>
// // // // // //           <div className="absolute inset-0 rounded-full" style={{ background: 'repeating-radial-gradient(circle, transparent, transparent 5px, rgba(250,204,21,0.2) 5px, rgba(250,204,21,0.2) 10px)' }}></div>
// // // // // //           <span className="font-medium text-yellow-700 text-sm relative z-10">Dance Floor</span>
// // // // // //         </div>
        
// // // // // //         {/* Entrance */}
// // // // // //         <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-10 flex flex-col items-center justify-end">
// // // // // //           <span className="text-xs text-gray-500 mb-1">Entrance</span>
// // // // // //           <div className="w-24 h-1.5 bg-gray-400 rounded-t-lg"></div>
// // // // // //         </div>
        
// // // // // //         {/* Tables */}
// // // // // //         {Object.entries(tables).map(([tableName, table]) => {
// // // // // //           const tablePos = tablePositions[tableName] || table.position;
          
// // // // // //           return (
// // // // // //             <TableComponent 
// // // // // //               key={tableName}
// // // // // //               tableName={tableName}
// // // // // //               table={table}
// // // // // //               position={tablePos}
// // // // // //               viewMode={viewMode}
// // // // // //               selectedTable={selectedTable}
// // // // // //               getTableColor={getTableColor}
// // // // // //               getTableDominantSide={getTableDominantSide}
// // // // // //               getTableSize={getTableSize}
// // // // // //               isDraggable={viewMode === 'default'}
// // // // // //               onDragStart={() => handleDragStart(tableName)}
// // // // // //               onDragEnd={(_, info) => {
// // // // // //                 handleDragEnd(tableName, {
// // // // // //                   x: tablePos.x + info.offset.x,
// // // // // //                   y: tablePos.y + info.offset.y
// // // // // //                 });
// // // // // //               }}
// // // // // //               onClick={() => {
// // // // // //                 setSelectedTable(tableName);
// // // // // //                 setShowDetailsPanel(true);
// // // // // //               }}
// // // // // //               showName={false} // Per user request, hiding table names
// // // // // //             />
// // // // // //           );
// // // // // //         })}
// // // // // //       </div>
      
// // // // // //       {/* UI Controls and Info Panels */}
// // // // // //       <ViewModeSelector viewMode={viewMode} setViewMode={setViewMode} />
// // // // // //       <ZoomControls zoomLevel={zoomLevel} setZoomLevel={setZoomLevel} />
// // // // // //       <StatusBar tables={tables} />
// // // // // //       <SmartLegend viewMode={viewMode} getTableColor={getTableColor} />
// // // // // //       <ActionButtons 
// // // // // //         showOptimizationTips={showOptimizationTips} 
// // // // // //         setShowOptimizationTips={setShowOptimizationTips} 
// // // // // //         resetPositions={resetPositions}  // Added reset button
// // // // // //       />
      
// // // // // //       {/* Interactive Panels with Animations */}
// // // // // //       <AnimatePresence>
// // // // // //         {showDetailsPanel && selectedTable && (
// // // // // //           <DetailsPanel 
// // // // // //             tables={tables}
// // // // // //             selectedTable={selectedTable}
// // // // // //             getTableColor={getTableColor}
// // // // // //             onClose={() => {
// // // // // //               setSelectedTable(null);
// // // // // //               setShowDetailsPanel(false);
// // // // // //             }}
// // // // // //           />
// // // // // //         )}
// // // // // //         {showOptimizationTips && (
// // // // // //           <OptimizationTipsPanel 
// // // // // //             tips={getOptimizationTips()} 
// // // // // //             onClose={() => setShowOptimizationTips(false)} 
// // // // // //           />
// // // // // //         )}
// // // // // //       </AnimatePresence>
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // export default EnhancedWeddingFloorPlan;

// // // // // import React, { useState, useEffect } from 'react';
// // // // // import { AnimatePresence } from 'framer-motion';
// // // // // import { initialFilledTables } from '../EventSeating/seed';
// // // // // import TableComponent from './TableComponent';
// // // // // import DetailsPanel from './DetailsPanel';
// // // // // import OptimizationTipsPanel from './OptimizationTipsPanel';
// // // // // import ViewModeSelector from './ViewModeSelector';
// // // // // import ZoomControls from './ZoomControls';
// // // // // import StatusBar from './StatusBar';
// // // // // import SmartLegend from './SmartLegend';
// // // // // import ActionButtons from './ActionButtons';
// // // // // import { getTableColor, getTableDominantSide, getTableSize } from './utils';

// // // // // const EnhancedWeddingFloorPlan = () => {
// // // // //   const [selectedTable, setSelectedTable] = useState(null);
// // // // //   const [showDetailsPanel, setShowDetailsPanel] = useState(false);
// // // // //   const [viewMode, setViewMode] = useState('default'); // 'default', 'heatmap', 'groups'
// // // // //   const [draggingTable, setDraggingTable] = useState(null);
// // // // //   const [tablePositions, setTablePositions] = useState({});
// // // // //   const [zoomLevel, setZoomLevel] = useState(1);
// // // // //   const [showOptimizationTips, setShowOptimizationTips] = useState(false);
// // // // //   // This appears to be a dashboard object that contains tables and other data
// // // // //   const [dashboard, setDashboard] = useState({
// // // // //     tables: initialFilledTables,
// // // // //     venueLayouts: {},
// // // // //     savedLayouts: [],
// // // // //     metrics: {}
// // // // //   });

// // // // //   // Load saved table positions from localStorage on init
// // // // //   useEffect(() => {
// // // // //     const savedPositions = localStorage.getItem('tablePositions');
// // // // //     if (savedPositions) {
// // // // //       setTablePositions(JSON.parse(savedPositions));
// // // // //     } else {
// // // // //       // Initialize with default positions
// // // // //       const positions = {};
// // // // //       // Use dashboard.tables instead of tables
// // // // //       Object.entries(dashboard.tables).forEach(([tableName, table]) => {
// // // // //         positions[tableName] = table.position;
// // // // //       });
// // // // //       setTablePositions(positions);
// // // // //     }
// // // // //   }, []);

// // // // //   // Save positions to localStorage when they change
// // // // //   useEffect(() => {
// // // // //     if (Object.keys(tablePositions).length > 0) {
// // // // //       localStorage.setItem('tablePositions', JSON.stringify(tablePositions));
// // // // //     }
// // // // //   }, [tablePositions]);

// // // // //   // Handle drag start
// // // // //   const handleDragStart = (tableName) => {
// // // // //     setDraggingTable(tableName);
// // // // //   };

// // // // //   // Handle drag end
// // // // //   const handleDragEnd = (tableName, newPosition) => {
// // // // //     setDraggingTable(null);
// // // // //     setTablePositions(prev => ({
// // // // //       ...prev,
// // // // //       [tableName]: newPosition
// // // // //     }));
// // // // //   };

// // // // //   // Reset positions to default
// // // // //   const resetPositions = () => {
// // // // //     const defaultPositions = {};
// // // // //     // Use dashboard.tables instead of tables
// // // // //     Object.entries(dashboard.tables).forEach(([tableName, table]) => {
// // // // //       defaultPositions[tableName] = table.position;
// // // // //     });
// // // // //     setTablePositions(defaultPositions);
// // // // //     localStorage.setItem('tablePositions', JSON.stringify(defaultPositions));
// // // // //   };

// // // // //   // Get optimization tips
// // // // //   const getOptimizationTips = () => {
// // // // //     const tips = [];
// // // // //     // Use dashboard.tables instead of tables
// // // // //     const actualTables = dashboard.tables;
    
// // // // //     // Check Standard Table 3 with low occupancy
// // // // //     if (actualTables['Standard Table 3'].filled < actualTables['Standard Table 3'].capacity * 0.75) {
// // // // //       tips.push({
// // // // //         severity: 'warning',
// // // // //         message: 'Standard Table 3 is only half occupied. Consider adding more guests.',
// // // // //         action: 'Fill'
// // // // //       });
// // // // //     }
    
// // // // //     // Check for VIPs at non-VIP tables
// // // // //     const standardTables = Object.entries(actualTables).filter(([name]) => name.includes('Standard'));
// // // // //     for (const [tableName, table] of standardTables) {
// // // // //       const vipGuests = table.guests.filter(guest => guest.hierarchy.includes('VIP'));
// // // // //       if (vipGuests.length > 0) {
// // // // //         tips.push({
// // // // //           severity: 'info',
// // // // //           message: `${tableName} has VIP guests (${vipGuests.map(g => g.name).join(', ')}). Consider moving to VIP tables if space becomes available.`,
// // // // //           action: 'Review'
// // // // //         });
// // // // //       }
// // // // //     }
    
// // // // //     // Check for accessibility needs not at accessibility tables
// // // // //     const nonAccessibilityTables = Object.entries(actualTables).filter(([name]) => !name.includes('Accessibility'));
// // // // //     for (const [tableName, table] of nonAccessibilityTables) {
// // // // //       const guestsWithAccessibilityNeeds = table.guests.filter(guest => guest.accessibility);
// // // // //       if (guestsWithAccessibilityNeeds.length > 0) {
// // // // //         tips.push({
// // // // //           severity: 'medium',
// // // // //           message: `${tableName} has guests with accessibility needs (${guestsWithAccessibilityNeeds.map(g => g.name).join(', ')}). Monitor if they need accommodation.`,
// // // // //           action: 'Monitor'
// // // // //         });
// // // // //       }
// // // // //     }
    
// // // // //     return tips;
// // // // //   };

// // // // //   return (
// // // // //     <div className="relative w-full h-full bg-gray-50 overflow-hidden" style={{ minHeight: '600px' }}>
// // // // //       {/* Main floor area with zoom */}
// // // // //       <div 
// // // // //         className="absolute inset-0 bg-gray-100 m-4 rounded-xl shadow-inner border border-gray-200 overflow-hidden"
// // // // //         style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'center center' }}
// // // // //       >
// // // // //         {/* Stage/Head table area */}
// // // // //         <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-1/3 h-16 bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-100 rounded-lg flex items-center justify-center shadow-sm border border-indigo-200">
// // // // //           <span className="font-medium text-indigo-700">Stage / Head Table</span>
// // // // //         </div>
        
// // // // //         {/* Dance floor */}
// // // // //         <div className="absolute top-32 left-1/2 transform -translate-x-1/2 w-28 h-28 rounded-full border-4 border-yellow-200 flex items-center justify-center" style={{ background: 'radial-gradient(circle, rgba(254,249,195,1) 0%, rgba(254,240,138,1) 100%)' }}>
// // // // //           <div className="absolute inset-0 rounded-full" style={{ background: 'repeating-radial-gradient(circle, transparent, transparent 5px, rgba(250,204,21,0.2) 5px, rgba(250,204,21,0.2) 10px)' }}></div>
// // // // //           <span className="font-medium text-yellow-700 text-sm relative z-10">Dance Floor</span>
// // // // //         </div>
        
// // // // //         {/* Entrance */}
// // // // //         <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-10 flex flex-col items-center justify-end">
// // // // //           <span className="text-xs text-gray-500 mb-1">Entrance</span>
// // // // //           <div className="w-24 h-1.5 bg-gray-400 rounded-t-lg"></div>
// // // // //         </div>
        
// // // // //         {/* Tables - FIXED: Only render actual tables from dashboard.tables */}
// // // // //         {Object.entries(dashboard.tables).map(([tableName, table]) => {
// // // // //           const tablePos = tablePositions[tableName] || table.position;
          
// // // // //           return (
// // // // //             <TableComponent 
// // // // //               key={tableName}
// // // // //               tableName={tableName}
// // // // //               table={table}  // Pass the individual table, not the whole dashboard
// // // // //               position={tablePos}
// // // // //               viewMode={viewMode}
// // // // //               selectedTable={selectedTable}
// // // // //               getTableColor={getTableColor}
// // // // //               getTableDominantSide={getTableDominantSide}
// // // // //               getTableSize={getTableSize}
// // // // //               isDraggable={viewMode === 'default'}
// // // // //               onDragStart={() => handleDragStart(tableName)}
// // // // //               onDragEnd={(_, info) => {
// // // // //                 handleDragEnd(tableName, {
// // // // //                   x: tablePos.x + info.offset.x,
// // // // //                   y: tablePos.y + info.offset.y
// // // // //                 });
// // // // //               }}
// // // // //               onClick={() => {
// // // // //                 setSelectedTable(tableName);
// // // // //                 setShowDetailsPanel(true);
// // // // //               }}
// // // // //               showName={false} // Per user request, hiding table names
// // // // //             />
// // // // //           );
// // // // //         })}
// // // // //       </div>
      
// // // // //       {/* UI Controls and Info Panels */}
// // // // //       <ViewModeSelector viewMode={viewMode} setViewMode={setViewMode} />
// // // // //       <ZoomControls zoomLevel={zoomLevel} setZoomLevel={setZoomLevel} />
// // // // //       {/* FIXED: Pass only the tables object to StatusBar */}
// // // // //       <StatusBar tables={dashboard.tables} />
// // // // //       <SmartLegend viewMode={viewMode} getTableColor={getTableColor} />
// // // // //       <ActionButtons 
// // // // //         showOptimizationTips={showOptimizationTips} 
// // // // //         setShowOptimizationTips={setShowOptimizationTips} 
// // // // //         resetPositions={resetPositions}  // Added reset button
// // // // //       />
      
// // // // //       {/* Interactive Panels with Animations */}
// // // // //       <AnimatePresence>
// // // // //         {showDetailsPanel && selectedTable && (
// // // // //           <DetailsPanel 
// // // // //             tables={dashboard.tables}  // FIXED: Pass only the tables object
// // // // //             selectedTable={selectedTable}
// // // // //             getTableColor={getTableColor}
// // // // //             onClose={() => {
// // // // //               setSelectedTable(null);
// // // // //               setShowDetailsPanel(false);
// // // // //             }}
// // // // //           />
// // // // //         )}
// // // // //         {showOptimizationTips && (
// // // // //           <OptimizationTipsPanel 
// // // // //             tips={getOptimizationTips()} 
// // // // //             onClose={() => setShowOptimizationTips(false)} 
// // // // //           />
// // // // //         )}
// // // // //       </AnimatePresence>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default EnhancedWeddingFloorPlan;

// // // // import React, { useState, useEffect } from 'react';
// // // // import { AnimatePresence } from 'framer-motion';
// // // // import { initialFilledTables } from '../EventSeating/seed';
// // // // import TableComponent from './TableComponent';
// // // // import DetailsPanel from './DetailsPanel';
// // // // import OptimizationTipsPanel from './OptimizationTipsPanel';
// // // // import ViewModeSelector from './ViewModeSelector';
// // // // import ZoomControls from './ZoomControls';
// // // // import StatusBar from './StatusBar';
// // // // import SmartLegend from './SmartLegend';
// // // // import ActionButtons from './ActionButtons';
// // // // import { getTableColor, getTableDominantSide, getTableSize } from './utils';

// // // // const EnhancedWeddingFloorPlan = () => {
// // // //   const [selectedTable, setSelectedTable] = useState(null);
// // // //   const [showDetailsPanel, setShowDetailsPanel] = useState(false);
// // // //   const [viewMode, setViewMode] = useState('default'); // 'default', 'heatmap', 'groups'
// // // //   const [draggingTable, setDraggingTable] = useState(null);
// // // //   const [tablePositions, setTablePositions] = useState({});
// // // //   const [zoomLevel, setZoomLevel] = useState(1);
// // // //   const [showOptimizationTips, setShowOptimizationTips] = useState(false);
// // // //   // Updated to use the full initialFilledTables structure
// // // //   const [dashboard, setDashboard] = useState(initialFilledTables);

// // // //   // Load saved table positions from localStorage on init
// // // //   useEffect(() => {
// // // //     const savedPositions = localStorage.getItem('tablePositions');
// // // //     if (savedPositions) {
// // // //       setTablePositions(JSON.parse(savedPositions));
// // // //     } else {
// // // //       // Initialize with default positions
// // // //       const positions = {};
// // // //       // Use dashboard.tables for tables
// // // //       Object.entries(dashboard.tables).forEach(([tableName, table]) => {
// // // //         positions[tableName] = table.position;
// // // //       });
// // // //       setTablePositions(positions);
// // // //     }
// // // //   }, []);

// // // //   // Save positions to localStorage when they change
// // // //   useEffect(() => {
// // // //     if (Object.keys(tablePositions).length > 0) {
// // // //       localStorage.setItem('tablePositions', JSON.stringify(tablePositions));
// // // //     }
// // // //   }, [tablePositions]);

// // // //   // Handle drag start
// // // //   const handleDragStart = (tableName) => {
// // // //     setDraggingTable(tableName);
// // // //   };

// // // //   // Handle drag end
// // // //   const handleDragEnd = (tableName, newPosition) => {
// // // //     setDraggingTable(null);
// // // //     setTablePositions(prev => ({
// // // //       ...prev,
// // // //       [tableName]: newPosition
// // // //     }));
// // // //   };

// // // //   // Reset positions to default
// // // //   const resetPositions = () => {
// // // //     const defaultPositions = {};
// // // //     // Use dashboard.tables for tables
// // // //     Object.entries(dashboard.tables).forEach(([tableName, table]) => {
// // // //       defaultPositions[tableName] = table.position;
// // // //     });
// // // //     setTablePositions(defaultPositions);
// // // //     localStorage.setItem('tablePositions', JSON.stringify(defaultPositions));
// // // //   };

// // // //   // Get optimization tips
// // // //   const getOptimizationTips = () => {
// // // //     const tips = [];
// // // //     // Use dashboard.tables for tables
// // // //     const tables = dashboard.tables;
    
// // // //     // Check Standard Table 3 with low occupancy
// // // //     if (tables['Standard Table 3'].filled < tables['Standard Table 3'].capacity * 0.75) {
// // // //       tips.push({
// // // //         severity: 'warning',
// // // //         message: 'Standard Table 3 is only half occupied. Consider adding more guests.',
// // // //         action: 'Fill'
// // // //       });
// // // //     }
    
// // // //     // Check for VIPs at non-VIP tables
// // // //     const standardTables = Object.entries(tables).filter(([name]) => name.includes('Standard'));
// // // //     for (const [tableName, table] of standardTables) {
// // // //       const vipGuests = table.guests.filter(guest => guest.hierarchy.includes('VIP'));
// // // //       if (vipGuests.length > 0) {
// // // //         tips.push({
// // // //           severity: 'info',
// // // //           message: `${tableName} has VIP guests (${vipGuests.map(g => g.name).join(', ')}). Consider moving to VIP tables if space becomes available.`,
// // // //           action: 'Review'
// // // //         });
// // // //       }
// // // //     }
    
// // // //     // Check for accessibility needs not at accessibility tables
// // // //     const nonAccessibilityTables = Object.entries(tables).filter(([name]) => !name.includes('Accessibility'));
// // // //     for (const [tableName, table] of nonAccessibilityTables) {
// // // //       const guestsWithAccessibilityNeeds = table.guests.filter(guest => guest.hasDisability);
// // // //       if (guestsWithAccessibilityNeeds.length > 0) {
// // // //         tips.push({
// // // //           severity: 'medium',
// // // //           message: `${tableName} has guests with accessibility needs (${guestsWithAccessibilityNeeds.map(g => g.name).join(', ')}). Monitor if they need accommodation.`,
// // // //           action: 'Monitor'
// // // //         });
// // // //       }
// // // //     }
    
// // // //     return tips;
// // // //   };

// // // //   return (
// // // //     <div className="relative w-full h-full bg-gray-50 overflow-hidden" style={{ minHeight: '600px' }}>
// // // //       {/* Main floor area with zoom */}
// // // //       <div 
// // // //         className="absolute inset-0 bg-gray-100 m-4 rounded-xl shadow-inner border border-gray-200 overflow-hidden"
// // // //         style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'center center' }}
// // // //       >
// // // //         {/* Stage/Head table area */}
// // // //         <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-1/3 h-16 bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-100 rounded-lg flex items-center justify-center shadow-sm border border-indigo-200">
// // // //           <span className="font-medium text-indigo-700">Stage / Head Table</span>
// // // //         </div>
        
// // // //         {/* Dance floor */}
// // // //         <div className="absolute top-32 left-1/2 transform -translate-x-1/2 w-28 h-28 rounded-full border-4 border-yellow-200 flex items-center justify-center" style={{ background: 'radial-gradient(circle, rgba(254,249,195,1) 0%, rgba(254,240,138,1) 100%)' }}>
// // // //           <div className="absolute inset-0 rounded-full" style={{ background: 'repeating-radial-gradient(circle, transparent, transparent 5px, rgba(250,204,21,0.2) 5px, rgba(250,204,21,0.2) 10px)' }}></div>
// // // //           <span className="font-medium text-yellow-700 text-sm relative z-10">Dance Floor</span>
// // // //         </div>
        
// // // //         {/* Entrance */}
// // // //         <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-10 flex flex-col items-center justify-end">
// // // //           <span className="text-xs text-gray-500 mb-1">Entrance</span>
// // // //           <div className="w-24 h-1.5 bg-gray-400 rounded-t-lg"></div>
// // // //         </div>
        
// // // //         {/* Tables - Render from dashboard.tables */}
// // // //         {Object.entries(dashboard.tables).map(([tableName, table]) => {
// // // //           const tablePos = tablePositions[tableName] || table.position;
          
// // // //           return (
// // // //             <TableComponent 
// // // //               key={tableName}
// // // //               tableName={tableName}
// // // //               table={table}
// // // //               position={tablePos}
// // // //               viewMode={viewMode}
// // // //               selectedTable={selectedTable}
// // // //               getTableColor={getTableColor}
// // // //               getTableDominantSide={getTableDominantSide}
// // // //               getTableSize={getTableSize}
// // // //               isDraggable={viewMode === 'default'}
// // // //               onDragStart={() => handleDragStart(tableName)}
// // // //               onDragEnd={(_, info) => {
// // // //                 handleDragEnd(tableName, {
// // // //                   x: tablePos.x + info.offset.x,
// // // //                   y: tablePos.y + info.offset.y
// // // //                 });
// // // //               }}
// // // //               onClick={() => {
// // // //                 setSelectedTable(tableName);
// // // //                 setShowDetailsPanel(true);
// // // //               }}
// // // //               showName={false} // Per user request, hiding table names
// // // //             />
// // // //           );
// // // //         })}
// // // //       </div>
      
// // // //       {/* UI Controls and Info Panels */}
// // // //       <ViewModeSelector viewMode={viewMode} setViewMode={setViewMode} />
// // // //       <ZoomControls zoomLevel={zoomLevel} setZoomLevel={setZoomLevel} />
// // // //       <StatusBar tables={dashboard.tables} />
// // // //       <SmartLegend viewMode={viewMode} getTableColor={getTableColor} />
// // // //       <ActionButtons 
// // // //         showOptimizationTips={showOptimizationTips} 
// // // //         setShowOptimizationTips={setShowOptimizationTips} 
// // // //         resetPositions={resetPositions}
// // // //       />
      
// // // //       {/* Interactive Panels with Animations */}
// // // //       <AnimatePresence>
// // // //         {showDetailsPanel && selectedTable && (
// // // //           <DetailsPanel 
// // // //             tables={dashboard.tables}
// // // //             selectedTable={selectedTable}
// // // //             getTableColor={getTableColor}
// // // //             onClose={() => {
// // // //               setSelectedTable(null);
// // // //               setShowDetailsPanel(false);
// // // //             }}
// // // //           />
// // // //         )}
// // // //         {showOptimizationTips && (
// // // //           <OptimizationTipsPanel 
// // // //             tips={getOptimizationTips()} 
// // // //             onClose={() => setShowOptimizationTips(false)} 
// // // //           />
// // // //         )}
// // // //       </AnimatePresence>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default EnhancedWeddingFloorPlan;

// // // import React, { useState, useEffect, useRef } from 'react';
// // // import { AnimatePresence } from 'framer-motion';
// // // import { initialFilledTables } from '../EventSeating/seed';
// // // import TableComponent from './TableComponent';
// // // import DetailsPanel from './DetailsPanel';
// // // import OptimizationTipsPanel from './OptimizationTipsPanel';
// // // import ViewModeSelector from './ViewModeSelector';
// // // import ZoomControls from './ZoomControls';
// // // import StatusBar from './StatusBar';
// // // import SmartLegend from './SmartLegend';
// // // import ActionButtons from './ActionButtons';
// // // import LayoutControls from './LayoutControls'; // New component for layout controls
// // // import { getTableColor, getTableDominantSide, getTableSize } from './utils';

// // // const EnhancedWeddingFloorPlan = () => {
// // //   const [selectedTable, setSelectedTable] = useState(null);
// // //   const [showDetailsPanel, setShowDetailsPanel] = useState(false);
// // //   const [viewMode, setViewMode] = useState('default'); // 'default', 'heatmap', 'groups'
// // //   const [draggingTable, setDraggingTable] = useState(null);
// // //   const [tablePositions, setTablePositions] = useState({});
// // //   const [zoomLevel, setZoomLevel] = useState(1);
// // //   const [showOptimizationTips, setShowOptimizationTips] = useState(false);
// // //   const [dashboard, setDashboard] = useState(initialFilledTables);
// // //   const [layoutMode, setLayoutMode] = useState('free'); // 'free', 'grid'
// // //   const [gridConfig, setGridConfig] = useState({ rows: 3, columns: 3 });
// // //   const [showLayoutControls, setShowLayoutControls] = useState(false);
// // //   const floorPlanRef = useRef(null);

// // //   // Load saved table positions and layout settings from localStorage on init
// // //   useEffect(() => {
// // //     // Load positions
// // //     const savedPositions = localStorage.getItem('tablePositions');
// // //     if (savedPositions) {
// // //       setTablePositions(JSON.parse(savedPositions));
// // //     } else {
// // //       // Initialize with default positions
// // //       const positions = {};
// // //       Object.entries(dashboard.tables).forEach(([tableName, table]) => {
// // //         positions[tableName] = table.position;
// // //       });
// // //       setTablePositions(positions);
// // //     }
    
// // //     // Load layout settings
// // //     const savedLayout = localStorage.getItem('layoutSettings');
// // //     if (savedLayout) {
// // //       const settings = JSON.parse(savedLayout);
// // //       setLayoutMode(settings.mode || 'free');
// // //       setGridConfig(settings.grid || { rows: 3, columns: 3 });
// // //     }
// // //   }, []);

// // //   // Save positions to localStorage when they change
// // //   useEffect(() => {
// // //     if (Object.keys(tablePositions).length > 0) {
// // //       localStorage.setItem('tablePositions', JSON.stringify(tablePositions));
// // //     }
// // //   }, [tablePositions]);
  
// // //   // Save layout settings to localStorage when they change
// // //   useEffect(() => {
// // //     localStorage.setItem('layoutSettings', JSON.stringify({
// // //       mode: layoutMode,
// // //       grid: gridConfig
// // //     }));
// // //   }, [layoutMode, gridConfig]);

// // //   // Handle drag start
// // //   const handleDragStart = (tableName) => {
// // //     setDraggingTable(tableName);
// // //   };

// // //   // Handle drag end
// // //   const handleDragEnd = (tableName, newPosition) => {
// // //     setDraggingTable(null);
// // //     setTablePositions(prev => ({
// // //       ...prev,
// // //       [tableName]: newPosition
// // //     }));
// // //   };

// // //   // Generate grid positions based on current configuration
// // //   const generateGridPositions = () => {
// // //     const newPositions = {};
// // //     const tables = Object.keys(dashboard.tables);
// // //     const containerWidth = floorPlanRef.current ? floorPlanRef.current.offsetWidth - 100 : 800;
// // //     const containerHeight = floorPlanRef.current ? floorPlanRef.current.offsetHeight - 100 : 600;
    
// // //     const cellWidth = containerWidth / gridConfig.columns;
// // //     const cellHeight = containerHeight / gridConfig.rows;
    
// // //     tables.forEach((tableName, index) => {
// // //       const row = Math.floor(index / gridConfig.columns);
// // //       const col = index % gridConfig.columns;
      
// // //       // Center the table within its grid cell
// // //       const x = (col * cellWidth) + (cellWidth / 2);
// // //       const y = (row * cellHeight) + (cellHeight / 2);
      
// // //       newPositions[tableName] = { x, y };
// // //     });
    
// // //     setTablePositions(newPositions);
// // //     localStorage.setItem('tablePositions', JSON.stringify(newPositions));
// // //   };

// // //   // Apply grid layout when config changes
// // //   useEffect(() => {
// // //     if (layoutMode === 'grid' && floorPlanRef.current) {
// // //       generateGridPositions();
// // //     }
// // //   }, [gridConfig, layoutMode]);

// // //   // Reset positions to default
// // //   const resetPositions = () => {
// // //     const defaultPositions = {};
// // //     Object.entries(dashboard.tables).forEach(([tableName, table]) => {
// // //       defaultPositions[tableName] = table.position;
// // //     });
// // //     setTablePositions(defaultPositions);
// // //     localStorage.setItem('tablePositions', JSON.stringify(defaultPositions));
// // //   };

// // //   // Get optimization tips
// // //   const getOptimizationTips = () => {
// // //     const tips = [];
// // //     const tables = dashboard.tables;
    
// // //     // Check Standard Table 3 with low occupancy
// // //     if (tables['Standard Table 3'].filled < tables['Standard Table 3'].capacity * 0.75) {
// // //       tips.push({
// // //         severity: 'warning',
// // //         message: 'Standard Table 3 is only half occupied. Consider adding more guests.',
// // //         action: 'Fill'
// // //       });
// // //     }
    
// // //     // Check for VIPs at non-VIP tables
// // //     const standardTables = Object.entries(tables).filter(([name]) => name.includes('Standard'));
// // //     for (const [tableName, table] of standardTables) {
// // //       const vipGuests = table.guests.filter(guest => guest.hierarchy.includes('VIP'));
// // //       if (vipGuests.length > 0) {
// // //         tips.push({
// // //           severity: 'info',
// // //           message: `${tableName} has VIP guests (${vipGuests.map(g => g.name).join(', ')}). Consider moving to VIP tables if space becomes available.`,
// // //           action: 'Review'
// // //         });
// // //       }
// // //     }
    
// // //     // Check for accessibility needs not at accessibility tables
// // //     const nonAccessibilityTables = Object.entries(tables).filter(([name]) => !name.includes('Accessibility'));
// // //     for (const [tableName, table] of nonAccessibilityTables) {
// // //       const guestsWithAccessibilityNeeds = table.guests.filter(guest => guest.hasDisability);
// // //       if (guestsWithAccessibilityNeeds.length > 0) {
// // //         tips.push({
// // //           severity: 'medium',
// // //           message: `${tableName} has guests with accessibility needs (${guestsWithAccessibilityNeeds.map(g => g.name).join(', ')}). Monitor if they need accommodation.`,
// // //           action: 'Monitor'
// // //         });
// // //       }
// // //     }
    
// // //     return tips;
// // //   };

// // //   // Get drag constraints based on container size
// // //   const getDragConstraints = () => {
// // //     if (floorPlanRef.current) {
// // //       return { 
// // //         left: 0, 
// // //         right: floorPlanRef.current.offsetWidth, 
// // //         top: 0, 
// // //         bottom: floorPlanRef.current.offsetHeight 
// // //       };
// // //     }
// // //     return { left: 0, right: 800, top: 0, bottom: 600 };
// // //   };

// // //   return (
// // //     <div className="relative w-full h-full bg-gray-50 overflow-hidden" style={{ minHeight: '100vh' }}>
// // //       {/* Main floor area with zoom and scroll */}
// // //       <div 
// // //         ref={floorPlanRef}
// // //         className="absolute inset-0 bg-gray-100 m-4 rounded-xl shadow-inner border border-gray-200 overflow-auto"
// // //       >
// // //         <div 
// // //           className="relative"
// // //           style={{ 
// // //             minWidth: '100%', 
// // //             minHeight: '100%',
// // //             transform: `scale(${zoomLevel})`, 
// // //             transformOrigin: 'center center', 
// // //             width: layoutMode === 'grid' ? '100%' : '2000px',  // Larger canvas for free mode
// // //             height: layoutMode === 'grid' ? '100%' : '1500px'  // Larger canvas for free mode
// // //           }}
// // //         >
// // //           {/* Stage/Head table area */}
// // //           <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-1/3 h-16 bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-100 rounded-lg flex items-center justify-center shadow-sm border border-indigo-200">
// // //             <span className="font-medium text-indigo-700">Stage / Head Table</span>
// // //           </div>
          
// // //           {/* Dance floor */}
// // //           <div className="absolute top-32 left-1/2 transform -translate-x-1/2 w-28 h-28 rounded-full border-4 border-yellow-200 flex items-center justify-center" style={{ background: 'radial-gradient(circle, rgba(254,249,195,1) 0%, rgba(254,240,138,1) 100%)' }}>
// // //             <div className="absolute inset-0 rounded-full" style={{ background: 'repeating-radial-gradient(circle, transparent, transparent 5px, rgba(250,204,21,0.2) 5px, rgba(250,204,21,0.2) 10px)' }}></div>
// // //             <span className="font-medium text-yellow-700 text-sm relative z-10">Dance Floor</span>
// // //           </div>
          
// // //           {/* Entrance */}
// // //           <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 w-32 h-10 flex flex-col items-center justify-end">
// // //             <span className="text-xs text-gray-500 mb-1">Entrance</span>
// // //             <div className="w-24 h-1.5 bg-gray-400 rounded-t-lg"></div>
// // //           </div>
          
// // //           {/* Tables */}
// // //           {Object.entries(dashboard.tables).map(([tableName, table]) => {
// // //             const tablePos = tablePositions[tableName] || table.position;
            
// // //             return (
// // //               <TableComponent 
// // //                 key={tableName}
// // //                 tableName={tableName}
// // //                 table={table}
// // //                 position={tablePos}
// // //                 viewMode={viewMode}
// // //                 selectedTable={selectedTable}
// // //                 getTableColor={getTableColor}
// // //                 getTableDominantSide={getTableDominantSide}
// // //                 getTableSize={getTableSize}
// // //                 isDraggable={viewMode === 'default' && layoutMode === 'free'}
// // //                 onDragStart={() => handleDragStart(tableName)}
// // //                 onDragEnd={(_, info) => {
// // //                   handleDragEnd(tableName, {
// // //                     x: tablePos.x + info.offset.x,
// // //                     y: tablePos.y + info.offset.y
// // //                   });
// // //                 }}
// // //                 onClick={() => {
// // //                   setSelectedTable(tableName);
// // //                   setShowDetailsPanel(true);
// // //                 }}
// // //                 showName={false}
// // //                 dragConstraints={getDragConstraints()}
// // //               />
// // //             );
// // //           })}
// // //         </div>
// // //       </div>
      
// // //       {/* Responsive Control Panel */}
// // //       <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap justify-between items-start gap-2">
// // //         <div className="flex flex-col md:flex-row gap-2">
// // //           {/* View mode controls - simplified for mobile */}
// // //           <ViewModeSelector viewMode={viewMode} setViewMode={setViewMode} />
          
// // //           {/* Layout controls toggle button */}
// // //           <button 
// // //             className="px-3 py-2 bg-white rounded-lg shadow text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors border border-gray-200 flex items-center"
// // //             onClick={() => setShowLayoutControls(!showLayoutControls)}
// // //           >
// // //             <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
// // //               <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
// // //             </svg>
// // //             Layout
// // //           </button>
// // //         </div>
        
// // //         {/* Status information - center on desktop, full width on mobile */}
// // //         <div className="hidden md:block md:mx-auto">
// // //           <StatusBar tables={dashboard.tables} />
// // //         </div>
        
// // //         {/* Action buttons */}
// // //         <div className="flex gap-2">
// // //           <ZoomControls zoomLevel={zoomLevel} setZoomLevel={setZoomLevel} />
// // //           <div className="hidden md:block">
// // //             <ActionButtons 
// // //               showOptimizationTips={showOptimizationTips} 
// // //               setShowOptimizationTips={setShowOptimizationTips} 
// // //               resetPositions={resetPositions}
// // //             />
// // //           </div>
// // //         </div>
// // //       </div>
      
// // //       {/* Mobile-only controls at bottom */}
// // //       <div className="md:hidden fixed bottom-4 left-4 right-4 flex justify-between items-center">
// // //         <ActionButtons 
// // //           showOptimizationTips={showOptimizationTips} 
// // //           setShowOptimizationTips={setShowOptimizationTips} 
// // //           resetPositions={resetPositions}
// // //         />
// // //         <StatusBar tables={dashboard.tables} mobileView={true} />
// // //       </div>
      
// // //       {/* Layout controls panel */}
// // //       <AnimatePresence>
// // //         {showLayoutControls && (
// // //           <LayoutControls 
// // //             layoutMode={layoutMode}
// // //             setLayoutMode={setLayoutMode}
// // //             gridConfig={gridConfig}
// // //             setGridConfig={setGridConfig}
// // //             onClose={() => setShowLayoutControls(false)}
// // //             onApplyGrid={generateGridPositions}
// // //           />
// // //         )}
// // //       </AnimatePresence>
      
// // //       {/* Legend - hide on mobile */}
// // //       <div className="hidden md:block">
// // //         <SmartLegend viewMode={viewMode} getTableColor={getTableColor} />
// // //       </div>
      
// // //       {/* Interactive Panels with Animations */}
// // //       <AnimatePresence>
// // //         {showDetailsPanel && selectedTable && (
// // //           <DetailsPanel 
// // //             tables={dashboard.tables}
// // //             selectedTable={selectedTable}
// // //             getTableColor={getTableColor}
// // //             onClose={() => {
// // //               setSelectedTable(null);
// // //               setShowDetailsPanel(false);
// // //             }}
// // //           />
// // //         )}
// // //         {showOptimizationTips && (
// // //           <OptimizationTipsPanel 
// // //             tips={getOptimizationTips()} 
// // //             onClose={() => setShowOptimizationTips(false)} 
// // //           />
// // //         )}
// // //       </AnimatePresence>
// // //     </div>
// // //   );
// // // };

// // // export default EnhancedWeddingFloorPlan;

// // // import React, { useState, useEffect, useRef } from 'react';
// // // import { AnimatePresence } from 'framer-motion';
// // // import { initialFilledTables } from '../EventSeating/seed';
// // // import TableComponent from './TableComponent';
// // // import DetailsPanel from './DetailsPanel';
// // // import OptimizationTipsPanel from './OptimizationTipsPanel';
// // // import ViewModeSelector from './ViewModeSelector';
// // // import ZoomControls from './ZoomControls';
// // // import StatusBar from './StatusBar';
// // // import SmartLegend from './SmartLegend';
// // // import ActionButtons from './ActionButtons';
// // // import LayoutControls from './LayoutControls'; // New component for layout controls
// // // import { getTableColor, getTableDominantSide, getTableSize } from './utils';

// // // const EnhancedWeddingFloorPlan = () => {
// // //   const [selectedTable, setSelectedTable] = useState(null);
// // //   const [showDetailsPanel, setShowDetailsPanel] = useState(false);
// // //   const [viewMode, setViewMode] = useState('default'); // 'default', 'heatmap', 'groups'
// // //   const [draggingTable, setDraggingTable] = useState(null);
// // //   const [tablePositions, setTablePositions] = useState({});
// // //   const [zoomLevel, setZoomLevel] = useState(1);
// // //   const [showOptimizationTips, setShowOptimizationTips] = useState(false);
// // //   const [dashboard, setDashboard] = useState(initialFilledTables);
// // //   const [layoutMode, setLayoutMode] = useState('free'); // 'free', 'grid'
// // //   const [gridConfig, setGridConfig] = useState({ rows: 3, columns: 3 });
// // //   const [showLayoutControls, setShowLayoutControls] = useState(false);
// // //   const floorPlanRef = useRef(null);
// // //   const contentRef = useRef(null);

// // //   // Load saved table positions and layout settings from localStorage on init
// // //   useEffect(() => {
// // //     // Load layout settings first
// // //     const savedLayout = localStorage.getItem('layoutSettings');
// // //     if (savedLayout) {
// // //       try {
// // //         const settings = JSON.parse(savedLayout);
// // //         setLayoutMode(settings.mode || 'free');
// // //         setGridConfig(settings.grid || { rows: 3, columns: 3 });
// // //       } catch (e) {
// // //         console.error("Error parsing layout settings:", e);
// // //       }
// // //     }
    
// // //     // Then load positions
// // //     const savedPositions = localStorage.getItem('tablePositions');
// // //     if (savedPositions) {
// // //       try {
// // //         setTablePositions(JSON.parse(savedPositions));
// // //       } catch (e) {
// // //         console.error("Error parsing table positions:", e);
// // //         initializeDefaultPositions();
// // //       }
// // //     } else {
// // //       initializeDefaultPositions();
// // //     }
// // //   }, []);

// // //   // Initialize default positions function
// // //   const initializeDefaultPositions = () => {
// // //     const positions = {};
// // //     Object.entries(dashboard.tables).forEach(([tableName, table]) => {
// // //       positions[tableName] = table.position;
// // //     });
// // //     setTablePositions(positions);
// // //   };

// // //   // Save positions to localStorage when they change
// // //   useEffect(() => {
// // //     if (Object.keys(tablePositions).length > 0) {
// // //       localStorage.setItem('tablePositions', JSON.stringify(tablePositions));
// // //     }
// // //   }, [tablePositions]);
  
// // //   // Save layout settings to localStorage when they change
// // //   useEffect(() => {
// // //     localStorage.setItem('layoutSettings', JSON.stringify({
// // //       mode: layoutMode,
// // //       grid: gridConfig
// // //     }));
// // //   }, [layoutMode, gridConfig]);

// // //   // Handle drag start
// // //   const handleDragStart = (tableName) => {
// // //     setDraggingTable(tableName);
// // //   };

// // //   // Handle drag end
// // //   const handleDragEnd = (tableName, newPosition) => {
// // //     setDraggingTable(null);
// // //     setTablePositions(prev => ({
// // //       ...prev,
// // //       [tableName]: newPosition
// // //     }));
// // //   };

// // //   // Generate grid positions based on current configuration
// // //   const generateGridPositions = () => {
// // //     if (!floorPlanRef.current || !contentRef.current) return;
    
// // //     const newPositions = {};
// // //     const tables = Object.keys(dashboard.tables);
    
// // //     // Get dimensions of the visible area for calculations
// // //     const containerWidth = contentRef.current.offsetWidth;
// // //     const containerHeight = contentRef.current.offsetHeight;
    
// // //     // Add some padding
// // //     const paddingX = 80;
// // //     const paddingY = 120;
    
// // //     // Calculate cell dimensions
// // //     const cellWidth = (containerWidth - (paddingX * 2)) / gridConfig.columns;
// // //     const cellHeight = (containerHeight - (paddingY * 2)) / gridConfig.rows;
    
// // //     tables.forEach((tableName, index) => {
// // //       if (index >= gridConfig.rows * gridConfig.columns) {
// // //         // If we have more tables than grid cells, keep existing position or use default
// // //         newPositions[tableName] = tablePositions[tableName] || dashboard.tables[tableName].position;
// // //         return;
// // //       }
      
// // //       const row = Math.floor(index / gridConfig.columns);
// // //       const col = index % gridConfig.columns;
      
// // //       // Center the table within its grid cell
// // //       const x = paddingX + (col * cellWidth) + (cellWidth / 2);
// // //       const y = paddingY + (row * cellHeight) + (cellHeight / 2);
      
// // //       newPositions[tableName] = { x, y };
// // //     });
    
// // //     setTablePositions(newPositions);
// // //     localStorage.setItem('tablePositions', JSON.stringify(newPositions));
// // //   };

// // //   // Apply grid layout when config changes if that's the current mode
// // //   useEffect(() => {
// // //     if (layoutMode === 'grid' && floorPlanRef.current && contentRef.current) {
// // //       // Use setTimeout to ensure the refs are properly set
// // //       const timer = setTimeout(() => {
// // //         generateGridPositions();
// // //       }, 300);
// // //       return () => clearTimeout(timer);
// // //     }
// // //   }, [gridConfig, layoutMode]);
  
// // //   // Also apply grid when content size changes
// // //   useEffect(() => {
// // //     if (!contentRef.current) return;
    
// // //     const observer = new ResizeObserver(() => {
// // //       if (layoutMode === 'grid') {
// // //         generateGridPositions();
// // //       }
// // //     });
    
// // //     observer.observe(contentRef.current);
    
// // //     return () => {
// // //       observer.disconnect();
// // //     };
// // //   }, [layoutMode, contentRef.current]);

// // //   // Reset positions to default
// // //   const resetPositions = () => {
// // //     const defaultPositions = {};
// // //     Object.entries(dashboard.tables).forEach(([tableName, table]) => {
// // //       defaultPositions[tableName] = table.position;
// // //     });
// // //     setTablePositions(defaultPositions);
// // //     localStorage.setItem('tablePositions', JSON.stringify(defaultPositions));
// // //   };

// // //   // Get optimization tips
// // //   const getOptimizationTips = () => {
// // //     const tips = [];
// // //     const tables = dashboard.tables;
    
// // //     // Check Standard Table 3 with low occupancy
// // //     if (tables['Standard Table 3'].filled < tables['Standard Table 3'].capacity * 0.75) {
// // //       tips.push({
// // //         severity: 'warning',
// // //         message: 'Standard Table 3 is only half occupied. Consider adding more guests.',
// // //         action: 'Fill'
// // //       });
// // //     }
    
// // //     // Check for VIPs at non-VIP tables
// // //     const standardTables = Object.entries(tables).filter(([name]) => name.includes('Standard'));
// // //     for (const [tableName, table] of standardTables) {
// // //       const vipGuests = table.guests.filter(guest => guest.hierarchy.includes('VIP'));
// // //       if (vipGuests.length > 0) {
// // //         tips.push({
// // //           severity: 'info',
// // //           message: `${tableName} has VIP guests (${vipGuests.map(g => g.name).join(', ')}). Consider moving to VIP tables if space becomes available.`,
// // //           action: 'Review'
// // //         });
// // //       }
// // //     }
    
// // //     // Check for accessibility needs not at accessibility tables
// // //     const nonAccessibilityTables = Object.entries(tables).filter(([name]) => !name.includes('Accessibility'));
// // //     for (const [tableName, table] of nonAccessibilityTables) {
// // //       const guestsWithAccessibilityNeeds = table.guests.filter(guest => guest.hasDisability);
// // //       if (guestsWithAccessibilityNeeds.length > 0) {
// // //         tips.push({
// // //           severity: 'medium',
// // //           message: `${tableName} has guests with accessibility needs (${guestsWithAccessibilityNeeds.map(g => g.name).join(', ')}). Monitor if they need accommodation.`,
// // //           action: 'Monitor'
// // //         });
// // //       }
// // //     }
    
// // //     return tips;
// // //   };

// // //   // Get drag constraints based on container size
// // //   const getDragConstraints = () => {
// // //     if (contentRef.current) {
// // //       return { 
// // //         left: 0, 
// // //         right: contentRef.current.offsetWidth, 
// // //         top: 0, 
// // //         bottom: contentRef.current.offsetHeight 
// // //       };
// // //     }
// // //     return { left: 0, right: 1000, top: 0, bottom: 1000 };
// // //   };

// // //   return (
// // //     <div className="relative w-full h-full bg-gray-50 overflow-hidden" style={{ minHeight: '100vh' }}>
// // //       {/* Main floor area with zoom and scroll */}
// // //       <div 
// // //         ref={floorPlanRef}
// // //         className="absolute inset-0 bg-gray-100 m-4 rounded-xl shadow-inner border border-gray-200 overflow-auto"
// // //       >
// // //         <div
// // //           ref={contentRef}
// // //           className="relative min-w-full min-h-full"
// // //           style={{ 
// // //             width: '1500px',
// // //             height: '1200px'
// // //           }}
// // //         >
// // //           <div
// // //             className="absolute inset-0"
// // //             style={{ 
// // //               transform: `scale(${zoomLevel})`, 
// // //               transformOrigin: 'center center', 
// // //             }}
// // //           >
// // //             {/* Stage/Head table area */}
// // //             <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-1/3 h-16 bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-100 rounded-lg flex items-center justify-center shadow-sm border border-indigo-200">
// // //               <span className="font-medium text-indigo-700">Stage / Head Table</span>
// // //             </div>
            
// // //             {/* Dance floor */}
// // //             <div className="absolute top-32 left-1/2 transform -translate-x-1/2 w-28 h-28 rounded-full border-4 border-yellow-200 flex items-center justify-center" style={{ background: 'radial-gradient(circle, rgba(254,249,195,1) 0%, rgba(254,240,138,1) 100%)' }}>
// // //               <div className="absolute inset-0 rounded-full" style={{ background: 'repeating-radial-gradient(circle, transparent, transparent 5px, rgba(250,204,21,0.2) 5px, rgba(250,204,21,0.2) 10px)' }}></div>
// // //               <span className="font-medium text-yellow-700 text-sm relative z-10">Dance Floor</span>
// // //             </div>
            
// // //             {/* Entrance */}
// // //             <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 w-32 h-10 flex flex-col items-center justify-end">
// // //               <span className="text-xs text-gray-500 mb-1">Entrance</span>
// // //               <div className="w-24 h-1.5 bg-gray-400 rounded-t-lg"></div>
// // //             </div>
            
// // //             {/* Tables */}
// // //             {Object.entries(dashboard.tables).map(([tableName, table]) => {
// // //               const tablePos = tablePositions[tableName] || table.position;
              
// // //               return (
// // //                 <TableComponent 
// // //                   key={tableName}
// // //                   tableName={tableName}
// // //                   table={table}
// // //                   position={tablePos}
// // //                   viewMode={viewMode}
// // //                   selectedTable={selectedTable}
// // //                   getTableColor={getTableColor}
// // //                   getTableDominantSide={getTableDominantSide}
// // //                   getTableSize={getTableSize}
// // //                   isDraggable={viewMode === 'default' && layoutMode === 'free'}
// // //                   onDragStart={() => handleDragStart(tableName)}
// // //                   onDragEnd={(_, info) => {
// // //                     handleDragEnd(tableName, {
// // //                       x: tablePos.x + info.offset.x,
// // //                       y: tablePos.y + info.offset.y
// // //                     });
// // //                   }}
// // //                   onClick={() => {
// // //                     setSelectedTable(tableName);
// // //                     setShowDetailsPanel(true);
// // //                   }}
// // //                   showName={false}
// // //                   dragConstraints={getDragConstraints()}
// // //                 />
// // //               );
// // //             })}
// // //           </div>
// // //         </div>
// // //       </div>
      
// // //       {/* Responsive Control Panel */}
// // //       <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap justify-between items-start gap-2">
// // //         <div className="flex flex-col md:flex-row gap-2">
// // //           {/* View mode controls - simplified for mobile */}
// // //           <ViewModeSelector viewMode={viewMode} setViewMode={setViewMode} />
          
// // //           {/* Layout controls toggle button */}
// // //           <button 
// // //             className="px-3 py-2 bg-white rounded-lg shadow text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors border border-gray-200 flex items-center"
// // //             onClick={() => setShowLayoutControls(!showLayoutControls)}
// // //           >
// // //             <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
// // //               <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
// // //             </svg>
// // //             Layout
// // //           </button>
// // //         </div>
        
// // //         {/* Status information - center on desktop, full width on mobile */}
// // //         <div className="hidden md:block md:mx-auto">
// // //           <StatusBar tables={dashboard.tables} />
// // //         </div>
        
// // //         {/* Action buttons */}
// // //         <div className="flex gap-2">
// // //           <ZoomControls zoomLevel={zoomLevel} setZoomLevel={setZoomLevel} />
// // //           <div className="hidden md:block">
// // //             <ActionButtons 
// // //               showOptimizationTips={showOptimizationTips} 
// // //               setShowOptimizationTips={setShowOptimizationTips} 
// // //               resetPositions={resetPositions}
// // //             />
// // //           </div>
// // //         </div>
// // //       </div>
      
// // //       {/* Mobile-only controls at bottom */}
// // //       <div className="md:hidden fixed bottom-4 left-4 right-4 flex justify-between items-center">
// // //         <ActionButtons 
// // //           showOptimizationTips={showOptimizationTips} 
// // //           setShowOptimizationTips={setShowOptimizationTips} 
// // //           resetPositions={resetPositions}
// // //         />
// // //         <StatusBar tables={dashboard.tables} mobileView={true} />
// // //       </div>
      
// // //       {/* Layout controls panel */}
// // //       <AnimatePresence>
// // //         {showLayoutControls && (
// // //           <LayoutControls 
// // //             layoutMode={layoutMode}
// // //             setLayoutMode={setLayoutMode}
// // //             gridConfig={gridConfig}
// // //             setGridConfig={setGridConfig}
// // //             onClose={() => setShowLayoutControls(false)}
// // //             onApplyGrid={generateGridPositions}
// // //           />
// // //         )}
// // //       </AnimatePresence>
      
// // //       {/* Legend - hide on mobile */}
// // //       <div className="hidden md:block">
// // //         <SmartLegend viewMode={viewMode} getTableColor={getTableColor} />
// // //       </div>
      
// // //       {/* Interactive Panels with Animations */}
// // //       <AnimatePresence>
// // //         {showDetailsPanel && selectedTable && (
// // //           <DetailsPanel 
// // //             tables={dashboard.tables}
// // //             selectedTable={selectedTable}
// // //             getTableColor={getTableColor}
// // //             onClose={() => {
// // //               setSelectedTable(null);
// // //               setShowDetailsPanel(false);
// // //             }}
// // //           />
// // //         )}
// // //         {showOptimizationTips && (
// // //           <OptimizationTipsPanel 
// // //             tips={getOptimizationTips()} 
// // //             onClose={() => setShowOptimizationTips(false)} 
// // //           />
// // //         )}
// // //       </AnimatePresence>
// // //     </div>
// // //   );
// // // };

// // // export default EnhancedWeddingFloorPlan;
// // import React, { useState, useEffect, useRef } from 'react';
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
// // import LayoutControls from './LayoutControls';
// // import { getTableColor, getTableDominantSide, getTableSize } from './utils';

// // const EnhancedWeddingFloorPlan = () => {
// //   const [selectedTable, setSelectedTable] = useState(null);
// //   const [showDetailsPanel, setShowDetailsPanel] = useState(false);
// //   const [viewMode, setViewMode] = useState('default'); // 'default', 'heatmap', 'groups'
// //   const [draggingTable, setDraggingTable] = useState(null);
// //   const [tablePositions, setTablePositions] = useState({});
// //   const [zoomLevel, setZoomLevel] = useState(1);
// //   const [showOptimizationTips, setShowOptimizationTips] = useState(false);
// //   const [dashboard, setDashboard] = useState(initialFilledTables);
// //   const [layoutMode, setLayoutMode] = useState('free'); // 'free', 'grid'
// //   const [gridConfig, setGridConfig] = useState({ rows: 3, columns: 3 });
// //   const [showLayoutControls, setShowLayoutControls] = useState(false);
// //   const floorPlanRef = useRef(null);
// //   const contentRef = useRef(null);

// //   // Load saved table positions and layout settings from localStorage on init
// //   useEffect(() => {
// //     // Load layout settings first
// //     const savedLayout = localStorage.getItem('layoutSettings');
// //     if (savedLayout) {
// //       try {
// //         const settings = JSON.parse(savedLayout);
// //         setLayoutMode(settings.mode || 'free');
// //         setGridConfig(settings.grid || { rows: 3, columns: 3 });
// //       } catch (e) {
// //         console.error("Error parsing layout settings:", e);
// //       }
// //     }
    
// //     // Then load positions
// //     const savedPositions = localStorage.getItem('tablePositions');
// //     if (savedPositions) {
// //       try {
// //         setTablePositions(JSON.parse(savedPositions));
// //       } catch (e) {
// //         console.error("Error parsing table positions:", e);
// //         initializeDefaultPositions();
// //       }
// //     } else {
// //       initializeDefaultPositions();
// //     }
// //   }, []);

// //   // Initialize default positions function
// //   const initializeDefaultPositions = () => {
// //     const positions = {};
// //     Object.entries(dashboard.tables).forEach(([tableName, table]) => {
// //       positions[tableName] = table.position;
// //     });
// //     setTablePositions(positions);
// //   };

// //   // Save positions to localStorage when they change
// //   useEffect(() => {
// //     if (Object.keys(tablePositions).length > 0) {
// //       localStorage.setItem('tablePositions', JSON.stringify(tablePositions));
// //     }
// //   }, [tablePositions]);
  
// //   // Save layout settings to localStorage when they change
// //   useEffect(() => {
// //     localStorage.setItem('layoutSettings', JSON.stringify({
// //       mode: layoutMode,
// //       grid: gridConfig
// //     }));
// //   }, [layoutMode, gridConfig]);

// //   // Handle drag start
// //   const handleDragStart = (tableName) => {
// //     setDraggingTable(tableName);
// //   };

// //   // Handle drag end
// //   const handleDragEnd = (tableName, info) => {
// //     // Get the current position
// //     const currentPos = tablePositions[tableName] || { x: 0, y: 0 };
    
// //     // Calculate new position from the drag offset
// //     const newPosition = {
// //       x: currentPos.x + info.offset.x,
// //       y: currentPos.y + info.offset.y
// //     };
    
// //     // Update state
// //     setDraggingTable(null);
// //     setTablePositions(prev => ({
// //       ...prev,
// //       [tableName]: newPosition
// //     }));
// //   };

// //   // Generate grid positions based on current configuration
// //   const generateGridPositions = () => {
// //     if (!floorPlanRef.current || !contentRef.current) return;
    
// //     const newPositions = {};
// //     const tables = Object.keys(dashboard.tables);
    
// //     // Get dimensions of the visible area for calculations
// //     const containerWidth = contentRef.current.offsetWidth;
// //     const containerHeight = contentRef.current.offsetHeight;
    
// //     // Add some padding
// //     const paddingX = 80;
// //     const paddingY = 120;
    
// //     // Calculate cell dimensions
// //     const cellWidth = (containerWidth - (paddingX * 2)) / gridConfig.columns;
// //     const cellHeight = (containerHeight - (paddingY * 2)) / gridConfig.rows;
    
// //     tables.forEach((tableName, index) => {
// //       if (index >= gridConfig.rows * gridConfig.columns) {
// //         // If we have more tables than grid cells, keep existing position or use default
// //         newPositions[tableName] = tablePositions[tableName] || dashboard.tables[tableName].position;
// //         return;
// //       }
      
// //       const row = Math.floor(index / gridConfig.columns);
// //       const col = index % gridConfig.columns;
      
// //       // Center the table within its grid cell
// //       const x = paddingX + (col * cellWidth) + (cellWidth / 2);
// //       const y = paddingY + (row * cellHeight) + (cellHeight / 2);
      
// //       newPositions[tableName] = { x, y };
// //     });
    
// //     setTablePositions(newPositions);
// //     localStorage.setItem('tablePositions', JSON.stringify(newPositions));
// //   };

// //   // Apply grid layout when config changes if that's the current mode
// //   useEffect(() => {
// //     if (layoutMode === 'grid' && floorPlanRef.current && contentRef.current) {
// //       // Use setTimeout to ensure the refs are properly set
// //       const timer = setTimeout(() => {
// //         generateGridPositions();
// //       }, 300);
// //       return () => clearTimeout(timer);
// //     }
// //   }, [gridConfig, layoutMode]);
  
// //   // Also apply grid when content size changes
// //   useEffect(() => {
// //     if (!contentRef.current) return;
    
// //     const observer = new ResizeObserver(() => {
// //       if (layoutMode === 'grid') {
// //         generateGridPositions();
// //       }
// //     });
    
// //     observer.observe(contentRef.current);
    
// //     return () => {
// //       observer.disconnect();
// //     };
// //   }, [layoutMode, contentRef.current]);

// //   // Reset positions to default
// //   const resetPositions = () => {
// //     const defaultPositions = {};
// //     Object.entries(dashboard.tables).forEach(([tableName, table]) => {
// //       defaultPositions[tableName] = table.position;
// //     });
// //     setTablePositions(defaultPositions);
// //     localStorage.setItem('tablePositions', JSON.stringify(defaultPositions));
// //   };

// //   // Get optimization tips
// //   const getOptimizationTips = () => {
// //     const tips = [];
// //     const tables = dashboard.tables;
    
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
// //       const guestsWithAccessibilityNeeds = table.guests.filter(guest => guest.hasDisability);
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

// //   // Get drag constraints based on container size
// //   const getDragConstraints = () => {
// //     if (contentRef.current) {
// //       return { 
// //         left: 0, 
// //         right: contentRef.current.offsetWidth, 
// //         top: 0, 
// //         bottom: contentRef.current.offsetHeight 
// //       };
// //     }
// //     return { left: 0, right: 1000, top: 0, bottom: 1000 };
// //   };

// //   return (
// //     <div className="relative w-full h-full bg-gray-50 overflow-hidden" style={{ minHeight: '100vh' }}>
// //       {/* Main floor area with zoom and scroll */}
// //       <div 
// //         ref={floorPlanRef}
// //         className="absolute inset-0 bg-gray-100 m-4 rounded-xl shadow-inner border border-gray-200 overflow-auto"
// //       >
// //         <div
// //           ref={contentRef}
// //           className="relative min-w-full min-h-full"
// //           style={{ 
// //             width: '1500px',
// //             height: '1200px'
// //           }}
// //         >
// //           <div
// //             className="absolute inset-0"
// //             style={{ 
// //               transform: `scale(${zoomLevel})`, 
// //               transformOrigin: 'center center', 
// //             }}
// //           >
// //             {/* Stage/Head table area */}
// //             <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-1/3 h-16 bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-100 rounded-lg flex items-center justify-center shadow-sm border border-indigo-200">
// //               <span className="font-medium text-indigo-700">Stage / Head Table</span>
// //             </div>
            
// //             {/* Dance floor */}
// //             <div className="absolute top-32 left-1/2 transform -translate-x-1/2 w-28 h-28 rounded-full border-4 border-yellow-200 flex items-center justify-center" style={{ background: 'radial-gradient(circle, rgba(254,249,195,1) 0%, rgba(254,240,138,1) 100%)' }}>
// //               <div className="absolute inset-0 rounded-full" style={{ background: 'repeating-radial-gradient(circle, transparent, transparent 5px, rgba(250,204,21,0.2) 5px, rgba(250,204,21,0.2) 10px)' }}></div>
// //               <span className="font-medium text-yellow-700 text-sm relative z-10">Dance Floor</span>
// //             </div>
            
// //             {/* Entrance */}
// //             <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 w-32 h-10 flex flex-col items-center justify-end">
// //               <span className="text-xs text-gray-500 mb-1">Entrance</span>
// //               <div className="w-24 h-1.5 bg-gray-400 rounded-t-lg"></div>
// //             </div>
            
// //             {/* Tables */}
// //             {Object.entries(dashboard.tables).map(([tableName, table]) => {
// //               const tablePos = tablePositions[tableName] || table.position;
              
// //               return (
// //                 <TableComponent 
// //                   key={tableName}
// //                   tableName={tableName}
// //                   table={table}
// //                   position={tablePos}
// //                   viewMode={viewMode}
// //                   selectedTable={selectedTable}
// //                   getTableColor={getTableColor}
// //                   getTableDominantSide={getTableDominantSide}
// //                   getTableSize={getTableSize}
// //                   isDraggable={viewMode === 'default' && layoutMode === 'free'}
// //                   onDragStart={handleDragStart}
// //                   onDragEnd={handleDragEnd}
// //                   onClick={() => {
// //                     setSelectedTable(tableName);
// //                     setShowDetailsPanel(true);
// //                   }}
// //                   showName={false}
// //                   dragConstraints={getDragConstraints()}
// //                   draggingTable={draggingTable}
// //                 />
// //               );
// //             })}
// //           </div>
// //         </div>
// //       </div>
      
// //       {/* Responsive Control Panel */}
// //       <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap justify-between items-start gap-2">
// //         <div className="flex flex-col md:flex-row gap-2">
// //           {/* View mode controls - simplified for mobile */}
// //           <ViewModeSelector viewMode={viewMode} setViewMode={setViewMode} />
          
// //           {/* Layout controls toggle button */}
// //           <button 
// //             className="px-3 py-2 bg-white rounded-lg shadow text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors border border-gray-200 flex items-center"
// //             onClick={() => setShowLayoutControls(!showLayoutControls)}
// //           >
// //             <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
// //               <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
// //             </svg>
// //             Layout
// //           </button>
// //         </div>
        
// //         {/* Status information - center on desktop, full width on mobile */}
// //         <div className="hidden md:block md:mx-auto">
// //           <StatusBar tables={dashboard.tables} />
// //         </div>
        
// //         {/* Action buttons */}
// //         <div className="flex gap-2">
// //           <ZoomControls zoomLevel={zoomLevel} setZoomLevel={setZoomLevel} />
// //           <div className="hidden md:block">
// //             <ActionButtons 
// //               showOptimizationTips={showOptimizationTips} 
// //               setShowOptimizationTips={setShowOptimizationTips} 
// //               resetPositions={resetPositions}
// //             />
// //           </div>
// //         </div>
// //       </div>
      
// //       {/* Mobile-only controls at bottom */}
// //       <div className="md:hidden fixed bottom-4 left-4 right-4 flex justify-between items-center">
// //         <ActionButtons 
// //           showOptimizationTips={showOptimizationTips} 
// //           setShowOptimizationTips={setShowOptimizationTips} 
// //           resetPositions={resetPositions}
// //         />
// //         <StatusBar tables={dashboard.tables} mobileView={true} />
// //       </div>
      
// //       {/* Layout controls panel */}
// //       <AnimatePresence>
// //         {showLayoutControls && (
// //           <LayoutControls 
// //             layoutMode={layoutMode}
// //             setLayoutMode={setLayoutMode}
// //             gridConfig={gridConfig}
// //             setGridConfig={setGridConfig}
// //             onClose={() => setShowLayoutControls(false)}
// //             onApplyGrid={generateGridPositions}
// //           />
// //         )}
// //       </AnimatePresence>
      
// //       {/* Legend - hide on mobile */}
// //       <div className="hidden md:block">
// //         <SmartLegend viewMode={viewMode} getTableColor={getTableColor} />
// //       </div>
      
// //       {/* Interactive Panels with Animations */}
// //       <AnimatePresence>
// //         {showDetailsPanel && selectedTable && (
// //           <DetailsPanel 
// //             tables={dashboard.tables}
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
// import React, { useState, useEffect, useRef, useCallback } from 'react';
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
// import LayoutControls from './LayoutControls';
// import { getTableColor, getTableDominantSide, getTableSize } from './utils';

// const EnhancedWeddingFloorPlan = () => {
//   const [selectedTable, setSelectedTable] = useState(null);
//   const [showDetailsPanel, setShowDetailsPanel] = useState(false);
//   const [viewMode, setViewMode] = useState('default'); // 'default', 'heatmap', 'groups'
//   const [draggingTable, setDraggingTable] = useState(null);
//   const [tablePositions, setTablePositions] = useState({});
//   const [zoomLevel, setZoomLevel] = useState(1);
//   const [showOptimizationTips, setShowOptimizationTips] = useState(false);
//   const [dashboard, setDashboard] = useState(initialFilledTables);
//   const [layoutMode, setLayoutMode] = useState('free'); // 'free', 'grid'
//   const [gridConfig, setGridConfig] = useState({ rows: 3, columns: 3 });
//   const [showLayoutControls, setShowLayoutControls] = useState(false);
//   const floorPlanRef = useRef(null);
//   const contentRef = useRef(null);
//   const [isInitialized, setIsInitialized] = useState(false);

//   // Load saved table positions and layout settings from localStorage on init
//   useEffect(() => {
//     // Load layout settings first
//     try {
//       const savedLayout = localStorage.getItem('layoutSettings');
//       if (savedLayout) {
//         const settings = JSON.parse(savedLayout);
//         setLayoutMode(settings.mode || 'free');
//         setGridConfig(settings.grid || { rows: 3, columns: 3 });
//       }
//     } catch (e) {
//       console.error("Error parsing layout settings:", e);
//     }
    
//     // Then load positions
//     try {
//       const savedPositions = localStorage.getItem('tablePositions');
//       if (savedPositions) {
//         setTablePositions(JSON.parse(savedPositions));
//       } else {
//         initializeDefaultPositions();
//       }
//     } catch (e) {
//       console.error("Error parsing table positions:", e);
//       initializeDefaultPositions();
//     }
    
//     setIsInitialized(true);
//   }, []);

//   // Initialize default positions function
//   const initializeDefaultPositions = () => {
//     const positions = {};
//     Object.entries(dashboard.tables).forEach(([tableName, table]) => {
//       positions[tableName] = table.position;
//     });
//     setTablePositions(positions);
//   };

//   // Save positions to localStorage when they change
//   useEffect(() => {
//     if (isInitialized && Object.keys(tablePositions).length > 0) {
//       localStorage.setItem('tablePositions', JSON.stringify(tablePositions));
//     }
//   }, [tablePositions, isInitialized]);
  
//   // Save layout settings to localStorage when they change
//   useEffect(() => {
//     if (isInitialized) {
//       localStorage.setItem('layoutSettings', JSON.stringify({
//         mode: layoutMode,
//         grid: gridConfig
//       }));
//     }
//   }, [layoutMode, gridConfig, isInitialized]);

//   // Handle drag start
//   const handleDragStart = (tableName) => {
//     setDraggingTable(tableName);
//   };

//   // Handle drag end
//   const handleDragEnd = (tableName, info) => {
//     // Get the current position
//     const currentPos = tablePositions[tableName] || { x: 0, y: 0 };
    
//     // Calculate new position from the drag offset
//     const newPosition = {
//       x: currentPos.x + info.offset.x,
//       y: currentPos.y + info.offset.y
//     };
    
//     // Update state
//     setDraggingTable(null);
//     setTablePositions(prev => ({
//       ...prev,
//       [tableName]: newPosition
//     }));
//   };

//   // Generate grid positions based on current configuration
//   const generateGridPositions = useCallback(() => {
//     if (!contentRef.current) return;
    
//     console.log("Generating grid with config:", gridConfig);
    
//     const newPositions = {};
//     const tables = Object.keys(dashboard.tables);
    
//     // Get dimensions of the visible area for calculations
//     const containerWidth = contentRef.current.offsetWidth;
//     const containerHeight = contentRef.current.offsetHeight;
    
//     // Add some padding
//     const paddingX = 100;
//     const paddingY = 140;
    
//     // Calculate cell dimensions
//     const cellWidth = (containerWidth - (paddingX * 2)) / gridConfig.columns;
//     const cellHeight = (containerHeight - (paddingY * 2)) / gridConfig.rows;
    
//     tables.forEach((tableName, index) => {
//       if (index >= gridConfig.rows * gridConfig.columns) {
//         // Handle extra tables - place them in rows below the main grid
//         const extraIndex = index - (gridConfig.rows * gridConfig.columns);
//         const extraRow = Math.floor(extraIndex / gridConfig.columns);
//         const extraCol = extraIndex % gridConfig.columns;
        
//         const x = paddingX + (extraCol * cellWidth) + (cellWidth / 2);
//         const y = paddingY + (gridConfig.rows * cellHeight) + (extraRow * 100) + 100;
        
//         newPositions[tableName] = { x, y };
//       } else {
//         // Place in normal grid
//         const row = Math.floor(index / gridConfig.columns);
//         const col = index % gridConfig.columns;
        
//         // Center the table within its grid cell
//         const x = paddingX + (col * cellWidth) + (cellWidth / 2);
//         const y = paddingY + (row * cellHeight) + (cellHeight / 2);
        
//         newPositions[tableName] = { x, y };
//       }
//     });
    
//     console.log("Generated positions:", newPositions);
    
//     setTablePositions(newPositions);
//     localStorage.setItem('tablePositions', JSON.stringify(newPositions));
//   }, [gridConfig, dashboard.tables]);

//   // Apply grid layout when config changes and we're in grid mode
//   useEffect(() => {
//     if (isInitialized && layoutMode === 'grid' && contentRef.current) {
//       // Use setTimeout to ensure the refs are properly set
//       const timer = setTimeout(() => {
//         console.log("Applying grid layout with config:", gridConfig);
//         generateGridPositions();
//       }, 300);
//       return () => clearTimeout(timer);
//     }
//   }, [gridConfig, layoutMode, isInitialized, generateGridPositions]);
  
//   // Reset positions to default
//   const resetPositions = () => {
//     const defaultPositions = {};
//     Object.entries(dashboard.tables).forEach(([tableName, table]) => {
//       defaultPositions[tableName] = table.position;
//     });
//     setTablePositions(defaultPositions);
//     localStorage.setItem('tablePositions', JSON.stringify(defaultPositions));
//   };

//   // Get optimization tips
//   const getOptimizationTips = () => {
//     const tips = [];
//     const tables = dashboard.tables;
    
//     // Check Standard Table 3 with low occupancy
//     if (tables['Standard Table 3'].filled < tables['Standard Table 3'].capacity * 0.75) {
//       tips.push({
//         severity: 'warning',
//         message: 'Standard Table 3 is only half occupied. Consider adding more guests.',
//         action: 'Fill'
//       });
//     }
    
//     // Check for VIPs at non-VIP tables
//     const standardTables = Object.entries(tables).filter(([name]) => name.includes('Standard'));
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
//     const nonAccessibilityTables = Object.entries(tables).filter(([name]) => !name.includes('Accessibility'));
//     for (const [tableName, table] of nonAccessibilityTables) {
//       const guestsWithAccessibilityNeeds = table.guests.filter(guest => guest.hasDisability);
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

//   // Get drag constraints based on container size
//   const getDragConstraints = () => {
//     if (contentRef.current) {
//       return { 
//         left: 0, 
//         right: contentRef.current.offsetWidth, 
//         top: 0, 
//         bottom: contentRef.current.offsetHeight 
//       };
//     }
//     return { left: 0, right: 1000, top: 0, bottom: 1000 };
//   };

//   const handleLayoutModeChange = (mode) => {
//     setLayoutMode(mode);
//     if (mode === 'grid') {
//       // Apply grid layout right away when switching to grid mode
//       setTimeout(() => {
//         generateGridPositions();
//       }, 100);
//     }
//   };

//   return (
//     <div className="relative w-full h-full bg-gray-50 overflow-hidden" style={{ minHeight: '100vh' }}>
//       {/* Main floor area with zoom and scroll */}
//       <div 
//         ref={floorPlanRef}
//         className="absolute inset-0 bg-gray-100 m-4 rounded-xl shadow-inner border border-gray-200 overflow-auto"
//       >
//         <div
//           ref={contentRef}
//           className="relative min-w-full min-h-full"
//           style={{ 
//             width: '1500px',
//             height: '1200px'
//           }}
//         >
//           <div
//             className="absolute inset-0"
//             style={{ 
//               transform: `scale(${zoomLevel})`, 
//               transformOrigin: 'center center', 
//             }}
//           >
//             {/* Stage/Head table area */}
//             <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-1/3 h-16 bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-100 rounded-lg flex items-center justify-center shadow-sm border border-indigo-200">
//               <span className="font-medium text-indigo-700">Stage / Head Table</span>
//             </div>
            
//             {/* Dance floor */}
//             <div className="absolute top-32 left-1/2 transform -translate-x-1/2 w-28 h-28 rounded-full border-4 border-yellow-200 flex items-center justify-center" style={{ background: 'radial-gradient(circle, rgba(254,249,195,1) 0%, rgba(254,240,138,1) 100%)' }}>
//               <div className="absolute inset-0 rounded-full" style={{ background: 'repeating-radial-gradient(circle, transparent, transparent 5px, rgba(250,204,21,0.2) 5px, rgba(250,204,21,0.2) 10px)' }}></div>
//               <span className="font-medium text-yellow-700 text-sm relative z-10">Dance Floor</span>
//             </div>
            
//             {/* Entrance */}
//             <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 w-32 h-10 flex flex-col items-center justify-end">
//               <span className="text-xs text-gray-500 mb-1">Entrance</span>
//               <div className="w-24 h-1.5 bg-gray-400 rounded-t-lg"></div>
//             </div>
            
//             {/* Tables */}
//             {Object.entries(dashboard.tables).map(([tableName, table]) => {
//               const tablePos = tablePositions[tableName] || table.position;
              
//               return (
//                 <TableComponent 
//                   key={tableName}
//                   tableName={tableName}
//                   table={table}
//                   position={tablePos}
//                   viewMode={viewMode}
//                   selectedTable={selectedTable}
//                   getTableColor={getTableColor}
//                   getTableDominantSide={getTableDominantSide}
//                   getTableSize={getTableSize}
//                   isDraggable={viewMode === 'default' && layoutMode === 'free'}
//                   onDragStart={handleDragStart}
//                   onDragEnd={handleDragEnd}
//                   onClick={() => {
//                     setSelectedTable(tableName);
//                     setShowDetailsPanel(true);
//                   }}
//                   showName={false}
//                   dragConstraints={getDragConstraints()}
//                   draggingTable={draggingTable}
//                 />
//               );
//             })}
//           </div>
//         </div>
//       </div>
      
//       {/* Responsive Control Panel */}
//       <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap justify-between items-start gap-2">
//         <div className="flex flex-col md:flex-row gap-2">
//           {/* View mode controls - simplified for mobile */}
//           <ViewModeSelector viewMode={viewMode} setViewMode={setViewMode} />
          
//           {/* Layout controls toggle button */}
//           <button 
//             className="px-3 py-2 bg-white rounded-lg shadow text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors border border-gray-200 flex items-center"
//             onClick={() => setShowLayoutControls(!showLayoutControls)}
//           >
//             <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
//               <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
//             </svg>
//             Layout
//           </button>
//         </div>
        
//         {/* Status information - center on desktop, full width on mobile */}
//         <div className="hidden md:block md:mx-auto">
//           <StatusBar tables={dashboard.tables} />
//         </div>
        
//         {/* Action buttons */}
//         <div className="flex gap-2">
//           <ZoomControls zoomLevel={zoomLevel} setZoomLevel={setZoomLevel} />
//           <div className="hidden md:block">
//             <ActionButtons 
//               showOptimizationTips={showOptimizationTips} 
//               setShowOptimizationTips={setShowOptimizationTips} 
//               resetPositions={resetPositions}
//             />
//           </div>
//         </div>
//       </div>
      
//       {/* Mobile-only controls at bottom */}
//       <div className="md:hidden fixed bottom-4 left-4 right-4 flex justify-between items-center">
//         <ActionButtons 
//           showOptimizationTips={showOptimizationTips} 
//           setShowOptimizationTips={setShowOptimizationTips} 
//           resetPositions={resetPositions}
//         />
//         <StatusBar tables={dashboard.tables} mobileView={true} />
//       </div>
      
//       {/* Layout controls panel */}
//       <AnimatePresence>
//         {showLayoutControls && (
//           <LayoutControls 
//             layoutMode={layoutMode}
//             setLayoutMode={handleLayoutModeChange}
//             gridConfig={gridConfig}
//             setGridConfig={setGridConfig}
//             onClose={() => setShowLayoutControls(false)}
//             onApplyGrid={generateGridPositions}
//           />
//         )}
//       </AnimatePresence>
      
//       {/* Legend - hide on mobile */}
//       <div className="hidden md:block">
//         <SmartLegend viewMode={viewMode} getTableColor={getTableColor} />
//       </div>
      
//       {/* Interactive Panels with Animations */}
//       <AnimatePresence>
//         {showDetailsPanel && selectedTable && (
//           <DetailsPanel 
//             tables={dashboard.tables}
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
import React, { useState, useEffect, useRef, useCallback } from 'react';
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
import LayoutControls from './LayoutControls';
import { getTableColor, getTableDominantSide, getTableSize } from './utils';

const EnhancedWeddingFloorPlan = () => {
  const [selectedTable, setSelectedTable] = useState(null);
  const [showDetailsPanel, setShowDetailsPanel] = useState(false);
  const [viewMode, setViewMode] = useState('default'); // 'default', 'heatmap', 'groups'
  const [draggingTable, setDraggingTable] = useState(null);
  const [tablePositions, setTablePositions] = useState({});
  const [zoomLevel, setZoomLevel] = useState(1);
  const [showOptimizationTips, setShowOptimizationTips] = useState(false);
  const [dashboard, setDashboard] = useState(initialFilledTables);
  const [layoutMode, setLayoutMode] = useState('free'); // 'free', 'grid'
  const [gridConfig, setGridConfig] = useState({ rows: 3, columns: 3 });
  const [showLayoutControls, setShowLayoutControls] = useState(false);
  const floorPlanRef = useRef(null);
  const contentRef = useRef(null);
  const [isInitialized, setIsInitialized] = useState(false);
  
  // Get table count for the layout controls
  const tableCount = Object.keys(dashboard.tables).length;

  // Load saved table positions and layout settings from localStorage on init
  useEffect(() => {
    // Load layout settings first
    try {
      const savedLayout = localStorage.getItem('layoutSettings');
      if (savedLayout) {
        const settings = JSON.parse(savedLayout);
        setLayoutMode(settings.mode || 'free');
        
        // Validate the saved grid configuration
        const savedConfig = settings.grid || { rows: 3, columns: 3 };
        if (savedConfig.rows * savedConfig.columns >= tableCount) {
          setGridConfig(savedConfig);
        } else {
          // If invalid, calculate a better configuration
          const defaultRows = Math.ceil(Math.sqrt(tableCount));
          const defaultCols = Math.ceil(tableCount / defaultRows);
          setGridConfig({ rows: defaultRows, columns: defaultCols });
        }
      } else {
        // Set default grid configuration based on table count
        const defaultRows = Math.ceil(Math.sqrt(tableCount));
        const defaultCols = Math.ceil(tableCount / defaultRows);
        setGridConfig({ rows: defaultRows, columns: defaultCols });
      }
    } catch (e) {
      console.error("Error parsing layout settings:", e);
      
      // Set fallback grid configuration
      const defaultRows = Math.ceil(Math.sqrt(tableCount));
      const defaultCols = Math.ceil(tableCount / defaultRows);
      setGridConfig({ rows: defaultRows, columns: defaultCols });
    }
    
    // Then load positions
    try {
      const savedPositions = localStorage.getItem('tablePositions');
      if (savedPositions) {
        setTablePositions(JSON.parse(savedPositions));
      } else {
        initializeDefaultPositions();
      }
    } catch (e) {
      console.error("Error parsing table positions:", e);
      initializeDefaultPositions();
    }
    
    setIsInitialized(true);
  }, [tableCount]);

  // Initialize default positions function
  const initializeDefaultPositions = () => {
    const positions = {};
    Object.entries(dashboard.tables).forEach(([tableName, table]) => {
      positions[tableName] = table.position;
    });
    setTablePositions(positions);
  };

  // Save positions to localStorage when they change
  useEffect(() => {
    if (isInitialized && Object.keys(tablePositions).length > 0) {
      localStorage.setItem('tablePositions', JSON.stringify(tablePositions));
    }
  }, [tablePositions, isInitialized]);
  
  // Save layout settings to localStorage when they change
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem('layoutSettings', JSON.stringify({
        mode: layoutMode,
        grid: gridConfig
      }));
    }
  }, [layoutMode, gridConfig, isInitialized]);

  // Handle drag start
  const handleDragStart = (tableName) => {
    setDraggingTable(tableName);
  };

  // Handle drag end
  const handleDragEnd = (tableName, info) => {
    // Get the current position
    const currentPos = tablePositions[tableName] || { x: 0, y: 0 };
    
    // Calculate new position from the drag offset
    const newPosition = {
      x: currentPos.x + info.offset.x,
      y: currentPos.y + info.offset.y
    };
    
    // Update state
    setDraggingTable(null);
    setTablePositions(prev => ({
      ...prev,
      [tableName]: newPosition
    }));
  };

  // Generate grid positions based on current configuration
  const generateGridPositions = useCallback(() => {
    if (!contentRef.current) return;
    
    console.log("Generating grid with config:", gridConfig);
    
    const newPositions = {};
    const tables = Object.keys(dashboard.tables);
    
    // Check if grid has enough cells for tables
    if (gridConfig.rows * gridConfig.columns < tables.length) {
      console.warn("Grid configuration too small for table count, adjusting...");
      const newRows = Math.ceil(tables.length / gridConfig.columns);
      setGridConfig(prev => ({ ...prev, rows: newRows }));
      return; // Wait for state update to trigger this function again
    }
    
    // Get dimensions of the visible area for calculations
    const containerWidth = contentRef.current.offsetWidth;
    const containerHeight = contentRef.current.offsetHeight;
    
    // Add some padding
    const paddingX = 100;
    const paddingY = 140;
    
    // Calculate cell dimensions
    const cellWidth = (containerWidth - (paddingX * 2)) / gridConfig.columns;
    const cellHeight = (containerHeight - (paddingY * 2)) / gridConfig.rows;
    
    tables.forEach((tableName, index) => {
      // Calculate which cell this table should go in
      const row = Math.floor(index / gridConfig.columns);
      const col = index % gridConfig.columns;
      
      // Center the table within its grid cell
      const x = paddingX + (col * cellWidth) + (cellWidth / 2);
      const y = paddingY + (row * cellHeight) + (cellHeight / 2);
      
      newPositions[tableName] = { x, y };
    });
    
    console.log("Generated positions:", newPositions);
    
    setTablePositions(newPositions);
    localStorage.setItem('tablePositions', JSON.stringify(newPositions));
  }, [gridConfig, dashboard.tables]);

  // Apply grid layout when config changes and we're in grid mode
  useEffect(() => {
    if (isInitialized && layoutMode === 'grid' && contentRef.current) {
      // Use setTimeout to ensure the refs are properly set
      const timer = setTimeout(() => {
        generateGridPositions();
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [gridConfig, layoutMode, isInitialized, generateGridPositions]);
  
  // Reset positions to default
  const resetPositions = () => {
    const defaultPositions = {};
    Object.entries(dashboard.tables).forEach(([tableName, table]) => {
      defaultPositions[tableName] = table.position;
    });
    setTablePositions(defaultPositions);
    localStorage.setItem('tablePositions', JSON.stringify(defaultPositions));
  };

  // Get optimization tips
  const getOptimizationTips = () => {
    const tips = [];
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

  // Get drag constraints based on container size
  const getDragConstraints = () => {
    if (contentRef.current) {
      return { 
        left: 0, 
        right: contentRef.current.offsetWidth, 
        top: 0, 
        bottom: contentRef.current.offsetHeight 
      };
    }
    return { left: 0, right: 1000, top: 0, bottom: 1000 };
  };

  const handleLayoutModeChange = (mode) => {
    setLayoutMode(mode);
    if (mode === 'grid') {
      // Apply grid layout right away when switching to grid mode
      setTimeout(() => {
        generateGridPositions();
      }, 100);
    }
  };

  return (
    <div className="relative w-full h-full bg-gray-50 overflow-hidden" style={{ minHeight: '100vh' }}>
      {/* Main floor area with zoom and scroll */}
      <div 
        ref={floorPlanRef}
        className="absolute inset-0 bg-gray-100 m-4 rounded-xl shadow-inner border border-gray-200 overflow-auto"
      >
        <div
          ref={contentRef}
          className="relative min-w-full min-h-full"
          style={{ 
            width: '1500px',
            height: '1200px'
          }}
        >
          <div
            className="absolute inset-0"
            style={{ 
              transform: `scale(${zoomLevel})`, 
              transformOrigin: 'center center', 
            }}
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
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 w-32 h-10 flex flex-col items-center justify-end">
              <span className="text-xs text-gray-500 mb-1">Entrance</span>
              <div className="w-24 h-1.5 bg-gray-400 rounded-t-lg"></div>
            </div>
            
            {/* Tables */}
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
                  isDraggable={viewMode === 'default' && layoutMode === 'free'}
                  onDragStart={handleDragStart}
                  onDragEnd={handleDragEnd}
                  onClick={() => {
                    setSelectedTable(tableName);
                    setShowDetailsPanel(true);
                  }}
                  showName={false}
                  dragConstraints={getDragConstraints()}
                  draggingTable={draggingTable}
                />
              );
            })}
          </div>
        </div>
      </div>
      
      {/* Responsive Control Panel */}
      <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap justify-between items-start gap-2">
        <div className="flex flex-col md:flex-row gap-2">
          {/* View mode controls - simplified for mobile */}
          <ViewModeSelector viewMode={viewMode} setViewMode={setViewMode} />
          
          {/* Layout controls toggle button */}
          <button 
            className="px-3 py-2 bg-white rounded-lg shadow text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors border border-gray-200 flex items-center"
            onClick={() => setShowLayoutControls(!showLayoutControls)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
              <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            Layout
          </button>
        </div>
        
        {/* Status information - center on desktop, full width on mobile */}
        <div className="hidden md:block md:mx-auto">
          <StatusBar tables={dashboard.tables} />
        </div>
        
        {/* Action buttons */}
        <div className="flex gap-2">
          <ZoomControls zoomLevel={zoomLevel} setZoomLevel={setZoomLevel} />
          <div className="hidden md:block">
            <ActionButtons 
              showOptimizationTips={showOptimizationTips} 
              setShowOptimizationTips={setShowOptimizationTips} 
              resetPositions={resetPositions}
            />
          </div>
        </div>
      </div>
      
      {/* Mobile-only controls at bottom */}
      <div className="md:hidden fixed bottom-4 left-4 right-4 flex justify-between items-center">
        <ActionButtons 
          showOptimizationTips={showOptimizationTips} 
          setShowOptimizationTips={setShowOptimizationTips} 
          resetPositions={resetPositions}
        />
        <StatusBar tables={dashboard.tables} mobileView={true} />
      </div>
      
      {/* Layout controls panel */}
      <AnimatePresence>
        {showLayoutControls && (
          <LayoutControls 
            layoutMode={layoutMode}
            setLayoutMode={handleLayoutModeChange}
            gridConfig={gridConfig}
            setGridConfig={setGridConfig}
            onClose={() => setShowLayoutControls(false)}
            onApplyGrid={generateGridPositions}
            tableCount={tableCount}
          />
        )}
      </AnimatePresence>
      
      {/* Legend - hide on mobile */}
      <div className="hidden md:block">
        <SmartLegend viewMode={viewMode} getTableColor={getTableColor} />
      </div>
      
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