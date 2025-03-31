/**
 * HierarchicalSeatingPlanner.js
 * Main orchestration class for the hierarchical seating algorithm
 */
import GuestAnalyzer from './GuestAnalyzer.js';
import RelationshipTierAssigner from './RelationshipTierAssigner.js';
import RelationshipGrouper from './RelationshipGrouper.js';
import TieredTableAssigner from './TieredTableAssigner.js';
import StatsGenerator from './StatsGenerator.js';
import { mergeConfig } from './Config.js';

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


  createSeatingPlan(guestsData) {
    console.log('Starting hierarchical seating plan creation');
    
    // STEP 1: Create enhanced guest profiles with metadata
    console.log('Creating guest profiles');
    const guestProfiles = guestsData.map(guest =>
      this.guestAnalyzer.createGuestProfile(guest)
    );
    
    // Process additional guests (plus ones)
    const allGuestProfiles = this.guestAnalyzer.processAllGuests(guestProfiles);
    
    // STEP 2: Assign guests to relationship tiers
    console.log('Assigning relationship tiers');
    const tieredGuests = this.tierAssigner.assignRelationshipTiers(allGuestProfiles);
    
    // STEP 3: Form relationship groups within tiers
    console.log('Creating relationship groups');
    const relationshipGroups = this.grouper.createRelationshipGroups(tieredGuests);
    
    // STEP 4: Assign tables based on tiers and groups
    console.log('Assigning tables');
    const seatingPlan = this.tableAssigner.assignTables(relationshipGroups);
    
    // Add configuration to seating plan for reference
    seatingPlan.config = this.config;
    
    // STEP 5: Generate statistics and validation data
    console.log('Generating statistics');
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