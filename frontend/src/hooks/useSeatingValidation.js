// // /hooks/useSeatingValidation.js
// import { validateAssignments as validateSeating } from '../../utils/validationUtils';
// import { flattenGuestList } from '../../utils/guestUtils';

// const useSeatingValidation = () => {
//   /**
//    * Validate the current seating assignments
//    */
//   const validateAssignments = (tables, guests, settings, assignmentInfo) => {
//     return validateSeating(tables, guests, settings, assignmentInfo);
//   };

//   /**
//    * Check if all VIPs are properly assigned to VIP tables
//    */
//   const checkVipAssignments = (tables, guests) => {
//     const allGuests = flattenGuestList(guests);
//     const vipGuests = allGuests.filter(g => g.hierarchy && g.hierarchy.includes('VIP'));
//     const vipsNotInVipTables = [];
    
//     // Build a map of which table each guest is assigned to
//     const guestTableMap = new Map();
//     Object.entries(tables).forEach(([tableName, table]) => {
//       (table.guests || []).forEach(guest => {
//         guestTableMap.set(guest.name, tableName);
//       });
//     });
    
//     // Check each VIP guest
//     vipGuests.forEach(guest => {
//       const tableName = guestTableMap.get(guest.name);
//       if (tableName && !tableName.includes('VIP')) {
//         vipsNotInVipTables.push(guest.name);
//       }
//     });
    
//     return {
//       isValid: vipsNotInVipTables.length === 0,
//       vipsNotInVipTables
//     };
//   };

//   /**
//    * Check if all guests with disabilities are properly assigned to accessibility tables
//    */
//   const checkAccessibilityAssignments = (tables, guests) => {
//     const allGuests = flattenGuestList(guests);
//     const disabledGuests = allGuests.filter(g => g.hasDisability);
//     const disabledGuestsNotInAccessibility = [];
    
//     // Build a map of which table each guest is assigned to
//     const guestTableMap = new Map();
//     Object.entries(tables).forEach(([tableName, table]) => {
//       (table.guests || []).forEach(guest => {
//         guestTableMap.set(guest.name, tableName);
//       });
//     });
    
//     // Check each disabled guest
//     disabledGuests.forEach(guest => {
//       const tableName = guestTableMap.get(guest.name);
//       if (tableName && !tableName.includes('Accessibility')) {
//         disabledGuestsNotInAccessibility.push(guest.name);
//       }
//     });
    
//     return {
//       isValid: disabledGuestsNotInAccessibility.length === 0,
//       disabledGuestsNotInAccessibility
//     };
//   };

//   /**
//    * Check if families are kept together
//    */
//   const checkFamilyGroups = (tables, guests) => {
//     // Build family groups by last name
//     const familyGroups = new Map();
    
//     guests.forEach(guest => {
//       const lastName = guest.name.split(' ').pop();
//       if (!familyGroups.has(lastName)) {
//         familyGroups.set(lastName, { 
//           members: [guest.name], 
//           mainGuest: guest.name,
//           subGuests: []
//         });
//       } else {
//         familyGroups.get(lastName).members.push(guest.name);
//       }
      
//       // Add subguests
//       if (guest.subGuests && guest.subGuests.length > 0) {
//         guest.subGuests.forEach(subGuest => {
//           if (!familyGroups.get(lastName).members.includes(subGuest.name)) {
//             familyGroups.get(lastName).members.push(subGuest.name);
//             familyGroups.get(lastName).subGuests.push(subGuest.name);
//           }
//         });
//       }
//     });
    
//     // Build a map of which table each guest is assigned to
//     const guestTableMap = new Map();
//     Object.entries(tables).forEach(([tableName, table]) => {
//       (table.guests || []).forEach(guest => {
//         guestTableMap.set(guest.name, tableName);
//       });
//     });
    
//     // Check for split families
//     const splitFamilies = [];
    
//     familyGroups.forEach((family, lastName) => {
//       // Only check families with multiple members
//       if (family.members.length <= 1) return;
      
//       // Find tables for each family member
//       const memberTables = new Map();
//       family.members.forEach(memberName => {
//         const table = guestTableMap.get(memberName);
//         if (table) memberTables.set(memberName, table);
//       });
      
//       // Count unique tables
//       const uniqueTables = new Set(memberTables.values());
      
//       // If family is split across multiple tables, add to split families
//       if (uniqueTables.size > 1) {
//         splitFamilies.push({
//           family: lastName,
//           mainGuest: family.mainGuest,
//           tableCount: uniqueTables.size,
//           tables: Array.from(uniqueTables)
//         });
//       }
//     });
    
//     return {
//       isValid: splitFamilies.length === 0,
//       splitFamilies
//     };
//   };

//   /**
//    * Check if tables are balanced
//    */
//   const checkTableBalance = (tables) => {
//     const tableOccupancy = {};
//     let totalCapacity = 0;
//     let totalOccupied = 0;
    
//     // Calculate occupancy for each table
//     Object.entries(tables).forEach(([tableName, table]) => {
//       const capacity = table.capacity || 0;
//       const occupied = table.guests ? table.guests.length : 0;
//       const occupancyRate = capacity > 0 ? (occupied / capacity * 100) : 0;
      
//       tableOccupancy[tableName] = {
//         capacity,
//         occupied,
//         occupancyRate: Math.round(occupancyRate)
//       };
      
//       totalCapacity += capacity;
//       totalOccupied += occupied;
//     });
    
//     // Calculate average occupancy
//     const avgOccupancy = totalCapacity > 0 ? (totalOccupied / totalCapacity * 100) : 0;
    
//     // Find imbalanced tables (>20% deviation from average)
//     const imbalancedTables = {};
//     Object.entries(tableOccupancy).forEach(([tableName, data]) => {
//       const deviation = Math.abs(data.occupancyRate - avgOccupancy);
//       if (deviation > 20) {
//         imbalancedTables[tableName] = {
//           ...data,
//           deviation: Math.round(deviation)
//         };
//       }
//     });
    
//     return {
//       isValid: Object.keys(imbalancedTables).length === 0,
//       avgOccupancy: Math.round(avgOccupancy),
//       imbalancedTables
//     };
//   };

//   return {
//     validateAssignments,
//     checkVipAssignments,
//     checkAccessibilityAssignments,
//     checkFamilyGroups,
//     checkTableBalance
//   };
// };

// export default useSeatingValidation;
// /hooks/useSeatingValidation.js
import { validateAssignments as validateSeating } from '../../utils/validationUtils';
import { flattenGuestList } from '../../utils/guestUtils';

const useSeatingValidation = () => {
  /**
   * Validate the current seating assignments
   * ENHANCED: Now checks strictHierarchySeparation and allowSplitFamilies settings
   */
  const validateAssignments = (tables, guests, settings, assignmentInfo) => {
    // Get base validation from existing validation util
    const baseValidation = validateSeating(tables, guests, settings, assignmentInfo);
    
    // Enhance with our new validation checks
    return enhanceValidation(baseValidation, tables, guests, settings, assignmentInfo);
  };

  /**
   * Enhance the validation results with checks for the new settings
   */
  const enhanceValidation = (validation, tables, guests, settings, assignmentInfo) => {
    if (!validation) {
      validation = { warnings: [] };
    }
    
    if (!validation.warnings) {
      validation.warnings = [];
    }
    
    // Check for issues with the strict hierarchy separation
    if (settings.strictHierarchySeparation) {
      const hierarchyWarnings = [];
      
      // Check each table
      Object.entries(tables).forEach(([tableName, table]) => {
        if (tableName.includes('VIP')) {
          // Find non-VIP guests at VIP tables
          const nonVipGuests = table.guests.filter(g => 
            !g.hierarchy || 
            (!g.hierarchy.includes('VIP') && g.hierarchy !== 'VIP')
          );
          
          if (nonVipGuests.length > 0) {
            hierarchyWarnings.push({
              type: 'hierarchy_separation',
              severity: 'warning',
              message: `${nonVipGuests.length} non-VIP guests are seated at VIP table "${tableName}"`,
              details: nonVipGuests.map(g => g.name)
            });
          }
        } else {
          // Find VIP guests at non-VIP tables
          const vipGuests = table.guests.filter(g => 
            g.hierarchy && (g.hierarchy.includes('VIP') || g.hierarchy === 'VIP')
          );
          
          if (vipGuests.length > 0) {
            hierarchyWarnings.push({
              type: 'hierarchy_separation',
              severity: 'warning',
              message: `${vipGuests.length} VIP guests are seated at non-VIP table "${tableName}"`,
              details: vipGuests.map(g => g.name)
            });
          }
        }
      });
      
      // Add warnings to the validation result
      if (hierarchyWarnings.length > 0) {
        validation.warnings.push(...hierarchyWarnings);
      }
    }
    
    // Check for family splitting when not allowed
    if (settings.keepFamiliesTogether && !settings.allowSplitFamilies && assignmentInfo.splitFamilies.size > 0) {
      const familyWarnings = [];
      
      assignmentInfo.splitFamilies.forEach(familyName => {
        familyWarnings.push({
          type: 'family_split',
          severity: 'error', // This is an error since it violates a hard constraint
          message: `Family of ${familyName} is split across tables despite settings prohibiting it`,
          details: [`Check seating for all members of the ${familyName} family`]
        });
      });
      
      // Add warnings to the validation result
      if (familyWarnings.length > 0) {
        validation.warnings.push(...familyWarnings);
      }
    }
    
    return validation;
  };

  /**
   * Check if all VIPs are properly assigned to VIP tables
   * ENHANCED: Considers strictHierarchySeparation setting
   */
  const checkVipAssignments = (tables, guests, settings) => {
    const allGuests = flattenGuestList(guests);
    const vipGuests = allGuests.filter(g => g.hierarchy && g.hierarchy.includes('VIP'));
    const vipsNotInVipTables = [];
    
    // Build a map of which table each guest is assigned to
    const guestTableMap = new Map();
    Object.entries(tables).forEach(([tableName, table]) => {
      (table.guests || []).forEach(guest => {
        guestTableMap.set(guest.name, tableName);
      });
    });
    
    // Check each VIP guest
    vipGuests.forEach(guest => {
      const tableName = guestTableMap.get(guest.name);
      if (tableName && !tableName.includes('VIP')) {
        vipsNotInVipTables.push(guest.name);
      }
    });
    
    // Adjust validation based on settings
    const isViolation = vipsNotInVipTables.length > 0;
    
    // If strict hierarchy separation is enabled, this is a more serious issue
    const severityLevel = settings?.strictHierarchySeparation ? 'error' : 'warning';
    
    return {
      isValid: !isViolation,
      severity: severityLevel,
      vipsNotInVipTables
    };
  };

  /**
   * Check if all guests with disabilities are properly assigned to accessibility tables
   */
  const checkAccessibilityAssignments = (tables, guests) => {
    const allGuests = flattenGuestList(guests);
    const disabledGuests = allGuests.filter(g => g.hasDisability);
    const disabledGuestsNotInAccessibility = [];
    
    // Build a map of which table each guest is assigned to
    const guestTableMap = new Map();
    Object.entries(tables).forEach(([tableName, table]) => {
      (table.guests || []).forEach(guest => {
        guestTableMap.set(guest.name, tableName);
      });
    });
    
    // Check each disabled guest
    disabledGuests.forEach(guest => {
      const tableName = guestTableMap.get(guest.name);
      if (tableName && !tableName.includes('Accessibility')) {
        disabledGuestsNotInAccessibility.push(guest.name);
      }
    });
    
    return {
      isValid: disabledGuestsNotInAccessibility.length === 0,
      disabledGuestsNotInAccessibility
    };
  };

  /**
   * Check if families are kept together
   * ENHANCED: Now considers allowSplitFamilies setting
   */
  const checkFamilyGroups = (tables, guests, settings) => {
    // Build family groups by last name
    const familyGroups = new Map();
    
    guests.forEach(guest => {
      const lastName = guest.name.split(' ').pop();
      if (!familyGroups.has(lastName)) {
        familyGroups.set(lastName, { 
          members: [guest.name], 
          mainGuest: guest.name,
          subGuests: []
        });
      } else {
        familyGroups.get(lastName).members.push(guest.name);
      }
      
      // Add subguests
      if (guest.subGuests && guest.subGuests.length > 0) {
        guest.subGuests.forEach(subGuest => {
          if (!familyGroups.get(lastName).members.includes(subGuest.name)) {
            familyGroups.get(lastName).members.push(subGuest.name);
            familyGroups.get(lastName).subGuests.push(subGuest.name);
          }
        });
      }
    });
    
    // Build a map of which table each guest is assigned to
    const guestTableMap = new Map();
    Object.entries(tables).forEach(([tableName, table]) => {
      (table.guests || []).forEach(guest => {
        guestTableMap.set(guest.name, tableName);
      });
    });
    
    // Check for split families
    const splitFamilies = [];
    
    familyGroups.forEach((family, lastName) => {
      // Only check families with multiple members
      if (family.members.length <= 1) return;
      
      // Find tables for each family member
      const memberTables = new Map();
      family.members.forEach(memberName => {
        const table = guestTableMap.get(memberName);
        if (table) memberTables.set(memberName, table);
      });
      
      // Count unique tables
      const uniqueTables = new Set(memberTables.values());
      
      // If family is split across multiple tables, add to split families
      if (uniqueTables.size > 1) {
        splitFamilies.push({
          family: lastName,
          mainGuest: family.mainGuest,
          tableCount: uniqueTables.size,
          tables: Array.from(uniqueTables)
        });
      }
    });
    
    // Adjust validation based on settings
    let severityLevel = 'info';
    
    // If keepFamiliesTogether is true, this is more important
    if (settings?.keepFamiliesTogether) {
      severityLevel = 'warning';
      
      // If we explicitly don't allow splitting families, this is an error
      if (settings?.allowSplitFamilies === false) {
        severityLevel = 'error';
      }
    }
    
    return {
      isValid: splitFamilies.length === 0,
      severity: severityLevel,
      splitFamilies
    };
  };

  /**
   * Check if tables are balanced
   */
  const checkTableBalance = (tables, settings) => {
    const tableOccupancy = {};
    let totalCapacity = 0;
    let totalOccupied = 0;
    
    // Calculate occupancy for each table
    Object.entries(tables).forEach(([tableName, table]) => {
      const capacity = table.capacity || 0;
      const occupied = table.guests ? table.guests.length : 0;
      const occupancyRate = capacity > 0 ? (occupied / capacity * 100) : 0;
      
      tableOccupancy[tableName] = {
        capacity,
        occupied,
        occupancyRate: Math.round(occupancyRate)
      };
      
      totalCapacity += capacity;
      totalOccupied += occupied;
    });
    
    // Calculate average occupancy
    const avgOccupancy = totalCapacity > 0 ? (totalOccupied / totalCapacity * 100) : 0;
    
    // Find imbalanced tables (>20% deviation from average)
    const imbalancedTables = {};
    Object.entries(tableOccupancy).forEach(([tableName, data]) => {
      const deviation = Math.abs(data.occupancyRate - avgOccupancy);
      if (deviation > 20) {
        imbalancedTables[tableName] = {
          ...data,
          deviation: Math.round(deviation)
        };
      }
    });
    
    // Adjust validation based on settings
    // If balanceTables is true, imbalance is more important
    const severityLevel = settings?.balanceTables ? 'warning' : 'info';
    
    return {
      isValid: Object.keys(imbalancedTables).length === 0,
      severity: severityLevel,
      avgOccupancy: Math.round(avgOccupancy),
      imbalancedTables
    };
  };

  return {
    validateAssignments,
    enhanceValidation,
    checkVipAssignments,
    checkAccessibilityAssignments,
    checkFamilyGroups,
    checkTableBalance
  };
};

export default useSeatingValidation;