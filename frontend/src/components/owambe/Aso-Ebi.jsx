import React, { useState } from 'react';

const AsoEbiSelectionComponent = () => {
  const [activeTab, setActiveTab] = useState('all');
  
  // Sample data for Aso-ebi fabrics
  const asoEbiFabrics = [
    {
      id: 1,
      name: 'Royal Purple Aso-oke',
      forGender: 'Women',
      price: 15000,
      orders: 105,
      collected: 90,
      color: '#4B0082',
      side: 'bride'
    },
    {
      id: 2,
      name: 'Navy Blue George',
      forGender: 'Men',
      price: 12000,
      orders: 51,
      collected: 37,
      color: '#000080',
      side: 'bride'
    },
    {
      id: 3,
      name: 'Gold Embroidered Aso-oke',
      forGender: 'Women',
      price: 18000,
      orders: 42,
      collected: 28,
      color: '#B8860B',
      side: 'groom'
    },
    {
      id: 4,
      name: 'Forest Green Silk',
      forGender: 'Men',
      price: 14000,
      orders: 38,
      collected: 25,
      color: '#228B22',
      side: 'groom'
    }
  ];
  
  // Filter fabrics based on active tab
  const filteredFabrics = activeTab === 'all' 
    ? asoEbiFabrics 
    : asoEbiFabrics.filter(fabric => fabric.side === activeTab);
  
  return (
    <div className="bg-gray-50 p-4 rounded-lg min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Aso-ebi Management</h1>
        <button className="text-red-500 text-3xl">+</button>
      </div>
      
      {/* Order Summary */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <div className="bg-gray-100 rounded-full p-3 mr-4">
              <span className="text-blue-500">🧵</span>
            </div>
            <div>
              <h2 className="text-sm text-gray-500">TOTAL ORDERS</h2>
              <p className="text-3xl font-bold">156</p>
            </div>
          </div>
          
          <div className="flex items-center">
            <div className="bg-gray-100 rounded-full p-3 mr-4">
              <span className="text-green-500">✓</span>
            </div>
            <div>
              <h2 className="text-sm text-gray-500">COLLECTED</h2>
              <p className="text-3xl font-bold">127</p>
            </div>
          </div>
          
          <div className="flex items-center">
            <div className="bg-gray-100 rounded-full p-3 mr-4">
              <span className="text-gray-500">⏱</span>
            </div>
            <div>
              <h2 className="text-sm text-gray-500">PENDING</h2>
              <p className="text-3xl font-bold">29</p>
            </div>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-4">
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div 
              className="bg-green-500 h-4 rounded-full" 
              style={{ width: '81%' }}
            ></div>
          </div>
          <p className="text-gray-600 mt-2">81% of aso-ebi orders collected</p>
        </div>
      </div>
      
      {/* Fabric Types Section with Tabs */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Fabric Types</h2>
          
          {/* Tabs for filtering */}
          <div className="flex bg-gray-200 rounded-lg overflow-hidden">
            <button 
              className={`px-4 py-2 text-sm font-medium ${activeTab === 'all' ? 'bg-white shadow' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              All
            </button>
            <button 
              className={`px-4 py-2 text-sm font-medium ${activeTab === 'bride' ? 'bg-white shadow' : ''}`}
              onClick={() => setActiveTab('bride')}
            >
              Bride's Side
            </button>
            <button 
              className={`px-4 py-2 text-sm font-medium ${activeTab === 'groom' ? 'bg-white shadow' : ''}`}
              onClick={() => setActiveTab('groom')}
            >
              Groom's Side
            </button>
          </div>
        </div>
        
        {/* Fabric Cards */}
        {filteredFabrics.map(fabric => (
          <div key={fabric.id} className="bg-white rounded-lg shadow p-4 mb-4 flex items-start">
            <div 
              className="w-16 h-16 rounded-md mr-4 flex-shrink-0" 
              style={{ backgroundColor: fabric.color }}
            ></div>
            <div className="flex-grow">
              <div className="flex justify-between">
                <div>
                  <h3 className="text-lg font-bold">{fabric.name}</h3>
                  <p className="text-gray-600">For {fabric.forGender} • ₦{fabric.price.toLocaleString()} per pack</p>
                </div>
                <div className="bg-gray-100 px-3 py-1 rounded-full text-xs text-gray-700">
                  {fabric.side === 'bride' ? "Bride's Side" : "Groom's Side"}
                </div>
              </div>
              <p className="text-gray-600 mt-2">{fabric.orders} orders • {fabric.collected} collected</p>
            </div>
          </div>
        ))}
      </div>
      
      {/* Collection Schedule */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Collection Schedule</h2>
        
        <div className="bg-white rounded-lg shadow p-4 mb-4 flex justify-between items-center">
          <div className="flex items-center">
            <div className="bg-gray-100 rounded-full p-3 w-12 h-12 flex items-center justify-center mr-4">
              <span className="text-red-500 font-bold text-sm">17</span>
            </div>
            <div>
              <h3 className="text-lg font-bold">Lagos Collection</h3>
              <p className="text-gray-600">April 5, 9:00 AM - 5:00 PM</p>
            </div>
          </div>
          <button className="bg-gray-100 px-4 py-2 rounded-lg text-gray-700 font-medium">
            EDIT
          </button>
        </div>
        
        <div className="bg-white rounded-lg shadow p-4 flex justify-between items-center">
          <div className="flex items-center">
            <div className="bg-gray-100 rounded-full p-3 w-12 h-12 flex items-center justify-center mr-4">
              <span className="text-red-500 font-bold text-sm">17</span>
            </div>
            <div>
              <h3 className="text-lg font-bold">Abuja Collection</h3>
              <p className="text-gray-600">April 12, 10:00 AM - 4:00 PM</p>
            </div>
          </div>
          <button className="bg-gray-100 px-4 py-2 rounded-lg text-gray-700 font-medium">
            EDIT
          </button>
        </div>
      </div>
      
      {/* Action Buttons */}
      <div className="flex gap-4">
        <button className="bg-red-400 text-white px-6 py-3 rounded-full font-medium flex-1">
          TRACK ORDERS
        </button>
        <button className="bg-gray-200 text-gray-800 px-6 py-3 rounded-full font-medium flex-1">
          SEND REMINDERS
        </button>
      </div>
      
      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around py-3 mt-8">
        <div className="flex flex-col items-center">
          <span className="text-blue-500">📊</span>
          <span className="text-xs mt-1">Dashboard</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-gray-500">👥</span>
          <span className="text-xs mt-1">Guests</span>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-10 h-10 bg-red-400 rounded-full flex items-center justify-center -mt-4">
            <span className="text-white">👗</span>
          </div>
          <span className="text-xs mt-1">Aso-ebi</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-gray-500">⚙️</span>
          <span className="text-xs mt-1">Settings</span>
        </div>
      </div>
    </div>
  );
};

export default AsoEbiSelectionComponent;