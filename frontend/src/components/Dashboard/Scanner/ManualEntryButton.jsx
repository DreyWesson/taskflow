// // import React from 'react';

// // const ManualEntryButton = ({ onManualEntry, size }) => {
// //   const isMobile = size === 'small';
  
// //   return (
// //     <div className={`${isMobile ? 'mx-3 mb-4' : 'mx-4 mb-4'} bg-white rounded-lg ${isMobile ? 'shadow-sm' : 'border border-gray-200'} overflow-hidden`}>
// //       <button 
// //         className="w-full p-3 flex items-center hover:bg-gray-50 transition-colors duration-200 dark:bg-neutral-100"
// //         onClick={onManualEntry}
// //       >
// //         <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mr-3 shadow-sm">
// //           <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
// //             <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3Z"></path>
// //           </svg>
// //         </div>
// //         <span className={`text-gray-800 dark:text-gray-50 ${isMobile ? 'text-sm' : ''}`}>Enter Guest Code Manually</span>
// //       </button>
// //     </div>
// //   );
// // };

// // export default ManualEntryButton;
// // src/components/ManualEntryButton.js
// import React from 'react';

// const ManualEntryButton = ({ onManualEntry, size }) => {
//   const isMobile = size === 'small';
  
//   return (
//     <div className={`${isMobile ? 'mx-3 mb-4' : 'mx-4 mb-4'} bg-white dark:bg-neutral-100 rounded-lg ${isMobile ? 'shadow-sm' : 'border border-gray-200 dark:border-neutral-300'} overflow-hidden`}>
//       <button 
//         className="w-full p-3 flex items-center hover:bg-gray-50 dark:hover:bg-neutral-200 transition-colors duration-200"
//         onClick={onManualEntry}
//       >
//         <div className="w-10 h-10 bg-gray-100 dark:bg-neutral-200 rounded-full flex items-center justify-center mr-3 shadow-sm">
//           <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//             <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3Z"></path>
//           </svg>
//         </div>
//         <span className={`text-gray-800 dark:text-neutral-700 ${isMobile ? 'text-sm' : ''}`}>Enter Guest Code Manually</span>
//       </button>
//     </div>
//   );
// };

// export default ManualEntryButton;
import React from 'react';
import { UserCheck } from 'lucide-react';

const ManualEntryButton = ({ 
  onManualEntry, 
  size = 'medium',
  variant = 'card' // 'card' for the first style, 'simple' for the second style
}) => {
  const isMobile = size === 'small';
  
  // Card-style button (first variant)
  if (variant === 'card') {
    return (
      <div className={`${isMobile ? 'mx-3 mb-4' : 'mx-4 mb-4'} bg-white dark:bg-neutral-100 rounded-lg ${isMobile ? 'shadow-sm' : 'border border-gray-200 dark:border-neutral-300'} overflow-hidden`}>
        <button
          className="w-full p-3 flex items-center hover:bg-gray-50 dark:hover:bg-neutral-200 transition-colors duration-200"
          onClick={onManualEntry}
        >
          <div className="w-10 h-10 bg-gray-100 dark:bg-neutral-200 rounded-full flex items-center justify-center mr-3 shadow-sm">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3Z"></path>
            </svg>
          </div>
          <span className={`text-gray-800 dark:text-neutral-700 ${isMobile ? 'text-sm' : ''}`}>Enter Guest Code Manually</span>
        </button>
      </div>
    );
  }
  
  // Simple-style button (second variant)
  return (
    <button 
      className="flex items-center justify-center bg-neutral-100 dark:bg-neutral-200 p-4 rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-300 transition"
      onClick={onManualEntry}
    >
      <UserCheck size={20} className="mr-2 text-neutral-600 dark:text-neutral-500" />
      <span className="text-neutral-800 dark:text-neutral-700">Manual Check-in</span>
    </button>
  );
};

export default ManualEntryButton;