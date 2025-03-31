// /**
//  * GuestAnalyzer.js
//  * Processes and enhances guest data with additional metadata
//  */

// import { generateUniqueId } from './utils/helpers';

// class GuestAnalyzer {
//   /**
//    * Initialize the guest analyzer
//    * @param {Array} attireCategories - Attire categories 
//    */
//   constructor(attireCategories) {
//     this.attireCategories = attireCategories || [];
//     this.familyGroups = new Map(); // Tracks family relationships
//   }

//   /**
//    * Create a rich profile for each guest with additional metadata
//    * @param {Object} guest - Raw guest data
//    * @returns {Object} Enhanced guest profile
//    */
//   createGuestProfile(guest) {
//     // Start with the original guest data
//     const profile = { ...guest };

//     // Extract connections data for easier access
//     const side = guest.connections?.side || "Unknown";
//     const relationship = guest.connections?.relationshipToCouple || "Guest";
    
//     // Standardize key properties
//     profile.side = side;
//     profile.relationshipToCouple = relationship;
    
//     // Determine relationship tier value (used for priority)
//     profile.relationshipTierValue = this.calculateRelationshipTierValue(guest);
    
//     // Add attire information
//     profile.attireInfo = this.getAttireInfo(guest);
    
//     // Process family connections
//     profile.familyGroupId = this.determineFamilyGroupId(guest);
    
//     // Special requirements processing
//     profile.hasAccessibilityNeeds = 
//       guest.specialRequirements?.accessibility || 
//       guest.hasAccessibilityNeeds || 
//       false;
    
//     profile.isElderly = this.isElderly(guest);
//     profile.isChild = this.isChild(guest);
//     profile.isInternational = this.isInternationalGuest(guest);
    
//     // Food preferences
//     profile.dietaryRestrictions = guest.specialRequirements?.dietary || [];
//     profile.preferredFood = guest.specialRequirements?.preferredFood || [];
    
//     // RSVP status standardization
//     profile.rsvpStatus = guest.eventParticipation?.rsvpStatus || 
//                          guest.rsvpStatus || 
//                          "Pending";
    
//     // Ensure there's an ID
//     if (!profile.id) {
//       profile.id = generateUniqueId();
//     }
    
//     return profile;
//   }

//   /**
//    * Process all guests including plus ones
//    * @param {Array} mainGuests - Primary guests with profiles
//    * @returns {Array} All guest profiles including plus ones
//    */
//   processAllGuests(mainGuests) {
//     const allGuests = [...mainGuests];
    
//     // Process additional guests (plus ones)
//     mainGuests.forEach(guest => {
//       if (guest.additionalGuests && guest.additionalGuests.length > 0) {
//         // Process each plus one
//         const plusOnes = guest.additionalGuests.map(plusOne => {
//           // Create basic profile
//           const plusOneProfile = this.createGuestProfile({
//             ...plusOne,
//             // Inherit side from main guest if not specified
//             connections: {
//               side: plusOne.side || guest.side,
//               relationshipToCouple: plusOne.relationshipToCouple || 
//                                    `Guest of ${guest.relationshipToCouple}`
//             },
//             // Flag as plus one
//             isPlusOne: true,
//             // Associate with main guest
//             primaryGuestId: guest.id,
//             // Inherit RSVP status if not specified
//             eventParticipation: {
//               rsvpStatus: plusOne.rsvpStatus || guest.rsvpStatus || guest.eventParticipation?.rsvpStatus || "Pending"
//             }
//           });
          
//           // Connect to the same family
//           plusOneProfile.familyGroupId = guest.familyGroupId;
          
//           return plusOneProfile;
//         });
        
//         allGuests.push(...plusOnes);
//       }
//     });
    
//     return allGuests;
//   }

//   /**
//    * Calculate a numerical value for relationship priority
//    * @param {Object} guest - Guest data
//    * @returns {Number} Priority value (higher = closer relationship)
//    */
//   calculateRelationshipTierValue(guest) {
//     const relationship = guest.connections?.relationshipToCouple || "Guest";
    
//     // Define relationship weights for prioritization
//     const relationshipWeights = {
//       "Bride": 100,
//       "Groom": 100,
//       "Parent": 90,
//       "Sibling": 85,
//       "Grandparent": 80,
//       "Best Man": 75,
//       "Maid of Honor": 75,
//       "Bridesmaid": 70,
//       "Groomsman": 70,
//       "Uncle": 65,
//       "Aunt": 65,
//       "Cousin": 60,
//       "Close Friend": 55,
//       "Friend": 50,
//       "Colleague": 40,
//       "Vendor": 20,
//       "Guest": 30
//     };
    
//     // Return the weight, defaulting to lowest if not found
//     return relationshipWeights[relationship] || 30;
//   }

//   /**
//    * Extract attire information
//    * @param {Object} guest - Guest data
//    * @returns {Object} Attire information
//    */
//   getAttireInfo(guest) {
//     if (!guest.attireSelections || guest.attireSelections.length === 0) {
//       return { hasAttire: false };
//     }
    
//     // Take the first attire selection (most weddings have one primary attire per guest)
//     const primaryAttire = guest.attireSelections[0];
    
//     // Find the attire category details
//     const category = this.attireCategories.find(
//       cat => cat.id === primaryAttire.attireId
//     );
    
//     return {
//       hasAttire: true,
//       attireId: primaryAttire.attireId,
//       attireType: primaryAttire.attireType,
//       colorCode: primaryAttire.colorCode,
//       category: category || null
//     };
//   }

//   /**
//    * Determine family group ID for family-based seating
//    * @param {Object} guest - Guest data
//    * @returns {String} Family group ID
//    */
//   determineFamilyGroupId(guest) {
//     // If guest already has a family group ID, use it
//     if (guest.familyGroupId) {
//       return guest.familyGroupId;
//     }
    
//     // Create a new family group ID based on surname and side
//     const familyKey = `${guest.surname}-${guest.connections?.side || "Unknown"}`;
    
//     if (!this.familyGroups.has(familyKey)) {
//       this.familyGroups.set(familyKey, generateUniqueId('family'));
//     }
    
//     return this.familyGroups.get(familyKey);
//   }

//   /**
//    * Determine if guest is elderly based on available information
//    * @param {Object} guest - Guest data
//    * @returns {Boolean} True if guest is likely elderly
//    */
//   isElderly(guest) {
//     // Check explicit flags
//     if (guest.isElderly) {
//       return true;
//     }
    
//     // Check relationships that imply elderly status
//     const elderlyRelationships = ["Grandparent"];
//     if (elderlyRelationships.includes(guest.connections?.relationshipToCouple)) {
//       return true;
//     }
    
//     // Could add age check here if age data is available
    
//     return false;
//   }

//   /**
//    * Determine if guest is a child based on available information
//    * @param {Object} guest - Guest data
//    * @returns {Boolean} True if guest is likely a child
//    */
//   isChild(guest) {
//     // Check explicit flags
//     if (guest.isChild) {
//       return true;
//     }
    
//     // Check age if available
//     if (guest.age && guest.age < 18) {
//       return true;
//     }
    
//     // Check relationship
//     if (guest.relationship === "Child") {
//       return true;
//     }
    
//     return false;
//   }

//   /**
//    * Determine if guest is international
//    * @param {Object} guest - Guest data
//    * @returns {Boolean} True if guest is international
//    */
//   isInternationalGuest(guest) {
//     // Check explicit flags
//     if (guest.isInternational) {
//       return true;
//     }
    
//     // Check phone number format for international pattern
//     if (guest.phone && !guest.phone.startsWith('+234')) {
//       return true;
//     }
    
//     // Check notes for international hints
//     const internationalKeywords = [
//       'international', 'abroad', 'foreign', 'overseas', 'visiting'
//     ];
    
//     if (guest.specialRequirements?.notes) {
//       const notesLower = guest.specialRequirements.notes.toLowerCase();
//       if (internationalKeywords.some(keyword => notesLower.includes(keyword))) {
//         return true;
//       }
//     }
    
//     return false;
//   }
// }

// export default GuestAnalyzer;
/**
 * GuestAnalyzer.js
 * Processes and enhances guest data with additional metadata
 */

import { generateUniqueId } from './utils/helpers.js';

class GuestAnalyzer {
  /**
   * Initialize the guest analyzer
   * @param {Array} attireCategories - Attire categories 
   */
  constructor(attireCategories) {
    this.attireCategories = attireCategories || [];
    this.familyGroups = new Map(); // Tracks family relationships
  }

  /**
   * Create a rich profile for each guest with additional metadata
   * @param {Object} guest - Raw guest data
   * @returns {Object} Enhanced guest profile
   */
  createGuestProfile(guest) {
    // Start with the original guest data
    const profile = { ...guest };

    // Extract connections data for easier access
    const side = guest.connections?.side || "Unknown";
    const relationship = guest.connections?.relationshipToCouple || "Guest";
    
    // Standardize key properties
    profile.side = side;
    profile.relationshipToCouple = relationship;
    
    // Determine relationship tier value (used for priority)
    profile.relationshipTierValue = this.calculateRelationshipTierValue(guest);
    
    // Add attire information
    profile.attireInfo = this.getAttireInfo(guest);
    
    // Process family connections
    profile.familyGroupId = this.determineFamilyGroupId(guest);
    
    // Special requirements processing
    profile.hasAccessibilityNeeds = 
      guest.specialRequirements?.accessibility || 
      guest.hasAccessibilityNeeds || 
      false;
    
    profile.isElderly = this.isElderly(guest);
    profile.isChild = this.isChild(guest);
    profile.isInternational = this.isInternationalGuest(guest);
    
    // Food preferences
    profile.dietaryRestrictions = guest.specialRequirements?.dietary || [];
    profile.preferredFood = guest.specialRequirements?.preferredFood || [];
    
    // RSVP status standardization
    profile.rsvpStatus = guest.eventParticipation?.rsvpStatus || 
                         guest.rsvpStatus || 
                         "Pending";
    
    // Ensure there's an ID
    if (!profile.id) {
      profile.id = generateUniqueId();
    }
    
    return profile;
  }

  /**
   * Process all guests including plus ones
   * @param {Array} mainGuests - Primary guests with profiles
   * @returns {Array} All guest profiles including plus ones
   */
  processAllGuests(mainGuests) {
    const allGuests = [...mainGuests];
    
    // Process additional guests (plus ones)
    mainGuests.forEach(guest => {
      if (guest.additionalGuests && guest.additionalGuests.length > 0) {
        // Process each plus one
        const plusOnes = guest.additionalGuests.map(plusOne => {
          // Create basic profile
          const plusOneProfile = this.createGuestProfile({
            ...plusOne,
            // Inherit side from main guest if not specified
            connections: {
              side: plusOne.side || guest.side,
              relationshipToCouple: plusOne.relationshipToCouple || 
                                   `Guest of ${guest.relationshipToCouple}`
            },
            // Flag as plus one
            isPlusOne: true,
            // Associate with main guest
            primaryGuestId: guest.id,
            // Inherit RSVP status if not specified
            eventParticipation: {
              rsvpStatus: plusOne.rsvpStatus || guest.rsvpStatus || guest.eventParticipation?.rsvpStatus || "Pending"
            }
          });
          
          // Connect to the same family
          plusOneProfile.familyGroupId = guest.familyGroupId;
          
          return plusOneProfile;
        });
        
        allGuests.push(...plusOnes);
      }
    });
    
    return allGuests;
  }

  /**
   * Calculate a numerical value for relationship priority
   * @param {Object} guest - Guest data
   * @returns {Number} Priority value (higher = closer relationship)
   */
  calculateRelationshipTierValue(guest) {
    const relationship = guest.connections?.relationshipToCouple || "Guest";
    
    // Define relationship weights for prioritization
    const relationshipWeights = {
      "Bride": 100,
      "Groom": 100,
      "Parent": 90,
      "Sibling": 85,
      "Grandparent": 80,
      "Best Man": 75,
      "Maid of Honor": 75,
      "Bridesmaid": 70,
      "Groomsman": 70,
      "Uncle": 65,
      "Aunt": 65,
      "Cousin": 60,
      "Close Friend": 55,
      "Friend": 50,
      "Colleague": 40,
      "Vendor": 20,
      "Guest": 30
    };
    
    // Return the weight, defaulting to lowest if not found
    return relationshipWeights[relationship] || 30;
  }

  /**
   * Extract attire information
   * @param {Object} guest - Guest data
   * @returns {Object} Attire information
   */
  getAttireInfo(guest) {
    if (!guest.attireSelections || guest.attireSelections.length === 0) {
      return { hasAttire: false };
    }
    
    // Take the first attire selection (most weddings have one primary attire per guest)
    const primaryAttire = guest.attireSelections[0];
    
    // Find the attire category details
    const category = this.attireCategories.find(
      cat => cat.id === primaryAttire.attireId
    );
    
    return {
      hasAttire: true,
      attireId: primaryAttire.attireId,
      attireType: primaryAttire.attireType,
      colorCode: primaryAttire.colorCode,
      category: category || null
    };
  }

  /**
   * Determine family group ID for family-based seating
   * @param {Object} guest - Guest data
   * @returns {String} Family group ID
   */
  determineFamilyGroupId(guest) {
    // If guest already has a family group ID, use it
    if (guest.familyGroupId) {
      return guest.familyGroupId;
    }
    
    // Create a new family group ID based on surname and side
    const familyKey = `${guest.surname}-${guest.connections?.side || "Unknown"}`;
    
    if (!this.familyGroups.has(familyKey)) {
      this.familyGroups.set(familyKey, generateUniqueId('family'));
    }
    
    return this.familyGroups.get(familyKey);
  }

  /**
   * Determine if guest is elderly based on available information
   * @param {Object} guest - Guest data
   * @returns {Boolean} True if guest is likely elderly
   */
  isElderly(guest) {
    // Check explicit flags
    if (guest.isElderly) {
      return true;
    }
    
    // Check relationships that imply elderly status
    const elderlyRelationships = ["Grandparent"];
    if (elderlyRelationships.includes(guest.connections?.relationshipToCouple)) {
      return true;
    }
    
    // Could add age check here if age data is available
    
    return false;
  }

  /**
   * Determine if guest is a child based on available information
   * @param {Object} guest - Guest data
   * @returns {Boolean} True if guest is likely a child
   */
  isChild(guest) {
    // Check explicit flags
    if (guest.isChild) {
      return true;
    }
    
    // Check age if available
    if (guest.age && guest.age < 18) {
      return true;
    }
    
    // Check relationship
    if (guest.relationship === "Child") {
      return true;
    }
    
    return false;
  }

  /**
   * Determine if guest is international
   * @param {Object} guest - Guest data
   * @returns {Boolean} True if guest is international
   */
  isInternationalGuest(guest) {
    // Check explicit flags
    if (guest.isInternational) {
      return true;
    }
    
    // Check phone number format for international pattern
    if (guest.phone && !guest.phone.startsWith('+234')) {
      return true;
    }
    
    // Check notes for international hints
    const internationalKeywords = [
      'international', 'abroad', 'foreign', 'overseas', 'visiting'
    ];
    
    if (guest.specialRequirements?.notes) {
      const notesLower = guest.specialRequirements.notes.toLowerCase();
      if (internationalKeywords.some(keyword => notesLower.includes(keyword))) {
        return true;
      }
    }
    
    return false;
  }
}

export default GuestAnalyzer;