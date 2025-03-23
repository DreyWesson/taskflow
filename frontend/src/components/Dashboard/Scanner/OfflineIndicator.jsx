import React from 'react';

const OfflineIndicator = ({ size }) => {
  const isMobile = size === 'small';
  
  return (
    <div className={`bg-green-100 ${isMobile ? 'p-2' : 'p-3'} flex items-center justify-center mt-auto`}>
      <div className={`${isMobile ? 'w-5 h-5' : 'w-6 h-6'} bg-green-500 rounded-full flex items-center justify-center mr-2`}>
        <span className="text-white text-xs">✓</span>
      </div>
      <span className={`text-green-600 ${isMobile ? 'text-xs' : ''}`}>Offline Mode Active</span>
    </div>
  );
};

export default OfflineIndicator;