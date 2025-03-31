/**
 * helpers.js
 * Utility functions for the seating algorithm
 */

/**
 * Generate a unique ID with optional prefix
 * @param {String} prefix - Optional prefix for the ID
 * @returns {String} Unique ID
 */
export function generateUniqueId(prefix = '') {
    const timestamp = new Date().getTime().toString(36);
    const random = Math.random().toString(36).substring(2, 8);
    return `${prefix ? prefix + '-' : ''}${timestamp}-${random}`;
  }
  
  /**
   * Validate guest data for required fields and format
   * @param {Array} guestsData - Raw guest data
   * @returns {Object} Validation result
   */
  export function validateGuestData(guestsData) {
    const errors = [];
    
    if (!guestsData || !Array.isArray(guestsData)) {
      return { success: false, errors: ['Guest data must be an array'] };
    }
    
    if (guestsData.length === 0) {
      return { success: false, errors: ['Guest data array is empty'] };
    }
    
    // Check each guest for required fields
    guestsData.forEach((guest, index) => {
      if (!guest.id) {
        errors.push(`Guest at index ${index} is missing an ID`);
      }
      
      if (!guest.name) {
        errors.push(`Guest ${guest.id || index} is missing a name`);
      }
    });
    
    return {
      success: errors.length === 0,
      errors
    };
  }
  
  /**
   * Validate table types for required fields and format
   * @param {Array} tableTypes - Table types
   * @returns {Object} Validation result
   */
  export function validateTableTypes(tableTypes) {
    const errors = [];
    
    if (!tableTypes || !Array.isArray(tableTypes)) {
      return { success: false, errors: ['Table types must be an array'] };
    }
    
    if (tableTypes.length === 0) {
      return { success: false, errors: ['Table types array is empty'] };
    }
    
    // Check each table type for required fields
    tableTypes.forEach((type, index) => {
      if (!type.name) {
        errors.push(`Table type at index ${index} is missing a name`);
      }
    });
    
    // Check for required table types
    const requiredTypes = ['Head Table', 'VIP Table', 'Family Tables', 'Standard'];
    const typeNames = tableTypes.map(type => type.name);
    
    requiredTypes.forEach(required => {
      if (!typeNames.includes(required) && !typeNames.some(name => name.includes(required))) {
        errors.push(`Required table type "${required}" is missing`);
      }
    });
    
    return {
      success: errors.length === 0,
      errors
    };
  }
  
  /**
   * Format seating plan for display
   * @param {Object} seatingPlan - Seating plan
   * @param {Array} allGuests - All guest profiles
   * @returns {Object} Formatted seating plan
   */
  export function formatSeatingPlan(seatingPlan, allGuests) {
    const guestMap = {};
    allGuests.forEach(guest => {
      guestMap[guest.id] = guest;
    });
    
    const formattedTables = seatingPlan.tables.map(table => {
      const tableGuests = (table.guests || []).map(guestId => {
        const guest = guestMap[guestId];
        return {
          id: guestId,
          name: guest ? `${guest.name} ${guest.surname || ''}`.trim() : `Unknown (${guestId})`,
          side: guest ? guest.side : 'Unknown',
          relationship: guest ? guest.relationshipToCouple : 'Unknown',
          specialNeeds: guest ? (guest.hasAccessibilityNeeds ? 'Yes' : 'No') : 'Unknown'
        };
      });
      
      return {
        id: table.id,
        name: table.name,
        type: table.type,
        capacity: table.capacity,
        guests: tableGuests,
        guestCount: tableGuests.length,
        remainingCapacity: table.capacity - tableGuests.length
      };
    });
    
    return {
      tables: formattedTables,
      totalTables: formattedTables.length,
      totalGuests: allGuests.length,
      assignedGuests: formattedTables.reduce((sum, table) => sum + table.guestCount, 0),
      unassignedGuests: allGuests.length - formattedTables.reduce((sum, table) => sum + table.guestCount, 0)
    };
  }
  
  /**
   * Export seating plan to CSV format
   * @param {Object} seatingPlan - Seating plan
   * @param {Array} allGuests - All guest profiles
   * @returns {String} CSV formatted string
   */
  export function exportToCsv(seatingPlan, allGuests) {
    const guestMap = {};
    allGuests.forEach(guest => {
      guestMap[guest.id] = guest;
    });
    
    let csv = 'Table Name,Table Type,Guest Name,Guest Side,Relationship,Special Needs\n';
    
    seatingPlan.tables.forEach(table => {
      if (!table.guests || table.guests.length === 0) {
        csv += `${table.name},${table.type},No guests assigned,,\n`;
        return;
      }
      
      table.guests.forEach(guestId => {
        const guest = guestMap[guestId];
        if (guest) {
          const name = `${guest.name} ${guest.surname || ''}`.trim();
          const side = guest.side || 'Unknown';
          const relationship = guest.relationshipToCouple || 'Guest';
          const specialNeeds = guest.hasAccessibilityNeeds ? 'Yes' : 'No';
          
          csv += `${table.name},${table.type},${name},${side},${relationship},${specialNeeds}\n`;
        } else {
          csv += `${table.name},${table.type},Unknown (${guestId}),Unknown,Unknown,Unknown\n`;
        }
      });
    });
    
    return csv;
  }
  
  /**
   * Log debug information
   * @param {String} message - Message to log
   * @param {Object} data - Optional data to log
   */
  export function logInfo(message, data) {
    console.log(`[INFO] ${message}`);
    if (data) {
      console.log(data);
    }
  }
  
  /**
   * Deep clone an object
   * @param {Object} obj - Object to clone
   * @returns {Object} Cloned object
   */
  export function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }