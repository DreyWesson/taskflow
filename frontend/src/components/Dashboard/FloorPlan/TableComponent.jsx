// // // // // // src/components/WeddingFloorPlan/TableComponent.jsx
// // // // // import React from 'react';
// // // // // import { motion } from 'framer-motion';

// // // // // const TableComponent = ({
// // // // //   tableName,
// // // // //   table,
// // // // //   position,
// // // // //   viewMode,
// // // // //   selectedTable,
// // // // //   getTableColor,
// // // // //   getTableDominantSide,
// // // // //   getTableSize,
// // // // //   isDraggable,
// // // // //   onDragStart,
// // // // //   onDragEnd,
// // // // //   onClick,
// // // // //   showName = false // Default to hiding names per user request
// // // // // }) => {
// // // // //   const { type, capacity, filled, guests } = table;
// // // // //   const size = getTableSize(capacity);
  
// // // // //   // Determine table color based on view mode
// // // // //   let tableColor;
// // // // //   if (viewMode === 'default') {
// // // // //     tableColor = getTableColor(type, 'default');
// // // // //   } else if (viewMode === 'heatmap') {
// // // // //     tableColor = getTableColor(type, 'heatmap')(table.satisfaction);
// // // // //   } else { // groups mode
// // // // //     const dominantSide = getTableDominantSide(tableName);
// // // // //     tableColor = getTableColor(type, 'groups')(dominantSide);
// // // // //   }

// // // // //   return (
// // // // //     <motion.div 
// // // // //       initial={false}
// // // // //       animate={{
// // // // //         x: position.x,
// // // // //         y: position.y,
// // // // //         scale: selectedTable === tableName ? 1.05 : 1
// // // // //       }}
// // // // //       transition={{ 
// // // // //         type: "spring", 
// // // // //         stiffness: 300, 
// // // // //         damping: 20 
// // // // //       }}
// // // // //       drag={isDraggable}
// // // // //       dragConstraints={{ left: 50, right: 650, top: 100, bottom: 500 }}
// // // // //       dragElastic={0.1}
// // // // //       onDragStart={onDragStart}
// // // // //       onDragEnd={onDragEnd}
// // // // //       className="absolute"
// // // // //       style={{
// // // // //         left: 0,
// // // // //         top: 0,
// // // // //         width: size,
// // // // //         height: size,
// // // // //         cursor: isDraggable ? 'grab' : 'pointer',
// // // // //         zIndex: selectedTable === tableName ? 10 : 1
// // // // //       }}
// // // // //       onClick={onClick}
// // // // //     >
// // // // //       {/* Table background with shine effect */}
// // // // //       <div 
// // // // //         className={`absolute inset-0 rounded-full shadow-md transition-colors duration-300 ${selectedTable === tableName ? 'ring-2 ring-offset-2 ring-blue-400' : ''}`}
// // // // //         style={{ backgroundColor: tableColor }}
// // // // //       >
// // // // //         <div className="absolute inset-2 rounded-full bg-white opacity-60"></div>
// // // // //         {/* Decorative shine effect */}
// // // // //         <div className="absolute top-1/4 left-1/4 w-1/4 h-1/4 rounded-full bg-white opacity-30 blur-sm"></div>
// // // // //       </div>
      
// // // // //       {/* Table content */}
// // // // //       <div className="absolute inset-0 flex flex-col items-center justify-center">
// // // // //         {showName && <span className="text-xs font-semibold text-center text-gray-700">{tableName}</span>}
        
// // // // //         {/* Utilization indicator */}
// // // // //         <div className="flex items-center gap-1 mt-1">
// // // // //           <span className="text-xs font-medium text-gray-600">{filled}</span>
// // // // //           <div className="w-8 h-1.5 bg-gray-200 rounded-full overflow-hidden">
// // // // //             <div 
// // // // //               className="h-full bg-gray-500 rounded-full"
// // // // //               style={{ width: `${(filled / capacity) * 100}%` }}
// // // // //             ></div>
// // // // //           </div>
// // // // //           <span className="text-xs font-medium text-gray-600">{capacity}</span>
// // // // //         </div>
        
// // // // //         {/* Additional indicators based on view mode */}
// // // // //         {viewMode === 'heatmap' && (
// // // // //           <span className="mt-1 text-xs font-medium" style={{
// // // // //             color: table.satisfaction >= 90 ? 'rgb(21, 128, 61)' : 
// // // // //                   table.satisfaction >= 80 ? 'rgb(161, 98, 7)' : 'rgb(185, 28, 28)'
// // // // //           }}>
// // // // //             {table.satisfaction}%
// // // // //           </span>
// // // // //         )}
        
// // // // //         {viewMode === 'groups' && (
// // // // //           <div className="mt-1 flex gap-0.5">
// // // // //             <span className="w-2 h-2 rounded-full bg-pink-400" style={{ 
// // // // //               opacity: guests.filter(g => g.side === 'Bride').length / capacity 
// // // // //             }}></span>
// // // // //             <span className="w-2 h-2 rounded-full bg-blue-400" style={{ 
// // // // //               opacity: guests.filter(g => g.side === 'Groom').length / capacity 
// // // // //             }}></span>
// // // // //           </div>
// // // // //         )}
// // // // //       </div>
      
// // // // //       {/* Seats */}
// // // // //       {Array.from({ length: capacity }).map((_, index) => {
// // // // //         const angle = (index / capacity) * 2 * Math.PI;
// // // // //         const seatSize = 8;
// // // // //         const distance = size / 2 + 8;
// // // // //         const seatX = Math.cos(angle) * distance;
// // // // //         const seatY = Math.sin(angle) * distance;
// // // // //         const isFilled = index < filled;
        
// // // // //         return (
// // // // //           <motion.div
// // // // //             key={`${tableName}-seat-${index}`}
// // // // //             className={`absolute rounded-full ${isFilled ? 'bg-gray-700' : 'bg-gray-300'}`}
// // // // //             style={{
// // // // //               width: seatSize,
// // // // //               height: seatSize,
// // // // //               x: seatX,
// // // // //               y: seatY,
// // // // //               transform: 'translate(-50%, -50%)'
// // // // //             }}
// // // // //             initial={{ scale: 0.8 }}
// // // // //             animate={{ scale: isFilled ? 1 : 0.8 }}
// // // // //             transition={{ type: "spring", stiffness: 300, damping: 20 }}
// // // // //           />
// // // // //         );
// // // // //       })}
// // // // //     </motion.div>
// // // // //   );
// // // // // };

// // // // // export default TableComponent;
// // // // // src/components/WeddingFloorPlan/TableComponent.jsx
// // // // import React, { useEffect } from 'react';

// // // // const TableComponent = ({ 
// // // //   table, 
// // // //   tableName,
// // // //   getTableColor,
// // // //   getGuestSideColor,
// // // //   viewMode,
// // // //   isSelected,
// // // //   isEditing,
// // // //   onSelect,
// // // //   onDragEnd
// // // // }) => {
// // // //   // Debug logs
// // // //   console.log("TableComponent - tableName:", tableName);
// // // //   console.log("TableComponent - table:", table);
  
// // // //   // Safely handle missing props with default values
// // // //   const {
// // // //     type = 'Standard',
// // // //     capacity = 0,
// // // //     filled = 0,
// // // //     shape = 'circle',
// // // //     position = { x: 0, y: 0 }, // Default position if missing
// // // //     guests = [],
// // // //     satisfaction = 0
// // // //   } = table || {};

// // // //   // Ensure position has x and y values
// // // //   const safePosition = {
// // // //     x: position?.x || 0,
// // // //     y: position?.y || 0
// // // //   };

// // // //   // Calculate table size based on capacity
// // // //   const size = capacity * 8 + 20;
// // // //   console.log("TableComponent - calculated size:", size);

// // // //   // Determine table color based on view mode
// // // //   const getTableColorByMode = () => {
// // // //     if (viewMode === 'default') {
// // // //       return getTableColor(type);
// // // //     } else if (viewMode === 'satisfaction') {
// // // //       if (satisfaction >= 95) return '#22c55e'; // Green
// // // //       if (satisfaction >= 85) return '#facc15'; // Yellow
// // // //       if (satisfaction >= 75) return '#f97316'; // Orange
// // // //       return '#ef4444'; // Red
// // // //     } else if (viewMode === 'sides') {
// // // //       const brideCount = guests.filter(g => g.side === 'Bride').length;
// // // //       const groomCount = guests.filter(g => g.side === 'Groom').length;
      
// // // //       if (brideCount > groomCount) return '#f472b6'; // Pink
// // // //       if (groomCount > brideCount) return '#3b82f6'; // Blue
// // // //       return '#a8a29e'; // Gray for mixed
// // // //     }
    
// // // //     return '#d1d5db'; // Default gray
// // // //   };

// // // //   // Calculate percentages for sides visualization with extra safety checks
// // // //   const bridePercentage = (guests.length > 0 && capacity > 0) 
// // // //     ? (guests.filter(g => g.side === 'Bride').length / capacity) * 100 
// // // //     : 0;
  
// // // //   const groomPercentage = (guests.length > 0 && capacity > 0)
// // // //     ? (guests.filter(g => g.side === 'Groom').length / capacity) * 100 
// // // //     : 0;
    
// // // //   console.log("TableComponent - bridePercentage:", bridePercentage);
// // // //   console.log("TableComponent - groomPercentage:", groomPercentage);

// // // //   // Log seat calculations
// // // //   useEffect(() => {
// // // //     if (capacity > 0) {
// // // //       Array.from({ length: capacity }).forEach((_, index) => {
// // // //         const angle = (index / capacity) * 2 * Math.PI;
// // // //         console.log(`Seat ${index} - angle:`, angle);
// // // //       });
// // // //     }
// // // //   }, [capacity]);

// // // //   return (
// // // //     <div 
// // // //       className={`absolute cursor-grab ${isEditing ? 'cursor-grabbing' : ''} ${isSelected ? 'z-10' : 'z-1'}`}
// // // //       style={{
// // // //         left: safePosition.x,
// // // //         top: safePosition.y,
// // // //         width: size,
// // // //         height: size,
// // // //         transform: 'translate(-50%, -50%)'
// // // //       }}
// // // //       onClick={() => onSelect && onSelect(tableName)}
// // // //     >
// // // //       {/* Table circle */}
// // // //       <div 
// // // //         className={`w-full h-full rounded-full shadow-md relative ${isSelected ? 'ring-2 ring-offset-2 ring-blue-500' : ''}`}
// // // //         style={{ backgroundColor: getTableColorByMode() }}
// // // //       >
// // // //         <div className="absolute inset-2 rounded-full bg-white opacity-60"></div>
        
// // // //         {/* Table content */}
// // // //         <div className="absolute inset-0 flex flex-col items-center justify-center">
// // // //           <div className="text-xs font-semibold text-gray-800">{tableName}</div>
// // // //           <div className="mt-1 text-xs text-gray-600">{filled}/{capacity}</div>
          
// // // //           {/* View mode specific indicators */}
// // // //           {viewMode === 'satisfaction' && (
// // // //             <div className="mt-1 text-xs font-medium" style={{ color: satisfaction >= 90 ? 'green' : satisfaction >= 80 ? 'orange' : 'red' }}>
// // // //               {satisfaction}%
// // // //             </div>
// // // //           )}
          
// // // //           {viewMode === 'sides' && (
// // // //             <div className="w-12 h-2 bg-gray-200 rounded-full mt-1 overflow-hidden">
// // // //               <div className="h-full bg-pink-400" style={{ width: `${isNaN(bridePercentage) ? 0 : bridePercentage}%`, float: 'left' }}></div>
// // // //               <div className="h-full bg-blue-400" style={{ width: `${isNaN(groomPercentage) ? 0 : groomPercentage}%`, float: 'left' }}></div>
// // // //             </div>
// // // //           )}
// // // //         </div>
// // // //       </div>
      
// // // //       {/* Table seats */}
// // // //       {Array.from({ length: capacity }).map((_, index) => {
// // // //         const angle = (index / (capacity || 1)) * 2 * Math.PI; // Guard against division by zero
// // // //         const radius = size / 2 + 8;
// // // //         const x = Math.cos(angle) * radius;
// // // //         const y = Math.sin(angle) * radius;
// // // //         const isFilled = index < filled;
        
// // // //         return (
// // // //           <div
// // // //             key={`${tableName}-seat-${index}`}
// // // //             className={`absolute w-2 h-2 rounded-full ${isFilled ? 'bg-gray-700' : 'bg-gray-300'}`}
// // // //             style={{
// // // //               left: '50%',
// // // //               top: '50%',
// // // //               marginLeft: x - 1,
// // // //               marginTop: y - 1,
// // // //             }}
// // // //           />
// // // //         );
// // // //       })}
// // // //     </div>
// // // //   );
// // // // };

// // // // export default TableComponent;

// // // import React from 'react';
// // // import { motion } from 'framer-motion';

// // // const TableComponent = ({
// // //   tableName,
// // //   table,
// // //   position,
// // //   viewMode,
// // //   selectedTable,
// // //   getTableColor,
// // //   getTableDominantSide,
// // //   getTableSize,
// // //   isDraggable,
// // //   onDragStart,
// // //   onDragEnd,
// // //   onClick,
// // //   showName = true,
// // // }) => {
// // //   const isSelected = selectedTable === tableName;
// // //   const { bg, border, text } = getTableColor(table, viewMode);
// // //   const tableSize = getTableSize(table);
  
// // //   // Generate guest indicators (dots around the table)
// // //   const generateGuestIndicators = () => {
// // //     if (!table.guests || table.guests.length === 0) return null;
    
// // //     const totalGuests = table.guests.length;
// // //     const radius = parseInt(tableSize.split(' ')[0].replace('w-', '')) / 2;
// // //     const centerOffset = 16; // Helps position dots relative to table center
    
// // //     return table.guests.map((guest, index) => {
// // //       // Calculate position in a circle around the table
// // //       const angle = (index / totalGuests) * Math.PI * 2;
// // //       const x = Math.cos(angle) * (radius + 8);
// // //       const y = Math.sin(angle) * (radius + 8);
      
// // //       // Determine guest dot style based on attributes
// // //       let dotClasses = 'absolute w-2 h-2 rounded-full';
      
// // //       // VIP guests get a special border
// // //       if (guest.hierarchy && guest.hierarchy.includes('VIP')) {
// // //         dotClasses += ' ring-2 ring-yellow-400';
// // //       }
      
// // //       // Color based on bride/groom side
// // //       if (guest.side === 'Bride') {
// // //         dotClasses += ' bg-pink-500';
// // //       } else if (guest.side === 'Groom') {
// // //         dotClasses += ' bg-blue-500';
// // //       } else {
// // //         dotClasses += ' bg-gray-500';
// // //       }
      
// // //       // Show accessibility indicator
// // //       if (guest.hasDisability) {
// // //         dotClasses += ' animate-pulse';
// // //       }
      
// // //       return (
// // //         <div
// // //           key={`guest-${index}`}
// // //           className={dotClasses}
// // //           style={{
// // //             transform: `translate(${x}px, ${y}px)`,
// // //             left: centerOffset,
// // //             top: centerOffset,
// // //           }}
// // //           title={guest.name}
// // //         />
// // //       );
// // //     });
// // //   };

// // //   return (
// // //     <motion.div
// // //       className="absolute cursor-pointer"
// // //       style={{
// // //         left: position.x,
// // //         top: position.y,
// // //         zIndex: isSelected ? 10 : 1,
// // //       }}
// // //       drag={isDraggable}
// // //       dragConstraints={{ left: 0, right: 800, top: 0, bottom: 600 }}
// // //       dragElastic={0.1}
// // //       onDragStart={onDragStart}
// // //       onDragEnd={onDragEnd}
// // //       onClick={onClick}
// // //       whileHover={{ scale: 1.05 }}
// // //       whileTap={{ scale: 0.95 }}
// // //     >
// // //       {/* Table circle */}
// // //       <div
// // //         className={`${tableSize} rounded-full ${bg} ${border} border-2 flex items-center justify-center relative ${
// // //           isSelected ? 'ring-4 ring-indigo-300' : ''
// // //         }`}
// // //       >
// // //         {/* Table name */}
// // //         {showName && (
// // //           <div className={`text-xs font-medium ${text}`}>{tableName}</div>
// // //         )}
        
// // //         {/* Occupancy indicator */}
// // //         <div className={`absolute -bottom-6 text-xs font-medium ${text}`}>
// // //           {table.filled}/{table.capacity}
// // //         </div>
        
// // //         {/* Guest indicators */}
// // //         {generateGuestIndicators()}
// // //       </div>
      
// // //       {/* Table type label */}
// // //       <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-semibold text-gray-700 whitespace-nowrap">
// // //         {tableName.split(' ')[0]}
// // //         <br />
// // //         {tableName.split(' ').slice(1).join(' ')}
// // //       </div>
// // //     </motion.div>
// // //   );
// // // };

// // // export default TableComponent;

// // import React from 'react';
// // import { motion } from 'framer-motion';

// // const TableComponent = ({
// //   tableName,
// //   table,
// //   position,
// //   viewMode,
// //   selectedTable,
// //   getTableColor,
// //   getTableDominantSide,
// //   getTableSize,
// //   isDraggable,
// //   onDragStart,
// //   onDragEnd,
// //   onClick,
// //   showName = true,
// // }) => {
// //   const isSelected = selectedTable === tableName;
// //   const { bg, border, text } = getTableColor(table, viewMode);
// //   const tableSize = getTableSize(table);
  
// //   // Get numerical size from tableSize class
// //   const getNumericSize = () => {
// //     // Extract numeric value from classes like 'w-16 h-16'
// //     const sizeMatch = tableSize.match(/w-(\d+)/);
// //     return sizeMatch ? parseInt(sizeMatch[1]) : 16;
// //   };
  
// //   // Generate guest indicators (dots around the table)
// //   const generateGuestIndicators = () => {
// //     if (!table.guests || table.guests.length === 0) return null;
    
// //     const totalGuests = table.guests.length;
// //     const tableNumericSize = getNumericSize();
// //     const radius = tableNumericSize / 2;
    
// //     return table.guests.map((guest, index) => {
// //       // Calculate position in a circle around the table
// //       const angle = (index / totalGuests) * Math.PI * 2;
// //       // Place dots exactly on the perimeter
// //       const x = Math.cos(angle) * radius;
// //       const y = Math.sin(angle) * radius;
      
// //       // Determine guest dot style based on attributes
// //       let dotClasses = 'absolute w-2 h-2 rounded-full';
      
// //       // VIP guests get a special border
// //       if (guest.hierarchy && guest.hierarchy.includes('VIP')) {
// //         dotClasses += ' ring-1 ring-yellow-400';
// //       }
      
// //       // Color based on bride/groom side
// //       if (guest.side === 'Bride') {
// //         dotClasses += ' bg-pink-500';
// //       } else if (guest.side === 'Groom') {
// //         dotClasses += ' bg-blue-500';
// //       } else {
// //         dotClasses += ' bg-gray-500';
// //       }
      
// //       // Show accessibility indicator
// //       if (guest.hasDisability) {
// //         dotClasses += ' animate-pulse';
// //       }
      
// //       return (
// //         <div
// //           key={`guest-${index}`}
// //           className={dotClasses}
// //           style={{
// //             transform: `translate(${x}px, ${y}px)`,
// //             left: '50%',
// //             top: '50%',
// //             marginLeft: '-2px',
// //             marginTop: '-2px',
// //           }}
// //           title={guest.name}
// //         />
// //       );
// //     });
// //   };

// //   return (
// //     <motion.div
// //       className="absolute cursor-pointer"
// //       style={{
// //         left: position.x,
// //         top: position.y,
// //         zIndex: isSelected ? 10 : 1,
// //       }}
// //       drag={isDraggable}
// //       dragConstraints={{ left: 0, right: 800, top: 0, bottom: 600 }}
// //       dragElastic={0.1}
// //       onDragStart={onDragStart}
// //       onDragEnd={onDragEnd}
// //       onClick={onClick}
// //       whileHover={{ scale: 1.05 }}
// //       whileTap={{ scale: 0.95 }}
// //     >
// //       {/* Table circle */}
// //       <div
// //         className={`${tableSize} rounded-full ${bg} ${border} border-2 flex items-center justify-center relative ${
// //           isSelected ? 'ring-4 ring-indigo-300' : ''
// //         }`}
// //       >
// //         {/* Guest indicators */}
// //         {generateGuestIndicators()}
        
// //         {/* Table name - only show if requested */}
// //         {showName && (
// //           <div className={`text-xs font-medium ${text} z-10`}>{tableName}</div>
// //         )}
// //       </div>
      
// //       {/* Occupancy indicator */}
// //       <div className={`absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs font-medium ${text}`}>
// //         {table.filled}/{table.capacity}
// //       </div>
      
// //       {/* Table type label */}
// //       <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-semibold text-gray-700 whitespace-nowrap">
// //         {tableName.split(' ')[0]}
// //         <br />
// //         {tableName.split(' ').slice(1).join(' ')}
// //       </div>
// //     </motion.div>
// //   );
// // };

// // export default TableComponent;
// import React from 'react';
// import { motion } from 'framer-motion';

// const TableComponent = ({
//   tableName,
//   table,
//   position,
//   viewMode,
//   selectedTable,
//   getTableColor,
//   getTableDominantSide,
//   getTableSize,
//   isDraggable,
//   onDragStart,
//   onDragEnd,
//   onClick,
//   showName = true,
//   dragConstraints = { left: 0, right: 800, top: 0, bottom: 600 }
// }) => {
//   const isSelected = selectedTable === tableName;
//   const { bg, border, text } = getTableColor(table, viewMode);
//   const tableSize = getTableSize(table);
  
//   // Get numerical size from tableSize class
//   const getNumericSize = () => {
//     // Extract numeric value from classes like 'w-16 h-16'
//     const sizeMatch = tableSize.match(/w-(\d+)/);
//     return sizeMatch ? parseInt(sizeMatch[1]) : 16;
//   };
  
//   // Generate guest indicators (dots around the table)
//   const generateGuestIndicators = () => {
//     if (!table.guests || table.guests.length === 0) return null;
    
//     const totalGuests = table.guests.length;
//     const tableNumericSize = getNumericSize();
//     const radius = tableNumericSize / 2;
    
//     return table.guests.map((guest, index) => {
//       // Calculate position in a circle around the table
//       const angle = (index / totalGuests) * Math.PI * 2;
//       // Place dots exactly on the perimeter
//       const x = Math.cos(angle) * radius;
//       const y = Math.sin(angle) * radius;
      
//       // Determine guest dot style based on attributes
//       let dotClasses = 'absolute w-2 h-2 rounded-full';
      
//       // VIP guests get a special border
//       if (guest.hierarchy && guest.hierarchy.includes('VIP')) {
//         dotClasses += ' ring-1 ring-yellow-400';
//       }
      
//       // Color based on bride/groom side
//       if (guest.side === 'Bride') {
//         dotClasses += ' bg-pink-500';
//       } else if (guest.side === 'Groom') {
//         dotClasses += ' bg-blue-500';
//       } else {
//         dotClasses += ' bg-gray-500';
//       }
      
//       // Show accessibility indicator
//       if (guest.hasDisability) {
//         dotClasses += ' animate-pulse';
//       }
      
//       return (
//         <div
//           key={`guest-${index}`}
//           className={dotClasses}
//           style={{
//             transform: `translate(${x}px, ${y}px)`,
//             left: '50%',
//             top: '50%',
//             marginLeft: '-2px',
//             marginTop: '-2px',
//           }}
//           title={guest.name}
//         />
//       );
//     });
//   };

//   // Dynamic classes for responsive behavior
//   const tableContainerClasses = `${tableSize} rounded-full ${bg} ${border} border-2 flex items-center justify-center relative ${
//     isSelected ? 'ring-4 ring-indigo-300' : ''
//   }`;

//   // Create a motion component with or without drag capabilities
//   return (
//     <motion.div
//       className="absolute cursor-pointer"
//       style={{
//         left: position.x,
//         top: position.y,
//         zIndex: isSelected ? 10 : 1,
//       }}
//       drag={isDraggable}
//       dragConstraints={dragConstraints}
//       dragElastic={0.1}
//       dragMomentum={false} // Better control for precise placement
//       onDragStart={onDragStart}
//       onDragEnd={onDragEnd}
//       onClick={onClick}
//       whileHover={{ scale: 1.05 }}
//       whileTap={{ scale: isDraggable ? 0.95 : 1 }}
//     >
//       {/* Table circle */}
//       <div className={tableContainerClasses}>
//         {/* Guest indicators */}
//         {generateGuestIndicators()}
        
//         {/* Table name - only show if requested */}
//         {showName && (
//           <div className={`text-xs font-medium ${text} z-10`}>{tableName}</div>
//         )}
//       </div>
      
//       {/* Occupancy indicator */}
//       <div className={`absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs font-medium ${text}`}>
//         {table.filled}/{table.capacity}
//       </div>
      
//       {/* Table type label */}
//       <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-semibold text-gray-700 whitespace-nowrap">
//         {tableName.split(' ')[0]}
//         <br />
//         {tableName.split(' ').slice(1).join(' ')}
//       </div>
//     </motion.div>
//   );
// };

// export default TableComponent;

// import React from 'react';
// import { motion } from 'framer-motion';

// const TableComponent = ({
//   tableName,
//   table,
//   position,
//   viewMode,
//   selectedTable,
//   getTableColor,
//   getTableDominantSide,
//   getTableSize,
//   isDraggable,
//   onDragStart,
//   onDragEnd,
//   onClick,
//   showName = true,
//   dragConstraints = { left: 0, right: 800, top: 0, bottom: 600 },
//   draggingTable = null // Add this parameter
// }) => {
//   const isSelected = selectedTable === tableName;
//   const { bg, border, text } = getTableColor(table, viewMode);
//   const tableSize = getTableSize(table);
  
//   // Get numerical size from tableSize class
//   const getNumericSize = () => {
//     // Extract numeric value from classes like 'w-16 h-16'
//     const sizeMatch = tableSize.match(/w-(\d+)/);
//     return sizeMatch ? parseInt(sizeMatch[1]) : 16;
//   };
  
//   // Generate guest indicators (dots around the table)
//   const generateGuestIndicators = () => {
//     if (!table.guests || table.guests.length === 0) return null;
    
//     const totalGuests = table.guests.length;
//     const tableNumericSize = getNumericSize();
//     const radius = tableNumericSize / 2;
    
//     return table.guests.map((guest, index) => {
//       // Calculate position in a circle around the table
//       const angle = (index / totalGuests) * Math.PI * 2;
//       // Place dots exactly on the perimeter
//       const x = Math.cos(angle) * radius;
//       const y = Math.sin(angle) * radius;
      
//       // Determine guest dot style based on attributes
//       let dotClasses = 'absolute w-2 h-2 rounded-full';
      
//       // VIP guests get a special border
//       if (guest.hierarchy && guest.hierarchy.includes('VIP')) {
//         dotClasses += ' ring-1 ring-yellow-400';
//       }
      
//       // Color based on bride/groom side
//       if (guest.side === 'Bride') {
//         dotClasses += ' bg-pink-500';
//       } else if (guest.side === 'Groom') {
//         dotClasses += ' bg-blue-500';
//       } else {
//         dotClasses += ' bg-gray-500';
//       }
      
//       // Show accessibility indicator
//       if (guest.hasDisability) {
//         dotClasses += ' animate-pulse';
//       }
      
//       return (
//         <div
//           key={`guest-${index}`}
//           className={dotClasses}
//           style={{
//             transform: `translate(${x}px, ${y}px)`,
//             left: '50%',
//             top: '50%',
//             marginLeft: '-2px',
//             marginTop: '-2px',
//           }}
//           title={guest.name}
//         />
//       );
//     });
//   };

//   // Dynamic classes for responsive behavior
//   const tableContainerClasses = `${tableSize} rounded-full ${bg} ${border} border-2 flex items-center justify-center relative ${
//     isSelected ? 'ring-4 ring-indigo-300' : ''
//   }`;

//   // Create a motion component with or without drag capabilities
//   return (
//     <motion.div
//       className="absolute cursor-pointer touch-none"
//       style={{
//         left: position.x,
//         top: position.y,
//         zIndex: isSelected ? 10 : draggingTable === tableName ? 20 : 1,
//         transform: 'translate(-50%, -50%)'
//       }}
//       drag={isDraggable}
//       dragConstraints={dragConstraints}
//       dragElastic={0}  // Disable elastic dragging for more precise positioning
//       dragMomentum={false} // Disable momentum for more control
//       onDragStart={() => onDragStart && onDragStart()}
//       onDragEnd={(e, info) => {
//         if (onDragEnd) {
//           // Calculate new position relative to transform origin (center of table)
//           const newX = position.x + info.offset.x;
//           const newY = position.y + info.offset.y;
//           onDragEnd(tableName, { x: newX, y: newY });
//         }
//       }}
//       onClick={(e) => {
//         e.stopPropagation();
//         onClick && onClick();
//       }}
//       whileHover={{ scale: 1.05 }}
//       whileTap={{ scale: isDraggable ? 0.95 : 1 }}
//     >
//       {/* Table circle */}
//       <div className={tableContainerClasses}>
//         {/* Guest indicators */}
//         {generateGuestIndicators()}
        
//         {/* Table name - only show if requested */}
//         {showName && (
//           <div className={`text-xs font-medium ${text} z-10`}>{tableName}</div>
//         )}
//       </div>
      
//       {/* Occupancy indicator */}
//       <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-6 text-xs font-medium ${text}`}>
//         {table.filled}/{table.capacity}
//       </div>
      
//       {/* Table type label */}
//       <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-semibold text-gray-700 whitespace-nowrap">
//         {tableName.split(' ')[0]}
//         <br />
//         {tableName.split(' ').slice(1).join(' ')}
//       </div>
//     </motion.div>
//   );
// };

// export default TableComponent;

import React from 'react';
import { motion } from 'framer-motion';

const TableComponent = ({
  tableName,
  table,
  position,
  viewMode,
  selectedTable,
  getTableColor,
  getTableDominantSide,
  getTableSize,
  isDraggable,
  onDragStart,
  onDragEnd,
  onClick,
  showName = true,
  dragConstraints = { left: 0, right: 800, top: 0, bottom: 600 },
  draggingTable = null
}) => {
  const isSelected = selectedTable === tableName;
  const { bg, border, text } = getTableColor(table, viewMode);
  const tableSize = getTableSize(table);
  
  // Get numerical size from tableSize class
  const getNumericSize = () => {
    // Extract numeric value from classes like 'w-16 h-16'
    const sizeMatch = tableSize.match(/w-(\d+)/);
    return sizeMatch ? parseInt(sizeMatch[1]) : 16;
  };
  
  // Generate guest indicators (dots around the table)
  const generateGuestIndicators = () => {
    if (!table.guests || table.guests.length === 0) return null;
    
    const totalGuests = table.guests.length;
    const tableNumericSize = getNumericSize();
    const radius = tableNumericSize / 2;
    
    return table.guests.map((guest, index) => {
      // Calculate position in a circle around the table
      const angle = (index / totalGuests) * Math.PI * 2;
      // Place dots exactly on the perimeter
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      
      // Determine guest dot style based on attributes
      let dotClasses = 'absolute w-2 h-2 rounded-full';
      
      // VIP guests get a special border
      if (guest.hierarchy && guest.hierarchy.includes('VIP')) {
        dotClasses += ' ring-1 ring-yellow-400';
      }
      
      // Color based on bride/groom side
      if (guest.side === 'Bride') {
        dotClasses += ' bg-pink-500';
      } else if (guest.side === 'Groom') {
        dotClasses += ' bg-blue-500';
      } else {
        dotClasses += ' bg-gray-500';
      }
      
      // Show accessibility indicator
      if (guest.hasDisability) {
        dotClasses += ' animate-pulse';
      }
      
      return (
        <div
          key={`guest-${index}`}
          className={dotClasses}
          style={{
            transform: `translate(${x}px, ${y}px)`,
            left: '50%',
            top: '50%',
            marginLeft: '-2px',
            marginTop: '-2px',
          }}
          title={guest.name}
        />
      );
    });
  };

  // Dynamic classes for responsive behavior
  const tableContainerClasses = `${tableSize} rounded-full ${bg} ${border} border-2 flex items-center justify-center relative ${
    isSelected ? 'ring-4 ring-indigo-300' : ''
  }`;

  return (
    <motion.div
      className="absolute cursor-pointer"
      style={{
        left: position.x,
        top: position.y,
        zIndex: isSelected ? 10 : draggingTable === tableName ? 20 : 1,
        transform: 'translate(-50%, -50%)'
      }}
      drag={isDraggable}
      dragConstraints={dragConstraints}
      dragElastic={0}
      dragMomentum={false}
      onDragStart={() => onDragStart && onDragStart(tableName)}
      onDragEnd={(e, info) => {
        if (onDragEnd) {
          // Correctly pass the tableName and the info object
          onDragEnd(tableName, info);
        }
      }}
      onClick={(e) => {
        e.stopPropagation();
        onClick && onClick();
      }}
    >
      {/* Table circle */}
      <div className={tableContainerClasses}>
        {/* Guest indicators */}
        {generateGuestIndicators()}
        
        {/* Table name - only show if requested */}
        {showName && (
          <div className={`text-xs font-medium ${text} z-10`}>{tableName}</div>
        )}
      </div>
      
      {/* Occupancy indicator */}
      <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-6 text-xs font-medium ${text}`}>
        {table.filled}/{table.capacity}
      </div>
      
      {/* Table type label */}
      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-semibold text-gray-700 whitespace-nowrap">
        {tableName.split(' ')[0]}
        <br />
        {tableName.split(' ').slice(1).join(' ')}
      </div>
    </motion.div>
  );
};

export default TableComponent;