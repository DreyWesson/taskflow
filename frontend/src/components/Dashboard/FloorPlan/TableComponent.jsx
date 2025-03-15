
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
//   draggingTable = null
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

//   return (
//     <motion.div
//       className="absolute cursor-pointer"
//       style={{
//         left: position.x,
//         top: position.y,
//         zIndex: isSelected ? 10 : draggingTable === tableName ? 20 : 1,
//         transform: 'translate(-50%, -50%)'
//       }}
//       drag={isDraggable}
//       dragConstraints={dragConstraints}
//       dragElastic={0}
//       dragMomentum={false}
//       onDragStart={() => onDragStart && onDragStart(tableName)}
//       onDragEnd={(e, info) => {
//         if (onDragEnd) {
//           // Correctly pass the tableName and the info object
//           onDragEnd(tableName, info);
//         }
//       }}
//       onClick={(e) => {
//         e.stopPropagation();
//         onClick && onClick();
//       }}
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
  draggingTable = null,
  gridInfo = null // New prop to display grid position (row/column)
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

  // Extract table type and number
  const tableTypeName = tableName.split(' ')[0];
  const tableNumber = tableName.split(' ').slice(1).join(' ');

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
          onDragEnd(tableName, info);
        }
      }}
      onClick={(e) => {
        e.stopPropagation();
        onClick && onClick();
      }}
    >
      {/* Improved Table Label (positioned at top) */}
      <div className="absolute -top-9 left-1/2 transform -translate-x-1/2 text-center">
        <div className="font-semibold text-xs text-gray-700">{tableTypeName}</div>
        <div className="font-semibold text-xs text-gray-700">{tableNumber}</div>
        {gridInfo && (
          <div className="text-xs text-gray-500 mt-0.5">
            Row {gridInfo.row}, Col {gridInfo.col}
          </div>
        )}
      </div>
      
      {/* Table circle */}
      <div className={`${tableSize} rounded-full ${bg} ${border} border-2 flex items-center justify-center relative ${
        isSelected ? 'ring-4 ring-indigo-300' : ''
      }`}>
        {/* Guest indicators */}
        {generateGuestIndicators()}
      </div>
      
      {/* Improved Occupancy indicator - small pill below the table */}
      <div className="absolute -bottom-7 left-1/2 transform -translate-x-1/2 bg-white px-2 py-0.5 rounded-full shadow-sm border border-gray-200">
        <span className={`text-xs font-medium ${text}`}>
          {table.filled}/{table.capacity}
        </span>
      </div>
    </motion.div>
  );
};

export default TableComponent;