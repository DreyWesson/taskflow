// /utils/tableUtils.js

/**
 * Reset all tables to empty with full capacity
 */
export function resetTables(tables) {
    const resetTables = {};
    
    Object.entries(tables).forEach(([tableName, table]) => {
      resetTables[tableName] = {
        ...table,
        availableSeats: table.capacity,
        guests: []
      };
    });
    
    return resetTables;
  }
  
  /**
   * Calculate table capacity and occupancy information
   */
  export function calculateTableOccupancy(tables) {
    const tableOccupancy = {};
    let totalCapacity = 0;
    let totalOccupied = 0;
    
    Object.entries(tables).forEach(([tableName, table]) => {
      const capacity = table.capacity || 0;
      const occupied = table.guests ? table.guests.length : 0;
      const occupancyRate = capacity > 0 ? (occupied / capacity * 100) : 0;
      
      tableOccupancy[tableName] = {
        capacity,
        occupied,
        availableSeats: table.availableSeats || 0,
        occupancyRate: Math.round(occupancyRate),
        isVip: tableName.includes('VIP'),
        isAccessibility: tableName.includes('Accessibility')
      };
      
      totalCapacity += capacity;
      totalOccupied += occupied;
    });
    
    const overallOccupancy = totalCapacity > 0 ? (totalOccupied / totalCapacity * 100) : 0;
    
    return {
      tables: tableOccupancy,
      overall: {
        totalCapacity,
        totalOccupied,
        occupancyRate: Math.round(overallOccupancy),
        availableSeats: totalCapacity - totalOccupied
      }
    };
  }
  
  /**
   * Calculate seating statistics including demographic breakdowns
   */
  export function calculateSeatingStatistics(tables) {
    const stats = {
      totalGuests: 0,
      totalAssigned: 0,
      totalCapacity: 0,
      availableSeats: 0,
      utilization: 0,
      demographics: {
        brideCount: 0,
        groomCount: 0,
        vipCount: 0,
        accessibilityCount: 0,
        confirmedCount: 0,
        tentativeCount: 0,
        declinedCount: 0
      },
      tableBreakdown: {}
    };
    
    // Count total guests, capacity and utilization
    Object.entries(tables).forEach(([tableName, table]) => {
      const tableGuests = table.guests || [];
      stats.totalGuests += tableGuests.length;
      stats.totalCapacity += table.capacity || 0;
      stats.availableSeats += table.availableSeats || 0;
      
      // Initialize table breakdown
      stats.tableBreakdown[tableName] = {
        capacity: table.capacity || 0,
        seated: tableGuests.length,
        availableSeats: table.availableSeats || 0,
        brideCount: 0,
        groomCount: 0,
        vipCount: 0,
        accessibilityCount: 0
      };
      
      // Count demographic distributions
      tableGuests.forEach(guest => {
        // Side distribution
        if (guest.side === 'Bride') {
          stats.demographics.brideCount++;
          stats.tableBreakdown[tableName].brideCount++;
        } else if (guest.side === 'Groom') {
          stats.demographics.groomCount++;
          stats.tableBreakdown[tableName].groomCount++;
        }
        
        // VIP count
        if (guest.hierarchy && guest.hierarchy.includes('VIP')) {
          stats.demographics.vipCount++;
          stats.tableBreakdown[tableName].vipCount++;
        }
        
        // Accessibility count
        if (guest.hasDisability || guest.prioritySeating) {
          stats.demographics.accessibilityCount++;
          stats.tableBreakdown[tableName].accessibilityCount++;
        }
        
        // RSVP status
        if (guest.rsvpStatus === 'Confirmed') {
          stats.demographics.confirmedCount++;
        } else if (guest.rsvpStatus === 'Tentative') {
          stats.demographics.tentativeCount++;
        } else if (guest.rsvpStatus === 'Declined') {
          stats.demographics.declinedCount++;
        }
      });
    });
    
    stats.totalAssigned = stats.totalGuests;
    stats.utilization = Math.round((stats.totalAssigned / stats.totalCapacity) * 100);
    
    return stats;
  }
  
  /**
   * Find tables with available seating that match specific criteria
   */
  export function findAvailableTables(tables, criteria = {}) {
    return Object.entries(tables)
      .filter(([tableName, table]) => {
        // Must have available seats
        if (table.availableSeats <= 0) return false;
        
        // Match VIP criteria if specified
        if (criteria.needsVip && !tableName.includes('VIP')) return false;
        
        // Match accessibility criteria if specified
        if (criteria.needsAccessibility && !tableName.includes('Accessibility')) return false;
        
        // Match bride/groom side criteria if specified
        if (criteria.side && table.guests && table.guests.length > 0) {
          // Calculate side counts
          const sideCount = {};
          table.guests.forEach(g => {
            if (g.side) sideCount[g.side] = (sideCount[g.side] || 0) + 1;
          });
          
          // If table has dominant side and it doesn't match, filter out
          const dominantSide = Object.entries(sideCount).sort((a, b) => b[1] - a[1])[0];
          if (dominantSide && dominantSide[0] !== criteria.side && dominantSide[1] > table.guests.length / 2) {
            return false;
          }
        }
        
        return true;
      })
      .map(([tableName, table]) => ({
        name: tableName,
        availableSeats: table.availableSeats,
        capacity: table.capacity,
        isVip: tableName.includes('VIP'),
        isAccessibility: tableName.includes('Accessibility')
      }));
  }
  
  /**
   * Check if a guest can be moved to a specific table
   */
  export function canMoveGuestToTable(guest, fromTable, toTable, settings) {
    // Check if target table has space
    if (toTable.availableSeats <= 0) return false;
    
    // Check VIP constraints
    if (guest.hierarchy && guest.hierarchy.includes('VIP') && 
        fromTable.includes('VIP') && 
        !toTable.includes('VIP') && 
        settings.priorityWeights.hierarchy > 0) {
      return false;
    }
    
    // Check accessibility constraints
    if (guest.hasDisability && 
        fromTable.includes('Accessibility') && 
        !toTable.includes('Accessibility') && 
        settings.priorityWeights.disability > 0) {
      return false;
    }
    
    return true;
  }

  export const getDistanceTagClasses = (distanceText) => {
    // Extract just the number from strings like "5 min to venue" or "30 min from St. Paul's Cathedral"
    const minutes = parseInt(distanceText.match(/\d+/)?.[0] || '0');
    
    if (minutes <= 10) {
      // Close: Green - same shade for both themes
      return "bg-success-light text-success-dark border border-success font-medium";
    } else if (minutes <= 30) {
      // Medium: Yellow/Warning - same shade for both themes
      return "bg-warning-light text-warning-dark border border-warning font-medium";
    } else {
      // Far: Red/Error - same shade for both themes
      return "bg-error-light text-error-dark border border-error font-medium";
    }
  };
