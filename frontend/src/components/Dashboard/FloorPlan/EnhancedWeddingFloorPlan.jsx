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

//   // Get table count for the layout controls
//   const tableCount = Object.keys(dashboard.tables).length;

//   // Load saved table positions and layout settings from localStorage on init
//   useEffect(() => {
//     // Load layout settings first
//     try {
//       const savedLayout = localStorage.getItem('layoutSettings');
//       if (savedLayout) {
//         const settings = JSON.parse(savedLayout);
//         setLayoutMode(settings.mode || 'free');

//         // Validate the saved grid configuration
//         const savedConfig = settings.grid || { rows: 3, columns: 3 };
//         if (savedConfig.rows * savedConfig.columns >= tableCount) {
//           setGridConfig(savedConfig);
//         } else {
//           // If invalid, calculate a better configuration
//           const defaultRows = Math.ceil(Math.sqrt(tableCount));
//           const defaultCols = Math.ceil(tableCount / defaultRows);
//           setGridConfig({ rows: defaultRows, columns: defaultCols });
//         }
//       } else {
//         // Set default grid configuration based on table count
//         const defaultRows = Math.ceil(Math.sqrt(tableCount));
//         const defaultCols = Math.ceil(tableCount / defaultRows);
//         setGridConfig({ rows: defaultRows, columns: defaultCols });
//       }
//     } catch (e) {
//       console.error("Error parsing layout settings:", e);

//       // Set fallback grid configuration
//       const defaultRows = Math.ceil(Math.sqrt(tableCount));
//       const defaultCols = Math.ceil(tableCount / defaultRows);
//       setGridConfig({ rows: defaultRows, columns: defaultCols });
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
//   }, [tableCount]);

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

//     // Check if grid has enough cells for tables
//     if (gridConfig.rows * gridConfig.columns < tables.length) {
//       console.warn("Grid configuration too small for table count, adjusting...");
//       const newRows = Math.ceil(tables.length / gridConfig.columns);
//       setGridConfig(prev => ({ ...prev, rows: newRows }));
//       return; // Wait for state update to trigger this function again
//     }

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
//       // Calculate which cell this table should go in
//       const row = Math.floor(index / gridConfig.columns);
//       const col = index % gridConfig.columns;

//       // Center the table within its grid cell
//       const x = paddingX + (col * cellWidth) + (cellWidth / 2);
//       const y = paddingY + (row * cellHeight) + (cellHeight / 2);

//       newPositions[tableName] = { x, y };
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
//             tableCount={tableCount}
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
import React, { useState, useEffect, useRef, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { initialFilledTables } from "../EventSeating/seed";
import TableComponent from "./TableComponent";
import DetailsPanel from "./DetailsPanel";
import OptimizationTipsPanel from "./OptimizationTipsPanel";
import ViewModeSelector from "./ViewModeSelector";
import ZoomControls from "./ZoomControls";
import StatusBar from "./StatusBar";
import SmartLegend from "./SmartLegend";
import ActionButtons from "./ActionButtons";
import LayoutControls from "./LayoutControls";
import { getTableColor, getTableDominantSide, getTableSize } from "./utils";

const EnhancedWeddingFloorPlan = () => {
  const [selectedTable, setSelectedTable] = useState(null);
  const [showDetailsPanel, setShowDetailsPanel] = useState(false);
  const [viewMode, setViewMode] = useState("default"); // 'default', 'heatmap', 'groups'
  const [draggingTable, setDraggingTable] = useState(null);
  const [tablePositions, setTablePositions] = useState({});
  const [zoomLevel, setZoomLevel] = useState(1);
  const [showOptimizationTips, setShowOptimizationTips] = useState(false);
  const [dashboard, setDashboard] = useState(initialFilledTables);
  const [layoutMode, setLayoutMode] = useState("free"); // 'free', 'grid'
  const [gridConfig, setGridConfig] = useState({ rows: 3, columns: 3 });
  const [gridPositions, setGridPositions] = useState({}); // Track grid positions (row/column)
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
      const savedLayout = localStorage.getItem("layoutSettings");
      if (savedLayout) {
        const settings = JSON.parse(savedLayout);
        setLayoutMode(settings.mode || "free");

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
      const savedPositions = localStorage.getItem("tablePositions");
      if (savedPositions) {
        setTablePositions(JSON.parse(savedPositions));
      } else {
        initializeDefaultPositions();
      }
    } catch (e) {
      console.error("Error parsing table positions:", e);
      initializeDefaultPositions();
    }

    // Try to load grid positions
    try {
      const savedGridPositions = localStorage.getItem("gridPositions");
      if (savedGridPositions) {
        setGridPositions(JSON.parse(savedGridPositions));
      }
    } catch (e) {
      console.error("Error parsing grid positions:", e);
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
      localStorage.setItem("tablePositions", JSON.stringify(tablePositions));
    }
  }, [tablePositions, isInitialized]);

  // Save grid positions to localStorage when they change
  useEffect(() => {
    if (isInitialized && Object.keys(gridPositions).length > 0) {
      localStorage.setItem("gridPositions", JSON.stringify(gridPositions));
    }
  }, [gridPositions, isInitialized]);

  // Save layout settings to localStorage when they change
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem(
        "layoutSettings",
        JSON.stringify({
          mode: layoutMode,
          grid: gridConfig,
        })
      );
    }
  }, [layoutMode, gridConfig, isInitialized]);

  // Handle drag start
  const handleDragStart = (tableName) => {
    setDraggingTable(tableName);
  };

  // Handle drag end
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

  //     // If in free mode, clear grid position for this table
  //     if (layoutMode === 'free') {
  //       setGridPositions(prev => {
  //         const newPositions = { ...prev };
  //         delete newPositions[tableName];
  //         return newPositions;
  //       });
  //     }
  //   };
  // Handle drag end
  const handleDragEnd = (tableName, info) => {
    console.log(`Drag ended for ${tableName}`, info);

    // Get the current position
    const currentPos = tablePositions[tableName] || { x: 0, y: 0 };

    // Calculate new position from the drag offset
    const newPosition = {
      x: currentPos.x + info.offset.x,
      y: currentPos.y + info.offset.y,
    };

    console.log("New position:", newPosition);

    // Update state
    setDraggingTable(null);
    setTablePositions((prev) => ({
      ...prev,
      [tableName]: newPosition,
    }));

    // If in free mode, clear grid position for this table
    if (layoutMode === "free") {
      setGridPositions((prev) => {
        const newPositions = { ...prev };
        delete newPositions[tableName];
        return newPositions;
      });
    }
  };

  // Generate grid positions based on current configuration
  const generateGridPositions = useCallback(() => {
    if (!contentRef.current) return;

    console.log("Generating grid with config:", gridConfig);

    const newPositions = {};
    const newGridInfo = {};
    const tables = Object.keys(dashboard.tables);

    // Check if grid has enough cells for tables
    if (gridConfig.rows * gridConfig.columns < tables.length) {
      console.warn(
        "Grid configuration too small for table count, adjusting..."
      );
      const newRows = Math.ceil(tables.length / gridConfig.columns);
      setGridConfig((prev) => ({ ...prev, rows: newRows }));
      return; // Wait for state update to trigger this function again
    }

    // Get dimensions of the visible area for calculations
    const containerWidth = contentRef.current.offsetWidth;
    const containerHeight = contentRef.current.offsetHeight;

    // Add some padding
    const paddingX = 100;
    const paddingY = 140;

    // Calculate cell dimensions
    const cellWidth = (containerWidth - paddingX * 2) / gridConfig.columns;
    const cellHeight = (containerHeight - paddingY * 2) / gridConfig.rows;

    tables.forEach((tableName, index) => {
      // Calculate which cell this table should go in
      const row = Math.floor(index / gridConfig.columns);
      const col = index % gridConfig.columns;

      // Store grid position info
      newGridInfo[tableName] = { row: row + 1, col: col + 1 }; // 1-based indexing for display

      // Center the table within its grid cell
      const x = paddingX + col * cellWidth + cellWidth / 2;
      const y = paddingY + row * cellHeight + cellHeight / 2;

      newPositions[tableName] = { x, y };
    });

    console.log("Generated positions:", newPositions);
    console.log("Grid info:", newGridInfo);

    setTablePositions(newPositions);
    setGridPositions(newGridInfo);
    localStorage.setItem("tablePositions", JSON.stringify(newPositions));
    localStorage.setItem("gridPositions", JSON.stringify(newGridInfo));
  }, [gridConfig, dashboard.tables]);

  // Apply grid layout when config changes and we're in grid mode
  useEffect(() => {
    if (isInitialized && layoutMode === "grid" && contentRef.current) {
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
    localStorage.setItem("tablePositions", JSON.stringify(defaultPositions));

    // Clear grid positions
    localStorage.removeItem("gridPositions");
    localStorage.removeItem("tablePositions");
    localStorage.removeItem('layoutSettings');
    setLayoutMode('free');
    setGridPositions({});
  };

  // Get optimization tips
  const getOptimizationTips = () => {
    const tips = [];
    const tables = dashboard.tables;

    // Check Standard Table 3 with low occupancy
    if (
      tables["Standard Table 3"].filled <
      tables["Standard Table 3"].capacity * 0.75
    ) {
      tips.push({
        severity: "warning",
        message:
          "Standard Table 3 is only half occupied. Consider adding more guests.",
        action: "Fill",
      });
    }

    // Check for VIPs at non-VIP tables
    const standardTables = Object.entries(tables).filter(([name]) =>
      name.includes("Standard")
    );
    for (const [tableName, table] of standardTables) {
      const vipGuests = table.guests.filter((guest) =>
        guest.hierarchy.includes("VIP")
      );
      if (vipGuests.length > 0) {
        tips.push({
          severity: "info",
          message: `${tableName} has VIP guests (${vipGuests
            .map((g) => g.name)
            .join(
              ", "
            )}). Consider moving to VIP tables if space becomes available.`,
          action: "Review",
        });
      }
    }

    // Check for accessibility needs not at accessibility tables
    const nonAccessibilityTables = Object.entries(tables).filter(
      ([name]) => !name.includes("Accessibility")
    );
    for (const [tableName, table] of nonAccessibilityTables) {
      const guestsWithAccessibilityNeeds = table.guests.filter(
        (guest) => guest.hasDisability
      );
      if (guestsWithAccessibilityNeeds.length > 0) {
        tips.push({
          severity: "medium",
          message: `${tableName} has guests with accessibility needs (${guestsWithAccessibilityNeeds
            .map((g) => g.name)
            .join(", ")}). Monitor if they need accommodation.`,
          action: "Monitor",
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
        bottom: contentRef.current.offsetHeight,
      };
    }
    return { left: 0, right: 1000, top: 0, bottom: 1000 };
  };

  const handleLayoutModeChange = (mode) => {
    setLayoutMode(mode);
    if (mode === "grid") {
      // Apply grid layout right away when switching to grid mode
      setTimeout(() => {
        generateGridPositions();
      }, 100);
    }
  };

  return (
    <div
      className="relative w-full h-full bg-gray-50 overflow-hidden"
      style={{ minHeight: "100vh" }}
    >
      {/* Main floor area with zoom and scroll */}
      <div
        ref={floorPlanRef}
        className="absolute inset-0 bg-gray-100 m-4 rounded-xl shadow-inner border border-gray-200 overflow-auto"
      >
        <div
          ref={contentRef}
          className="relative min-w-full min-h-full"
          style={{
            width: "1500px",
            height: "1200px",
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              transform: `scale(${zoomLevel})`,
              transformOrigin: "center center",
            }}
          >
            {/* Stage/Head table area */}
            <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-1/3 h-16 bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-100 rounded-lg flex items-center justify-center shadow-sm border border-indigo-200">
              <span className="font-medium text-indigo-700">
                Stage / Head Table
              </span>
            </div>

            {/* Dance floor */}
            <div
              className="absolute top-32 left-1/2 transform -translate-x-1/2 w-28 h-28 rounded-full border-4 border-yellow-200 flex items-center justify-center"
              style={{
                background:
                  "radial-gradient(circle, rgba(254,249,195,1) 0%, rgba(254,240,138,1) 100%)",
              }}
            >
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "repeating-radial-gradient(circle, transparent, transparent 5px, rgba(250,204,21,0.2) 5px, rgba(250,204,21,0.2) 10px)",
                }}
              ></div>
              <span className="font-medium text-yellow-700 text-sm relative z-10">
                Dance Floor
              </span>
            </div>

            {/* Entrance */}
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 w-32 h-10 flex flex-col items-center justify-end">
              <span className="text-xs text-gray-500 mb-1">Entrance</span>
              <div className="w-24 h-1.5 bg-gray-400 rounded-t-lg"></div>
            </div>

            {/* Tables */}
            {Object.entries(dashboard.tables).map(([tableName, table]) => {
              const tablePos = tablePositions[tableName] || table.position;
              const gridInfo =
                layoutMode === "grid" ? gridPositions[tableName] : null;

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
                  isDraggable={viewMode === "default" && layoutMode === "free"}
                  onDragStart={handleDragStart}
                  onDragEnd={handleDragEnd}
                  onClick={() => {
                    setSelectedTable(tableName);
                    setShowDetailsPanel(true);
                  }}
                  showName={false}
                  dragConstraints={getDragConstraints()}
                  draggingTable={draggingTable}
                  gridInfo={gridInfo}
                  layoutMode={layoutMode} // Add this prop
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
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 mr-1"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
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
            gridInfo={gridPositions} // Pass grid position info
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
