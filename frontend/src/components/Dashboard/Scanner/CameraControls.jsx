import React from 'react';

const CameraControls = ({ flashOn, toggleFlash, switchCamera, size }) => {
  const isMobile = size === 'small';
  
  return (
    <div className={`absolute ${isMobile ? 'bottom-5' : 'bottom-6'} left-0 right-0 flex justify-center ${isMobile ? 'space-x-4' : 'space-x-6'}`}>
      {/* Camera Flip Button */}
      <button 
        className={`${isMobile ? 'w-11 h-11' : 'w-14 h-14'} rounded-full bg-white bg-opacity-90 shadow-lg flex items-center justify-center transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-red-400`}
        onClick={switchCamera}
      >
        <svg width={isMobile ? '20' : '24'} height={isMobile ? '20' : '24'} viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 9a3 3 0 1 0 6 0 3 3 0 1 0 -6 0"/>
          <path d="M9 19h6"/>
          <path d="M11.5 3a17 17 0 0 0 0 18"/>
          <path d="M12.5 3a17 17 0 0 1 0 18"/>
        </svg>
      </button>
      
      {/* Flash Toggle Button */}
      <button 
        className={`${isMobile ? 'w-11 h-11' : 'w-14 h-14'} rounded-full shadow-lg flex items-center justify-center transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-red-400 ${
          flashOn 
            ? 'bg-yellow-400 text-white' 
            : 'bg-white bg-opacity-90 text-gray-700'
        }`}
        onClick={toggleFlash}
      >
        <svg width={isMobile ? '20' : '24'} height={isMobile ? '20' : '24'} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 2L5 10H12L9 22L20 10H13L17 2L9 2"></path>
        </svg>
      </button>
    </div>
  );
};

export default CameraControls;