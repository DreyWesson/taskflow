import React from 'react';

const HeroImage = () => {
  return (
    <div className="relative">
      <div className="bg-white p-2 rounded-2xl shadow-xl">
        <img 
          src="/api/placeholder/600/400" 
          alt="Oporify Dashboard" 
          className="rounded-xl w-full"
        />
      </div>
      <div className="absolute -bottom-6 -left-6 bg-white p-2 rounded-lg shadow-lg">
        <div className="bg-gray-50 rounded-lg p-3 flex items-center space-x-3">
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <div>
            <p className="text-xs text-gray-500">Event Check-ins</p>
            <p className="font-bold text-gray-800">148 / 185</p>
          </div>
        </div>
      </div>
      <div className="absolute -top-6 -right-6 bg-white p-2 rounded-lg shadow-lg">
        <div className="bg-gray-50 rounded-lg p-3 flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
          <div>
            <p className="text-xs text-gray-500">Contributions</p>
            <p className="font-bold text-gray-800">$4,280</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroImage;