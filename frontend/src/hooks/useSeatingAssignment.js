// // /hooks/useSeatingAssignment.js
// import { 
//     handlePriorityAssignments,
//     createFamilyGroups,
//     assignFamilyGroups,
//     handleVIPAssignments,
//     assignRemainingGuests,
//     balanceTables
//   } from '../../utils/seatingAlgorithm';
  
//   import { flattenGuestList } from '../../utils/guestUtils';
//   import { validateAssignments } from '../../utils/validationUtils';
  
//   const useSeatingAssignment = () => {
//     /**
//      * Main function to assign seating based on guests, tables, and settings
//      */
//     const assignSeating = (guests, tables, settings) => {
//       console.log("Starting seating assignment with settings:", settings);
      
//       // Track assigned guests to prevent double assignments
//       const assignedGuests = new Set();
      
//       // Create a deep copy of tables to avoid modifying the original
//       const assignedTables = JSON.parse(JSON.stringify(tables));
      
//       // Reset all tables first to ensure clean state
//       Object.keys(assignedTables).forEach(tableName => {
//         assignedTables[tableName].guests = [];
//         assignedTables[tableName].availableSeats = assignedTables[tableName].capacity;
//       });
      
//       // Process all guests (including subguests) into a flat list
//       const allGuests = flattenGuestList(guests);
//       console.log(`Total guests to assign: ${allGuests.length}`);
      
//       // Create assignment tracking info
//       const assignmentInfo = {
//         splitFamilies: new Set(),
//         unassignedGuests: [],
//         disabledGuestsNotInAccessibility: [],
//         vipsNotInVipTables: [],
//         specialRequirementsNotMet: []
//       };
      
//       // APPROACH 1: Handle priority seating first
//       // This ensures that guests with special needs get priority for appropriate tables
//       if (settings.priorityWeights.prioritySeating > 0 || 
//           settings.priorityWeights.disability > 0) {
//         handlePriorityAssignments(allGuests, assignedTables, assignedGuests, settings, assignmentInfo);
//       }
      
//       // APPROACH 2: Handle family groups if configured
//       // Only run this step if family grouping has a non-zero weight
//       if (settings.keepFamiliesTogether && settings.priorityWeights.familyGroup > 0) {
//         const familyGroups = createFamilyGroups(guests);
//         assignFamilyGroups(familyGroups, assignedTables, assignedGuests, settings, assignmentInfo);
//       }
      
//       // APPROACH 3: Handle VIPs if hierarchy matters
//       // Only run this step if hierarchy has a non-zero weight and not all VIPs are assigned yet
//       if (settings.priorityWeights.hierarchy > 0) {
//         handleVIPAssignments(
//           allGuests.filter(g => !assignedGuests.has(g.name)),
//           assignedTables,
//           assignedGuests,
//           settings,
//           assignmentInfo
//         );
//       }
      
//       // APPROACH 4: Handle all remaining guests with comprehensive scoring
//       assignRemainingGuests(
//         allGuests.filter(g => !assignedGuests.has(g.name)), 
//         assignedTables, 
//         assignedGuests,
//         settings,
//         assignmentInfo
//       );
      
//       // APPROACH 5: Balance tables if configured
//       if (settings.balanceTables) {
//         balanceTables(assignedTables, assignedGuests, settings, assignmentInfo);
//       }
      
//       // Validate the assignments
//       const validation = validateAssignments(assignedTables, guests, settings, assignmentInfo);
      
//       // Log assignment results
//       logAssignmentResults(allGuests, assignedGuests, assignmentInfo);
      
//       return {
//         tables: assignedTables,
//         validation
//       };
//     };
    
//     /**
//      * Log the results of the assignment process
//      */
//     function logAssignmentResults(allGuests, assignedGuests, assignmentInfo) {
//       console.log(`Assigned ${assignedGuests.size} out of ${allGuests.length} guests`);
      
//       if (assignedGuests.size < allGuests.length) {
//         const unassigned = allGuests.filter(g => !assignedGuests.has(g.name));
//         console.warn("Unassigned guests:", unassigned.map(g => g.name));
//         assignmentInfo.unassignedGuests = unassigned;
//       }
      
//       if (assignmentInfo.splitFamilies.size > 0) {
//         console.log(`Split ${assignmentInfo.splitFamilies.size} families due to constraints`);
//       }
      
//       if (assignmentInfo.disabledGuestsNotInAccessibility.length > 0) {
//         console.log(`${assignmentInfo.disabledGuestsNotInAccessibility.length} guests with disabilities not in accessibility tables`);
//       }
      
//       if (assignmentInfo.vipsNotInVipTables.length > 0) {
//         console.log(`${assignmentInfo.vipsNotInVipTables.length} VIP guests not in VIP tables`);
//       }
//     }
  
//     return {
//       assignSeating
//     };
//   };
  
//   export default useSeatingAssignment;
// useSeatingAssignment.js - With improved table validation
import { 
  handlePriorityAssignments,
  createFamilyGroups,
  assignFamilyGroups,
  handleVIPAssignments,
  assignRemainingGuests,
  balanceTables
} from '../../utils/seatingAlgorithm';

import { flattenGuestList } from '../../utils/guestUtils';
import { validateAssignments } from '../../utils/validationUtils';

const useSeatingAssignment = () => {
  /**
   * Main function to assign seating based on guests, tables, and settings
   */
  const assignSeating = (guests, tables, settings) => {
    console.log("Starting seating assignment with settings:", settings);
    
    // Verify tables exist and are structured correctly
    if (!tables || Object.keys(tables).length === 0) {
      console.error("No tables provided for assignment!");
      return { 
        tables: {}, 
        validation: { 
          warnings: [{ 
            type: 'error', 
            message: 'No tables available for assignment' 
          }] 
        } 
      };
    }
    
    // Verify each table has the expected structure
    Object.entries(tables).forEach(([tableName, table]) => {
      if (!table.capacity) {
        console.error(`Table ${tableName} is missing required capacity property`);
      }
      if (!table.guests) {
        // Initialize guests array if missing
        tables[tableName].guests = [];
      }
      if (!table.availableSeats) {
        // Initialize availableSeats if missing
        tables[tableName].availableSeats = table.capacity || 0;
      }
    });
    
    // Track assigned guests to prevent double assignments
    const assignedGuests = new Set();
    
    // Create a deep copy of tables to avoid modifying the original
    const assignedTables = JSON.parse(JSON.stringify(tables));
    
    // Reset all tables first to ensure clean state
    Object.keys(assignedTables).forEach(tableName => {
      assignedTables[tableName].guests = [];
      assignedTables[tableName].availableSeats = assignedTables[tableName].capacity;
    });
    
    // Process all guests (including subguests) into a flat list
    const allGuests = flattenGuestList(guests);
    console.log(`Total guests to assign: ${allGuests.length}`);
    
    // Create assignment tracking info
    const assignmentInfo = {
      splitFamilies: new Set(),
      unassignedGuests: [],
      disabledGuestsNotInAccessibility: [],
      vipsNotInVipTables: [],
      specialRequirementsNotMet: []
    };
    
    // APPROACH 1: Handle priority seating first
    // This ensures that guests with special needs get priority for appropriate tables
    if (settings.priorityWeights.prioritySeating > 0 || 
        settings.priorityWeights.disability > 0) {
      handlePriorityAssignments(allGuests, assignedTables, assignedGuests, settings, assignmentInfo);
    }
    
    // APPROACH 2: Handle family groups if configured
    // Only run this step if family grouping has a non-zero weight
    if (settings.keepFamiliesTogether && settings.priorityWeights.familyGroup > 0) {
      const familyGroups = createFamilyGroups(guests);
      assignFamilyGroups(familyGroups, assignedTables, assignedGuests, settings, assignmentInfo);
    }
    
    // APPROACH 3: Handle VIPs if hierarchy matters
    // Only run this step if hierarchy has a non-zero weight and not all VIPs are assigned yet
    if (settings.priorityWeights.hierarchy > 0) {
      handleVIPAssignments(
        allGuests.filter(g => !assignedGuests.has(g.name)),
        assignedTables,
        assignedGuests,
        settings,
        assignmentInfo
      );
    }
    
    // APPROACH 4: Handle all remaining guests with comprehensive scoring
    assignRemainingGuests(
      allGuests.filter(g => !assignedGuests.has(g.name)), 
      assignedTables, 
      assignedGuests,
      settings,
      assignmentInfo
    );
    
    // APPROACH 5: Balance tables if configured
    if (settings.balanceTables) {
      balanceTables(assignedTables, assignedGuests, settings, assignmentInfo);
    }
    
    // Validate the assignments
    const validation = validateAssignments(assignedTables, guests, settings, assignmentInfo);
    
    // Log assignment results
    logAssignmentResults(allGuests, assignedGuests, assignmentInfo);
    
    return {
      tables: assignedTables,
      validation
    };
  };
  
  /**
   * Log the results of the assignment process
   */
  function logAssignmentResults(allGuests, assignedGuests, assignmentInfo) {
    console.log(`Assigned ${assignedGuests.size} out of ${allGuests.length} guests`);
    
    if (assignedGuests.size < allGuests.length) {
      const unassigned = allGuests.filter(g => !assignedGuests.has(g.name));
      console.warn("Unassigned guests:", unassigned.map(g => g.name));
      assignmentInfo.unassignedGuests = unassigned;
    }
    
    if (assignmentInfo.splitFamilies.size > 0) {
      console.log(`Split ${assignmentInfo.splitFamilies.size} families due to constraints`);
    }
    
    if (assignmentInfo.disabledGuestsNotInAccessibility.length > 0) {
      console.log(`${assignmentInfo.disabledGuestsNotInAccessibility.length} guests with disabilities not in accessibility tables`);
    }
    
    if (assignmentInfo.vipsNotInVipTables.length > 0) {
      console.log(`${assignmentInfo.vipsNotInVipTables.length} VIP guests not in VIP tables`);
    }
  }

  return {
    assignSeating
  };
};

export default useSeatingAssignment;