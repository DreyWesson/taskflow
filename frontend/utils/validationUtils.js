// /utils/validationUtils.js
import { flattenGuestList } from './guestUtils';

/**
 * Validate the seating assignments against all constraints
 */
export function validateAssignments(tables, guests, settings, assignmentInfo) {
  console.log("Running validation with:", { 
    tablesCount: Object.keys(tables).length,
    guestsCount: guests.length,
    splitFamilies: assignmentInfo.splitFamilies,
    disabledNotInAccessibility: assignmentInfo.disabledGuestsNotInAccessibility,
    vipsNotInVipTables: assignmentInfo.vipsNotInVipTables
  });

  const results = {
    isValid: true,
    issues: [],
    warnings: []
  };
  
  // Get flat list of all guests
  const allGuests = flattenGuestList(guests);
  
  // Build a map of which table each guest is assigned to
  const guestTableMap = new Map();
  Object.entries(tables).forEach(([tableName, table]) => {
    (table.guests || []).forEach(guest => {
      guestTableMap.set(guest.name, tableName);
    });
  });
  
  // 1. Check for unassigned guests
  if (assignmentInfo.unassignedGuests.length > 0) {
    results.warnings.push({
      type: 'Unassigned Guests',
      message: `${assignmentInfo.unassignedGuests.length} guests could not be assigned due to space limitations`,
      details: {
        count: assignmentInfo.unassignedGuests.length,
        guests: assignmentInfo.unassignedGuests.map(g => g.name),
        severity: "High"
      }
    });
  }
  
  // 2. Check for split families
  validateFamilySeparation(results, guests, guestTableMap, settings, assignmentInfo);
  
  // 3. Check for disabilities
  validateAccessibility(results, allGuests, guestTableMap, settings, assignmentInfo);
  
  // 4. Check for VIP placement
  validateVipPlacement(results, allGuests, guestTableMap, settings, assignmentInfo);
  
  // 5. Check for bride/groom side mixing if side has high priority
  if (settings.priorityWeights.side > 7) {
    validateSideMixing(results, tables, settings);
  }
  
  // 6. Check for mixed food preferences if food has high priority
  if (settings.priorityWeights.foodChoice > 7) {
    validateFoodChoices(results, tables, settings);
  }
  
  // 7. Check for mixed attire if attire has high priority
  if (settings.priorityWeights.attire > 7) {
    validateAttire(results, tables, settings);
  }
  
  // 8. Check if table preferences were honored
  if (settings.priorityWeights.tablePreference > 7) {
    validateTablePreferences(results, allGuests, guestTableMap, settings);
  }
  
  // 9. Check if tables are balanced when balancing is enabled
  if (settings.balanceTables) {
    validateTableBalance(results, tables);
  }
  
  return results;
}

/**
 * Validate family separation
 */
function validateFamilySeparation(results, guests, guestTableMap, settings, assignmentInfo) {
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
  
  // Check for split families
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
    
    // If family is split across multiple tables, add warning
    if (uniqueTables.size > 1) {
      const severity = settings.keepFamiliesTogether && settings.priorityWeights.familyGroup > 0 
        ? (settings.priorityWeights.familyGroup > 10 ? "High" : "Medium")
        : "Low";
      
      const message = settings.keepFamiliesTogether
        ? `${lastName} family is split across ${uniqueTables.size} tables despite family grouping being enabled`
        : `${lastName} family is split across ${uniqueTables.size} tables`;
      
      const reason = settings.keepFamiliesTogether
        ? "Table capacity constraints or competing priorities"
        : "Expected due to family grouping being disabled";
      
      results.warnings.push({
        type: 'Family Separation',
        message: message,
        details: {
          family: lastName,
          mainGuest: family.mainGuest,
          tableCount: uniqueTables.size,
          tables: Array.from(uniqueTables),
          severity: severity,
          reason: reason
        }
      });
    }
  });
}

/**
 * Validate accessibility requirements
 */
function validateAccessibility(results, allGuests, guestTableMap, settings, assignmentInfo) {
  const disabledGuests = allGuests.filter(g => g.hasDisability);
  const disabledGuestsNotInAccessibility = [];
  
  disabledGuests.forEach(guest => {
    const tableName = guestTableMap.get(guest.name);
    if (tableName && !tableName.includes('Accessibility')) {
      disabledGuestsNotInAccessibility.push(guest.name);
    }
  });
  
  // Add accessibility warnings
  if (disabledGuestsNotInAccessibility.length > 0) {
    const severity = settings.priorityWeights.disability > 0
      ? (settings.priorityWeights.disability > 7 ? "High" : "Medium")
      : "Low";
    
    const message = settings.priorityWeights.disability > 0
      ? `${disabledGuestsNotInAccessibility.length} guests with disabilities are not at accessibility tables`
      : `${disabledGuestsNotInAccessibility.length} guests with disabilities are not at accessibility tables (expected due to disability priority being 0)`;
    
    const reason = settings.priorityWeights.disability > 0
      ? "Limited accessibility table capacity or competing priorities"
      : "Disability accommodation has zero priority weight";
    
    results.warnings.push({
      type: 'Accessibility',
      message: message,
      details: {
        guests: disabledGuestsNotInAccessibility,
        count: disabledGuestsNotInAccessibility.length,
        severity: severity,
        reason: reason
      }
    });
  }
}

/**
 * Validate VIP placement
 */
function validateVipPlacement(results, allGuests, guestTableMap, settings, assignmentInfo) {
  const vipGuests = allGuests.filter(g => g.hierarchy && g.hierarchy.includes('VIP'));
  const vipsNotInVipTables = [];
  
  vipGuests.forEach(guest => {
    const tableName = guestTableMap.get(guest.name);
    if (tableName && !tableName.includes('VIP')) {
      vipsNotInVipTables.push(guest.name);
    }
  });
  
  // Add VIP warnings
  if (vipsNotInVipTables.length > 0) {
    const severity = settings.priorityWeights.hierarchy > 0
      ? (settings.priorityWeights.hierarchy > 7 ? "High" : "Medium")
      : "Low";
    
    const message = settings.priorityWeights.hierarchy > 0
      ? `${vipsNotInVipTables.length} VIP guests are not at VIP tables`
      : `${vipsNotInVipTables.length} VIP guests are not at VIP tables (expected due to hierarchy priority being 0)`;
    
    const reason = settings.priorityWeights.hierarchy > 0
      ? "Limited VIP table capacity or competing priorities"
      : "Hierarchy priority has zero weight";
    
    results.warnings.push({
      type: 'VIP Placement',
      message: message,
      details: {
        guests: vipsNotInVipTables,
        count: vipsNotInVipTables.length,
        severity: severity,
        reason: reason
      }
    });
  }
}

/**
 * Validate bride/groom side mixing
 */
function validateSideMixing(results, tables, settings) {
  const tablesSideMix = {};
  
  // Analyze side distribution at each table
  Object.entries(tables).forEach(([tableName, table]) => {
    if (!table.guests || table.guests.length === 0) return;
    
    const brideCount = table.guests.filter(g => g.side === 'Bride').length;
    const groomCount = table.guests.filter(g => g.side === 'Groom').length;
    
    // Only track tables with significant mixing
    const totalWithSide = brideCount + groomCount;
    if (totalWithSide > 0) {
      const minorityPercentage = Math.min(brideCount, groomCount) / totalWithSide * 100;
      
      // Flag tables with more than 30% minority side when side priority is high
      if (minorityPercentage > 30) {
        tablesSideMix[tableName] = {
          bride: brideCount,
          groom: groomCount,
          mixPercentage: minorityPercentage
        };
      }
    }
  });
  
  // Add side mixing warning if any tables have significant mixing
  const mixedTablesCount = Object.keys(tablesSideMix).length;
  if (mixedTablesCount > 0) {
    results.warnings.push({
      type: 'Side Mixing',
      message: `${mixedTablesCount} tables have significant mixing of bride and groom sides despite high side priority`,
      details: {
        tables: tablesSideMix,
        count: mixedTablesCount,
        severity: "Medium",
        reason: "Competing priorities or limited table capacity"
      }
    });
  }
}

/**
 * Validate food choice diversity
 */
function validateFoodChoices(results, tables, settings) {
  const tablesFoodMix = {};
  
  // Analyze food choice distribution at each table
  Object.entries(tables).forEach(([tableName, table]) => {
    if (!table.guests || table.guests.length <= 1) return;
    
    const foodChoices = {};
    table.guests.forEach(guest => {
      if (guest.foodChoice) {
        foodChoices[guest.foodChoice] = (foodChoices[guest.foodChoice] || 0) + 1;
      }
    });
    
    // Calculate diversity of food choices
    const choiceCount = Object.keys(foodChoices).length;
    
    // Flag tables with more than 2 different food choices when food priority is high
    if (choiceCount > 2) {
      tablesFoodMix[tableName] = {
        choices: foodChoices,
        diversityCount: choiceCount
      };
    }
  });
  
  // Add food mixing warning if any tables have high food diversity
  const mixedFoodTablesCount = Object.keys(tablesFoodMix).length;
  if (mixedFoodTablesCount > 0) {
    results.warnings.push({
      type: 'Food Choice Diversity',
      message: `${mixedFoodTablesCount} tables have diverse food choices despite high food choice priority`,
      details: {
        tables: tablesFoodMix,
        count: mixedFoodTablesCount,
        severity: "Medium",
        reason: "Competing priorities or limited table capacity"
      }
    });
  }
}

/**
 * Validate attire diversity
 */
function validateAttire(results, tables, settings) {
  const tablesAttireMix = {};
  
  // Analyze attire distribution at each table
  Object.entries(tables).forEach(([tableName, table]) => {
    if (!table.guests || table.guests.length <= 1) return;
    
    const attireTypes = {};
    table.guests.forEach(guest => {
      if (guest.attire) {
        attireTypes[guest.attire] = (attireTypes[guest.attire] || 0) + 1;
      }
    });
    
    // Calculate diversity of attire
    const attireCount = Object.keys(attireTypes).length;
    
    // Flag tables with more than 2 different attire types when attire priority is high
    if (attireCount > 2) {
      tablesAttireMix[tableName] = {
        attires: attireTypes,
        diversityCount: attireCount
      };
    }
  });
  
  // Add attire mixing warning if any tables have high attire diversity
  const mixedAttireTablesCount = Object.keys(tablesAttireMix).length;
  if (mixedAttireTablesCount > 0) {
    results.warnings.push({
      type: 'Attire Diversity',
      message: `${mixedAttireTablesCount} tables have diverse attire types despite high attire priority`,
      details: {
        tables: tablesAttireMix,
        count: mixedAttireTablesCount,
        severity: "Medium",
        reason: "Competing priorities or limited table capacity"
      }
    });
  }
}

/**
 * Validate table preferences
 */
function validateTablePreferences(results, allGuests, guestTableMap, settings) {
  const guestsWithUnmetPreferences = [];
  
  // Find guests whose table preferences weren't met
  allGuests.forEach(guest => {
    if (guest.tablePreference && guest.tablePreference !== 'Random') {
      const assignedTable = guestTableMap.get(guest.name);
      
      if (assignedTable && !assignedTable.includes(guest.tablePreference)) {
        guestsWithUnmetPreferences.push({
          name: guest.name,
          preference: guest.tablePreference,
          assigned: assignedTable
        });
      }
    }
  });
  
  // Add table preference warning
  if (guestsWithUnmetPreferences.length > 0) {
    results.warnings.push({
      type: 'Table Preference',
      message: `${guestsWithUnmetPreferences.length} guests were not assigned to their preferred tables despite high table preference priority`,
      details: {
        guests: guestsWithUnmetPreferences,
        count: guestsWithUnmetPreferences.length,
        severity: "Medium",
        reason: "Competing priorities or limited table capacity"
      }
    });
  }
}

/**
 * Validate table balance
 */
function validateTableBalance(results, tables) {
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
  
  // Add balance warning
  const imbalancedCount = Object.keys(imbalancedTables).length;
  if (imbalancedCount > 0) {
    results.warnings.push({
      type: 'Table Balance',
      message: `${imbalancedCount} tables have occupancy rates that deviate >20% from average despite table balancing being enabled`,
      details: {
        tables: imbalancedTables,
        average: Math.round(avgOccupancy),
        count: imbalancedCount,
        severity: "Medium",
        reason: "Competing higher-priority constraints"
      }
    });
  }
}