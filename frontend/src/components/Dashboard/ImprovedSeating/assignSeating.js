/**
 * Module for handling seating assignments 
 */

/**
 * Main function to assign guests to tables based on settings
 * @param {Array} guests - List of guest objects
 * @param {Object} tables - Object containing table data
 * @param {Object} settings - Configuration settings for assignment
 * @returns {Object} - Tables with assigned guests and validation results
 */
export const assignSeating = (guests, tables, settings) => {
    // console.log("=== Starting Seating Assignment ===");
    // console.log("Guests:", guests.length);
    // console.log("Tables:", Object.keys(tables).length);
    // console.log("Settings:", settings);
    
    try {
      // Create a deep copy of tables to avoid modifying the original
      const tableCopy = JSON.parse(JSON.stringify(tables));
      
      // Reset all tables first to ensure clean state
      Object.keys(tableCopy).forEach(tableName => {
        tableCopy[tableName].guests = [];
        tableCopy[tableName].availableSeats = tableCopy[tableName].capacity;
      });
      
      // Get a flat list of all guests (including subguests)
      let allGuests = [];
      guests.forEach(guest => {
        // Add main guest
        const guestCopy = {...guest};
        delete guestCopy.subGuests; // Remove subGuests from the main guest object
        allGuests.push({...guestCopy, assigned: false});
        
        // Add subguests if they exist
        if (guest.subGuests && guest.subGuests.length > 0) {
          guest.subGuests.forEach(subGuest => {
            allGuests.push({...subGuest, mainGuestName: guest.name, assigned: false});
          });
        }
      });
      
      // console.log(`Total of ${allGuests.length} guests to assign`);
      
      // Keep track of assigned guests
      const assignedGuests = new Set();
      
      // 1. First assign VIPs to VIP tables
      if (settings.priorityWeights.hierarchy > 5) {
        assignVIPGuests(allGuests, tableCopy, assignedGuests, settings);
      }
      
      // 2. Assign guests with disabilities to accessibility tables
      if (settings.priorityWeights.disability > 5) {
        assignAccessibilityGuests(allGuests, tableCopy, assignedGuests, settings);
      }
      
      // 3. Try to keep families together
      if (settings.keepFamiliesTogether) {
        assignFamilyGroups(guests, allGuests, tableCopy, assignedGuests, settings);
      }
      
      // 4. Assign remaining guests to any available table
      assignRemainingGuests(allGuests, tableCopy, assignedGuests, settings);
      
      // Log final assignments
      Object.entries(tableCopy).forEach(([tableName, table]) => {
        // console.log(`Table ${tableName}: ${table.guests.length} guests, ${table.availableSeats} seats available`);
        // console.log(`Guests at ${tableName}:`, table.guests.map(g => g.name).join(', '));
      });
      
      // Create validation
      const validation = validateAssignments(allGuests, tableCopy, assignedGuests);
      
      return {
        tables: tableCopy,
        validation
      };
    } catch (error) {
      console.error("Error in assignment process:", error);
      throw error;
    }
  };
  
  /**
   * Assign VIP guests to VIP tables
   */
  function assignVIPGuests(allGuests, tables, assignedGuests, settings) {
    const vipGuests = allGuests.filter(g => 
      g.hierarchy && g.hierarchy.includes('VIP') && !assignedGuests.has(g.name)
    );
    const vipTables = Object.keys(tables).filter(name => name.includes('VIP'));
    
    // console.log(`Assigning ${vipGuests.length} VIP guests to ${vipTables.length} VIP tables`);
    
    const strictHierarchy = settings.strictHierarchySeparation;
    
    for (const tableName of vipTables) {
      const table = tables[tableName];
      
      // Try to assign VIPs to this table
      for (const guest of vipGuests) {
        if (assignedGuests.has(guest.name) || table.availableSeats <= 0) continue;
        
        // console.log(`Assigning VIP guest ${guest.name} to ${tableName}`);
        table.guests.push({...guest, assigned: true});
        table.availableSeats--;
        assignedGuests.add(guest.name);
      }
    }
    
    // console.log(`After VIP assignment: ${assignedGuests.size} guests assigned`);
  }
  
  /**
   * Assign guests with disabilities to accessibility tables
   */
  function assignAccessibilityGuests(allGuests, tables, assignedGuests, settings) {
    const accessibilityGuests = allGuests.filter(g => 
      g.hasDisability && !assignedGuests.has(g.name)
    );
    const accessibilityTables = Object.keys(tables).filter(name => 
      name.includes('Accessibility')
    );
    
    // console.log(`Assigning ${accessibilityGuests.length} guests with disabilities to ${accessibilityTables.length} accessibility tables`);
    
    for (const tableName of accessibilityTables) {
      const table = tables[tableName];
      
      // Try to assign accessibility guests to this table
      for (const guest of accessibilityGuests) {
        if (assignedGuests.has(guest.name) || table.availableSeats <= 0) continue;
        
        // console.log(`Assigning guest with disability ${guest.name} to ${tableName}`);
        table.guests.push({...guest, assigned: true});
        table.availableSeats--;
        assignedGuests.add(guest.name);
      }
    }
    
    // console.log(`After accessibility assignment: ${assignedGuests.size} guests assigned`);
  }
  
  /**
   * Keep families together where possible
   */
  function assignFamilyGroups(originalGuests, allGuests, tables, assignedGuests, settings) {
    // console.log("Attempting to keep families together...");
    
    // Create groups based on main guests and their sub-guests
    const familyGroups = [];
    originalGuests.forEach(guest => {
      if (!guest.subGuests || guest.subGuests.length === 0) return;
      
      // Skip if main guest is already assigned
      if (assignedGuests.has(guest.name)) return;
      
      // Get subguests that aren't assigned yet
      const unassignedSubguests = guest.subGuests.filter(sg => 
        !assignedGuests.has(sg.name)
      );
      
      if (unassignedSubguests.length > 0) {
        familyGroups.push({
          mainGuest: guest,
          subGuests: unassignedSubguests,
          size: 1 + unassignedSubguests.length
        });
      }
    });
    
    // console.log(`Found ${familyGroups.length} family groups to keep together`);
    
    // Sort groups by size (larger first)
    familyGroups.sort((a, b) => b.size - a.size);
    
    // Try to assign whole families to tables with enough space
    for (const family of familyGroups) {
      // Skip if family is too big for any table
      const maxAvailableSeats = Math.max(
        ...Object.values(tables).map(t => t.availableSeats)
      );
      
      if (family.size > maxAvailableSeats) {
        // console.log(`Family of ${family.mainGuest.name} (size ${family.size}) too large for any table`);
        
        if (settings.allowSplitFamilies) {
          // console.log(`Attempting to split family of ${family.mainGuest.name}`);
          // Will handle this in the next phase - assign remaining guests individually
        }
        
        continue;
      }
      
      // Find tables with enough space, sorted by available seats
      const suitableTables = Object.entries(tables)
        .filter(([_, table]) => table.availableSeats >= family.size)
        .sort((a, b) => b[1].availableSeats - a[1].availableSeats);
      
      if (suitableTables.length > 0) {
        const [tableName, table] = suitableTables[0];
        
        // Assign main guest
        if (!assignedGuests.has(family.mainGuest.name)) {
          const mainGuestCopy = {...family.mainGuest};
          delete mainGuestCopy.subGuests;
          
          // console.log(`Assigning family main guest ${mainGuestCopy.name} to ${tableName}`);
          table.guests.push({...mainGuestCopy, assigned: true});
          table.availableSeats--;
          assignedGuests.add(mainGuestCopy.name);
        }
        
        // Assign subguests
        for (const subGuest of family.subGuests) {
          if (assignedGuests.has(subGuest.name)) continue;
          
          // console.log(`Assigning family subguest ${subGuest.name} to ${tableName}`);
          table.guests.push({...subGuest, assigned: true, mainGuestName: family.mainGuest.name});
          table.availableSeats--;
          assignedGuests.add(subGuest.name);
        }
      }
    }
    
    // console.log(`After family grouping: ${assignedGuests.size} guests assigned`);
  }
  
  /**
   * Assign remaining guests to tables with available seats
   */
  function assignRemainingGuests(allGuests, tables, assignedGuests, settings) {
    const remainingGuests = allGuests.filter(g => !assignedGuests.has(g.name));
    
    // console.log(`Assigning ${remainingGuests.length} remaining guests to any available table`);
    
    // Sort remaining guests by priority
    const sortedGuests = sortGuestsByPriority(remainingGuests, settings);
    
    for (const guest of sortedGuests) {
      if (assignedGuests.has(guest.name)) continue;
      
      // Try to find a suitable table
      let bestTable = null;
      let bestTableScore = -1;
      
      for (const [tableName, table] of Object.entries(tables)) {
        if (table.availableSeats <= 0) continue;
        
        const tableScore = getTableSuitabilityScore(guest, table, tableName, settings);
        
        if (tableScore > bestTableScore) {
          bestTable = [tableName, table];
          bestTableScore = tableScore;
        }
      }
      
      // Assign to the best table
      if (bestTable) {
        const [tableName, table] = bestTable;
        // console.log(`Assigning guest ${guest.name} to ${tableName} (score: ${bestTableScore})`);
        table.guests.push({...guest, assigned: true});
        table.availableSeats--;
        assignedGuests.add(guest.name);
      } else {
        // console.warn(`Could not find a suitable table for guest ${guest.name}`);
      }
    }
    
    // console.log(`After assigning remaining guests: ${assignedGuests.size} guests assigned`);
  }
  
  /**
   * Calculate a suitability score for assigning a guest to a specific table
   */
  function getTableSuitabilityScore(guest, table, tableName, settings) {
    let score = 0;
    
    // Table preference - exact match is highest priority
    if (guest.tablePreference && guest.tablePreference !== 'Random') {
      if (tableName === guest.tablePreference) {
        score += settings.priorityWeights.tablePreference * 2;
      } else if (tableName.includes(guest.tablePreference)) {
        score += settings.priorityWeights.tablePreference;
      }
    }
    
    // VIP status match
    if (guest.hierarchy && guest.hierarchy.includes('VIP') && tableName.includes('VIP')) {
      score += settings.priorityWeights.hierarchy;
    }
    
    // Accessibility needs match
    if (guest.hasDisability && tableName.includes('Accessibility')) {
      score += settings.priorityWeights.disability;
    }
    
    // Side match (bride vs groom)
    const tableSideScore = calculateSideCompatibility(guest, table, settings);
    score += tableSideScore;
    
    // Food choice compatibility
    const foodScore = calculateFoodCompatibility(guest, table, settings);
    score += foodScore;
    
    // Attire compatibility
    const attireScore = calculateAttireCompatibility(guest, table, settings);
    score += attireScore;
    
    return score;
  }
  
  /**
   * Calculate compatibility score based on bride/groom side
   */
  function calculateSideCompatibility(guest, table, settings) {
    if (!guest.side || !settings.priorityWeights.side) return 0;
    
    const sideWeight = settings.priorityWeights.side;
    
    // Count sides of guests at the table
    let brideCount = 0;
    let groomCount = 0;
    
    table.guests.forEach(g => {
      if (g.side === 'Bride') brideCount++;
      else if (g.side === 'Groom') groomCount++;
    });
    
    // If no guests yet, no preference
    if (brideCount + groomCount === 0) return 0;
    
    // Calculate side preference
    if (guest.side === 'Bride') {
      // For bride's side, more bride-side guests is better
      if (brideCount > groomCount) {
        return sideWeight;
      } else if (brideCount === groomCount) {
        return sideWeight / 2;
      } else {
        return 0;
      }
    } else if (guest.side === 'Groom') {
      // For groom's side, more groom-side guests is better
      if (groomCount > brideCount) {
        return sideWeight;
      } else if (brideCount === groomCount) {
        return sideWeight / 2;
      } else {
        return 0;
      }
    }
    
    return 0;
  }
  
  /**
   * Calculate compatibility score based on food choices
   */
  function calculateFoodCompatibility(guest, table, settings) {
    if (!guest.foodChoice || !settings.priorityWeights.foodChoice) return 0;
    
    const foodWeight = settings.priorityWeights.foodChoice;
    let matchCount = 0;
    let totalGuests = table.guests.length;
    
    if (totalGuests === 0) return 0;
    
    table.guests.forEach(g => {
      if (g.foodChoice === guest.foodChoice) {
        matchCount++;
      }
    });
    
    return (matchCount / totalGuests) * foodWeight;
  }
  
  /**
   * Calculate compatibility score based on attire
   */
  function calculateAttireCompatibility(guest, table, settings) {
    if (!guest.attire || !settings.priorityWeights.attire) return 0;
    
    const attireWeight = settings.priorityWeights.attire;
    let matchCount = 0;
    let totalGuests = table.guests.length;
    
    if (totalGuests === 0) return 0;
    
    table.guests.forEach(g => {
      if (g.attire === guest.attire) {
        matchCount++;
      }
    });
    
    return (matchCount / totalGuests) * attireWeight;
  }
  
  /**
   * Sort guests by priority for assignment
   */
  function sortGuestsByPriority(guests, settings) {
    const hierarchyRank = {
      'VIP (Father)': 10,
      'VIP (Mother)': 10,
      'VIP': 9,
      'Special Guest': 8,
      'General Guest': 5
    };
    
    return [...guests].sort((a, b) => {
      // First by RSVP status if it's important
      if (settings.priorityWeights.rsvpStatus > 5) {
        if (a.rsvpStatus === 'Confirmed' && b.rsvpStatus !== 'Confirmed') return -1;
        if (a.rsvpStatus !== 'Confirmed' && b.rsvpStatus === 'Confirmed') return 1;
      }
      
      // Then by hierarchy
      if (settings.priorityWeights.hierarchy > 5) {
        const aRank = hierarchyRank[a.hierarchy] || 0;
        const bRank = hierarchyRank[b.hierarchy] || 0;
        if (aRank !== bRank) return bRank - aRank;
      }
      
      // Then by disability
      if (settings.priorityWeights.disability > 5) {
        if (a.hasDisability && !b.hasDisability) return -1;
        if (!a.hasDisability && b.hasDisability) return 1;
      }
      
      // Then by priority seating
      if (settings.priorityWeights.prioritySeating > 5) {
        if (a.prioritySeating && !b.prioritySeating) return -1;
        if (!a.prioritySeating && b.prioritySeating) return 1;
      }
      
      return 0;
    });
  }
  
  /**
   * Validate the seating assignments
   */
  function validateAssignments(allGuests, tables, assignedGuests) {
    const results = {
      issues: [],
      warnings: []
    };
    
    // Check for unassigned guests
    const unassignedGuests = allGuests.filter(g => !assignedGuests.has(g.name));
    
    if (unassignedGuests.length > 0) {
      results.warnings.push({
        message: `Could not assign ${unassignedGuests.length} guests due to space limitations`
      });
      
      // List unassigned guests
      console.log("Unassigned guests:", unassignedGuests.map(g => g.name));
    }
    
    // Check for accessibility requirements not met
    const guestTableMap = new Map();
    
    // Build a map of which table each guest is at
    Object.entries(tables).forEach(([tableName, table]) => {
      table.guests.forEach(guest => {
        guestTableMap.set(guest.name, tableName);
      });
    });
    
    allGuests.filter(g => g.hasDisability && assignedGuests.has(g.name)).forEach(guest => {
      const tableName = guestTableMap.get(guest.name);
      
      if (tableName && !tableName.includes('Accessibility')) {
        results.warnings.push({
          message: `Guest ${guest.name} has accessibility needs but is not at an Accessibility table`
        });
      }
    });
    
    // Check if VIPs are at appropriate tables
    allGuests.filter(g => g.hierarchy && g.hierarchy.includes('VIP') && assignedGuests.has(g.name)).forEach(guest => {
      const tableName = guestTableMap.get(guest.name);
      
      if (tableName && !tableName.includes('VIP')) {
        results.warnings.push({
          message: `VIP guest ${guest.name} is not seated at a VIP table`
        });
      }
    });
    
    // Check for split families
    const familyMembersMap = new Map();
    
    // Build a map of family members
    allGuests.forEach(guest => {
      if (guest.mainGuestName) {
        if (!familyMembersMap.has(guest.mainGuestName)) {
          familyMembersMap.set(guest.mainGuestName, []);
        }
        familyMembersMap.get(guest.mainGuestName).push(guest.name);
      }
    });
    
    // Check if family members are at the same table
    familyMembersMap.forEach((members, mainGuest) => {
      if (!assignedGuests.has(mainGuest)) return;
      
      const mainGuestTable = guestTableMap.get(mainGuest);
      
      members.forEach(member => {
        if (!assignedGuests.has(member)) return;
        
        const memberTable = guestTableMap.get(member);
        
        if (mainGuestTable !== memberTable) {
          results.warnings.push({
            message: `Family member ${member} is not seated with main guest ${mainGuest}`
          });
        }
      });
    });
    
    return results;
  }
  
  export default {
    assignSeating
  };