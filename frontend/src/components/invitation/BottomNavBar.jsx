import React from 'react';

const BottomNavBar = () => {
  return (
    <div className="fixed bottom-5 left-1/2 transform -translate-x-1/2 z-50">
      {/* Modern Belt-inspired Navigation */}
      <div className="relative flex items-center justify-between bg-white rounded-xl px-4 py-1 shadow-lg" 
           style={{ 
             boxShadow: '0 5px 15px rgba(0, 0, 0, 0.15)', 
             width: '200px',
           }}>
           
        {/* Home Icon */}
        <button className="flex items-center justify-center w-10 h-10 rounded-full text-gray-500 hover:text-red-500">
          <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        </button>
        
        {/* Spacer for RSVP button */}
        <div className="w-10"></div>
        
        {/* Gallery Icon */}
        <button className="flex items-center justify-center w-10 h-10 rounded-full text-gray-500 hover:text-red-500">
          <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </button>
      </div>
      
      {/* Larger RSVP Button */}
      <button className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-18 h-18 bg-red-500 rounded-full text-white shadow-lg border-4 border-white hover:bg-red-600 focus:outline-none"
              style={{ 
                boxShadow: '0 6px 16px rgba(0, 0, 0, 0.25)',
                width: '4.5rem',
                height: '4.5rem'
              }}>
        <span className="font-bold text-base">RSVP</span>
      </button>
    </div>
  );
};

export default BottomNavBar;