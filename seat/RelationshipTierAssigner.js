// /**
//  * RelationshipTierAssigner.js
//  * Assigns guests to relationship tiers based on their relationship to the couple
//  */

// class RelationshipTierAssigner {
//     /**
//      * Initialize the relationship tier assigner
//      * @param {Object} config - Configuration options
//      */
//     constructor(config) {
//       this.config = config || {};
//     }
  
//     /**
//      * Assign guests to relationship tiers based on their profiles
//      * @param {Array} guestProfiles - Enhanced guest profiles
//      * @returns {Object} Guests organized by tiers and categories
//      */
//     assignRelationshipTiers(guestProfiles) {
//       // Initialize the tiered structure
//       const tieredGuests = {
//         tier1: { // Wedding party and immediate family
//           weddingParty: [],
//           brideFamily: [],
//           groomFamily: []
//         },
//         tier2: { // Close extended family and high-status guests
//           extendedFamily: [],
//           religiousLeaders: [],
//           communityLeaders: [],
//           sponsors: []
//         },
//         tier3: { // Friends and colleagues
//           brideFriends: [],
//           groomFriends: [],
//           mutualFriends: [],
//           colleagues: []
//         },
//         tier4: { // Other guests
//           generalGuests: [],
//           vendors: []
//         },
//         special: { // Special needs that override normal categorization
//           accessibility: [],
//           elderly: [],
//           children: [],
//           international: []
//         }
//       };
  
//       // Process each guest and assign to appropriate tier and category
//       guestProfiles.forEach(guest => {
//         // First, check if guest belongs in a special category
//         if (this.assignToSpecialCategories(guest, tieredGuests)) {
//           // Already assigned to special category, but may also be assigned to regular tiers
//         }
        
//         // Process based on relationship to couple
//         const relationship = guest.relationshipToCouple || "Guest";
//         const side = guest.side || "Unknown";
        
//         // Tier 1: Wedding party and immediate family
//         if (this.isWeddingPartyMember(guest)) {
//           tieredGuests.tier1.weddingParty.push(guest);
//         } 
//         else if (this.isImmediateFamily(guest)) {
//           if (side === "Bride") {
//             tieredGuests.tier1.brideFamily.push(guest);
//           } else if (side === "Groom") {
//             tieredGuests.tier1.groomFamily.push(guest);
//           } else {
//             // Fallback for immediate family with unknown side
//             tieredGuests.tier1.brideFamily.push(guest);
//           }
//         }
//         // Tier 2: Extended family and high-status guests
//         else if (this.isExtendedFamily(guest)) {
//           tieredGuests.tier2.extendedFamily.push(guest);
//         }
//         else if (this.isReligiousLeader(guest)) {
//           tieredGuests.tier2.religiousLeaders.push(guest);
//         }
//         else if (this.isCommunityLeader(guest)) {
//           tieredGuests.tier2.communityLeaders.push(guest);
//         }
//         else if (this.isSponsor(guest)) {
//           tieredGuests.tier2.sponsors.push(guest);
//         }
//         // Tier 3: Friends and colleagues
//         else if (this.isColleague(guest)) {
//           tieredGuests.tier3.colleagues.push(guest);
//         }
//         else if (this.isFriend(guest)) {
//           if (side === "Bride") {
//             tieredGuests.tier3.brideFriends.push(guest);
//           } else if (side === "Groom") {
//             tieredGuests.tier3.groomFriends.push(guest);
//           } else if (side === "Both") {
//             tieredGuests.tier3.mutualFriends.push(guest);
//           } else {
//             tieredGuests.tier3.generalGuests.push(guest);
//           }
//         }
//         // Tier 4: Other guests
//         else if (this.isVendor(guest)) {
//           tieredGuests.tier4.vendors.push(guest);
//         }
//         else {
//           tieredGuests.tier4.generalGuests.push(guest);
//         }
//       });
  
//       return tieredGuests;
//     }
  
//     /**
//      * Assign guest to special categories if applicable
//      * @param {Object} guest - Guest profile
//      * @param {Object} tieredGuests - Tiered guest structure
//      * @returns {Boolean} True if assigned to a special category
//      */
//     assignToSpecialCategories(guest, tieredGuests) {
//       let assignedSpecial = false;
      
//       // Check for accessibility needs
//       if (guest.hasAccessibilityNeeds) {
//         tieredGuests.special.accessibility.push(guest);
//         assignedSpecial = true;
//       }
      
//       // Check for elderly status
//       if (guest.isElderly) {
//         tieredGuests.special.elderly.push(guest);
//         assignedSpecial = true;
//       }
      
//       // Check for children
//       if (guest.isChild) {
//         tieredGuests.special.children.push(guest);
//         assignedSpecial = true;
//       }
      
//       // Check for international guests
//       if (guest.isInternational) {
//         tieredGuests.special.international.push(guest);
//         assignedSpecial = true;
//       }
      
//       return assignedSpecial;
//     }
  
//     /**
//      * Check if guest is a wedding party member
//      * @param {Object} guest - Guest profile
//      * @returns {Boolean} True if wedding party member
//      */
//     isWeddingPartyMember(guest) {
//       const weddingPartyRoles = [
//         "Bride", "Groom", "Best Man", "Maid of Honor", 
//         "Bridesmaid", "Groomsman", "Flower Girl", "Ring Bearer"
//       ];
      
//       return weddingPartyRoles.includes(guest.relationshipToCouple);
//     }
  
//     /**
//      * Check if guest is immediate family
//      * @param {Object} guest - Guest profile
//      * @returns {Boolean} True if immediate family
//      */
//     isImmediateFamily(guest) {
//       const immediateFamilyRoles = [
//         "Parent", "Sibling", "Child", "Grandparent"
//       ];
      
//       return immediateFamilyRoles.includes(guest.relationshipToCouple);
//     }
  
//     /**
//      * Check if guest is extended family
//      * @param {Object} guest - Guest profile
//      * @returns {Boolean} True if extended family
//      */
//     isExtendedFamily(guest) {
//       const extendedFamilyRoles = [
//         "Uncle", "Aunt", "Cousin", "Nephew", "Niece", 
//         "In-law", "Extended Family"
//       ];
      
//       return extendedFamilyRoles.includes(guest.relationshipToCouple);
//     }
  
//     /**
//      * Check if guest is a religious leader
//      * @param {Object} guest - Guest profile
//      * @returns {Boolean} True if religious leader
//      */
//     isReligiousLeader(guest) {
//       const religiousRoles = [
//         "Religious Leader", "Pastor", "Imam", "Priest", 
//         "Minister", "Religious Figure"
//       ];
      
//       // Check specific relationship
//       if (religiousRoles.includes(guest.relationshipToCouple)) {
//         return true;
//       }
      
//       // Check notes for religious role hints
//       if (guest.specialRequirements?.notes) {
//         const notesLower = guest.specialRequirements.notes.toLowerCase();
//         return religiousRoles.some(role => 
//           notesLower.includes(role.toLowerCase())
//         );
//       }
      
//       return false;
//     }
  
//     /**
//      * Check if guest is a community leader
//      * @param {Object} guest - Guest profile
//      * @returns {Boolean} True if community leader
//      */
//     isCommunityLeader(guest) {
//       const communityRoles = [
//         "Community Leader", "Chief", "Elder", "Traditional Ruler",
//         "Association President"
//       ];
      
//       // Check specific relationship
//       if (communityRoles.includes(guest.relationshipToCouple)) {
//         return true;
//       }
      
//       // Check notes for community role hints
//       if (guest.specialRequirements?.notes) {
//         const notesLower = guest.specialRequirements.notes.toLowerCase();
//         return communityRoles.some(role => 
//           notesLower.includes(role.toLowerCase())
//         );
//       }
      
//       return false;
//     }
  
//     /**
//      * Check if guest is a sponsor
//      * @param {Object} guest - Guest profile
//      * @returns {Boolean} True if sponsor
//      */
//     isSponsor(guest) {
//       // Check specific relationship
//       if (guest.relationshipToCouple === "Sponsor") {
//         return true;
//       }
      
//       // Check contributions for sponsorship
//       if (guest.contributions?.monetary) {
//         const totalContribution = guest.contributions.monetary.reduce(
//           (sum, contribution) => sum + (contribution.amount || 0), 0
//         );
        
//         // Threshold for sponsor status (configurable)
//         const sponsorThreshold = this.config.sponsorThreshold || 200000; // 200,000 Naira
        
//         if (totalContribution >= sponsorThreshold) {
//           return true;
//         }
//       }
      
//       // Check notes for sponsor hints
//       if (guest.specialRequirements?.notes) {
//         const notesLower = guest.specialRequirements.notes.toLowerCase();
//         return notesLower.includes('sponsor');
//       }
      
//       return false;
//     }
  
//     /**
//      * Check if guest is a colleague
//      * @param {Object} guest - Guest profile
//      * @returns {Boolean} True if colleague
//      */
//     isColleague(guest) {
//       return guest.relationshipToCouple === "Colleague";
//     }
  
//     /**
//      * Check if guest is a friend
//      * @param {Object} guest - Guest profile
//      * @returns {Boolean} True if friend
//      */
//     isFriend(guest) {
//       return guest.relationshipToCouple === "Friend" || 
//              guest.relationshipToCouple === "Close Friend";
//     }
  
//     /**
//      * Check if guest is a vendor
//      * @param {Object} guest - Guest profile
//      * @returns {Boolean} True if vendor
//      */
//     isVendor(guest) {
//       return guest.relationshipToCouple === "Vendor" ||
//              guest.isVendor;
//     }
//   }
  
//   export default RelationshipTierAssigner;
/**
 * RelationshipTierAssigner.js
 * Assigns guests to relationship tiers based on their relationship to the couple
 */

class RelationshipTierAssigner {
  /**
   * Initialize the relationship tier assigner
   * @param {Object} config - Configuration options
   */
  constructor(config) {
    this.config = config || {};
  }

  /**
   * Assign guests to relationship tiers based on their profiles
   * @param {Array} guestProfiles - Enhanced guest profiles
   * @returns {Object} Guests organized by tiers and categories
   */
  assignRelationshipTiers(guestProfiles) {
    // Initialize the tiered structure
    const tieredGuests = {
      tier1: { // Wedding party and immediate family
        weddingParty: [],
        brideFamily: [],
        groomFamily: []
      },
      tier2: { // Close extended family and high-status guests
        extendedFamily: [],
        religiousLeaders: [],
        communityLeaders: [],
        sponsors: []
      },
      tier3: { // Friends and colleagues
        brideFriends: [],
        groomFriends: [],
        mutualFriends: [],
        colleagues: []
      },
      tier4: { // Other guests
        generalGuests: [],
        vendors: []
      },
      special: { // Special needs that override normal categorization
        accessibility: [],
        elderly: [],
        children: [],
        international: []
      }
    };

    // Process each guest and assign to appropriate tier and category
    guestProfiles.forEach(guest => {
      // First, check if guest belongs in a special category
      if (this.assignToSpecialCategories(guest, tieredGuests)) {
        // Already assigned to special category, but may also be assigned to regular tiers
      }
      
      // Process based on relationship to couple
      const relationship = guest.relationshipToCouple || "Guest";
      const side = guest.side || "Unknown";
      
      // Tier 1: Wedding party and immediate family
      if (this.isWeddingPartyMember(guest)) {
        tieredGuests.tier1.weddingParty.push(guest);
      } 
      else if (this.isImmediateFamily(guest)) {
        if (side === "Bride") {
          tieredGuests.tier1.brideFamily.push(guest);
        } else if (side === "Groom") {
          tieredGuests.tier1.groomFamily.push(guest);
        } else {
          // Fallback for immediate family with unknown side
          tieredGuests.tier1.brideFamily.push(guest);
        }
      }
      // Tier 2: Extended family and high-status guests
      else if (this.isExtendedFamily(guest)) {
        tieredGuests.tier2.extendedFamily.push(guest);
      }
      else if (this.isReligiousLeader(guest)) {
        tieredGuests.tier2.religiousLeaders.push(guest);
      }
      else if (this.isCommunityLeader(guest)) {
        tieredGuests.tier2.communityLeaders.push(guest);
      }
      else if (this.isSponsor(guest)) {
        tieredGuests.tier2.sponsors.push(guest);
      }
      // Tier 3: Friends and colleagues
      else if (this.isColleague(guest)) {
        tieredGuests.tier3.colleagues.push(guest);
      }
      else if (this.isFriend(guest)) {
        if (side === "Bride") {
          tieredGuests.tier3.brideFriends.push(guest);
        } else if (side === "Groom") {
          tieredGuests.tier3.groomFriends.push(guest);
        } else if (side === "Both") {
          tieredGuests.tier3.mutualFriends.push(guest);
        } else {
          tieredGuests.tier3.generalGuests.push(guest);
        }
      }
      // Tier 4: Other guests
      else if (this.isVendor(guest)) {
        tieredGuests.tier4.vendors.push(guest);
      }
      else {
        tieredGuests.tier4.generalGuests.push(guest);
      }
    });

    return tieredGuests;
  }

  /**
   * Assign guest to special categories if applicable
   * @param {Object} guest - Guest profile
   * @param {Object} tieredGuests - Tiered guest structure
   * @returns {Boolean} True if assigned to a special category
   */
  assignToSpecialCategories(guest, tieredGuests) {
    let assignedSpecial = false;
    
    // Check for accessibility needs
    if (guest.hasAccessibilityNeeds) {
      tieredGuests.special.accessibility.push(guest);
      assignedSpecial = true;
    }
    
    // Check for elderly status
    if (guest.isElderly) {
      tieredGuests.special.elderly.push(guest);
      assignedSpecial = true;
    }
    
    // Check for children
    if (guest.isChild) {
      tieredGuests.special.children.push(guest);
      assignedSpecial = true;
    }
    
    // Check for international guests
    if (guest.isInternational) {
      tieredGuests.special.international.push(guest);
      assignedSpecial = true;
    }
    
    return assignedSpecial;
  }

  /**
   * Check if guest is a wedding party member
   * @param {Object} guest - Guest profile
   * @returns {Boolean} True if wedding party member
   */
  isWeddingPartyMember(guest) {
    const weddingPartyRoles = [
      "Bride", "Groom", "Best Man", "Maid of Honor", 
      "Bridesmaid", "Groomsman", "Flower Girl", "Ring Bearer"
    ];
    
    return weddingPartyRoles.includes(guest.relationshipToCouple);
  }

  /**
   * Check if guest is immediate family
   * @param {Object} guest - Guest profile
   * @returns {Boolean} True if immediate family
   */
  isImmediateFamily(guest) {
    const immediateFamilyRoles = [
      "Parent", "Sibling", "Child", "Grandparent"
    ];
    
    return immediateFamilyRoles.includes(guest.relationshipToCouple);
  }

  /**
   * Check if guest is extended family
   * @param {Object} guest - Guest profile
   * @returns {Boolean} True if extended family
   */
  isExtendedFamily(guest) {
    const extendedFamilyRoles = [
      "Uncle", "Aunt", "Cousin", "Nephew", "Niece", 
      "In-law", "Extended Family"
    ];
    
    return extendedFamilyRoles.includes(guest.relationshipToCouple);
  }

  /**
   * Check if guest is a religious leader
   * @param {Object} guest - Guest profile
   * @returns {Boolean} True if religious leader
   */
  isReligiousLeader(guest) {
    const religiousRoles = [
      "Religious Leader", "Pastor", "Imam", "Priest", 
      "Minister", "Religious Figure"
    ];
    
    // Check specific relationship
    if (religiousRoles.includes(guest.relationshipToCouple)) {
      return true;
    }
    
    // Check notes for religious role hints
    if (guest.specialRequirements?.notes) {
      const notesLower = guest.specialRequirements.notes.toLowerCase();
      return religiousRoles.some(role => 
        notesLower.includes(role.toLowerCase())
      );
    }
    
    return false;
  }

  /**
   * Check if guest is a community leader
   * @param {Object} guest - Guest profile
   * @returns {Boolean} True if community leader
   */
  isCommunityLeader(guest) {
    const communityRoles = [
      "Community Leader", "Chief", "Elder", "Traditional Ruler",
      "Association President"
    ];
    
    // Check specific relationship
    if (communityRoles.includes(guest.relationshipToCouple)) {
      return true;
    }
    
    // Check notes for community role hints
    if (guest.specialRequirements?.notes) {
      const notesLower = guest.specialRequirements.notes.toLowerCase();
      return communityRoles.some(role => 
        notesLower.includes(role.toLowerCase())
      );
    }
    
    return false;
  }

  /**
   * Check if guest is a sponsor
   * @param {Object} guest - Guest profile
   * @returns {Boolean} True if sponsor
   */
  isSponsor(guest) {
    // Check specific relationship
    if (guest.relationshipToCouple === "Sponsor") {
      return true;
    }
    
    // Check contributions for sponsorship
    if (guest.contributions?.monetary) {
      const totalContribution = guest.contributions.monetary.reduce(
        (sum, contribution) => sum + (contribution.amount || 0), 0
      );
      
      // Threshold for sponsor status (configurable)
      const sponsorThreshold = this.config.sponsorThreshold || 200000; // 200,000 Naira
      
      if (totalContribution >= sponsorThreshold) {
        return true;
      }
    }
    
    // Check notes for sponsor hints
    if (guest.specialRequirements?.notes) {
      const notesLower = guest.specialRequirements.notes.toLowerCase();
      return notesLower.includes('sponsor');
    }
    
    return false;
  }

  /**
   * Check if guest is a colleague
   * @param {Object} guest - Guest profile
   * @returns {Boolean} True if colleague
   */
  isColleague(guest) {
    return guest.relationshipToCouple === "Colleague";
  }

  /**
   * Check if guest is a friend
   * @param {Object} guest - Guest profile
   * @returns {Boolean} True if friend
   */
  isFriend(guest) {
    return guest.relationshipToCouple === "Friend" || 
           guest.relationshipToCouple === "Close Friend";
  }

  /**
   * Check if guest is a vendor
   * @param {Object} guest - Guest profile
   * @returns {Boolean} True if vendor
   */
  isVendor(guest) {
    return guest.relationshipToCouple === "Vendor" ||
           guest.isVendor;
  }
}

export default RelationshipTierAssigner;