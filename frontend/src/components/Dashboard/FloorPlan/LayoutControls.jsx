// import React from 'react';
// import { motion } from 'framer-motion';

// const LayoutControls = ({ 
//   layoutMode, 
//   setLayoutMode, 
//   gridConfig, 
//   setGridConfig, 
//   onClose,
//   onApplyGrid
// }) => {
//   // Handler for row count change
//   const handleRowChange = (e) => {
//     const rows = parseInt(e.target.value);
//     if (rows >= 1 && rows <= 10) {
//       setGridConfig(prev => ({ ...prev, rows }));
//     }
//   };

//   // Handler for column count change
//   const handleColumnChange = (e) => {
//     const columns = parseInt(e.target.value);
//     if (columns >= 1 && columns <= 10) {
//       setGridConfig(prev => ({ ...prev, columns }));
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
//               onClick={() => setLayoutMode('free')}
//             >
//               Free Placement
//             </button>
//             <button
//               className={`px-3 py-2 text-sm rounded-lg border ${
//                 layoutMode === 'grid'
//                   ? 'bg-blue-50 border-blue-300 text-blue-800'
//                   : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
//               }`}
//               onClick={() => setLayoutMode('grid')}
//             >
//               Grid Layout
//             </button>
//           </div>
//         </div>

//         {/* Grid Configuration */}
//         {layoutMode === 'grid' && (
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Grid Configuration</label>
//             <div className="flex gap-3 mb-3">
//               <div>
//                 <label className="block text-xs text-gray-500 mb-1">Rows</label>
//                 <input
//                   type="number"
//                   min="1"
//                   max="10"
//                   value={gridConfig.rows}
//                   onChange={handleRowChange}
//                   className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
//                 />
//               </div>
//               <div>
//                 <label className="block text-xs text-gray-500 mb-1">Columns</label>
//                 <input
//                   type="number"
//                   min="1"
//                   max="10"
//                   value={gridConfig.columns}
//                   onChange={handleColumnChange}
//                   className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
//                 />
//               </div>
//             </div>
//             <button
//               className="w-full py-2 bg-blue-100 text-blue-800 rounded-lg text-sm font-medium hover:bg-blue-200 transition-colors"
//               onClick={onApplyGrid}
//             >
//               Apply Grid Layout
//             </button>
//           </div>
//         )}

//         {/* Information Text */}
//         <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
//           <p className="mb-1">
//             <span className="font-medium">Free Placement:</span> Tables can be dragged anywhere
//           </p>
//           <p>
//             <span className="font-medium">Grid Layout:</span> Tables arranged in an organized grid
//           </p>
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// export default LayoutControls;
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const LayoutControls = ({ 
  layoutMode, 
  setLayoutMode, 
  gridConfig, 
  setGridConfig, 
  onClose,
  onApplyGrid
}) => {
  // Use local state to track changes before applying
  const [localRows, setLocalRows] = useState(gridConfig.rows);
  const [localColumns, setLocalColumns] = useState(gridConfig.columns);

  // Handler for row count change
  const handleRowChange = (e) => {
    const rows = parseInt(e.target.value);
    if (rows >= 1 && rows <= 10) {
      setLocalRows(rows);
    }
  };

  // Handler for column count change
  const handleColumnChange = (e) => {
    const columns = parseInt(e.target.value);
    if (columns >= 1 && columns <= 10) {
      setLocalColumns(columns);
    }
  };

  // Apply configuration changes
  const applyConfig = () => {
    setGridConfig({ rows: localRows, columns: localColumns });
    
    // Only call onApplyGrid if we're already in grid mode or if we're switching to grid mode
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
      // When switching to grid mode, apply grid settings after a small delay
      setTimeout(() => {
        onApplyGrid && onApplyGrid();
      }, 100);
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
          <label className="block text-sm font-medium text-gray-700 mb-2">Grid Configuration</label>
          <div className="flex gap-3 mb-3">
            <div>
              <label className="block text-xs text-gray-500 mb-1">Rows</label>
              <input
                type="number"
                min="1"
                max="10"
                value={localRows}
                onChange={handleRowChange}
                className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Columns</label>
              <input
                type="number"
                min="1"
                max="10"
                value={localColumns}
                onChange={handleColumnChange}
                className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
              />
            </div>
          </div>
          <button
            className="w-full py-2 bg-blue-100 text-blue-800 rounded-lg text-sm font-medium hover:bg-blue-200 transition-colors"
            onClick={applyConfig}
            disabled={layoutMode !== 'grid'}
          >
            Apply Grid Layout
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
        </div>
      </div>
    </motion.div>
  );
};

export default LayoutControls;