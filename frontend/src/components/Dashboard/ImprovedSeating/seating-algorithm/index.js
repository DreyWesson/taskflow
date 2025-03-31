// /**
//  * Nigerian Wedding Intelligent Seating Algorithm
//  * Main entry point
//  */

// In your entry point file:
import SeatingArrangementSystem from './SeatingArrangementSystem';
import { 
  validateGuestData, 
  validateTableTypes, 
  formatSeatingPlan, 
  exportToCsv, 
  evaluateSeatingPlan 
} from './utils';

/**
 * Creates a seating plan based on guest data and configuration
 * @param {Array} guestsData - Array of guest data objects
 * @param {Array} attireCategories - Array of attire category objects
 * @param {Array} tableTypes - Array of table type objects
 * @param {Object} config - Configuration options
 * @returns {Object} The seating plan and statistics
 */
function createSeatingPlan(guestsData, attireCategories, tableTypes, config) {
  console.log("Applied configuration:", JSON.stringify(config));

  // Validate inputs before creating the system
  const guestValidation = validateGuestData(guestsData);
  if (!guestValidation.success) {
    throw new Error(`Invalid guest data: ${guestValidation.errors.join(', ')}`);
  }

  const tableValidation = validateTableTypes(tableTypes);
  if (!tableValidation.success) {
    throw new Error(`Invalid table types: ${tableValidation.errors.join(', ')}`);
  }

  const seatingSystem = new SeatingArrangementSystem(
    guestsData,
    attireCategories,
    tableTypes,
    config
  );
  
  // Generate the seating plan
  const result = seatingSystem.generateSeatingPlan();

  console.log("Tables created:", result.seatingPlan.tables.length);
  console.log("Group count:", result.seatingPlan.unassignedGroups.length);
  
  // Enhance with additional utils functionality
  const formattedPlan = formatSeatingPlan(result.seatingPlan, result.allGuests);
  const quality = evaluateSeatingPlan(
    result.seatingPlan, 
    result.allGuests, 
    seatingSystem.relationshipGraph.graph,
    seatingSystem.config
  );
  
  // Add the formatted plan and quality metrics to the result
  return {
    ...result,
    formattedPlan,
    quality,
    exportToCsv: () => exportToCsv(result.seatingPlan, result.allGuests)
  };
}

export {
  createSeatingPlan
};