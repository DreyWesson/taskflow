// /**
//  * StatsGenerator.js
//  * Generates statistics and metrics for seating plans
//  */

// class StatsGenerator {
//     /**
//      * Generate statistics for a seating plan
//      * @param {Object} seatingPlan - Seating plan
//      * @param {Array} allGuests - All guest profiles
//      * @returns {Object} Statistics
//      */
//     generateStats(seatingPlan, allGuests) {
//       const stats = {
//         // Table statistics
//         tableStats: this.calculateTableStats(seatingPlan),
        
//         // Guest statistics
//         guestStats: this.calculateGuestStats(seatingPlan, allGuests),
        
//         // Side distribution
//         sideDistribution: this.calculateSideDistribution(seatingPlan, allGuests),
        
//         // Family integrity
//         familyIntegrity: this.calculateFamilyIntegrity(seatingPlan, allGuests),
        
//         // Validation warnings
//         warnings: this.generateValidationWarnings(seatingPlan, allGuests)
//       };
      
//       return stats;
//     }
  
//     /**
//      * Calculate table statistics
//      * @param {Object} seatingPlan - Seating plan
//      * @returns {Object} Table statistics
//      */
//     calculateTableStats(seatingPlan) {
//       const tables = seatingPlan.tables || [];
      
//       // Count tables by type
//       const tablesByType = tables.reduce((counts, table) => {
//         const type = table.type || "Unknown";
//         counts[type] = (counts[type] || 0) + 1;
//         return counts;
//       }, {});
      
//       // Calculate total capacity and utilization
//       const totalCapacity = tables.reduce((sum, table) => sum + (table.capacity || 0), 0);
//       const totalAssigned = tables.reduce((sum, table) => sum + (table.guests?.length || 0), 0);
      
//       // Calculate utilization percentage
//       const utilizationPercentage = totalCapacity > 0 
//         ? Math.round((totalAssigned / totalCapacity) * 100) 
//         : 0;
      
//       // Calculate average table size
//       const averageTableSize = tables.length > 0 
//         ? Math.round(totalAssigned / tables.length * 10) / 10
//         : 0;
      
//       return {
//         totalTables: tables.length,
//         tablesByType,
//         totalCapacity,
//         totalAssigned,
//         unassignedCapacity: totalCapacity - totalAssigned,
//         utilizationPercentage,
//         averageTableSize,
//         largestTable: Math.max(...tables.map(table => table.guests?.length || 0), 0),
//         smallestTable: Math.min(...tables.filter(table => 
//           (table.guests?.length || 0) > 0
//         ).map(table => table.guests?.length || 0), Infinity)
//       };
//     }
  
//     /**
//      * Calculate guest statistics
//      * @param {Object} seatingPlan - Seating plan
//      * @param {Array} allGuests - All guest profiles
//      * @returns {Object} Guest statistics
//      */
//     calculateGuestStats(seatingPlan, allGuests) {
//       const tables = seatingPlan.tables || [];
      
//       // Get all assigned guest IDs
//       const assignedGuestIds = new Set(
//         tables.flatMap(table => table.guests || [])
//       );
      
//       // Count assigned and unassigned guests
//       const totalAssigned = assignedGuestIds.size;
//       const totalUnassigned = allGuests.length - totalAssigned;
      
//       // Count guests by RSVP status
//       const rsvpCounts = allGuests.reduce((counts, guest) => {
//         const status = guest.rsvpStatus || "Pending";
//         counts[status] = (counts[status] || 0) + 1;
//         return counts;
//       }, {});
      
//       // Count guests with special requirements
//       const specialRequirementsCounts = {
//         accessibility: allGuests.filter(guest => guest.hasAccessibilityNeeds).length,
//         dietary: allGuests.filter(guest => 
//           guest.dietaryRestrictions && guest.dietaryRestrictions.length > 0
//         ).length,
//         children: allGuests.filter(guest => guest.isChild).length,
//         elderly: allGuests.filter(guest => guest.isElderly).length,
//         international: allGuests.filter(guest => guest.isInternational).length
//       };
      
//       return {
//         totalGuests: allGuests.length,
//         totalAssigned,
//         totalUnassigned,
//         assignedPercentage: Math.round((totalAssigned / allGuests.length) * 100),
//         rsvpCounts,
//         specialRequirementsCounts
//       };
//     }
  
//     /**
//      * Calculate side distribution
//      * @param {Object} seatingPlan - Seating plan
//      * @param {Array} allGuests - All guest profiles
//      * @returns {Object} Side distribution statistics
//      */
//     calculateSideDistribution(seatingPlan, allGuests) {
//       const tables = seatingPlan.tables || [];
      
//       // Count guests by side
//       const totalSideCounts = allGuests.reduce((counts, guest) => {
//         const side = guest.side || "Unknown";
//         counts[side] = (counts[side] || 0) + 1;
//         return counts;
//       }, {});
      
//       // Calculate side distribution by table
//       const tableDistribution = tables.map(table => {
//         const tableSideCounts = {};
        
//         // Count guests by side at this table
//         (table.guests || []).forEach(guestId => {
//           const guest = allGuests.find(g => g.id === guestId);
//           if (guest) {
//             const side = guest.side || "Unknown";
//             tableSideCounts[side] = (tableSideCounts[side] || 0) + 1;
//           }
//         });
        
//         // Calculate percentages
//         const totalAtTable = Object.values(tableSideCounts).reduce((sum, count) => sum + count, 0);
//         const percentages = {};
        
//         Object.entries(tableSideCounts).forEach(([side, count]) => {
//           percentages[side] = totalAtTable > 0 
//             ? Math.round((count / totalAtTable) * 100) 
//             : 0;
//         });
        
//         return {
//           tableId: table.id,
//           tableName: table.name,
//           counts: tableSideCounts,
//           percentages
//         };
//       });
      
//       return {
//         overall: totalSideCounts,
//         byTable: tableDistribution
//       };
//     }
  
//     /**
//      * Calculate family integrity metrics
//      * @param {Object} seatingPlan - Seating plan
//      * @param {Array} allGuests - All guest profiles
//      * @returns {Object} Family integrity statistics
//      */
//     calculateFamilyIntegrity(seatingPlan, allGuests) {
//       const tables = seatingPlan.tables || [];
      
//       // Group guests by family
//       const familyGroups = {};
      
//       allGuests.forEach(guest => {
//         if (guest.familyGroupId) {
//           if (!familyGroups[guest.familyGroupId]) {
//             familyGroups[guest.familyGroupId] = [];
//           }
//           familyGroups[guest.familyGroupId].push(guest);
//         }
//       });
      
//       // Calculate family integrity by table
//       let intactFamilies = 0;
//       let splitFamilies = 0;
//       let totalFamilies = 0;
      
//       Object.entries(familyGroups).forEach(([familyId, members]) => {
//         // Skip single-person "families"
//         if (members.length <= 1) return;
        
//         totalFamilies++;
        
//         // Find which tables each family member is assigned to
//         const familyTables = new Set();
        
//         members.forEach(member => {
//           const assignedTable = tables.find(table => 
//             (table.guests || []).includes(member.id)
//           );
          
//           if (assignedTable) {
//             familyTables.add(assignedTable.id);
//           }
//         });
        
//         // If all members are at one table, family is intact
//         if (familyTables.size <= 1) {
//           intactFamilies++;
//         } else {
//           splitFamilies++;
//         }
//       });
      
//       // Calculate integrity percentage
//       const integrityPercentage = totalFamilies > 0 
//         ? Math.round((intactFamilies / totalFamilies) * 100) 
//         : 100;
      
//       return {
//         totalFamilies,
//         intactFamilies,
//         splitFamilies,
//         integrityPercentage
//       };
//     }
  
//     /**
//      * Generate validation warnings
//      * @param {Object} seatingPlan - Seating plan
//      * @param {Array} allGuests - All guest profiles
//      * @returns {Array} Validation warnings
//      */
//     generateValidationWarnings(seatingPlan, allGuests) {
//       const warnings = [];
//       const tables = seatingPlan.tables || [];
      
//       // Check for unassigned RSVP confirmed guests
//       const confirmedGuestIds = new Set(
//         allGuests
//           .filter(guest => guest.rsvpStatus === "Confirmed")
//           .map(guest => guest.id)
//       );
      
//       const assignedGuestIds = new Set(
//         tables.flatMap(table => table.guests || [])
//       );
      
//       const unassignedConfirmedGuests = [...confirmedGuestIds].filter(
//         id => !assignedGuestIds.has(id)
//       );
      
//       if (unassignedConfirmedGuests.length > 0) {
//         warnings.push({
//           type: "unassignedConfirmed",
//           message: `${unassignedConfirmedGuests.length} confirmed guests are not assigned to tables`,
//           severity: "high",
//           affectedGuests: unassignedConfirmedGuests
//         });
//       }
      
//       // Check for accessibility needs not at accessibility tables
//       const accessibilityGuestIds = new Set(
//         allGuests
//           .filter(guest => guest.hasAccessibilityNeeds)
//           .map(guest => guest.id)
//       );
      
//       const accessibilityTables = tables.filter(table => 
//         table.type === "Accessibility Table"
//       );
      
//       const accessibilityTableGuestIds = new Set(
//         accessibilityTables.flatMap(table => table.guests || [])
//       );
      
//       const misplacedAccessibilityGuests = [...accessibilityGuestIds].filter(
//         id => assignedGuestIds.has(id) && !accessibilityTableGuestIds.has(id)
//       );
      
//       if (misplacedAccessibilityGuests.length > 0) {
//         warnings.push({
//           type: "accessibilityNeeds",
//           message: `${misplacedAccessibilityGuests.length} guests with accessibility needs are not assigned to accessibility tables`,
//           severity: "medium",
//           affectedGuests: misplacedAccessibilityGuests
//         });
//       }
      
//       // Check for mixed sides if strict separation is enabled
//       if (seatingPlan.config?.strictSideSeparation) {
//         const mixedSideTables = tables.filter(table => {
//           const tableGuests = (table.guests || [])
//             .map(id => allGuests.find(g => g.id === id))
//             .filter(Boolean);
          
//           const sides = new Set(tableGuests.map(guest => guest.side));
//           return sides.size > 1 && !sides.has("Both");
//         });
        
//         if (mixedSideTables.length > 0) {
//           warnings.push({
//             type: "mixedSides",
//             message: `${mixedSideTables.length} tables have mixed sides despite strict side separation`,
//             severity: "medium",
//             affectedTables: mixedSideTables.map(table => table.id)
//           });
//         }
//       }
      
//       // Check for overloaded tables
//       const overloadedTables = tables.filter(table => 
//         (table.guests?.length || 0) > table.capacity
//       );
      
//       if (overloadedTables.length > 0) {
//         warnings.push({
//           type: "overloadedTables",
//           message: `${overloadedTables.length} tables have more guests than their capacity`,
//           severity: "high",
//           affectedTables: overloadedTables.map(table => table.id)
//         });
//       }
      
//       // Check for split immediate families when it's not allowed
//       if (!seatingPlan.config?.allowSplittingFamilies) {
//         const splitImmediateFamilies = [];
        
//         allGuests.forEach(guest => {
//           if (
//             ["Parent", "Sibling", "Child", "Spouse"].includes(guest.relationshipToCouple) ||
//             ["Parent", "Sibling", "Child", "Spouse"].includes(guest.relationship)
//           ) {
//             const familyGroupId = guest.familyGroupId;
//             if (familyGroupId) {
//               const familyMembers = allGuests.filter(g => g.familyGroupId === familyGroupId);
//               if (familyMembers.length > 1) {
//                 // Check if family is split across tables
//                 const familyTables = new Set();
                
//                 familyMembers.forEach(member => {
//                   const assignedTable = tables.find(table => 
//                     (table.guests || []).includes(member.id)
//                   );
                  
//                   if (assignedTable) {
//                     familyTables.add(assignedTable.id);
//                   }
//                 });
                
//                 if (familyTables.size > 1) {
//                   splitImmediateFamilies.push(familyGroupId);
//                 }
//               }
//             }
//           }
//         });
        
//         if (splitImmediateFamilies.length > 0) {
//           warnings.push({
//             type: "splitFamilies",
//             message: `${splitImmediateFamilies.length} immediate families are split across tables despite the configuration to keep families together`,
//             severity: "medium",
//             affectedFamilies: splitImmediateFamilies
//           });
//         }
//       }
      
//       return warnings;
//     }
//   }
  
//   export default StatsGenerator;
/**
 * StatsGenerator.js
 * Generates statistics and metrics for seating plans
 */

class StatsGenerator {
    /**
     * Generate statistics for a seating plan
     * @param {Object} seatingPlan - Seating plan
     * @param {Array} allGuests - All guest profiles
     * @returns {Object} Statistics
     */
    generateStats(seatingPlan, allGuests) {
      const stats = {
        // Table statistics
        tableStats: this.calculateTableStats(seatingPlan),
        
        // Guest statistics
        guestStats: this.calculateGuestStats(seatingPlan, allGuests),
        
        // Side distribution
        sideDistribution: this.calculateSideDistribution(seatingPlan, allGuests),
        
        // Family integrity
        familyIntegrity: this.calculateFamilyIntegrity(seatingPlan, allGuests),
        
        // Quality scores
        quality: this.generateQualityScores(seatingPlan, allGuests),
        
        // Validation warnings
        warnings: this.generateValidationWarnings(seatingPlan, allGuests)
      };
      
      return stats;
    }
  
    /**
     * Calculate table statistics
     * @param {Object} seatingPlan - Seating plan
     * @returns {Object} Table statistics
     */
    calculateTableStats(seatingPlan) {
      const tables = seatingPlan.tables || [];
      
      // Count tables by type
      const tablesByType = tables.reduce((counts, table) => {
        const type = table.type || "Unknown";
        counts[type] = (counts[type] || 0) + 1;
        return counts;
      }, {});
      
      // Calculate total capacity and utilization
      const totalCapacity = tables.reduce((sum, table) => sum + (table.capacity || 0), 0);
      const totalAssigned = tables.reduce((sum, table) => sum + (table.guests?.length || 0), 0);
      
      // Calculate utilization percentage
      const utilizationPercentage = totalCapacity > 0 
        ? Math.round((totalAssigned / totalCapacity) * 100) 
        : 0;
      
      // Calculate average table size
      const averageTableSize = tables.length > 0 
        ? Math.round(totalAssigned / tables.length * 10) / 10
        : 0;
      
      return {
        totalTables: tables.length,
        tablesByType,
        totalCapacity,
        totalAssigned,
        unassignedCapacity: totalCapacity - totalAssigned,
        utilizationPercentage,
        averageTableSize,
        largestTable: Math.max(...tables.map(table => table.guests?.length || 0), 0),
        smallestTable: Math.min(...tables.filter(table => 
          (table.guests?.length || 0) > 0
        ).map(table => table.guests?.length || 0), Infinity)
      };
    }
  
    /**
     * Calculate guest statistics
     * @param {Object} seatingPlan - Seating plan
     * @param {Array} allGuests - All guest profiles
     * @returns {Object} Guest statistics
     */
    calculateGuestStats(seatingPlan, allGuests) {
      const tables = seatingPlan.tables || [];
      
      // Get all assigned guest IDs
      const assignedGuestIds = new Set(
        tables.flatMap(table => table.guests || [])
      );
      
      // Count assigned and unassigned guests
      const totalAssigned = assignedGuestIds.size;
      const totalUnassigned = allGuests.length - totalAssigned;
      
      // Count guests by RSVP status
      const rsvpCounts = allGuests.reduce((counts, guest) => {
        const status = guest.rsvpStatus || "Pending";
        counts[status] = (counts[status] || 0) + 1;
        return counts;
      }, {});
      
      // Count guests with special requirements
      const specialRequirementsCounts = {
        accessibility: allGuests.filter(guest => guest.hasAccessibilityNeeds).length,
        dietary: allGuests.filter(guest => 
          guest.dietaryRestrictions && guest.dietaryRestrictions.length > 0
        ).length,
        children: allGuests.filter(guest => guest.isChild).length,
        elderly: allGuests.filter(guest => guest.isElderly).length,
        international: allGuests.filter(guest => guest.isInternational).length
      };
      
      return {
        totalGuests: allGuests.length,
        totalAssigned,
        totalUnassigned,
        assignedPercentage: Math.round((totalAssigned / allGuests.length) * 100),
        rsvpCounts,
        specialRequirementsCounts
      };
    }
  
    /**
     * Calculate side distribution
     * @param {Object} seatingPlan - Seating plan
     * @param {Array} allGuests - All guest profiles
     * @returns {Object} Side distribution statistics
     */
    calculateSideDistribution(seatingPlan, allGuests) {
      const tables = seatingPlan.tables || [];
      
      // Count guests by side
      const totalSideCounts = allGuests.reduce((counts, guest) => {
        const side = guest.side || "Unknown";
        counts[side] = (counts[side] || 0) + 1;
        return counts;
      }, {});
      
      // Calculate side distribution by table
      const tableDistribution = tables.map(table => {
        const tableSideCounts = {};
        
        // Count guests by side at this table
        (table.guests || []).forEach(guestId => {
          const guest = allGuests.find(g => g.id === guestId);
          if (guest) {
            const side = guest.side || "Unknown";
            tableSideCounts[side] = (tableSideCounts[side] || 0) + 1;
          }
        });
        
        // Calculate percentages
        const totalAtTable = Object.values(tableSideCounts).reduce((sum, count) => sum + count, 0);
        const percentages = {};
        
        Object.entries(tableSideCounts).forEach(([side, count]) => {
          percentages[side] = totalAtTable > 0 
            ? Math.round((count / totalAtTable) * 100) 
            : 0;
        });
        
        return {
          tableId: table.id,
          tableName: table.name,
          counts: tableSideCounts,
          percentages
        };
      });
      
      return {
        overall: totalSideCounts,
        byTable: tableDistribution
      };
    }
  
    /**
     * Calculate family integrity metrics
     * @param {Object} seatingPlan - Seating plan
     * @param {Array} allGuests - All guest profiles
     * @returns {Object} Family integrity statistics
     */
    calculateFamilyIntegrity(seatingPlan, allGuests) {
      const tables = seatingPlan.tables || [];
      
      // Group guests by family
      const familyGroups = {};
      
      allGuests.forEach(guest => {
        if (guest.familyGroupId) {
          if (!familyGroups[guest.familyGroupId]) {
            familyGroups[guest.familyGroupId] = [];
          }
          familyGroups[guest.familyGroupId].push(guest);
        }
      });
      
      // Calculate family integrity by table
      let intactFamilies = 0;
      let splitFamilies = 0;
      let totalFamilies = 0;
      
      Object.entries(familyGroups).forEach(([familyId, members]) => {
        // Skip single-person "families"
        if (members.length <= 1) return;
        
        totalFamilies++;
        
        // Find which tables each family member is assigned to
        const familyTables = new Set();
        
        members.forEach(member => {
          const assignedTable = tables.find(table => 
            (table.guests || []).includes(member.id)
          );
          
          if (assignedTable) {
            familyTables.add(assignedTable.id);
          }
        });
        
        // If all members are at one table, family is intact
        if (familyTables.size <= 1) {
          intactFamilies++;
        } else {
          splitFamilies++;
        }
      });
      
      // Calculate integrity percentage
      const integrityPercentage = totalFamilies > 0 
        ? Math.round((intactFamilies / totalFamilies) * 100) 
        : 100;
      
      return {
        totalFamilies,
        intactFamilies,
        splitFamilies,
        integrityPercentage
      };
    }
    
    /**
     * Generate seating quality metrics
     * @param {Object} seatingPlan - Seating plan
     * @param {Array} allGuests - All guest profiles
     * @returns {Object} Quality scores
     */
    generateQualityScores(seatingPlan, allGuests) {
      // Default scores (prevents NaN)
      const quality = {
        familyIntegrityScore: 0,
        relationshipScore: 0, 
        sideSeparationScore: 0,
        attireMatchingScore: 0,
        balanceScore: 0,
        overallScore: 0
      };
      
      // Skip if no plan or guests
      if (!seatingPlan || !seatingPlan.tables || !allGuests || allGuests.length === 0) {
        return quality;
      }
      
      // Calculate family integrity score
      const familyIntegrity = this.calculateFamilyIntegrity(seatingPlan, allGuests);
      quality.familyIntegrityScore = familyIntegrity.totalFamilies > 0 ? 
        familyIntegrity.intactFamilies / familyIntegrity.totalFamilies : 1;
      
      // Calculate side separation score
      const sideDistribution = this.calculateSideDistribution(seatingPlan, allGuests);
      
      // Table balance score calculation
      const tableStats = this.calculateTableStats(seatingPlan);
      if (tableStats.totalTables > 1) {
        const avgSize = tableStats.totalAssigned / tableStats.totalTables;
        const maxDiff = Math.max(
          Math.abs(tableStats.largestTable - avgSize),
          Math.abs(tableStats.smallestTable - avgSize)
        );
        const maxPossibleDiff = tableStats.totalAssigned;
        
        quality.balanceScore = maxPossibleDiff > 0 ? 
          1 - (maxDiff / maxPossibleDiff) : 1;
      } else {
        quality.balanceScore = 1; // Perfect balance for single table
      }
      
      // Calculate side separation score from the distribution data
      let mixedTablesCount = 0;
      let totalTablesWithGuests = 0;
      
      if (sideDistribution && sideDistribution.byTable) {
        sideDistribution.byTable.forEach(table => {
          if (Object.keys(table.counts).length > 1) {
            mixedTablesCount++;
          }
          if (Object.values(table.counts).reduce((sum, count) => sum + count, 0) > 0) {
            totalTablesWithGuests++;
          }
        });
        
        quality.sideSeparationScore = totalTablesWithGuests > 0 ? 
          1 - (mixedTablesCount / totalTablesWithGuests) : 1;
      }
      
      // Calculate attire matching score
      // Count tables with consistent attire vs mixed attire
      const tables = seatingPlan.tables || [];
      let tablesWithConsistentAttire = 0;
      
      tables.forEach(table => {
        if (!table.guests || table.guests.length <= 1) {
          tablesWithConsistentAttire++; // Tables with 0 or 1 guest are consistent by default
          return;
        }
        
        // Get attire IDs for guests at this table
        const attireIds = new Set();
        
        table.guests.forEach(guestId => {
          const guest = allGuests.find(g => g.id === guestId);
          if (guest && guest.attireInfo && guest.attireInfo.attireId) {
            attireIds.add(guest.attireInfo.attireId);
          }
        });
        
        // If all guests have same attire or no attire, count as consistent
        if (attireIds.size <= 1) {
          tablesWithConsistentAttire++;
        }
      });
      
      quality.attireMatchingScore = tables.length > 0 ?
        tablesWithConsistentAttire / tables.length : 1;
      
      // Calculate relationship score (simplified version)
      // For a more accurate score, we'd need to evaluate all pairs of guests at each table
      // This is a simplified approximation based on family integrity
      quality.relationshipScore = (quality.familyIntegrityScore * 0.7) + 0.3;
      
      // Calculate overall score (weighted average)
      quality.overallScore = (
        (quality.familyIntegrityScore * 0.3) +
        (quality.relationshipScore * 0.2) +
        (quality.sideSeparationScore * 0.2) +
        (quality.attireMatchingScore * 0.15) +
        (quality.balanceScore * 0.15)
      );
      
      return quality;
    }
  
    /**
     * Generate validation warnings
     * @param {Object} seatingPlan - Seating plan
     * @param {Array} allGuests - All guest profiles
     * @returns {Array} Validation warnings
     */
    generateValidationWarnings(seatingPlan, allGuests) {
      const warnings = [];
      const tables = seatingPlan.tables || [];
      
      // Check for unassigned RSVP confirmed guests
      const confirmedGuestIds = new Set(
        allGuests
          .filter(guest => guest.rsvpStatus === "Confirmed")
          .map(guest => guest.id)
      );
      
      const assignedGuestIds = new Set(
        tables.flatMap(table => table.guests || [])
      );
      
      const unassignedConfirmedGuests = [...confirmedGuestIds].filter(
        id => !assignedGuestIds.has(id)
      );
      
      if (unassignedConfirmedGuests.length > 0) {
        warnings.push({
          type: "unassignedConfirmed",
          message: `${unassignedConfirmedGuests.length} confirmed guests are not assigned to tables`,
          severity: "high",
          affectedGuests: unassignedConfirmedGuests
        });
      }
      
      // Check for accessibility needs not at accessibility tables
      const accessibilityGuestIds = new Set(
        allGuests
          .filter(guest => guest.hasAccessibilityNeeds)
          .map(guest => guest.id)
      );
      
      const accessibilityTables = tables.filter(table => 
        table.type === "Accessibility Table"
      );
      
      const accessibilityTableGuestIds = new Set(
        accessibilityTables.flatMap(table => table.guests || [])
      );
      
      const misplacedAccessibilityGuests = [...accessibilityGuestIds].filter(
        id => assignedGuestIds.has(id) && !accessibilityTableGuestIds.has(id)
      );
      
      if (misplacedAccessibilityGuests.length > 0) {
        warnings.push({
          type: "accessibilityNeeds",
          message: `${misplacedAccessibilityGuests.length} guests with accessibility needs are not assigned to accessibility tables`,
          severity: "medium",
          affectedGuests: misplacedAccessibilityGuests
        });
      }
      
      // Check for mixed sides if strict separation is enabled
      if (seatingPlan.config?.strictSideSeparation) {
        const mixedSideTables = tables.filter(table => {
          const tableGuests = (table.guests || [])
            .map(id => allGuests.find(g => g.id === id))
            .filter(Boolean);
          
          const sides = new Set(tableGuests.map(guest => guest.side));
          return sides.size > 1 && !sides.has("Both");
        });
        
        if (mixedSideTables.length > 0) {
          warnings.push({
            type: "mixedSides",
            message: `${mixedSideTables.length} tables have mixed sides despite strict side separation`,
            severity: "medium",
            affectedTables: mixedSideTables.map(table => table.id)
          });
        }
      }
      
      // Check for overloaded tables
      const overloadedTables = tables.filter(table => 
        (table.guests?.length || 0) > table.capacity
      );
      
      if (overloadedTables.length > 0) {
        warnings.push({
          type: "overloadedTables",
          message: `${overloadedTables.length} tables have more guests than their capacity`,
          severity: "high",
          affectedTables: overloadedTables.map(table => table.id)
        });
      }
      
      // Check for split immediate families when it's not allowed
      if (!seatingPlan.config?.allowSplittingFamilies) {
        const splitImmediateFamilies = [];
        
        allGuests.forEach(guest => {
          if (
            ["Parent", "Sibling", "Child", "Spouse"].includes(guest.relationshipToCouple) ||
            ["Parent", "Sibling", "Child", "Spouse"].includes(guest.relationship)
          ) {
            const familyGroupId = guest.familyGroupId;
            if (familyGroupId) {
              const familyMembers = allGuests.filter(g => g.familyGroupId === familyGroupId);
              if (familyMembers.length > 1) {
                // Check if family is split across tables
                const familyTables = new Set();
                
                familyMembers.forEach(member => {
                  const assignedTable = tables.find(table => 
                    (table.guests || []).includes(member.id)
                  );
                  
                  if (assignedTable) {
                    familyTables.add(assignedTable.id);
                  }
                });
                
                if (familyTables.size > 1) {
                  splitImmediateFamilies.push(familyGroupId);
                }
              }
            }
          }
        });
        
        if (splitImmediateFamilies.length > 0) {
          warnings.push({
            type: "splitFamilies",
            message: `${splitImmediateFamilies.length} immediate families are split across tables despite the configuration to keep families together`,
            severity: "medium",
            affectedFamilies: splitImmediateFamilies
          });
        }
      }
      
      return warnings;
    }
  }
  
  export default StatsGenerator;