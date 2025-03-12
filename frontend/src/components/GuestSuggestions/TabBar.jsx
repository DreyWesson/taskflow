import React from 'react';

const TabBar = ({ activeTab, setActiveTab }) => {
  return (
    <div className="flex overflow-x-auto mb-6 py-2 scrollbar-hide">
      <div className="flex bg-gray-100 rounded-full p-1">
        <button 
          className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${activeTab === 'hotels' ? 'bg-red-400 text-white shadow-md' : 'text-gray-700'}`}
          onClick={() => setActiveTab('hotels')}
        >
          Hotels
        </button>
        <button 
          className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${activeTab === 'registry' ? 'bg-red-400 text-white shadow-md' : 'text-gray-700'}`}
          onClick={() => setActiveTab('registry')}
        >
          Gift Registry
        </button>
        <button 
          className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${activeTab === 'transport' ? 'bg-red-400 text-white shadow-md' : 'text-gray-700'}`}
          onClick={() => setActiveTab('transport')}
        >
          Transport
        </button>
        <button 
          className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${activeTab === 'attractions' ? 'bg-red-400 text-white shadow-md' : 'text-gray-700'}`}
          onClick={() => setActiveTab('attractions')}
        >
          Local Attractions
        </button>
      </div>
    </div>
  );
};

export default TabBar;