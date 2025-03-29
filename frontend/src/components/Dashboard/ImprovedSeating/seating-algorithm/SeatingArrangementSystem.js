/**
 * Nigerian Wedding Intelligent Seating Algorithm
 * Main orchestrator class
 */

import GuestAnalyzer from './GuestAnalyzer';
import RelationshipGraph from './RelationshipGraph';
import GuestScorer from './GuestScorer';
import GuestGroupCreator from './GuestGroupCreator';
import TableAssigner from './TableAssigner';
import { validateGuestData, validateTableTypes, mergeConfig, logPerformance } from './utils';

class SeatingArrangementSystem {
  /**
   * Constructor
   * @param {Array} guestsData - Array of guest data objects
   * @param {Array} attireCategories - Array of attire category objects
   * @param {Array} tableTypes - Array of table type objects
   * @param {Object} config - Configuration options
   */
//   constructor(guestsData, attireCategories, tableTypes, config) {
//     this.guestsData = guestsData;
//     this.attireCategories = attireCategories;
//     this.tableTypes = tableTypes;
//     this.config = {
//       // Default configuration values
//       prioritizeKeepingFamiliesTogether: true,
//       strictSideSeparation: false,
//       allowSplittingFamilies: true,
//       balanceTableSizes: true,
//       vipTableCapacity: 6,
//       accessibilityTableCapacity: 6,
//       standardTableCapacity: 8,
//       minTableCapacity: 4,
//       maxTableCapacity: 12,
//       capacityBuffer: 10,
//       sideSeparationPriority: 7,
//       rsvpPriority: 8,
//       foodPreferencePriority: 5,
//       attireMatchingPriority: 3,
//       strictTableAssignment: false, // Default to flexible assignment
//       includeEmptyTables: false,    // Default to excluding empty tables
      
//       // Override with user-provided config
//       ...config
//     };
    
//     // Initialize processors
//     this.guestAnalyzer = new GuestAnalyzer(attireCategories);
//     this.relationshipGraph = new RelationshipGraph();
//     this.guestScorer = new GuestScorer(this.config);
//     this.groupCreator = new GuestGroupCreator(this.config);
//     this.tableAssigner = new TableAssigner(tableTypes, this.config);
//   }

//   /**
//    * Generate a seating plan
//    * @returns {Object} The seating plan and statistics
//    */
//   generateSeatingPlan() {
//     // Step 1: Analyze all guests and create enhanced profiles
//     const guestProfiles = this.guestsData.map(guest => 
//       this.guestAnalyzer.createGuestProfile(guest)
//     );

//     // Step 2: Create relationship network
//     const relationshipNetwork = this.relationshipGraph.buildNetwork(guestProfiles);

//     // Step 3: Score guests based on various criteria
//     const scoredGuests = this.guestScorer.scoreGuests(guestProfiles, relationshipNetwork);

//     // Step 4: Create logical groups of guests
//     const guestGroups = this.groupCreator.createGroups(scoredGuests, relationshipNetwork);

//     // Step 5: Assign groups to appropriate tables
//     const seatingPlan = this.tableAssigner.assignTables(guestGroups, scoredGuests);

//     // Step 6: Post-process the seating plan to ensure tables are properly utilized
//     const optimizedPlan = this.optimizeTableUtilization(seatingPlan);

//     return {
//       seatingPlan: optimizedPlan,
//       stats: this.generateStats(optimizedPlan),
//       guests: scoredGuests,
//       allGuests: this.getAllGuests(scoredGuests) // Include flattened list of all guests
//     };
//   }

constructor(guestsData, attireCategories, tableTypes, config) {
    // Validate input data
    const guestValidation = validateGuestData(guestsData);
    if (!guestValidation.success) {
      throw new Error(`Invalid guest data: ${guestValidation.errors.join(', ')}`);
    }

    const tableValidation = validateTableTypes(tableTypes);
    if (!tableValidation.success) {
      throw new Error(`Invalid table types: ${tableValidation.errors.join(', ')}`);
    }

    this.guestsData = guestsData;
    this.attireCategories = attireCategories;
    this.tableTypes = tableTypes;
    
    // Use mergeConfig from utils instead of manual merging
    this.config = mergeConfig(config);
    
    // Initialize processors
    this.guestAnalyzer = new GuestAnalyzer(attireCategories);
    this.relationshipGraph = new RelationshipGraph();
    this.guestScorer = new GuestScorer(this.config);
    this.groupCreator = new GuestGroupCreator(this.config);
    this.tableAssigner = new TableAssigner(tableTypes, this.config);
  }

  generateSeatingPlan() {
    // Track performance metrics
    const metrics = {
      startTime: Date.now()
    };

    // Step 1: Analyze all guests and create enhanced profiles
    const startGuestAnalysis = Date.now();
    const guestProfiles = this.guestsData.map(guest => 
      this.guestAnalyzer.createGuestProfile(guest)
    );
    metrics.guestAnalysisTime = Date.now() - startGuestAnalysis;

    // Step 2: Create relationship network
    const startRelationship = Date.now();
    const relationshipNetwork = this.relationshipGraph.buildNetwork(guestProfiles);
    metrics.relationshipGraphTime = Date.now() - startRelationship;

    // Step 3: Score guests based on various criteria
    const startScoring = Date.now();
    const scoredGuests = this.guestScorer.scoreGuests(guestProfiles, relationshipNetwork);
    metrics.scoringTime = Date.now() - startScoring;

    // Step 4: Create logical groups of guests
    const startGroupCreation = Date.now();
    const guestGroups = this.groupCreator.createGroups(scoredGuests, relationshipNetwork);
    metrics.groupCreationTime = Date.now() - startGroupCreation;

    // Step 5: Assign groups to appropriate tables
    const startTableAssignment = Date.now();
    const seatingPlan = this.tableAssigner.assignTables(guestGroups, scoredGuests);
    metrics.tableAssignmentTime = Date.now() - startTableAssignment;

    // Step 6: Post-process the seating plan
    const optimizedPlan = this.optimizeTableUtilization(seatingPlan);

    // Calculate total execution time
    metrics.totalTime = Date.now() - metrics.startTime;
    
    // Log performance metrics
    logPerformance(metrics);

    return {
      seatingPlan: optimizedPlan,
      stats: this.generateStats(optimizedPlan),
      guests: scoredGuests,
      allGuests: this.getAllGuests(scoredGuests),
      metrics
    };
  }

  /**
   * Optimize table utilization by consolidating guests and removing empty tables if needed
   * @param {Object} seatingPlan - The initial seating plan
   * @returns {Object} The optimized seating plan
   */
  optimizeTableUtilization(seatingPlan) {
    const tables = [...seatingPlan.tables];
    
    // Sort tables by occupancy rate (emptier tables first)
    tables.sort((a, b) => {
      const occupancyA = a.guests.length / a.capacity;
      const occupancyB = b.guests.length / b.capacity;
      return occupancyA - occupancyB;
    });

    // If we have empty tables and we're not configured to include them, remove them
    if (!this.config.includeEmptyTables) {
      const reducedTables = tables.filter(table => table.guests.length > 0);
      
      // Update the seating plan
      return {
        ...seatingPlan,
        tables: reducedTables,
        unassignedGroups: seatingPlan.unassignedGroups || []
      };
    }
    
    return seatingPlan;
  }

  /**
   * Get a flattened list of all guests including plus-ones
   * @param {Array} scoredGuests - Array of primary guests with scores
   * @returns {Array} Flattened list of all guests
   */
  getAllGuests(scoredGuests) {
    // Flatten the list of guests to include both primary and additional guests
    const allGuests = [];
    
    scoredGuests.forEach(guest => {
      // Add primary guest
      allGuests.push(guest);
      
      // Add all additional guests with proper metadata
      if (guest.additionalGuests && guest.additionalGuests.length > 0) {
        guest.additionalGuests.forEach(additionalGuest => {
          allGuests.push({
            ...additionalGuest,
            isPlusOne: true,
            primaryGuestId: guest.id,
            // Inherit some properties from primary guest if not present
            side: additionalGuest.side || guest.side,
            relationshipToCouple: additionalGuest.relationship || 'Guest of ' + guest.relationshipToCouple,
            scores: additionalGuest.scores || guest.scores
          });
        });
      }
    });
    
    return allGuests;
  }

  /**
   * Generate statistics about the seating plan
   * @param {Object} seatingPlan - The seating plan
   * @returns {Object} Statistics about the seating plan
   */
  generateStats(seatingPlan) {
    // Calculate statistics about the seating plan
    const totalTables = seatingPlan.tables.length;
    const totalGuests = seatingPlan.tables.reduce((sum, table) => sum + table.guests.length, 0);
    
    return {
      totalTables,
      totalGuests,
      tablesByType: this.countTablesByType(seatingPlan.tables),
      averageTableSize: totalGuests / totalTables
    };
  }

  /**
   * Count tables by type
   * @param {Array} tables - Array of table objects
   * @returns {Object} Counts of each table type
   */
  countTablesByType(tables) {
    return tables.reduce((counts, table) => {
      counts[table.type] = (counts[table.type] || 0) + 1;
      return counts;
    }, {});
  }
}

export default SeatingArrangementSystem;