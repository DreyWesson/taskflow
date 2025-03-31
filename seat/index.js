
import HierarchicalSeatingPlanner from './HierarchicalSeatingPlanner';
import { validateGuestData, validateTableTypes, formatSeatingPlan, exportToCsv, evaluateSeatingPlan } from './utils/validation.js';
import { mergeConfig, getStrategyConfig, SEATING_STRATEGIES } from './config.js';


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