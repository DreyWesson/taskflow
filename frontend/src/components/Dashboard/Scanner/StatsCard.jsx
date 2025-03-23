import { Users } from 'lucide-react';
import React from 'react';

const StatsCard = ({ checkedIn, expected, size }) => {
  const isMobile = size === 'small';
  const progress = Math.round((checkedIn / expected) * 100);
  
  return (
    <div className={`${isMobile ? 'mx-3' : ''} bg-white rounded-lg shadow-sm`}>
      <div className={`${isMobile ? 'p-3 grid grid-cols-3 gap-2' : 'p-4 flex justify-around'}`}>
        {/* Checked In Stats */}
        <div className="flex flex-col items-center">
          <p className={`${isMobile ? 'text-xs' : 'text-sm'} text-neutral-500 dark:text-neutral-900`}>Checked In</p>
          <div className={`${isMobile ? 'w-8 h-8 my-1' : 'w-12 h-12 my-2'} bg-neutral-100 dark:bg-neutral-300 rounded-full flex items-center justify-center`}>
            <span className={`text-gray-700 ${isMobile ? 'text-sm' : ''}`}>✓</span>
          </div>
          <p className={`${isMobile ? 'text-lg' : 'text-2xl'} font-bold`}>{checkedIn}</p>
        </div>
        
        {/* Expected Stats */}
        <div className="flex flex-col items-center">
          <p className={`${isMobile ? 'text-xs' : 'text-sm'} text-neutral-500 dark:text-neutral-900`}>Expected</p>
          <div className={`${isMobile ? 'w-8 h-8 my-1' : 'w-12 h-12 my-2'} bg-neutral-100 dark:bg-neutral-300 rounded-full flex items-center justify-center`}>
            <span className={`text-gray-700 ${isMobile ? 'text-sm' : ''}`}><Users/></span>
          </div>
          <p className={`${isMobile ? 'text-lg' : 'text-2xl'} font-bold`}>{expected}</p>
        </div>
        
        {/* Progress Stats */}
        <div className="flex flex-col items-center">
          <p className={`${isMobile ? 'text-xs' : 'text-sm'} text-neutral-500 dark:text-neutral-900`}>Progress</p>
          <div className={`${isMobile ? 'w-8 h-8 my-1' : 'w-12 h-12 my-2'} flex items-center justify-center`}>
            <div className={`${isMobile ? 'w-8 h-8' : 'w-12 h-12'} relative`}>
              <svg viewBox="0 0 36 36" className={`${isMobile ? 'w-8 h-8' : 'w-12 h-12'}`}>
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#eee"
                  strokeWidth="3"
                />
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#4CAF50"
                  strokeWidth="3"
                  strokeDasharray={`${progress}, 100`}
                />
              </svg>
            </div>
          </div>
          <p className={`${isMobile ? 'text-lg' : 'text-2xl'} font-bold`}>{progress}%</p>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;