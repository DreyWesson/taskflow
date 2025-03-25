// // /hooks/useTableManagement.js
// import { useState } from 'react';

// const useTableManagement = (initialTables = {}, defaultTables = {}) => {
//   const [tables, setTables] = useState(
//     Object.keys(initialTables).length > 0 ? initialTables : defaultTables
//   );

//   // Add a new table
//   const addTable = (tableName, tableData) => {
//     if (tables[tableName]) {
//       console.warn(`Table ${tableName} already exists.`);
//       return false;
//     }
    
//     setTables({
//       ...tables,
//       [tableName]: {
//         ...tableData,
//         guests: [],
//         availableSeats: tableData.capacity || 0
//       }
//     });
    
//     return true;
//   };

//   // Update a table
//   const updateTable = (tableName, updatedData) => {
//     if (!tables[tableName]) {
//       console.warn(`Table ${tableName} does not exist.`);
//       return false;
//     }
    
//     const currentTable = tables[tableName];
//     const currentGuests = currentTable.guests || [];
    
//     // Calculate new available seats
//     let newAvailableSeats = updatedData.capacity || currentTable.capacity;
//     if (currentGuests.length > 0) {
//       newAvailableSeats -= currentGuests.length;
//     }
    
//     setTables({
//       ...tables,
//       [tableName]: {
//         ...currentTable,
//         ...updatedData,
//         availableSeats: newAvailableSeats,
//         guests: currentGuests
//       }
//     });
    
//     return true;
//   };

//   // Remove a table
//   const removeTable = (tableName) => {
//     if (!tables[tableName]) {
//       console.warn(`Table ${tableName} does not exist.`);
//       return false;
//     }
    
//     const newTables = { ...tables };
//     delete newTables[tableName];
//     setTables(newTables);
    
//     return true;
//   };

//   // Find a table by name
//   const findTable = (tableName) => {
//     return tables[tableName] || null;
//   };

//   // Find table assignment for a guest
//   const findGuestTableAssignment = (guestName) => {
//     let assignedTable = "Not assigned";
    
//     Object.entries(tables).forEach(([tableName, table]) => {
//       if (table.guests && table.guests.some(g => g.name === guestName)) {
//         assignedTable = tableName;
//       }
//     });
    
//     return assignedTable;
//   };

//   // Handle manual guest reassignment between tables
//   const handleMoveGuest = (guestName, fromTable, toTable) => {
//     if (!tables[fromTable] || !tables[toTable]) return null;
    
//     // Find the guest in the source table
//     const guestIndex = tables[fromTable].guests.findIndex(g => g.name === guestName);
//     if (guestIndex === -1) return null;
    
//     // Check if target table has space
//     if (tables[toTable].availableSeats <= 0) return null;
    
//     // Create updated tables object
//     const updatedTables = {...tables};
    
//     // Get the guest and remove from source table
//     const guest = {...updatedTables[fromTable].guests[guestIndex]};
//     updatedTables[fromTable].guests.splice(guestIndex, 1);
//     updatedTables[fromTable].availableSeats++;
    
//     // Add to target table
//     updatedTables[toTable].guests.push(guest);
//     updatedTables[toTable].availableSeats--;
    
//     // Update state
//     setTables(updatedTables);
    
//     return updatedTables;
//   };

//   // Get table statistics
//   const getTableStatistics = () => {
//     return Object.entries(tables).map(([tableName, table]) => {
//       const capacity = table.capacity || 0;
//       const seated = table.guests ? table.guests.length : 0;
//       const occupancyRate = capacity > 0 ? Math.round((seated / capacity) * 100) : 0;
      
//       return {
//         name: tableName,
//         capacity,
//         seated,
//         available: table.availableSeats || 0,
//         occupancyRate,
//         isVip: tableName.includes('VIP'),
//         isAccessibility: tableName.includes('Accessibility')
//       };
//     });
//   };

//   return {
//     tables,
//     setTables,
//     addTable,
//     updateTable,
//     removeTable,
//     findTable,
//     findGuestTableAssignment,
//     handleMoveGuest,
//     getTableStatistics
//   };
// };

// export default useTableManagement;
// useTableManagement.js - Updated to not rely on sample tables
import { useState } from 'react';

const useTableManagement = (initialTables = {}) => {
  const [tables, setTables] = useState(
    Object.keys(initialTables).length > 0 ? initialTables : {}
  );

  // Add a new table
  const addTable = (tableName, tableData) => {
    if (tables[tableName]) {
      console.warn(`Table ${tableName} already exists.`);
      return false;
    }
    
    setTables({
      ...tables,
      [tableName]: {
        ...tableData,
        guests: [],
        availableSeats: tableData.capacity || 0
      }
    });
    return true;
  };

  // Update a table
  const updateTable = (tableName, updatedData) => {
    if (!tables[tableName]) {
      console.warn(`Table ${tableName} does not exist.`);
      return false;
    }
    
    const currentTable = tables[tableName];
    const currentGuests = currentTable.guests || [];
    
    // Calculate new available seats
    let newAvailableSeats = updatedData.capacity || currentTable.capacity;
    if (currentGuests.length > 0) {
      newAvailableSeats -= currentGuests.length;
    }
    
    setTables({
      ...tables,
      [tableName]: {
        ...currentTable,
        ...updatedData,
        availableSeats: newAvailableSeats,
        guests: currentGuests
      }
    });
    return true;
  };

  // Remove a table
  const removeTable = (tableName) => {
    if (!tables[tableName]) {
      console.warn(`Table ${tableName} does not exist.`);
      return false;
    }
    
    const newTables = { ...tables };
    delete newTables[tableName];
    setTables(newTables);
    return true;
  };

  // Find a table by name
  const findTable = (tableName) => {
    return tables[tableName] || null;
  };

  // Find table assignment for a guest
  const findGuestTableAssignment = (guestName) => {
    let assignedTable = "Not assigned";
    
    Object.entries(tables).forEach(([tableName, table]) => {
      if (table.guests && table.guests.some(g => g.name === guestName)) {
        assignedTable = tableName;
      }
    });
    
    return assignedTable;
  };

  // Handle manual guest reassignment between tables
  const handleMoveGuest = (guestName, fromTable, toTable) => {
    if (!tables[fromTable] || !tables[toTable]) return null;
    
    // Find the guest in the source table
    const guestIndex = tables[fromTable].guests.findIndex(g => g.name === guestName);
    if (guestIndex === -1) return null;
    
    // Check if target table has space
    if (tables[toTable].availableSeats <= 0) return null;
    
    // Create updated tables object
    const updatedTables = {...tables};
    
    // Get the guest and remove from source table
    const guest = {...updatedTables[fromTable].guests[guestIndex]};
    updatedTables[fromTable].guests.splice(guestIndex, 1);
    updatedTables[fromTable].availableSeats++;
    
    // Add to target table
    updatedTables[toTable].guests.push(guest);
    updatedTables[toTable].availableSeats--;
    
    // Update state
    setTables(updatedTables);
    return updatedTables;
  };

  // Get table statistics
  const getTableStatistics = () => {
    return Object.entries(tables).map(([tableName, table]) => {
      const capacity = table.capacity || 0;
      const seated = table.guests ? table.guests.length : 0;
      const occupancyRate = capacity > 0 ? Math.round((seated / capacity) * 100) : 0;
      
      return {
        name: tableName,
        capacity,
        seated,
        available: table.availableSeats || 0,
        occupancyRate,
        isVip: tableName.includes('VIP'),
        isAccessibility: tableName.includes('Accessibility')
      };
    });
  };

  return {
    tables,
    setTables,
    addTable,
    updateTable,
    removeTable,
    findTable,
    findGuestTableAssignment,
    handleMoveGuest,
    getTableStatistics
  };
};

export default useTableManagement;