/**
 * Guest Scorer
 * Scores guests based on various criteria to determine seating priority
 */

class GuestScorer {
    /**
     * Constructor
     * @param {Object} config - Configuration options
     */
    constructor(config) {
      this.config = config;
    }
  
    /**
     * Score guests based on various criteria
     * @param {Array} guestProfiles - Array of guest profile objects
     * @param {Object} relationshipNetwork - The relationship graph
     * @returns {Array} Scored guest profiles
     */
    scoreGuests(guestProfiles, relationshipNetwork) {
      return guestProfiles.map(guest => {
        // Calculate base score components
        const baseScore = this.calculateBaseScore(guest);
        
        // Calculate relationship score
        const relationshipScore = this.calculateRelationshipScore(guest, relationshipNetwork);
        
        // Calculate priority score based on configuration weights
        const priorityScore = this.calculatePriorityScore(guest, baseScore);
        
        // Merge scores with the guest profile
        return {
          ...guest,
          scores: {
            ...baseScore,
            relationshipScore,
            priorityScore,
            totalScore: priorityScore + relationshipScore
          }
        };
      });
    }
  
    /**
     * Calculate base scores for a guest
     * @param {Object} guest - The guest profile
     * @returns {Object} Base scores
     */
    calculateBaseScore(guest) {
      // Start with base scores
      const scores = {
        vipScore: guest.isVip ? 10 : 0,
        rsvpScore: guest.isConfirmed ? 10 : 0,
        sideScore: this.calculateSideScore(guest.side),
        accessibilityScore: guest.hasAccessibilityNeeds ? 10 : 0,
        foodScore: this.calculateFoodScore(guest.preferredFood, guest.dietary)
      };
      
      // Calculate composite scores
      scores.importanceScore = scores.vipScore + scores.rsvpScore * 0.5;
      
      return scores;
    }
  
    /**
     * Calculate a score based on which side the guest belongs to
     * @param {string} side - The side (Bride/Groom/Both/General)
     * @returns {number} Side score
     */
    calculateSideScore(side) {
      // Score based on which side the guest belongs to
      switch(side) {
        case "Bride":
        case "Groom":
          return 8;
        case "Both":
          return 10;
        default:
          return 5;
      }
    }
  
    /**
     * Calculate a score based on food preferences and dietary restrictions
     * @param {Array} preferredFood - Preferred food items
     * @param {Array} dietary - Dietary restrictions
     * @returns {number} Food score
     */
    calculateFoodScore(preferredFood, dietary) {
      // Basic scoring for food preferences
      let score = 0;
      
      // Add points for having specific food preferences
      if (preferredFood && preferredFood.length > 0) {
        score += 3;
      }
      
      // Add points for dietary restrictions (more important to accommodate)
      if (dietary && dietary.length > 0) {
        score += 5;
      }
      
      return score;
    }
  
    /**
     * Calculate a relationship score based on connections in the network
     * @param {Object} guest - The guest profile
     * @param {Object} relationshipNetwork - The relationship graph
     * @returns {number} Relationship score
     */
    calculateRelationshipScore(guest, relationshipNetwork) {
      // Calculate score based on network connections
      if (!relationshipNetwork.nodes[guest.id]) {
        return 0;
      }
      
      const node = relationshipNetwork.nodes[guest.id];
      
      // Count number of strong connections (weight > 7)
      let strongConnectionCount = 0;
      let totalConnectionWeight = 0;
      
      node.connections.forEach(connectedId => {
        const edgeId = [guest.id, connectedId].sort().join("-");
        const edge = relationshipNetwork.edges[edgeId];
        
        if (edge) {
          if (edge.weight > 7) {
            strongConnectionCount++;
          }
          totalConnectionWeight += edge.weight;
        }
      });
      
      // Calculate final relationship score
      return (strongConnectionCount * 2) + (totalConnectionWeight / 10);
    }
  
    /**
     * Calculate a priority score based on configuration weights
     * @param {Object} guest - The guest profile
     * @param {Object} baseScore - Base scores
     * @returns {number} Priority score
     */
    calculatePriorityScore(guest, baseScore) {
      // Apply configuration weights to calculate priority score
      return (
        (baseScore.rsvpScore * this.config.rsvpPriority / 10) +
        (baseScore.sideScore * this.config.sideSeparationPriority / 10) +
        (baseScore.foodScore * this.config.foodPreferencePriority / 10) +
        (baseScore.vipScore * 0.8) + // VIP status always has high importance
        (baseScore.accessibilityScore * 0.9) // Accessibility needs always have high importance
      );
    }
  }
  
  module.exports = GuestScorer;