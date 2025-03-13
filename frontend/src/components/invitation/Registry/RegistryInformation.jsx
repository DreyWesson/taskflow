import React from 'react';

const RegistryInformation = ({ onViewFullRegistry }) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md border border-gray-100 mb-4">
      <div className="p-4 border-b border-gray-100 bg-white">
        <h2 className="font-medium text-lg">Registry Information</h2>
      </div>
      
      <div className="p-4 bg-white">
        <p className="text-gray-600 text-sm mb-4">
          We've registered at the following stores:
        </p>
        
        <div className="space-y-3 mb-4">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center mr-3">
              <span className="text-red-500 font-bold">1</span>
            </div>
            <div>
              <h5 className="font-medium">Shoprite Nigeria</h5>
              <p className="text-xs text-gray-600">Registry #DEB2604 - Kitchen and Home</p>
            </div>
          </div>
          
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center mr-3">
              <span className="text-red-500 font-bold">2</span>
            </div>
            <div>
              <h5 className="font-medium">SPAR Nigeria</h5>
              <p className="text-xs text-gray-600">Registry #DD2025 - Home décor and Kitchenware</p>
            </div>
          </div>
          
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center mr-3">
              <span className="text-red-500 font-bold">3</span>
            </div>
            <div>
              <h5 className="font-medium">Digital Registry</h5>
              <p className="text-xs text-gray-600">Visit our online registry for more gift options</p>
            </div>
          </div>
        </div>
        
        <button 
          className="w-full bg-red-400 text-white py-2 px-4 rounded-lg hover:bg-red-500 transition duration-300 text-sm font-medium"
          onClick={onViewFullRegistry}
        >
          View Our Full Registry
        </button>
      </div>
    </div>
  );
};

export default RegistryInformation;