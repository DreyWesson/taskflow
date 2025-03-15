// // // // src/components/WeddingFloorPlan/StatusBar.jsx
// // // import React from 'react';

// // // const StatusBar = ({ tables }) => {
// // //   const totalGuests = Object.values(tables).reduce((total, table) => total + table.filled, 0);
// // //   const totalCapacity = Object.values(tables).reduce((total, table) => total + table.capacity, 0);
// // //   const utilization = Math.round((totalGuests / totalCapacity) * 100);
  
// // //   return (
// // //     <div className="absolute left-1/2 top-4 transform -translate-x-1/2 bg-white px-4 py-2 rounded-full shadow-md border border-gray-200 flex items-center gap-3 text-xs text-gray-600">
// // //       <div className="flex items-center gap-1">
// // //         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-500" viewBox="0 0 20 20" fill="currentColor">
// // //           <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
// // //         </svg>
// // //         <span className="font-medium text-gray-700">{totalGuests}</span> guests
// // //       </div>
// // //       <div className="h-3 border-l border-gray-300"></div>
// // //       <div className="flex items-center gap-1">
// // //         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
// // //           <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
// // //         </svg>
// // //         <span className="font-medium text-gray-700">{Object.keys(tables).length}</span> tables
// // //       </div>
// // //       <div className="h-3 border-l border-gray-300"></div>
// // //       <div className="flex items-center gap-1">
// // //         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-500" viewBox="0 0 20 20" fill="currentColor">
// // //           <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
// // //         </svg>
// // //         <span className="font-medium text-gray-700">{utilization}%</span> utilization
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default StatusBar;

// // // src/components/WeddingFloorPlan/StatusBar.jsx
// // import React from 'react';

// // const StatusBar = ({ tables }) => {
// //   console.log("StatusBar tables:", tables);
  
// //   const totalGuests = Object.values(tables).reduce((total, table) => {
// //     console.log("Table filled:", table?.filled);
// //     return total + (table?.filled || 0);
// //   }, 0);
  
// //   const totalCapacity = Object.values(tables).reduce((total, table) => {
// //     console.log("Table capacity:", table?.capacity);
// //     return total + (table?.capacity || 0);
// //   }, 0);
  
// //   console.log("totalGuests:", totalGuests, "totalCapacity:", totalCapacity);
  
// //   // Fix: Add a check to prevent division by zero
// //   const utilization = totalCapacity > 0 ? Math.round((totalGuests / totalCapacity) * 100) : 0;
// //   console.log("Calculated utilization:", utilization);
  
// //   return (
// //     <div className="absolute left-1/2 top-4 transform -translate-x-1/2 bg-white px-4 py-2 rounded-full shadow-md border border-gray-200 flex items-center gap-3 text-xs text-gray-600">
// //       <div className="flex items-center gap-1">
// //         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-500" viewBox="0 0 20 20" fill="currentColor">
// //           <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
// //         </svg>
// //         <span className="font-medium text-gray-700">{totalGuests}</span> guests
// //       </div>
// //       <div className="h-3 border-l border-gray-300"></div>
// //       <div className="flex items-center gap-1">
// //         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
// //           <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
// //         </svg>
// //         <span className="font-medium text-gray-700">{Object.keys(tables).length}</span> tables
// //       </div>
// //       <div className="h-3 border-l border-gray-300"></div>
// //       <div className="flex items-center gap-1">
// //         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-500" viewBox="0 0 20 20" fill="currentColor">
// //           <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
// //         </svg>
// //         <span className="font-medium text-gray-700">{utilization !== undefined && !isNaN(utilization) ? utilization : 0}%</span> utilization
// //       </div>
// //     </div>
// //   );
// // };

// // export default StatusBar;
// // src/components/WeddingFloorPlan/StatusBar.jsx
// import React from 'react';

// const StatusBar = ({ tables }) => {
//   // Calculate total guests safely
//   const totalGuests = Object.values(tables).reduce((total, table) => {
//     return total + (table?.filled || 0);
//   }, 0);
  
//   // Calculate total capacity safely
//   const totalCapacity = Object.values(tables).reduce((total, table) => {
//     return total + (table?.capacity || 0);
//   }, 0);
  
//   // Calculate utilization with error handling
//   const utilization = totalCapacity > 0 ? Math.round((totalGuests / totalCapacity) * 100) : 0;
  
//   return (
//     <div className="absolute left-1/2 top-4 transform -translate-x-1/2 bg-white px-4 py-2 rounded-full shadow-md border border-gray-200 flex items-center gap-3 text-xs text-gray-600">
//       <div className="flex items-center gap-1">
//         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-500" viewBox="0 0 20 20" fill="currentColor">
//           <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
//         </svg>
//         <span className="font-medium text-gray-700">{totalGuests}</span> guests
//       </div>
//       <div className="h-3 border-l border-gray-300"></div>
//       <div className="flex items-center gap-1">
//         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
//           <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
//         </svg>
//         <span className="font-medium text-gray-700">{Object.keys(tables).length}</span> tables
//       </div>
//       <div className="h-3 border-l border-gray-300"></div>
//       <div className="flex items-center gap-1">
//         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-500" viewBox="0 0 20 20" fill="currentColor">
//           <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
//         </svg>
//         <span className="font-medium text-gray-700">{utilization}%</span> utilization
//       </div>
//     </div>
//   );
// };

// export default StatusBar;

// src/components/WeddingFloorPlan/StatusBar.jsx
import React from 'react';

const StatusBar = ({ tables, mobileView = false }) => {
  // Calculate total guests safely
  const totalGuests = Object.values(tables).reduce((total, table) => {
    return total + (table?.filled || 0);
  }, 0);
  
  // Calculate total capacity safely
  const totalCapacity = Object.values(tables).reduce((total, table) => {
    return total + (table?.capacity || 0);
  }, 0);
  
  // Calculate utilization with error handling
  const utilization = totalCapacity > 0 ? Math.round((totalGuests / totalCapacity) * 100) : 0;
  
  // Styles based on view (mobile or desktop)
  const containerClasses = mobileView
    ? "bg-white px-3 py-1.5 rounded-full shadow-md border border-gray-200 flex items-center gap-2 text-xs text-gray-600"
    : "bg-white px-4 py-2 rounded-full shadow-md border border-gray-200 flex items-center gap-3 text-xs text-gray-600";

  return (
    <div className={containerClasses}>
      <div className="flex items-center gap-1">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-500" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
        </svg>
        <span className="font-medium text-gray-700">{totalGuests}</span>
        {!mobileView && <span>guests</span>}
      </div>
      
      <div className="h-3 border-l border-gray-300"></div>
      
      <div className="flex items-center gap-1">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
          <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
        </svg>
        <span className="font-medium text-gray-700">{Object.keys(tables).length}</span>
        {!mobileView && <span>tables</span>}
      </div>
      
      <div className="h-3 border-l border-gray-300"></div>
      
      <div className="flex items-center gap-1">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-500" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
        <span className="font-medium text-gray-700">{utilization}%</span>
      </div>
    </div>
  );
};

export default StatusBar;