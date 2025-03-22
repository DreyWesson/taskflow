import React, { memo } from 'react';
import { ArrowIcon, ClockIcon } from './Registry/Icons';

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