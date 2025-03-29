/**
 * Nigerian Wedding Intelligent Seating Algorithm
 * Main entry point
 */

import SeatingArrangementSystem from './SeatingArrangementSystem';

/**
 * Creates a seating plan based on guest data and configuration
 * @param {Array} guestsData - Array of guest data objects
 * @param {Array} attireCategories - Array of attire category objects
 * @param {Array} tableTypes - Array of table type objects
 * @param {Object} config - Configuration options
 * @returns {Object} The seating plan and statistics
 */
function createSeatingPlan(guestsData, attireCategories, tableTypes, config) {
  const seatingSystem = new SeatingArrangementSystem(
    guestsData, 
    attireCategories, 
    tableTypes, 
    config
  );
  
  return seatingSystem.generateSeatingPlan();
}

export {
  createSeatingPlan
};