// /**
//  * Nigerian Wedding Hierarchical Seating Algorithm - Architecture
//  * 
//  * This file provides an overview of the modular architecture for the seating algorithm.
//  * The implementation is split into multiple files for maintainability.
//  * 
//  * Main Components:
//  * 1. Core Algorithm (HierarchicalSeatingPlanner.js) - Main entry point and orchestration
//  * 2. Guest Analysis (GuestAnalyzer.js) - Processes and enhances guest data
//  * 3. Relationship Tiers (RelationshipTierAssigner.js) - Assigns guests to relationship tiers
//  * 4. Relationship Groups (RelationshipGrouper.js) - Creates groups within tiers
//  * 5. Table Assignment (TieredTableAssigner.js) - Assigns groups to tables
//  * 6. Statistics & Validation (StatsGenerator.js) - Generates plan statistics and validation
//  * 7. Configuration (Config.js) - Configuration schema and defaults
//  * 8. Utilities (utils/*.js) - Helper functions for various operations
//  * 
//  * Data Flow:
//  * Raw Guest Data → Guest Profiles → Tiered Guests → Relationship Groups → Table Assignments → Final Seating Plan
//  */

// // Example usage of the complete system
// import HierarchicalSeatingPlanner from './HierarchicalSeatingPlanner';

// /**
//  * Creates a seating plan using the hierarchical approach
//  * @param {Array} guestsData - Raw guest data
//  * @param {Array} attireCategories - Attire categories
//  * @param {Array} tableTypes - Table types
//  * @param {Object} config - Configuration options
//  * @returns {Object} Seating plan and statistics
//  */
// function createHierarchicalSeatingPlan(guestsData, attireCategories, tableTypes, config) {
//   const planner = new HierarchicalSeatingPlanner(attireCategories, tableTypes, config);
//   return planner.createSeatingPlan(guestsData);
// }

// export { createHierarchicalSeatingPlan };
/**
 * Hierarchical Nigerian Wedding Seating Algorithm - Main Entry Point
 * 
 * This file serves as the main entry point for the seating algorithm.
 * It exposes the main function and any necessary utilities.
 */

import HierarchicalSeatingPlanner from './HierarchicalSeatingPlanner';
import { validateGuestData, validateTableTypes, formatSeatingPlan, exportToCsv, evaluateSeatingPlan } from './utils/validation.js';
import { mergeConfig, getStrategyConfig, SEATING_STRATEGIES } from './config.js';

/**
 * Creates a seating plan using the hierarchical approach
 * @param {Array} guestsData - Raw guest data
 * @param {Array} attireCategories - Attire categories
 * @param {Array} tableTypes - Table types
 * @param {Object} config - Configuration options
 * @returns {Object} Seating plan and statistics
 */
function createHierarchicalSeatingPlan(guestsData, attireCategories, tableTypes, config) {
  console.log("Starting hierarchical seating plan creation");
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
  
  // Check if a predefined strategy was requested
  if (config && config.strategy && SEATING_STRATEGIES[config.strategy]) {
    const strategyConfig = getStrategyConfig(config.strategy);
    config = { ...strategyConfig, ...config };
    console.log(`Using ${config.strategy} strategy with customizations`);
  }
  
  // Create and execute the planner
  const planner = new HierarchicalSeatingPlanner(attireCategories, tableTypes, config);
  const result = planner.createSeatingPlan(guestsData);
  
  console.log("Seating plan created successfully");
  console.log("Tables created:", result.seatingPlan.tables.length);
  
  // Generate additional data for the result
  return {
    ...result,
    formattedPlan: formatSeatingPlan(result.seatingPlan, result.allGuests),
    exportToCsv: () => exportToCsv(result.seatingPlan, result.allGuests)
  };
}

// Export the main function and important utilities
export {
  createHierarchicalSeatingPlan,
  HierarchicalSeatingPlanner,
  SEATING_STRATEGIES,
  mergeConfig,
  getStrategyConfig
};

// Default export
export default createHierarchicalSeatingPlan;