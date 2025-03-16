import React from 'react';

const TableList = ({ 
  tables, 
  searchTerm, 
  setSearchTerm,
  getTableColor,
  getGuestSideColor,
  debugTable
}) => {
  // Filter tables based on search term
  const getFilteredTables = () => {
    if (!searchTerm) return tables;
    
    const filteredTables = {};
    Object.entries(tables).forEach(([tableName, table]) => {
      if (tableName.toLowerCase().includes(searchTerm.toLowerCase())) {
        filteredTables[tableName] = table;
      }
    });
    
    return filteredTables;
  };

  const filteredTables = getFilteredTables();
  const tableEntries = Object.entries(filteredTables);
  
  if (tableEntries.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-gray-500">No tables match your search criteria.</p>
      </div>
    );
  }
  
  return (
    <div>
      <div className="mb-4 flex justify-between items-center">
        <h3 className="text-lg font-medium">Table Assignments</h3>
        <div className="flex">
          <input 
            type="text" 
            placeholder="Filter tables..." 
            className="px-3 py-2 border rounded-l text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="bg-gray-100 px-3 py-2 rounded-r border-t border-r border-b hover:bg-gray-200">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tableEntries.map(([tableName, table]) => {
          // Debug this table if needed
          if (debugTable) {
            debugTable(tableName, table);
          }
          
          // Handle cases where table.guests might be undefined
          const guests = table.guests || [];
          const filledSeats = table.capacity - (table.availableSeats || 0);
          const filledPercentage = (filledSeats / table.capacity) * 100;
          
          // Determine progress bar color based on table type
          let progressColor = "bg-gray-300";
          if (tableName.includes('VIP')) {
            progressColor = "bg-red-200";
          } else if (tableName.includes('Accessibility')) {
            progressColor = "bg-blue-200";
          } else if (tableName.includes('Standard')) {
            progressColor = "bg-green-200";
          }
          
          return (
            <div 
              key={tableName} 
              className={`border-l-4 ${getTableColor(tableName)} p-4 bg-white rounded shadow`}
            >
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-medium">{tableName}</h3>
                <div className="flex">
                  <button className="px-3 py-1 text-sm bg-gray-100 rounded-l border hover:bg-gray-200">VIEW</button>
                  <button className="px-3 py-1 text-sm bg-gray-100 rounded-r border-t border-r border-b hover:bg-gray-200">EDIT</button>
                </div>
              </div>
              
              <div className="text-sm text-gray-600 mb-1">
                {filledSeats} seats filled • {table.availableSeats || 0} available
              </div>
              
              <div className="w-full bg-gray-100 rounded-full h-1.5 mb-3">
                <div 
                  className={`${progressColor} h-1.5 rounded-full`} 
                  style={{ width: `${filledPercentage}%` }}
                ></div>
              </div>
              
              {guests.length > 0 ? (
                <div className="mt-3">
                  <h4 className="font-medium text-sm mb-1">Assigned Guests:</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    {guests.map((guest, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${getGuestSideColor(guest.side)}`}></span>
                        <span>{guest.name}</span>
                        <span className="text-xs text-gray-500">({guest.hierarchy || 'Guest'})</span>
                        {guest.hasDisability && (
                          <span className="text-xs bg-blue-50 text-blue-600 px-1 rounded">Accessibility</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="mt-3 text-sm text-gray-500">
                  No guests assigned to this table yet.
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TableList;