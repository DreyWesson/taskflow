import React from 'react';

const Logo = () => {
  return (
    <div className="flex items-center space-x-2">
      <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
        <span className="text-white font-bold text-xl">O</span>
      </div>
      <span className="font-bold text-xl text-gray-800">oporify</span>
    </div>
  );
};

export default Logo;