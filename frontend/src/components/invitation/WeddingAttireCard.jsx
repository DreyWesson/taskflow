// // // // import React, { memo, useMemo } from 'react';

// // // // // Memoized SVG components
// // // // const ClockIcon = memo(() => (
// // // //   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1 text-red-400" viewBox="0 0 20 20" fill="currentColor">
// // // //     <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
// // // //   </svg>
// // // // ));

// // // // const ArrowIcon = memo(() => (
// // // //   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
// // // //     <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
// // // //   </svg>
// // // // ));

// // // // ClockIcon.displayName = 'ClockIcon';
// // // // ArrowIcon.displayName = 'ArrowIcon';

// // // // const WeddingAttireCard = memo(({ onViewOptions }) => {
// // // //   // Fixed layout that works on both mobile and desktop
// // // //   return (
// // // //     <section className="mb-8" id="wedding-attire">
// // // //       <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
// // // //         <div className="p-4 sm:p-6">
// // // //           <h3 className="text-xl font-bold text-gray-800 mb-4">Aso-ebi & Formal Wear</h3>
          
// // // //           {/* Grid layout for better mobile support */}
// // // //           <div className="grid grid-cols-5 gap-1 sm:gap-2 mb-4">
// // // //             {/* Bride's Side Women */}
// // // //             <div className="flex flex-col items-center">
// // // //               <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-lg bg-purple-800 shadow-sm mb-1"></div>
// // // //               <span className="text-[10px] sm:text-xs text-center text-gray-500">Bride's Side</span>
// // // //               <span className="text-[10px] sm:text-xs text-center text-gray-500">Women</span>
// // // //             </div>
            
// // // //             {/* Bride's Side Men */}
// // // //             <div className="flex flex-col items-center">
// // // //               <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-lg bg-blue-900 shadow-sm mb-1"></div>
// // // //               <span className="text-[10px] sm:text-xs text-center text-gray-500">Bride's Side</span>
// // // //               <span className="text-[10px] sm:text-xs text-center text-gray-500">Men</span>
// // // //             </div>
            
// // // //             {/* Groom's Side Women */}
// // // //             <div className="flex flex-col items-center">
// // // //               <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-lg bg-yellow-700 shadow-sm mb-1"></div>
// // // //               <span className="text-[10px] sm:text-xs text-center text-gray-500">Groom's Side</span>
// // // //               <span className="text-[10px] sm:text-xs text-center text-gray-500">Women</span>
// // // //             </div>
            
// // // //             {/* Groom's Side Men */}
// // // //             <div className="flex flex-col items-center">
// // // //               <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-lg bg-green-800 shadow-sm mb-1"></div>
// // // //               <span className="text-[10px] sm:text-xs text-center text-gray-500">Groom's Side</span>
// // // //               <span className="text-[10px] sm:text-xs text-center text-gray-500">Men</span>
// // // //             </div>
            
// // // //             {/* Formal Option */}
// // // //             <div className="flex flex-col items-center">
// // // //               <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-lg bg-gray-900 shadow-sm mb-1"></div>
// // // //               <span className="text-[10px] sm:text-xs text-center text-gray-500">Formal</span>
// // // //               <span className="text-[10px] sm:text-xs text-center text-gray-500">Men's Suits</span>
// // // //             </div>
// // // //           </div>
          
// // // //           <p className="text-sm sm:text-base text-gray-700 mb-4">
// // // //             We've selected beautiful fabrics for our celebration. Choose from traditional Aso-ebi 
// // // //             options for both the bride's and groom's sides, or select formal suits for men.
// // // //           </p>
          
// // // //           <div className="flex justify-between items-center">
// // // //             <div className="flex items-center text-gray-600 text-sm">
// // // //               <ClockIcon />
// // // //               Order by April 1st
// // // //             </div>
// // // //             <button 
// // // //               className="border border-gray-400 text-gray-600 hover:bg-gray-100 px-5 py-2 rounded-md transition-colors duration-200 font-medium flex items-center"
// // // //               onClick={onViewOptions}
// // // //             >
// // // //               View Options
// // // //               <ArrowIcon />
// // // //             </button>
// // // //           </div>
// // // //         </div>
// // // //       </div>
// // // //     </section>
// // // //   );
// // // // });

// // // // // Add display name
// // // // WeddingAttireCard.displayName = 'WeddingAttireCard';

// // // // export default WeddingAttireCard;
// // // import React, { memo, useMemo } from 'react';

// // // // Memoized SVG components with theme support
// // // const ClockIcon = memo(() => (
// // //   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1 text-error dark:text-error-light" viewBox="0 0 20 20" fill="currentColor">
// // //     <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
// // //   </svg>
// // // ));

// // // const ArrowIcon = memo(() => (
// // //   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1 text-neutral-600 dark:text-neutral-400" viewBox="0 0 20 20" fill="currentColor">
// // //     <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
// // //   </svg>
// // // ));

// // // ClockIcon.displayName = 'ClockIcon';
// // // ArrowIcon.displayName = 'ArrowIcon';

// // // const WeddingAttireCard = memo(({ onViewOptions }) => {
// // //   return (
// // //     <section className="mb-8" id="wedding-attire">
// // //       <div className="bg-white dark:bg-neutral-50 rounded-lg shadow-md overflow-hidden border border-neutral-200 dark:border-neutral-200">
// // //         <div className="p-4 sm:p-6">
// // //           <h3 className="text-xl font-bold text-neutral-800 dark:text-neutral-200 mb-4">Aso-ebi & Formal Wear</h3>
          
// // //           {/* Grid layout for better mobile support */}
// // //           <div className="grid grid-cols-5 gap-1 sm:gap-2 mb-4">
// // //             {/* Bride's Side Women */}
// // //             <div className="flex flex-col items-center">
// // //               <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-lg bg-purple-800 shadow-sm mb-1"></div>
// // //               <span className="text-[10px] sm:text-xs text-center text-neutral-500 dark:text-neutral-400">Bride's Side</span>
// // //               <span className="text-[10px] sm:text-xs text-center text-neutral-500 dark:text-neutral-400">Women</span>
// // //             </div>
            
// // //             {/* Bride's Side Men */}
// // //             <div className="flex flex-col items-center">
// // //               <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-lg bg-blue-900 shadow-sm mb-1"></div>
// // //               <span className="text-[10px] sm:text-xs text-center text-neutral-500 dark:text-neutral-400">Bride's Side</span>
// // //               <span className="text-[10px] sm:text-xs text-center text-neutral-500 dark:text-neutral-400">Men</span>
// // //             </div>
            
// // //             {/* Groom's Side Women */}
// // //             <div className="flex flex-col items-center">
// // //               <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-lg bg-yellow-700 shadow-sm mb-1"></div>
// // //               <span className="text-[10px] sm:text-xs text-center text-neutral-500 dark:text-neutral-400">Groom's Side</span>
// // //               <span className="text-[10px] sm:text-xs text-center text-neutral-500 dark:text-neutral-400">Women</span>
// // //             </div>
            
// // //             {/* Groom's Side Men */}
// // //             <div className="flex flex-col items-center">
// // //               <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-lg bg-green-800 shadow-sm mb-1"></div>
// // //               <span className="text-[10px] sm:text-xs text-center text-neutral-500 dark:text-neutral-400">Groom's Side</span>
// // //               <span className="text-[10px] sm:text-xs text-center text-neutral-500 dark:text-neutral-400">Men</span>
// // //             </div>
            
// // //             {/* Formal Option */}
// // //             <div className="flex flex-col items-center">
// // //               <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-lg bg-neutral-900 dark:bg-neutral-800 shadow-sm mb-1"></div>
// // //               <span className="text-[10px] sm:text-xs text-center text-neutral-500 dark:text-neutral-400">Formal</span>
// // //               <span className="text-[10px] sm:text-xs text-center text-neutral-500 dark:text-neutral-400">Men's Suits</span>
// // //             </div>
// // //           </div>
          
// // //           <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 mb-4">
// // //             We've selected beautiful fabrics for our celebration. Choose from traditional Aso-ebi 
// // //             options for both the bride's and groom's sides, or select formal suits for men.
// // //           </p>
          
// // //           <div className="flex justify-between items-center">
// // //             <div className="flex items-center text-neutral-600 dark:text-neutral-400 text-sm">
// // //               <ClockIcon />
// // //               Order by April 1st
// // //             </div>
// // //             <button 
// // //               className="border border-neutral-400 dark:border-neutral-500 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700 px-5 py-2 rounded-md transition-colors duration-200 font-medium flex items-center"
// // //               onClick={onViewOptions}
// // //             >
// // //               View Options
// // //               <ArrowIcon />
// // //             </button>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // });

// // // // Add display name
// // // WeddingAttireCard.displayName = 'WeddingAttireCard';

// // // export default WeddingAttireCard;
// // import React, { memo } from 'react';

// // // Memoized SVG components with theme support
// // const ClockIcon = memo(() => (
// //   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1 text-error-light" viewBox="0 0 20 20" fill="currentColor">
// //     <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
// //   </svg>
// // ));

// // const ArrowIcon = memo(() => (
// //   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1 text-white" viewBox="0 0 20 20" fill="currentColor">
// //     <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
// //   </svg>
// // ));

// // ClockIcon.displayName = 'ClockIcon';
// // ArrowIcon.displayName = 'ArrowIcon';

// // const WeddingAttireCard = memo(({ onViewOptions }) => {
// //   return (
// //     <section className="mb-8" id="wedding-attire">
// //       <div className="bg-white dark:bg-neutral-50 rounded-lg shadow-md overflow-hidden border border-neutral-200 dark:border-neutral-300">
// //         <div className="p-4 sm:p-6">
// //           <h3 className="text-xl font-bold text-neutral-800 dark:text-white mb-4">Aso-ebi & Formal Wear</h3>
          
// //           {/* Grid layout for better mobile support */}
// //           <div className="grid grid-cols-5 gap-1 sm:gap-2 mb-4">
// //             {/* Bride's Side Women */}
// //             <div className="flex flex-col items-center">
// //               <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-lg bg-purple-800 shadow-sm mb-1"></div>
// //               <span className="text-[10px] sm:text-xs text-center text-neutral-600 dark:text-neutral-200">Bride's Side</span>
// //               <span className="text-[10px] sm:text-xs text-center text-neutral-600 dark:text-neutral-200">Women</span>
// //             </div>
            
// //             {/* Other color swatches follow the same pattern... */}
// //             {/* Formal Option */}
// //             <div className="flex flex-col items-center">
// //               <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-lg bg-neutral-900 dark:bg-neutral-700 shadow-sm mb-1"></div>
// //               <span className="text-[10px] sm:text-xs text-center text-neutral-600 dark:text-neutral-200">Formal</span>
// //               <span className="text-[10px] sm:text-xs text-center text-neutral-600 dark:text-neutral-200">Men's Suits</span>
// //             </div>
// //           </div>
          
// //           <p className="text-sm sm:text-base text-neutral-700 dark:text-white mb-4">
// //             We've selected beautiful fabrics for our celebration. Choose from traditional Aso-ebi 
// //             options for both the bride's and groom's sides, or select formal suits for men.
// //           </p>
          
// //           <div className="flex justify-between items-center">
// //             <div className="flex items-center text-neutral-600 dark:text-white text-sm">
// //               <ClockIcon />
// //               Order by April 1st
// //             </div>
// //             <button 
// //               className="border border-neutral-400 dark:border-neutral-200 text-neutral-600 dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-600 px-5 py-2 rounded-md transition-colors duration-200 font-medium flex items-center"
// //               onClick={onViewOptions}
// //             >
// //               View Options
// //               <ArrowIcon />
// //             </button>
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // });

// // WeddingAttireCard.displayName = 'WeddingAttireCard';

// // export default WeddingAttireCard;
// import React, { memo } from 'react';

// // Memoized SVG components with theme support
// const ClockIcon = memo(() => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1 text-primary-500" viewBox="0 0 20 20" fill="currentColor">
//     <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
//   </svg>
// ));

// const ArrowIcon = memo(() => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1 text-white" viewBox="0 0 20 20" fill="currentColor">
//     <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
//   </svg>
// ));

// ClockIcon.displayName = 'ClockIcon';
// ArrowIcon.displayName = 'ArrowIcon';

// const WeddingAttireCard = memo(({ onViewOptions }) => {
//   // Array of attire options for scalability
//   const attireOptions = [
//     { id: 1, color: 'bg-purple-800', title: 'Bride\'s Side', subtitle: 'Women' },
//     { id: 2, color: 'bg-blue-900', title: 'Bride\'s Side', subtitle: 'Men' },
//     { id: 3, color: 'bg-yellow-700', title: 'Groom\'s Side', subtitle: 'Women' },
//     { id: 4, color: 'bg-green-800', title: 'Groom\'s Side', subtitle: 'Men' },
//     { id: 5, color: 'bg-neutral-900 dark:bg-neutral-700', title: 'Formal', subtitle: 'Men\'s Suits' },
//   ];

//   return (
//     <section className="mb-8" id="wedding-attire">
//       <div className="bg-white dark:bg-neutral-50 rounded-lg shadow-md overflow-hidden border border-neutral-200 dark:border-neutral-300">
//         <div className="p-4 sm:p-6">
//           <h3 className="text-xl font-bold text-neutral-800 dark:text-white mb-4">Aso-ebi & Formal Wear</h3>
          
//           {/* Grid layout with mapped options */}
//           <div className="grid grid-cols-5 gap-1 sm:gap-2 mb-4">
//             {attireOptions.map(option => (
//               <div key={option.id} className="flex flex-col items-center">
//                 <div className={`w-10 h-10 sm:w-14 sm:h-14 rounded-lg ${option.color} shadow-sm mb-1`}></div>
//                 <span className="text-[10px] sm:text-xs text-center font-medium text-neutral-700 dark:text-white">{option.title}</span>
//                 <span className="text-[10px] sm:text-xs text-center font-medium text-neutral-700 dark:text-white">{option.subtitle}</span>
//               </div>
//             ))}
//           </div>
          
//           <p className="text-sm sm:text-base text-neutral-700 dark:text-white mb-4">
//             We've selected beautiful fabrics for our celebration. Choose from traditional Aso-ebi 
//             options for both the bride's and groom's sides, or select formal suits for men.
//           </p>
          
//           <div className="flex justify-between items-center">
//             <div className="flex items-center text-neutral-600 dark:text-white text-sm">
//               <ClockIcon />
//               Order by April 1st
//             </div>
//             <button 
//               className="border border-neutral-400 dark:border-neutral-200 text-neutral-600 dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-600 px-5 py-2 rounded-md transition-colors duration-200 font-medium flex items-center"
//               onClick={onViewOptions}
//             >
//               View Options
//               <ArrowIcon />
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// });

// WeddingAttireCard.displayName = 'WeddingAttireCard';

// export default WeddingAttireCard;

import React, { memo } from 'react';

// Memoized SVG components with theme support
// const ClockIcon = memo(() => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1 text-primary-500" viewBox="0 0 20 20" fill="currentColor">
//     <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
//   </svg>
// ));
// Memoized SVG components with theme support
const ClockIcon = memo(() => {
  // Use inline SVG with a strong style override
  return (
    <div className="inline-flex" style={{ color: 'var(--color-primary-300)' }}>
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        className="h-5 w-5 mr-1" 
        viewBox="0 0 20 20" 
        fill="currentColor"
      >
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
      </svg>
    </div>
  );
});

const ArrowIcon = memo(() => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
  </svg>
));

ClockIcon.displayName = 'ClockIcon';
ArrowIcon.displayName = 'ArrowIcon';

const WeddingAttireCard = memo(({ onViewOptions }) => {
  // Array of attire options for scalability
  const attireOptions = [
    { id: 1, color: 'bg-purple-800', title: 'Bride\'s Side', subtitle: 'Women' },
    { id: 2, color: 'bg-blue-900', title: 'Bride\'s Side', subtitle: 'Men' },
    { id: 3, color: 'bg-yellow-700', title: 'Groom\'s Side', subtitle: 'Women' },
    { id: 4, color: 'bg-green-800', title: 'Groom\'s Side', subtitle: 'Men' },
    { id: 5, color: 'bg-neutral-900 dark:bg-neutral-700', title: 'Formal', subtitle: 'Men\'s Suits' },
  ];

  return (
    <section className="mb-8" id="wedding-attire">
      <div className="bg-white dark:bg-neutral-50 rounded-lg shadow-md overflow-hidden border border-neutral-200 dark:border-neutral-300">
        <div className="p-4 sm:p-6">
          <h3 className="text-xl font-bold text-neutral-800 dark:text-gray-200 mb-4">Aso-ebi & Formal Wear</h3>
          
          {/* Grid layout with mapped options */}
          <div className="grid grid-cols-5 gap-1 sm:gap-2 mb-4">
            {attireOptions.map(option => (
              <div key={option.id} className="flex flex-col items-center">
                <div className={`w-10 h-10 sm:w-14 sm:h-14 rounded-lg ${option.color} shadow-sm mb-1`}></div>
                <span className="text-[10px] sm:text-xs text-center font-medium text-neutral-700 dark:text-gray-300">{option.title}</span>
                <span className="text-[10px] sm:text-xs text-center font-medium text-neutral-700 dark:text-gray-300">{option.subtitle}</span>
              </div>
            ))}
          </div>
          
          <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 mb-4">
            We've selected beautiful fabrics for our celebration. Choose from traditional Aso-ebi 
            options for both the bride's and groom's sides, or select formal suits for men.
          </p>
          
          <div className="flex justify-between items-center">
            <div className="flex items-center text-neutral-600 dark:text-gray-300 text-sm">
              <ClockIcon />
              Order by April 1st
            </div>
            <button 
              className="border border-neutral-400 dark:border-neutral-300 text-neutral-600 dark:text-gray-300 hover:bg-neutral-100 dark:hover:bg-neutral-600 px-5 py-2 rounded-md transition-colors duration-200 font-medium flex items-center"
              onClick={onViewOptions}
            >
              View Options
              <ArrowIcon />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
});

WeddingAttireCard.displayName = 'WeddingAttireCard';

export default WeddingAttireCard;