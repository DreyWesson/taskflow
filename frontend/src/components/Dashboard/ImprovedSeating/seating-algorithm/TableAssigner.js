// /**
//  * Table Assigner
//  * Assigns guest groups to appropriate tables
//  */

// class TableAssigner {
//     /**
//      * Constructor
//      * @param {Array} tableTypes - Array of table type objects
//      * @param {Object} config - Configuration options
//      */
//     constructor(tableTypes, config) {
//       this.tableTypes = tableTypes;
//       this.config = config;
//     }

//     /**
//      * Assign groups to tables
//      * @param {Array} guestGroups - Array of guest groups
//      * @param {Array} scoredGuests - Array of scored guest profiles
//      * @returns {Object} Table assignments
//      */
//     assignTables(guestGroups, scoredGuests) {
//       // Step 1: Determine the number and types of tables needed
//       const tableRequirements = this.calculateTableRequirements(guestGroups);

//       // Step 2: Create the actual tables
//       const tables = this.createTables(tableRequirements);

//       // Step 3: Sort guest groups by special needs and importance
//       const sortedGroups = this.sortGroupsByPriority(guestGroups);

//       // Step 4: Assign groups to tables
//       const assignments = this.assignGroupsToTables(sortedGroups, tables);

//       return assignments;
//     }

//     /**
//      * Calculate table requirements based on guest groups
//      * @param {Array} guestGroups - Array of guest groups
//      * @returns {Object} Table requirements
//      */
//     calculateTableRequirements(guestGroups) {
//       // Count total guests
//       const totalGuests = guestGroups.reduce((sum, group) => sum + group.totalMembers, 0);

//       // Count special needs
//       const vipGuests = guestGroups.filter(group => group.isVip).reduce(
//         (sum, group) => sum + group.totalMembers, 0
//       );

//       const accessibilityGuests = guestGroups.filter(
//         group => group.hasAccessibilityNeeds
//       ).reduce((sum, group) => sum + group.totalMembers, 0);

//       // Count by side
//       const brideGuests = guestGroups.filter(group => group.side === "Bride").reduce(
//         (sum, group) => sum + group.totalMembers, 0
//       );

//       const groomGuests = guestGroups.filter(group => group.side === "Groom").reduce(
//         (sum, group) => sum + group.totalMembers, 0
//       );

//       // Calculate table requirements
//       const requirements = {
//         headTable: 1, // Always have one head table
//         vipTables: Math.ceil(vipGuests / this.config.vipTableCapacity),
//         accessibilityTables: Math.ceil(accessibilityGuests / this.config.accessibilityTableCapacity),
//         brideFamily: Math.ceil(brideGuests / this.config.standardTableCapacity),
//         groomFamily: Math.ceil(groomGuests / this.config.standardTableCapacity),
//         standardTables: 0
//       };

//       // Calculate remaining guests (not VIP, not accessibility needs, not bride/groom family)
//       const countedGuests = vipGuests + accessibilityGuests;
//       const remainingGuests = totalGuests - countedGuests;

//       // Determine standard tables needed
//       requirements.standardTables = Math.ceil(remainingGuests / this.config.standardTableCapacity);

//       // Add buffer tables if specified
//       const bufferTables = Math.ceil(
//         (requirements.vipTables + requirements.accessibilityTables + requirements.standardTables) *
//         (this.config.capacityBuffer / 100)
//       );

//       requirements.standardTables += bufferTables;

//       return requirements;
//     }

//     /**
//      * Create tables based on requirements
//      * @param {Object} tableRequirements - Table requirements
//      * @returns {Array} Tables
//      */
//     createTables(tableRequirements) {
//       const tables = [];

//       // Create head table (for bride, groom, and close wedding party)
//       tables.push({
//         id: "table-head",
//         type: "Head Table",
//         capacity: 8, // Standard head table size for bride, groom, and wedding party
//         assignedGuests: [],
//         priority: 100, // Highest priority
//         specialPurpose: "wedding-party"
//       });

//       // Create family tables
//       tables.push({
//         id: "table-family-bride",
//         type: "Family Tables",
//         capacity: 8, // Standard capacity
//         assignedGuests: [],
//         priority: 95, // Very high priority
//         side: "Bride",
//         specialPurpose: "bride-family"
//       });

//       tables.push({
//         id: "table-family-groom",
//         type: "Family Tables",
//         capacity: 8, // Standard capacity
//         assignedGuests: [],
//         priority: 95, // Very high priority
//         side: "Groom",
//         specialPurpose: "groom-family"
//       });

//       // Create VIP tables
//       for (let i = 0; i < tableRequirements.vipTables; i++) {
//         tables.push({
//           id: `table-vip-${i + 1}`,
//           type: "VIP Table",
//           capacity: this.config.vipTableCapacity,
//           assignedGuests: [],
//           priority: 90 // High priority
//         });
//       }

//       // Create accessibility tables
//       for (let i = 0; i < tableRequirements.accessibilityTables; i++) {
//         tables.push({
//           id: `table-access-${i + 1}`,
//           type: "Reserved Tables", // Use the "Reserved Tables" type for accessibility
//           capacity: this.config.accessibilityTableCapacity,
//           assignedGuests: [],
//           isAccessible: true,
//           priority: 85 // High priority
//         });
//       }

//       // Create standard tables
//       for (let i = 0; i < tableRequirements.standardTables; i++) {
//         tables.push({
//           id: `table-std-${i + 1}`,
//           type: "General Guest Tables",
//           capacity: this.config.standardTableCapacity,
//           assignedGuests: [],
//           priority: 50 // Standard priority
//         });
//       }

//       return tables;
//     }

//     /**
//      * Sort groups by priority
//      * @param {Array} guestGroups - Array of guest groups
//      * @returns {Array} Sorted guest groups
//      */
//     sortGroupsByPriority(guestGroups) {
//       // Copy the groups to avoid modifying originals
//       const sortedGroups = [...guestGroups];

//       // Sort by:
//       // 1. Accessibility needs (highest)
//       // 2. VIP status
//       // 3. Group size (larger first)
//       // 4. Average score
//       sortedGroups.sort((a, b) => {
//         if (a.hasAccessibilityNeeds !== b.hasAccessibilityNeeds) {
//           return a.hasAccessibilityNeeds ? -1 : 1;
//         }

//         if (a.isVip !== b.isVip) {
//           return a.isVip ? -1 : 1;
//         }

//         if (a.totalMembers !== b.totalMembers) {
//           return b.totalMembers - a.totalMembers;
//         }

//         return b.avgScore - a.avgScore;
//       });

//       return sortedGroups;
//     }

//     /**
//      * Assign groups to tables
//      * @param {Array} sortedGroups - Array of sorted guest groups
//      * @param {Array} tables - Array of tables
//      * @returns {Object} Table assignments
//      */
//     assignGroupsToTables(sortedGroups, tables) {
//       // Create a copy of tables to work with
//       const workingTables = tables.map(table => ({
//         ...table,
//         remainingCapacity: table.capacity,
//         guests: []
//       }));

//       // Track which guests have been assigned to avoid duplicates
//       const assignedGuests = new Set();

//       // Track which groups have been assigned
//       const assignedGroups = new Set();

//       // ------ STEP 0: DIRECT ASSIGNMENT FOR BRIDE, GROOM AND WEDDING PARTY ------

//       // Create a special wedding party group for the head table
//       const weddingPartyGuests = this.collectWeddingPartyGuests(sortedGroups);

//       // Find the head table
//       const headTable = workingTables.find(table => table.id === "table-head");

//       if (headTable && weddingPartyGuests.length > 0) {
//         // Assign wedding party to head table
//         const assignedToHeadTable = [];

//         weddingPartyGuests.forEach(member => {
//           if (headTable.remainingCapacity > 0 && !assignedGuests.has(member.id)) {
//             headTable.guests.push(member.id);
//             assignedGuests.add(member.id);
//             headTable.remainingCapacity--;
//             assignedToHeadTable.push(member);

//             // Also mark the guest's group as assigned if all members are assigned
//             const group = sortedGroups.find(g => g.members.includes(member.id));
//             if (group) {
//               // Check if all members of this group are assigned
//               const unassignedMembers = group.members.filter(id => !assignedGuests.has(id));
//               if (unassignedMembers.length === 0) {
//                 assignedGroups.add(group.id);
//               }
//             }
//           }
//         });

//         if (assignedToHeadTable.length > 0) {
//           console.log(`Assigned ${assignedToHeadTable.length} wedding party members to head table:`);
//           console.log(assignedToHeadTable.map(m => `${m.role}: ${m.id}`).join(', '));
//         } else {
//           console.log("Head table could not be assigned with bride, groom, or wedding party.");
//         }
//       }

//       // ------ REGULAR TABLE ASSIGNMENTS ------

//       // First pass: Focus on assigning bride's family to bride's family table
//       this.assignGroupsToTableBySide(
//         sortedGroups,
//         workingTables,
//         assignedGroups,
//         assignedGuests,
//         "Bride",
//         "bride-family"
//       );

//       // Second pass: Focus on assigning groom's family to groom's family table
//       this.assignGroupsToTableBySide(
//         sortedGroups,
//         workingTables,
//         assignedGroups,
//         assignedGuests,
//         "Groom",
//         "groom-family"
//       );

//       // Third pass: handle accessibility needs
//       sortedGroups.forEach(group => {
//         if (group.hasAccessibilityNeeds && !assignedGroups.has(group.id)) {
//           // Find accessibility tables with enough capacity
//           const accessibleTables = workingTables.filter(
//             table => table.isAccessible && table.remainingCapacity >= this.countUnassignedMembers(group, assignedGuests)
//           );

//           if (accessibleTables.length > 0) {
//             // Sort by remaining capacity (choose the best fit)
//             accessibleTables.sort((a, b) => a.remainingCapacity - b.remainingCapacity);

//             // Assign to the best-fit table
//             const targetTable = accessibleTables[0];
//             this.assignGroupMembersToTable(group, targetTable, assignedGuests);

//             assignedGroups.add(group.id);
//           }
//         }
//       });

//       // Fourth pass: handle VIP groups
//       sortedGroups.forEach(group => {
//         if (group.isVip && !assignedGroups.has(group.id)) {
//           // Find VIP tables with enough capacity
//           const vipTables = workingTables.filter(
//             table => table.type === "VIP Table" &&
//                    table.remainingCapacity >= this.countUnassignedMembers(group, assignedGuests)
//           );

//           if (vipTables.length > 0) {
//             // Sort by remaining capacity (choose the best fit)
//             vipTables.sort((a, b) => a.remainingCapacity - b.remainingCapacity);

//             // Assign to the best-fit table
//             const targetTable = vipTables[0];
//             this.assignGroupMembersToTable(group, targetTable, assignedGuests);

//             assignedGroups.add(group.id);
//           }
//         }
//       });

//       // Fifth pass: assign remaining groups to available tables
//       // Check if strict table assignment is enabled
//       if (this.config.strictTableAssignment) {
//         // With strict assignment, we only assign guests to their designated table types
//         this.assignRemainingGroupsStrict(sortedGroups, workingTables, assignedGroups, assignedGuests);
//       } else {
//         // With flexible assignment, we can mix guests between table types if needed
//         this.assignRemainingGroupsFlexible(sortedGroups, workingTables, assignedGroups, assignedGuests);
//       }

//       // Remove empty tables from the final output if configured to do so
//       const finalTables = this.config.includeEmptyTables ?
//                         workingTables :
//                         workingTables.filter(table => table.guests.length > 0);

//       // Check if any groups remain unassigned
//       const unassignedGroups = sortedGroups.filter(group => {
//         return !assignedGroups.has(group.id) &&
//               this.countUnassignedMembers(group, assignedGuests) > 0;
//       });

//       if (unassignedGroups.length > 0) {
//         console.warn(`Warning: ${unassignedGroups.length} groups couldn't be assigned to tables`);
//       }

//       // Convert the working tables back to the expected format
//       return {
//         tables: finalTables.map(table => ({
//           id: table.id,
//           type: table.type,
//           capacity: table.capacity,
//           guests: table.guests,
//           remainingCapacity: table.remainingCapacity,
//           isAccessible: table.isAccessible,
//           side: table.side,
//           specialPurpose: table.specialPurpose
//         })),
//         unassignedGroups: unassignedGroups.map(group => group.id),
//         unassignedGuests: this.countTotalUnassignedGuests(sortedGroups, assignedGuests)
//       };
//     }

//     /**
//      * Collect wedding party guests in order of importance
//      * @param {Array} sortedGroups - Array of sorted guest groups
//      * @returns {Array} Wedding party guests
//      */
//     collectWeddingPartyGuests(sortedGroups) {
//       // Directly find the bride, groom, and wedding party by role and ID
//       const weddingPartyRoles = [
//         "Bride", "Groom", "Best Man", "Maid of Honor", "Bridesmaid", "Groomsman"
//       ];

//       // Special direct search for key wedding party members by ID - this is highest priority
//       const keyIDs = ["bride", "groom", "best-man", "maid-of-honor"];

//       // Directly search for these members by ID first
//       const directKeyMembers = [];

//       // First search for bride and groom
//       for (const guest of sortedGroups) {
//         for (const memberId of guest.members) {
//           if (keyIDs.includes(memberId)) {
//             // Determine role from ID
//             let role = "Wedding Party";
//             if (memberId === "bride") role = "Bride";
//             else if (memberId === "groom") role = "Groom";
//             else if (memberId === "best-man") role = "Best Man";
//             else if (memberId === "maid-of-honor") role = "Maid of Honor";

//             directKeyMembers.push({
//               id: memberId,
//               role: role,
//               priority: memberId === "bride" || memberId === "groom" ? 1 : 2
//             });
//           }
//         }
//       }

//       // Then search for members by relationship
//       const weddingPartyMembers = [...directKeyMembers]; // Start with direct members

//       // Add other members found by relationship
//       for (const guest of sortedGroups) {
//         // Skip if already found directly
//         if (weddingPartyMembers.some(m => m.id === guest.id)) {
//           continue;
//         }

//         if (weddingPartyRoles.includes(guest.relationshipToCouple)) {
//           weddingPartyMembers.push({
//             id: guest.id,
//             role: guest.relationshipToCouple,
//             priority: guest.relationshipToCouple === "Bride" ||
//                      guest.relationshipToCouple === "Groom" ? 1 :
//                      guest.relationshipToCouple === "Best Man" ||
//                      guest.relationshipToCouple === "Maid of Honor" ? 2 : 3
//           });
//         }
//       }

//       // Final pass: look for best man and maid of honor specifically
//       if (!weddingPartyMembers.some(m => m.role === "Best Man")) {
//         const bestManGuest = sortedGroups.find(g => g.relationshipToCouple === "Best Man");
//         if (bestManGuest) {
//           weddingPartyMembers.push({
//             id: bestManGuest.id,
//             role: "Best Man",
//             priority: 2
//           });
//         }
//       }

//       if (!weddingPartyMembers.some(m => m.role === "Maid of Honor")) {
//         const maidOfHonorGuest = sortedGroups.find(g => g.relationshipToCouple === "Maid of Honor");
//         if (maidOfHonorGuest) {
//           weddingPartyMembers.push({
//             id: maidOfHonorGuest.id,
//             role: "Maid of Honor",
//             priority: 2
//           });
//         }
//       }

//       // Final sort by priority
//       weddingPartyMembers.sort((a, b) => a.priority - b.priority);

//       console.log(`Found ${weddingPartyMembers.length} wedding party members:`,
//                   weddingPartyMembers.map(m => `${m.role}: ${m.id}`).join(', '));

//       return weddingPartyMembers;
//     }

//     /**
//      * Assign groups to a table by side
//      * @param {Array} groups - Array of guest groups
//      * @param {Array} tables - Array of tables
//      * @param {Set} assignedGroups - Set of assigned group IDs
//      * @param {Set} assignedGuests - Set of assigned guest IDs
//      * @param {string} side - The side (Bride/Groom)
//      * @param {string} specialPurpose - The special purpose of the table
//      */
//     assignGroupsToTableBySide(groups, tables, assignedGroups, assignedGuests, side, specialPurpose) {
//       // Find the appropriate table
//       const targetTable = tables.find(t => t.specialPurpose === specialPurpose);
//       if (!targetTable) return;

//       // Find groups from this side
//       const sideGroups = groups.filter(g =>
//         g.side === side &&
//         !assignedGroups.has(g.id)
//       );

//       // Sort by importance
//       sideGroups.sort((a, b) => b.avgScore - a.avgScore);

//       // Assign groups until the table is full
//       for (const group of sideGroups) {
//         // Count unassigned members
//         const unassignedCount = this.countUnassignedMembers(group, assignedGuests);

//         // Skip if all members are already assigned
//         if (unassignedCount === 0) {
//           assignedGroups.add(group.id);
//           continue;
//         }

//         // Skip if too large for remaining capacity
//         if (unassignedCount > targetTable.remainingCapacity) continue;

//         // Assign the group
//         this.assignGroupMembersToTable(group, targetTable, assignedGuests);

//         // Mark group as assigned
//         assignedGroups.add(group.id);

//         // Stop if table is full
//         if (targetTable.remainingCapacity <= 0) break;
//       }
//     }

//     /**
//      * Assign remaining groups with strict table types
//      * @param {Array} sortedGroups - Array of sorted guest groups
//      * @param {Array} workingTables - Array of working tables
//      * @param {Set} assignedGroups - Set of assigned group IDs
//      * @param {Set} assignedGuests - Set of assigned guest IDs
//      */
//     assignRemainingGroupsStrict(sortedGroups, workingTables, assignedGroups, assignedGuests) {
//       // With strict assignment, we only assign guests to their designated table types
//       sortedGroups.forEach(group => {
//         if (!assignedGroups.has(group.id)) {
//           // Skip if all members are already assigned
//           if (this.countUnassignedMembers(group, assignedGuests) === 0) {
//             assignedGroups.add(group.id);
//             return;
//           }

//           // Determine the appropriate table type for this group
//           const tableType = this.determineTableTypeForGroup(group);

//           // Find tables of the appropriate type with enough capacity
//           const eligibleTables = workingTables.filter(
//             table =>
//               table.type === tableType &&
//               table.remainingCapacity >= this.countUnassignedMembers(group, assignedGuests)
//           );

//           if (eligibleTables.length > 0) {
//             // Sort by remaining capacity (choose the best fit)
//             eligibleTables.sort((a, b) => a.remainingCapacity - b.remainingCapacity);

//             // Assign to the best-fit table
//             const targetTable = eligibleTables[0];
//             this.assignGroupMembersToTable(group, targetTable, assignedGuests);

//             assignedGroups.add(group.id);
//           }
//           // If no eligible tables, the group remains unassigned in strict mode
//         }
//       });
//     }

//     /**
//      * Assign remaining groups with flexible table types
//      * @param {Array} sortedGroups - Array of sorted guest groups
//      * @param {Array} workingTables - Array of working tables
//      * @param {Set} assignedGroups - Set of assigned group IDs
//      * @param {Set} assignedGuests - Set of assigned guest IDs
//      */
//     assignRemainingGroupsFlexible(sortedGroups, workingTables, assignedGroups, assignedGuests) {
//       // With flexible assignment, we can mix guests between table types if needed
//       sortedGroups.forEach(group => {
//         if (!assignedGroups.has(group.id)) {
//           // Skip if all members are already assigned
//           if (this.countUnassignedMembers(group, assignedGuests) === 0) {
//             assignedGroups.add(group.id);
//             return;
//           }

//           // Find tables with enough capacity
//           let eligibleTables = workingTables.filter(
//             table => table.remainingCapacity >= this.countUnassignedMembers(group, assignedGuests)
//           );

//           // Skip head table for general assignment
//           eligibleTables = eligibleTables.filter(table =>
//             table.id !== "table-head" &&
//             !table.specialPurpose
//           );

//           if (eligibleTables.length > 0) {
//             // Sort by table type priority and remaining capacity
//             eligibleTables.sort((a, b) => {
//               if (a.priority !== b.priority) {
//                 return b.priority - a.priority;
//               }

//               // Prefer tables with more similar guests (by side)
//               if (group.side && a.side === group.side && b.side !== group.side) {
//                 return -1;
//               }
//               if (group.side && b.side === group.side && a.side !== group.side) {
//                 return 1;
//               }

//               // Then focus on best space utilization
//               return a.remainingCapacity - b.remainingCapacity;
//             });

//             // Assign to the best-fit table
//             const targetTable = eligibleTables[0];
//             this.assignGroupMembersToTable(group, targetTable, assignedGuests);

//             assignedGroups.add(group.id);
//           }
//         }
//       });

//       // Final pass: assign any remaining groups by splitting if necessary
//       if (this.config.allowSplittingFamilies) {
//         sortedGroups.forEach(group => {
//           if (!assignedGroups.has(group.id)) {
//             // Skip if all members are already assigned
//             if (this.countUnassignedMembers(group, assignedGuests) === 0) {
//               assignedGroups.add(group.id);
//               return;
//             }

//             // We need to split this group
//             const unassignedMembers = group.members.filter(
//               memberId => !assignedGuests.has(memberId)
//             );

//             // Assign members to tables with remaining capacity
//             this.distributeUnassignedMembers(unassignedMembers, workingTables, assignedGuests);

//             assignedGroups.add(group.id);
//           }
//         });
//       }
//     }

//     /**
//      * Determine the appropriate table type for a group
//      * @param {Object} group - The guest group
//      * @returns {string} Table type
//      */
//     determineTableTypeForGroup(group) {
//       // Logic to determine the appropriate table type for a group
//       if (group.isVip) {
//         return "VIP Table";
//       } else if (group.hasAccessibilityNeeds) {
//         return "Reserved Tables";
//       } else if (group.side === "Bride") {
//         return "Family Tables"; // Use bride's family table
//       } else if (group.side === "Groom") {
//         return "Family Tables"; // Use groom's family table
//       } else {
//         return "General Guest Tables";
//       }
//     }

//     /**
//      * Assign group members to a table
//      * @param {Object} group - The guest group
//      * @param {Object} table - The table
//      * @param {Set} assignedGuests - Set of assigned guest IDs
//      */
//     assignGroupMembersToTable(group, table, assignedGuests) {
//       // Only assign members that haven't been assigned elsewhere
//       const unassignedMembers = group.members.filter(
//         memberId => !assignedGuests.has(memberId)
//       );

//       // Assign as many as will fit
//       const membersToAssign = unassignedMembers.slice(0, table.remainingCapacity);

//       membersToAssign.forEach(memberId => {
//         table.guests.push(memberId);
//         assignedGuests.add(memberId);
//       });

//       table.remainingCapacity -= membersToAssign.length;
//     }

//     /**
//      * Distribute unassigned members to tables
//      * @param {Array} members - Array of member IDs
//      * @param {Array} tables - Array of tables
//      * @param {Set} assignedGuests - Set of assigned guest IDs
//      */
//     distributeUnassignedMembers(members, tables, assignedGuests) {
//       // Assign members to tables with space, one by one
//       for (const memberId of members) {
//         if (assignedGuests.has(memberId)) continue;

//         // Find any table with space
//         const availableTables = tables.filter(table =>
//           table.remainingCapacity > 0 &&
//           table.id !== "table-head" &&
//           !table.specialPurpose
//         );

//         if (availableTables.length === 0) {
//           // No more space anywhere
//           break;
//         }

//         // Select best table
//         availableTables.sort((a, b) => {
//           // Prefer tables that are closer to being full
//           return a.remainingCapacity - b.remainingCapacity;
//         });

//         const targetTable = availableTables[0];
//         targetTable.guests.push(memberId);
//         targetTable.remainingCapacity -= 1;
//         assignedGuests.add(memberId);
//       }
//     }

//     /**
//      * Count unassigned members in a group
//      * @param {Object} group - The guest group
//      * @param {Set} assignedGuests - Set of assigned guest IDs
//      * @returns {number} Number of unassigned members
//      */
//     countUnassignedMembers(group, assignedGuests) {
//       return group.members.filter(memberId => !assignedGuests.has(memberId)).length;
//     }

//     /**
//      * Count total unassigned guests
//      * @param {Array} groups - Array of guest groups
//      * @param {Set} assignedGuests - Set of assigned guest IDs
//      * @returns {number} Number of unassigned guests
//      */
//     countTotalUnassignedGuests(groups, assignedGuests) {
//       let count = 0;
//       groups.forEach(group => {
//         group.members.forEach(memberId => {
//           if (!assignedGuests.has(memberId)) {
//             count++;
//           }
//         });
//       });
//       return count;
//     }
//   }

//   export default TableAssigner;
/**
 * Table Assigner
 * Assigns guest groups to appropriate tables
 */

class TableAssigner {
  /**
   * Constructor
   * @param {Array} tableTypes - Array of table type objects
   * @param {Object} config - Configuration options
   */
  constructor(tableTypes, config) {
    this.tableTypes = tableTypes;
    this.config = config;
  }

  /**
   * Assign groups to tables
   * @param {Array} guestGroups - Array of guest groups
   * @param {Array} scoredGuests - Array of scored guest profiles
   * @returns {Object} Table assignments
   */
//   assignTables(guestGroups, scoredGuests) {
//     // Step 1: Determine the number and types of tables needed
//     const tableRequirements = this.calculateTableRequirements(guestGroups);

//     // Step 2: Create the actual tables
//     const tables = this.createTables(tableRequirements);

//     // Step 3: Sort guest groups by special needs and importance
//     const sortedGroups = this.sortGroupsByPriority(guestGroups);

//     // Step 4: Assign groups to tables
//     const assignments = this.assignGroupsToTables(sortedGroups, tables);

//     return assignments;
//   }
assignTables(guestGroups, scoredGuests) {
    // Step 1: Determine the number and types of tables needed
    const tableRequirements = this.calculateTableRequirements(guestGroups);
    
    // Step 2: Create the actual tables
    const tables = this.createTables(tableRequirements);
    
    // Step 3: Sort guest groups by special needs and importance
    const sortedGroups = this.sortGroupsByPriority(guestGroups);
    
    // Step 4: Assign groups to tables
    const assignments = this.assignGroupsToTables(sortedGroups, tables, scoredGuests);
    
    return assignments;
  }

  /**
   * Calculate table requirements based on guest groups
   * @param {Array} guestGroups - Array of guest groups
   * @returns {Object} Table requirements
   */
  calculateTableRequirements(guestGroups) {
    // Count total guests
    const totalGuests = guestGroups.reduce(
      (sum, group) => sum + group.totalMembers,
      0
    );

    // Count special needs
    const vipGuests = guestGroups
      .filter((group) => group.isVip)
      .reduce((sum, group) => sum + group.totalMembers, 0);

    const accessibilityGuests = guestGroups
      .filter((group) => group.hasAccessibilityNeeds)
      .reduce((sum, group) => sum + group.totalMembers, 0);

    // Count by side
    const brideGuests = guestGroups
      .filter((group) => group.side === "Bride")
      .reduce((sum, group) => sum + group.totalMembers, 0);

    const groomGuests = guestGroups
      .filter((group) => group.side === "Groom")
      .reduce((sum, group) => sum + group.totalMembers, 0);

    // Calculate table requirements
    const requirements = {
      headTable: 1, // Always have one head table
      vipTablesBride: this.config.strictSideSeparation
        ? Math.ceil(
            (vipGuests * (brideGuests / (brideGuests + groomGuests))) /
              this.config.vipTableCapacity
          )
        : 0,
      vipTablesGroom: this.config.strictSideSeparation
        ? Math.ceil(
            (vipGuests * (groomGuests / (brideGuests + groomGuests))) /
              this.config.vipTableCapacity
          )
        : 0,
      vipTables: this.config.strictSideSeparation
        ? 0
        : Math.ceil(vipGuests / this.config.vipTableCapacity),
      accessibilityTables: Math.ceil(
        accessibilityGuests / this.config.accessibilityTableCapacity
      ),
      brideFamily: Math.ceil(brideGuests / this.config.standardTableCapacity),
      groomFamily: Math.ceil(groomGuests / this.config.standardTableCapacity),
      standardTablesBride: this.config.strictSideSeparation ? 1 : 0,
      standardTablesGroom: this.config.strictSideSeparation ? 1 : 0,
      standardTables: 0,
    };

    // Calculate remaining guests (not VIP, not accessibility needs, not bride/groom family)
    const countedGuests = vipGuests + accessibilityGuests;
    const remainingGuests = totalGuests - countedGuests;

    // Determine standard tables needed
    requirements.standardTables = this.config.strictSideSeparation
      ? 0
      : Math.ceil(remainingGuests / this.config.standardTableCapacity);

    // Add buffer tables if specified
    let bufferTables = Math.ceil(
      (requirements.vipTables +
        requirements.vipTablesBride +
        requirements.vipTablesGroom +
        requirements.accessibilityTables +
        requirements.standardTables) *
        (this.config.capacityBuffer / 100)
    );

    if (this.config.strictSideSeparation) {
      // Split buffer tables between bride and groom sides
      const brideSideProportion = brideGuests / (brideGuests + groomGuests);
      requirements.standardTablesBride += Math.ceil(
        bufferTables * brideSideProportion
      );
      requirements.standardTablesGroom += Math.ceil(
        bufferTables * (1 - brideSideProportion)
      );
    } else {
      requirements.standardTables += bufferTables;
    }

    return requirements;
  }

  /**
   * Create tables based on requirements
   * @param {Object} tableRequirements - Table requirements
   * @returns {Array} Tables
   */
  createTables(tableRequirements) {
    const tables = [];

    // Create head table (for bride, groom, and close wedding party)
    tables.push({
      id: "table-head",
      type: "Head Table",
      capacity: 8, // Standard head table size for bride, groom, and wedding party
      assignedGuests: [],
      priority: 100, // Highest priority
      specialPurpose: "wedding-party",
      side: "Both", // Head table is both sides
    });

    // Create family tables
    tables.push({
      id: "table-family-bride",
      type: "Family Tables",
      capacity: 8, // Standard capacity
      assignedGuests: [],
      priority: 95, // Very high priority
      side: "Bride",
      specialPurpose: "bride-family",
    });

    tables.push({
      id: "table-family-groom",
      type: "Family Tables",
      capacity: 8, // Standard capacity
      assignedGuests: [],
      priority: 95, // Very high priority
      side: "Groom",
      specialPurpose: "groom-family",
    });

    // Create VIP tables - with side separation if enabled
    if (this.config.strictSideSeparation) {
      // Create separate VIP tables for bride's side
      for (let i = 0; i < tableRequirements.vipTablesBride; i++) {
        tables.push({
          id: `table-vip-bride-${i + 1}`,
          type: "VIP Table",
          capacity: this.config.vipTableCapacity,
          assignedGuests: [],
          priority: 90, // High priority
          side: "Bride",
        });
      }

      // Create separate VIP tables for groom's side
      for (let i = 0; i < tableRequirements.vipTablesGroom; i++) {
        tables.push({
          id: `table-vip-groom-${i + 1}`,
          type: "VIP Table",
          capacity: this.config.vipTableCapacity,
          assignedGuests: [],
          priority: 90, // High priority
          side: "Groom",
        });
      }
    } else {
      // Create regular VIP tables (not separated by side)
      for (let i = 0; i < tableRequirements.vipTables; i++) {
        tables.push({
          id: `table-vip-${i + 1}`,
          type: "VIP Table",
          capacity: this.config.vipTableCapacity,
          assignedGuests: [],
          priority: 90, // High priority
        });
      }
    }

    // Create accessibility tables
    for (let i = 0; i < tableRequirements.accessibilityTables; i++) {
      tables.push({
        id: `table-access-${i + 1}`,
        type: "Reserved Tables", // Use the "Reserved Tables" type for accessibility
        capacity: this.config.accessibilityTableCapacity,
        assignedGuests: [],
        isAccessible: true,
        priority: 85, // High priority
      });
    }

    // Create standard tables - with side separation if enabled
    if (this.config.strictSideSeparation) {
      // Create bride's side standard tables
      for (let i = 0; i < tableRequirements.standardTablesBride; i++) {
        tables.push({
          id: `table-std-bride-${i + 1}`,
          type: "General Guest Tables",
          capacity: this.config.standardTableCapacity,
          assignedGuests: [],
          priority: 50, // Standard priority
          side: "Bride",
        });
      }

      // Create groom's side standard tables
      for (let i = 0; i < tableRequirements.standardTablesGroom; i++) {
        tables.push({
          id: `table-std-groom-${i + 1}`,
          type: "General Guest Tables",
          capacity: this.config.standardTableCapacity,
          assignedGuests: [],
          priority: 50, // Standard priority
          side: "Groom",
        });
      }
    } else {
      // Create regular standard tables (not separated by side)
      for (let i = 0; i < tableRequirements.standardTables; i++) {
        tables.push({
          id: `table-std-${i + 1}`,
          type: "General Guest Tables",
          capacity: this.config.standardTableCapacity,
          assignedGuests: [],
          priority: 50, // Standard priority
        });
      }
    }

    return tables;
  }

  /**
   * Sort groups by priority
   * @param {Array} guestGroups - Array of guest groups
   * @returns {Array} Sorted guest groups
   */
  sortGroupsByPriority(guestGroups) {
    // Copy the groups to avoid modifying originals
    const sortedGroups = [...guestGroups];

    // Sort by:
    // 1. Accessibility needs (highest)
    // 2. VIP status
    // 3. Group size (larger first)
    // 4. Average score
    sortedGroups.sort((a, b) => {
      if (a.hasAccessibilityNeeds !== b.hasAccessibilityNeeds) {
        return a.hasAccessibilityNeeds ? -1 : 1;
      }

      if (a.isVip !== b.isVip) {
        return a.isVip ? -1 : 1;
      }

      if (a.totalMembers !== b.totalMembers) {
        return b.totalMembers - a.totalMembers;
      }

      return b.avgScore - a.avgScore;
    });

    return sortedGroups;
  }

  /**
   * Assign groups to tables
   * @param {Array} sortedGroups - Array of sorted guest groups
   * @param {Array} tables - Array of tables
   * @returns {Object} Table assignments
   */
//   assignGroupsToTables(sortedGroups, tables) {
//     // Create a copy of tables to work with
//     const workingTables = tables.map((table) => ({
//       ...table,
//       remainingCapacity: table.capacity,
//       guests: [],
//     }));

//     // Track which guests have been assigned to avoid duplicates
//     const assignedGuests = new Set();

//     // Track which groups have been assigned
//     const assignedGroups = new Set();

//     // ------ STEP 0: DIRECT ASSIGNMENT FOR BRIDE, GROOM AND WEDDING PARTY ------

//     // Create a special wedding party group for the head table
//     const weddingPartyGuests = this.collectWeddingPartyGuests(sortedGroups);

//     // Find the head table
//     const headTable = workingTables.find((table) => table.id === "table-head");

//     if (headTable && weddingPartyGuests.length > 0) {
//       // Assign wedding party to head table
//       const assignedToHeadTable = [];

//       weddingPartyGuests.forEach((member) => {
//         if (headTable.remainingCapacity > 0 && !assignedGuests.has(member.id)) {
//           headTable.guests.push(member.id);
//           assignedGuests.add(member.id);
//           headTable.remainingCapacity--;
//           assignedToHeadTable.push(member);

//           // Also mark the guest's group as assigned if all members are assigned
//           const group = sortedGroups.find((g) => g.members.includes(member.id));
//           if (group) {
//             // Check if all members of this group are assigned
//             const unassignedMembers = group.members.filter(
//               (id) => !assignedGuests.has(id)
//             );
//             if (unassignedMembers.length === 0) {
//               assignedGroups.add(group.id);
//             }
//           }
//         }
//       });

//       if (assignedToHeadTable.length > 0) {
//         console.log(
//           `Assigned ${assignedToHeadTable.length} wedding party members to head table:`
//         );
//         console.log(
//           assignedToHeadTable.map((m) => `${m.role}: ${m.id}`).join(", ")
//         );
//       } else {
//         console.log(
//           "Head table could not be assigned with bride, groom, or wedding party."
//         );
//       }
//     }
assignGroupsToTables(sortedGroups, tables, scoredGuests) {
    // Create a copy of tables to work with
    const workingTables = tables.map(table => ({
      ...table,
      remainingCapacity: table.capacity,
      guests: []
    }));
    
    // Track which guests have been assigned to avoid duplicates
    const assignedGuests = new Set();
    
    // Track which groups have been assigned
    const assignedGroups = new Set();
    
    // Create a map of valid guest IDs for validation
    const validGuestIds = new Set();
    scoredGuests.forEach(guest => {
      validGuestIds.add(guest.id);
      
      // Also add IDs of additional guests
      if (guest.additionalGuests) {
        guest.additionalGuests.forEach(subGuest => {
          validGuestIds.add(subGuest.id);
        });
      }
    });
    
    // ------ STEP 0: DIRECT ASSIGNMENT FOR BRIDE, GROOM AND WEDDING PARTY ------
    
    // Create a special wedding party group for the head table
    const weddingPartyGuests = this.collectWeddingPartyGuests(sortedGroups, scoredGuests);
    
    // Find the head table
    const headTable = workingTables.find(table => table.id === "table-head");
    
    if (headTable && weddingPartyGuests.length > 0) {
      // Assign wedding party to head table
      const assignedToHeadTable = [];
      
      weddingPartyGuests.forEach(member => {
        // Add validation to ensure this is a valid guest ID
        if (headTable.remainingCapacity > 0 && 
            !assignedGuests.has(member.id) && 
            validGuestIds.has(member.id)) {
          headTable.guests.push(member.id);
          assignedGuests.add(member.id);
          headTable.remainingCapacity--;
          assignedToHeadTable.push(member);
          
          // Also mark the guest's group as assigned if all members are assigned
          const group = sortedGroups.find(g => g.members.includes(member.id));
          if (group) {
            // Check if all members of this group are assigned
            const unassignedMembers = group.members.filter(id => !assignedGuests.has(id));
            if (unassignedMembers.length === 0) {
              assignedGroups.add(group.id);
            }
          }
        }
      });
      
      if (assignedToHeadTable.length > 0) {
        console.log(`Assigned ${assignedToHeadTable.length} wedding party members to head table:`);
        console.log(assignedToHeadTable.map(m => `${m.role}: ${m.id}`).join(', '));
      } else {
        console.log("Head table could not be assigned with bride, groom, or wedding party.");
      }
    }

    // ------ REGULAR TABLE ASSIGNMENTS ------

    // First pass: Focus on assigning bride's family to bride's family table
    this.assignGroupsToTableBySide(
      sortedGroups,
      workingTables,
      assignedGroups,
      assignedGuests,
      "Bride",
      "bride-family"
    );

    // Second pass: Focus on assigning groom's family to groom's family table
    this.assignGroupsToTableBySide(
      sortedGroups,
      workingTables,
      assignedGroups,
      assignedGuests,
      "Groom",
      "groom-family"
    );

    // Third pass: handle accessibility needs
    sortedGroups.forEach((group) => {
      if (group.hasAccessibilityNeeds && !assignedGroups.has(group.id)) {
        // Find accessibility tables with enough capacity
        const accessibleTables = workingTables.filter(
          (table) =>
            table.isAccessible &&
            table.remainingCapacity >=
              this.countUnassignedMembers(group, assignedGuests)
        );

        if (accessibleTables.length > 0) {
          // If strict side separation is enabled, find a table for the appropriate side
          let targetTable = null;

          if (this.config.strictSideSeparation && group.side !== "Both") {
            const sameSideAccessibleTables = accessibleTables.filter(
              (table) =>
                !table.side ||
                table.side === group.side ||
                table.side === "Both"
            );

            if (sameSideAccessibleTables.length > 0) {
              // Sort by remaining capacity (choose the best fit)
              sameSideAccessibleTables.sort(
                (a, b) => a.remainingCapacity - b.remainingCapacity
              );
              targetTable = sameSideAccessibleTables[0];
            }
          }

          // If no matching side table found or strict separation not enabled, use any accessible table
          if (!targetTable) {
            // Sort by remaining capacity (choose the best fit)
            accessibleTables.sort(
              (a, b) => a.remainingCapacity - b.remainingCapacity
            );
            targetTable = accessibleTables[0];
          }

          // Assign to the best-fit table
          this.assignGroupMembersToTable(group, targetTable, assignedGuests);
          assignedGroups.add(group.id);
        }
      }
    });

    // Fourth pass: handle VIP groups
    sortedGroups.forEach((group) => {
      if (group.isVip && !assignedGroups.has(group.id)) {
        // Find VIP tables with enough capacity
        let vipTables = [];

        if (this.config.strictSideSeparation && group.side !== "Both") {
          // With strict side separation, find VIP tables for the appropriate side
          const sidePrefix = group.side.toLowerCase();
          vipTables = workingTables.filter(
            (table) =>
              table.type === "VIP Table" &&
              (table.side === group.side || !table.side) &&
              table.remainingCapacity >=
                this.countUnassignedMembers(group, assignedGuests)
          );
        } else {
          // Without strict side separation, find any VIP table with enough capacity
          vipTables = workingTables.filter(
            (table) =>
              table.type === "VIP Table" &&
              table.remainingCapacity >=
                this.countUnassignedMembers(group, assignedGuests)
          );
        }

        if (vipTables.length > 0) {
          // Sort by remaining capacity (choose the best fit)
          vipTables.sort((a, b) => a.remainingCapacity - b.remainingCapacity);

          // Assign to the best-fit table
          const targetTable = vipTables[0];
          this.assignGroupMembersToTable(group, targetTable, assignedGuests);

          assignedGroups.add(group.id);
        }
      }
    });

    // Fifth pass: assign remaining groups to available tables
    // Check if strict table assignment is enabled
    if (this.config.strictTableAssignment) {
      // With strict assignment, we only assign guests to their designated table types
      this.assignRemainingGroupsStrict(
        sortedGroups,
        workingTables,
        assignedGroups,
        assignedGuests
      );
    } else {
      // With flexible assignment, we can mix guests between table types if needed
      this.assignRemainingGroupsFlexible(
        sortedGroups,
        workingTables,
        assignedGroups,
        assignedGuests
      );
    }

    // Remove empty tables from the final output if configured to do so
    const finalTables = this.config.includeEmptyTables
      ? workingTables
      : workingTables.filter((table) => table.guests.length > 0);

    // Check if any groups remain unassigned
    const unassignedGroups = sortedGroups.filter((group) => {
      return (
        !assignedGroups.has(group.id) &&
        this.countUnassignedMembers(group, assignedGuests) > 0
      );
    });

    if (unassignedGroups.length > 0) {
      console.warn(
        `Warning: ${unassignedGroups.length} groups couldn't be assigned to tables`
      );
    }

    // Convert the working tables back to the expected format
    return {
      tables: finalTables.map((table) => ({
        id: table.id,
        type: table.type,
        capacity: table.capacity,
        guests: table.guests,
        remainingCapacity: table.remainingCapacity,
        isAccessible: table.isAccessible,
        side: table.side,
        specialPurpose: table.specialPurpose,
      })),
      unassignedGroups: unassignedGroups.map((group) => group.id),
      unassignedGuests: this.countTotalUnassignedGuests(
        sortedGroups,
        assignedGuests
      ),
    };
  }

  /**
   * Collect wedding party guests in order of importance
   * @param {Array} sortedGroups - Array of sorted guest groups
   * @returns {Array} Wedding party guests
   */
  //   collectWeddingPartyGuests(sortedGroups) {
  //     // Directly find the bride, groom, and wedding party by role and ID
  //     const weddingPartyRoles = [
  //       "Bride",
  //       "Groom",
  //       "Best Man",
  //       "Maid of Honor",
  //       "Bridesmaid",
  //       "Groomsman",
  //     ];

  //     // Special direct search for key wedding party members by ID - this is highest priority
  //     const keyIDs = ["bride", "groom", "best-man", "maid-of-honor"];

  //     // Directly search for these members by ID first
  //     const directKeyMembers = [];

  //     // First search for bride and groom
  //     for (const guest of sortedGroups) {
  //       for (const memberId of guest.members) {
  //         if (keyIDs.includes(memberId)) {
  //           // Determine role from ID
  //           let role = "Wedding Party";
  //           if (memberId === "bride") role = "Bride";
  //           else if (memberId === "groom") role = "Groom";
  //           else if (memberId === "best-man") role = "Best Man";
  //           else if (memberId === "maid-of-honor") role = "Maid of Honor";

  //           directKeyMembers.push({
  //             id: memberId,
  //             role: role,
  //             priority: memberId === "bride" || memberId === "groom" ? 1 : 2,
  //           });
  //         }
  //       }
  //     }

  //     // Then search for members by relationship
  //     const weddingPartyMembers = [...directKeyMembers]; // Start with direct members

  //     // Add other members found by relationship
  //     for (const guest of sortedGroups) {
  //       // Skip if already found directly
  //       if (weddingPartyMembers.some((m) => m.id === guest.id)) {
  //         continue;
  //       }

  //       if (weddingPartyRoles.includes(guest.relationshipToCouple)) {
  //         weddingPartyMembers.push({
  //           id: guest.id,
  //           role: guest.relationshipToCouple,
  //           priority:
  //             guest.relationshipToCouple === "Bride" ||
  //             guest.relationshipToCouple === "Groom"
  //               ? 1
  //               : guest.relationshipToCouple === "Best Man" ||
  //                 guest.relationshipToCouple === "Maid of Honor"
  //               ? 2
  //               : 3,
  //         });
  //       }
  //     }

  //     // Final pass: look for best man and maid of honor specifically
  //     if (!weddingPartyMembers.some((m) => m.role === "Best Man")) {
  //       const bestManGuest = sortedGroups.find(
  //         (g) => g.relationshipToCouple === "Best Man"
  //       );
  //       if (bestManGuest) {
  //         weddingPartyMembers.push({
  //           id: bestManGuest.id,
  //           role: "Best Man",
  //           priority: 2,
  //         });
  //       }
  //     }

  //     if (!weddingPartyMembers.some((m) => m.role === "Maid of Honor")) {
  //       const maidOfHonorGuest = sortedGroups.find(
  //         (g) => g.relationshipToCouple === "Maid of Honor"
  //       );
  //       if (maidOfHonorGuest) {
  //         weddingPartyMembers.push({
  //           id: maidOfHonorGuest.id,
  //           role: "Maid of Honor",
  //           priority: 2,
  //         });
  //       }
  //     }

  //     // Final sort by priority
  //     weddingPartyMembers.sort((a, b) => a.priority - b.priority);

  //     console.log(
  //       `Found ${weddingPartyMembers.length} wedding party members:`,
  //       weddingPartyMembers.map((m) => `${m.role}: ${m.id}`).join(", ")
  //     );

  //     return weddingPartyMembers;
  //   }
  collectWeddingPartyGuests(sortedGroups, scoredGuests) {
    // Create a map of valid guest IDs for validation
    const validGuestIds = new Set();
    scoredGuests.forEach((guest) => {
      validGuestIds.add(guest.id);

      // Also add IDs of additional guests
      if (guest.additionalGuests) {
        guest.additionalGuests.forEach((subGuest) => {
          validGuestIds.add(subGuest.id);
        });
      }
    });

    // Directly find the bride, groom, and wedding party by role and ID
    const weddingPartyRoles = [
      "Bride",
      "Groom",
      "Best Man",
      "Maid of Honor",
      "Bridesmaid",
      "Groomsman",
    ];

    // Special direct search for key wedding party members by ID - this is highest priority
    const keyIDs = ["bride", "groom", "best-man", "maid-of-honor"];

    // Directly search for these members by ID first
    const directKeyMembers = [];

    // First search for bride and groom
    for (const guest of scoredGuests) {
      // Only process actual guests, not groups
      if (keyIDs.includes(guest.id) && validGuestIds.has(guest.id)) {
        // Determine role from ID
        let role = "Wedding Party";
        if (guest.id === "bride") role = "Bride";
        else if (guest.id === "groom") role = "Groom";
        else if (guest.id === "best-man") role = "Best Man";
        else if (guest.id === "maid-of-honor") role = "Maid of Honor";

        directKeyMembers.push({
          id: guest.id,
          role: role,
          priority: guest.id === "bride" || guest.id === "groom" ? 1 : 2,
        });
      }
    }

    // Then search for members by relationship
    const weddingPartyMembers = [...directKeyMembers]; // Start with direct members

    // Add other members found by relationship
    for (const guest of scoredGuests) {
      // Skip if already found directly or if not a valid guest ID
      if (
        weddingPartyMembers.some((m) => m.id === guest.id) ||
        !validGuestIds.has(guest.id)
      ) {
        continue;
      }

      if (weddingPartyRoles.includes(guest.relationshipToCouple)) {
        weddingPartyMembers.push({
          id: guest.id,
          role: guest.relationshipToCouple,
          priority:
            guest.relationshipToCouple === "Bride" ||
            guest.relationshipToCouple === "Groom"
              ? 1
              : guest.relationshipToCouple === "Best Man" ||
                guest.relationshipToCouple === "Maid of Honor"
              ? 2
              : 3,
        });
      }
    }

    // Final pass: look for best man and maid of honor specifically
    if (!weddingPartyMembers.some((m) => m.role === "Best Man")) {
      const bestManGuest = scoredGuests.find(
        (g) => g.relationshipToCouple === "Best Man" && validGuestIds.has(g.id)
      );
      if (bestManGuest) {
        weddingPartyMembers.push({
          id: bestManGuest.id,
          role: "Best Man",
          priority: 2,
        });
      }
    }

    if (!weddingPartyMembers.some((m) => m.role === "Maid of Honor")) {
      const maidOfHonorGuest = scoredGuests.find(
        (g) =>
          g.relationshipToCouple === "Maid of Honor" && validGuestIds.has(g.id)
      );
      if (maidOfHonorGuest) {
        weddingPartyMembers.push({
          id: maidOfHonorGuest.id,
          role: "Maid of Honor",
          priority: 2,
        });
      }
    }

    // Final sort by priority
    weddingPartyMembers.sort((a, b) => a.priority - b.priority);

    console.log(
      `Found ${weddingPartyMembers.length} wedding party members:`,
      weddingPartyMembers.map((m) => `${m.role}: ${m.id}`).join(", ")
    );

    return weddingPartyMembers;
  }
  /**
   * Assign groups to a table by side
   * @param {Array} groups - Array of guest groups
   * @param {Array} tables - Array of tables
   * @param {Set} assignedGroups - Set of assigned group IDs
   * @param {Set} assignedGuests - Set of assigned guest IDs
   * @param {string} side - The side (Bride/Groom)
   * @param {string} specialPurpose - The special purpose of the table
   */
  assignGroupsToTableBySide(
    groups,
    tables,
    assignedGroups,
    assignedGuests,
    side,
    specialPurpose
  ) {
    // Find the appropriate table
    const targetTable = tables.find((t) => t.specialPurpose === specialPurpose);
    if (!targetTable) return;

    // Find groups from this side
    const sideGroups = groups.filter(
      (g) => g.side === side && !assignedGroups.has(g.id)
    );

    // Sort by importance
    sideGroups.sort((a, b) => b.avgScore - a.avgScore);

    // Assign groups until the table is full
    for (const group of sideGroups) {
      // Count unassigned members
      const unassignedCount = this.countUnassignedMembers(
        group,
        assignedGuests
      );

      // Skip if all members are already assigned
      if (unassignedCount === 0) {
        assignedGroups.add(group.id);
        continue;
      }

      // Skip if too large for remaining capacity
      if (unassignedCount > targetTable.remainingCapacity) continue;

      // Assign the group
      this.assignGroupMembersToTable(group, targetTable, assignedGuests);

      // Mark group as assigned
      assignedGroups.add(group.id);

      // Stop if table is full
      if (targetTable.remainingCapacity <= 0) break;
    }
  }

  /**
   * Assign remaining groups with strict table types
   * @param {Array} sortedGroups - Array of sorted guest groups
   * @param {Array} workingTables - Array of working tables
   * @param {Set} assignedGroups - Set of assigned group IDs
   * @param {Set} assignedGuests - Set of assigned guest IDs
   */
  assignRemainingGroupsStrict(
    sortedGroups,
    workingTables,
    assignedGroups,
    assignedGuests
  ) {
    // With strict assignment, we only assign guests to their designated table types
    sortedGroups.forEach((group) => {
      if (!assignedGroups.has(group.id)) {
        // Skip if all members are already assigned
        if (this.countUnassignedMembers(group, assignedGuests) === 0) {
          assignedGroups.add(group.id);
          return;
        }

        // Determine the appropriate table type for this group
        const tableType = this.determineTableTypeForGroup(group);

        // Find tables of the appropriate type with enough capacity
        let eligibleTables = workingTables.filter(
          (table) =>
            table.type === tableType &&
            table.remainingCapacity >=
              this.countUnassignedMembers(group, assignedGuests)
        );

        // If strict side separation is enabled, filter tables by side
        if (this.config.strictSideSeparation && group.side !== "Both") {
          eligibleTables = eligibleTables.filter(
            (table) =>
              !table.side || table.side === group.side || table.side === "Both"
          );
        }

        if (eligibleTables.length > 0) {
          // Sort by remaining capacity (choose the best fit)
          eligibleTables.sort(
            (a, b) => a.remainingCapacity - b.remainingCapacity
          );

          // Assign to the best-fit table
          const targetTable = eligibleTables[0];
          this.assignGroupMembersToTable(group, targetTable, assignedGuests);

          assignedGroups.add(group.id);
        }
        // If no eligible tables, the group remains unassigned in strict mode
      }
    });
  }

  /**
   * Assign remaining groups with flexible table types
   * @param {Array} sortedGroups - Array of sorted guest groups
   * @param {Array} workingTables - Array of working tables
   * @param {Set} assignedGroups - Set of assigned group IDs
   * @param {Set} assignedGuests - Set of assigned guest IDs
   */
  assignRemainingGroupsFlexible(
    sortedGroups,
    workingTables,
    assignedGroups,
    assignedGuests
  ) {
    // With flexible assignment, we can mix guests between table types if needed
    sortedGroups.forEach((group) => {
      if (!assignedGroups.has(group.id)) {
        // Skip if all members are already assigned
        if (this.countUnassignedMembers(group, assignedGuests) === 0) {
          assignedGroups.add(group.id);
          return;
        }

        // Find tables with enough capacity
        let eligibleTables = workingTables.filter(
          (table) =>
            table.remainingCapacity >=
            this.countUnassignedMembers(group, assignedGuests)
        );

        // Skip head table for general assignment
        eligibleTables = eligibleTables.filter(
          (table) => table.id !== "table-head" && !table.specialPurpose
        );

        // If strict side separation is enabled, filter tables by side
        if (this.config.strictSideSeparation && group.side !== "Both") {
          const sameSideTables = eligibleTables.filter(
            (table) =>
              !table.side || table.side === group.side || table.side === "Both"
          );

          // Only use same-side tables if available, otherwise fall back to any table
          if (sameSideTables.length > 0) {
            eligibleTables = sameSideTables;
          } else if (this.config.strictSideSeparation) {
            // With strict separation, don't assign to opposite side tables
            eligibleTables = [];
          }
        }

        if (eligibleTables.length > 0) {
          // Sort by table type priority and remaining capacity
          eligibleTables.sort((a, b) => {
            if (a.priority !== b.priority) {
              return b.priority - a.priority;
            }

            // Prefer tables with more similar guests (by side)
            if (group.side && a.side === group.side && b.side !== group.side) {
              return -1;
            }
            if (group.side && b.side === group.side && a.side !== group.side) {
              return 1;
            }

            // Then focus on best space utilization
            return a.remainingCapacity - b.remainingCapacity;
          });

          // Assign to the best-fit table
          const targetTable = eligibleTables[0];
          this.assignGroupMembersToTable(group, targetTable, assignedGuests);

          assignedGroups.add(group.id);
        }
      }
    });

    // Final pass: assign any remaining groups by splitting if necessary
    if (this.config.allowSplittingFamilies) {
      sortedGroups.forEach((group) => {
        if (!assignedGroups.has(group.id)) {
          // Skip if all members are already assigned
          if (this.countUnassignedMembers(group, assignedGuests) === 0) {
            assignedGroups.add(group.id);
            return;
          }

          // We need to split this group
          const unassignedMembers = group.members.filter(
            (memberId) => !assignedGuests.has(memberId)
          );

          // Assign members to tables with remaining capacity, respecting side if needed
          if (this.config.strictSideSeparation && group.side !== "Both") {
            this.distributeUnassignedMembersBySide(
              unassignedMembers,
              workingTables,
              assignedGuests,
              group.side
            );
          } else {
            this.distributeUnassignedMembers(
              unassignedMembers,
              workingTables,
              assignedGuests
            );
          }

          assignedGroups.add(group.id);
        }
      });
    }
  }

  /**
   * Determine the appropriate table type for a group
   * @param {Object} group - The guest group
   * @returns {string} Table type
   */
  determineTableTypeForGroup(group) {
    // Logic to determine the appropriate table type for a group
    if (group.isVip) {
      return "VIP Table";
    } else if (group.hasAccessibilityNeeds) {
      return "Reserved Tables";
    } else if (group.side === "Bride") {
      return "Family Tables"; // Use bride's family table
    } else if (group.side === "Groom") {
      return "Family Tables"; // Use groom's family table
    } else {
      return "General Guest Tables";
    }
  }

  /**
   * Distribute unassigned members to tables respecting side restrictions
   * @param {Array} members - Array of member IDs
   * @param {Array} tables - Array of tables
   * @param {Set} assignedGuests - Set of assigned guest IDs
   * @param {string} side - Guest side (Bride/Groom)
   */
  distributeUnassignedMembersBySide(members, tables, assignedGuests, side) {
    // Assign members to tables with space, one by one, respecting side
    for (const memberId of members) {
      if (assignedGuests.has(memberId)) continue;

      // Find tables of appropriate side with space
      const availableTables = tables.filter(
        (table) =>
          table.remainingCapacity > 0 &&
          table.id !== "table-head" &&
          !table.specialPurpose &&
          (!table.side || table.side === side || table.side === "Both")
      );

      if (availableTables.length === 0) {
        // If strict side separation, we may not find a suitable table
        // In a real implementation, we might want to add a flag to fall back to mixed seating
        // if no tables of the right side are available
        continue;
      }

      // Select best table
      availableTables.sort((a, b) => {
        // Prefer tables that are closer to being full
        return a.remainingCapacity - b.remainingCapacity;
      });

      const targetTable = availableTables[0];
      targetTable.guests.push(memberId);
      targetTable.remainingCapacity -= 1;
      assignedGuests.add(memberId);
    }
  }

  /**
   * Distribute unassigned members to tables
   * @param {Array} members - Array of member IDs
   * @param {Array} tables - Array of tables
   * @param {Set} assignedGuests - Set of assigned guest IDs
   */
  distributeUnassignedMembers(members, tables, assignedGuests) {
    // Assign members to tables with space, one by one
    for (const memberId of members) {
      if (assignedGuests.has(memberId)) continue;

      // Find any table with space
      const availableTables = tables.filter(
        (table) =>
          table.remainingCapacity > 0 &&
          table.id !== "table-head" &&
          !table.specialPurpose
      );

      if (availableTables.length === 0) {
        // No more space anywhere
        break;
      }

      // Select best table
      availableTables.sort((a, b) => {
        // Prefer tables that are closer to being full
        return a.remainingCapacity - b.remainingCapacity;
      });

      const targetTable = availableTables[0];
      targetTable.guests.push(memberId);
      targetTable.remainingCapacity -= 1;
      assignedGuests.add(memberId);
    }
  }

  /**
   * Assign group members to a table
   * @param {Object} group - The guest group
   * @param {Object} table - The table
   * @param {Set} assignedGuests - Set of assigned guest IDs
   */
  assignGroupMembersToTable(group, table, assignedGuests) {
    // Only assign members that haven't been assigned elsewhere
    const unassignedMembers = group.members.filter(
      (memberId) => !assignedGuests.has(memberId)
    );

    // Assign as many as will fit
    const membersToAssign = unassignedMembers.slice(0, table.remainingCapacity);

    membersToAssign.forEach((memberId) => {
      table.guests.push(memberId);
      assignedGuests.add(memberId);
    });

    table.remainingCapacity -= membersToAssign.length;
  }

  /**
   * Count unassigned members in a group
   * @param {Object} group - The guest group
   * @param {Set} assignedGuests - Set of assigned guest IDs
   * @returns {number} Number of unassigned members
   */
  countUnassignedMembers(group, assignedGuests) {
    return group.members.filter((memberId) => !assignedGuests.has(memberId))
      .length;
  }

  /**
   * Count total unassigned guests
   * @param {Array} groups - Array of guest groups
   * @param {Set} assignedGuests - Set of assigned guest IDs
   * @returns {number} Number of unassigned guests
   */
  countTotalUnassignedGuests(groups, assignedGuests) {
    let count = 0;
    groups.forEach((group) => {
      group.members.forEach((memberId) => {
        if (!assignedGuests.has(memberId)) {
          count++;
        }
      });
    });
    return count;
  }

  /**
   * Gets the most appropriate table for a guest group based on their side
   * @param {Object} group - The guest group
   * @param {Array} tables - Array of tables
   * @returns {Object|null} Best table or null if none available
   */
  getBestTableForGroup(group, tables) {
    // Filter tables by capacity first
    const tablesWithCapacity = tables.filter(
      (table) => table.remainingCapacity >= this.countUnassignedMembers(group)
    );

    if (tablesWithCapacity.length === 0) return null;

    // If strict side separation is enabled and the group has a specific side
    if (this.config.strictSideSeparation && group.side !== "Both") {
      // Try to find a table for this specific side
      const sameSideTables = tablesWithCapacity.filter(
        (table) =>
          !table.side || table.side === group.side || table.side === "Both"
      );

      if (sameSideTables.length > 0) {
        // Sort by best fit (closest to capacity)
        sameSideTables.sort(
          (a, b) => a.remainingCapacity - b.remainingCapacity
        );
        return sameSideTables[0];
      }

      // If strict separation and no same-side tables, return null
      return null;
    }

    // Without strict side separation, or for "Both" side groups
    // Sort by best fit (closest to capacity)
    tablesWithCapacity.sort(
      (a, b) => a.remainingCapacity - b.remainingCapacity
    );
    return tablesWithCapacity[0];
  }
}

export default TableAssigner;
