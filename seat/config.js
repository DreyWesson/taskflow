/**
 * Config.js
 * Configuration schema and default values for the seating algorithm
 */

/**
 * Default configuration values
 */
export const DEFAULT_CONFIG = {
    // Core relationship weights
    familyRelationshipWeight: 9,
    sideRelationshipWeight: 4,
    attireMatchingWeight: 3,
    
    // Priorities
    sideSeparationPriority: 5,
    rsvpPriority: 8,
    foodPreferencePriority: 5,
    attireMatchingPriority: 3,
    
    // Boolean flags
    prioritizeKeepingFamiliesTogether: true,
    strictSideSeparation: false,
    allowSplittingFamilies: true,
    balanceTableSizes: true,
    strictTableAssignment: false,
    includeEmptyTables: false,
    
    // Table capacities
    vipTableCapacity: 6,
    accessibilityTableCapacity: 6,
    standardTableCapacity: 8,
    minTableCapacity: 4,
    maxTableCapacity: 12,
    capacityBuffer: 10,
    
    // Thresholds
    sponsorThreshold: 200000,  // Amount in Naira to qualify as a sponsor
    
    // Advanced settings
    strictFoodGrouping: false,
    minimizeTableCount: true,
    preferConsistentTableSizes: true,
    allowMixingAgeGroups: true
  };
  
  /**
   * Merge user configuration with defaults
   * @param {Object} userConfig - User provided configuration
   * @returns {Object} Merged configuration
   */
  export function mergeConfig(userConfig) {
    return {
      ...DEFAULT_CONFIG,
      ...userConfig
    };
  }
  
  /**
   * Predefined seating strategies
   */
  export const SEATING_STRATEGIES = {
    balanced: {
      name: "Balanced",
      description: "Equal importance to all factors",
      config: {
        familyRelationshipWeight: 5,
        sideRelationshipWeight: 5,
        attireMatchingWeight: 5,
        sideSeparationPriority: 5,
        rsvpPriority: 5,
        foodPreferencePriority: 5,
        attireMatchingPriority: 5,
        strictSideSeparation: false,
        prioritizeKeepingFamiliesTogether: true,
        allowSplittingFamilies: true
      }
    },
    family: {
      name: "Family Focused",
      description: "Prioritize keeping families together",
      config: {
        familyRelationshipWeight: 10,
        sideRelationshipWeight: 4,
        attireMatchingWeight: 3,
        sideSeparationPriority: 5,
        prioritizeKeepingFamiliesTogether: true,
        allowSplittingFamilies: false
      }
    },
    sideSeparation: {
      name: "Side Separation",
      description: "Strictly separate bride's and groom's sides",
      config: {
        sideRelationshipWeight: 9,
        familyRelationshipWeight: 7,
        attireMatchingWeight: 3,
        sideSeparationPriority: 10,
        strictSideSeparation: true
      }
    },
    attireMatching: {
      name: "Attire Matching",
      description: "Prioritize seating people with matching attire together",
      config: {
        attireMatchingWeight: 10,
        attireMatchingPriority: 10,
        familyRelationshipWeight: 5,
        sideRelationshipWeight: 3
      }
    },
    traditional: {
      name: "Traditional Nigerian",
      description: "Respects traditional Nigerian social hierarchies",
      config: {
        familyRelationshipWeight: 8,
        sideRelationshipWeight: 7,
        sideSeparationPriority: 8,
        prioritizeKeepingFamiliesTogether: true,
        strictSideSeparation: true
      }
    },
    accessibility: {
      name: "Accessibility Focused",
      description: "Prioritizes accommodating guests with special needs",
      config: {
        accessibilityTableCapacity: 8,
        strictTableAssignment: true,
        balanceTableSizes: false,
        allowMixingAgeGroups: false
      }
    }
  };
  
  /**
   * Get a predefined strategy configuration
   * @param {String} strategyName - Name of the strategy
   * @returns {Object} Strategy configuration
   */
  export function getStrategyConfig(strategyName) {
    const strategy = SEATING_STRATEGIES[strategyName];
    
    if (!strategy) {
      return DEFAULT_CONFIG;
    }
    
    return {
      ...DEFAULT_CONFIG,
      ...strategy.config
    };
  }
  
  export default {
    DEFAULT_CONFIG,
    SEATING_STRATEGIES,
    mergeConfig,
    getStrategyConfig
  };