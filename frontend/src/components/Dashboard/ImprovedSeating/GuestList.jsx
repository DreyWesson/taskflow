import React from 'react';

const GuestList = ({ guests, tables, getGuestSideColor }) => {
  // Flatten guest list for easier display
  const flattenedGuests = [];
  guests.forEach(guest => {
    flattenedGuests.push({...guest, isMainGuest: true});
    
    if (guest.subGuests) {
      guest.subGuests.forEach(subGuest => {
        flattenedGuests.push({
          ...subGuest, 
          isMainGuest: false,
          mainGuest: guest.name
        });
      });
    }
  });
  
  return (
    <div className="bg-white rounded shadow overflow-hidden">
      <div className="p-4 border-b">
        <h3 className="text-lg font-medium">Guest List</h3>
        <p className="text-sm text-gray-500">All guests and their current table assignments</p>
      </div>
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Name
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Side
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Status
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Table
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {flattenedGuests.map((guest, idx) => {
            // Find which table this guest is assigned to
            let assignedTable = "Not assigned";
            
            Object.entries(tables).forEach(([tableName, table]) => {
              if (table.guests && table.guests.some(g => g.name === guest.name)) {
                assignedTable = tableName;
              }
            });
            
            return (
              <tr key={idx} className={guest.isMainGuest ? '' : 'bg-gray-50'}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className={`flex-shrink-0 h-2 w-2 rounded-full ${getGuestSideColor(guest.side)}`}></div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        {guest.isMainGuest ? guest.name : `↳ ${guest.name}`}
                      </div>
                      <div className="text-xs text-gray-500">{guest.hierarchy}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-gray-900">{guest.side}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    guest.rsvpStatus === 'Confirmed' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {guest.rsvpStatus}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {assignedTable}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default GuestList;