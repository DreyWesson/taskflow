/**
 * utils/Validation.js
 * Validation functions for the seating algorithm inputs
 */

/**
 * Validate guest data structure
 * @param {Array} guestsData - Array of guest data objects
 * @returns {Object} Validation result
 */
export function validateGuestData(guestsData) {
    const errors = [];
    
    // Check if guestsData is an array
    if (!Array.isArray(guestsData)) {
      return {
        success: false,
        errors: ['Guest data must be an array']
      };
    }
    
    // Check if array is empty
    if (guestsData.length === 0) {
      return {
        success: false,
        errors: ['Guest data array cannot be empty']
      };
    }
    
    // Check each guest
    guestsData.forEach((guest, index) => {
      // Check required fields
      if (!guest.id) {
        errors.push(`Guest at index ${index} is missing ID`);
      }
      
      if (!guest.name) {
        errors.push(`Guest at index ${index} is missing name`);
      }
      
      // Check connections object
      if (!guest.connections) {
        errors.push(`Guest at index ${index} is missing connections object`);
      } else {
        // Check side
        const side = guest.connections.side;
        if (side && !['Bride', 'Groom', 'Both', 'Unknown'].includes(side)) {
          errors.push(`Guest at index ${index} has invalid side: ${side}`);
        }
      }
      
      // Check additional guests
      if (guest.additionalGuests && !Array.isArray(guest.additionalGuests)) {
        errors.push(`Guest at index ${index} has invalid additionalGuests (not an array)`);
      }
    });
    
    return {
      success: errors.length === 0,
      errors
    };
  }
  
  /**
   * Validate table types
   * @param {Array} tableTypes - Array of table type objects
   * @returns {Object} Validation result
   */
  export function validateTableTypes(tableTypes) {
    const errors = [];
    
    // Check if tableTypes is an array
    if (!Array.isArray(tableTypes)) {
      return {
        success: false,
        errors: ['Table types must be an array']
      };
    }
    
    // Check each table type
    tableTypes.forEach((tableType, index) => {
      if (!tableType.name) {
        errors.push(`Table type at index ${index} is missing name`);
      }
    });
    
    return {
      success: errors.length === 0,
      errors
    };
  }
  
  /**
   * Validate attire categories
   * @param {Array} attireCategories - Array of attire category objects
   * @returns {Object} Validation result
   */
  export function validateAttireCategories(attireCategories) {
    const errors = [];
    
    // Check if attireCategories is an array
    if (!Array.isArray(attireCategories)) {
      return {
        success: false,
        errors: ['Attire categories must be an array']
      };
    }
    
    // Check each attire category
    attireCategories.forEach((category, index) => {
      if (!category.id) {
        errors.push(`Attire category at index ${index} is missing ID`);
      }
      
      if (!category.name) {
        errors.push(`Attire category at index ${index} is missing name`);
      }
    });
    
    return {
      success: errors.length === 0,
      errors
    };
  }
  
  /**
   * Validate configuration object
   * @param {Object} config - Configuration object
   * @returns {Object} Validation result
   */
  export function validateConfig(config) {
    const errors = [];
    
    // Check if config is an object
    if (!config || typeof config !== 'object') {
      return {
        success: false,
        errors: ['Configuration must be an object']
      };
    }
    
    // Check table capacities
    if (config.minTableCapacity && config.maxTableCapacity) {
      if (config.minTableCapacity > config.maxTableCapacity) {
        errors.push('Minimum table capacity cannot be greater than maximum');
      }
    }
    
    if (config.vipTableCapacity && (config.vipTableCapacity < 2 || config.vipTableCapacity > 20)) {
      errors.push('VIP table capacity must be between 2 and 20');
    }
    
    if (config.standardTableCapacity && (config.standardTableCapacity < 2 || config.standardTableCapacity > 20)) {
      errors.push('Standard table capacity must be between 2 and 20');
    }
    
    if (config.accessibilityTableCapacity && (config.accessibilityTableCapacity < 2 || config.accessibilityTableCapacity > 20)) {
      errors.push('Accessibility table capacity must be between 2 and 20');
    }
    
    return {
      success: errors.length === 0,
      errors
    };
  }
  
  /**
   * Format a seating plan for output
   * @param {Object} seatingPlan - Raw seating plan
   * @param {Array} allGuests - All guest profiles
   * @returns {Object} Formatted seating plan
   */
  export function formatSeatingPlan(seatingPlan, allGuests) {
    // Create a map of guest IDs to guest objects
    const guestMap = new Map();
    allGuests.forEach(guest => {
      guestMap.set(guest.id, guest);
    });
    
    // Format the tables
    const formattedTables = (seatingPlan.tables || []).map(table => {
      // Get guests for this table
      const tableGuests = (table.guests || []).map(guestId => {
        const guest = guestMap.get(guestId);
        if (!guest) return null;
        
        return {
          id: guest.id,
          name: guest.name,
          surname: guest.surname || '',
          side: guest.side || 'Unknown',
          relationshipToCouple: guest.relationshipToCouple || 'Guest',
          hasAccessibilityNeeds: guest.hasAccessibilityNeeds || false,
          isVip: guest.isVip || false
        };
      }).filter(Boolean);
      
      return {
        id: table.id,
        name: table.name,
        type: table.type,
        capacity: table.capacity,
        remainingCapacity: table.remainingCapacity,
        guestCount: tableGuests.length,
        guests: tableGuests,
        side: table.side || null,
        attireType: table.attireType || null
      };
    });
    
    return {
      tables: formattedTables,
      tableCount: formattedTables.length,
      guestCount: formattedTables.reduce((sum, table) => sum + table.guestCount, 0),
      unassignedGroupCount: seatingPlan.unassignedGroups?.length || 0
    };
  }
  
  /**
   * Export seating plan to CSV
   * @param {Object} seatingPlan - Seating plan
   * @param {Array} allGuests - All guest profiles
   * @returns {String} CSV data
   */
  export function exportToCsv(seatingPlan, allGuests) {
    const rows = [];
    
    // Header row
    rows.push(['Table ID', 'Table Name', 'Table Type', 'Guest ID', 'Guest Name', 'Side', 'Relationship', 'Additional Notes']);
    
    // Add rows for each guest at each table
    (seatingPlan.tables || []).forEach(table => {
      (table.guests || []).forEach(guestId => {
        const guest = allGuests.find(g => g.id === guestId);
        if (guest) {
          const row = [
            table.id,
            table.name,
            table.type,
            guest.id,
            `${guest.name} ${guest.surname || ''}`,
            guest.side || 'Unknown',
            guest.relationshipToCouple || 'Guest',
            guest.specialRequirements?.notes || ''
          ];
          rows.push(row);
        }
      });
    });
    
    // Convert to CSV format
    return rows.map(row => row.join(',')).join('\n');
  }
  
  /**
   * Evaluate the quality of a seating plan
   * @param {Object} seatingPlan - Seating plan to evaluate
   * @param {Array} allGuests - All guest profiles
   * @param {Object} relationshipGraph - Relationship graph
   * @param {Object} config - Configuration
   * @returns {Object} Quality metrics
   */
  export function evaluateSeatingPlan(seatingPlan, allGuests, relationshipGraph, config) {
    // Create a map for quick guest lookup
    const guestMap = new Map();
    allGuests.forEach(guest => {
      guestMap.set(guest.id, guest);
    });
    
    // Calculate family integrity score
    const familyIntegrityScore = calculateFamilyIntegrityScore(seatingPlan, allGuests);
    
    // Calculate relationship score
    const relationshipScore = calculateRelationshipScore(seatingPlan, allGuests, relationshipGraph);
    
    // Calculate side separation score
    const sideSeparationScore = calculateSideSeparationScore(seatingPlan, guestMap);
    
    // Calculate attire matching score
    const attireMatchingScore = calculateAttireMatchingScore(seatingPlan, guestMap);
    
    // Calculate overall score (weighted average)
    const weights = {
      familyIntegrity: config.familyRelationshipWeight || 9,
      relationship: config.sideRelationshipWeight || 4,
      sideSeparation: config.sideSeparationPriority || 5,
      attireMatching: config.attireMatchingPriority || 3
    };
    
    const totalWeight = Object.values(weights).reduce((sum, weight) => sum + weight, 0);
    
    const overallScore = (
      (familyIntegrityScore * weights.familyIntegrity) +
      (relationshipScore * weights.relationship) +
      (sideSeparationScore * weights.sideSeparation) +
      (attireMatchingScore * weights.attireMatching)
    ) / totalWeight;
    
    return {
      overallScore: Math.round(overallScore * 100) / 100,
      familyIntegrityScore: Math.round(familyIntegrityScore * 100) / 100,
      relationshipScore: Math.round(relationshipScore * 100) / 100,
      sideSeparationScore: Math.round(sideSeparationScore * 100) / 100,
      attireMatchingScore: Math.round(attireMatchingScore * 100) / 100
    };
  }
  
  /**
   * Calculate family integrity score
   * @param {Object} seatingPlan - Seating plan
   * @param {Array} allGuests - All guest profiles
   * @returns {Number} Score between 0 and 1
   */
  function calculateFamilyIntegrityScore(seatingPlan, allGuests) {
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
    
    let intactFamilies = 0;
    let totalFamilies = 0;
    
    // Check each family with more than one member
    Object.values(familyGroups).forEach(family => {
      if (family.length > 1) {
        totalFamilies++;
        
        // Check if all family members are assigned to the same table
        const tableAssignments = new Set();
        
        family.forEach(member => {
          for (const table of seatingPlan.tables || []) {
            if ((table.guests || []).includes(member.id)) {
              tableAssignments.add(table.id);
              break;
            }
          }
        });
        
        if (tableAssignments.size <= 1) {
          intactFamilies++;
        }
      }
    });
    
    return totalFamilies > 0 ? intactFamilies / totalFamilies : 1;
  }
  
  /**
   * Calculate relationship score
   * @param {Object} seatingPlan - Seating plan
   * @param {Array} allGuests - All guest profiles
   * @param {Object} relationshipGraph - Relationship graph
   * @returns {Number} Score between 0 and 1
   */
  function calculateRelationshipScore(seatingPlan, allGuests, relationshipGraph) {
    // If no relationship graph, return neutral score
    if (!relationshipGraph) {
      return 0.5;
    }
    
    let totalPairs = 0;
    let compatiblePairs = 0;
    
    // Check each table
    (seatingPlan.tables || []).forEach(table => {
      const tableGuests = table.guests || [];
      
      // Check all guest pairs
      for (let i = 0; i < tableGuests.length; i++) {
        for (let j = i + 1; j < tableGuests.length; j++) {
          const guestId1 = tableGuests[i];
          const guestId2 = tableGuests[j];
          
          totalPairs++;
          
          // Check relationship strength
          if (relationshipGraph[guestId1]?.[guestId2] > 0) {
            compatiblePairs++;
          }
        }
      }
    });
    
    return totalPairs > 0 ? compatiblePairs / totalPairs : 1;
  }
  
  /**
   * Calculate side separation score
   * @param {Object} seatingPlan - Seating plan
   * @param {Map} guestMap - Map of guest IDs to guest objects
   * @returns {Number} Score between 0 and 1
   */
  function calculateSideSeparationScore(seatingPlan, guestMap) {
    let totalTables = 0;
    let homogeneousTables = 0;
    
    // Check each table
    (seatingPlan.tables || []).forEach(table => {
      const tableGuests = table.guests || [];
      if (tableGuests.length < 2) return;
      
      totalTables++;
      
      // Count guests by side
      const sideCounts = {};
      
      tableGuests.forEach(guestId => {
        const guest = guestMap.get(guestId);
        if (!guest) return;
        
        const side = guest.side || 'Unknown';
        sideCounts[side] = (sideCounts[side] || 0) + 1;
      });
      
      // Calculate the percentage of the dominant side
      const totalGuests = tableGuests.length;
      const dominantSideCount = Math.max(...Object.values(sideCounts));
      const dominantPercentage = dominantSideCount / totalGuests;
      
      // If one side has at least 75% representation, consider it homogeneous
      if (dominantPercentage >= 0.75 || sideCounts['Both'] > 0) {
        homogeneousTables++;
      }
    });
    
    return totalTables > 0 ? homogeneousTables / totalTables : 1;
  }
  
  /**
   * Calculate attire matching score
   * @param {Object} seatingPlan - Seating plan
   * @param {Map} guestMap - Map of guest IDs to guest objects
   * @returns {Number} Score between 0 and 1
   */
  function calculateAttireMatchingScore(seatingPlan, guestMap) {
    let totalTables = 0;
    let matchingTables = 0;
    
    // Check each table
    (seatingPlan.tables || []).forEach(table => {
      const tableGuests = table.guests || [];
      if (tableGuests.length < 2) return;
      
      // Only consider tables where at least some guests have attire info
      const guestsWithAttire = tableGuests.filter(guestId => {
        const guest = guestMap.get(guestId);
        return guest && guest.attireInfo && guest.attireInfo.hasAttire;
      });
      
      if (guestsWithAttire.length < 2) return;
      
      totalTables++;
      
      // Count guests by attire
      const attireCounts = {};
      
      guestsWithAttire.forEach(guestId => {
        const guest = guestMap.get(guestId);
        if (!guest || !guest.attireInfo) return;
        
        const attireId = guest.attireInfo.attireId;
        if (attireId) {
          attireCounts[attireId] = (attireCounts[attireId] || 0) + 1;
        }
      });
      
      // Calculate the percentage of the dominant attire
      const dominantAttireCount = Math.max(...Object.values(attireCounts));
      const dominantPercentage = dominantAttireCount / guestsWithAttire.length;
      
      // If one attire has at least 60% representation, consider it matching
      if (dominantPercentage >= 0.6) {
        matchingTables++;
      }
    });
    
    return totalTables > 0 ? matchingTables / totalTables : 1;
  }
  
  /**
   * Log information during algorithm execution
   * @param {String} message - Message to log
   */
  export function logInfo(message) {
    if (typeof console !== 'undefined') {
      console.log(`[HierarchicalSeating] ${message}`);
    }
  }
  
  export default {
    validateGuestData,
    validateTableTypes,
    validateAttireCategories,
    validateConfig,
    formatSeatingPlan,
    exportToCsv,
    evaluateSeatingPlan,
    logInfo
  };