// import React from "react";
// import TableCard from "./TableComponents/TableCard";
// import SearchBar from "./Common/SearchBar";

// function TablesView({ seatingContext, searchTerm, setSearchTerm }) {
//   const { tables, getTableColor, getGuestSideColor } = seatingContext;

//   // Filter tables based on search term
//   const getFilteredTables = () => {
//     if (!searchTerm) return tables;

//     const filteredTables = {};
//     Object.entries(tables).forEach(([tableName, table]) => {
//       if (tableName.toLowerCase().includes(searchTerm.toLowerCase())) {
//         filteredTables[tableName] = table;
//       }
//     });

//     return filteredTables;
//   };

//   const filteredTables = getFilteredTables();
//   const tableEntries = Object.entries(filteredTables);

//   // Debug function to inspect table content (commented out but kept for future use)
//   const debugTable = (tableName, table) => {
//     // console.log(`Table ${tableName}:`, {
//     //   capacity: table.capacity,
//     //   availableSeats: table.availableSeats,
//     //   guestCount: table.guests ? table.guests.length : 0,
//     //   guests: table.guests ? table.guests.map(g => g.name) : []
//     // });
//   };

//   if (tableEntries.length === 0) {
//     return (
//       <div className="text-center py-10">
//         <p className="text-gray-500">No tables match your search criteria.</p>
//       </div>
//     );
//   }

//   return (
//     <div>
//       <div className="mb-4 flex justify-between items-center">
//         <h3 className="text-lg font-medium">Table Assignments</h3>
//         <SearchBar 
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           placeholder="Filter tables..."
//         />
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         {tableEntries.map(([tableName, table]) => {
//           // Debug this table
//           debugTable(tableName, table);

//           return (
//             <TableCard
//               key={tableName}
//               tableName={tableName}
//               table={table}
//               getTableColor={getTableColor}
//               getGuestSideColor={getGuestSideColor}
//             />
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// export default TablesView;
import React from "react";
import TableCard from "./TableComponents/TableCard";
import SearchBar from "./Common/SearchBar";

function TablesView({ seatingContext, searchTerm, setSearchTerm }) {
  // Get tables from the seating context
  const tables = seatingContext.tables || [];
  const { getTableColor, getGuestSideColor } = seatingContext;
  
  // Filter tables based on search term
  const getFilteredTables = () => {
    if (!searchTerm) return tables;
    
    return tables.filter(table => {
      if (table.id && table.id.toLowerCase().includes(searchTerm.toLowerCase())) {
        return true;
      }
      if (table.type && table.type.toLowerCase().includes(searchTerm.toLowerCase())) {
        return true;
      }
      return false;
    });
  };
  
  const filteredTables = getFilteredTables();
  
  if (filteredTables.length === 0) {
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
        <SearchBar
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Filter tables..."
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTables.map((table) => (
          <TableCard
            key={table.id}
            tableName={table.id}
            table={table}
            getTableColor={getTableColor}
            getGuestSideColor={getGuestSideColor}
            seatingContext={seatingContext}
          />
        ))}
      </div>
    </div>
  );
}

export default TablesView;