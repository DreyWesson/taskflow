
// import React from 'react';
// import { motion } from 'framer-motion';

// const DetailsPanel = ({ tables, selectedTable, getTableColor, onClose }) => {
//   if (!selectedTable) return null;
//   const table = tables[selectedTable];
//   if (!table) return null;

//   // Get the color classes from the getTableColor function
//   const { bg, border, text } = getTableColor(table, 'default');
  
//   // Convert Tailwind bg class to corresponding color
//   const getColorFromClass = (className) => {
//     // Map common Tailwind color classes to approximate hex values
//     const colorMap = {
//       'bg-rose-100': '#ffe4e6',
//       'bg-blue-100': '#dbeafe',
//       'bg-green-100': '#dcfce7',
//       'bg-gray-100': '#f3f4f6',
//       'bg-pink-100': '#fce7f3',
//       'bg-purple-100': '#f3e8ff',
//       'bg-yellow-100': '#fef9c3',
//       'bg-indigo-100': '#e0e7ff'
//     };
    
//     // Find the color class in the string
//     for (const [classPrefix, hexColor] of Object.entries(colorMap)) {
//       if (className.includes(classPrefix)) {
//         return hexColor;
//       }
//     }
    
//     // Default fallback color
//     return '#e5e7eb';
//   };
  
//   return (
//     <motion.div 
//       initial={{ opacity: 0, x: 50 }}
//       animate={{ opacity: 1, x: 0 }}
//       exit={{ opacity: 0, x: 50 }}
//       className="absolute right-4 top-4 bg-white p-5 rounded-xl shadow-lg border border-gray-200 z-10 w-80"
//     >
//       <div className="flex justify-between items-center mb-3">
//         <h3 className="text-lg font-bold text-gray-800">{selectedTable}</h3>
//         <button 
//           className="text-gray-500 hover:text-gray-700 transition-colors"
//           onClick={onClose}
//         >
//           <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
//             <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
//           </svg>
//         </button>
//       </div>
      
//       <div className="flex items-center gap-3 mb-3">
//         <div className={`w-4 h-4 rounded-full ${bg}`}></div>
//         <span className="text-sm font-medium text-gray-700">{table.type} Table</span>
//         <div className="flex-1"></div>
//         <div className="text-sm text-gray-600">
//           <span className="font-semibold">{table.filled}</span>/{table.capacity} seats
//         </div>
//       </div>
      
//       <div className="mb-4">
//         <div className="flex justify-between items-center mb-1">
//           <span className="text-xs font-medium text-gray-500">Satisfaction Score</span>
//           <span className={`text-xs font-medium ${
//             table.satisfaction >= 90 ? 'text-green-600' : 
//             table.satisfaction >= 80 ? 'text-yellow-600' : 'text-red-600'
//           }`}>
//             {table.satisfaction}%
//           </span>
//         </div>
//         <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
//           <div 
//             className={`h-full rounded-full ${
//               table.satisfaction >= 90 ? 'bg-green-500' : 
//               table.satisfaction >= 80 ? 'bg-yellow-500' : 'bg-red-500'
//             }`}
//             style={{ width: `${table.satisfaction}%` }}
//           ></div>
//         </div>
//       </div>
      
//       <div className="mb-2">
//         <h4 className="font-medium text-sm text-gray-700 mb-1">Guest Breakdown</h4>
//         <div className="flex gap-2 text-xs mb-2">
//           <span className="inline-block px-2 py-1 rounded-full bg-blue-100 text-blue-800">{table.guests.filter(g => g.side === 'Groom').length} Groom</span>
//           <span className="inline-block px-2 py-1 rounded-full bg-pink-100 text-pink-800">{table.guests.filter(g => g.side === 'Bride').length} Bride</span>
//           <span className="inline-block px-2 py-1 rounded-full bg-purple-100 text-purple-800">
//             {table.guests.filter(g => g.hierarchy.includes('VIP')).length} VIP
//           </span>
//           {table.guests.some(g => g.hasDisability) && (
//             <span className="inline-block px-2 py-1 rounded-full bg-indigo-100 text-indigo-800">♿ Needs</span>
//           )}
//         </div>
//       </div>
      
//       <div className="border-t border-gray-100 pt-3">
//         <h4 className="font-medium text-sm text-gray-700 mb-2">Assigned Guests</h4>
//         <ul className="space-y-3 max-h-60 overflow-y-auto pr-2">
//           {table.guests.map((guest, index) => (
//             <li key={index} className="flex items-start">
//               <div 
//                 className="w-2 h-2 mt-1.5 mr-2 rounded-full flex-shrink-0"
//                 style={{ backgroundColor: guest.side === 'Bride' ? 'rgb(244, 114, 182)' : 'rgb(59, 130, 246)' }}
//               ></div>
//               <div className="flex-1">
//                 <div className="font-medium text-sm">{guest.name}</div>
//                 <div className="flex flex-wrap gap-1 mt-1">
//                   <span className="text-xs px-1.5 py-0.5 bg-gray-100 text-gray-700 rounded">
//                     {guest.hierarchy}
//                   </span>
//                   <span className="text-xs px-1.5 py-0.5 rounded"
//                     style={{ backgroundColor: guest.side === 'Bride' ? 'rgb(252, 231, 243)' : 'rgb(219, 234, 254)', color: guest.side === 'Bride' ? 'rgb(157, 23, 77)' : 'rgb(29, 78, 216)' }}
//                   >
//                     {guest.side}
//                   </span>
//                   {guest.hasDisability && (
//                     <span className="text-xs px-1.5 py-0.5 bg-blue-100 text-blue-800 rounded">
//                       Accessibility
//                     </span>
//                   )}
//                 </div>
//               </div>
//             </li>
//           ))}
//         </ul>
//       </div>
//     </motion.div>
//   );
// };

// export default DetailsPanel;
import React from 'react';
import { motion } from 'framer-motion';

const DetailsPanel = ({ tables, selectedTable, getTableColor, onClose, gridInfo }) => {
  if (!selectedTable) return null;
  const table = tables[selectedTable];
  if (!table) return null;

  // Get the color classes from the getTableColor function
  const { bg, border, text } = getTableColor(table, 'default');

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
          onClick={onClose}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
      
      <div className="flex items-center gap-3 mb-3">
        <div className={`w-4 h-4 rounded-full ${bg}`}></div>
        <span className="text-sm font-medium text-gray-700">{table.type} Table</span>
        <div className="flex-1"></div>
        <div className="text-sm text-gray-600">
          <span className="font-semibold">{table.filled}</span>/{table.capacity} seats
        </div>
      </div>
      
      {/* Grid position information - if available */}
      {gridInfo && gridInfo[selectedTable] && (
        <div className="mb-3 px-3 py-2 bg-blue-50 rounded-lg border border-blue-100">
          <div className="text-sm text-blue-800">
            <span className="font-medium">Grid Position:</span> Row {gridInfo[selectedTable].row}, Column {gridInfo[selectedTable].col}
          </div>
        </div>
      )}
      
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
          {table.guests.some(g => g.hasDisability) && (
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
                  {guest.hasDisability && (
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

export default DetailsPanel;