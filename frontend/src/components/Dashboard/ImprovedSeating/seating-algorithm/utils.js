/**
 * Utils.js
 * Utility functions for the Nigerian Wedding Intelligent Seating Algorithm
 */

/**
 * Validates guest data for required fields and structure
 * @param {Array} guestsData - Array of guest data objects
 * @returns {Object} Validation result with success status and errors
 */
function validateGuestData(guestsData) {
    const errors = [];
    
    if (!Array.isArray(guestsData)) {
      return { 
        success: false, 
        errors: ['Guest data must be an array'] 
      };
    }
    
    // Required fields for each guest
    const requiredFields = [
      'id', 
      'name', 
      'surname', 
      'connections', 
      'eventParticipation', 
      'specialRequirements'
    ];
    
    // Required sub-fields
    const requiredSubFields = {
      connections: ['side', 'relationshipToCouple'],
      eventParticipation: ['rsvpStatus', 'events'],
      specialRequirements: ['dietary', 'accessibility']
    };
  
    guestsData.forEach((guest, index) => {
      // Check required top-level fields
      requiredFields.forEach(field => {
        if (!guest.hasOwnProperty(field)) {
          errors.push(`Guest at index ${index} missing required field: ${field}`);
        }
      });
      
      // Check required sub-fields
      Object.keys(requiredSubFields).forEach(field => {
        if (guest[field]) {
          requiredSubFields[field].forEach(subField => {
            if (!guest[field].hasOwnProperty(subField)) {
              errors.push(`Guest at index ${index} missing required sub-field: ${field}.${subField}`);
            }
          });
        }
      });
      
      // Validate IDs are unique
      const idCount = guestsData.filter(g => g.id === guest.id).length;
      if (idCount > 1) {
        errors.push(`Duplicate guest ID found: ${guest.id}`);
      }
    });
    
    return {
      success: errors.length === 0,
      errors
    };
  }
  
  /**
   * Validates table type data
   * @param {Array} tableTypes - Array of table type objects
   * @returns {Object} Validation result with success status and errors
   */
  function validateTableTypes(tableTypes) {
    const errors = [];
    
    if (!Array.isArray(tableTypes)) {
      return { 
        success: false, 
        errors: ['Table types must be an array'] 
      };
    }
    
    // In the current implementation, table types may have a simpler structure
    // Just check that we have some table types defined
    if (tableTypes.length === 0) {
      errors.push('No table types defined');
    }
    
    // Optional: basic check for type property if present in at least one table
    tableTypes.forEach((tableType, index) => {
      if (tableType.capacity !== undefined && 
         (typeof tableType.capacity !== 'number' || tableType.capacity <= 0)) {
        errors.push(`Table type at index ${index} has invalid capacity: ${tableType.capacity}`);
      }
    });
    
    return {
      success: errors.length === 0,
      errors
    };
  }
  
  /**
   * Merges default configuration with user-provided configuration
   * @param {Object} userConfig - User-provided configuration
   * @returns {Object} Merged configuration
   */
  function mergeConfig(userConfig = {}) {
    // Default configuration values
    const defaultConfig = {
    //   prioritizeKeepingFamiliesTogether: true,
    //   strictSideSeparation: false,
    //   allowSplittingFamilies: true,
    //   balanceTableSizes: true,
    //   vipTableCapacity: 6,
    //   accessibilityTableCapacity: 6,
    //   standardTableCapacity: 8,
    //   minTableCapacity: 4,
    //   maxTableCapacity: 12,
    //   capacityBuffer: 10,
    //   sideSeparationPriority: 7,
    //   rsvpPriority: 8,
    //   foodPreferencePriority: 5,
    //   attireMatchingPriority: 3,
    //   strictTableAssignment: false,
    //   includeEmptyTables: false
        // Default configuration values
        prioritizeKeepingFamiliesTogether: true,
        strictSideSeparation: false,
        allowSplittingFamilies: true,
        balanceTableSizes: true,
        vipTableCapacity: 6,
        accessibilityTableCapacity: 6,
        standardTableCapacity: 8,
        minTableCapacity: 4,
        maxTableCapacity: 12,
        capacityBuffer: 10,
        
        // Relationship weights and priorities
        sideSeparationPriority: 7,
        rsvpPriority: 8,
        foodPreferencePriority: 5,
        attireMatchingPriority: 3,
        familyRelationshipWeight: 9,  // Weight for family connections
        sideRelationshipWeight: 4,    // Weight for same-side connections
        attireMatchingWeight: 3,      // Weight for matching attire
        
        strictTableAssignment: false, // Default to flexible assignment
        includeEmptyTables: false,    // Default to excluding empty tables
    };
    
    // Merge with user config
    return { ...defaultConfig, ...userConfig };
  }
  
  /**
   * Calculates the compatibility score between two guests
   * @param {Object} guestA - First guest profile
   * @param {Object} guestB - Second guest profile
   * @returns {number} Compatibility score (0-10)
   */
  function calculateGuestCompatibility(guestA, guestB) {
    let score = 0;
    
    // Family relationship (highest importance)
    if (guestA.familyId && guestB.familyId && guestA.familyId === guestB.familyId) {
      score += 5;
    }
    
    // Same side (bride/groom)
    if (guestA.side === guestB.side) {
      score += 2;
    }
    
    // Similar relationship to couple
    if (guestA.relationshipToCouple === guestB.relationshipToCouple) {
      score += 1;
    }
    
    // Same attire category
    if (guestA.attire && guestB.attire && guestA.attire.id === guestB.attire.id) {
      score += 1;
    }
    
    // Attending same events
    if (guestA.events && guestB.events) {
      const sameEvents = guestA.events.filter(event => guestB.events.includes(event));
      score += Math.min(1, sameEvents.length * 0.25);
    }
    
    return score;
  }
  
  /**
   * Generates a random assignment to test the algorithm
   * @param {Array} guests - Array of guest profiles
   * @param {Array} tables - Array of table objects
   * @returns {Object} Random seating plan
   */
  function generateRandomAssignment(guests, tables) {
    // Copy the arrays to avoid modifying originals
    const availableGuests = [...guests];
    const availableTables = tables.map(table => ({
      ...table,
      guests: [],
      remainingCapacity: table.capacity
    }));
    
    // Shuffle guests
    shuffleArray(availableGuests);
    
    // Assign guests to tables randomly
    availableGuests.forEach(guest => {
      // Find tables with remaining capacity
      const eligibleTables = availableTables.filter(table => table.remainingCapacity > 0);
      
      if (eligibleTables.length > 0) {
        // Select a random table
        const randomIndex = Math.floor(Math.random() * eligibleTables.length);
        const selectedTable = eligibleTables[randomIndex];
        
        // Assign guest to table
        selectedTable.guests.push(guest.id);
        selectedTable.remainingCapacity--;
      }
    });
    
    return {
      tables: availableTables,
      unassignedGuests: 0
    };
  }
  
  /**
   * Fisher-Yates shuffle algorithm for arrays
   * @param {Array} array - Array to shuffle
   * @returns {Array} Shuffled array
   */
  function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }
  
  /**
   * Evaluates the quality of a seating plan
   * @param {Object} seatingPlan - The seating plan
   * @param {Array} guests - Array of guest profiles
   * @param {Object} relationshipNetwork - The relationship graph
   * @param {Object} config - Configuration options
   * @returns {Object} Evaluation metrics
   */
  function evaluateSeatingPlan(seatingPlan, guests, relationshipNetwork, config) {
    const metrics = {
      familyIntegrityScore: 0,
      relationshipScore: 0,
      sideBalanceScore: 0,
      tableUtilizationScore: 0,
      accessibilityScore: 0,
      overallScore: 0
    };
    
    // Create a map of guest IDs to profiles for quick lookup
    const guestMap = guests.reduce((map, guest) => {
      map[guest.id] = guest;
      return map;
    }, {});
    
    // Calculate table-by-table metrics
    const tableMetrics = seatingPlan.tables.map(table => {
      // Skip empty tables
      if (table.guests.length === 0) {
        return null;
      }
      
      // Calculate family integrity (how well families are kept together)
      const familyGroups = {};
      table.guests.forEach(guestId => {
        const guest = guestMap[guestId];
        if (guest && guest.familyId) {
          familyGroups[guest.familyId] = (familyGroups[guest.familyId] || 0) + 1;
        }
      });
      
      // Count how many families are split across tables
      const totalFamilies = Object.keys(familyGroups).length;
      const intactFamilies = Object.values(familyGroups).filter(count => 
        count === guests.filter(g => g.familyId === familyGroups[g.familyId]).length
      ).length;
      
      const familyIntegrityScore = totalFamilies > 0 ? intactFamilies / totalFamilies : 1;
      
      // Calculate relationship score based on connections between seated guests
      let relationshipScore = 0;
      let connectionCount = 0;
      
      for (let i = 0; i < table.guests.length; i++) {
        for (let j = i + 1; j < table.guests.length; j++) {
          const guestA = table.guests[i];
          const guestB = table.guests[j];
          
          // Find the edge between these guests
          const edgeId = [guestA, guestB].sort().join("-");
          const edge = relationshipNetwork.edges[edgeId];
          
          if (edge) {
            relationshipScore += edge.weight;
            connectionCount++;
          }
        }
      }
      
      // Average relationship score
      const avgRelationshipScore = connectionCount > 0 ? 
        relationshipScore / connectionCount : 0;
      
      // Calculate side balance (bride's side vs groom's side)
      const sideCounts = {
        Bride: 0,
        Groom: 0,
        Both: 0,
        General: 0
      };
      
      table.guests.forEach(guestId => {
        const guest = guestMap[guestId];
        if (guest && guest.side) {
          sideCounts[guest.side] = (sideCounts[guest.side] || 0) + 1;
        }
      });
      
      let sideBalanceScore = 1;
      if (config.strictSideSeparation) {
        // For strict separation, higher score if one side dominates
        const totalGuests = table.guests.length;
        const maxSideCount = Math.max(sideCounts.Bride, sideCounts.Groom);
        sideBalanceScore = maxSideCount / totalGuests;
      } else {
        // For mixed seating, higher score if balanced
        const totalGuests = table.guests.length - (sideCounts.Both || 0) - (sideCounts.General || 0);
        if (totalGuests > 0) {
          const brideRatio = sideCounts.Bride / totalGuests;
          const groomRatio = sideCounts.Groom / totalGuests;
          sideBalanceScore = 1 - Math.abs(brideRatio - groomRatio);
        }
      }
      
      // Calculate table utilization score
      const utilizationScore = table.guests.length / table.capacity;
      
      // Calculate accessibility needs fulfillment
      const accessibilityNeeds = table.guests.some(guestId => {
        const guest = guestMap[guestId];
        return guest && guest.hasAccessibilityNeeds;
      });
      
      const accessibilityScore = accessibilityNeeds && table.isAccessible ? 1 : 
                                accessibilityNeeds && !table.isAccessible ? 0 : 1;
      
      return {
        tableId: table.id,
        familyIntegrityScore,
        relationshipScore: avgRelationshipScore,
        sideBalanceScore,
        utilizationScore,
        accessibilityScore
      };
    }).filter(Boolean); // Remove null entries
    
    // Calculate overall metrics
    if (tableMetrics.length > 0) {
      metrics.familyIntegrityScore = tableMetrics.reduce((sum, m) => sum + m.familyIntegrityScore, 0) / tableMetrics.length;
      metrics.relationshipScore = tableMetrics.reduce((sum, m) => sum + m.relationshipScore, 0) / tableMetrics.length;
      metrics.sideBalanceScore = tableMetrics.reduce((sum, m) => sum + m.sideBalanceScore, 0) / tableMetrics.length;
      metrics.tableUtilizationScore = tableMetrics.reduce((sum, m) => sum + m.utilizationScore, 0) / tableMetrics.length;
      metrics.accessibilityScore = tableMetrics.reduce((sum, m) => sum + m.accessibilityScore, 0) / tableMetrics.length;
      
      // Calculate overall score with weighted components
      metrics.overallScore = (
        metrics.familyIntegrityScore * 0.3 + 
        metrics.relationshipScore * 0.3 + 
        metrics.sideBalanceScore * 0.15 + 
        metrics.tableUtilizationScore * 0.15 + 
        metrics.accessibilityScore * 0.1
      );
    }
    
    return metrics;
  }
  
  /**
   * Formats a seating plan for printing or export
   * @param {Object} seatingPlan - The seating plan
   * @param {Array} guests - Array of guest profiles
   * @returns {Object} Formatted seating plan
   */
  function formatSeatingPlan(seatingPlan, guests) {
    // Create a map of guest IDs to profiles for quick lookup
    const guestMap = {};
    guests.forEach(guest => {
      guestMap[guest.id] = guest;
      
      // Also map additional guests
      if (guest.additionalGuests) {
        guest.additionalGuests.forEach(subGuest => {
          guestMap[subGuest.id] = subGuest;
        });
      }
    });
    
    // Format each table
    const formattedTables = seatingPlan.tables.map(table => {
      // Get guest details for each assigned guest
      const assignedGuests = table.guests.map(guestId => {
        const guest = guestMap[guestId];
        if (!guest) {
          return { id: guestId, name: 'Unknown Guest' };
        }
        
        return {
          id: guestId,
          name: guest.name || guest.firstName + ' ' + guest.lastName,
          side: guest.side,
          relationshipToCouple: guest.relationshipToCouple,
          isVip: guest.isVip,
          hasAccessibilityNeeds: guest.hasAccessibilityNeeds || guest.accessibility,
          isPlusOne: guest.isPlusOne,
          primaryGuestId: guest.primaryGuestId
        };
      });
      
      // Group guests by family
      const familyGroups = {};
      assignedGuests.forEach(guest => {
        const guestObject = guestMap[guest.id];
        if (guestObject && guestObject.familyId) {
          if (!familyGroups[guestObject.familyId]) {
            familyGroups[guestObject.familyId] = [];
          }
          familyGroups[guestObject.familyId].push(guest);
        }
      });
      
      // Count sides
      const sideCounts = assignedGuests.reduce((counts, guest) => {
        if (guest.side) {
          counts[guest.side] = (counts[guest.side] || 0) + 1;
        }
        return counts;
      }, {});
      
      return {
        id: table.id,
        type: table.type,
        capacity: table.capacity,
        guestsCount: assignedGuests.length,
        utilizationRate: assignedGuests.length / table.capacity,
        guests: assignedGuests,
        familyGroups: Object.values(familyGroups),
        sideCounts,
        isAccessible: table.isAccessible,
        specialPurpose: table.specialPurpose
      };
    });
    
    // Format unassigned guests if any
    const unassignedGuests = (seatingPlan.unassignedGuests || []).map(guestId => {
      const guest = guestMap[guestId];
      if (!guest) {
        return { id: guestId, name: 'Unknown Guest' };
      }
      
      return {
        id: guestId,
        name: guest.name || guest.firstName + ' ' + guest.lastName,
        side: guest.side,
        relationshipToCouple: guest.relationshipToCouple
      };
    });
    
    return {
      tables: formattedTables,
      unassignedGuests,
      stats: {
        totalTables: formattedTables.length,
        totalAssignedGuests: formattedTables.reduce((sum, table) => sum + table.guestsCount, 0),
        totalUnassignedGuests: unassignedGuests.length,
        averageUtilization: formattedTables.reduce((sum, table) => sum + table.utilizationRate, 0) / formattedTables.length
      }
    };
  }
  
  /**
   * Exports seating plan to CSV format
   * @param {Object} seatingPlan - The seating plan
   * @param {Array} guests - Array of guest profiles
   * @returns {string} CSV string
   */
  function exportToCsv(seatingPlan, guests) {
    // Create a map of guest IDs to profiles for quick lookup
    const guestMap = {};
    guests.forEach(guest => {
      guestMap[guest.id] = guest;
      
      // Also map additional guests
      if (guest.additionalGuests) {
        guest.additionalGuests.forEach(subGuest => {
          guestMap[subGuest.id] = subGuest;
        });
      }
    });
    
    // CSV headers
    let csv = 'TableID,TableType,GuestID,GuestName,Side,Relationship,VIP,AccessibilityNeeds\n';
    
    // Add each guest's row
    seatingPlan.tables.forEach(table => {
      table.guests.forEach(guestId => {
        const guest = guestMap[guestId];
        if (!guest) return;
        
        const guestName = guest.name || `${guest.firstName} ${guest.lastName}`;
        const isVip = guest.isVip ? 'Yes' : 'No';
        const hasAccessibilityNeeds = (guest.hasAccessibilityNeeds || guest.accessibility) ? 'Yes' : 'No';
        
        // Escape fields that might contain commas
        const escapedName = `"${guestName.replace(/"/g, '""')}"`;
        const escapedRelationship = guest.relationshipToCouple ? 
          `"${guest.relationshipToCouple.replace(/"/g, '""')}"` : '""';
        
        csv += `${table.id},${table.type},${guestId},${escapedName},${guest.side || ''},${escapedRelationship},${isVip},${hasAccessibilityNeeds}\n`;
      });
    });
    
    // Add unassigned guests if any
    if (seatingPlan.unassignedGuests && seatingPlan.unassignedGuests.length > 0) {
      seatingPlan.unassignedGuests.forEach(guestId => {
        const guest = guestMap[guestId];
        if (!guest) return;
        
        const guestName = guest.name || `${guest.firstName} ${guest.lastName}`;
        const isVip = guest.isVip ? 'Yes' : 'No';
        const hasAccessibilityNeeds = (guest.hasAccessibilityNeeds || guest.accessibility) ? 'Yes' : 'No';
        
        const escapedName = `"${guestName.replace(/"/g, '""')}"`;
        const escapedRelationship = guest.relationshipToCouple ? 
          `"${guest.relationshipToCouple.replace(/"/g, '""')}"` : '""';
        
        csv += `Unassigned,Unassigned,${guestId},${escapedName},${guest.side || ''},${escapedRelationship},${isVip},${hasAccessibilityNeeds}\n`;
      });
    }
    
    return csv;
  }
  
  /**
   * Generates a visual map of the seating arrangement
   * @param {Object} seatingPlan - The seating plan
   * @returns {string} HTML representation of the seating map
   */
  function generateSeatingMap(seatingPlan) {
    let html = '<div class="seating-map">\n';
    
    // Add head table
    const headTable = seatingPlan.tables.find(table => table.id === "table-head");
    if (headTable) {
      html += '  <div class="head-table-section">\n';
      html += '    <div class="head-table">\n';
      html += '      <h3>Head Table</h3>\n';
      html += '      <div class="table-guests">\n';
      headTable.guests.forEach(guestId => {
        html += `        <div class="guest">${guestId}</div>\n`;
      });
      html += '      </div>\n';
      html += '    </div>\n';
      html += '  </div>\n';
    }
    
    // Group tables by type
    const tablesByType = {};
    seatingPlan.tables.forEach(table => {
      if (table.id === "table-head") return; // Skip head table as it's already handled
      
      if (!tablesByType[table.type]) {
        tablesByType[table.type] = [];
      }
      tablesByType[table.type].push(table);
    });
    
    // Add each table type section
    Object.entries(tablesByType).forEach(([type, tables]) => {
      html += `  <div class="table-section" data-type="${type}">\n`;
      html += `    <h3>${type}</h3>\n`;
      html += '    <div class="tables">\n';
      
      tables.forEach(table => {
        // Skip empty tables
        if (table.guests.length === 0) return;
        
        html += `      <div class="table" id="${table.id}" data-capacity="${table.capacity}">\n`;
        html += `        <div class="table-header">${table.id}</div>\n`;
        html += '        <div class="table-guests">\n';
        
        table.guests.forEach(guestId => {
          html += `          <div class="guest">${guestId}</div>\n`;
        });
        
        html += '        </div>\n';
        html += '      </div>\n';
      });
      
      html += '    </div>\n';
      html += '  </div>\n';
    });
    
    html += '</div>';
    
    return html;
  }
  
  /**
   * Logs performance metrics for the seating algorithm
   * @param {Object} metrics - Algorithm performance metrics
   */
  function logPerformance(metrics) {
    console.log('======== Seating Algorithm Performance ========');
    console.log(`Total execution time: ${metrics.totalTime}ms`);
    console.log(`Guest analysis time: ${metrics.guestAnalysisTime}ms`);
    console.log(`Relationship graph construction time: ${metrics.relationshipGraphTime}ms`);
    console.log(`Guest scoring time: ${metrics.scoringTime}ms`);
    console.log(`Group creation time: ${metrics.groupCreationTime}ms`);
    console.log(`Table assignment time: ${metrics.tableAssignmentTime}ms`);
    console.log('==============================================');
  }
  
export {
    validateGuestData,
    validateTableTypes,
    mergeConfig,
    calculateGuestCompatibility,
    generateRandomAssignment,
    evaluateSeatingPlan,
    formatSeatingPlan,
    exportToCsv,
    generateSeatingMap,
    logPerformance,
    shuffleArray
  };