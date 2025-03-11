import React, { memo, useMemo } from 'react';

// Memoized SVG components
const ClockIcon = memo(() => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1 text-red-400" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
  </svg>
));

const ArrowIcon = memo(() => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
  </svg>
));

ClockIcon.displayName = 'ClockIcon';
ArrowIcon.displayName = 'ArrowIcon';

const WeddingAttireCard = memo(({ onViewOptions }) => {
  // Fixed layout that works on both mobile and desktop
  return (
    <section className="mb-8" id="wedding-attire">
      <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
        <div className="p-4 sm:p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Aso-ebi & Formal Wear</h3>
          
          {/* Grid layout for better mobile support */}
          <div className="grid grid-cols-5 gap-1 sm:gap-2 mb-4">
            {/* Bride's Side Women */}
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-lg bg-purple-800 shadow-sm mb-1"></div>
              <span className="text-[10px] sm:text-xs text-center text-gray-500">Bride's Side</span>
              <span className="text-[10px] sm:text-xs text-center text-gray-500">Women</span>
            </div>
            
            {/* Bride's Side Men */}
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-lg bg-blue-900 shadow-sm mb-1"></div>
              <span className="text-[10px] sm:text-xs text-center text-gray-500">Bride's Side</span>
              <span className="text-[10px] sm:text-xs text-center text-gray-500">Men</span>
            </div>
            
            {/* Groom's Side Women */}
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-lg bg-yellow-700 shadow-sm mb-1"></div>
              <span className="text-[10px] sm:text-xs text-center text-gray-500">Groom's Side</span>
              <span className="text-[10px] sm:text-xs text-center text-gray-500">Women</span>
            </div>
            
            {/* Groom's Side Men */}
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-lg bg-green-800 shadow-sm mb-1"></div>
              <span className="text-[10px] sm:text-xs text-center text-gray-500">Groom's Side</span>
              <span className="text-[10px] sm:text-xs text-center text-gray-500">Men</span>
            </div>
            
            {/* Formal Option */}
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-lg bg-gray-900 shadow-sm mb-1"></div>
              <span className="text-[10px] sm:text-xs text-center text-gray-500">Formal</span>
              <span className="text-[10px] sm:text-xs text-center text-gray-500">Men's Suits</span>
            </div>
          </div>
          
          <p className="text-sm sm:text-base text-gray-700 mb-4">
            We've selected beautiful fabrics for our celebration. Choose from traditional Aso-ebi 
            options for both the bride's and groom's sides, or select formal suits for men.
          </p>
          
          <div className="flex justify-between items-center">
            <div className="flex items-center text-gray-600 text-sm">
              <ClockIcon />
              Order by April 1st
            </div>
            <button 
              className="border border-gray-400 text-gray-600 hover:bg-gray-100 px-5 py-2 rounded-md transition-colors duration-200 font-medium flex items-center"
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

// Add display name
WeddingAttireCard.displayName = 'WeddingAttireCard';

export default WeddingAttireCard;