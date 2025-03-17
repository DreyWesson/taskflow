// import { useState, useEffect, useRef } from 'react';
// import { sampleGuests, sampleTables, presets } from '../components/Dashboard/EventSeating/seed';


// const useSeating = (initialGuests = [], initialTables = {}) => {
//   const initialized = useRef(false);
  
//   const [guests, setGuests] = useState([]);
//   const [tables, setTables] = useState({});
//   const [validation, setValidation] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [assignmentComplete, setAssignmentComplete] = useState(false);
//   const [currentPreset, setCurrentPreset] = useState('balanced');
//   const [settings, setSettings] = useState(presets.balanced); // Start with balanced preset

//   useEffect(() => {
//     if (initialized.current) return;
    
//     if (initialGuests.length === 0) {
//       setGuests(sampleGuests);
//     } else {
//       setGuests(initialGuests);
//     }
    
//     if (Object.keys(initialTables).length === 0) {
//       setTables(sampleTables);
//     } else {
//       setTables(initialTables);
//     }
    
//     initialized.current = true;
//   }, [initialGuests, initialTables]);

//   // Handle auto assignment with improved algorithm
//   const handleAutoAssign = () => {
//     setLoading(true);
    
//     // Using setTimeout to prevent UI from freezing
//     setTimeout(() => {
//       try {
//         // Run the seating algorithm
//         const result = assignSeating(guests, tables, settings);
        
//         // Update state with results
//         setTables(result.tables);
//         setValidation(result.validation);
//         setAssignmentComplete(true);
//       } catch (error) {
//         console.error("Error in assignment process:", error);
//       } finally {
//         setLoading(false);
//       }
//     }, 100);
//   };

//   function assignSeating(guests, tables, settings) {
//     console.log("Starting seating assignment with settings:", settings);
    
//     // Track assigned guests to prevent double assignments
//     const assignedGuests = new Set();
    
//     // Create a deep copy of tables to avoid modifying the original
//     const assignedTables = JSON.parse(JSON.stringify(tables));
    
//     // Reset all tables first to ensure clean state
//     Object.keys(assignedTables).forEach(tableName => {
//       assignedTables[tableName].guests = [];
//       assignedTables[tableName].availableSeats = assignedTables[tableName].capacity;
//     });
    
//     // Process all guests (including subguests) into a flat list
//     const allGuests = flattenGuestList(guests);
//     console.log(`Total guests to assign: ${allGuests.length}`);
    
//     // Create assignment tracking info
//     const assignmentInfo = {
//       splitFamilies: new Set(),
//       unassignedGuests: [],
//       disabledGuestsNotInAccessibility: [],
//       vipsNotInVipTables: [],
//       specialRequirementsNotMet: []
//     };
    
//     // APPROACH 1: Handle priority seating first
//     // This ensures that guests with special needs get priority for appropriate tables
//     if (settings.priorityWeights.prioritySeating > 0 || 
//         settings.priorityWeights.disability > 0) {
//       handlePriorityAssignments(allGuests, assignedTables, assignedGuests, settings, assignmentInfo);
//     }
    
//     // APPROACH 2: Handle family groups if configured
//     // Only run this step if family grouping has a non-zero weight
//     if (settings.keepFamiliesTogether && settings.priorityWeights.familyGroup > 0) {
//       const familyGroups = createFamilyGroups(guests);
//       assignFamilyGroups(familyGroups, assignedTables, assignedGuests, settings, assignmentInfo);
//     }
    
//     // APPROACH 3: Handle VIPs if hierarchy matters
//     // Only run this step if hierarchy has a non-zero weight and not all VIPs are assigned yet
//     if (settings.priorityWeights.hierarchy > 0) {
//       handleVIPAssignments(
//         allGuests.filter(g => !assignedGuests.has(g.name)),
//         assignedTables,
//         assignedGuests,
//         settings,
//         assignmentInfo
//       );
//     }
    
//     // APPROACH 4: Handle all remaining guests with comprehensive scoring
//     assignRemainingGuests(
//       allGuests.filter(g => !assignedGuests.has(g.name)), 
//       assignedTables, 
//       assignedGuests,
//       settings,
//       assignmentInfo
//     );
    
//     // APPROACH 5: Balance tables if configured
//     if (settings.balanceTables) {
//       balanceTables(assignedTables, assignedGuests, settings, assignmentInfo);
//     }
    
//     // Validate the assignments
//     const validation = validateAssignments(assignedTables, guests, settings, assignmentInfo);
    
//     // Log assignment results
//     logAssignmentResults(allGuests, assignedGuests, assignmentInfo);
    
//     return {
//       tables: assignedTables,
//       validation
//     };
//   }

//   function logAssignmentResults(allGuests, assignedGuests, assignmentInfo) {
//     console.log(`Assigned ${assignedGuests.size} out of ${allGuests.length} guests`);
    
//     if (assignedGuests.size < allGuests.length) {
//       const unassigned = allGuests.filter(g => !assignedGuests.has(g.name));
//       console.warn("Unassigned guests:", unassigned.map(g => g.name));
//       assignmentInfo.unassignedGuests = unassigned;
//     }
    
//     if (assignmentInfo.splitFamilies.size > 0) {
//       console.log(`Split ${assignmentInfo.splitFamilies.size} families due to constraints`);
//     }
    
//     if (assignmentInfo.disabledGuestsNotInAccessibility.length > 0) {
//       console.log(`${assignmentInfo.disabledGuestsNotInAccessibility.length} guests with disabilities not in accessibility tables`);
//     }
    
//     if (assignmentInfo.vipsNotInVipTables.length > 0) {
//       console.log(`${assignmentInfo.vipsNotInVipTables.length} VIP guests not in VIP tables`);
//     }
//   }
  
//   /**
//    * Convert nested guest structure to flat list of all guests
//    */
//   function flattenGuestList(guests) {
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
//    * Handle priority assignments for accessibility and special needs
//    */
//   function handlePriorityAssignments(guests, tables, assignedGuests, settings, assignmentInfo) {
//     // Filter tables that meet special needs
//     const accessibilityTables = Object.entries(tables)
//       .filter(([name, _]) => name.includes('Accessibility'));
    
//     if (accessibilityTables.length === 0) return;
    
//     // Get guests with special needs
//     const guestsWithSpecialNeeds = [...guests]
//       .filter(g => g.hasDisability || g.prioritySeating)
//       .sort((a, b) => {
//         // Calculate scores for special needs guests
//         let aScore = 0;
//         let bScore = 0;
        
//         if (a.hasDisability) aScore += settings.priorityWeights.disability;
//         if (b.hasDisability) bScore += settings.priorityWeights.disability;
        
//         if (a.prioritySeating) aScore += settings.priorityWeights.prioritySeating;
//         if (b.prioritySeating) bScore += settings.priorityWeights.prioritySeating;
        
//         // Consider hierarchy as a tiebreaker if it matters
//         if (aScore === bScore && settings.priorityWeights.hierarchy > 0) {
//           if (a.hierarchy && a.hierarchy.includes('VIP')) aScore += settings.priorityWeights.hierarchy;
//           if (b.hierarchy && b.hierarchy.includes('VIP')) bScore += settings.priorityWeights.hierarchy;
//         }
        
//         return bScore - aScore;
//       });
    
//     // Try to assign special needs guests to appropriate tables
//     for (const guest of guestsWithSpecialNeeds) {
//       if (assignedGuests.has(guest.name)) continue;
      
//       // Try to find an accessibility table with space
//       let assigned = false;
      
//       for (const [tableName, table] of accessibilityTables) {
//         if (table.availableSeats > 0) {
//           // Assign guest to accessibility table
//           table.guests.push({...guest, assigned: true});
//           assignedGuests.add(guest.name);
//           table.availableSeats--;
//           assigned = true;
          
//           console.log(`Assigned guest with special needs ${guest.name} to ${tableName}`);
//           break;
//         }
//       }
      
//       // If couldn't assign to an accessibility table, track for validation
//       if (!assigned && guest.hasDisability) {
//         assignmentInfo.disabledGuestsNotInAccessibility.push(guest.name);
//       }
//     }
//   }
  
//   /**
//    * Handle VIP assignments
//    */
//   function handleVIPAssignments(guests, tables, assignedGuests, settings, assignmentInfo) {
//     // Filter VIP tables
//     const vipTables = Object.entries(tables)
//       .filter(([name, _]) => name.includes('VIP'));
    
//     if (vipTables.length === 0) return;
    
//     // Get VIP guests
//     const vipGuests = [...guests]
//       .filter(g => g.hierarchy && g.hierarchy.includes('VIP'))
//       .sort((a, b) => {
//         // Sort by hierarchy level and other factors
//         let aScore = 0;
//         let bScore = 0;
        
//         // VIP parents get higher priority
//         if (a.hierarchy.includes('VIP (Father)') || a.hierarchy.includes('VIP (Mother)')) {
//           aScore += 2;
//         }
//         if (b.hierarchy.includes('VIP (Father)') || b.hierarchy.includes('VIP (Mother)')) {
//           bScore += 2;
//         }
        
//         // Consider special needs if they matter
//         if (settings.priorityWeights.disability > 0) {
//           if (a.hasDisability) aScore += settings.priorityWeights.disability / 10;
//           if (b.hasDisability) bScore += settings.priorityWeights.disability / 10;
//         }
        
//         if (settings.priorityWeights.prioritySeating > 0) {
//           if (a.prioritySeating) aScore += settings.priorityWeights.prioritySeating / 10;
//           if (b.prioritySeating) bScore += settings.priorityWeights.prioritySeating / 10;
//         }
        
//         // Consider RSVP status if it matters
//         if (settings.priorityWeights.rsvpStatus > 0) {
//           if (a.rsvpStatus === 'Confirmed') aScore += settings.priorityWeights.rsvpStatus / 10;
//           if (b.rsvpStatus === 'Confirmed') bScore += settings.priorityWeights.rsvpStatus / 10;
//         }
        
//         return bScore - aScore;
//       });
    
//     // Try to assign VIP guests to VIP tables
//     for (const guest of vipGuests) {
//       if (assignedGuests.has(guest.name)) continue;
      
//       // Try to find a VIP table with space
//       let assigned = false;
      
//       for (const [tableName, table] of vipTables) {
//         if (table.availableSeats > 0) {
//           // Assign guest to VIP table
//           table.guests.push({...guest, assigned: true});
//           assignedGuests.add(guest.name);
//           table.availableSeats--;
//           assigned = true;
          
//           console.log(`Assigned VIP guest ${guest.name} to ${tableName}`);
//           break;
//         }
//       }
      
//       // If couldn't assign to a VIP table, track for validation
//       if (!assigned) {
//         assignmentInfo.vipsNotInVipTables.push(guest.name);
//       }
//     }
//   }
  
//   /**
//    * Create groups of guests who should be seated together
//    */
//   function createFamilyGroups(guests) {
//     return guests.map(guest => {
//       const subGuests = guest.subGuests || [];
//       const groupSize = 1 + subGuests.length;
      
//       // Check if any member has special requirements
//       const hasDisability = guest.hasDisability || subGuests.some(sg => sg.hasDisability);
//       const needsPrioritySeating = guest.prioritySeating || subGuests.some(sg => sg.prioritySeating);
//       const isVIP = guest.hierarchy && guest.hierarchy.includes('VIP');
      
//       // Get family name for better identification
//       const familyName = guest.name.split(' ').pop(); // Get last name
      
//       return {
//         mainGuest: guest,
//         subGuests: subGuests,
//         size: groupSize,
//         hasDisability,
//         needsPrioritySeating,
//         isVIP,
//         familyName,
//         assigned: false
//       };
//     });
//   }
  
//   /**
//    * Calculate a comprehensive priority score for a guest
//    */
//   function calculateGuestPriorityScore(guest, settings) {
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
//    * Calculate table score for a guest based on settings and compatibility
//    */
//   function calculateTableScore(tableName, table, guest, settings) {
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
//    * Calculate family compatibility score
//    */
//   function calculateFamilyCompatibility(table, guest) {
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
//    * Calculate compatibility score for bride/groom side
//    */
//   function calculateSideCompatibility(table, guestSide) {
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
//   function calculateFoodCompatibility(table, guestFood) {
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
//   function calculateAttireCompatibility(table, guestAttire) {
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
//    * Find the best table distribution for a family that balances with other priorities
//    */
//   function findOptimalDistribution(group, tables, settings) {
//     const familySize = group.size;
//     const tableEntries = Object.entries(tables);
    
//     // If any single table can fit the entire family, find the best one
//     const largeEnoughTables = tableEntries
//       .filter(([_, table]) => table.availableSeats >= familySize)
//       .map(([name, table]) => {
//         // Calculate a score for each viable table
//         let score = 0;
        
//         // VIP table for VIP families
//         if (group.isVIP && settings.priorityWeights.hierarchy > 0 && name.includes('VIP')) {
//           score += settings.priorityWeights.hierarchy;
//         }
        
//         // Accessibility table for families with disabilities
//         if (group.hasDisability && settings.priorityWeights.disability > 0 && name.includes('Accessibility')) {
//           score += settings.priorityWeights.disability;
//         }
        
//         // Prefer tables with more available seats to avoid tight fits
//         score += Math.min(2, (table.availableSeats - familySize) / 2);
        
//         return { name, table, score };
//       })
//       .sort((a, b) => b.score - a.score);
    
//     if (largeEnoughTables.length > 0) {
//       return [{
//         tableInfo: largeEnoughTables[0],
//         members: [...group.subGuests, group.mainGuest]
//       }];
//     }
    
//     // If no single table can accommodate the family, find the optimal distribution
//     // Sort tables by available seats (descending) and other factors
//     const sortedTables = [...tableEntries]
//       .filter(([_, table]) => table.availableSeats > 0)
//       .map(([name, table]) => {
//         // Calculate score for partial table assignment
//         let score = 0;
        
//         // VIP table for VIP families
//         if (group.isVIP && settings.priorityWeights.hierarchy > 0 && name.includes('VIP')) {
//           score += settings.priorityWeights.hierarchy;
//         }
        
//         // Accessibility table for families with disabilities
//         if (group.hasDisability && settings.priorityWeights.disability > 0 && name.includes('Accessibility')) {
//           score += settings.priorityWeights.disability;
//         }
        
//         // Prefer tables with more available seats
//         score += table.availableSeats;
        
//         return { name, table, score };
//       })
//       .sort((a, b) => b.score - a.score);
    
//     // Create a distribution plan
//     const distribution = [];
//     const allMembers = [...group.subGuests, group.mainGuest];
//     let remainingMembers = [...allMembers];
    
//     // First, see if we can put the main guest with most family members
//     for (const tableInfo of sortedTables) {
//       if (remainingMembers.length === 0) break;
      
//       // How many members can fit at this table
//       const spaceAvailable = tableInfo.table.availableSeats;
      
//       // If this is the first table, ensure main guest is included
//       if (distribution.length === 0) {
//         const membersToAssign = [group.mainGuest];
//         const subguestsToAssign = remainingMembers
//           .filter(m => m !== group.mainGuest)
//           .slice(0, spaceAvailable - 1);
        
//         membersToAssign.push(...subguestsToAssign);
        
//         // Update remaining members
//         remainingMembers = remainingMembers.filter(
//           m => !membersToAssign.includes(m)
//         );
        
//         distribution.push({
//           tableInfo,
//           members: membersToAssign
//         });
//       } else {
//         // For subsequent tables, just add as many as will fit
//         const membersToAssign = remainingMembers.slice(0, spaceAvailable);
//         remainingMembers = remainingMembers.slice(spaceAvailable);
        
//         distribution.push({
//           tableInfo,
//           members: membersToAssign
//         });
//       }
      
//       // If all members assigned, break
//       if (remainingMembers.length === 0) break;
//     }
    
//     return distribution;
//   }

//   function assignFamilyGroups(groups, tables, assignedGuests, settings, assignmentInfo) {
//     console.log(`Assigning ${groups.length} family groups with family priority weight: ${settings.priorityWeights.familyGroup}`);
    
//     // Sort groups by priority, considering multiple factors
//     const sortedGroups = [...groups].sort((a, b) => {
//       let aScore = 0;
//       let bScore = 0;
      
//       // Size is important for family grouping
//       if (settings.priorityWeights.familyGroup > 0) {
//         // Larger families get higher priority to ensure they find tables
//         // But we use a log scale to avoid giving too much advantage to large families
//         aScore += Math.log2(a.size) * settings.priorityWeights.familyGroup / 5;
//         bScore += Math.log2(b.size) * settings.priorityWeights.familyGroup / 5;
//       }
      
//       // VIPs get priority if hierarchy matters
//       if (settings.priorityWeights.hierarchy > 0) {
//         if (a.isVIP) aScore += settings.priorityWeights.hierarchy;
//         if (b.isVIP) bScore += settings.priorityWeights.hierarchy;
//       }
      
//       // Disability needs if disability matters
//       if (settings.priorityWeights.disability > 0) {
//         if (a.hasDisability) aScore += settings.priorityWeights.disability;
//         if (b.hasDisability) bScore += settings.priorityWeights.disability;
//       }
      
//       // Priority seating if it matters
//       if (settings.priorityWeights.prioritySeating > 0) {
//         if (a.needsPrioritySeating) aScore += settings.priorityWeights.prioritySeating;
//         if (b.needsPrioritySeating) bScore += settings.priorityWeights.prioritySeating;
//       }
      
//       return bScore - aScore;
//     });
    
//     // Process each family group
//     for (const group of sortedGroups) {
//       // Skip if main guest already assigned
//       if (assignedGuests.has(group.mainGuest.name)) {
//         group.assigned = true;
//         continue;
//       }
      
//       // Check if any family members are already assigned
//       const alreadyAssignedMembers = group.subGuests.filter(sg => 
//         assignedGuests.has(sg.name)
//       );
      
//       if (alreadyAssignedMembers.length > 0) {
//         console.log(`${alreadyAssignedMembers.length} members of family ${group.mainGuest.name} already assigned`);
//       }
      
//       // Try to keep as much of the family together as possible
//       const tableDistribution = findOptimalDistribution(group, tables, settings);
      
//       // If we found a distribution
//       if (tableDistribution.length > 0) {
//         console.log(`Family ${group.mainGuest.name} will be distributed across ${tableDistribution.length} tables`);
        
//         if (tableDistribution.length > 1 && settings.keepFamiliesTogether && settings.priorityWeights.familyGroup > 0) {
//           // Record that this family was split
//           assignmentInfo.splitFamilies.add(group.mainGuest.name);
//         }
        
//         // Assign members according to the distribution
//         tableDistribution.forEach(distribution => {
//           const tableInfo = distribution.tableInfo;
//           const table = tableInfo.table;
          
//           distribution.members.forEach(member => {
//             if (assignedGuests.has(member.name)) return;
            
//             // Add relationship info for validation
//             const guestToAssign = {...member};
            
//             // Set family relationship for subguests
//             if (member !== group.mainGuest) {
//               guestToAssign.mainGuestName = group.mainGuest.name;
//             }
            
//             console.log(`Assigning ${member.name} to ${tableInfo.name}`);
//             table.guests.push({...guestToAssign, assigned: true});
//             assignedGuests.add(member.name);
//             table.availableSeats--;
//           });
//         });
        
//         group.assigned = true;
//       } else {
//         console.warn(`Could not find table distribution for family of ${group.mainGuest.name}`);
//       }
//     }
//   }
  
//   /**
//    * Assign remaining individual guests with comprehensive scoring
//    */
//   function assignRemainingGuests(guests, tables, assignedGuests, settings, assignmentInfo) {
//     if (guests.length === 0) return;
    
//     console.log(`Assigning ${guests.length} remaining individual guests`);
    
//     // Sort guests by priority
//     const sortedGuests = [...guests].sort((a, b) => {
//       const aScore = calculateGuestPriorityScore(a, settings);
//       const bScore = calculateGuestPriorityScore(b, settings);
      
//       // If scores are equal, sort by hierarchy, then name for consistency
//       if (aScore === bScore) {
//         if (a.hierarchy && b.hierarchy) {
//           if (a.hierarchy.includes('VIP') && !b.hierarchy.includes('VIP')) return -1;
//           if (!a.hierarchy.includes('VIP') && b.hierarchy.includes('VIP')) return 1;
//         }
//         return a.name.localeCompare(b.name);
//       }
      
//       return bScore - aScore; // Higher score first
//     });
    
//     for (const guest of sortedGuests) {
//       if (assignedGuests.has(guest.name)) continue;
      
//       // Find the best table for this guest
//       const candidateTables = Object.entries(tables)
//         .filter(([_, table]) => table.availableSeats > 0)
//         .map(([name, table]) => ({
//           name,
//           table,
//           score: calculateTableScore(name, table, guest, settings)
//         }))
//         .sort((a, b) => b.score - a.score);
      
//       if (candidateTables.length > 0) {
//         // Assign to the best table
//         const bestTable = candidateTables[0];
//         bestTable.table.guests.push({...guest, assigned: true});
//         assignedGuests.add(guest.name);
//         bestTable.table.availableSeats--;
        
//         // Track special cases for validation
//         if (guest.hasDisability && settings.priorityWeights.disability > 0 && 
//             !bestTable.name.includes('Accessibility')) {
//           assignmentInfo.disabledGuestsNotInAccessibility.push(guest.name);
//         }
        
//         if (guest.hierarchy && guest.hierarchy.includes('VIP') && 
//             settings.priorityWeights.hierarchy > 0 && 
//             !bestTable.name.includes('VIP')) {
//           assignmentInfo.vipsNotInVipTables.push(guest.name);
//         }
        
//         console.log(`Assigned guest ${guest.name} to ${bestTable.name} (score: ${bestTable.score.toFixed(2)})`);
//       } else {
//         console.warn(`No available tables for guest ${guest.name}`);
//         assignmentInfo.unassignedGuests.push(guest);
//       }
//     }
//   }
  
//   /**
//    * Balance tables while respecting constraints
//    */
//   function balanceTables(tables, assignedGuests, settings, assignmentInfo) {
//     if (!settings.balanceTables) return;
    
//     console.log("Balancing tables...");
    
//     // Calculate average number of guests per table
//     const tableCount = Object.keys(tables).length;
//     const totalAssigned = Array.from(assignedGuests).length;
//     const targetAverage = totalAssigned / tableCount;
    
//     console.log(`Target average: ${targetAverage.toFixed(1)} guests per table`);
    
//     // Find overloaded and underloaded tables
//     const overloadedTables = Object.entries(tables)
//       .filter(([_, table]) => table.guests.length > targetAverage + 1)
//       .sort((a, b) => b[1].guests.length - a[1].guests.length);
    
//     const underloadedTables = Object.entries(tables)
//       .filter(([_, table]) => table.guests.length < targetAverage - 1 && table.availableSeats > 0)
//       .sort((a, b) => a[1].guests.length - b[1].guests.length);
    
//     console.log(`Found ${overloadedTables.length} overloaded tables and ${underloadedTables.length} underloaded tables`);
    
//     // Don't attempt balancing if no tables need it
//     if (overloadedTables.length === 0 || underloadedTables.length === 0) {
//       return;
//     }
    
//     let balancingCount = 0;
//     const maxMoves = 10; // Limit number of balancing moves to avoid excessive shuffling
    
//     // Try to move guests to balance tables
//     for (const [overTableName, overTable] of overloadedTables) {
//       if (balancingCount >= maxMoves) break;
      
//       for (const [underTableName, underTable] of underloadedTables) {
//         if (balancingCount >= maxMoves) break;
//         if (underTable.availableSeats === 0) continue;
        
//         // Find movable guests based on constraints
//         const movableGuests = findMovableGuests(overTable, overTableName, underTableName, settings);
        
//         if (movableGuests.length > 0) {
//           // Find the best guest to move based on all priorities
//           const guestToMove = findBestGuestToMove(movableGuests, overTableName, underTableName, settings);
          
//           // Remove from overloaded table
//           overTable.guests = overTable.guests.filter(g => g.name !== guestToMove.name);
//           overTable.availableSeats++;
          
//           // Add to underloaded table
//           underTable.guests.push(guestToMove);
//           underTable.availableSeats--;
          
//           balancingCount++;
//           console.log(`Balanced tables by moving ${guestToMove.name} from ${overTableName} to ${underTableName}`);
          
//           // Check if this table is now balanced
//           if (overTable.guests.length <= targetAverage + 1 || underTable.availableSeats === 0) {
//             break;
//           }
//         }
//       }
//     }
    
//     console.log(`Made ${balancingCount} moves to balance tables`);
//   }
  
//   /**
//    * Find guests who can be moved based on constraints
//    */
//   function findMovableGuests(table, tableName, targetTableName, settings) {
//     return table.guests.filter(guest => {
//       // Don't move VIPs from VIP tables to non-VIP tables if hierarchy matters
//       if (guest.hierarchy && guest.hierarchy.includes('VIP') && 
//           tableName.includes('VIP') && 
//           !targetTableName.includes('VIP') && 
//           settings.priorityWeights.hierarchy > 0) {
//         return false;
//       }
      
//       // Don't move guests with disabilities from accessibility tables if disability matters
//       if (guest.hasDisability && 
//           tableName.includes('Accessibility') && 
//           !targetTableName.includes('Accessibility') && 
//           settings.priorityWeights.disability > 0) {
//         return false;
//       }
      
//       // Don't break families if family grouping matters
//       if (settings.keepFamiliesTogether && settings.priorityWeights.familyGroup > 0) {
//         // Check if any family members would remain at this table
//         const hasFamily = table.guests.some(g => 
//           (g.name !== guest.name) && 
//           ((g.mainGuestName === guest.name) || 
//            (guest.mainGuestName === g.name) ||
//            (g.name.split(' ').pop() === guest.name.split(' ').pop()))
//         );
        
//         if (hasFamily) return false;
//       }
      
//       return true;
//     });
//   }
  
//   /**
//    * Find the best guest to move for balancing based on priorities
//    */
//   function findBestGuestToMove(guests, fromTable, toTable, settings) {
//     // Calculate move costs based on priorities
//     const scoredGuests = guests.map(guest => {
//       // Lower score = better to move
//       let score = 0;
      
//       // Consider hierarchy
//       if (settings.priorityWeights.hierarchy > 0 && guest.hierarchy) {
//         if (guest.hierarchy.includes('VIP')) {
//           score += settings.priorityWeights.hierarchy;
//         } else if (guest.hierarchy.includes('Special Guest')) {
//           score += settings.priorityWeights.hierarchy * 0.7;
//         }
//       }
      
//       // Consider disability
//       if (settings.priorityWeights.disability > 0 && guest.hasDisability) {
//         score += settings.priorityWeights.disability;
//       }
      
//       // Consider priority seating
//       if (settings.priorityWeights.prioritySeating > 0 && guest.prioritySeating) {
//         score += settings.priorityWeights.prioritySeating;
//       }
      
//       // Consider RSVP status
//       if (settings.priorityWeights.rsvpStatus > 0 && guest.rsvpStatus === 'Confirmed') {
//         score += settings.priorityWeights.rsvpStatus * 0.5;
//       }
      
//       return { guest, score };
//     });
    
//     // Sort by score (lower is better to move)
//     scoredGuests.sort((a, b) => a.score - b.score);
    
//     return scoredGuests[0].guest;
//   }

// function validateAssignments(tables, guests, settings, assignmentInfo) {
//   console.log("Running validation with:", { 
//     tablesCount: Object.keys(tables).length,
//     guestsCount: guests.length,
//     splitFamilies: assignmentInfo.splitFamilies,
//     disabledNotInAccessibility: assignmentInfo.disabledGuestsNotInAccessibility,
//     vipsNotInVipTables: assignmentInfo.vipsNotInVipTables
//   });

//   const results = {
//     isValid: true,
//     issues: [],
//     warnings: []
//   };
  
//   // Get flat list of all guests
//   const allGuests = flattenGuestList(guests);
  
//   // Build a map of which table each guest is assigned to
//   const guestTableMap = new Map();
//   Object.entries(tables).forEach(([tableName, table]) => {
//     (table.guests || []).forEach(guest => {
//       guestTableMap.set(guest.name, tableName);
//     });
//   });
  
//   // 1. Check for unassigned guests
//   if (assignmentInfo.unassignedGuests.length > 0) {
//     results.warnings.push({
//       type: 'Unassigned Guests',
//       message: `${assignmentInfo.unassignedGuests.length} guests could not be assigned due to space limitations`,
//       details: {
//         count: assignmentInfo.unassignedGuests.length,
//         guests: assignmentInfo.unassignedGuests.map(g => g.name),
//         severity: "High"
//       }
//     });
//   }
  
//   // 2. FAMILY VALIDATION: Check for split families
//   const familyGroups = new Map();
  
//   // Build family groups by last name
//   guests.forEach(guest => {
//     const lastName = guest.name.split(' ').pop();
//     if (!familyGroups.has(lastName)) {
//       familyGroups.set(lastName, { 
//         members: [guest.name], 
//         mainGuest: guest.name,
//         subGuests: []
//       });
//     } else {
//       familyGroups.get(lastName).members.push(guest.name);
//     }
    
//     // Add subguests
//     if (guest.subGuests && guest.subGuests.length > 0) {
//       guest.subGuests.forEach(subGuest => {
//         if (!familyGroups.get(lastName).members.includes(subGuest.name)) {
//           familyGroups.get(lastName).members.push(subGuest.name);
//           familyGroups.get(lastName).subGuests.push(subGuest.name);
//         }
//       });
//     }
//   });
  
//   // Check for split families
//   familyGroups.forEach((family, lastName) => {
//     // Only check families with multiple members
//     if (family.members.length <= 1) return;
    
//     // Find tables for each family member
//     const memberTables = new Map();
//     family.members.forEach(memberName => {
//       const table = guestTableMap.get(memberName);
//       if (table) memberTables.set(memberName, table);
//     });
    
//     // Count unique tables
//     const uniqueTables = new Set(memberTables.values());
    
//     // If family is split across multiple tables, add warning
//     if (uniqueTables.size > 1) {
//       const severity = settings.keepFamiliesTogether && settings.priorityWeights.familyGroup > 0 
//         ? (settings.priorityWeights.familyGroup > 10 ? "High" : "Medium")
//         : "Low";
      
//       const message = settings.keepFamiliesTogether
//         ? `${lastName} family is split across ${uniqueTables.size} tables despite family grouping being enabled`
//         : `${lastName} family is split across ${uniqueTables.size} tables`;
      
//       const reason = settings.keepFamiliesTogether
//         ? "Table capacity constraints or competing priorities"
//         : "Expected due to family grouping being disabled";
      
//       results.warnings.push({
//         type: 'Family Separation',
//         message: message,
//         details: {
//           family: lastName,
//           mainGuest: family.mainGuest,
//           tableCount: uniqueTables.size,
//           tables: Array.from(uniqueTables),
//           severity: severity,
//           reason: reason
//         }
//       });
//     }
//   });
  
//   // 3. ACCESSIBILITY VALIDATION: Check for disabilities
//   const disabledGuests = allGuests.filter(g => g.hasDisability);
//   const disabledGuestsNotInAccessibility = [];
  
//   disabledGuests.forEach(guest => {
//     const tableName = guestTableMap.get(guest.name);
//     if (tableName && !tableName.includes('Accessibility')) {
//       disabledGuestsNotInAccessibility.push(guest.name);
//     }
//   });
  
//   // Add accessibility warnings
//   if (disabledGuestsNotInAccessibility.length > 0) {
//     const severity = settings.priorityWeights.disability > 0
//       ? (settings.priorityWeights.disability > 7 ? "High" : "Medium")
//       : "Low";
    
//     const message = settings.priorityWeights.disability > 0
//       ? `${disabledGuestsNotInAccessibility.length} guests with disabilities are not at accessibility tables`
//       : `${disabledGuestsNotInAccessibility.length} guests with disabilities are not at accessibility tables (expected due to disability priority being 0)`;
    
//     const reason = settings.priorityWeights.disability > 0
//       ? "Limited accessibility table capacity or competing priorities"
//       : "Disability accommodation has zero priority weight";
    
//     results.warnings.push({
//       type: 'Accessibility',
//       message: message,
//       details: {
//         guests: disabledGuestsNotInAccessibility,
//         count: disabledGuestsNotInAccessibility.length,
//         severity: severity,
//         reason: reason
//       }
//     });
//   }
  
//   // 4. VIP VALIDATION: Check for VIP placement
//   const vipGuests = allGuests.filter(g => g.hierarchy && g.hierarchy.includes('VIP'));
//   const vipsNotInVipTables = [];
  
//   vipGuests.forEach(guest => {
//     const tableName = guestTableMap.get(guest.name);
//     if (tableName && !tableName.includes('VIP')) {
//       vipsNotInVipTables.push(guest.name);
//     }
//   });
  
//   // Add VIP warnings
//   if (vipsNotInVipTables.length > 0) {
//     const severity = settings.priorityWeights.hierarchy > 0
//       ? (settings.priorityWeights.hierarchy > 7 ? "High" : "Medium")
//       : "Low";
    
//     const message = settings.priorityWeights.hierarchy > 0
//       ? `${vipsNotInVipTables.length} VIP guests are not at VIP tables`
//       : `${vipsNotInVipTables.length} VIP guests are not at VIP tables (expected due to hierarchy priority being 0)`;
    
//     const reason = settings.priorityWeights.hierarchy > 0
//       ? "Limited VIP table capacity or competing priorities"
//       : "Hierarchy priority has zero weight";
    
//     results.warnings.push({
//       type: 'VIP Placement',
//       message: message,
//       details: {
//         guests: vipsNotInVipTables,
//         count: vipsNotInVipTables.length,
//         severity: severity,
//         reason: reason
//       }
//     });
//   }
  
//   // 5. SIDE VALIDATION: Check for bride/groom side mixing if side has high priority
//   if (settings.priorityWeights.side > 7) {
//     const tablesSideMix = {};
    
//     // Analyze side distribution at each table
//     Object.entries(tables).forEach(([tableName, table]) => {
//       if (!table.guests || table.guests.length === 0) return;
      
//       const brideCount = table.guests.filter(g => g.side === 'Bride').length;
//       const groomCount = table.guests.filter(g => g.side === 'Groom').length;
      
//       // Only track tables with significant mixing
//       const totalWithSide = brideCount + groomCount;
//       if (totalWithSide > 0) {
//         const minorityPercentage = Math.min(brideCount, groomCount) / totalWithSide * 100;
        
//         // Flag tables with more than 30% minority side when side priority is high
//         if (minorityPercentage > 30) {
//           tablesSideMix[tableName] = {
//             bride: brideCount,
//             groom: groomCount,
//             mixPercentage: minorityPercentage
//           };
//         }
//       }
//     });
    
//     // Add side mixing warning if any tables have significant mixing
//     const mixedTablesCount = Object.keys(tablesSideMix).length;
//     if (mixedTablesCount > 0) {
//       results.warnings.push({
//         type: 'Side Mixing',
//         message: `${mixedTablesCount} tables have significant mixing of bride and groom sides despite high side priority`,
//         details: {
//           tables: tablesSideMix,
//           count: mixedTablesCount,
//           severity: "Medium",
//           reason: "Competing priorities or limited table capacity"
//         }
//       });
//     }
//   }
  
//   // 6. FOOD VALIDATION: Check for mixed food preferences if food has high priority
//   if (settings.priorityWeights.foodChoice > 7) {
//     const tablesFoodMix = {};
    
//     // Analyze food choice distribution at each table
//     Object.entries(tables).forEach(([tableName, table]) => {
//       if (!table.guests || table.guests.length <= 1) return;
      
//       const foodChoices = {};
//       table.guests.forEach(guest => {
//         if (guest.foodChoice) {
//           foodChoices[guest.foodChoice] = (foodChoices[guest.foodChoice] || 0) + 1;
//         }
//       });
      
//       // Calculate diversity of food choices
//       const choiceCount = Object.keys(foodChoices).length;
      
//       // Flag tables with more than 2 different food choices when food priority is high
//       if (choiceCount > 2) {
//         tablesFoodMix[tableName] = {
//           choices: foodChoices,
//           diversityCount: choiceCount
//         };
//       }
//     });
    
//     // Add food mixing warning if any tables have high food diversity
//     const mixedFoodTablesCount = Object.keys(tablesFoodMix).length;
//     if (mixedFoodTablesCount > 0) {
//       results.warnings.push({
//         type: 'Food Choice Diversity',
//         message: `${mixedFoodTablesCount} tables have diverse food choices despite high food choice priority`,
//         details: {
//           tables: tablesFoodMix,
//           count: mixedFoodTablesCount,
//           severity: "Medium",
//           reason: "Competing priorities or limited table capacity"
//         }
//       });
//     }
//   }
  
//   // 7. ATTIRE VALIDATION: Check for mixed attire if attire has high priority
//   if (settings.priorityWeights.attire > 7) {
//     const tablesAttireMix = {};
    
//     // Analyze attire distribution at each table
//     Object.entries(tables).forEach(([tableName, table]) => {
//       if (!table.guests || table.guests.length <= 1) return;
      
//       const attireTypes = {};
//       table.guests.forEach(guest => {
//         if (guest.attire) {
//           attireTypes[guest.attire] = (attireTypes[guest.attire] || 0) + 1;
//         }
//       });
      
//       // Calculate diversity of attire
//       const attireCount = Object.keys(attireTypes).length;
      
//       // Flag tables with more than 2 different attire types when attire priority is high
//       if (attireCount > 2) {
//         tablesAttireMix[tableName] = {
//           attires: attireTypes,
//           diversityCount: attireCount
//         };
//       }
//     });
    
//     // Add attire mixing warning if any tables have high attire diversity
//     const mixedAttireTablesCount = Object.keys(tablesAttireMix).length;
//     if (mixedAttireTablesCount > 0) {
//       results.warnings.push({
//         type: 'Attire Diversity',
//         message: `${mixedAttireTablesCount} tables have diverse attire types despite high attire priority`,
//         details: {
//           tables: tablesAttireMix,
//           count: mixedAttireTablesCount,
//           severity: "Medium",
//           reason: "Competing priorities or limited table capacity"
//         }
//       });
//     }
//   }
  
//   // 8. TABLE PREFERENCE VALIDATION: Check if table preferences were honored
//   if (settings.priorityWeights.tablePreference > 7) {
//     const guestsWithUnmetPreferences = [];
    
//     // Find guests whose table preferences weren't met
//     allGuests.forEach(guest => {
//       if (guest.tablePreference && guest.tablePreference !== 'Random') {
//         const assignedTable = guestTableMap.get(guest.name);
        
//         if (assignedTable && !assignedTable.includes(guest.tablePreference)) {
//           guestsWithUnmetPreferences.push({
//             name: guest.name,
//             preference: guest.tablePreference,
//             assigned: assignedTable
//           });
//         }
//       }
//     });
    
//     // Add table preference warning
//     if (guestsWithUnmetPreferences.length > 0) {
//       results.warnings.push({
//         type: 'Table Preference',
//         message: `${guestsWithUnmetPreferences.length} guests were not assigned to their preferred tables despite high table preference priority`,
//         details: {
//           guests: guestsWithUnmetPreferences,
//           count: guestsWithUnmetPreferences.length,
//           severity: "Medium",
//           reason: "Competing priorities or limited table capacity"
//         }
//       });
//     }
//   }
  
//   // 9. TABLE BALANCE VALIDATION: Check if tables are balanced when balancing is enabled
//   if (settings.balanceTables) {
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
    
//     // Add balance warning
//     const imbalancedCount = Object.keys(imbalancedTables).length;
//     if (imbalancedCount > 0) {
//       results.warnings.push({
//         type: 'Table Balance',
//         message: `${imbalancedCount} tables have occupancy rates that deviate >20% from average despite table balancing being enabled`,
//         details: {
//           tables: imbalancedTables,
//           average: Math.round(avgOccupancy),
//           count: imbalancedCount,
//           severity: "Medium",
//           reason: "Competing higher-priority constraints"
//         }
//       });
//     }
//   }
  
//   return results;
// }

//   // Calculate seating statistics
//   const calculateStatistics = () => {
//     const stats = {
//       totalGuests: 0,
//       totalAssigned: 0,
//       totalCapacity: 0,
//       availableSeats: 0,
//       utilization: 0,
//       brideCount: 0,
//       groomCount: 0
//     };
    
//     // Count total guests, capacity and utilization
//     Object.entries(tables).forEach(([tableName, table]) => {
//       const tableGuests = table.guests || [];
//       stats.totalGuests += tableGuests.length;
//       stats.totalCapacity += table.capacity || 0;
//       stats.availableSeats += table.availableSeats || 0;
      
//       // Count bride/groom distribution
//       tableGuests.forEach(guest => {
//         if (guest.side === 'Bride') stats.brideCount++;
//         else if (guest.side === 'Groom') stats.groomCount++;
//       });
//     });
    
//     stats.totalAssigned = stats.totalGuests;
//     stats.utilization = Math.round((stats.totalAssigned / stats.totalCapacity) * 100);
    
//     return stats;
//   };

//   // Reset all table assignments
//   const handleResetAssignments = () => {
//     // Important: Create a new object, don't modify the existing one
//     const resetTables = {};
    
//     // Reset each table to empty
//     Object.entries(tables).forEach(([tableName, table]) => {
//       resetTables[tableName] = {
//         ...table,
//         availableSeats: table.capacity,
//         guests: []
//       };
//     });
    
//     // Update state with reset tables
//     setTables(resetTables);
//     setAssignmentComplete(false);
//     setValidation(null);
//   };

//   // Handle manual guest reassignment between tables
//   const handleMoveGuest = (guestName, fromTable, toTable) => {
//     if (!tables[fromTable] || !tables[toTable]) return;
    
//     // Find the guest in the source table
//     const guestIndex = tables[fromTable].guests.findIndex(g => g.name === guestName);
//     if (guestIndex === -1) return;
    
//     // Check if target table has space
//     if (tables[toTable].availableSeats <= 0) return;
    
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
    
//     // Re-validate after manual move
//     const assignmentInfo = {
//       splitFamilies: new Set(),
//       unassignedGuests: [],
//       disabledGuestsNotInAccessibility: [],
//       vipsNotInVipTables: []
//     };
    
//     // Check if this move affects validation
//     if (guest.hasDisability && !toTable.includes('Accessibility') && settings.priorityWeights.disability > 0) {
//       assignmentInfo.disabledGuestsNotInAccessibility.push(guest.name);
//     }
    
//     if (guest.hierarchy && guest.hierarchy.includes('VIP') && !toTable.includes('VIP') && settings.priorityWeights.hierarchy > 0) {
//       assignmentInfo.vipsNotInVipTables.push(guest.name);
//     }
    
//     const updatedValidation = validateAssignments(updatedTables, guests, settings, assignmentInfo);
//     setValidation(updatedValidation);
//   };

//   // Update settings value
//   const updateSetting = (category, name, value) => {
//     setSettings(prev => {
//       if (category) {
//         return {
//           ...prev,
//           [category]: {
//             ...prev[category],
//             [name]: value
//           }
//         };
//       } else {
//         return {
//           ...prev,
//           [name]: value
//         };
//       }
//     });
//   };

//   // Apply a preset configuration
//   const applyPreset = (presetName) => {
//     if (presets[presetName]) {
//       setSettings(presets[presetName]);
//       setCurrentPreset(presetName);
//     }
//   };

//   // Reset to default settings
//   const resetSettings = () => {
//     setSettings({
//       ...presets.balanced,
//       strictHierarchySeparation: false,
//       allowSplitFamilies: true,
//       balanceTables: true
//     });
//     setCurrentPreset('');
//   };

//   // Helper functions for UI display
//   const getTableColor = (tableName) => {
//     if (tableName.includes('VIP')) return 'border-red-400';
//     if (tableName.includes('Accessibility')) return 'border-blue-400';
//     return 'border-green-400';
//   };

//   const getGuestSideColor = (side) => {
//     if (side === 'Bride') return 'bg-pink-500';
//     if (side === 'Groom') return 'bg-blue-500';
//     return 'bg-gray-500';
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

//   // Get all flattened guests (main guests and subguests in a single array)
//   const getFlattenedGuests = () => {
//     const flattenedGuests = [];
    
//     guests.forEach(guest => {
//       flattenedGuests.push({...guest, isMainGuest: true});
      
//       if (guest.subGuests) {
//         guest.subGuests.forEach(subGuest => {
//           flattenedGuests.push({
//             ...subGuest, 
//             isMainGuest: false,
//             mainGuest: guest.name
//           });
//         });
//       }
//     });
    
//     return flattenedGuests;
//   };

//   return {
//     // State
//     guests,
//     tables,
//     validation,
//     loading,
//     assignmentComplete,
//     settings,
//     currentPreset,
    
//     // Actions
//     handleAutoAssign,
//     handleResetAssignments,
//     updateSetting,
//     applyPreset,
//     resetSettings,
//     handleMoveGuest,
    
//     // Helpers
//     calculateStatistics,
//     getTableColor,
//     getGuestSideColor,
//     findGuestTableAssignment,
//     getFlattenedGuests
//   };
// };

// export default useSeating;
// /hooks/useSeating.js
import { useState, useEffect, useRef } from 'react';
import { sampleGuests, sampleTables, presets } from '../components/Dashboard/EventSeating/seed';
import useGuestManagement from './useGuestManagement';
import useTableManagement from './useTableManagement';
import useSeatingAssignment from './useSeatingAssignment';
import useSeatingValidation from './useSeatingValidation';
import { getTableColor, getGuestSideColor } from '../../utils/uiUtils';

const useSeating = (initialGuests = [], initialTables = {}) => {
  const initialized = useRef(false);
  
  // State management
  const [validation, setValidation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [assignmentComplete, setAssignmentComplete] = useState(false);
  const [currentPreset, setCurrentPreset] = useState('balanced');
  const [settings, setSettings] = useState(presets.balanced); // Start with balanced preset

  // Initialize with specialized hooks
  const { 
    guests, 
    setGuests,
    getFlattenedGuests
  } = useGuestManagement(initialGuests, sampleGuests);

  const { 
    tables, 
    setTables,
    findGuestTableAssignment,
    handleMoveGuest: moveGuest
  } = useTableManagement(initialTables, sampleTables);

  const { assignSeating } = useSeatingAssignment();
  const { validateAssignments } = useSeatingValidation();

  // Initialize data
  useEffect(() => {
    if (initialized.current) return;
    
    if (initialGuests.length > 0) {
      setGuests(initialGuests);
    }
    
    if (Object.keys(initialTables).length > 0) {
      setTables(initialTables);
    }
    
    initialized.current = true;
  }, [initialGuests, initialTables, setGuests, setTables]);

  // Handle auto assignment with improved algorithm
  const handleAutoAssign = () => {
    setLoading(true);
    
    // Using setTimeout to prevent UI from freezing
    setTimeout(() => {
      try {
        // Run the seating algorithm
        const result = assignSeating(guests, tables, settings);
        
        // Update state with results
        setTables(result.tables);
        setValidation(result.validation);
        setAssignmentComplete(true);
      } catch (error) {
        console.error("Error in assignment process:", error);
      } finally {
        setLoading(false);
      }
    }, 100);
  };

  // Calculate seating statistics
  const calculateStatistics = () => {
    const stats = {
      totalGuests: 0,
      totalAssigned: 0,
      totalCapacity: 0,
      availableSeats: 0,
      utilization: 0,
      brideCount: 0,
      groomCount: 0
    };
    
    // Count total guests, capacity and utilization
    Object.entries(tables).forEach(([tableName, table]) => {
      const tableGuests = table.guests || [];
      stats.totalGuests += tableGuests.length;
      stats.totalCapacity += table.capacity || 0;
      stats.availableSeats += table.availableSeats || 0;
      
      // Count bride/groom distribution
      tableGuests.forEach(guest => {
        if (guest.side === 'Bride') stats.brideCount++;
        else if (guest.side === 'Groom') stats.groomCount++;
      });
    });
    
    stats.totalAssigned = stats.totalGuests;
    stats.utilization = Math.round((stats.totalAssigned / stats.totalCapacity) * 100);
    
    return stats;
  };

  // Reset all table assignments
  const handleResetAssignments = () => {
    // Important: Create a new object, don't modify the existing one
    const resetTables = {};
    
    // Reset each table to empty
    Object.entries(tables).forEach(([tableName, table]) => {
      resetTables[tableName] = {
        ...table,
        availableSeats: table.capacity,
        guests: []
      };
    });
    
    // Update state with reset tables
    setTables(resetTables);
    setAssignmentComplete(false);
    setValidation(null);
  };

  // Handle manual guest reassignment between tables
  const handleMoveGuest = (guestName, fromTable, toTable) => {
    const updatedTables = moveGuest(guestName, fromTable, toTable);
    
    if (updatedTables) {
      // Re-validate after manual move
      const assignmentInfo = {
        splitFamilies: new Set(),
        unassignedGuests: [],
        disabledGuestsNotInAccessibility: [],
        vipsNotInVipTables: []
      };
      
      const guest = updatedTables[toTable].guests.find(g => g.name === guestName);
      
      // Check if this move affects validation
      if (guest.hasDisability && !toTable.includes('Accessibility') && settings.priorityWeights.disability > 0) {
        assignmentInfo.disabledGuestsNotInAccessibility.push(guest.name);
      }
      
      if (guest.hierarchy && guest.hierarchy.includes('VIP') && !toTable.includes('VIP') && settings.priorityWeights.hierarchy > 0) {
        assignmentInfo.vipsNotInVipTables.push(guest.name);
      }
      
      const updatedValidation = validateAssignments(updatedTables, guests, settings, assignmentInfo);
      setValidation(updatedValidation);
    }
  };

  // Update settings value
  const updateSetting = (category, name, value) => {
    setSettings(prev => {
      if (category) {
        return {
          ...prev,
          [category]: {
            ...prev[category],
            [name]: value
          }
        };
      } else {
        return {
          ...prev,
          [name]: value
        };
      }
    });
  };

  // Apply a preset configuration
  const applyPreset = (presetName) => {
    if (presets[presetName]) {
      setSettings(presets[presetName]);
      setCurrentPreset(presetName);
    }
  };

  // Reset to default settings
  const resetSettings = () => {
    setSettings({
      ...presets.balanced,
      strictHierarchySeparation: false,
      allowSplitFamilies: true,
      balanceTables: true
    });
    setCurrentPreset('');
  };

  return {
    // State
    guests,
    tables,
    validation,
    loading,
    assignmentComplete,
    settings,
    currentPreset,
    
    // Actions
    handleAutoAssign,
    handleResetAssignments,
    updateSetting,
    applyPreset,
    resetSettings,
    handleMoveGuest,
    
    // Helpers
    calculateStatistics,
    getTableColor,
    getGuestSideColor,
    findGuestTableAssignment,
    getFlattenedGuests
  };
};

export default useSeating;