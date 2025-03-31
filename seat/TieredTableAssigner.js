/**
 * TieredTableAssigner.js
 * Assigns guest groups to tables based on tiers and relationships
 */

import { generateUniqueId } from './utils/helpers';

class TieredTableAssigner {
  /**
   * Initialize the table assigner
   * @param {Array} tableTypes - Available table types
   * @param {Object} config - Configuration options
   */
  constructor(tableTypes, config) {
    this.tableTypes = tableTypes || [];
    this.config = config || {};
    
    // Default capacities if not provided in config
    this.tableCapacities = {
      "Head Table": this.config.vipTableCapacity || 8,
      "VIP Table": this.config.vipTableCapacity || 6,
      "Family Tables": this.config.standardTableCapacity || 8,
      "Bridal Party Table": this.config.standardTableCapacity || 8,
      "Groom's Party Table": this.config.standardTableCapacity || 8,
      "Wedding Party Table": this.config.standardTableCapacity || 8,
      "Accessibility Table": this.config.accessibilityTableCapacity || 6,
      "Children's Table": this.config.standardTableCapacity || 8,
      "Vendor Table": this.config.standardTableCapacity || 8,
      "Standard": this.config.standardTableCapacity || 8
    };
  }

  /**
   * Assign tables to all guest groups
   * @param {Array} relationshipGroups - Guest groups to assign
   * @returns {Object} Seating plan with tables and assignments
   */
  assignTables(relationshipGroups) {
    // Initialize the seating plan
    const seatingPlan = {
      tables: [],
      unassignedGroups: []
    };
    
    // Sort groups by priority (highest first)
    const sortedGroups = [...relationshipGroups].sort((a, b) => 
      b.priority - a.priority
    );
    
    // Track created tables by type
    const tablesByType = {};
    
    // Process special tables first
    const specialGroups = sortedGroups.filter(group => 
      group.requiresSpecialTable || 
      group.tableType === "Head Table" ||
      group.tableType === "Accessibility Table" ||
      group.tableType === "Children's Table"
    );
    
    // Process regular groups
    const regularGroups = sortedGroups.filter(group => 
      !specialGroups.includes(group)
    );
    
    // Assign special groups first
    this.assignSpecialGroups(specialGroups, seatingPlan, tablesByType);
    
    // Assign regular groups
    this.assignRegularGroups(regularGroups, seatingPlan, tablesByType);
    
    // Post-process: balance tables if needed
    if (this.config.balanceTableSizes) {
      this.balanceTables(seatingPlan);
    }
    
    return seatingPlan;
  }

  /**
   * Assign special groups to tables
   * @param {Array} specialGroups - Special groups to assign
   * @param {Object} seatingPlan - Seating plan to update
   * @param {Object} tablesByType - Tracking of tables by type
   */
  assignSpecialGroups(specialGroups, seatingPlan, tablesByType) {
    // Process each special group
    specialGroups.forEach(group => {
      // Create a dedicated table for this group
      const table = this.createTable(
        group.tableType, 
        Math.max(
          group.guests.length, 
          this.tableCapacities[group.tableType] || this.config.standardTableCapacity
        )
      );
      
      // Track table by type
      if (!tablesByType[group.tableType]) {
        tablesByType[group.tableType] = [];
      }
      tablesByType[group.tableType].push(table);
      
      // Assign guests to table
      table.guests = group.guests.map(guest => guest.id);
      
      // Update remaining capacity
      table.remainingCapacity = table.capacity - table.guests.length;
      
      // Add table to seating plan
      seatingPlan.tables.push(table);
    });
  }

  /**
   * Assign regular groups to tables
   * @param {Array} regularGroups - Regular groups to assign
   * @param {Object} seatingPlan - Seating plan to update
   * @param {Object} tablesByType - Tracking of tables by type
   */
  assignRegularGroups(regularGroups, seatingPlan, tablesByType) {
    // Process each regular group
    regularGroups.forEach(group => {
      // Try to find existing tables of the right type with space
      const compatibleTables = this.findCompatibleTables(
        group, 
        seatingPlan.tables, 
        tablesByType
      );
      
      if (compatibleTables.length > 0) {
        // Found compatible tables - try to assign the group
        const assignmentSuccess = this.assignGroupToExistingTables(
          group, 
          compatibleTables, 
          this.config.allowSplittingFamilies
        );
        
        if (!assignmentSuccess) {
          // Couldn't assign to existing tables - create new table
          this.createNewTableForGroup(group, seatingPlan, tablesByType);
        }
      } else {
        // No compatible tables - create new table
        this.createNewTableForGroup(group, seatingPlan, tablesByType);
      }
    });
  }

  /**
   * Find tables compatible with a group
   * @param {Object} group - Group to assign
   * @param {Array} tables - Existing tables
   * @param {Object} tablesByType - Tracking of tables by type
   * @returns {Array} Compatible tables
   */
  findCompatibleTables(group, tables, tablesByType) {
    // Get preferred table type
    const preferredType = group.tableType || "Standard";
    
    // Consider table type strictness
    const strictTableAssignment = this.config.strictTableAssignment || false;
    
    // Find tables of the right type (or any type if not strict)
    const candidateTables = strictTableAssignment 
      ? tables.filter(table => table.type === preferredType)
      : tables;
    
    // Filter for compatibility (side, attire, etc.)
    return candidateTables.filter(table => 
      this.isTableCompatibleWithGroup(table, group)
    );
  }

  /**
   * Check if a table is compatible with a group
   * @param {Object} table - Table to check
   * @param {Object} group - Group to assign
   * @returns {Boolean} True if compatible
   */
  isTableCompatibleWithGroup(table, group) {
    // Check capacity
    if (table.remainingCapacity < group.guests.length) {
      return false;
    }
    
    // If table is empty, it's compatible
    if (!table.guests || table.guests.length === 0) {
      return true;
    }
    
    // Check side compatibility (if strict side separation is enabled)
    if (this.config.strictSideSeparation && group.side) {
      if (table.side && table.side !== group.side) {
        return false;
      }
    }
    
    // Check attire compatibility (if attire matching is important)
    if (this.config.attireMatchingPriority > 7 && group.attireId) {
      if (table.attireId && table.attireId !== group.attireId) {
        return false;
      }
    }
    
    return true;
  }

  /**
   * Assign a group to existing tables
   * @param {Object} group - Group to assign
   * @param {Array} compatibleTables - Compatible tables
   * @param {Boolean} allowSplitting - Whether to allow splitting groups
   * @returns {Boolean} True if assignment successful
   */
  assignGroupToExistingTables(group, compatibleTables, allowSplitting) {
    // Sort tables by remaining capacity (most space first)
    const sortedTables = [...compatibleTables].sort((a, b) => 
      b.remainingCapacity - a.remainingCapacity
    );
    
    // If any table can fit the whole group, use that
    const tableThatFitsAll = sortedTables.find(table => 
      table.remainingCapacity >= group.guests.length
    );
    
    if (tableThatFitsAll) {
      // Assign all guests to this table
      tableThatFitsAll.guests = [
        ...tableThatFitsAll.guests || [], 
        ...group.guests.map(guest => guest.id)
      ];
      
      // Update remaining capacity
      tableThatFitsAll.remainingCapacity -= group.guests.length;
      
      // If table didn't have side or attire info, add from group
      if (group.side && !tableThatFitsAll.side) {
        tableThatFitsAll.side = group.side;
      }
      
      if (group.attireId && !tableThatFitsAll.attireId) {
        tableThatFitsAll.attireId = group.attireId;
      }
      
      return true;
    }
    
    // If we can't fit all together and splitting is not allowed, return false
    if (!allowSplitting) {
      return false;
    }
    
    // Try to split the group across multiple tables
    let remainingGuests = [...group.guests];
    
    for (const table of sortedTables) {
      if (remainingGuests.length === 0) break;
      
      // Calculate how many guests can fit at this table
      const guestsToAssign = remainingGuests.slice(0, table.remainingCapacity);
      
      // Assign guests to this table
      table.guests = [
        ...table.guests || [], 
        ...guestsToAssign.map(guest => guest.id)
      ];
      
      // Update remaining capacity
      table.remainingCapacity -= guestsToAssign.length;
      
      // Remove assigned guests from remaining
      remainingGuests = remainingGuests.slice(guestsToAssign.length);
    }
    
    // If we assigned all guests, return true
    return remainingGuests.length === 0;
  }

  /**
   * Create a new table for a group
   * @param {Object} group - Group to assign
   * @param {Object} seatingPlan - Seating plan to update
   * @param {Object} tablesByType - Tracking of tables by type
   */
  createNewTableForGroup(group, seatingPlan, tablesByType) {
    // Determine table type
    const tableType = group.tableType || "Standard";
    
    // Determine table capacity
    const baseCapacity = this.tableCapacities[tableType] || this.config.standardTableCapacity;
    const neededCapacity = group.guests.length;
    
    // Calculate capacity with buffer
    const bufferPercentage = this.config.capacityBuffer / 100;
    const capacityWithBuffer = Math.ceil(neededCapacity * (1 + bufferPercentage));
    
    // Use capacity within min/max constraints
    const finalCapacity = Math.min(
      Math.max(
        capacityWithBuffer,
        Math.max(neededCapacity, this.config.minTableCapacity || 4)
      ),
      this.config.maxTableCapacity || 12
    );
    
    // Create the table
    const table = this.createTable(tableType, finalCapacity);
    
    // Add properties from group
    if (group.side) {
      table.side = group.side;
    }
    
    if (group.attireId) {
      table.attireId = group.attireId;
    }
    
    // Assign guests
    table.guests = group.guests.map(guest => guest.id);
    
    // Update remaining capacity
    table.remainingCapacity = table.capacity - table.guests.length;
    
    // Track table by type
    if (!tablesByType[tableType]) {
      tablesByType[tableType] = [];
    }
    tablesByType[tableType].push(table);
    
    // Add table to seating plan
    seatingPlan.tables.push(table);
  }

//   /**
//    * Create a table object
//    * @param {String} type - Table type
//    * @param {Number} capacity - Table capacity
//    * @returns {Object} Table object
//    */
//   createTable(type, capacity) {
//     const tableCount = this.getTableCountByType(type);
//     const tableName = `${type}-${tableCount + 1}`;
    
//     return {
//       id: generateUniqueId('table'),
//       name: tableName,
//       type: type,
//       capacity: capacity,
//       remainingCapacity: capacity,
//       guests: []
//     };
//   }
/**
 * Create a table object with a more descriptive name
 * @param {String} type - Table type
 * @param {Number} capacity - Table capacity
 * @returns {Object} Table object
 */
createTable(type, capacity) {
    // Get current count of this table type
    const tableCount = this.getTableCountByType(type);
    
    // Generate a more descriptive name based on the table type
    let tableName;
    
    switch(type) {
      case "Head Table":
        tableName = "Bridal Table";
        break;
      case "VIP Table":
        tableName = `VIP Table ${tableCount + 1}`;
        break;
      case "Family Tables":
        tableName = `Family Table ${tableCount + 1}`;
        break;
      case "Bridal Party Table":
        tableName = "Bridesmaids' Table";
        break;
      case "Groom's Party Table":
        tableName = "Groomsmen's Table";
        break;
      case "Wedding Party Table":
        tableName = "Wedding Party Table";
        break;
      case "Accessibility Table":
        tableName = `Accessibility Table ${tableCount + 1}`;
        break;
      case "Children's Table":
        tableName = `Children's Table ${tableCount + 1}`;
        break;
      case "Vendor Table":
        tableName = "Vendor Table";
        break;
      default:
        tableName = `Table ${tableCount + 1}`;
    }
    
    return {
      id: generateUniqueId('table'),
      name: tableName,
      type: type,
      capacity: capacity,
      remainingCapacity: capacity,
      guests: []
    };
  }

  /**
   * Get count of tables by type
   * @param {String} type - Table type
   * @returns {Number} Count of tables
   */
  getTableCountByType(type) {
    return this.tableTypes.filter(t => t.name === type).length || 0;
  }

  /**
   * Balance tables to distribute guests more evenly
   * @param {Object} seatingPlan - Seating plan to update
   */
  balanceTables(seatingPlan) {
    // Group tables by type
    const tablesByType = {};
    
    seatingPlan.tables.forEach(table => {
      if (!tablesByType[table.type]) {
        tablesByType[table.type] = [];
      }
      tablesByType[table.type].push(table);
    });
    
    // Balance each type separately
    Object.values(tablesByType).forEach(tables => {
      this.balanceTablesOfSameType(tables);
    });
  }

  /**
   * Balance tables of the same type
   * @param {Array} tables - Tables to balance
   */
  balanceTablesOfSameType(tables) {
    if (!tables || tables.length <= 1) return;
    
    // Calculate target capacity
    const totalCapacity = tables.reduce((sum, table) => sum + table.capacity, 0);
    const totalGuests = tables.reduce((sum, table) => sum + (table.guests?.length || 0), 0);
    const averageGuests = Math.floor(totalGuests / tables.length);
    
    // Skip if all tables are already balanced
    const isBalanced = tables.every(table => {
      const guestCount = table.guests?.length || 0;
      return Math.abs(guestCount - averageGuests) <= 1;
    });
    
    if (isBalanced) return;
    
    // Identify overflow and underflow tables
    const overflowTables = tables.filter(table => 
      (table.guests?.length || 0) > averageGuests + 1
    );
    
    const underflowTables = tables.filter(table => 
      (table.guests?.length || 0) < averageGuests - 1
    );
    
    // Move guests from overflow to underflow tables
    overflowTables.forEach(sourceTable => {
      let guestsToMove = (sourceTable.guests?.length || 0) - averageGuests;
      
      while (guestsToMove > 0 && underflowTables.length > 0) {
        // Find the most underflowed table
        const targetTable = underflowTables.reduce((most, table) => 
          (most.guests?.length || 0) < (table.guests?.length || 0) ? most : table
        );
        
        // Calculate how many guests to move to this table
        const spaceInTarget = averageGuests - (targetTable.guests?.length || 0);
        const moveCount = Math.min(guestsToMove, spaceInTarget);
        
        if (moveCount <= 0) break;
        
        // Move guests
        const guestsToTransfer = sourceTable.guests.slice(
          sourceTable.guests.length - moveCount
        );
        
        sourceTable.guests = sourceTable.guests.slice(
          0, sourceTable.guests.length - moveCount
        );
        
        targetTable.guests = [
          ...(targetTable.guests || []),
          ...guestsToTransfer
        ];
        
        // Update capacities
        sourceTable.remainingCapacity += moveCount;
        targetTable.remainingCapacity -= moveCount;
        
        // Update counters
        guestsToMove -= moveCount;
        
        // Remove target table from underflow if it's now balanced
        if ((targetTable.guests?.length || 0) >= averageGuests - 1) {
          const index = underflowTables.indexOf(targetTable);
          if (index >= 0) {
            underflowTables.splice(index, 1);
          }
        }
      }
    });
  }
}

export default TieredTableAssigner;