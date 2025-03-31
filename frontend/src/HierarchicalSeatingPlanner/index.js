/**
 * index.js
 * Main entry point for the hierarchical tiered seating algorithm
 */

import { mergeConfig, getStrategyConfig, SEATING_STRATEGIES } from '../../../Seat/config.js';
import HierarchicalSeatingPlanner from './HierarchicalSeatingPlanner.js';
// import { mergeConfig, getStrategyConfig, SEATING_STRATEGIES } from './config.js';
import { validateGuestData, validateTableTypes, formatSeatingPlan, exportToCsv } from './utils/helpers.js';

/**
 * Create a hierarchical seating plan from guest data and configuration
 * @param {Array} guestsData - Raw guest data
 * @param {Array} attireCategories - Attire categories
 * @param {Array} tableTypes - Table types 
 * @param {Object} config - Configuration options
 * @returns {Object} Complete seating plan with additional data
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