// /**
//  * Nigerian Wedding Intelligent Seating Algorithm
//  * Main entry point
//  */

// import SeatingArrangementSystem from './SeatingArrangementSystem';

// /**
//  * Creates a seating plan based on guest data and configuration
//  * @param {Array} guestsData - Array of guest data objects
//  * @param {Array} attireCategories - Array of attire category objects
//  * @param {Array} tableTypes - Array of table type objects
//  * @param {Object} config - Configuration options
//  * @returns {Object} The seating plan and statistics
//  */
// function createSeatingPlan(guestsData, attireCategories, tableTypes, config) {
//   const seatingSystem = new SeatingArrangementSystem(
//     guestsData, 
//     attireCategories, 
//     tableTypes, 
//     config
//   );
  
//   return seatingSystem.generateSeatingPlan();
// }

// export {
//   createSeatingPlan
// };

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
  console.log({config, DEFAULT: "DEFAULT"})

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