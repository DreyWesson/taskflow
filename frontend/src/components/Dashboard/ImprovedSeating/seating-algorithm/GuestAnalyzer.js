/**
 * Guest Analyzer
 * Responsible for analyzing guest data and creating enriched profiles
 */

class GuestAnalyzer {
    /**
     * Constructor
     * @param {Array} attireCategories - Array of attire category objects
     */
    constructor(attireCategories) {
      this.attireCategories = attireCategories;
    }
  
    /**
     * Create an enhanced guest profile with additional metadata
     * @param {Object} guest - The original guest data
     * @returns {Object} Enhanced guest profile
     */
    createGuestProfile(guest) {
      // Extract base info
      const profile = {
        id: guest.id,
        name: `${guest.name} ${guest.surname}`,
        firstName: guest.name,
        lastName: guest.surname,
        email: guest.email,
        phone: guest.phone,
        
        // Side and relationship info
        side: guest.connections.side,
        relationshipToCouple: guest.connections.relationshipToCouple,
        
        // RSVP status and participating events
        rsvpStatus: guest.eventParticipation.rsvpStatus,
        events: guest.eventParticipation.events,
        
        // Special requirements
        dietary: guest.specialRequirements.dietary,
        accessibility: guest.specialRequirements.accessibility,
        preferredFood: guest.specialRequirements.preferredFood,
        notes: guest.specialRequirements.notes,
        
        // Additional calculation fields
        isVip: this.determineVipStatus(guest),
        isConfirmed: guest.eventParticipation.rsvpStatus === "Confirmed",
        hasAccessibilityNeeds: guest.specialRequirements.accessibility,
        
        // Attire info 
        attire: this.extractAttireInfo(guest.attireSelections),
        
        // Calculate family group
        familyId: this.determineFamilyId(guest),
        
        // Is this a bride or groom?
        isBrideOrGroom: this.isBrideOrGroom(guest),
        
        // Process additional guests
        additionalGuests: this.processAdditionalGuests(guest.additionalGuests, guest.id),
        
        // Original data reference for any other needed info
        originalData: guest
      };
      
      return profile;
    }
  
    /**
     * Determine if a guest is a VIP
     * @param {Object} guest - The guest data
     * @returns {boolean} Whether the guest is a VIP
     */
    determineVipStatus(guest) {
      // Special case - if they're the bride or groom, they're definitely VIP
      if (guest.connections.relationshipToCouple === "Bride" || 
          guest.connections.relationshipToCouple === "Groom" ||
          guest.id === "bride" || 
          guest.id === "groom") {
        return true;
      }
      
      // Wedding party members are VIPs
      const weddingPartyRoles = ["Best Man", "Maid of Honor", "Bridesmaid", "Groomsman"];
      if (weddingPartyRoles.includes(guest.connections.relationshipToCouple)) {
        return true;
      }
      
      // Determine VIP status based on relationship, contributions, etc.
      const vipRelationships = ["Grandparent", "Parent", "Sibling", "Uncle", "Aunt"];
      
      // Check relationship
      if (vipRelationships.includes(guest.connections.relationshipToCouple)) {
        return true;
      }
      
      // Check financial contribution (if over 100,000 is VIP)
      // Safely access monetary contributions in case they don't exist
      const totalContribution = guest.contributions?.monetary?.reduce((sum, contrib) => sum + contrib.amount, 0) || 0;
      if (totalContribution > 100000) {
        return true;
      }
      
      return false;
    }
  
    /**
     * Check if the guest is the bride or groom
     * @param {Object} guest - The guest data
     * @returns {boolean} Whether the guest is the bride or groom
     */
    isBrideOrGroom(guest) {
      return guest.connections.relationshipToCouple === "Bride" || 
             guest.connections.relationshipToCouple === "Groom" ||
             guest.id === "bride" || 
             guest.id === "groom";
    }
  
    /**
     * Extract attire information from attire selections
     * @param {Array} attireSelections - The guest's attire selections
     * @returns {Object|null} Attire information or null if none
     */
    extractAttireInfo(attireSelections) {
      if (!attireSelections || attireSelections.length === 0) {
        return null;
      }
      
      // Extract the primary attire info
      const primaryAttire = attireSelections[0];
      
      // Map attire selection to category
      const attireCategory = this.attireCategories.find(
        category => category.id === primaryAttire.attireId
      );
      
      return {
        id: primaryAttire.attireId,
        type: primaryAttire.attireType,
        category: attireCategory ? attireCategory.name : null,
        side: this.determineAttireSide(primaryAttire.attireType),
        ordered: primaryAttire.ordered
      };
    }
  
    /**
     * Determine which side the attire belongs to (bride/groom)
     * @param {string} attireType - The type of attire
     * @returns {string|null} The side (Bride/Groom/General) or null if none
     */
    determineAttireSide(attireType) {
      if (!attireType) return null;
      
      if (attireType.includes("Bride's Side")) {
        return "Bride";
      } else if (attireType.includes("Groom's Side")) {
        return "Groom";
      } else if (attireType.includes("Bridesmaid")) {
        return "Bride";
      } else if (attireType.includes("Groomsmen")) {
        return "Groom";
      } else {
        return "General";
      }
    }
  
    /**
     * Create a family ID for grouping related guests
     * @param {Object} guest - The guest data
     * @returns {string} Family ID
     */
    determineFamilyId(guest) {
      // Create a family ID based on surname and side
      return `${guest.surname.toLowerCase()}-${guest.connections.side.toLowerCase()}`;
    }
  
    /**
     * Process additional guests (plus-ones) for a primary guest
     * @param {Array} additionalGuests - Array of additional guest objects
     * @param {string} primaryGuestId - ID of the primary guest
     * @returns {Array} Processed additional guests
     */
    processAdditionalGuests(additionalGuests, primaryGuestId) {
      if (!additionalGuests || additionalGuests.length === 0) {
        return [];
      }
      
      return additionalGuests.map(subGuest => ({
        id: subGuest.id,
        name: `${subGuest.name} ${subGuest.surname}`,
        firstName: subGuest.name,
        lastName: subGuest.surname,
        relationship: subGuest.relationship,
        primaryGuestId: primaryGuestId,
        
        // Event participation
        events: subGuest.events,
        
        // RSVP status - inherit from primary guest
        isConfirmed: true, // Assume confirmed if they're an additional guest
        
        // Special requirements
        dietary: subGuest.dietary || [],
        accessibility: subGuest.accessibility,
        hasAccessibilityNeeds: subGuest.accessibility,
        preferredFood: subGuest.preferredFood || [],
        notes: subGuest.notes,
        
        // Attire info
        attire: subGuest.attireSelected ? {
          type: subGuest.attireType,
          id: subGuest.attireCategoryId,
          side: this.determineAttireSide(subGuest.attireType)
        } : null,
        
        // Ensure they have a family ID for grouping
        familyId: subGuest.surname.toLowerCase() + '-additional'
      }));
    }
  }
  
  module.exports = GuestAnalyzer;