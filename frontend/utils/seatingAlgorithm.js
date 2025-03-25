// /utils/seatingAlgorithm.js
import { 
    calculateGuestPriorityScore, 
    calculateTableScore, 
    findOptimalDistribution,
    findMovableGuests,
    findBestGuestToMove
  } from './guestUtils';
  
  /**
   * Handle priority assignments for accessibility and special needs
   */
  export function handlePriorityAssignments(guests, tables, assignedGuests, settings, assignmentInfo) {
    // Filter tables that meet special needs
    const accessibilityTables = Object.entries(tables)
      .filter(([name, _]) => name.includes('Accessibility'));
    
    if (accessibilityTables.length === 0) return;
    
    // Get guests with special needs
    const guestsWithSpecialNeeds = [...guests]
      .filter(g => g.hasDisability || g.prioritySeating)
      .sort((a, b) => {
        // Calculate scores for special needs guests
        let aScore = 0;
        let bScore = 0;
        
        if (a.hasDisability) aScore += settings.priorityWeights.disability;
        if (b.hasDisability) bScore += settings.priorityWeights.disability;
        
        if (a.prioritySeating) aScore += settings.priorityWeights.prioritySeating;
        if (b.prioritySeating) bScore += settings.priorityWeights.prioritySeating;
        
        // Consider hierarchy as a tiebreaker if it matters
        if (aScore === bScore && settings.priorityWeights.hierarchy > 0) {
          if (a.hierarchy && a.hierarchy.includes('VIP')) aScore += settings.priorityWeights.hierarchy;
          if (b.hierarchy && b.hierarchy.includes('VIP')) bScore += settings.priorityWeights.hierarchy;
        }
        
        return bScore - aScore;
      });
    
    // Try to assign special needs guests to appropriate tables
    for (const guest of guestsWithSpecialNeeds) {
      if (assignedGuests.has(guest.name)) continue;
      
      // Try to find an accessibility table with space
      let assigned = false;
      
      for (const [tableName, table] of accessibilityTables) {
        if (table.availableSeats > 0) {
          // Assign guest to accessibility table
          table.guests.push({...guest, assigned: true});
          assignedGuests.add(guest.name);
          table.availableSeats--;
          assigned = true;
          
          // console.log(`Assigned guest with special needs ${guest.name} to ${tableName}`);
          break;
        }
      }
      
      // If couldn't assign to an accessibility table, track for validation
      if (!assigned && guest.hasDisability) {
        assignmentInfo.disabledGuestsNotInAccessibility.push(guest.name);
      }
    }
  }
  
  /**
   * Handle VIP assignments
   */
  export function handleVIPAssignments(guests, tables, assignedGuests, settings, assignmentInfo) {
    // Filter VIP tables
    const vipTables = Object.entries(tables)
      .filter(([name, _]) => name.includes('VIP'));
    
    if (vipTables.length === 0) return;
    
    // Get VIP guests
    const vipGuests = [...guests]
      .filter(g => g.hierarchy && g.hierarchy.includes('VIP'))
      .sort((a, b) => {
        // Sort by hierarchy level and other factors
        let aScore = 0;
        let bScore = 0;
        
        // VIP parents get higher priority
        if (a.hierarchy.includes('VIP (Father)') || a.hierarchy.includes('VIP (Mother)')) {
          aScore += 2;
        }
        if (b.hierarchy.includes('VIP (Father)') || b.hierarchy.includes('VIP (Mother)')) {
          bScore += 2;
        }
        
        // Consider special needs if they matter
        if (settings.priorityWeights.disability > 0) {
          if (a.hasDisability) aScore += settings.priorityWeights.disability / 10;
          if (b.hasDisability) bScore += settings.priorityWeights.disability / 10;
        }
        
        if (settings.priorityWeights.prioritySeating > 0) {
          if (a.prioritySeating) aScore += settings.priorityWeights.prioritySeating / 10;
          if (b.prioritySeating) bScore += settings.priorityWeights.prioritySeating / 10;
        }
        
        // Consider RSVP status if it matters
        if (settings.priorityWeights.rsvpStatus > 0) {
          if (a.rsvpStatus === 'Confirmed') aScore += settings.priorityWeights.rsvpStatus / 10;
          if (b.rsvpStatus === 'Confirmed') bScore += settings.priorityWeights.rsvpStatus / 10;
        }
        
        return bScore - aScore;
      });
    
    // Try to assign VIP guests to VIP tables
    for (const guest of vipGuests) {
      if (assignedGuests.has(guest.name)) continue;
      
      // Try to find a VIP table with space
      let assigned = false;
      
      for (const [tableName, table] of vipTables) {
        if (table.availableSeats > 0) {
          // Assign guest to VIP table
          table.guests.push({...guest, assigned: true});
          assignedGuests.add(guest.name);
          table.availableSeats--;
          assigned = true;
          
          // console.log(`Assigned VIP guest ${guest.name} to ${tableName}`);
          break;
        }
      }
      
      // If couldn't assign to a VIP table, track for validation
      if (!assigned) {
        assignmentInfo.vipsNotInVipTables.push(guest.name);
      }
    }
  }
  
  /**
   * Assign family groups to tables
   */
  // export function assignFamilyGroups(groups, tables, assignedGuests, settings, assignmentInfo) {
  //   // console.log(`Assigning ${groups.length} family groups with family priority weight: ${settings.priorityWeights.familyGroup}`);
    
  //   // Sort groups by priority, considering multiple factors
  //   const sortedGroups = [...groups].sort((a, b) => {
  //     let aScore = 0;
  //     let bScore = 0;
      
  //     // Size is important for family grouping
  //     if (settings.priorityWeights.familyGroup > 0) {
  //       // Larger families get higher priority to ensure they find tables
  //       // But we use a log scale to avoid giving too much advantage to large families
  //       aScore += Math.log2(a.size) * settings.priorityWeights.familyGroup / 5;
  //       bScore += Math.log2(b.size) * settings.priorityWeights.familyGroup / 5;
  //     }
      
  //     // VIPs get priority if hierarchy matters
  //     if (settings.priorityWeights.hierarchy > 0) {
  //       if (a.isVIP) aScore += settings.priorityWeights.hierarchy;
  //       if (b.isVIP) bScore += settings.priorityWeights.hierarchy;
  //     }
      
  //     // Disability needs if disability matters
  //     if (settings.priorityWeights.disability > 0) {
  //       if (a.hasDisability) aScore += settings.priorityWeights.disability;
  //       if (b.hasDisability) bScore += settings.priorityWeights.disability;
  //     }
      
  //     // Priority seating if it matters
  //     if (settings.priorityWeights.prioritySeating > 0) {
  //       if (a.needsPrioritySeating) aScore += settings.priorityWeights.prioritySeating;
  //       if (b.needsPrioritySeating) bScore += settings.priorityWeights.prioritySeating;
  //     }
      
  //     return bScore - aScore;
  //   });
    
  //   // Process each family group
  //   for (const group of sortedGroups) {
  //     // Skip if main guest already assigned
  //     if (assignedGuests.has(group.mainGuest.name)) {
  //       group.assigned = true;
  //       continue;
  //     }
      
  //     // Check if any family members are already assigned
  //     const alreadyAssignedMembers = group.subGuests.filter(sg => 
  //       assignedGuests.has(sg.name)
  //     );
      
  //     if (alreadyAssignedMembers.length > 0) {
  //       // console.log(`${alreadyAssignedMembers.length} members of family ${group.mainGuest.name} already assigned`);
  //     }
      
  //     // Try to keep as much of the family together as possible
  //     const tableDistribution = findOptimalDistribution(group, tables, settings);
      
  //     // If we found a distribution
  //     if (tableDistribution.length > 0) {
  //       // console.log(`Family ${group.mainGuest.name} will be distributed across ${tableDistribution.length} tables`);
        
  //       if (tableDistribution.length > 1 && settings.keepFamiliesTogether && settings.priorityWeights.familyGroup > 0) {
  //         // Record that this family was split
  //         assignmentInfo.splitFamilies.add(group.mainGuest.name);
  //       }
        
  //       // Assign members according to the distribution
  //       tableDistribution.forEach(distribution => {
  //         const tableInfo = distribution.tableInfo;
  //         const table = tableInfo.table;
          
  //         distribution.members.forEach(member => {
  //           if (assignedGuests.has(member.name)) return;
            
  //           // Add relationship info for validation
  //           const guestToAssign = {...member};
            
  //           // Set family relationship for subguests
  //           if (member !== group.mainGuest) {
  //             guestToAssign.mainGuestName = group.mainGuest.name;
  //           }
            
  //           // console.log(`Assigning ${member.name} to ${tableInfo.name}`);
  //           table.guests.push({...guestToAssign, assigned: true});
  //           assignedGuests.add(member.name);
  //           table.availableSeats--;
  //         });
  //       });
        
  //       group.assigned = true;
  //     } else {
  //       console.warn(`Could not find table distribution for family of ${group.mainGuest.name}`);
  //     }
  //   }
  // }

  export function assignFamilyGroups(groups, tables, assignedGuests, settings, assignmentInfo) {
    // Enhanced logging
    console.log(`Assigning ${groups.length} family groups with settings:`, {
      familyPriority: settings.priorityWeights.familyGroup,
      keepFamiliesTogether: settings.keepFamiliesTogether,
      allowSplitFamilies: settings.allowSplitFamilies
    });
    
    // Sort groups by priority (existing code unchanged)
    const sortedGroups = [...groups].sort((a, b) => {
      let aScore = 0;
      let bScore = 0;
      
      // Size is important for family grouping
      if (settings.priorityWeights.familyGroup > 0) {
        // Larger families get higher priority to ensure they find tables
        // But we use a log scale to avoid giving too much advantage to large families
        aScore += Math.log2(a.size) * settings.priorityWeights.familyGroup / 5;
        bScore += Math.log2(b.size) * settings.priorityWeights.familyGroup / 5;
      }
      
      // VIPs get priority if hierarchy matters
      if (settings.priorityWeights.hierarchy > 0) {
        if (a.isVIP) aScore += settings.priorityWeights.hierarchy;
        if (b.isVIP) bScore += settings.priorityWeights.hierarchy;
      }
      
      // Disability needs if disability matters
      if (settings.priorityWeights.disability > 0) {
        if (a.hasDisability) aScore += settings.priorityWeights.disability;
        if (b.hasDisability) bScore += settings.priorityWeights.disability;
      }
      
      // Priority seating if it matters
      if (settings.priorityWeights.prioritySeating > 0) {
        if (a.needsPrioritySeating) aScore += settings.priorityWeights.prioritySeating;
        if (b.needsPrioritySeating) bScore += settings.priorityWeights.prioritySeating;
      }
      
      return bScore - aScore;
    });
    
    // Process each family group
    for (const group of sortedGroups) {
      // Skip if main guest already assigned
      if (assignedGuests.has(group.mainGuest.name)) {
        group.assigned = true;
        continue;
      }
      
      // Check if any family members are already assigned
      const alreadyAssignedMembers = group.subGuests.filter(sg => 
        assignedGuests.has(sg.name)
      );
      
      if (alreadyAssignedMembers.length > 0) {
        console.log(`${alreadyAssignedMembers.length} members of family ${group.mainGuest.name} already assigned`);
      }
      
      // Try to keep as much of the family together as possible
      const tableDistribution = findOptimalDistribution(group, tables, settings);
      
      // If we found a distribution
      if (tableDistribution.length > 0) {
        console.log(`Family ${group.mainGuest.name} will be distributed across ${tableDistribution.length} tables`);
        
        // Handle split families
        if (tableDistribution.length > 1) {
          // Family will be split
          if (settings.keepFamiliesTogether) {
            // Record that this family was split
            assignmentInfo.splitFamilies.add(group.mainGuest.name);
            
            console.log(`Family of ${group.mainGuest.name} will be split across tables`);
            
            // NEW CODE: Check if family splitting is allowed
            if (!settings.allowSplitFamilies) {
              console.warn(`Family of ${group.mainGuest.name} would need to be split, which is not allowed with current settings`);
              // Skip this family - they'll be handled individually later
              continue;
            }
          }
        }
        
        // Assign members according to the distribution
        tableDistribution.forEach(distribution => {
          const tableInfo = distribution.tableInfo;
          const table = tableInfo.table;
          
          distribution.members.forEach(member => {
            if (assignedGuests.has(member.name)) return;
            
            // Add relationship info for validation
            const guestToAssign = {...member};
            
            // Set family relationship for subguests
            if (member !== group.mainGuest) {
              guestToAssign.mainGuestName = group.mainGuest.name;
            }
            
            console.log(`Assigning ${member.name} to ${tableInfo.name}`);
            table.guests.push({...guestToAssign, assigned: true});
            assignedGuests.add(member.name);
            table.availableSeats--;
          });
        });
        
        group.assigned = true;
      } else {
        console.warn(`Could not find table distribution for family of ${group.mainGuest.name}`);
      }
    }
  }
  
  /**
   * Assign remaining individual guests with comprehensive scoring
   */
  export function assignRemainingGuests(guests, tables, assignedGuests, settings, assignmentInfo) {
    if (guests.length === 0) return;
    
    // console.log(`Assigning ${guests.length} remaining individual guests`);
    
    // Sort guests by priority
    const sortedGuests = [...guests].sort((a, b) => {
      const aScore = calculateGuestPriorityScore(a, settings);
      const bScore = calculateGuestPriorityScore(b, settings);
      
      // If scores are equal, sort by hierarchy, then name for consistency
      if (aScore === bScore) {
        if (a.hierarchy && b.hierarchy) {
          if (a.hierarchy.includes('VIP') && !b.hierarchy.includes('VIP')) return -1;
          if (!a.hierarchy.includes('VIP') && b.hierarchy.includes('VIP')) return 1;
        }
        return a.name.localeCompare(b.name);
      }
      
      return bScore - aScore; // Higher score first
    });
    
    for (const guest of sortedGuests) {
      if (assignedGuests.has(guest.name)) continue;
      
      // Find the best table for this guest
      const candidateTables = Object.entries(tables)
        .filter(([_, table]) => table.availableSeats > 0)
        .map(([name, table]) => ({
          name,
          table,
          score: calculateTableScore(name, table, guest, settings)
        }))
        .sort((a, b) => b.score - a.score);
      
      if (candidateTables.length > 0) {
        // Assign to the best table
        const bestTable = candidateTables[0];
        bestTable.table.guests.push({...guest, assigned: true});
        assignedGuests.add(guest.name);
        bestTable.table.availableSeats--;
        
        // Track special cases for validation
        if (guest.hasDisability && settings.priorityWeights.disability > 0 && 
            !bestTable.name.includes('Accessibility')) {
          assignmentInfo.disabledGuestsNotInAccessibility.push(guest.name);
        }
        
        if (guest.hierarchy && guest.hierarchy.includes('VIP') && 
            settings.priorityWeights.hierarchy > 0 && 
            !bestTable.name.includes('VIP')) {
          assignmentInfo.vipsNotInVipTables.push(guest.name);
        }
        
        // console.log(`Assigned guest ${guest.name} to ${bestTable.name} (score: ${bestTable.score.toFixed(2)})`);
      } else {
        console.warn(`No available tables for guest ${guest.name}`);
        assignmentInfo.unassignedGuests.push(guest);
      }
    }
  }
  
  /**
   * Balance tables while respecting constraints
   */
  export function balanceTables(tables, assignedGuests, settings, assignmentInfo) {
    if (!settings.balanceTables) return;
    
    // console.log("Balancing tables...");
    
    // Calculate average number of guests per table
    const tableCount = Object.keys(tables).length;
    const totalAssigned = Array.from(assignedGuests).length;
    const targetAverage = totalAssigned / tableCount;
    
    // console.log(`Target average: ${targetAverage.toFixed(1)} guests per table`);
    
    // Find overloaded and underloaded tables
    const overloadedTables = Object.entries(tables)
      .filter(([_, table]) => table.guests.length > targetAverage + 1)
      .sort((a, b) => b[1].guests.length - a[1].guests.length);
    
    const underloadedTables = Object.entries(tables)
      .filter(([_, table]) => table.guests.length < targetAverage - 1 && table.availableSeats > 0)
      .sort((a, b) => a[1].guests.length - b[1].guests.length);
    
    // console.log(`Found ${overloadedTables.length} overloaded tables and ${underloadedTables.length} underloaded tables`);
    
    // Don't attempt balancing if no tables need it
    if (overloadedTables.length === 0 || underloadedTables.length === 0) {
      return;
    }
    
    let balancingCount = 0;
    const maxMoves = 10; // Limit number of balancing moves to avoid excessive shuffling
    
    // Try to move guests to balance tables
    for (const [overTableName, overTable] of overloadedTables) {
      if (balancingCount >= maxMoves) break;
      
      for (const [underTableName, underTable] of underloadedTables) {
        if (balancingCount >= maxMoves) break;
        if (underTable.availableSeats === 0) continue;
        
        // Find movable guests based on constraints
        const movableGuests = findMovableGuests(overTable, overTableName, underTableName, settings);
        
        if (movableGuests.length > 0) {
          // Find the best guest to move based on all priorities
          const guestToMove = findBestGuestToMove(movableGuests, overTableName, underTableName, settings);
          
          // Remove from overloaded table
          overTable.guests = overTable.guests.filter(g => g.name !== guestToMove.name);
          overTable.availableSeats++;
          
          // Add to underloaded table
          underTable.guests.push(guestToMove);
          underTable.availableSeats--;
          
          balancingCount++;
          // console.log(`Balanced tables by moving ${guestToMove.name} from ${overTableName} to ${underTableName}`);
          
          // Check if this table is now balanced
          if (overTable.guests.length <= targetAverage + 1 || underTable.availableSeats === 0) {
            break;
          }
        }
      }
    }
    
    // console.log(`Made ${balancingCount} moves to balance tables`);
  }
  
  /**
   * Create groups of guests who should be seated together
   */
  export function createFamilyGroups(guests) {
    return guests.map(guest => {
      const subGuests = guest.subGuests || [];
      const groupSize = 1 + subGuests.length;
      
      // Check if any member has special requirements
      const hasDisability = guest.hasDisability || subGuests.some(sg => sg.hasDisability);
      const needsPrioritySeating = guest.prioritySeating || subGuests.some(sg => sg.prioritySeating);
      const isVIP = guest.hierarchy && guest.hierarchy.includes('VIP');
      
      // Get family name for better identification
      const familyName = guest.name.split(' ').pop(); // Get last name
      
      return {
        mainGuest: guest,
        subGuests: subGuests,
        size: groupSize,
        hasDisability,
        needsPrioritySeating,
        isVIP,
        familyName,
        assigned: false
      };
    });
  }