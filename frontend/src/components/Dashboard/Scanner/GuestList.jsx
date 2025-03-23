import React from 'react';

const GuestList = ({ guests }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm flex-1">
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Guest List</h3>
        
        {/* Guest List Headers */}
        <div className="bg-neutral-200 dark:bg-neutral-300 px-4 py-2 rounded-lg grid grid-cols-12 mb-2">
          <div className="col-span-6 text-sm font-medium text-gray-500">Guest Name</div>
          <div className="col-span-3 text-sm font-medium text-gray-500">Table</div>
          <div className="col-span-3 text-sm font-medium text-gray-500">Status</div>
        </div>
        
        {/* Guest List Items */}
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {guests.map(guest => (
            <div key={guest.id} className="bg-white border border-gray-100 rounded-lg px-4 py-3 grid grid-cols-12 hover:bg-gray-50 transition-colors duration-200">
              <div className="col-span-6 text-gray-800 dark:text-neutral-500">{guest.name}</div>
              <div className="col-span-3 text-gray-600 dark:text-neutral-500">{guest.table}</div>
              <div className="col-span-3">
                <div className={`text-xs inline-block px-2 py-1 rounded-full ${
                  guest.status === 'checked-in' 
                    ? 'bg-green-100 text-green-600' 
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {guest.status === 'checked-in' ? 'Checked In' : 'Expected'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GuestList;