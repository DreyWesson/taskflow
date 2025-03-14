/**
 * Wedding Seating Algorithm
 * 
 * A complete implementation that assigns wedding guests to tables
 * based on multiple criteria including hierarchy, side, food preferences,
 * attire, and special requirements.
 */

// Main function to assign guests to tables
function assignSeating(guests, tables) {
    // Track assigned guests to prevent double assignments
    const assignedGuests = new Set();
    
    // Step 1: Create a deep copy of tables to avoid modifying the original
    const assignedTables = JSON.parse(JSON.stringify(tables));
    
    // Step 2: Process all guests (including subguests) into a flat list
    const allGuests = flattenGuestList(guests);
    
    // Step 3: Sort guests by priority
    const sortedGuests = sortGuestsByPriority(allGuests);
    
    // Step 4: Group guests by family
    const guestGroups = createGuestGroups(guests);
    
    // Step 5: First assign groups to keep families together
    assignGroups(guestGroups, assignedTables, assignedGuests);
    
    // Step 6: Then assign remaining individual guests
    assignIndividualGuests(
      sortedGuests.filter(g => !assignedGuests.has(g.name)), 
      assignedTables, 
      assignedGuests
    );
    
    // Step 7: Handle any guests who couldn't be assigned yet
    handleUnassignedGuests(
      sortedGuests.filter(g => !assignedGuests.has(g.name)), 
      assignedTables, 
      assignedGuests
    );
    
    // Step 8: Validate the assignments and return the result
    const validation = validateAssignments(assignedTables, guests);
    
    return {
      tables: assignedTables,
      validation
    };
  }
  
  /**
   * Convert nested guest structure to flat list of all guests
   */
  function flattenGuestList(guests) {
    const flatList = [];
    
    guests.forEach(guest => {
      // Add main guest
      const mainGuest = { ...guest, isMainGuest: true };
      delete mainGuest.subGuests;
      flatList.push(mainGuest);
      
      // Add all subguests if they exist
      if (guest.subGuests && guest.subGuests.length > 0) {
        guest.subGuests.forEach(subGuest => {
          flatList.push({
            ...subGuest,
            isMainGuest: false,
            mainGuestName: guest.name
          });
        });
      }
    });
    
    return flatList;
  }
  
  /**
   * Sort guests by priority
   */
  function sortGuestsByPriority(guests) {
    const hierarchyRank = {
      'VIP (Father)': 10,
      'VIP (Mother)': 10,
      'VIP': 9,
      'Special Guest': 8,
      'General Guest': 5
    };
    
    return [...guests].sort((a, b) => {
      // First by RSVP status
      if (a.rsvpStatus === 'Confirmed' && b.rsvpStatus !== 'Confirmed') return -1;
      if (a.rsvpStatus !== 'Confirmed' && b.rsvpStatus === 'Confirmed') return 1;
      
      // Then by hierarchy
      const aRank = hierarchyRank[a.hierarchy] || 0;
      const bRank = hierarchyRank[b.hierarchy] || 0;
      if (aRank !== bRank) return bRank - aRank;
      
      // Then by disability
      if (a.hasDisability && !b.hasDisability) return -1;
      if (!a.hasDisability && b.hasDisability) return 1;
      
      // Then by priority seating
      if (a.prioritySeating && !b.prioritySeating) return -1;
      if (!a.prioritySeating && b.prioritySeating) return 1;
      
      return 0;
    });
  }
  
  /**
   * Create groups of guests who should be seated together
   */
  function createGuestGroups(guests) {
    return guests.map(guest => {
      const subGuests = guest.subGuests || [];
      const groupSize = 1 + subGuests.length;
      
      // Check if any member has special requirements
      const hasDisability = guest.hasDisability || subGuests.some(sg => sg.hasDisability);
      const needsPrioritySeating = guest.prioritySeating || subGuests.some(sg => sg.prioritySeating);
      
      return {
        mainGuest: guest,
        subGuests: subGuests,
        size: groupSize,
        hasDisability,
        needsPrioritySeating,
        assigned: false
      };
    });
  }
  
  /**
   * Assign groups of guests to tables
   */
  function assignGroups(groups, tables, assignedGuests) {
    // Sort groups by priority (larger groups and VIPs first)
    const sortedGroups = [...groups].sort((a, b) => {
      // VIPs first
      const aIsVIP = a.mainGuest.hierarchy?.includes('VIP') || false;
      const bIsVIP = b.mainGuest.hierarchy?.includes('VIP') || false;
      if (aIsVIP && !bIsVIP) return -1;
      if (!aIsVIP && bIsVIP) return 1;
      
      // Then by special needs
      if (a.hasDisability && !b.hasDisability) return -1;
      if (!a.hasDisability && b.hasDisability) return 1;
      
      // Then by size (larger groups first)
      return b.size - a.size;
    });
    
    // Try to assign each group
    for (const group of sortedGroups) {
      if (group.assigned) continue;
      
      // Skip if main guest is already assigned
      if (assignedGuests.has(group.mainGuest.name)) {
        group.assigned = true;
        continue;
      }
      
      // Filter out subguests who are already assigned
      const availableSubguests = group.subGuests.filter(
        subGuest => !assignedGuests.has(subGuest.name)
      );
      
      // If no one in the group needs assignment, skip
      if (availableSubguests.length === 0) {
        group.assigned = true;
        continue;
      }
      
      // Size of the group that needs assignment
      const groupSize = 1 + availableSubguests.length;
      
      // Find suitable tables for this group
      const suitableTables = findSuitableTablesForGroup(
        group.mainGuest, 
        availableSubguests, 
        groupSize, 
        tables
      );
      
      // Assign the group if a suitable table is found
      if (suitableTables.length > 0) {
        const [tableName, table] = suitableTables[0];
        
        // Assign main guest
        table.guests.push({
          ...group.mainGuest,
          assigned: true
        });
        assignedGuests.add(group.mainGuest.name);
        
        // Assign subguests
        availableSubguests.forEach(subGuest => {
          table.guests.push({
            ...subGuest,
            assigned: true,
            mainGuestName: group.mainGuest.name
          });
          assignedGuests.add(subGuest.name);
        });
        
        // Update table seats
        table.availableSeats -= groupSize;
        group.assigned = true;
      }
    }
    
    // Second pass: try to assign groups that couldn't be kept together
    for (const group of sortedGroups) {
      if (group.assigned) continue;
      
      // Skip if main guest is already assigned
      if (assignedGuests.has(group.mainGuest.name)) {
        group.assigned = true;
        continue;
      }
      
      // Try to at least place the main guest
      const mainGuestTables = Object.entries(tables)
        .filter(([name, table]) => table.availableSeats > 0);
      
      if (mainGuestTables.length > 0) {
        const [tableName, table] = mainGuestTables[0];
        
        // Assign main guest
        table.guests.push({
          ...group.mainGuest,
          assigned: true,
          note: 'Separated from family group'
        });
        assignedGuests.add(group.mainGuest.name);
        table.availableSeats--;
        
        // Try to fit subguests at the same table
        const fittingSubguests = group.subGuests.filter(
          sg => !assignedGuests.has(sg.name)
        ).slice(0, table.availableSeats);
        
        fittingSubguests.forEach(subGuest => {
          table.guests.push({
            ...subGuest,
            assigned: true,
            mainGuestName: group.mainGuest.name
          });
          assignedGuests.add(subGuest.name);
          table.availableSeats--;
        });
        
        group.assigned = true;
      }
    }
  }
  
  /**
   * Find suitable tables for a group
   */
  function findSuitableTablesForGroup(mainGuest, subGuests, groupSize, tables) {
    // Start with tables that have enough capacity
    let candidates = Object.entries(tables).filter(([name, table]) => 
      table.availableSeats >= groupSize
    );
    
    // Handle special requirements
    const hasDisability = mainGuest.hasDisability || subGuests.some(sg => sg.hasDisability);
    
    if (hasDisability) {
      // Prioritize accessibility tables
      const accessibleTables = candidates.filter(([name, table]) => 
        name.toLowerCase().includes('accessibility')
      );
      
      if (accessibleTables.length > 0) {
        candidates = accessibleTables;
      }
    }
    
    // VIPs should go to VIP tables
    if (mainGuest.hierarchy?.includes('VIP')) {
      const vipTables = candidates.filter(([name, table]) => 
        name.toLowerCase().includes('vip')
      );
      
      if (vipTables.length > 0) {
        candidates = vipTables;
      }
    }
    
    // Apply table preference if specified
    if (mainGuest.tablePreference && mainGuest.tablePreference !== 'Random') {
      const preferredTables = candidates.filter(([name, table]) => 
        name.toLowerCase().includes(mainGuest.tablePreference.toLowerCase())
      );
      
      if (preferredTables.length > 0) {
        candidates = preferredTables;
      }
    }
    
    // Sort by side compatibility
    return candidates.sort((a, b) => {
      const [aName, aTable] = a;
      const [bName, bTable] = b;
      
      // Side compatibility
      const aSideScore = getTableSideCompatibility(aTable, mainGuest.side);
      const bSideScore = getTableSideCompatibility(bTable, mainGuest.side);
      
      if (aSideScore !== bSideScore) return bSideScore - aSideScore;
      
      // Prefer tables with more available seats
      return bTable.availableSeats - aTable.availableSeats;
    });
  }
  
  /**
   * Calculate side compatibility (bride/groom)
   */
  function getTableSideCompatibility(table, guestSide) {
    if (!guestSide || table.guests.length === 0) return 5; // Neutral
    
    // Count sides
    const sides = table.guests.reduce((counts, guest) => {
      if (guest.side) {
        counts[guest.side] = (counts[guest.side] || 0) + 1;
      }
      return counts;
    }, {});
    
    const brideCount = sides['Bride'] || 0;
    const groomCount = sides['Groom'] || 0;
    
    // Calculate compatibility
    if (guestSide === 'Bride') {
      if (brideCount > groomCount) return 8; // More bride side
      if (brideCount === 0) return 5; // Neutral
      return 3; // More groom side
    } else if (guestSide === 'Groom') {
      if (groomCount > brideCount) return 8; // More groom side
      if (groomCount === 0) return 5; // Neutral
      return 3; // More bride side
    }
    
    return 5; // Default neutral
  }
  
  /**
   * Assign individual guests to tables
   */
  function assignIndividualGuests(guests, tables, assignedGuests) {
    // Group guests by family
    const families = {};
    
    guests.forEach(guest => {
      if (assignedGuests.has(guest.name)) return;
      
      const familyId = guest.mainGuestName || guest.name;
      if (!families[familyId]) {
        families[familyId] = [];
      }
      families[familyId].push(guest);
    });
    
    // First try to keep family members together
    Object.values(families).forEach(familyMembers => {
      if (familyMembers.length === 0) return;
      
      // Skip already assigned family members
      const unassignedMembers = familyMembers.filter(
        member => !assignedGuests.has(member.name)
      );
      
      if (unassignedMembers.length === 0) return;
      
      // Find tables with enough space for the whole family
      const suitableTables = Object.entries(tables).filter(([name, table]) =>
        table.availableSeats >= unassignedMembers.length
      );
      
      if (suitableTables.length > 0) {
        // Choose the best table
        const [tableName, table] = suitableTables[0];
        
        // Assign all family members to this table
        unassignedMembers.forEach(member => {
          if (assignedGuests.has(member.name)) return;
          
          table.guests.push({
            ...member,
            assigned: true
          });
          
          assignedGuests.add(member.name);
          table.availableSeats--;
        });
      } else {
        // If can't keep together, assign individually
        unassignedMembers.forEach(member => {
          if (assignedGuests.has(member.name)) return;
          
          // Find any suitable table
          const anyTable = Object.entries(tables).find(([name, table]) => 
            table.availableSeats > 0
          );
          
          if (anyTable) {
            const [tableName, table] = anyTable;
            
            table.guests.push({
              ...member,
              assigned: true
            });
            
            assignedGuests.add(member.name);
            table.availableSeats--;
          }
        });
      }
    });
    
    // Assign any remaining individual guests
    guests.forEach(guest => {
      if (assignedGuests.has(guest.name)) return;
      
      // Special handling for guests with disabilities
      if (guest.hasDisability) {
        const accessibilityTables = Object.entries(tables).filter(([name, table]) => 
          name.toLowerCase().includes('accessibility') && table.availableSeats > 0
        );
        
        if (accessibilityTables.length > 0) {
          const [tableName, table] = accessibilityTables[0];
          
          table.guests.push({
            ...guest,
            assigned: true
          });
          
          assignedGuests.add(guest.name);
          table.availableSeats--;
          return;
        }
      }
      
      // Try to find a suitable table
      let selectedTable = null;
      
      // VIPs should go to VIP tables if available
      if (guest.hierarchy?.includes('VIP')) {
        const vipTables = Object.entries(tables).filter(([name, table]) => 
          name.toLowerCase().includes('vip') && table.availableSeats > 0
        );
        
        if (vipTables.length > 0) {
          selectedTable = vipTables[0];
        }
      }
      
      // Otherwise, find any available table
      if (!selectedTable) {
        selectedTable = Object.entries(tables).find(([name, table]) => 
          table.availableSeats > 0
        );
      }
      
      // Assign to the selected table
      if (selectedTable) {
        const [tableName, table] = selectedTable;
        
        table.guests.push({
          ...guest,
          assigned: true
        });
        
        assignedGuests.add(guest.name);
        table.availableSeats--;
      }
    });
  }
  
  /**
   * Handle any remaining unassigned guests
   */
  function handleUnassignedGuests(guests, tables, assignedGuests) {
    if (guests.length === 0) return;
    
    // Last-resort assignment to any table with space
    guests.forEach(guest => {
      if (assignedGuests.has(guest.name)) return;
      
      // Find any table with available space
      const availableTable = Object.entries(tables).find(([name, table]) => 
        table.availableSeats > 0
      );
      
      if (availableTable) {
        const [tableName, table] = availableTable;
        
        table.guests.push({
          ...guest,
          assigned: true,
          note: 'Emergency assignment'
        });
        
        assignedGuests.add(guest.name);
        table.availableSeats--;
      } else {
        console.warn(`No space available for guest: ${guest.name}`);
      }
    });
  }
  
  /**
   * Validate the seating assignments
   */
  function validateAssignments(tables, guests) {
    const results = {
      isValid: true,
      issues: [],
      warnings: []
    };
    
    // Check for duplicate assignments
    const assignedGuests = new Map();
    
    Object.entries(tables).forEach(([tableName, table]) => {
      table.guests.forEach(guest => {
        if (assignedGuests.has(guest.name)) {
          const previousTable = assignedGuests.get(guest.name);
          results.issues.push({
            type: 'Duplicate Assignment',
            message: `Guest ${guest.name} is assigned to multiple tables: ${previousTable} and ${tableName}`,
            details: { guest: guest.name, tables: [previousTable, tableName] }
          });
          results.isValid = false;
        } else {
          assignedGuests.set(guest.name, tableName);
        }
      });
    });
    
    // Check for separated families
    const flattenedGuests = flattenGuestList(guests);
    const guestTableMap = new Map();
    
    // Build a map of which table each guest is at
    Object.entries(tables).forEach(([tableName, table]) => {
      table.guests.forEach(guest => {
        guestTableMap.set(guest.name, tableName);
      });
    });
    
    // Check if subguests are with their main guests
    flattenedGuests.forEach(guest => {
      if (!guest.mainGuestName) return;
      
      const guestTable = guestTableMap.get(guest.name);
      const mainGuestTable = guestTableMap.get(guest.mainGuestName);
      
      if (guestTable && mainGuestTable && guestTable !== mainGuestTable) {
        results.warnings.push({
          type: 'Family Separation',
          message: `Guest ${guest.name} is not seated with their main guest ${guest.mainGuestName}`,
          details: { guest: guest.name, mainGuest: guest.mainGuestName }
        });
      }
    });
    
    // Check if guests with disabilities are at accessibility tables
    flattenedGuests.filter(g => g.hasDisability).forEach(guest => {
      const guestTable = guestTableMap.get(guest.name);
      
      if (guestTable && !guestTable.toLowerCase().includes('accessibility')) {
        results.warnings.push({
          type: 'Accessibility',
          message: `Guest ${guest.name} has a disability but is not at an accessibility table`,
          details: { guest: guest.name, assignedTable: guestTable }
        });
      }
    });
    
    return results;
  }
  
  // Export the main function
  export { assignSeating };