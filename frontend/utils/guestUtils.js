// // /utils/guestUtils.js

// /**
//  * Convert nested guest structure to flat list of all guests
//  */
// export function flattenGuestList(guests) {
//     const flatList = [];
    
//     guests.forEach(guest => {
//       // Add main guest
//       const mainGuest = { ...guest, isMainGuest: true };
//       delete mainGuest.subGuests;
//       flatList.push(mainGuest);
      
//       // Add all subguests if they exist
//       if (guest.subGuests && guest.subGuests.length > 0) {
//         guest.subGuests.forEach(subGuest => {
//           flatList.push({
//             ...subGuest,
//             isMainGuest: false,
//             mainGuestName: guest.name
//           });
//         });
//       }
//     });
    
//     return flatList;
//   }
  
//   /**
//    * Calculate a comprehensive priority score for a guest
//    */
//   export function calculateGuestPriorityScore(guest, settings) {
//     const { priorityWeights } = settings;
//     let score = 0;
    
//     // Apply hierarchy weight proportionally
//     if (guest.hierarchy && priorityWeights.hierarchy > 0) {
//       if (guest.hierarchy.includes('VIP (Father)') || guest.hierarchy.includes('VIP (Mother)')) {
//         score += priorityWeights.hierarchy * 1.2; // Higher weight for parents
//       } else if (guest.hierarchy.includes('VIP')) {
//         score += priorityWeights.hierarchy;
//       } else if (guest.hierarchy.includes('Special Guest')) {
//         score += priorityWeights.hierarchy * 0.7; // Lower weight for special guests
//       }
//     }
    
//     // Apply other weights
//     if (guest.hasDisability && priorityWeights.disability > 0) {
//       score += priorityWeights.disability;
//     }
    
//     if (guest.prioritySeating && priorityWeights.prioritySeating > 0) {
//       score += priorityWeights.prioritySeating;
//     }
    
//     if (guest.rsvpStatus === 'Confirmed' && priorityWeights.rsvpStatus > 0) {
//       score += priorityWeights.rsvpStatus;
//     }
    
//     return score;
//   }
  
//   /**
//    * Calculate compatibility score for bride/groom side
//    */
//   export function calculateSideCompatibility(table, guestSide) {
//     if (!guestSide || !table.guests || table.guests.length === 0) return 1;
    
//     // Count sides
//     const sides = {};
//     table.guests.forEach(g => {
//       if (g.side) {
//         sides[g.side] = (sides[g.side] || 0) + 1;
//       }
//     });
    
//     const brideCount = sides['Bride'] || 0;
//     const groomCount = sides['Groom'] || 0;
    
//     // Higher score if more guests from the same side
//     if (guestSide === 'Bride') {
//       if (brideCount > groomCount) return 2;
//       if (brideCount < groomCount) return 0.5;
//     } else if (guestSide === 'Groom') {
//       if (groomCount > brideCount) return 2;
//       if (groomCount < brideCount) return 0.5;
//     }
    
//     return 1; // Neutral
//   }
  
//   /**
//    * Calculate compatibility score for food choice
//    */
//   export function calculateFoodCompatibility(table, guestFood) {
//     if (!guestFood || !table.guests || table.guests.length === 0) return 1;
    
//     // Count food choices
//     const foodChoices = {};
//     table.guests.forEach(g => {
//       if (g.foodChoice) {
//         foodChoices[g.foodChoice] = (foodChoices[g.foodChoice] || 0) + 1;
//       }
//     });
    
//     // Higher score if more guests have the same food choice
//     const sameChoiceCount = foodChoices[guestFood] || 0;
//     const totalGuests = table.guests.length;
    
//     if (sameChoiceCount > totalGuests / 2) return 1.5;
//     if (sameChoiceCount > 0) return 1.2;
    
//     return 1; // Neutral
//   }
  
//   /**
//    * Calculate compatibility score for attire
//    */
//   export function calculateAttireCompatibility(table, guestAttire) {
//     if (!guestAttire || !table.guests || table.guests.length === 0) return 1;
    
//     // Count attire types
//     const attireTypes = {};
//     table.guests.forEach(g => {
//       if (g.attire) {
//         attireTypes[g.attire] = (attireTypes[g.attire] || 0) + 1;
//       }
//     });
    
//     // Higher score if more guests have the same attire
//     const sameAttireCount = attireTypes[guestAttire] || 0;
//     const totalGuests = table.guests.length;
    
//     if (sameAttireCount > totalGuests / 2) return 1.5;
//     if (sameAttireCount > 0) return 1.2;
    
//     return 1; // Neutral
//   }
  
//   /**
//    * Calculate family compatibility score
//    */
//   export function calculateFamilyCompatibility(table, guest) {
//     if (!guest || !table.guests || table.guests.length === 0) return 0;
    
//     // Extract family name
//     const guestFamilyName = guest.name.split(' ').pop();
    
//     // Count family members at this table
//     let familyCount = 0;
//     table.guests.forEach(tableGuest => {
//       const tableGuestFamily = tableGuest.name.split(' ').pop();
//       if (tableGuestFamily === guestFamilyName) {
//         familyCount++;
//       }
      
//       // Also check mainGuestName relationships
//       if (guest.mainGuestName === tableGuest.name || tableGuest.mainGuestName === guest.name) {
//         familyCount += 2; // Extra weight for direct family relationships
//       }
//     });
    
//     return familyCount * 2; // Higher return to make family a stronger factor
//   }
  
//   /**
//    * Calculate table score for a guest based on settings and compatibility
//    */
//   export function calculateTableScore(tableName, table, guest, settings) {
//     const { priorityWeights } = settings;
//     let score = 0;
    
//     // VIP table match
//     if (guest.hierarchy && guest.hierarchy.includes('VIP') && tableName.includes('VIP')) {
//       score += priorityWeights.hierarchy;
//     }
    
//     // Accessibility match
//     if (guest.hasDisability && tableName.includes('Accessibility')) {
//       score += priorityWeights.disability;
//     }
    
//     // Table preference match
//     if (guest.tablePreference && tableName.includes(guest.tablePreference)) {
//       score += priorityWeights.tablePreference;
//     }
    
//     // Side compatibility
//     if (priorityWeights.side > 0 && guest.side) {
//       const sideScore = calculateSideCompatibility(table, guest.side);
//       score += sideScore * (priorityWeights.side / 5);
//     }
    
//     // Food choice compatibility
//     if (priorityWeights.foodChoice > 0 && guest.foodChoice) {
//       const foodScore = calculateFoodCompatibility(table, guest.foodChoice);
//       score += foodScore * (priorityWeights.foodChoice / 5);
//     }
    
//     // Attire compatibility
//     if (priorityWeights.attire > 0 && guest.attire) {
//       const attireScore = calculateAttireCompatibility(table, guest.attire);
//       score += attireScore * (priorityWeights.attire / 5);
//     }
    
//     // Family member compatibility
//     if (priorityWeights.familyGroup > 0) {
//       const familyScore = calculateFamilyCompatibility(table, guest);
//       score += familyScore * (priorityWeights.familyGroup / 5);
//     }
    
//     return score;
//   }
  
//   /**
//    * Find the best table distribution for a family that balances with other priorities
//    */
//   // export function findOptimalDistribution(group, tables, settings) {
//   //   const familySize = group.size;
//   //   const tableEntries = Object.entries(tables);
    
//   //   // If any single table can fit the entire family, find the best one
//   //   const largeEnoughTables = tableEntries
//   //     .filter(([_, table]) => table.availableSeats >= familySize)
//   //     .map(([name, table]) => {
//   //       // Calculate a score for each viable table
//   //       let score = 0;
        
//   //       // VIP table for VIP families
//   //       if (group.isVIP && settings.priorityWeights.hierarchy > 0 && name.includes('VIP')) {
//   //         score += settings.priorityWeights.hierarchy;
//   //       }
        
//   //       // Accessibility table for families with disabilities
//   //       if (group.hasDisability && settings.priorityWeights.disability > 0 && name.includes('Accessibility')) {
//   //         score += settings.priorityWeights.disability;
//   //       }
        
//   //       // Prefer tables with more available seats to avoid tight fits
//   //       score += Math.min(2, (table.availableSeats - familySize) / 2);
        
//   //       return { name, table, score };
//   //     })
//   //     .sort((a, b) => b.score - a.score);
    
//   //   if (largeEnoughTables.length > 0) {
//   //     return [{
//   //       tableInfo: largeEnoughTables[0],
//   //       members: [...group.subGuests, group.mainGuest]
//   //     }];
//   //   }
    
//   //   // If no single table can accommodate the family, find the optimal distribution
//   //   // Sort tables by available seats (descending) and other factors
//   //   const sortedTables = [...tableEntries]
//   //     .filter(([_, table]) => table.availableSeats > 0)
//   //     .map(([name, table]) => {
//   //       // Calculate score for partial table assignment
//   //       let score = 0;
        
//   //       // VIP table for VIP families
//   //       if (group.isVIP && settings.priorityWeights.hierarchy > 0 && name.includes('VIP')) {
//   //         score += settings.priorityWeights.hierarchy;
//   //       }
        
//   //       // Accessibility table for families with disabilities
//   //       if (group.hasDisability && settings.priorityWeights.disability > 0 && name.includes('Accessibility')) {
//   //         score += settings.priorityWeights.disability;
//   //       }
        
//   //       // Prefer tables with more available seats
//   //       score += table.availableSeats;
        
//   //       return { name, table, score };
//   //     })
//   //     .sort((a, b) => b.score - a.score);
    
//   //   // Create a distribution plan
//   //   const distribution = [];
//   //   const allMembers = [...group.subGuests, group.mainGuest];
//   //   let remainingMembers = [...allMembers];
    
//   //   // First, see if we can put the main guest with most family members
//   //   for (const tableInfo of sortedTables) {
//   //     if (remainingMembers.length === 0) break;
      
//   //     // How many members can fit at this table
//   //     const spaceAvailable = tableInfo.table.availableSeats;
      
//   //     // If this is the first table, ensure main guest is included
//   //     if (distribution.length === 0) {
//   //       const membersToAssign = [group.mainGuest];
//   //       const subguestsToAssign = remainingMembers
//   //         .filter(m => m !== group.mainGuest)
//   //         .slice(0, spaceAvailable - 1);
        
//   //       membersToAssign.push(...subguestsToAssign);
        
//   //       // Update remaining members
//   //       remainingMembers = remainingMembers.filter(
//   //         m => !membersToAssign.includes(m)
//   //       );
        
//   //       distribution.push({
//   //         tableInfo,
//   //         members: membersToAssign
//   //       });
//   //     } else {
//   //       // For subsequent tables, just add as many as will fit
//   //       const membersToAssign = remainingMembers.slice(0, spaceAvailable);
//   //       remainingMembers = remainingMembers.slice(spaceAvailable);
        
//   //       distribution.push({
//   //         tableInfo,
//   //         members: membersToAssign
//   //       });
//   //     }
      
//   //     // If all members assigned, break
//   //     if (remainingMembers.length === 0) break;
//   //   }
    
//   //   return distribution;
//   // }
  
//   // /**
//   //  * Find guests who can be moved based on constraints
//   //  */
//   // export function findMovableGuests(table, tableName, targetTableName, settings) {
//   //   return table.guests.filter(guest => {
//   //     // Don't move VIPs from VIP tables to non-VIP tables if hierarchy matters
//   //     if (guest.hierarchy && guest.hierarchy.includes('VIP') && 
//   //         tableName.includes('VIP') && 
//   //         !targetTableName.includes('VIP') && 
//   //         settings.priorityWeights.hierarchy > 0) {
//   //       return false;
//   //     }
      
//   //     // Don't move guests with disabilities from accessibility tables if disability matters
//   //     if (guest.hasDisability && 
//   //         tableName.includes('Accessibility') && 
//   //         !targetTableName.includes('Accessibility') && 
//   //         settings.priorityWeights.disability > 0) {
//   //       return false;
//   //     }
      
//   //     // Don't break families if family grouping matters
//   //     if (settings.keepFamiliesTogether && settings.priorityWeights.familyGroup > 0) {
//   //       // Check if any family members would remain at this table
//   //       const hasFamily = table.guests.some(g => 
//   //         (g.name !== guest.name) && 
//   //         ((g.mainGuestName === guest.name) || 
//   //          (guest.mainGuestName === g.name) ||
//   //          (g.name.split(' ').pop() === guest.name.split(' ').pop()))
//   //       );
        
//   //       if (hasFamily) return false;
//   //     }
      
//   //     return true;
//   //   });
//   // }
  
//   // /**
//   //  * Find the best guest to move for balancing based on priorities
//   //  */
//   // export function findBestGuestToMove(guests, fromTable, toTable, settings) {
//   //   // Calculate move costs based on priorities
//   //   const scoredGuests = guests.map(guest => {
//   //     // Lower score = better to move
//   //     let score = 0;
      
//   //     // Consider hierarchy
//   //     if (settings.priorityWeights.hierarchy > 0 && guest.hierarchy) {
//   //       if (guest.hierarchy.includes('VIP')) {
//   //         score += settings.priorityWeights.hierarchy;
//   //       } else if (guest.hierarchy.includes('Special Guest')) {
//   //         score += settings.priorityWeights.hierarchy * 0.7;
//   //       }
//   //     }
      
//   //     // Consider disability
//   //     if (settings.priorityWeights.disability > 0 && guest.hasDisability) {
//   //       score += settings.priorityWeights.disability;
//   //     }
      
//   //     // Consider priority seating
//   //     if (settings.priorityWeights.prioritySeating > 0 && guest.prioritySeating) {
//   //       score += settings.priorityWeights.prioritySeating;
//   //     }
      
//   //     // Consider RSVP status
//   //     if (settings.priorityWeights.rsvpStatus > 0 && guest.rsvpStatus === 'Confirmed') {
//   //       score += settings.priorityWeights.rsvpStatus * 0.5;
//   //     }
      
//   //     return { guest, score };
//   //   });
    
//   //   // Sort by score (lower is better to move)
//   //   scoredGuests.sort((a, b) => a.score - b.score);
    
//   //   return scoredGuests[0].guest;
//   // }

//   // ========== MODIFICATION 1: Enhanced findOptimalDistribution ==========
// // This fixes the allowSplitFamilies implementation

// export function findOptimalDistribution(group, tables, settings) {
//   const familySize = group.size;
//   const tableEntries = Object.entries(tables);
  
//   // NEW CODE: Enhanced logging for debugging
//   console.log(`Finding distribution for family of ${group.mainGuest.name} (size: ${familySize})`, {
//     keepFamiliesTogether: settings.keepFamiliesTogether,
//     allowSplitFamilies: settings.allowSplitFamilies
//   });
  
//   // If any single table can fit the entire family, find the best one
//   const largeEnoughTables = tableEntries
//     .filter(([_, table]) => table.availableSeats >= familySize)
//     .map(([name, table]) => {
//       // Calculate a score for each viable table
//       let score = 0;
      
//       // VIP table for VIP families
//       if (group.isVIP && settings.priorityWeights.hierarchy > 0 && name.includes('VIP')) {
//         score += settings.priorityWeights.hierarchy;
//       }
      
//       // Accessibility table for families with disabilities
//       if (group.hasDisability && settings.priorityWeights.disability > 0 && name.includes('Accessibility')) {
//         score += settings.priorityWeights.disability;
//       }
      
//       // Prefer tables with more available seats to avoid tight fits
//       score += Math.min(2, (table.availableSeats - familySize) / 2);
      
//       return { name, table, score };
//     })
//     .sort((a, b) => b.score - a.score);
  
//   if (largeEnoughTables.length > 0) {
//     console.log(`Found table ${largeEnoughTables[0].name} that can fit the entire family`);
//     return [{
//       tableInfo: largeEnoughTables[0],
//       members: [group.mainGuest, ...group.subGuests]
//     }];
//   }
  
//   // NEW CODE: Check if we're allowed to split families
//   if (settings.keepFamiliesTogether && !settings.allowSplitFamilies) {
//     console.log(`Cannot split family and no single table can accommodate all members`);
//     return []; // Return empty array to indicate we couldn't assign this family
//   }
  
//   // Existing code for finding optimal distribution when splitting is allowed
//   // Sort tables by available seats (descending) and other factors
//   const sortedTables = [...tableEntries]
//     .filter(([_, table]) => table.availableSeats > 0)
//     .map(([name, table]) => {
//       // Calculate score for partial table assignment
//       let score = 0;
      
//       // VIP table for VIP families
//       if (group.isVIP && settings.priorityWeights.hierarchy > 0 && name.includes('VIP')) {
//         score += settings.priorityWeights.hierarchy;
//       }
      
//       // Accessibility table for families with disabilities
//       if (group.hasDisability && settings.priorityWeights.disability > 0 && name.includes('Accessibility')) {
//         score += settings.priorityWeights.disability;
//       }
      
//       // Prefer tables with more available seats
//       score += table.availableSeats;
      
//       return { name, table, score };
//     })
//     .sort((a, b) => b.score - a.score);
  
//   // Create a distribution plan
//   const distribution = [];
//   const allMembers = [group.mainGuest, ...group.subGuests];
//   let remainingMembers = [...allMembers];
  
//   // First, see if we can put the main guest with most family members
//   for (const tableInfo of sortedTables) {
//     if (remainingMembers.length === 0) break;
    
//     // How many members can fit at this table
//     const spaceAvailable = tableInfo.table.availableSeats;
    
//     // If this is the first table, ensure main guest is included
//     if (distribution.length === 0) {
//       const membersToAssign = [group.mainGuest];
//       const subguestsToAssign = remainingMembers
//         .filter(m => m !== group.mainGuest)
//         .slice(0, spaceAvailable - 1);
      
//       membersToAssign.push(...subguestsToAssign);
      
//       // Update remaining members
//       remainingMembers = remainingMembers.filter(
//         m => !membersToAssign.includes(m)
//       );
      
//       distribution.push({
//         tableInfo,
//         members: membersToAssign
//       });
//     } else {
//       // For subsequent tables, just add as many as will fit
//       const membersToAssign = remainingMembers.slice(0, spaceAvailable);
//       remainingMembers = remainingMembers.slice(spaceAvailable);
      
//       distribution.push({
//         tableInfo,
//         members: membersToAssign
//       });
//     }
    
//     // If all members assigned, break
//     if (remainingMembers.length === 0) break;
//   }
  
//   // If we couldn't assign all members but splitting is preferred over not seating them
//   if (remainingMembers.length > 0) {
//     console.log(`Warning: Could not assign all members of family ${group.mainGuest.name}`);
//     // Return what we have so far if we at least placed the main guest
//     if (distribution.length > 0) {
//       return distribution;
//     }
//     return []; // Otherwise return empty to indicate we couldn't make a workable assignment
//   }
  
//   console.log(`Family ${group.mainGuest.name} distributed across ${distribution.length} tables`);
//   return distribution;
// }

// // ========== MODIFICATION 2: Enhanced findMovableGuests ==========
// // This fixes the strictHierarchySeparation implementation

// export function findMovableGuests(table, tableName, targetTableName, settings) {
//   // NEW CODE: Enhanced logging
//   console.log(`Finding movable guests from ${tableName} to ${targetTableName} with settings:`, {
//     strictHierarchySeparation: settings.strictHierarchySeparation,
//     keepFamiliesTogether: settings.keepFamiliesTogether
//   });
  
//   return table.guests.filter(guest => {
//     // NEW CODE: Implement strictHierarchySeparation
//     if (settings.strictHierarchySeparation) {
//       // Never move VIPs to non-VIP tables
//       if (guest.hierarchy && 
//           (guest.hierarchy.includes('VIP') || guest.hierarchy === 'VIP') && 
//           tableName.includes('VIP') && 
//           !targetTableName.includes('VIP')) {
//         return false;
//       }
      
//       // Never move non-VIPs to VIP tables
//       if ((!guest.hierarchy || 
//            (!guest.hierarchy.includes('VIP') && guest.hierarchy !== 'VIP')) && 
//           !tableName.includes('VIP') && 
//           targetTableName.includes('VIP')) {
//         return false;
//       }
//     } else {
//       // Even without strict separation, honor hierarchy if it matters
//       if (guest.hierarchy && guest.hierarchy.includes('VIP') && 
//           tableName.includes('VIP') && 
//           !targetTableName.includes('VIP') && 
//           settings.priorityWeights.hierarchy > 0) {
//         return false;
//       }
//     }
    
//     // Don't move guests with disabilities from accessibility tables if disability matters
//     if (guest.hasDisability && 
//         tableName.includes('Accessibility') && 
//         !targetTableName.includes('Accessibility') && 
//         settings.priorityWeights.disability > 0) {
//       return false;
//     }
    
//     // ENHANCED CODE: More robust family protection
//     if (settings.keepFamiliesTogether) {
//       // Check if any family members would remain at this table
//       const hasFamily = table.guests.some(g => 
//         (g.name !== guest.name) && 
//         (
//           // Direct family relationships
//           (g.mainGuestName === guest.name) || 
//           (guest.mainGuestName === g.name) ||
//           // Same family name
//           (g.name.split(' ').pop() === guest.name.split(' ').pop()) ||
//           // Indirect relationships (members of same family)
//           (g.mainGuestName && guest.mainGuestName && g.mainGuestName === guest.mainGuestName)
//         )
//       );
      
//       if (hasFamily) {
//         console.log(`Cannot move ${guest.name} as family members would remain at table ${tableName}`);
//         return false;
//       }
//     }
    
//     return true;
//   });
// }

// // ========== MODIFICATION 3: Enhanced findBestGuestToMove ==========
// // This improves the priority scoring for hierarchy and family considerations

// export function findBestGuestToMove(guests, fromTable, toTable, settings) {
//   // Calculate move costs based on priorities
//   const scoredGuests = guests.map(guest => {
//     // Lower score = better to move
//     let score = 0;
    
//     // NEW CODE: Enhanced hierarchy consideration with strictHierarchySeparation
//     if (guest.hierarchy) {
//       if (guest.hierarchy.includes('VIP') || guest.hierarchy === 'VIP') {
//         // Base penalty for moving VIPs
//         score += settings.priorityWeights.hierarchy;
        
//         // Extra penalty when strictHierarchySeparation is true
//         if (settings.strictHierarchySeparation) {
//           score += settings.priorityWeights.hierarchy * 2;
//         }
//       } else if (guest.hierarchy.includes('Special Guest')) {
//         score += settings.priorityWeights.hierarchy * 0.7;
//       }
//     }
    
//     // Consider disability
//     if (settings.priorityWeights.disability > 0 && guest.hasDisability) {
//       score += settings.priorityWeights.disability;
//     }
    
//     // Consider priority seating
//     if (settings.priorityWeights.prioritySeating > 0 && guest.prioritySeating) {
//       score += settings.priorityWeights.prioritySeating;
//     }
    
//     // NEW CODE: Enhanced family consideration
//     if (settings.priorityWeights.familyGroup > 0) {
//       // Base family consideration
//       if (guest.mainGuestName || guest.isMainGuest) {
//         score += settings.priorityWeights.familyGroup * 0.5;
//       }
      
//       // Extra penalty when keepFamiliesTogether is true
//       if (settings.keepFamiliesTogether) {
//         if (guest.mainGuestName || guest.isMainGuest) {
//           score += settings.priorityWeights.familyGroup;
//         }
//       }
//     }
    
//     // Consider RSVP status
//     if (settings.priorityWeights.rsvpStatus > 0 && guest.rsvpStatus === 'Confirmed') {
//       score += settings.priorityWeights.rsvpStatus * 0.5;
//     }
    
//     return { guest, score };
//   });
  
//   // Sort by score (lower is better to move)
//   scoredGuests.sort((a, b) => a.score - b.score);
  
//   // Log the chosen guest and their score
//   if (scoredGuests.length > 0) {
//     console.log(`Best guest to move: ${scoredGuests[0].guest.name} (score: ${scoredGuests[0].score})`);
//   }
  
//   return scoredGuests[0].guest;
// }

// // ========== MODIFICATION 4: Update to assignFamilyGroups function ==========
// // This completes the integration with the updated findOptimalDistribution

// export function assignFamilyGroups(groups, tables, assignedGuests, settings, assignmentInfo) {
//   // Enhanced logging
//   console.log(`Assigning ${groups.length} family groups with settings:`, {
//     familyPriority: settings.priorityWeights.familyGroup,
//     keepFamiliesTogether: settings.keepFamiliesTogether,
//     allowSplitFamilies: settings.allowSplitFamilies
//   });
  
//   // Sort groups by priority (existing code unchanged)
//   const sortedGroups = [...groups].sort((a, b) => {
//     let aScore = 0;
//     let bScore = 0;
    
//     // Size is important for family grouping
//     if (settings.priorityWeights.familyGroup > 0) {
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
//       console.log(`${alreadyAssignedMembers.length} members of family ${group.mainGuest.name} already assigned`);
//     }
    
//     // Try to keep as much of the family together as possible
//     const tableDistribution = findOptimalDistribution(group, tables, settings);
    
//     // If we found a distribution
//     if (tableDistribution.length > 0) {
//       console.log(`Family ${group.mainGuest.name} will be distributed across ${tableDistribution.length} tables`);
      
//       // Handle split families
//       if (tableDistribution.length > 1) {
//         // Family will be split
//         if (settings.keepFamiliesTogether) {
//           // Record that this family was split
//           assignmentInfo.splitFamilies.add(group.mainGuest.name);
          
//           console.log(`Family of ${group.mainGuest.name} will be split across tables`);
//         }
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
          
//           console.log(`Assigning ${member.name} to ${tableInfo.name}`);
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

// // ========== MODIFICATION 5: Enhanced Validation ==========
// // Add to your existing validation function

// export function enhanceValidation(validation, tables, settings, assignmentInfo) {
//   // Check for issues with the strict hierarchy separation
//   if (settings.strictHierarchySeparation) {
//     const hierarchyWarnings = [];
    
//     // Check each table
//     Object.entries(tables).forEach(([tableName, table]) => {
//       if (tableName.includes('VIP')) {
//         // Find non-VIP guests at VIP tables
//         const nonVipGuests = table.guests.filter(g => 
//           !g.hierarchy || 
//           (!g.hierarchy.includes('VIP') && g.hierarchy !== 'VIP')
//         );
        
//         if (nonVipGuests.length > 0) {
//           hierarchyWarnings.push({
//             type: 'hierarchy_separation',
//             severity: 'warning',
//             message: `${nonVipGuests.length} non-VIP guests are seated at VIP table "${tableName}"`,
//             details: nonVipGuests.map(g => g.name)
//           });
//         }
//       } else {
//         // Find VIP guests at non-VIP tables
//         const vipGuests = table.guests.filter(g => 
//           g.hierarchy && (g.hierarchy.includes('VIP') || g.hierarchy === 'VIP')
//         );
        
//         if (vipGuests.length > 0) {
//           hierarchyWarnings.push({
//             type: 'hierarchy_separation',
//             severity: 'warning',
//             message: `${vipGuests.length} VIP guests are seated at non-VIP table "${tableName}"`,
//             details: vipGuests.map(g => g.name)
//           });
//         }
//       }
//     });
    
//     // Add warnings to the validation result
//     if (hierarchyWarnings.length > 0) {
//       if (!validation.warnings) validation.warnings = [];
//       validation.warnings.push(...hierarchyWarnings);
//     }
//   }
  
//   // Check for family splitting when not allowed
//   if (settings.keepFamiliesTogether && !settings.allowSplitFamilies && assignmentInfo.splitFamilies.size > 0) {
//     const familyWarnings = [];
    
//     assignmentInfo.splitFamilies.forEach(familyName => {
//       familyWarnings.push({
//         type: 'family_split',
//         severity: 'error', // This is an error since it violates a hard constraint
//         message: `Family of ${familyName} is split across tables despite settings prohibiting it`,
//         details: [`Check seating for all members of the ${familyName} family`]
//       });
//     });
    
//     // Add warnings to the validation result
//     if (familyWarnings.length > 0) {
//       if (!validation.warnings) validation.warnings = [];
//       validation.warnings.push(...familyWarnings);
//     }
//   }
  
//   return validation;
// }
// /utils/guestUtils.js

/**
 * Convert nested guest structure to flat list of all guests
 */
// export function flattenGuestList(guests) {
//   const flatList = [];
  
//   guests.forEach(guest => {
//     // Add main guest
//     const mainGuest = { ...guest, isMainGuest: true };
//     delete mainGuest.subGuests;
//     flatList.push(mainGuest);
    
//     // Add all subguests if they exist
//     if (guest.subGuests && guest.subGuests.length > 0) {
//       guest.subGuests.forEach(subGuest => {
//         flatList.push({
//           ...subGuest,
//           isMainGuest: false,
//           mainGuestName: guest.name
//         });
//       });
//     }
//   });
  
//   return flatList;
// }

/**
 * Calculate a comprehensive priority score for a guest
 */
export function calculateGuestPriorityScore(guest, settings) {
  const { priorityWeights } = settings;
  let score = 0;
  
  // Apply hierarchy weight proportionally
  if (guest.hierarchy && priorityWeights.hierarchy > 0) {
    if (guest.hierarchy.includes('VIP (Father)') || guest.hierarchy.includes('VIP (Mother)')) {
      score += priorityWeights.hierarchy * 1.2; // Higher weight for parents
    } else if (guest.hierarchy.includes('VIP')) {
      score += priorityWeights.hierarchy;
    } else if (guest.hierarchy.includes('Special Guest')) {
      score += priorityWeights.hierarchy * 0.7; // Lower weight for special guests
    }
  }
  
  // Apply other weights
  if (guest.hasDisability && priorityWeights.disability > 0) {
    score += priorityWeights.disability;
  }
  
  if (guest.prioritySeating && priorityWeights.prioritySeating > 0) {
    score += priorityWeights.prioritySeating;
  }
  
  if (guest.rsvpStatus === 'Confirmed' && priorityWeights.rsvpStatus > 0) {
    score += priorityWeights.rsvpStatus;
  }
  
  return score;
}

/**
 * Calculate compatibility score for bride/groom side
 */
export function calculateSideCompatibility(table, guestSide) {
  if (!guestSide || !table.guests || table.guests.length === 0) return 1;
  
  // Count sides
  const sides = {};
  table.guests.forEach(g => {
    if (g.side) {
      sides[g.side] = (sides[g.side] || 0) + 1;
    }
  });
  
  const brideCount = sides['Bride'] || 0;
  const groomCount = sides['Groom'] || 0;
  
  // Higher score if more guests from the same side
  if (guestSide === 'Bride') {
    if (brideCount > groomCount) return 2;
    if (brideCount < groomCount) return 0.5;
  } else if (guestSide === 'Groom') {
    if (groomCount > brideCount) return 2;
    if (groomCount < brideCount) return 0.5;
  }
  
  return 1; // Neutral
}

/**
 * Calculate compatibility score for food choice
 */
export function calculateFoodCompatibility(table, guestFood) {
  if (!guestFood || !table.guests || table.guests.length === 0) return 1;
  
  // Count food choices
  const foodChoices = {};
  table.guests.forEach(g => {
    if (g.foodChoice) {
      foodChoices[g.foodChoice] = (foodChoices[g.foodChoice] || 0) + 1;
    }
  });
  
  // Higher score if more guests have the same food choice
  const sameChoiceCount = foodChoices[guestFood] || 0;
  const totalGuests = table.guests.length;
  
  if (sameChoiceCount > totalGuests / 2) return 1.5;
  if (sameChoiceCount > 0) return 1.2;
  
  return 1; // Neutral
}

/**
 * Calculate compatibility score for attire
 */
export function calculateAttireCompatibility(table, guestAttire) {
  if (!guestAttire || !table.guests || table.guests.length === 0) return 1;
  
  // Count attire types
  const attireTypes = {};
  table.guests.forEach(g => {
    if (g.attire) {
      attireTypes[g.attire] = (attireTypes[g.attire] || 0) + 1;
    }
  });
  
  // Higher score if more guests have the same attire
  const sameAttireCount = attireTypes[guestAttire] || 0;
  const totalGuests = table.guests.length;
  
  if (sameAttireCount > totalGuests / 2) return 1.5;
  if (sameAttireCount > 0) return 1.2;
  
  return 1; // Neutral
}

/**
 * Calculate family compatibility score
 */
export function calculateFamilyCompatibility(table, guest) {
  if (!guest || !table.guests || table.guests.length === 0) return 0;
  
  // Extract family name
  const guestFamilyName = guest.name.split(' ').pop();
  
  // Count family members at this table
  let familyCount = 0;
  table.guests.forEach(tableGuest => {
    const tableGuestFamily = tableGuest.name.split(' ').pop();
    if (tableGuestFamily === guestFamilyName) {
      familyCount++;
    }
    
    // Also check mainGuestName relationships
    if (guest.mainGuestName === tableGuest.name || tableGuest.mainGuestName === guest.name) {
      familyCount += 2; // Extra weight for direct family relationships
    }
  });
  
  return familyCount * 2; // Higher return to make family a stronger factor
}

/**
 * Calculate table score for a guest based on settings and compatibility
 */
export function calculateTableScore(tableName, table, guest, settings) {
  const { priorityWeights } = settings;
  let score = 0;
  
  // VIP table match
  if (guest.hierarchy && guest.hierarchy.includes('VIP') && tableName.includes('VIP')) {
    score += priorityWeights.hierarchy;
  }
  
  // Accessibility match
  if (guest.hasDisability && tableName.includes('Accessibility')) {
    score += priorityWeights.disability;
  }
  
  // Table preference match
  if (guest.tablePreference && tableName.includes(guest.tablePreference)) {
    score += priorityWeights.tablePreference;
  }
  
  // Side compatibility
  if (priorityWeights.side > 0 && guest.side) {
    const sideScore = calculateSideCompatibility(table, guest.side);
    score += sideScore * (priorityWeights.side / 5);
  }
  
  // Food choice compatibility
  if (priorityWeights.foodChoice > 0 && guest.foodChoice) {
    const foodScore = calculateFoodCompatibility(table, guest.foodChoice);
    score += foodScore * (priorityWeights.foodChoice / 5);
  }
  
  // Attire compatibility
  if (priorityWeights.attire > 0 && guest.attire) {
    const attireScore = calculateAttireCompatibility(table, guest.attire);
    score += attireScore * (priorityWeights.attire / 5);
  }
  
  // Family member compatibility
  if (priorityWeights.familyGroup > 0) {
    const familyScore = calculateFamilyCompatibility(table, guest);
    score += familyScore * (priorityWeights.familyGroup / 5);
  }
  
  return score;
}

/**
 * Find the best table distribution for a family that balances with other priorities
 * ENHANCED: Now respects allowSplitFamilies and keepFamiliesTogether settings
 */
export function findOptimalDistribution(group, tables, settings) {
  const familySize = group.size;
  const tableEntries = Object.entries(tables);
  
  // Enhanced logging for debugging
  console.log(`Finding distribution for family of ${group.mainGuest.name} (size: ${familySize})`, {
    keepFamiliesTogether: settings.keepFamiliesTogether,
    allowSplitFamilies: settings.allowSplitFamilies
  });
  
  // If any single table can fit the entire family, find the best one
  const largeEnoughTables = tableEntries
    .filter(([_, table]) => table.availableSeats >= familySize)
    .map(([name, table]) => {
      // Calculate a score for each viable table
      let score = 0;
      
      // VIP table for VIP families
      if (group.isVIP && settings.priorityWeights.hierarchy > 0 && name.includes('VIP')) {
        score += settings.priorityWeights.hierarchy;
      }
      
      // Accessibility table for families with disabilities
      if (group.hasDisability && settings.priorityWeights.disability > 0 && name.includes('Accessibility')) {
        score += settings.priorityWeights.disability;
      }
      
      // Prefer tables with more available seats to avoid tight fits
      score += Math.min(2, (table.availableSeats - familySize) / 2);
      
      return { name, table, score };
    })
    .sort((a, b) => b.score - a.score);
  
  if (largeEnoughTables.length > 0) {
    console.log(`Found table ${largeEnoughTables[0].name} that can fit the entire family`);
    return [{
      tableInfo: largeEnoughTables[0],
      members: [group.mainGuest, ...group.subGuests]
    }];
  }
  
  // NEW CODE: Check if we're allowed to split families
  if (settings.keepFamiliesTogether && !settings.allowSplitFamilies) {
    console.log(`Cannot split family and no single table can accommodate all members`);
    return []; // Return empty array to indicate we couldn't assign this family
  }
  
  // If no single table can accommodate the family, find the optimal distribution
  // Sort tables by available seats (descending) and other factors
  const sortedTables = [...tableEntries]
    .filter(([_, table]) => table.availableSeats > 0)
    .map(([name, table]) => {
      // Calculate score for partial table assignment
      let score = 0;
      
      // VIP table for VIP families
      if (group.isVIP && settings.priorityWeights.hierarchy > 0 && name.includes('VIP')) {
        score += settings.priorityWeights.hierarchy;
      }
      
      // Accessibility table for families with disabilities
      if (group.hasDisability && settings.priorityWeights.disability > 0 && name.includes('Accessibility')) {
        score += settings.priorityWeights.disability;
      }
      
      // Prefer tables with more available seats
      score += table.availableSeats;
      
      return { name, table, score };
    })
    .sort((a, b) => b.score - a.score);
  
  // Create a distribution plan
  const distribution = [];
  const allMembers = [group.mainGuest, ...group.subGuests];
  let remainingMembers = [...allMembers];
  
  // First, see if we can put the main guest with most family members
  for (const tableInfo of sortedTables) {
    if (remainingMembers.length === 0) break;
    
    // How many members can fit at this table
    const spaceAvailable = tableInfo.table.availableSeats;
    
    // If this is the first table, ensure main guest is included
    if (distribution.length === 0) {
      const membersToAssign = [group.mainGuest];
      const subguestsToAssign = remainingMembers
        .filter(m => m !== group.mainGuest)
        .slice(0, spaceAvailable - 1);
      
      membersToAssign.push(...subguestsToAssign);
      
      // Update remaining members
      remainingMembers = remainingMembers.filter(
        m => !membersToAssign.includes(m)
      );
      
      distribution.push({
        tableInfo,
        members: membersToAssign
      });
    } else {
      // For subsequent tables, just add as many as will fit
      const membersToAssign = remainingMembers.slice(0, spaceAvailable);
      remainingMembers = remainingMembers.slice(spaceAvailable);
      
      distribution.push({
        tableInfo,
        members: membersToAssign
      });
    }
    
    // If all members assigned, break
    if (remainingMembers.length === 0) break;
  }
  
  // If we couldn't assign all members but splitting is preferred over not seating them
  if (remainingMembers.length > 0) {
    console.log(`Warning: Could not assign all members of family ${group.mainGuest.name}`);
    // Return what we have so far if we at least placed the main guest
    if (distribution.length > 0) {
      return distribution;
    }
    return []; // Otherwise return empty to indicate we couldn't make a workable assignment
  }
  
  console.log(`Family ${group.mainGuest.name} distributed across ${distribution.length} tables`);
  return distribution;
}

/**
 * Find guests who can be moved based on constraints
 * ENHANCED: Now respects strictHierarchySeparation and has improved family protection
 */
export function findMovableGuests(table, tableName, targetTableName, settings) {
  // Enhanced logging
  console.log(`Finding movable guests from ${tableName} to ${targetTableName} with settings:`, {
    strictHierarchySeparation: settings.strictHierarchySeparation,
    keepFamiliesTogether: settings.keepFamiliesTogether
  });
  
  return table.guests.filter(guest => {
    // NEW CODE: Implement strictHierarchySeparation
    if (settings.strictHierarchySeparation) {
      // Never move VIPs to non-VIP tables
      if (guest.hierarchy && 
          (guest.hierarchy.includes('VIP') || guest.hierarchy === 'VIP') && 
          tableName.includes('VIP') && 
          !targetTableName.includes('VIP')) {
        return false;
      }
      
      // Never move non-VIPs to VIP tables
      if ((!guest.hierarchy || 
           (!guest.hierarchy.includes('VIP') && guest.hierarchy !== 'VIP')) && 
          !tableName.includes('VIP') && 
          targetTableName.includes('VIP')) {
        return false;
      }
    } else {
      // Even without strict separation, honor hierarchy if it matters
      if (guest.hierarchy && guest.hierarchy.includes('VIP') && 
          tableName.includes('VIP') && 
          !targetTableName.includes('VIP') && 
          settings.priorityWeights.hierarchy > 0) {
        return false;
      }
    }
    
    // Don't move guests with disabilities from accessibility tables if disability matters
    if (guest.hasDisability && 
        tableName.includes('Accessibility') && 
        !targetTableName.includes('Accessibility') && 
        settings.priorityWeights.disability > 0) {
      return false;
    }
    
    // ENHANCED CODE: More robust family protection
    if (settings.keepFamiliesTogether) {
      // Check if any family members would remain at this table
      const hasFamily = table.guests.some(g => 
        (g.name !== guest.name) && 
        (
          // Direct family relationships
          (g.mainGuestName === guest.name) || 
          (guest.mainGuestName === g.name) ||
          // Same family name
          (g.name.split(' ').pop() === guest.name.split(' ').pop()) ||
          // Indirect relationships (members of same family)
          (g.mainGuestName && guest.mainGuestName && g.mainGuestName === guest.mainGuestName)
        )
      );
      
      if (hasFamily) {
        console.log(`Cannot move ${guest.name} as family members would remain at table ${tableName}`);
        return false;
      }
    }
    
    return true;
  });
}

/**
 * Find the best guest to move for balancing based on priorities
 * ENHANCED: Improved scoring for hierarchy and family considerations
 */
export function findBestGuestToMove(guests, fromTable, toTable, settings) {
  // Calculate move costs based on priorities
  const scoredGuests = guests.map(guest => {
    // Lower score = better to move
    let score = 0;
    
    // ENHANCED: Improved hierarchy consideration with strictHierarchySeparation
    if (guest.hierarchy) {
      if (guest.hierarchy.includes('VIP') || guest.hierarchy === 'VIP') {
        // Base penalty for moving VIPs
        score += settings.priorityWeights.hierarchy;
        
        // Extra penalty when strictHierarchySeparation is true
        if (settings.strictHierarchySeparation) {
          score += settings.priorityWeights.hierarchy * 2;
        }
      } else if (guest.hierarchy.includes('Special Guest')) {
        score += settings.priorityWeights.hierarchy * 0.7;
      }
    }
    
    // Consider disability
    if (settings.priorityWeights.disability > 0 && guest.hasDisability) {
      score += settings.priorityWeights.disability;
    }
    
    // Consider priority seating
    if (settings.priorityWeights.prioritySeating > 0 && guest.prioritySeating) {
      score += settings.priorityWeights.prioritySeating;
    }
    
    // ENHANCED: Improved family consideration
    if (settings.priorityWeights.familyGroup > 0) {
      // Base family consideration
      if (guest.mainGuestName || guest.isMainGuest) {
        score += settings.priorityWeights.familyGroup * 0.5;
      }
      
      // Extra penalty when keepFamiliesTogether is true
      if (settings.keepFamiliesTogether) {
        if (guest.mainGuestName || guest.isMainGuest) {
          score += settings.priorityWeights.familyGroup;
        }
      }
    }
    
    // Consider RSVP status
    if (settings.priorityWeights.rsvpStatus > 0 && guest.rsvpStatus === 'Confirmed') {
      score += settings.priorityWeights.rsvpStatus * 0.5;
    }
    
    return { guest, score };
  });
  
  // Sort by score (lower is better to move)
  scoredGuests.sort((a, b) => a.score - b.score);
  
  // Log the chosen guest and their score
  if (scoredGuests.length > 0) {
    console.log(`Best guest to move: ${scoredGuests[0].guest.name} (score: ${scoredGuests[0].score})`);
  }
  
  return scoredGuests[0].guest;
}

export function generateOptimalTables(guests, options = {}) {
  console.log('🏁 Generating optimal table configuration');
  
  // Default options
  const tableOptions = {
    defaultCapacity: options.defaultCapacity || 8,
    maxCapacity: options.maxCapacity || 12,
    minCapacity: options.minCapacity || 4,
    vipTableCapacity: options.vipTableCapacity || 6,
    accessibilityTableCapacity: options.accessibilityTableCapacity || 6,
    standardTableCapacity: options.standardTableCapacity || 8,
    extraCapacityBuffer: options.extraCapacityBuffer || 10, // Percentage of extra capacity
    tableTypes: options.tableTypes || ['VIP', 'Accessibility', 'Standard'],
    ...options
  };
  
  console.log('⚙️ Table configuration options:', tableOptions);
  
  // Flatten the guest list to count all guests including subguests
  const flattenedGuests = flattenGuestList(guests);
  
  // Analyze guest needs
  const guestAnalysis = analyzeGuestNeeds(flattenedGuests);
  console.log('📊 Guest analysis results:', guestAnalysis);
  
  // Generate tables based on guest needs
  const tables = createTableConfiguration(guestAnalysis, tableOptions);
  console.log(`🪑 Created ${Object.keys(tables).length} tables`);
  
  return tables;
}

/**
 * Analyze guest list to determine needs for different table types
 */
function analyzeGuestNeeds(guests) {
  // Count total guests
  const totalGuests = guests.length;
  
  // Count VIPs
  const vipGuests = guests.filter(g => 
    g.hierarchy && (g.hierarchy.includes('VIP') || g.hierarchy === 'VIP')
  ).length;
  
  // Count guests with disabilities
  const guestsWithDisabilities = guests.filter(g => g.hasDisability).length;
  
  // Count guests by family groups
  const familyGroups = new Map();
  guests.forEach(guest => {
    // Extract family name (last name)
    const familyName = guest.name.split(' ').pop();
    
    // Track direct family relationships
    let relationId = guest.mainGuestName || guest.name;
    
    // Group by relation ID to handle subguests properly
    if (!familyGroups.has(relationId)) {
      familyGroups.set(relationId, []);
    }
    familyGroups.get(relationId).push(guest);
  });
  
  // Calculate family size statistics
  const familySizes = Array.from(familyGroups.values()).map(group => group.length);
  const largestFamilySize = Math.max(...familySizes, 0);
  const averageFamilySize = familySizes.reduce((sum, size) => sum + size, 0) / 
                           (familySizes.length || 1);
  
  return {
    totalGuests,
    vipGuests,
    guestsWithDisabilities,
    familyGroups: familyGroups.size,
    largestFamilySize,
    averageFamilySize,
    familySizes
  };
}

/**
 * Create table configuration based on guest analysis
 */
function createTableConfiguration(guestAnalysis, options) {
  const tables = {};
  
  // Calculate total capacity needed with buffer
  const totalCapacityNeeded = Math.ceil(
    guestAnalysis.totalGuests * (1 + options.extraCapacityBuffer / 100)
  );
  
  // Track how much capacity we've allocated
  let allocatedCapacity = 0;
  
  // Step 1: Create VIP tables if needed
  if (options.tableTypes.includes('VIP') && guestAnalysis.vipGuests > 0) {
    // Calculate how many VIP tables we need
    const vipCapacityNeeded = Math.max(
      guestAnalysis.vipGuests,
      Math.ceil(guestAnalysis.totalGuests * 0.1) // At least 10% of capacity for VIPs
    );
    
    const vipTablesNeeded = Math.ceil(vipCapacityNeeded / options.vipTableCapacity);
    
    // Create VIP tables
    for (let i = 1; i <= vipTablesNeeded; i++) {
      const tableName = `VIP Table ${i}`;
      tables[tableName] = {
        name: tableName,
        type: 'VIP',
        capacity: options.vipTableCapacity,
        availableSeats: options.vipTableCapacity,
        guests: []
      };
      allocatedCapacity += options.vipTableCapacity;
    }
  }
  
  // Step 2: Create Accessibility tables if needed
  if (options.tableTypes.includes('Accessibility') && guestAnalysis.guestsWithDisabilities > 0) {
    // Calculate how many accessibility tables we need
    const accessibilityCapacityNeeded = Math.max(
      guestAnalysis.guestsWithDisabilities * 2, // Account for companions
      Math.ceil(guestAnalysis.totalGuests * 0.1) // At least 10% of capacity for accessibility
    );
    
    const accessibilityTablesNeeded = Math.ceil(
      accessibilityCapacityNeeded / options.accessibilityTableCapacity
    );
    
    // Create Accessibility tables
    for (let i = 1; i <= accessibilityTablesNeeded; i++) {
      const tableName = `Accessibility Table ${i}`;
      tables[tableName] = {
        name: tableName,
        type: 'Accessibility',
        capacity: options.accessibilityTableCapacity,
        availableSeats: options.accessibilityTableCapacity,
        guests: []
      };
      allocatedCapacity += options.accessibilityTableCapacity;
    }
  }
  
  // Step 3: Create standard tables to accommodate remaining capacity
  if (options.tableTypes.includes('Standard')) {
    // Calculate remaining capacity needed
    const remainingCapacityNeeded = Math.max(0, totalCapacityNeeded - allocatedCapacity);
    
    // Determine optimal standard table capacity based on family sizes
    let optimalStandardCapacity = options.standardTableCapacity;
    
    // If we have family size data, try to accommodate the largest common family size
    if (guestAnalysis.familySizes && guestAnalysis.familySizes.length > 0) {
      // Get the 75th percentile family size as a reference
      const sortedSizes = [...guestAnalysis.familySizes].sort((a, b) => a - b);
      const percentileIndex = Math.floor(sortedSizes.length * 0.75);
      const percentileSize = sortedSizes[percentileIndex] || optimalStandardCapacity;
      
      // Choose a capacity that can accommodate most families
      optimalStandardCapacity = Math.min(
        options.maxCapacity,
        Math.max(options.minCapacity, Math.ceil(percentileSize * 1.2)) // 20% buffer
      );
    }
    
    // Round to even number for better table arrangements
    optimalStandardCapacity = Math.ceil(optimalStandardCapacity / 2) * 2;
    
    // Calculate how many standard tables we need
    const standardTablesNeeded = Math.ceil(remainingCapacityNeeded / optimalStandardCapacity);
    
    // Create Standard tables
    for (let i = 1; i <= standardTablesNeeded; i++) {
      const tableName = `Standard Table ${i}`;
      tables[tableName] = {
        name: tableName,
        type: 'Standard',
        capacity: optimalStandardCapacity,
        availableSeats: optimalStandardCapacity,
        guests: []
      };
      allocatedCapacity += optimalStandardCapacity;
    }
  }
  
  console.log(`📊 Created tables with total capacity: ${allocatedCapacity} for ${guestAnalysis.totalGuests} guests`);
  return tables;
}

/**
 * Convert nested guest structure to flat list of all guests
 */
export function flattenGuestList(guests) {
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
