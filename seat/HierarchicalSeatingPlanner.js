/**
 * HierarchicalSeatingPlanner.js
 * Main orchestration class for the hierarchical seating algorithm
 */

import GuestAnalyzer from './GuestAnalyzer.js';
import RelationshipTierAssigner from './RelationshipTierAssigner.js';
import RelationshipGrouper from './RelationshipGrouper.js';
import TieredTableAssigner from './TieredTableAssigner.js';
import StatsGenerator from './StatsGenerator.js';
import { validateGuestData, validateTableTypes, logInfo } from './utils/validation.js';
import { mergeConfig } from './config.js';

class HierarchicalSeatingPlanner {
  /**
   * Initialize the hierarchical seating planner
   * @param {Array} attireCategories - Attire categories
   * @param {Array} tableTypes - Table types
   * @param {Object} userConfig - User configuration
   */
  constructor(attireCategories, tableTypes, userConfig = {}) {
    this.attireCategories = attireCategories || [];
    this.tableTypes = tableTypes || [];
    this.config = mergeConfig(userConfig);
    
    // Initialize sub-components
    this.guestAnalyzer = new GuestAnalyzer(this.attireCategories);
    this.tierAssigner = new RelationshipTierAssigner(this.config);
    this.grouper = new RelationshipGrouper(this.config);
    this.tableAssigner = new TieredTableAssigner(this.tableTypes, this.config);
    this.statsGenerator = new StatsGenerator();
  }

  /**
   * Process guest data and create a seating plan
   * @param {Array} guestsData - Raw guest data
   * @returns {Object} Seating plan and statistics
   */
  createSeatingPlan(guestsData) {
    logInfo('Starting hierarchical seating plan creation');
    
    // Validate inputs
    const guestValidation = validateGuestData(guestsData);
    if (!guestValidation.success) {
      throw new Error(`Invalid guest data: ${guestValidation.errors.join(', ')}`);
    }

    const tableValidation = validateTableTypes(this.tableTypes);
    if (!tableValidation.success) {
      throw new Error(`Invalid table types: ${tableValidation.errors.join(', ')}`);
    }
    
    // STEP 1: Create enhanced guest profiles with metadata
    logInfo('Creating guest profiles');
    const guestProfiles = guestsData.map(guest => 
      this.guestAnalyzer.createGuestProfile(guest)
    );

    // Process additional guests (plus ones)
    const allGuestProfiles = this.guestAnalyzer.processAllGuests(guestProfiles);
    
    // STEP 2: Assign guests to relationship tiers
    logInfo('Assigning relationship tiers');
    const tieredGuests = this.tierAssigner.assignRelationshipTiers(allGuestProfiles);
    
    // STEP 3: Form relationship groups within tiers
    logInfo('Creating relationship groups');
    const relationshipGroups = this.grouper.createRelationshipGroups(tieredGuests);
    
    // STEP 4: Assign tables based on tiers and groups
    logInfo('Assigning tables');
    const seatingPlan = this.tableAssigner.assignTables(relationshipGroups);
    
    // STEP 5: Generate statistics and validation data
    logInfo('Generating statistics');
    const stats = this.statsGenerator.generateStats(seatingPlan, allGuestProfiles);
    
    // Return the complete result
    return {
      seatingPlan,
      stats,
      allGuests: allGuestProfiles,
      guests: guestProfiles,
      tieredGuests,
      relationshipGroups
    };
  }
}

export default HierarchicalSeatingPlanner;