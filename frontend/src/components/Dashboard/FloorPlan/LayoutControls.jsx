// // // import React from 'react';
// // // import { motion } from 'framer-motion';

// // // const LayoutControls = ({ 
// // //   layoutMode, 
// // //   setLayoutMode, 
// // //   gridConfig, 
// // //   setGridConfig, 
// // //   onClose,
// // //   onApplyGrid
// // // }) => {
// // //   // Handler for row count change
// // //   const handleRowChange = (e) => {
// // //     const rows = parseInt(e.target.value);
// // //     if (rows >= 1 && rows <= 10) {
// // //       setGridConfig(prev => ({ ...prev, rows }));
// // //     }
// // //   };

// // //   // Handler for column count change
// // //   const handleColumnChange = (e) => {
// // //     const columns = parseInt(e.target.value);
// // //     if (columns >= 1 && columns <= 10) {
// // //       setGridConfig(prev => ({ ...prev, columns }));
// // //     }
// // //   };

// // //   return (
// // //     <motion.div
// // //       initial={{ opacity: 0, y: -20 }}
// // //       animate={{ opacity: 1, y: 0 }}
// // //       exit={{ opacity: 0, y: -20 }}
// // //       className="absolute left-4 top-20 bg-white p-4 rounded-xl shadow-lg border border-gray-200 z-20 w-80"
// // //     >
// // //       <div className="flex justify-between items-center mb-3">
// // //         <h3 className="font-bold text-gray-800 flex items-center">
// // //           <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
// // //             <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
// // //           </svg>
// // //           Layout Settings
// // //         </h3>
// // //         <button
// // //           className="text-gray-500 hover:text-gray-700"
// // //           onClick={onClose}
// // //         >
// // //           <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
// // //             <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
// // //           </svg>
// // //         </button>
// // //       </div>

// // //       <div className="space-y-4">
// // //         {/* Layout Mode Selection */}
// // //         <div>
// // //           <label className="block text-sm font-medium text-gray-700 mb-2">Layout Mode</label>
// // //           <div className="flex gap-2">
// // //             <button
// // //               className={`px-3 py-2 text-sm rounded-lg border ${
// // //                 layoutMode === 'free'
// // //                   ? 'bg-blue-50 border-blue-300 text-blue-800'
// // //                   : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
// // //               }`}
// // //               onClick={() => setLayoutMode('free')}
// // //             >
// // //               Free Placement
// // //             </button>
// // //             <button
// // //               className={`px-3 py-2 text-sm rounded-lg border ${
// // //                 layoutMode === 'grid'
// // //                   ? 'bg-blue-50 border-blue-300 text-blue-800'
// // //                   : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
// // //               }`}
// // //               onClick={() => setLayoutMode('grid')}
// // //             >
// // //               Grid Layout
// // //             </button>
// // //           </div>
// // //         </div>

// // //         {/* Grid Configuration */}
// // //         {layoutMode === 'grid' && (
// // //           <div>
// // //             <label className="block text-sm font-medium text-gray-700 mb-2">Grid Configuration</label>
// // //             <div className="flex gap-3 mb-3">
// // //               <div>
// // //                 <label className="block text-xs text-gray-500 mb-1">Rows</label>
// // //                 <input
// // //                   type="number"
// // //                   min="1"
// // //                   max="10"
// // //                   value={gridConfig.rows}
// // //                   onChange={handleRowChange}
// // //                   className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
// // //                 />
// // //               </div>
// // //               <div>
// // //                 <label className="block text-xs text-gray-500 mb-1">Columns</label>
// // //                 <input
// // //                   type="number"
// // //                   min="1"
// // //                   max="10"
// // //                   value={gridConfig.columns}
// // //                   onChange={handleColumnChange}
// // //                   className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
// // //                 />
// // //               </div>
// // //             </div>
// // //             <button
// // //               className="w-full py-2 bg-blue-100 text-blue-800 rounded-lg text-sm font-medium hover:bg-blue-200 transition-colors"
// // //               onClick={onApplyGrid}
// // //             >
// // //               Apply Grid Layout
// // //             </button>
// // //           </div>
// // //         )}

// // //         {/* Information Text */}
// // //         <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
// // //           <p className="mb-1">
// // //             <span className="font-medium">Free Placement:</span> Tables can be dragged anywhere
// // //           </p>
// // //           <p>
// // //             <span className="font-medium">Grid Layout:</span> Tables arranged in an organized grid
// // //           </p>
// // //         </div>
// // //       </div>
// // //     </motion.div>
// // //   );
// // // };

// // // export default LayoutControls;
// // import React, { useState } from 'react';
// // import { motion } from 'framer-motion';

// // const LayoutControls = ({ 
// //   layoutMode, 
// //   setLayoutMode, 
// //   gridConfig, 
// //   setGridConfig, 
// //   onClose,
// //   onApplyGrid
// // }) => {
// //   // Use local state to track changes before applying
// //   const [localRows, setLocalRows] = useState(gridConfig.rows);
// //   const [localColumns, setLocalColumns] = useState(gridConfig.columns);

// //   // Handler for row count change
// //   const handleRowChange = (e) => {
// //     const rows = parseInt(e.target.value);
// //     if (rows >= 1 && rows <= 10) {
// //       setLocalRows(rows);
// //     }
// //   };

// //   // Handler for column count change
// //   const handleColumnChange = (e) => {
// //     const columns = parseInt(e.target.value);
// //     if (columns >= 1 && columns <= 10) {
// //       setLocalColumns(columns);
// //     }
// //   };

// //   // Apply configuration changes
// //   const applyConfig = () => {
// //     setGridConfig({ rows: localRows, columns: localColumns });
    
// //     // Only call onApplyGrid if we're already in grid mode or if we're switching to grid mode
// //     if (layoutMode === 'grid') {
// //       setTimeout(() => {
// //         onApplyGrid && onApplyGrid();
// //       }, 100);
// //     }
// //   };

// //   // Change layout mode and apply grid if necessary
// //   const changeLayoutMode = (mode) => {
// //     setLayoutMode(mode);
// //     if (mode === 'grid') {
// //       // When switching to grid mode, apply grid settings after a small delay
// //       setTimeout(() => {
// //         onApplyGrid && onApplyGrid();
// //       }, 100);
// //     }
// //   };

// //   return (
// //     <motion.div
// //       initial={{ opacity: 0, y: -20 }}
// //       animate={{ opacity: 1, y: 0 }}
// //       exit={{ opacity: 0, y: -20 }}
// //       className="absolute left-4 top-20 bg-white p-4 rounded-xl shadow-lg border border-gray-200 z-20 w-80"
// //     >
// //       <div className="flex justify-between items-center mb-3">
// //         <h3 className="font-bold text-gray-800 flex items-center">
// //           <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
// //             <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
// //           </svg>
// //           Layout Settings
// //         </h3>
// //         <button
// //           className="text-gray-500 hover:text-gray-700"
// //           onClick={onClose}
// //         >
// //           <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
// //             <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
// //           </svg>
// //         </button>
// //       </div>

// //       <div className="space-y-4">
// //         {/* Layout Mode Selection */}
// //         <div>
// //           <label className="block text-sm font-medium text-gray-700 mb-2">Layout Mode</label>
// //           <div className="flex gap-2">
// //             <button
// //               className={`px-3 py-2 text-sm rounded-lg border ${
// //                 layoutMode === 'free'
// //                   ? 'bg-blue-50 border-blue-300 text-blue-800'
// //                   : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
// //               }`}
// //               onClick={() => changeLayoutMode('free')}
// //             >
// //               Free Placement
// //             </button>
// //             <button
// //               className={`px-3 py-2 text-sm rounded-lg border ${
// //                 layoutMode === 'grid'
// //                   ? 'bg-blue-50 border-blue-300 text-blue-800'
// //                   : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
// //               }`}
// //               onClick={() => changeLayoutMode('grid')}
// //             >
// //               Grid Layout
// //             </button>
// //           </div>
// //         </div>

// //         {/* Grid Configuration */}
// //         <div className={layoutMode === 'grid' ? 'block' : 'opacity-50 pointer-events-none'}>
// //           <label className="block text-sm font-medium text-gray-700 mb-2">Grid Configuration</label>
// //           <div className="flex gap-3 mb-3">
// //             <div>
// //               <label className="block text-xs text-gray-500 mb-1">Rows</label>
// //               <input
// //                 type="number"
// //                 min="1"
// //                 max="10"
// //                 value={localRows}
// //                 onChange={handleRowChange}
// //                 className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
// //               />
// //             </div>
// //             <div>
// //               <label className="block text-xs text-gray-500 mb-1">Columns</label>
// //               <input
// //                 type="number"
// //                 min="1"
// //                 max="10"
// //                 value={localColumns}
// //                 onChange={handleColumnChange}
// //                 className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
// //               />
// //             </div>
// //           </div>
// //           <button
// //             className="w-full py-2 bg-blue-100 text-blue-800 rounded-lg text-sm font-medium hover:bg-blue-200 transition-colors"
// //             onClick={applyConfig}
// //             disabled={layoutMode !== 'grid'}
// //           >
// //             Apply Grid Layout
// //           </button>
// //         </div>

// //         {/* Information Text */}
// //         <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
// //           <p className="mb-1">
// //             <span className="font-medium">Free Placement:</span> Tables can be dragged anywhere
// //           </p>
// //           <p>
// //             <span className="font-medium">Grid Layout:</span> Tables arranged in an organized grid
// //           </p>
// //         </div>
// //       </div>
// //     </motion.div>
// //   );
// // };

// // export default LayoutControls;
// import React, { useState, useEffect } from 'react';
// import { motion } from 'framer-motion';

// const LayoutControls = ({ 
//   layoutMode, 
//   setLayoutMode, 
//   gridConfig, 
//   setGridConfig, 
//   onClose,
//   onApplyGrid,
//   tableCount = 6 // Default to 6 tables if not provided
// }) => {
//   // Use local state to track changes before applying
//   const [localRows, setLocalRows] = useState(gridConfig.rows);
//   const [localColumns, setLocalColumns] = useState(gridConfig.columns);
//   const [isValid, setIsValid] = useState(true);
//   const [validationMessage, setValidationMessage] = useState('');

//   // Validate grid configuration whenever local values change
//   useEffect(() => {
//     validateGridConfig(localRows, localColumns);
//   }, [localRows, localColumns, tableCount]);

//   // Validate the grid configuration
//   const validateGridConfig = (rows, columns) => {
//     // Check if there are enough cells for tables
//     if (rows * columns < tableCount) {
//       setIsValid(false);
//       setValidationMessage(`Grid is too small for ${tableCount} tables. Need at least ${Math.ceil(tableCount / Math.max(1, columns))} rows with ${columns} columns.`);
//       return false;
//     }
    
//     // Check if the grid is absurdly large compared to tables
//     if (rows * columns > tableCount * 2) {
//       setIsValid(false);
//       setValidationMessage(`Grid is too large for ${tableCount} tables. This would create many empty cells.`);
//       return false;
//     }
    
//     // Check if the grid is too skewed (too many rows, few columns or vice versa)
//     if (rows > tableCount && columns === 1) {
//       setIsValid(false);
//       setValidationMessage('Grid configuration would create many empty rows. Try increasing columns.');
//       return false;
//     }
    
//     if (columns > tableCount && rows === 1) {
//       setIsValid(false);
//       setValidationMessage('Grid configuration would create many empty columns. Try increasing rows.');
//       return false;
//     }
    
//     // If we got here, the configuration is valid
//     setIsValid(true);
//     setValidationMessage('');
//     return true;
//   };

//   // Recommend a better grid layout
//   const recommendLayout = () => {
//     // Calculate optimal grid dimensions
//     const aspectRatio = 4/3; // Landscape orientation (width/height)
    
//     // Start with a square-ish grid, then adjust for aspect ratio
//     let idealColumns = Math.ceil(Math.sqrt(tableCount * aspectRatio));
//     let idealRows = Math.ceil(tableCount / idealColumns);
    
//     // Adjust if necessary to ensure we have enough cells
//     while (idealRows * idealColumns < tableCount) {
//       idealColumns++;
//     }
    
//     // Set the values
//     setLocalRows(idealRows);
//     setLocalColumns(idealColumns);
//   };

//   // Handler for row count change
//   const handleRowChange = (e) => {
//     const rows = parseInt(e.target.value);
//     if (rows >= 1 && rows <= 10) {
//       setLocalRows(rows);
//     }
//   };

//   // Handler for column count change
//   const handleColumnChange = (e) => {
//     const columns = parseInt(e.target.value);
//     if (columns >= 1 && columns <= 10) {
//       setLocalColumns(columns);
//     }
//   };

//   // Apply configuration changes
//   const applyConfig = () => {
//     if (!isValid) {
//       // If invalid, recommend a better layout
//       recommendLayout();
//       return;
//     }
    
//     setGridConfig({ rows: localRows, columns: localColumns });
    
//     // Only call onApplyGrid if we're already in grid mode or if we're switching to grid mode
//     if (layoutMode === 'grid') {
//       setTimeout(() => {
//         onApplyGrid && onApplyGrid();
//       }, 100);
//     }
//   };

//   // Change layout mode and apply grid if necessary
//   const changeLayoutMode = (mode) => {
//     setLayoutMode(mode);
//     if (mode === 'grid') {
//       // When switching to grid mode, make sure the configuration is valid
//       if (!validateGridConfig(localRows, localColumns)) {
//         recommendLayout();
//         setTimeout(() => {
//           setGridConfig({ rows: localRows, columns: localColumns });
//           onApplyGrid && onApplyGrid();
//         }, 100);
//       } else {
//         // Ensure grid settings are applied
//         setTimeout(() => {
//           onApplyGrid && onApplyGrid();
//         }, 100);
//       }
//     }
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: -20 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, y: -20 }}
//       className="absolute left-4 top-20 bg-white p-4 rounded-xl shadow-lg border border-gray-200 z-20 w-80"
//     >
//       <div className="flex justify-between items-center mb-3">
//         <h3 className="font-bold text-gray-800 flex items-center">
//           <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
//             <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
//           </svg>
//           Layout Settings
//         </h3>
//         <button
//           className="text-gray-500 hover:text-gray-700"
//           onClick={onClose}
//         >
//           <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
//             <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
//           </svg>
//         </button>
//       </div>

//       <div className="space-y-4">
//         {/* Layout Mode Selection */}
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">Layout Mode</label>
//           <div className="flex gap-2">
//             <button
//               className={`px-3 py-2 text-sm rounded-lg border ${
//                 layoutMode === 'free'
//                   ? 'bg-blue-50 border-blue-300 text-blue-800'
//                   : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
//               }`}
//               onClick={() => changeLayoutMode('free')}
//             >
//               Free Placement
//             </button>
//             <button
//               className={`px-3 py-2 text-sm rounded-lg border ${
//                 layoutMode === 'grid'
//                   ? 'bg-blue-50 border-blue-300 text-blue-800'
//                   : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
//               }`}
//               onClick={() => changeLayoutMode('grid')}
//             >
//               Grid Layout
//             </button>
//           </div>
//         </div>

//         {/* Grid Configuration */}
//         <div className={layoutMode === 'grid' ? 'block' : 'opacity-50 pointer-events-none'}>
//           <div className="flex justify-between mb-2">
//             <label className="text-sm font-medium text-gray-700">Grid Configuration</label>
            
//             <button
//               onClick={recommendLayout}
//               className="text-xs text-blue-600 hover:text-blue-800"
//               title="Get recommended grid layout"
//             >
//               Recommend
//             </button>
//           </div>
          
//           <div className="flex gap-3 mb-3">
//             <div>
//               <label className="block text-xs text-gray-500 mb-1">Rows</label>
//               <input
//                 type="number"
//                 min="1"
//                 max="10"
//                 value={localRows}
//                 onChange={handleRowChange}
//                 className={`w-20 px-2 py-1 border rounded text-sm ${
//                   isValid ? 'border-gray-300' : 'border-red-300 bg-red-50'
//                 }`}
//               />
//             </div>
//             <div>
//               <label className="block text-xs text-gray-500 mb-1">Columns</label>
//               <input
//                 type="number"
//                 min="1"
//                 max="10"
//                 value={localColumns}
//                 onChange={handleColumnChange}
//                 className={`w-20 px-2 py-1 border rounded text-sm ${
//                   isValid ? 'border-gray-300' : 'border-red-300 bg-red-50'
//                 }`}
//               />
//             </div>
//           </div>
          
//           {/* Validation message */}
//           {!isValid && (
//             <div className="text-xs text-red-600 mb-2 bg-red-50 p-2 rounded">
//               {validationMessage}
//             </div>
//           )}
          
//           <button
//             className={`w-full py-2 rounded-lg text-sm font-medium transition-colors ${
//               isValid 
//                 ? 'bg-blue-100 text-blue-800 hover:bg-blue-200' 
//                 : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
//             }`}
//             onClick={applyConfig}
//             disabled={layoutMode !== 'grid'}
//           >
//             {isValid ? 'Apply Grid Layout' : 'Fix & Apply Grid Layout'}
//           </button>
//         </div>

//         {/* Information Text */}
//         <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
//           <p className="mb-1">
//             <span className="font-medium">Free Placement:</span> Tables can be dragged anywhere
//           </p>
//           <p>
//             <span className="font-medium">Grid Layout:</span> Tables arranged in an organized grid
//           </p>
//           <p className="mt-1">
//             <span className="font-medium">For {tableCount} tables:</span> Recommended grid is {Math.ceil(Math.sqrt(tableCount))}×{Math.ceil(tableCount / Math.ceil(Math.sqrt(tableCount)))}
//           </p>
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// export default LayoutControls;
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const LayoutControls = ({ 
  layoutMode, 
  setLayoutMode, 
  gridConfig, 
  setGridConfig, 
  onClose,
  onApplyGrid,
  tableCount = 6 // Default to 6 tables if not provided
}) => {
  // Initialize local state with current gridConfig values
  const [localRows, setLocalRows] = useState(gridConfig.rows);
  const [localColumns, setLocalColumns] = useState(gridConfig.columns);
  const [isValid, setIsValid] = useState(true);
  const [validationMessage, setValidationMessage] = useState('');

  // Update local state when gridConfig prop changes
  useEffect(() => {
    setLocalRows(gridConfig.rows);
    setLocalColumns(gridConfig.columns);
  }, [gridConfig]);

  // Validate grid configuration whenever local values change
  useEffect(() => {
    validateGridConfig(localRows, localColumns);
  }, [localRows, localColumns, tableCount]);

  // Validate the grid configuration
  const validateGridConfig = (rows, columns) => {
    // Check if there are enough cells for tables
    if (rows * columns < tableCount) {
      setIsValid(false);
      setValidationMessage(`Grid is too small for ${tableCount} tables. Need at least ${Math.ceil(tableCount / Math.max(1, columns))} rows with ${columns} columns.`);
      return false;
    }
    
    // Check if the grid is absurdly large compared to tables
    if (rows * columns > tableCount * 2) {
      setIsValid(false);
      setValidationMessage(`Grid is too large for ${tableCount} tables. This would create many empty cells.`);
      return false;
    }
    
    // If we got here, the configuration is valid
    setIsValid(true);
    setValidationMessage('');
    return true;
  };

  // Recommend a better grid layout
  const recommendLayout = () => {
    // Calculate optimal grid dimensions
    const aspectRatio = 4/3; // Landscape orientation (width/height)
    
    // Start with a square-ish grid, then adjust for aspect ratio
    let idealColumns = Math.ceil(Math.sqrt(tableCount * aspectRatio));
    let idealRows = Math.ceil(tableCount / idealColumns);
    
    // Adjust if necessary to ensure we have enough cells
    while (idealRows * idealColumns < tableCount) {
      idealColumns++;
    }
    
    // Set the values
    setLocalRows(idealRows);
    setLocalColumns(idealColumns);
  };

  // Handler for row count change
  const handleRowChange = (e) => {
    const value = e.target.value;
    // Allow empty input for better UX while typing
    if (value === '') {
      setLocalRows('');
      return;
    }
    
    const rows = parseInt(value);
    if (!isNaN(rows) && rows >= 1 && rows <= 10) {
      setLocalRows(rows);
    }
  };

  // Handler for column count change
  const handleColumnChange = (e) => {
    const value = e.target.value;
    // Allow empty input for better UX while typing
    if (value === '') {
      setLocalColumns('');
      return;
    }
    
    const columns = parseInt(value);
    if (!isNaN(columns) && columns >= 1 && columns <= 10) {
      setLocalColumns(columns);
    }
  };

  // Apply configuration changes
  const applyConfig = () => {
    // If either value is empty or invalid, recommend a layout
    if (localRows === '' || localColumns === '' || !isValid) {
      recommendLayout();
      return;
    }
    
    // Apply the validated configuration
    setGridConfig({ rows: localRows, columns: localColumns });
    
    // Only call onApplyGrid if we're already in grid mode
    if (layoutMode === 'grid') {
      setTimeout(() => {
        onApplyGrid && onApplyGrid();
      }, 100);
    }
  };

  // Change layout mode and apply grid if necessary
  const changeLayoutMode = (mode) => {
    setLayoutMode(mode);
    if (mode === 'grid') {
      // When switching to grid mode, make sure the configuration is valid
      if (!validateGridConfig(localRows, localColumns)) {
        recommendLayout();
        setTimeout(() => {
          setGridConfig({ rows: localRows, columns: localColumns });
          onApplyGrid && onApplyGrid();
        }, 100);
      } else {
        // Ensure grid settings are applied
        setTimeout(() => {
          onApplyGrid && onApplyGrid();
        }, 100);
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="absolute left-4 top-20 bg-white p-4 rounded-xl shadow-lg border border-gray-200 z-20 w-80"
    >
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-bold text-gray-800 flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
            <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
          Layout Settings
        </h3>
        <button
          className="text-gray-500 hover:text-gray-700"
          onClick={onClose}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      </div>

      <div className="space-y-4">
        {/* Layout Mode Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Layout Mode</label>
          <div className="flex gap-2">
            <button
              className={`px-3 py-2 text-sm rounded-lg border ${
                layoutMode === 'free'
                  ? 'bg-blue-50 border-blue-300 text-blue-800'
                  : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
              onClick={() => changeLayoutMode('free')}
            >
              Free Placement
            </button>
            <button
              className={`px-3 py-2 text-sm rounded-lg border ${
                layoutMode === 'grid'
                  ? 'bg-blue-50 border-blue-300 text-blue-800'
                  : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
              onClick={() => changeLayoutMode('grid')}
            >
              Grid Layout
            </button>
          </div>
        </div>

        {/* Grid Configuration */}
        <div className={layoutMode === 'grid' ? 'block' : 'opacity-50 pointer-events-none'}>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-gray-700">Grid Configuration</label>
            
            <button
              onClick={recommendLayout}
              className="text-xs text-blue-600 hover:text-blue-800"
              title="Get recommended grid layout"
            >
              Recommend
            </button>
          </div>
          
          <div className="flex gap-3 mb-3">
            <div>
              <label className="block text-xs text-gray-500 mb-1">Rows</label>
              <input
                type="text"
                min="1"
                max="10"
                value={localRows}
                onChange={handleRowChange}
                className={`w-20 px-2 py-1 border rounded text-sm ${
                  isValid ? 'border-gray-300' : 'border-red-300 bg-red-50'
                }`}
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Columns</label>
              <input
                type="text"
                min="1"
                max="10"
                value={localColumns}
                onChange={handleColumnChange}
                className={`w-20 px-2 py-1 border rounded text-sm ${
                  isValid ? 'border-gray-300' : 'border-red-300 bg-red-50'
                }`}
              />
            </div>
          </div>
          
          {/* Validation message */}
          {!isValid && (
            <div className="text-xs text-red-600 mb-2 bg-red-50 p-2 rounded">
              {validationMessage}
            </div>
          )}
          
          <button
            className={`w-full py-2 rounded-lg text-sm font-medium transition-colors ${
              isValid 
                ? 'bg-blue-100 text-blue-800 hover:bg-blue-200' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            onClick={applyConfig}
            disabled={layoutMode !== 'grid'}
          >
            {isValid ? 'Apply Grid Layout' : 'Fix & Apply Grid Layout'}
          </button>
        </div>

        {/* Information Text */}
        <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
          <p className="mb-1">
            <span className="font-medium">Free Placement:</span> Tables can be dragged anywhere
          </p>
          <p>
            <span className="font-medium">Grid Layout:</span> Tables arranged in an organized grid
          </p>
          <p className="mt-1">
            <span className="font-medium">For {tableCount} tables:</span> Recommended grid is {Math.ceil(Math.sqrt(tableCount))}×{Math.ceil(tableCount / Math.ceil(Math.sqrt(tableCount)))}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default LayoutControls;