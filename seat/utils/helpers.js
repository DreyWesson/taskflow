/**
 * utils/Helpers.js
 * Common utility functions for the seating algorithm
 */

/**
 * Generate a unique ID with optional prefix
 * @param {String} prefix - Optional prefix for the ID
 * @returns {String} Unique ID
 */
export function generateUniqueId(prefix = '') {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000);
    return `${prefix ? prefix + '-' : ''}${timestamp}-${random}`;
  }
  
  /**
   * Group guests by a specified property
   * @param {Array} guests - Guests to group
   * @param {String} property - Property to group by
   * @returns {Object} Grouped guests
   */
  export function groupBy(guests, property) {
    return guests.reduce((groups, guest) => {
      const key = guest[property];
      if (key) {
        if (!groups[key]) {
          groups[key] = [];
        }
        groups[key].push(guest);
      }
      return groups;
    }, {});
  }
  
  /**
   * Sort guests by multiple properties
   * @param {Array} guests - Guests to sort
   * @param {Array} properties - Properties to sort by
   * @returns {Array} Sorted guests
   */
  export function multiSort(guests, properties) {
    return [...guests].sort((a, b) => {
      for (const prop of properties) {
        const reverse = prop.startsWith('-');
        const actualProp = reverse ? prop.substring(1) : prop;
        
        const valueA = getPropValue(a, actualProp);
        const valueB = getPropValue(b, actualProp);
        
        if (valueA !== valueB) {
          if (reverse) {
            return valueA > valueB ? -1 : 1;
          } else {
            return valueA < valueB ? -1 : 1;
          }
        }
      }
      return 0;
    });
  }
  
  /**
   * Get property value, supporting dot notation
   * @param {Object} obj - Object to get value from
   * @param {String} prop - Property name, supports dot notation
   * @returns {*} Property value
   */
  function getPropValue(obj, prop) {
    if (!prop.includes('.')) {
      return obj[prop];
    }
    
    const parts = prop.split('.');
    let value = obj;
    
    for (const part of parts) {
      if (value === null || value === undefined) {
        return undefined;
      }
      value = value[part];
    }
    
    return value;
  }
  
  /**
   * Chunk an array into smaller arrays of specified size
   * @param {Array} array - Array to chunk
   * @param {Number} chunkSize - Size of each chunk
   * @returns {Array} Array of chunks
   */
  export function chunkArray(array, chunkSize) {
    const chunks = [];
    for (let i = 0; i < array.length; i += chunkSize) {
      chunks.push(array.slice(i, i + chunkSize));
    }
    return chunks;
  }
  
  /**
   * Calculate distance between two groups based on attributes
   * @param {Object} group1 - First group
   * @param {Object} group2 - Second group
   * @param {Object} weights - Attribute weights
   * @returns {Number} Distance score (lower is more compatible)
   */
  export function calculateGroupDistance(group1, group2, weights) {
    let distance = 0;
    
    // Side compatibility
    if (group1.side && group2.side && group1.side !== group2.side && group1.side !== "Both" && group2.side !== "Both") {
      distance += weights.sideWeight || 5;
    }
    
    // Attire compatibility
    if (group1.attireId && group2.attireId && group1.attireId !== group2.attireId) {
      distance += weights.attireWeight || 3;
    }
    
    // Family relationship
    if (group1.familyGroupId && group2.familyGroupId && group1.familyGroupId === group2.familyGroupId) {
      distance -= weights.familyWeight || 8;
    }
    
    // Tier compatibility
    if (group1.tier && group2.tier && group1.tier !== group2.tier) {
      distance += Math.abs(group1.tier - group2.tier) * (weights.tierWeight || 2);
    }
    
    return distance;
  }
  
  /**
   * Find the optimal number of tables needed
   * @param {Array} groups - Guest groups
   * @param {Number} tableCapacity - Table capacity
   * @returns {Number} Optimal number of tables
   */
  export function findOptimalTableCount(groups, tableCapacity) {
    const totalGuests = groups.reduce((sum, group) => sum + group.guests.length, 0);
    
    // Start with the minimum number of tables needed
    let minTables = Math.ceil(totalGuests / tableCapacity);
    
    // If we don't want to split groups, we might need more tables
    const needsExtraTables = groups.some(group => {
      // If any group is larger than table capacity, we need to split it
      return group.guests.length > tableCapacity;
    });
    
    if (needsExtraTables) {
      // Calculate how many extra tables we need for large groups
      const extraTables = groups.reduce((sum, group) => {
        if (group.guests.length > tableCapacity) {
          return sum + Math.ceil(group.guests.length / tableCapacity) - 1;
        }
        return sum;
      }, 0);
      
      minTables += extraTables;
    }
    
    return minTables;
  }
  
  /**
   * Convert a seating plan to CSV format
   * @param {Object} seatingPlan - Seating plan
   * @param {Array} allGuests - All guest profiles
   * @returns {String} CSV data
   */
  export function seatingPlanToCsv(seatingPlan, allGuests) {
    const tables = seatingPlan.tables || [];
    const rows = [];
    
    // Add header row
    rows.push(['Guest ID', 'Guest Name', 'Side', 'Relationship', 'Table ID', 'Table Name', 'Table Type']);
    
    // Add a row for each guest
    tables.forEach(table => {
      (table.guests || []).forEach(guestId => {
        const guest = allGuests.find(g => g.id === guestId);
        if (guest) {
          rows.push([
            guest.id,
            `${guest.name} ${guest.surname || ''}`,
            guest.side || 'Unknown',
            guest.relationshipToCouple || 'Guest',
            table.id,
            table.name,
            table.type
          ]);
        }
      });
    });
    
    // Add unassigned guests
    const assignedGuestIds = new Set(tables.flatMap(table => table.guests || []));
    allGuests.forEach(guest => {
      if (!assignedGuestIds.has(guest.id)) {
        rows.push([
          guest.id,
          `${guest.name} ${guest.surname || ''}`,
          guest.side || 'Unknown',
          guest.relationshipToCouple || 'Guest',
          'UNASSIGNED',
          'UNASSIGNED',
          'UNASSIGNED'
        ]);
      }
    });
    
    // Convert to CSV
    return rows.map(row => row.join(',')).join('\n');
  }
  
  /**
   * Deep clone an object or array
   * @param {*} obj - Object to clone
   * @returns {*} Cloned object
   */
  export function deepClone(obj) {
    if (obj === null || typeof obj !== 'object') {
      return obj;
    }
    
    if (Array.isArray(obj)) {
      return obj.map(item => deepClone(item));
    }
    
    const cloned = {};
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        cloned[key] = deepClone(obj[key]);
      }
    }
    
    return cloned;
  }
  
  /**
   * Safely merge objects
   * @param {Object} target - Target object
   * @param {Object} source - Source object
   * @returns {Object} Merged object
   */
  export function mergeObjects(target, source) {
    const result = { ...target };
    
    if (!source || typeof source !== 'object') {
      return result;
    }
    
    Object.keys(source).forEach(key => {
      if (source[key] instanceof Object && key in target && target[key] instanceof Object) {
        result[key] = mergeObjects(target[key], source[key]);
      } else {
        result[key] = source[key];
      }
    });
    
    return result;
  }
  
  /**
   * Calculate average relationship tier value for a group
   * @param {Array} guests - Guests in the group
   * @returns {Number} Average tier value
   */
  export function calculateAverageTierValue(guests) {
    if (!guests || guests.length === 0) {
      return 0;
    }
    
    const sum = guests.reduce((total, guest) => {
      return total + (guest.relationshipTierValue || 0);
    }, 0);
    
    return sum / guests.length;
  }
  
  /**
   * Validate if a group can fit at a table
   * @param {Object} group - Group to check
   * @param {Object} table - Table to check
   * @returns {Boolean} True if the group can fit
   */
  export function canGroupFitAtTable(group, table) {
    // Check capacity
    if (group.guests.length > table.remainingCapacity) {
      return false;
    }
    
    return true;
  }
  
  export default {
    generateUniqueId,
    groupBy,
    multiSort,
    getPropValue,
    chunkArray,
    calculateGroupDistance,
    findOptimalTableCount,
    seatingPlanToCsv,
    deepClone,
    mergeObjects,
    calculateAverageTierValue,
    canGroupFitAtTable
  };