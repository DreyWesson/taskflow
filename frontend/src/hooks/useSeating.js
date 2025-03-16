// // import { useState, useEffect, useRef } from 'react';
import { sampleGuests, sampleTables, presets } from '../components/Dashboard/EventSeating/seed';

// // const useSeating = (initialGuests = [], initialTables = {}) => {
// //   // Use refs to track initialization
// //   const initialized = useRef(false);
  
// //   // State management
// //   const [guests, setGuests] = useState([]);
// //   const [tables, setTables] = useState({});
// //   const [validation, setValidation] = useState(null);
// //   const [loading, setLoading] = useState(false);
// //   const [assignmentComplete, setAssignmentComplete] = useState(false);
// //   const [currentPreset, setCurrentPreset] = useState('balanced');
// //   const [settings, setSettings] = useState(presets.balanced); // Start with balanced preset

// //   // Load data only once during initialization
// //   useEffect(() => {
// //     if (initialized.current) return;
    
// //     if (initialGuests.length === 0) {
// //       setGuests(sampleGuests);
// //     } else {
// //       setGuests(initialGuests);
// //     }
    
// //     if (Object.keys(initialTables).length === 0) {
// //       setTables(sampleTables);
// //     } else {
// //       setTables(initialTables);
// //     }
    
// //     initialized.current = true;
// //   }, [initialGuests, initialTables]);

// //   // Handle auto assignment with improved algorithm
// //   const handleAutoAssign = () => {
// //     setLoading(true);
    
// //     // Using setTimeout to prevent UI from freezing
// //     setTimeout(() => {
// //       try {
// //         // Run the seating algorithm
// //         const result = assignSeating(guests, tables, settings);
        
// //         // Update state with results
// //         setTables(result.tables);
// //         setValidation(result.validation);
// //         setAssignmentComplete(true);
// //       } catch (error) {
// //         console.error("Error in assignment process:", error);
// //       } finally {
// //         setLoading(false);
// //       }
// //     }, 100);
// //   };

// //   // IMPROVED SEATING ALGORITHM
// //   function assignSeating(guests, tables, settings) {
// //     console.log("Starting seating assignment with settings:", settings);
    
// //     // Track assigned guests to prevent double assignments
// //     const assignedGuests = new Set();
    
// //     // Step 1: Create a deep copy of tables to avoid modifying the original
// //     const assignedTables = JSON.parse(JSON.stringify(tables));
    
// //     // Reset all tables first to ensure clean state
// //     Object.keys(assignedTables).forEach(tableName => {
// //       assignedTables[tableName].guests = [];
// //       assignedTables[tableName].availableSeats = assignedTables[tableName].capacity;
// //     });
    
// //     // Step 2: Process all guests (including subguests) into a flat list
// //     const allGuests = flattenGuestList(guests);
// //     console.log(`Total guests to assign: ${allGuests.length}`);
    
// //     // Step 3: Sort guests by priority based on settings
// //     const sortedGuests = sortGuestsByPriority(allGuests, settings);
    
// //     // Step 4: Group guests by family if keeping families together
// //     if (settings.keepFamiliesTogether) {
// //       console.log("Attempting to keep families together");
// //       const familyGroups = createFamilyGroups(guests);
// //       assignFamilyGroups(familyGroups, assignedTables, assignedGuests, settings);
// //     }
    
// //     // Step 5: Assign remaining individual guests
// //     assignRemainingGuests(
// //       sortedGuests.filter(g => !assignedGuests.has(g.name)), 
// //       assignedTables, 
// //       assignedGuests,
// //       settings
// //     );
    
// //     // Step 6: Balance tables if configured
// //     if (settings.balanceTables) {
// //       balanceTables(assignedTables, assignedGuests, settings);
// //     }
    
// //     // Step 7: Validate the assignments
// //     const validation = validateAssignments(assignedTables, guests, settings);
    
// //     // Log assignment stats
// //     console.log(`Assigned ${assignedGuests.size} out of ${allGuests.length} guests`);
// //     if (assignedGuests.size < allGuests.length) {
// //       const unassigned = allGuests.filter(g => !assignedGuests.has(g.name));
// //       console.warn("Unassigned guests:", unassigned.map(g => g.name));
// //     }
    
// //     return {
// //       tables: assignedTables,
// //       validation
// //     };
// //   }
  
// //   /**
// //    * Convert nested guest structure to flat list of all guests
// //    */
// //   function flattenGuestList(guests) {
// //     const flatList = [];
    
// //     guests.forEach(guest => {
// //       // Add main guest
// //       const mainGuest = { ...guest, isMainGuest: true };
// //       delete mainGuest.subGuests;
// //       flatList.push(mainGuest);
      
// //       // Add all subguests if they exist
// //       if (guest.subGuests && guest.subGuests.length > 0) {
// //         guest.subGuests.forEach(subGuest => {
// //           flatList.push({
// //             ...subGuest,
// //             isMainGuest: false,
// //             mainGuestName: guest.name
// //           });
// //         });
// //       }
// //     });
    
// //     return flatList;
// //   }
  
// //   /**
// //    * Calculate a comprehensive priority score for a guest
// //    */
// //   function calculateGuestPriorityScore(guest, settings) {
// //     const { priorityWeights } = settings;
// //     let score = 0;
    
// //     // Apply hierarchy weight proportionally
// //     if (guest.hierarchy && priorityWeights.hierarchy > 0) {
// //       if (guest.hierarchy.includes('VIP (Father)') || guest.hierarchy.includes('VIP (Mother)')) {
// //         score += priorityWeights.hierarchy * 1.2; // Higher weight for parents
// //       } else if (guest.hierarchy.includes('VIP')) {
// //         score += priorityWeights.hierarchy;
// //       } else if (guest.hierarchy.includes('Special Guest')) {
// //         score += priorityWeights.hierarchy * 0.7; // Lower weight for special guests
// //       }
// //     }
    
// //     // Apply other weights
// //     if (guest.hasDisability && priorityWeights.disability) {
// //       score += priorityWeights.disability;
// //     }
    
// //     if (guest.prioritySeating && priorityWeights.prioritySeating) {
// //       score += priorityWeights.prioritySeating;
// //     }
    
// //     if (guest.rsvpStatus === 'Confirmed' && priorityWeights.rsvpStatus) {
// //       score += priorityWeights.rsvpStatus;
// //     }
    
// //     return score;
// //   }
  
// //   /**
// //    * Sort guests by priority based on settings
// //    */
// //   function sortGuestsByPriority(guests, settings) {
// //     return [...guests].sort((a, b) => {
// //       const aScore = calculateGuestPriorityScore(a, settings);
// //       const bScore = calculateGuestPriorityScore(b, settings);
      
// //       // If scores are equal, sort by hierarchy, then name for consistency
// //       if (aScore === bScore) {
// //         if (a.hierarchy && b.hierarchy) {
// //           if (a.hierarchy.includes('VIP') && !b.hierarchy.includes('VIP')) return -1;
// //           if (!a.hierarchy.includes('VIP') && b.hierarchy.includes('VIP')) return 1;
// //         }
// //         return a.name.localeCompare(b.name);
// //       }
      
// //       return bScore - aScore; // Higher score first
// //     });
// //   }
  
// //   /**
// //    * Create groups of guests who should be seated together
// //    */
// //   function createFamilyGroups(guests) {
// //     return guests.map(guest => {
// //       const subGuests = guest.subGuests || [];
// //       const groupSize = 1 + subGuests.length;
      
// //       // Check if any member has special requirements
// //       const hasDisability = guest.hasDisability || subGuests.some(sg => sg.hasDisability);
// //       const needsPrioritySeating = guest.prioritySeating || subGuests.some(sg => sg.prioritySeating);
// //       const isVIP = guest.hierarchy && guest.hierarchy.includes('VIP');
      
// //       return {
// //         mainGuest: guest,
// //         subGuests: subGuests,
// //         size: groupSize,
// //         hasDisability,
// //         needsPrioritySeating,
// //         isVIP,
// //         assigned: false
// //       };
// //     });
// //   }
  
// //   /**
// //    * Calculate score for a table for a specific guest
// //    */
// //   function calculateTableScore(tableName, table, guest, settings) {
// //     const { priorityWeights } = settings;
// //     let score = 0;
    
// //     // VIP table match
// //     if (guest.hierarchy && guest.hierarchy.includes('VIP') && tableName.includes('VIP')) {
// //       score += priorityWeights.hierarchy;
// //     }
    
// //     // Accessibility match
// //     if (guest.hasDisability && tableName.includes('Accessibility')) {
// //       score += priorityWeights.disability;
// //     }
    
// //     // Table preference match
// //     if (guest.tablePreference && tableName.includes(guest.tablePreference)) {
// //       score += priorityWeights.tablePreference;
// //     }
    
// //     // Side compatibility
// //     if (priorityWeights.side > 0 && guest.side) {
// //       const sideScore = calculateSideCompatibility(table, guest.side);
// //       score += sideScore * (priorityWeights.side / 5);
// //     }
    
// //     // Food choice compatibility
// //     if (priorityWeights.foodChoice > 0 && guest.foodChoice) {
// //       const foodScore = calculateFoodCompatibility(table, guest.foodChoice);
// //       score += foodScore * (priorityWeights.foodChoice / 5);
// //     }
    
// //     // Attire compatibility
// //     if (priorityWeights.attire > 0 && guest.attire) {
// //       const attireScore = calculateAttireCompatibility(table, guest.attire);
// //       score += attireScore * (priorityWeights.attire / 5);
// //     }
    
// //     return score;
// //   }
  
// //   /**
// //    * Calculate compatibility score for bride/groom side
// //    */
// //   function calculateSideCompatibility(table, guestSide) {
// //     if (!guestSide || !table.guests || table.guests.length === 0) return 1;
    
// //     // Count sides
// //     const sides = {};
// //     table.guests.forEach(g => {
// //       if (g.side) {
// //         sides[g.side] = (sides[g.side] || 0) + 1;
// //       }
// //     });
    
// //     const brideCount = sides['Bride'] || 0;
// //     const groomCount = sides['Groom'] || 0;
    
// //     // Higher score if more guests from the same side
// //     if (guestSide === 'Bride') {
// //       if (brideCount > groomCount) return 2;
// //       if (brideCount < groomCount) return 0.5;
// //     } else if (guestSide === 'Groom') {
// //       if (groomCount > brideCount) return 2;
// //       if (groomCount < brideCount) return 0.5;
// //     }
    
// //     return 1; // Neutral
// //   }
  
// //   /**
// //    * Calculate compatibility score for food choice
// //    */
// //   function calculateFoodCompatibility(table, guestFood) {
// //     if (!guestFood || !table.guests || table.guests.length === 0) return 1;
    
// //     // Count food choices
// //     const foodChoices = {};
// //     table.guests.forEach(g => {
// //       if (g.foodChoice) {
// //         foodChoices[g.foodChoice] = (foodChoices[g.foodChoice] || 0) + 1;
// //       }
// //     });
    
// //     // Higher score if more guests have the same food choice
// //     const sameChoiceCount = foodChoices[guestFood] || 0;
// //     const totalGuests = table.guests.length;
    
// //     if (sameChoiceCount > totalGuests / 2) return 1.5;
// //     if (sameChoiceCount > 0) return 1.2;
    
// //     return 1; // Neutral
// //   }
  
// //   /**
// //    * Calculate compatibility score for attire
// //    */
// //   function calculateAttireCompatibility(table, guestAttire) {
// //     if (!guestAttire || !table.guests || table.guests.length === 0) return 1;
    
// //     // Count attire types
// //     const attireTypes = {};
// //     table.guests.forEach(g => {
// //       if (g.attire) {
// //         attireTypes[g.attire] = (attireTypes[g.attire] || 0) + 1;
// //       }
// //     });
    
// //     // Higher score if more guests have the same attire
// //     const sameAttireCount = attireTypes[guestAttire] || 0;
// //     const totalGuests = table.guests.length;
    
// //     if (sameAttireCount > totalGuests / 2) return 1.5;
// //     if (sameAttireCount > 0) return 1.2;
    
// //     return 1; // Neutral
// //   }
  
// //   /**
// //    * Find best table for a family group
// //    */
// //   function findBestTableForGroup(group, tables, settings) {
// //     // Filter tables with enough capacity
// //     const candidateTables = Object.entries(tables).filter(([_, table]) => 
// //       table.availableSeats >= group.size
// //     );
    
// //     if (candidateTables.length === 0) return null;
    
// //     // Score tables based on settings
// //     return candidateTables.sort((a, b) => {
// //       const [aName, aTable] = a;
// //       const [bName, bTable] = b;
      
// //       // Calculate scores
// //       let aScore = 0;
// //       let bScore = 0;
      
// //       // VIP table for VIP groups
// //       if (group.isVIP) {
// //         if (aName.includes('VIP')) aScore += settings.priorityWeights.hierarchy;
// //         if (bName.includes('VIP')) bScore += settings.priorityWeights.hierarchy;
// //       }
      
// //       // Accessibility tables for groups with disabilities
// //       if (group.hasDisability) {
// //         if (aName.includes('Accessibility')) aScore += settings.priorityWeights.disability;
// //         if (bName.includes('Accessibility')) bScore += settings.priorityWeights.disability;
// //       }
      
// //       // Table preference
// //       if (group.mainGuest.tablePreference) {
// //         if (aName.includes(group.mainGuest.tablePreference)) {
// //           aScore += settings.priorityWeights.tablePreference;
// //         }
// //         if (bName.includes(group.mainGuest.tablePreference)) {
// //           bScore += settings.priorityWeights.tablePreference;
// //         }
// //       }
      
// //       // Prefer tables with more available seats to fit the whole group comfortably
// //       aScore += Math.min(1, (aTable.availableSeats - group.size) / 2);
// //       bScore += Math.min(1, (bTable.availableSeats - group.size) / 2);
      
// //       return bScore - aScore;
// //     })[0];
// //   }
  
// //   /**
// //    * Assign family groups to tables
// //    */
// //   function assignFamilyGroups(groups, tables, assignedGuests, settings) {
// //     // Sort groups by priority (VIPs first, then by size)
// //     const sortedGroups = [...groups].sort((a, b) => {
// //       // VIPs first
// //       if (a.isVIP && !b.isVIP) return -1;
// //       if (!a.isVIP && b.isVIP) return 1;
      
// //       // Then by disability
// //       if (a.hasDisability && !b.hasDisability) return -1;
// //       if (!a.hasDisability && b.hasDisability) return 1;
      
// //       // Then by size (larger groups first to ensure they get tables)
// //       return b.size - a.size;
// //     });
    
// //     // Try to assign each group
// //     for (const group of sortedGroups) {
// //       // Skip if main guest already assigned
// //       if (assignedGuests.has(group.mainGuest.name)) {
// //         continue;
// //       }
      
// //       // Try to keep the group together
// //       const bestTable = findBestTableForGroup(group, tables, settings);
      
// //       if (bestTable) {
// //         const [tableName, table] = bestTable;
// //         console.log(`Assigning family group ${group.mainGuest.name} (${group.size} members) to ${tableName}`);
        
// //         // Assign main guest
// //         table.guests.push({...group.mainGuest, assigned: true});
// //         assignedGuests.add(group.mainGuest.name);
// //         table.availableSeats--;
        
// //         // Assign subguests
// //         group.subGuests.forEach(subGuest => {
// //           if (!assignedGuests.has(subGuest.name)) {
// //             table.guests.push({...subGuest, assigned: true, mainGuestName: group.mainGuest.name});
// //             assignedGuests.add(subGuest.name);
// //             table.availableSeats--;
// //           }
// //         });
// //       } else if (settings.allowSplitFamilies) {
// //         // If can't assign together and splitting is allowed
// //         console.log(`Splitting family group ${group.mainGuest.name} (can't fit ${group.size} members together)`);
// //         splitFamilyGroup(group, tables, assignedGuests, settings);
// //       }
// //       // If not allowed to split, the group will be handled individually later
// //     }
// //   }
  
// //   /**
// //    * Split a family group across tables if necessary
// //    */
// //   function splitFamilyGroup(group, tables, assignedGuests, settings) {
// //     // Try to find a table for the main guest first
// //     const mainGuestTables = Object.entries(tables).filter(([_, table]) => 
// //       table.availableSeats > 0
// //     );
    
// //     // Score tables for the main guest
// //     const sortedTables = mainGuestTables.sort((a, b) => {
// //       const [aName, aTable] = a;
// //       const [bName, bTable] = b;
      
// //       const aScore = calculateTableScore(aName, aTable, group.mainGuest, settings);
// //       const bScore = calculateTableScore(bName, bTable, group.mainGuest, settings);
      
// //       return bScore - aScore;
// //     });
    
// //     if (sortedTables.length > 0) {
// //       const [tableName, table] = sortedTables[0];
      
// //       // Assign main guest
// //       table.guests.push({...group.mainGuest, assigned: true});
// //       assignedGuests.add(group.mainGuest.name);
// //       table.availableSeats--;
      
// //       // Try to fit as many subguests as possible at the same table
// //       const availableSpace = table.availableSeats;
// //       const subguestsToFit = group.subGuests.slice(0, availableSpace);
      
// //       subguestsToFit.forEach(subGuest => {
// //         if (!assignedGuests.has(subGuest.name)) {
// //           table.guests.push({...subGuest, assigned: true, mainGuestName: group.mainGuest.name});
// //           assignedGuests.add(subGuest.name);
// //           table.availableSeats--;
// //         }
// //       });
      
// //       // Remaining subguests will be handled individually later
// //     }
// //   }
  
// //   /**
// //    * Assign remaining individual guests
// //    */
// //   function assignRemainingGuests(guests, tables, assignedGuests, settings) {
// //     // Sort guests by priority
// //     const sortedGuests = sortGuestsByPriority(guests, settings);
    
// //     for (const guest of sortedGuests) {
// //       if (assignedGuests.has(guest.name)) continue;
      
// //       // Find the best table for this guest
// //       const candidateTables = Object.entries(tables).filter(([_, table]) => 
// //         table.availableSeats > 0
// //       );
      
// //       if (candidateTables.length === 0) {
// //         console.warn(`No available tables for guest ${guest.name}`);
// //         continue;
// //       }
      
// //       // Score each table
// //       const scoredTables = candidateTables.map(([name, table]) => ({
// //         name,
// //         table,
// //         score: calculateTableScore(name, table, guest, settings)
// //       }));
      
// //       // Sort by score (highest first)
// //       scoredTables.sort((a, b) => b.score - a.score);
      
// //       // Assign to the best table
// //       const bestTable = scoredTables[0];
// //       bestTable.table.guests.push({...guest, assigned: true});
// //       assignedGuests.add(guest.name);
// //       bestTable.table.availableSeats--;
      
// //       console.log(`Assigned guest ${guest.name} to ${bestTable.name} (score: ${bestTable.score.toFixed(2)})`);
// //     }
// //   }
  
// //   /**
// //    * Balance tables if needed
// //    */
// //   function balanceTables(tables, assignedGuests, settings) {
// //     if (!settings.balanceTables) return;
    
// //     console.log("Balancing tables...");
    
// //     // Calculate average number of guests per table
// //     const tableCount = Object.keys(tables).length;
// //     const totalAssigned = assignedGuests.size;
// //     const targetAverage = totalAssigned / tableCount;
    
// //     // Find overloaded and underloaded tables
// //     const overloadedTables = Object.entries(tables).filter(([_, table]) => 
// //       table.guests.length > targetAverage + 1
// //     );
    
// //     const underloadedTables = Object.entries(tables).filter(([_, table]) => 
// //       table.guests.length < targetAverage - 1 && table.availableSeats > 0
// //     );
    
// //     // Try to move guests to balance tables
// //     for (const [overTableName, overTable] of overloadedTables) {
// //       for (const [underTableName, underTable] of underloadedTables) {
// //         if (underTable.availableSeats === 0) continue;
        
// //         // Find a guest that could be moved (not VIP, not requiring accessibility if it's an accessibility table)
// //         const movableGuests = overTable.guests.filter(guest => {
// //           // Don't move VIPs from VIP tables
// //           if (guest.hierarchy && guest.hierarchy.includes('VIP') && overTableName.includes('VIP')) {
// //             return false;
// //           }
          
// //           // Don't move guests with disabilities from accessibility tables
// //           if (guest.hasDisability && overTableName.includes('Accessibility')) {
// //             return false;
// //           }
          
// //           // Don't break families if we're trying to keep them together
// //           if (settings.keepFamiliesTogether && !settings.allowSplitFamilies) {
// //             const hasFamily = overTable.guests.some(g => 
// //               g.mainGuestName === guest.name || guest.mainGuestName === g.name
// //             );
// //             if (hasFamily) return false;
// //           }
          
// //           return true;
// //         });
        
// //         if (movableGuests.length > 0) {
// //           // Move the guest with lowest priority
// //           const guestToMove = movableGuests.sort((a, b) => {
// //             const aScore = calculateGuestPriorityScore(a, settings);
// //             const bScore = calculateGuestPriorityScore(b, settings);
// //             return aScore - bScore; // Lower score first (to move)
// //           })[0];
          
// //           // Remove from overloaded table
// //           overTable.guests = overTable.guests.filter(g => g.name !== guestToMove.name);
// //           overTable.availableSeats++;
          
// //           // Add to underloaded table
// //           underTable.guests.push(guestToMove);
// //           underTable.availableSeats--;
          
// //           console.log(`Moved guest ${guestToMove.name} from ${overTableName} to ${underTableName} for balancing`);
          
// //           // Check if we need to continue balancing
// //           if (overTable.guests.length <= targetAverage + 1 || underTable.availableSeats === 0) {
// //             break;
// //           }
// //         }
// //       }
// //     }
// //   }
  
// //   /**
// //    * Validate the seating assignments
// //    */
// //   function validateAssignments(tables, guests, settings) {
// //     const results = {
// //       isValid: true,
// //       issues: [],
// //       warnings: []
// //     };
    
// //     // Get flat list of all guests
// //     const allGuests = flattenGuestList(guests);
    
// //     // Build a map of which table each guest is assigned to
// //     const guestTableMap = new Map();
// //     Object.entries(tables).forEach(([tableName, table]) => {
// //       (table.guests || []).forEach(guest => {
// //         guestTableMap.set(guest.name, tableName);
// //       });
// //     });
    
// //     // Check for unassigned guests
// //     const unassignedGuests = allGuests.filter(g => !guestTableMap.has(g.name));
// //     if (unassignedGuests.length > 0) {
// //       results.warnings.push({
// //         type: 'Unassigned',
// //         message: `${unassignedGuests.length} guests could not be assigned due to space limitations`
// //       });
// //     }
    
// //     // Check for family separation if family grouping is enabled
// //     if (settings.keepFamiliesTogether && !settings.allowSplitFamilies) {
// //       // Group by main guest
// //       const familyGroups = new Map();
// //       allGuests.forEach(guest => {
// //         const familyId = guest.mainGuestName || guest.name;
// //         if (!familyGroups.has(familyId)) {
// //           familyGroups.set(familyId, []);
// //         }
// //         familyGroups.get(familyId).push(guest);
// //       });
      
// //       // Check if all family members are at the same table
// //       familyGroups.forEach((members, familyId) => {
// //         if (members.length <= 1) return;
        
// //         const tables = new Set();
// //         members.forEach(member => {
// //           if (guestTableMap.has(member.name)) {
// //             tables.add(guestTableMap.get(member.name));
// //           }
// //         });
        
// //         if (tables.size > 1) {
// //           const mainGuest = members.find(m => m.name === familyId);
// //           if (mainGuest) {
// //             results.warnings.push({
// //               type: 'Family Separation',
// //               message: `Family of ${mainGuest.name} is split across ${tables.size} tables`
// //             });
// //           }
// //         }
// //       });
// //     }
    
// //     // Check if guests with disabilities are at accessibility tables
// //     allGuests.filter(g => g.hasDisability).forEach(guest => {
// //       const tableName = guestTableMap.get(guest.name);
// //       if (tableName && !tableName.includes('Accessibility')) {
// //         results.warnings.push({
// //           type: 'Accessibility',
// //           message: `Guest ${guest.name} has a disability but is not at an accessibility table`
// //         });
// //       }
// //     });
    
// //     // Check if VIPs are at VIP tables
// //     if (settings.priorityWeights.hierarchy > 5) {
// //       allGuests.filter(g => g.hierarchy && g.hierarchy.includes('VIP')).forEach(guest => {
// //         const tableName = guestTableMap.get(guest.name);
// //         if (tableName && !tableName.includes('VIP')) {
// //           results.warnings.push({
// //             type: 'VIP Placement',
// //             message: `VIP guest ${guest.name} is not at a VIP table`
// //           });
// //         }
// //       });
// //     }
    
// //     return results;
// //   }

// //   // Calculate seating statistics
// //   const calculateStatistics = () => {
// //     const stats = {
// //       totalGuests: 0,
// //       totalAssigned: 0,
// //       totalCapacity: 0,
// //       availableSeats: 0,
// //       utilization: 0,
// //       brideCount: 0,
// //       groomCount: 0
// //     };
    
// //     // Count total guests, capacity and utilization
// //     Object.entries(tables).forEach(([tableName, table]) => {
// //       const tableGuests = table.guests || [];
// //       stats.totalGuests += tableGuests.length;
// //       stats.totalCapacity += table.capacity || 0;
// //       stats.availableSeats += table.availableSeats || 0;
      
// //       // Count bride/groom distribution
// //       tableGuests.forEach(guest => {
// //         if (guest.side === 'Bride') stats.brideCount++;
// //         else if (guest.side === 'Groom') stats.groomCount++;
// //       });
// //     });
    
// //     stats.totalAssigned = stats.totalGuests;
// //     stats.utilization = Math.round((stats.totalAssigned / stats.totalCapacity) * 100);
    
// //     return stats;
// //   };

// //   // Reset all table assignments
// //   const handleResetAssignments = () => {
// //     // Important: Create a new object, don't modify the existing one
// //     const resetTables = {};
    
// //     // Reset each table to empty
// //     Object.entries(tables).forEach(([tableName, table]) => {
// //       resetTables[tableName] = {
// //         ...table,
// //         availableSeats: table.capacity,
// //         guests: []
// //       };
// //     });
    
// //     // Update state with reset tables
// //     setTables(resetTables);
// //     setAssignmentComplete(false);
// //     setValidation(null);
// //   };

// //   // Handle manual guest reassignment between tables
// //   const handleMoveGuest = (guestName, fromTable, toTable) => {
// //     if (!tables[fromTable] || !tables[toTable]) return;
    
// //     // Find the guest in the source table
// //     const guestIndex = tables[fromTable].guests.findIndex(g => g.name === guestName);
// //     if (guestIndex === -1) return;
    
// //     // Check if target table has space
// //     if (tables[toTable].availableSeats <= 0) return;
    
// //     // Create updated tables object
// //     const updatedTables = {...tables};
    
// //     // Get the guest and remove from source table
// //     const guest = {...updatedTables[fromTable].guests[guestIndex]};
// //     updatedTables[fromTable].guests.splice(guestIndex, 1);
// //     updatedTables[fromTable].availableSeats++;
    
// //     // Add to target table
// //     updatedTables[toTable].guests.push(guest);
// //     updatedTables[toTable].availableSeats--;
    
// //     // Update state
// //     setTables(updatedTables);
    
// //     // Re-validate after manual move
// //     const updatedValidation = validateAssignments(updatedTables, guests, settings);
// //     setValidation(updatedValidation);
// //   };

// //   // Update settings value
// //   const updateSetting = (category, name, value) => {
// //     setSettings(prev => {
// //       if (category) {
// //         return {
// //           ...prev,
// //           [category]: {
// //             ...prev[category],
// //             [name]: value
// //           }
// //         };
// //       } else {
// //         return {
// //           ...prev,
// //           [name]: value
// //         };
// //       }
// //     });
// //   };

// //   // Apply a preset configuration
// //   const applyPreset = (presetName) => {
// //     if (presets[presetName]) {
// //       setSettings(presets[presetName]);
// //       setCurrentPreset(presetName);
// //     }
// //   };

// //   // Reset to default settings
// //   const resetSettings = () => {
// //     setSettings({
// //       keepFamiliesTogether: true,
// //       priorityWeights: {
// //         familyGroup: 15,
// //         hierarchy: 10,
// //         disability: 9,
// //         prioritySeating: 8,
// //         side: 7,
// //         foodChoice: 5,
// //         attire: 3,
// //         rsvpStatus: 8,
// //         tablePreference: 6
// //       },
// //       strictHierarchySeparation: false,
// //       allowSplitFamilies: true,
// //       balanceTables: true
// //     });
// //     setCurrentPreset('');
// //   };

// //   // Helper functions for UI display
// //   const getTableColor = (tableName) => {
// //     if (tableName.includes('VIP')) return 'border-red-400';
// //     if (tableName.includes('Accessibility')) return 'border-blue-400';
// //     return 'border-green-400';
// //   };

// //   const getGuestSideColor = (side) => {
// //     if (side === 'Bride') return 'bg-pink-500';
// //     if (side === 'Groom') return 'bg-blue-500';
// //     return 'bg-gray-500';
// //   };

// //   // Find table assignment for a guest
// //   const findGuestTableAssignment = (guestName) => {
// //     let assignedTable = "Not assigned";
    
// //     Object.entries(tables).forEach(([tableName, table]) => {
// //       if (table.guests && table.guests.some(g => g.name === guestName)) {
// //         assignedTable = tableName;
// //       }
// //     });
    
// //     return assignedTable;
// //   };

// //   // Get all flattened guests (main guests and subguests in a single array)
// //   const getFlattenedGuests = () => {
// //     const flattenedGuests = [];
    
// //     guests.forEach(guest => {
// //       flattenedGuests.push({...guest, isMainGuest: true});
      
// //       if (guest.subGuests) {
// //         guest.subGuests.forEach(subGuest => {
// //           flattenedGuests.push({
// //             ...subGuest, 
// //             isMainGuest: false,
// //             mainGuest: guest.name
// //           });
// //         });
// //       }
// //     });
    
// //     return flattenedGuests;
// //   };

// //   return {
// //     // State
// //     guests,
// //     tables,
// //     validation,
// //     loading,
// //     assignmentComplete,
// //     settings,
// //     currentPreset,
    
// //     // Actions
// //     handleAutoAssign,
// //     handleResetAssignments,
// //     updateSetting,
// //     applyPreset,
// //     resetSettings,
// //     handleMoveGuest,
    
// //     // Helpers
// //     calculateStatistics,
// //     getTableColor,
// //     getGuestSideColor,
// //     findGuestTableAssignment,
// //     getFlattenedGuests
// //   };
// // };

// // export default useSeating;

// import { useState, useEffect, useRef } from 'react';
// // import { sampleGuests, sampleTables, presets } from '../EventSeating/seed';

// const useSeating = (initialGuests = [], initialTables = {}) => {
//   // Use refs to track initialization
//   const initialized = useRef(false);
  
//   // State management
//   const [guests, setGuests] = useState([]);
//   const [tables, setTables] = useState({});
//   const [validation, setValidation] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [assignmentComplete, setAssignmentComplete] = useState(false);
//   const [currentPreset, setCurrentPreset] = useState('balanced');
//   const [settings, setSettings] = useState(presets.balanced); // Start with balanced preset

//   // Load data only once during initialization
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

//   // IMPROVED SEATING ALGORITHM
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
    
//     // Sort guests by priority based on settings
//     const sortedGuests = sortGuestsByPriority(allGuests, settings);
    
//     // Create tracker for families that were split
//     const splitFamilies = new Set();
//     const assignmentDetails = {
//       unassignedGuests: [],
//       splitFamilies: splitFamilies,
//       disabledGuestsNotInAccessibility: [],
//       vipsNotInVipTables: []
//     };
    
//     if (settings.keepFamiliesTogether && settings.priorityWeights.familyGroup > 0) {
//       console.log("Family grouping is prioritized");
//       // Group guests by family
//       const familyGroups = createFamilyGroups(guests);
      
//       // IMPROVEMENT 1: Enhanced family assignment with better handling of large families
//       assignFamilyGroups(familyGroups, assignedTables, assignedGuests, settings, splitFamilies);
//     }
    
//     // Assign remaining individual guests
//     assignRemainingGuests(
//       sortedGuests.filter(g => !assignedGuests.has(g.name)), 
//       assignedTables, 
//       assignedGuests,
//       settings,
//       assignmentDetails
//     );
    
//     // Balance tables if configured
//     if (settings.balanceTables) {
//       balanceTables(assignedTables, assignedGuests, settings);
//     }
    
//     // Validate the assignments with improved context
//     const validation = validateAssignments(assignedTables, guests, settings, assignmentDetails);
    
//     // Log assignment stats
//     console.log(`Assigned ${assignedGuests.size} out of ${allGuests.length} guests`);
//     if (assignedGuests.size < allGuests.length) {
//       const unassigned = allGuests.filter(g => !assignedGuests.has(g.name));
//       console.warn("Unassigned guests:", unassigned.map(g => g.name));
//       assignmentDetails.unassignedGuests = unassigned;
//     }
    
//     return {
//       tables: assignedTables,
//       validation
//     };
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
//    * Sort guests by priority based on settings
//    */
//   function sortGuestsByPriority(guests, settings) {
//     return [...guests].sort((a, b) => {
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
      
//       // IMPROVEMENT: Track family name for easier identification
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
//    * Calculate score for a table for a specific guest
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
    
//     // IMPROVEMENT: Family member compatibility - prefer tables with family members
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
//    * IMPROVEMENT: Find the best table distribution for a large family
//    * This function tries to minimize the number of tables a family is split across
//    */
//   function findBestTableDistributionForFamily(group, tables, settings) {
//     const familySize = group.size;
//     const tableEntries = Object.entries(tables);
    
//     // If any single table can fit the entire family, use that
//     const largeEnoughTables = tableEntries
//       .filter(([_, table]) => table.availableSeats >= familySize)
//       .sort((a, b) => {
//         // Sort by special considerations first
//         const aName = a[0];
//         const bName = b[0];
        
//         // Consider VIP status if group is VIP
//         if (group.isVIP && settings.priorityWeights.hierarchy > 0) {
//           if (aName.includes('VIP') && !bName.includes('VIP')) return -1;
//           if (!aName.includes('VIP') && bName.includes('VIP')) return 1;
//         }
        
//         // Consider accessibility if group has disability
//         if (group.hasDisability && settings.priorityWeights.disability > 0) {
//           if (aName.includes('Accessibility') && !bName.includes('Accessibility')) return -1;
//           if (!aName.includes('Accessibility') && bName.includes('Accessibility')) return 1;
//         }
        
//         // Then sort by available seats (prefer tables with more available seats)
//         return b[1].availableSeats - a[1].availableSeats;
//       });
    
//     if (largeEnoughTables.length > 0) {
//       return [{
//         table: largeEnoughTables[0],
//         members: [...group.subGuests, group.mainGuest]
//       }];
//     }
    
//     // If no single table can accommodate the family, find the optimal distribution
//     // Sort tables by available seats (descending)
//     const sortedTables = [...tableEntries].sort((a, b) => 
//       b[1].availableSeats - a[1].availableSeats
//     );
    
//     // Create a distribution plan
//     const distribution = [];
//     const allMembers = [...group.subGuests, group.mainGuest];
//     let remainingMembers = [...allMembers];
    
//     // First, see if we can put the main guest with most family members
//     for (const [tableName, table] of sortedTables) {
//       if (table.availableSeats === 0) continue;
      
//       // How many members can fit at this table
//       const spaceAvailable = table.availableSeats;
      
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
//           table: [tableName, table],
//           members: membersToAssign
//         });
//       } else {
//         // For subsequent tables, just add as many as will fit
//         const membersToAssign = remainingMembers.slice(0, spaceAvailable);
//         remainingMembers = remainingMembers.slice(spaceAvailable);
        
//         distribution.push({
//           table: [tableName, table],
//           members: membersToAssign
//         });
//       }
      
//       // If all members assigned, break
//       if (remainingMembers.length === 0) break;
//     }
    
//     return distribution;
//   }
  
//   /**
//    * IMPROVEMENT: Assign family groups with enhanced logic for large families
//    */
//   function assignFamilyGroups(groups, tables, assignedGuests, settings, splitFamilies) {
//     console.log(`Assigning ${groups.length} family groups`);
    
//     // Sort groups by size (larger first) and priority
//     const sortedGroups = [...groups].sort((a, b) => {
//       // Sort by family size if family grouping matters
//       if (settings.priorityWeights.familyGroup > 0) {
//         if (a.size !== b.size) return b.size - a.size;
//       }
      
//       // VIPs first if hierarchy matters
//       if (settings.priorityWeights.hierarchy > 0) {
//         if (a.isVIP && !b.isVIP) return -1;
//         if (!a.isVIP && b.isVIP) return 1;
//       }
      
//       // Disability needs next if disability matters
//       if (settings.priorityWeights.disability > 0) {
//         if (a.hasDisability && !b.hasDisability) return -1;
//         if (!a.hasDisability && b.hasDisability) return 1;
//       }
      
//       return 0;
//     });
    
//     // Process each family group
//     for (const group of sortedGroups) {
//       // Skip if main guest already assigned
//       if (assignedGuests.has(group.mainGuest.name)) {
//         continue;
//       }
      
//       console.log(`Processing family group: ${group.mainGuest.name} with ${group.size} members`);
      
//       // Check if any family members are already assigned
//       const alreadyAssignedMembers = group.subGuests.filter(sg => 
//         assignedGuests.has(sg.name)
//       );
      
//       if (alreadyAssignedMembers.length > 0) {
//         console.log(`${alreadyAssignedMembers.length} members of this family already assigned`);
//       }
      
//       // Try to keep as much of the family together as possible
//       const tableDistribution = findBestTableDistributionForFamily(group, tables, settings);
      
//       // If we found a distribution
//       if (tableDistribution.length > 0) {
//         console.log(`Family will be distributed across ${tableDistribution.length} tables`);
        
//         if (tableDistribution.length > 1 && settings.keepFamiliesTogether) {
//           // Record that this family was split
//           splitFamilies.add(group.mainGuest.name);
//         }
        
//         // Assign members according to the distribution
//         tableDistribution.forEach(distribution => {
//           const [tableName, table] = distribution.table;
          
//           distribution.members.forEach(member => {
//             if (assignedGuests.has(member.name)) return;
            
//             // Add relationship info for validation
//             const guestToAssign = {...member};
            
//             // Set family relationship for subguests
//             if (member !== group.mainGuest) {
//               guestToAssign.mainGuestName = group.mainGuest.name;
//             }
            
//             console.log(`Assigning ${member.name} to ${tableName}`);
//             table.guests.push({...guestToAssign, assigned: true});
//             assignedGuests.add(member.name);
//             table.availableSeats--;
//           });
//         });
//       } else {
//         console.warn(`Could not find table distribution for family of ${group.mainGuest.name}`);
//       }
//     }
//   }
  
//   /**
//    * Assign remaining individual guests
//    */
//   function assignRemainingGuests(guests, tables, assignedGuests, settings, assignmentDetails) {
//     console.log(`Assigning ${guests.length} remaining individual guests`);
    
//     // Sort guests by priority
//     const sortedGuests = sortGuestsByPriority(guests, settings);
    
//     for (const guest of sortedGuests) {
//       if (assignedGuests.has(guest.name)) continue;
      
//       // Find the best table for this guest
//       const candidateTables = Object.entries(tables).filter(([_, table]) => 
//         table.availableSeats > 0
//       );
      
//       if (candidateTables.length === 0) {
//         console.warn(`No available tables for guest ${guest.name}`);
//         continue;
//       }
      
//       // Score each table
//       const scoredTables = candidateTables.map(([name, table]) => ({
//         name,
//         table,
//         score: calculateTableScore(name, table, guest, settings)
//       }));
      
//       // Sort by score (highest first)
//       scoredTables.sort((a, b) => b.score - a.score);
      
//       // Assign to the best table
//       const bestTable = scoredTables[0];
//       bestTable.table.guests.push({...guest, assigned: true});
//       assignedGuests.add(guest.name);
//       bestTable.table.availableSeats--;
      
//       // Track special cases for improved validation
//       if (guest.hasDisability && settings.priorityWeights.disability > 0 && 
//           !bestTable.name.includes('Accessibility')) {
//         assignmentDetails.disabledGuestsNotInAccessibility.push(guest.name);
//       }
      
//       if (guest.hierarchy && guest.hierarchy.includes('VIP') && 
//           settings.priorityWeights.hierarchy > 0 && !bestTable.name.includes('VIP')) {
//         assignmentDetails.vipsNotInVipTables.push(guest.name);
//       }
      
//       console.log(`Assigned guest ${guest.name} to ${bestTable.name} (score: ${bestTable.score.toFixed(2)})`);
//     }
//   }
  
//   /**
//    * Balance tables if needed
//    */
//   function balanceTables(tables, assignedGuests, settings) {
//     if (!settings.balanceTables) return;
    
//     console.log("Balancing tables...");
    
//     // Calculate average number of guests per table
//     const tableCount = Object.keys(tables).length;
//     const totalAssigned = Array.from(assignedGuests).length;
//     const targetAverage = totalAssigned / tableCount;
    
//     // Find overloaded and underloaded tables
//     const overloadedTables = Object.entries(tables).filter(([_, table]) => 
//       table.guests.length > targetAverage + 1
//     );
    
//     const underloadedTables = Object.entries(tables).filter(([_, table]) => 
//       table.guests.length < targetAverage - 1 && table.availableSeats > 0
//     );
    
//     // Try to move guests to balance tables
//     for (const [overTableName, overTable] of overloadedTables) {
//       for (const [underTableName, underTable] of underloadedTables) {
//         if (underTable.availableSeats === 0) continue;
        
//         // Find a guest that could be moved (not VIP, not requiring accessibility if it's an accessibility table)
//         const movableGuests = overTable.guests.filter(guest => {
//           // Don't move VIPs from VIP tables
//           if (guest.hierarchy && guest.hierarchy.includes('VIP') && 
//               overTableName.includes('VIP') && 
//               !underTableName.includes('VIP') && 
//               settings.priorityWeights.hierarchy > 0) {
//             return false;
//           }
          
//           // Don't move guests with disabilities from accessibility tables
//           if (guest.hasDisability && overTableName.includes('Accessibility') && 
//               !underTableName.includes('Accessibility') && 
//               settings.priorityWeights.disability > 0) {
//             return false;
//           }
          
//           // Don't break families if we're trying to keep them together
//           if (settings.keepFamiliesTogether && settings.priorityWeights.familyGroup > 0) {
//             // Check if any family members would remain at this table
//             const hasFamily = overTable.guests.some(g => 
//               (g.mainGuestName === guest.name || guest.mainGuestName === g.name) && g !== guest
//             );
//             if (hasFamily) return false;
//           }
          
//           return true;
//         });
        
//         if (movableGuests.length > 0) {
//           // Move the guest with lowest priority
//           const guestToMove = movableGuests.sort((a, b) => {
//             const aScore = calculateGuestPriorityScore(a, settings);
//             const bScore = calculateGuestPriorityScore(b, settings);
//             return aScore - bScore; // Lower score first (to move)
//           })[0];
          
//           // Remove from overloaded table
//           overTable.guests = overTable.guests.filter(g => g.name !== guestToMove.name);
//           overTable.availableSeats++;
          
//           // Add to underloaded table
//           underTable.guests.push(guestToMove);
//           underTable.availableSeats--;
          
//           console.log(`Moved guest ${guestToMove.name} from ${overTableName} to ${underTableName} for balancing`);
          
//           // Check if we need to continue balancing
//           if (overTable.guests.length <= targetAverage + 1 || underTable.availableSeats === 0) {
//             break;
//           }
//         }
//       }
//     }
//   }
  
//   /**
//    * IMPROVEMENT: Enhanced validation that respects settings priorities
//    */
//   function validateAssignments(tables, guests, settings, assignmentDetails) {
//     const results = {
//       isValid: true,
//       issues: [],
//       warnings: []
//     };
    
//     // Get flat list of all guests
//     const allGuests = flattenGuestList(guests);
    
//     // Build a map of which table each guest is assigned to
//     const guestTableMap = new Map();
//     Object.entries(tables).forEach(([tableName, table]) => {
//       (table.guests || []).forEach(guest => {
//         guestTableMap.set(guest.name, tableName);
//       });
//     });
    
//     // Check for unassigned guests
//     const unassignedGuests = allGuests.filter(g => !guestTableMap.has(g.name));
//     if (unassignedGuests.length > 0) {
//       results.warnings.push({
//         type: 'Unassigned',
//         message: `${unassignedGuests.length} guests could not be assigned due to space limitations`
//       });
//     }
    
//     // Check for family separation if family grouping is enabled and has a priority
//     if (settings.keepFamiliesTogether && settings.priorityWeights.familyGroup > 0) {
//       // Create a map of family names to all members
//       const familyGroups = new Map();
      
//       // Group original guests by family name
//       guests.forEach(guest => {
//         const familyName = guest.name.split(' ').pop();
//         if (!familyGroups.has(familyName)) {
//           familyGroups.set(familyName, {
//             mainGuest: guest.name,
//             members: [guest.name],
//             tables: new Set()
//           });
//         } else {
//           familyGroups.get(familyName).members.push(guest.name);
//         }
        
//         // Add subguests
//         if (guest.subGuests) {
//           guest.subGuests.forEach(sg => {
//             familyGroups.get(familyName).members.push(sg.name);
//           });
//         }
//       });
      
//       // Check which tables each family is assigned to
//       familyGroups.forEach(family => {
//         family.members.forEach(memberName => {
//           const tableName = guestTableMap.get(memberName);
//           if (tableName) {
//             family.tables.add(tableName);
//           }
//         });
//       });
      
//       // Report families that are split
//       familyGroups.forEach((family, familyName) => {
//         // Only check families with more than one member
//         if (family.members.length <= 1 || family.tables.size <= 1) return;
        
//         // Check if this was one of the families identified as split
//         if (assignmentDetails.splitFamilies.has(family.mainGuest)) {
//           results.warnings.push({
//             type: 'Family Separation',
//             message: `Family of ${family.mainGuest} is split across ${family.tables.size} tables due to table capacity constraints`,
//             details: {
//               mainGuest: family.mainGuest,
//               tableCount: family.tables.size,
//               reason: "Table capacity constraints"
//             }
//           });
//         }
//       });
//     }
    
//     // Check if guests with disabilities are at accessibility tables, only if disability has a weight
//     if (settings.priorityWeights.disability > 0) {
//       allGuests.filter(g => g.hasDisability).forEach(guest => {
//         const tableName = guestTableMap.get(guest.name);
//         if (tableName && !tableName.includes('Accessibility')) {
//           results.warnings.push({
//             type: 'Accessibility',
//             message: `Guest ${guest.name} has a disability but is not at an accessibility table`,
//             details: {
//               guest: guest.name,
//               assignedTable: tableName,
//               severity: settings.priorityWeights.disability > 5 ? "High" : "Medium"
//             }
//           });
//         }
//       });
//     } else if (settings.priorityWeights.disability === 0 && assignmentDetails.disabledGuestsNotInAccessibility.length > 0) {
//       // Add a single contextual warning if disability weight is zero but we have disabled guests not in accessibility tables
//       results.warnings.push({
//         type: 'Accessibility (Low Priority)',
//         message: `Some guests with disabilities are not at accessibility tables (expected since accessibility has priority weight of 0)`,
//         details: {
//           count: assignmentDetails.disabledGuestsNotInAccessibility.length,
//           severity: "Low"
//         }
//       });
//     }
    
//     // Check if VIPs are at VIP tables, only if hierarchy has a weight
//     if (settings.priorityWeights.hierarchy > 0) {
//       allGuests.filter(g => g.hierarchy && g.hierarchy.includes('VIP')).forEach(guest => {
//         const tableName = guestTableMap.get(guest.name);
//         if (tableName && !tableName.includes('VIP')) {
//           results.warnings.push({
//             type: 'VIP Placement',
//             message: `VIP guest ${guest.name} is not at a VIP table`,
//             details: {
//               guest: guest.name,
//               assignedTable: tableName,
//               severity: settings.priorityWeights.hierarchy > 5 ? "High" : "Medium"
//             }
//           });
//         }
//       });
//     } else if (settings.priorityWeights.hierarchy === 0 && assignmentDetails.vipsNotInVipTables.length > 0) {
//       // Add a single contextual warning if hierarchy weight is zero but we have VIPs not in VIP tables
//       results.warnings.push({
//         type: 'VIP Placement (Low Priority)',
//         message: `Some VIP guests are not at VIP tables (expected since hierarchy has priority weight of 0)`,
//         details: {
//           count: assignmentDetails.vipsNotInVipTables.length,
//           severity: "Low"
//         }
//       });
//     }
    
//     return results;
//   }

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
//     const updatedValidation = validateAssignments(updatedTables, guests, settings, {
//       splitFamilies: new Set(),
//       disabledGuestsNotInAccessibility: [],
//       vipsNotInVipTables: []
//     });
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
//       keepFamiliesTogether: true,
//       priorityWeights: {
//         familyGroup: 15,
//         hierarchy: 10,
//         disability: 9,
//         prioritySeating: 8,
//         side: 7,
//         foodChoice: 5,
//         attire: 3,
//         rsvpStatus: 8,
//         tablePreference: 6
//       },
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

import { useState, useEffect, useRef } from 'react';
// import { sampleGuests, sampleTables, presets } from '../EventSeating/seed';

const useSeating = (initialGuests = [], initialTables = {}) => {
  // Use refs to track initialization
  const initialized = useRef(false);
  
  // State management
  const [guests, setGuests] = useState([]);
  const [tables, setTables] = useState({});
  const [validation, setValidation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [assignmentComplete, setAssignmentComplete] = useState(false);
  const [currentPreset, setCurrentPreset] = useState('balanced');
  const [settings, setSettings] = useState(presets.balanced); // Start with balanced preset

  // Load data only once during initialization
  useEffect(() => {
    if (initialized.current) return;
    
    if (initialGuests.length === 0) {
      setGuests(sampleGuests);
    } else {
      setGuests(initialGuests);
    }
    
    if (Object.keys(initialTables).length === 0) {
      setTables(sampleTables);
    } else {
      setTables(initialTables);
    }
    
    initialized.current = true;
  }, [initialGuests, initialTables]);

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

  /**
   * Main seating assignment function
   */
  function assignSeating(guests, tables, settings) {
    console.log("Starting seating assignment with settings:", settings);
    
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
  }
  
  /**
   * Log assignment results for debugging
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
   * Handle priority assignments for accessibility and special needs
   */
  function handlePriorityAssignments(guests, tables, assignedGuests, settings, assignmentInfo) {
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
          
          console.log(`Assigned guest with special needs ${guest.name} to ${tableName}`);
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
  function handleVIPAssignments(guests, tables, assignedGuests, settings, assignmentInfo) {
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
          
          console.log(`Assigned VIP guest ${guest.name} to ${tableName}`);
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
   * Create groups of guests who should be seated together
   */
  function createFamilyGroups(guests) {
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
  
  /**
   * Calculate a comprehensive priority score for a guest
   */
  function calculateGuestPriorityScore(guest, settings) {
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
   * Calculate table score for a guest based on settings and compatibility
   */
  function calculateTableScore(tableName, table, guest, settings) {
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
   * Calculate family compatibility score
   */
  function calculateFamilyCompatibility(table, guest) {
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
   * Calculate compatibility score for bride/groom side
   */
  function calculateSideCompatibility(table, guestSide) {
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
  function calculateFoodCompatibility(table, guestFood) {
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
  function calculateAttireCompatibility(table, guestAttire) {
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
   * Find the best table distribution for a family that balances with other priorities
   */
  function findOptimalDistribution(group, tables, settings) {
    const familySize = group.size;
    const tableEntries = Object.entries(tables);
    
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
      return [{
        tableInfo: largeEnoughTables[0],
        members: [...group.subGuests, group.mainGuest]
      }];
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
    const allMembers = [...group.subGuests, group.mainGuest];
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
    
    return distribution;
  }
  
  /**
   * Assign family groups with balancing other priorities
   */
  function assignFamilyGroups(groups, tables, assignedGuests, settings, assignmentInfo) {
    console.log(`Assigning ${groups.length} family groups with family priority weight: ${settings.priorityWeights.familyGroup}`);
    
    // Sort groups by priority, considering multiple factors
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
        
        if (tableDistribution.length > 1 && settings.keepFamiliesTogether && settings.priorityWeights.familyGroup > 0) {
          // Record that this family was split
          assignmentInfo.splitFamilies.add(group.mainGuest.name);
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
  function assignRemainingGuests(guests, tables, assignedGuests, settings, assignmentInfo) {
    if (guests.length === 0) return;
    
    console.log(`Assigning ${guests.length} remaining individual guests`);
    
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
        
        console.log(`Assigned guest ${guest.name} to ${bestTable.name} (score: ${bestTable.score.toFixed(2)})`);
      } else {
        console.warn(`No available tables for guest ${guest.name}`);
        assignmentInfo.unassignedGuests.push(guest);
      }
    }
  }
  
  /**
   * Balance tables while respecting constraints
   */
  function balanceTables(tables, assignedGuests, settings, assignmentInfo) {
    if (!settings.balanceTables) return;
    
    console.log("Balancing tables...");
    
    // Calculate average number of guests per table
    const tableCount = Object.keys(tables).length;
    const totalAssigned = Array.from(assignedGuests).length;
    const targetAverage = totalAssigned / tableCount;
    
    console.log(`Target average: ${targetAverage.toFixed(1)} guests per table`);
    
    // Find overloaded and underloaded tables
    const overloadedTables = Object.entries(tables)
      .filter(([_, table]) => table.guests.length > targetAverage + 1)
      .sort((a, b) => b[1].guests.length - a[1].guests.length);
    
    const underloadedTables = Object.entries(tables)
      .filter(([_, table]) => table.guests.length < targetAverage - 1 && table.availableSeats > 0)
      .sort((a, b) => a[1].guests.length - b[1].guests.length);
    
    console.log(`Found ${overloadedTables.length} overloaded tables and ${underloadedTables.length} underloaded tables`);
    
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
          console.log(`Balanced tables by moving ${guestToMove.name} from ${overTableName} to ${underTableName}`);
          
          // Check if this table is now balanced
          if (overTable.guests.length <= targetAverage + 1 || underTable.availableSeats === 0) {
            break;
          }
        }
      }
    }
    
    console.log(`Made ${balancingCount} moves to balance tables`);
  }
  
  /**
   * Find guests who can be moved based on constraints
   */
  function findMovableGuests(table, tableName, targetTableName, settings) {
    return table.guests.filter(guest => {
      // Don't move VIPs from VIP tables to non-VIP tables if hierarchy matters
      if (guest.hierarchy && guest.hierarchy.includes('VIP') && 
          tableName.includes('VIP') && 
          !targetTableName.includes('VIP') && 
          settings.priorityWeights.hierarchy > 0) {
        return false;
      }
      
      // Don't move guests with disabilities from accessibility tables if disability matters
      if (guest.hasDisability && 
          tableName.includes('Accessibility') && 
          !targetTableName.includes('Accessibility') && 
          settings.priorityWeights.disability > 0) {
        return false;
      }
      
      // Don't break families if family grouping matters
      if (settings.keepFamiliesTogether && settings.priorityWeights.familyGroup > 0) {
        // Check if any family members would remain at this table
        const hasFamily = table.guests.some(g => 
          (g.name !== guest.name) && 
          ((g.mainGuestName === guest.name) || 
           (guest.mainGuestName === g.name) ||
           (g.name.split(' ').pop() === guest.name.split(' ').pop()))
        );
        
        if (hasFamily) return false;
      }
      
      return true;
    });
  }
  
  /**
   * Find the best guest to move for balancing based on priorities
   */
  function findBestGuestToMove(guests, fromTable, toTable, settings) {
    // Calculate move costs based on priorities
    const scoredGuests = guests.map(guest => {
      // Lower score = better to move
      let score = 0;
      
      // Consider hierarchy
      if (settings.priorityWeights.hierarchy > 0 && guest.hierarchy) {
        if (guest.hierarchy.includes('VIP')) {
          score += settings.priorityWeights.hierarchy;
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
      
      // Consider RSVP status
      if (settings.priorityWeights.rsvpStatus > 0 && guest.rsvpStatus === 'Confirmed') {
        score += settings.priorityWeights.rsvpStatus * 0.5;
      }
      
      return { guest, score };
    });
    
    // Sort by score (lower is better to move)
    scoredGuests.sort((a, b) => a.score - b.score);
    
    return scoredGuests[0].guest;
  }
  
  /**
   * Validate the seating assignments with contextual information
   */
  function validateAssignments(tables, guests, settings, assignmentInfo) {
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
    
    // Check for unassigned guests
    if (assignmentInfo.unassignedGuests.length > 0) {
      results.warnings.push({
        type: 'Unassigned Guests',
        message: `${assignmentInfo.unassignedGuests.length} guests could not be assigned due to space limitations`,
        details: {
          count: assignmentInfo.unassignedGuests.length,
          guests: assignmentInfo.unassignedGuests.map(g => g.name)
        }
      });
    }
    
    // Check for family separation if family grouping is enabled and has a priority
    if (settings.keepFamiliesTogether && settings.priorityWeights.familyGroup > 0) {
      // Report families that are split
      assignmentInfo.splitFamilies.forEach(mainGuestName => {
        // Find the main guest
        const mainGuest = allGuests.find(g => g.name === mainGuestName);
        if (!mainGuest) return;
        
        // Find all family members
        const familyMembers = allGuests.filter(g => 
          g.name === mainGuestName || 
          g.mainGuestName === mainGuestName ||
          (g.name.split(' ').pop() === mainGuestName.split(' ').pop())
        );
        
        // Count which tables they're at
        const tablesUsed = new Set();
        familyMembers.forEach(member => {
          const table = guestTableMap.get(member.name);
          if (table) tablesUsed.add(table);
        });
        
        if (tablesUsed.size > 1) {
          const severity = settings.priorityWeights.familyGroup > 10 ? "High" : "Medium";
          
          results.warnings.push({
            type: 'Family Separation',
            message: `Family of ${mainGuestName} is split across ${tablesUsed.size} tables due to table capacity constraints`,
            details: {
              mainGuest: mainGuestName,
              tableCount: tablesUsed.size,
              tables: Array.from(tablesUsed),
              severity,
              reason: "Table capacity constraints"
            }
          });
        }
      });
    }
    
    // Check if guests with disabilities are at accessibility tables, only if disability has a weight
    if (settings.priorityWeights.disability > 0) {
      assignmentInfo.disabledGuestsNotInAccessibility.forEach(guestName => {
        const tableName = guestTableMap.get(guestName);
        if (tableName) {
          const severity = settings.priorityWeights.disability > 7 ? "High" : "Medium";
          
          results.warnings.push({
            type: 'Accessibility',
            message: `Guest ${guestName} has a disability but is not at an accessibility table`,
            details: {
              guest: guestName,
              assignedTable: tableName,
              severity,
              reason: "Limited accessibility table capacity"
            }
          });
        }
      });
    } else if (settings.priorityWeights.disability === 0 && assignmentInfo.disabledGuestsNotInAccessibility.length > 0) {
      // Add a single contextual warning if disability weight is zero
      results.warnings.push({
        type: 'Accessibility (Low Priority)',
        message: `Some guests with disabilities are not at accessibility tables (expected since accessibility has priority weight of 0)`,
        details: {
          count: assignmentInfo.disabledGuestsNotInAccessibility.length,
          severity: "Low"
        }
      });
    }
    
    // Check if VIPs are at VIP tables, only if hierarchy has a weight
    if (settings.priorityWeights.hierarchy > 0) {
      assignmentInfo.vipsNotInVipTables.forEach(guestName => {
        const tableName = guestTableMap.get(guestName);
        if (tableName) {
          const severity = settings.priorityWeights.hierarchy > 7 ? "High" : "Medium";
          
          results.warnings.push({
            type: 'VIP Placement',
            message: `VIP guest ${guestName} is not at a VIP table`,
            details: {
              guest: guestName,
              assignedTable: tableName,
              severity,
              reason: "Limited VIP table capacity"
            }
          });
        }
      });
    } else if (settings.priorityWeights.hierarchy === 0 && assignmentInfo.vipsNotInVipTables.length > 0) {
      // Add a single contextual warning if hierarchy weight is zero
      results.warnings.push({
        type: 'VIP Placement (Low Priority)',
        message: `Some VIP guests are not at VIP tables (expected since hierarchy has priority weight of 0)`,
        details: {
          count: assignmentInfo.vipsNotInVipTables.length,
          severity: "Low"
        }
      });
    }
    
    return results;
  }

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
    if (!tables[fromTable] || !tables[toTable]) return;
    
    // Find the guest in the source table
    const guestIndex = tables[fromTable].guests.findIndex(g => g.name === guestName);
    if (guestIndex === -1) return;
    
    // Check if target table has space
    if (tables[toTable].availableSeats <= 0) return;
    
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
    
    // Re-validate after manual move
    const assignmentInfo = {
      splitFamilies: new Set(),
      unassignedGuests: [],
      disabledGuestsNotInAccessibility: [],
      vipsNotInVipTables: []
    };
    
    // Check if this move affects validation
    if (guest.hasDisability && !toTable.includes('Accessibility') && settings.priorityWeights.disability > 0) {
      assignmentInfo.disabledGuestsNotInAccessibility.push(guest.name);
    }
    
    if (guest.hierarchy && guest.hierarchy.includes('VIP') && !toTable.includes('VIP') && settings.priorityWeights.hierarchy > 0) {
      assignmentInfo.vipsNotInVipTables.push(guest.name);
    }
    
    const updatedValidation = validateAssignments(updatedTables, guests, settings, assignmentInfo);
    setValidation(updatedValidation);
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
      keepFamiliesTogether: true,
      priorityWeights: {
        familyGroup: 15,
        hierarchy: 10,
        disability: 9,
        prioritySeating: 8,
        side: 7,
        foodChoice: 5,
        attire: 3,
        rsvpStatus: 8,
        tablePreference: 6
      },
      strictHierarchySeparation: false,
      allowSplitFamilies: true,
      balanceTables: true
    });
    setCurrentPreset('');
  };

  // Helper functions for UI display
  const getTableColor = (tableName) => {
    if (tableName.includes('VIP')) return 'border-red-400';
    if (tableName.includes('Accessibility')) return 'border-blue-400';
    return 'border-green-400';
  };

  const getGuestSideColor = (side) => {
    if (side === 'Bride') return 'bg-pink-500';
    if (side === 'Groom') return 'bg-blue-500';
    return 'bg-gray-500';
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

  // Get all flattened guests (main guests and subguests in a single array)
  const getFlattenedGuests = () => {
    const flattenedGuests = [];
    
    guests.forEach(guest => {
      flattenedGuests.push({...guest, isMainGuest: true});
      
      if (guest.subGuests) {
        guest.subGuests.forEach(subGuest => {
          flattenedGuests.push({
            ...subGuest, 
            isMainGuest: false,
            mainGuest: guest.name
          });
        });
      }
    });
    
    return flattenedGuests;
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