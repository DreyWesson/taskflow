/**
 * RelationshipGrouper.js
 * Creates relationship-based groups within tiers for table assignment
 */

import { generateUniqueId } from './utils/helpers';

class RelationshipGrouper {
  /**
   * Initialize the relationship grouper
   * @param {Object} config - Configuration options
   */
  constructor(config) {
    this.config = config || {};
  }

  /**
   * Create relationship groups within each tier
   * @param {Object} tieredGuests - Guests organized by tiers
   * @returns {Object} Relationship groups for table assignment
   */
  createRelationshipGroups(tieredGuests) {
    const groups = [];
    
    // Process each tier separately, respecting the hierarchy
    this.processWeddingParty(tieredGuests.tier1.weddingParty, groups);
    this.processImmediateFamily(tieredGuests.tier1.brideFamily, tieredGuests.tier1.groomFamily, groups);
    this.processExtendedFamily(tieredGuests.tier2.extendedFamily, groups);
    this.processHighStatusGuests(
      tieredGuests.tier2.religiousLeaders, 
      tieredGuests.tier2.communityLeaders, 
      tieredGuests.tier2.sponsors, 
      groups
    );
    this.processFriends(
      tieredGuests.tier3.brideFriends, 
      tieredGuests.tier3.groomFriends, 
      tieredGuests.tier3.mutualFriends, 
      groups
    );
    this.processColleagues(tieredGuests.tier3.colleagues, groups);
    this.processGeneralGuests(tieredGuests.tier4.generalGuests, groups);
    this.processVendors(tieredGuests.tier4.vendors, groups);
    
    // Process special categories last, as they may override regular assignments
    this.processSpecialCategories(tieredGuests.special, groups);
    
    return groups;
  }

  /**
   * Process wedding party guests
   * @param {Array} weddingParty - Wedding party guests
   * @param {Array} groups - Output groups
   */
  processWeddingParty(weddingParty, groups) {
    if (!weddingParty || weddingParty.length === 0) return;
    
    // Separate core couple
    const couple = weddingParty.filter(guest => 
      guest.relationshipToCouple === "Bride" || 
      guest.relationshipToCouple === "Groom"
    );
    
    if (couple.length > 0) {
      groups.push({
        id: generateUniqueId('group'),
        name: "Head Table - Bride & Groom",
        guests: couple,
        tier: 1,
        category: "weddingParty",
        priority: 100,
        tableType: "Head Table"
      });
    }
    
    // Process bridesmaids and groomsmen
    const bridalParty = weddingParty.filter(guest => 
      guest.relationshipToCouple === "Bridesmaid" ||
      guest.relationshipToCouple === "Maid of Honor"
    );
    
    if (bridalParty.length > 0) {
      groups.push({
        id: generateUniqueId('group'),
        name: "Bridal Party",
        guests: bridalParty,
        tier: 1,
        category: "weddingParty",
        priority: 95,
        tableType: "Bridal Party Table"
      });
    }
    
    const groomParty = weddingParty.filter(guest => 
      guest.relationshipToCouple === "Groomsman" ||
      guest.relationshipToCouple === "Best Man"
    );
    
    if (groomParty.length > 0) {
      groups.push({
        id: generateUniqueId('group'),
        name: "Groom's Party",
        guests: groomParty,
        tier: 1,
        category: "weddingParty",
        priority: 95,
        tableType: "Groom's Party Table"
      });
    }
    
    // Process other wedding party members
    const otherPartyMembers = weddingParty.filter(guest => 
      !couple.includes(guest) && 
      !bridalParty.includes(guest) && 
      !groomParty.includes(guest)
    );
    
    if (otherPartyMembers.length > 0) {
      groups.push({
        id: generateUniqueId('group'),
        name: "Wedding Party Members",
        guests: otherPartyMembers,
        tier: 1,
        category: "weddingParty",
        priority: 90,
        tableType: "Wedding Party Table"
      });
    }
  }

  /**
   * Process immediate family guests
   * @param {Array} brideFamily - Bride's immediate family
   * @param {Array} groomFamily - Groom's immediate family
   * @param {Array} groups - Output groups
   */
  processImmediateFamily(brideFamily, groomFamily, groups) {
    // Determine if we should keep family sides separate
    const separateFamilySides = this.config.strictSideSeparation || 
                               (this.config.sideSeparationPriority > 7);
    
    // Process bride's parents
    const brideParents = brideFamily.filter(guest => 
      guest.relationshipToCouple === "Parent"
    );
    
    if (brideParents.length > 0) {
      groups.push({
        id: generateUniqueId('group'),
        name: "Bride's Parents",
        guests: brideParents,
        tier: 1,
        category: "immediateFamily",
        priority: 90,
        side: "Bride",
        tableType: "Family Tables"
      });
    }
    
    // Process groom's parents
    const groomParents = groomFamily.filter(guest => 
      guest.relationshipToCouple === "Parent"
    );
    
    if (groomParents.length > 0) {
      groups.push({
        id: generateUniqueId('group'),
        name: "Groom's Parents",
        guests: groomParents,
        tier: 1,
        category: "immediateFamily",
        priority: 90,
        side: "Groom",
        tableType: "Family Tables"
      });
    }
    
    // Process other immediate family members
    if (separateFamilySides) {
      // Keep sides separate
      if (brideFamily.length > 0) {
        const otherBrideFamily = brideFamily.filter(guest => 
          !brideParents.includes(guest)
        );
        
        if (otherBrideFamily.length > 0) {
          groups.push({
            id: generateUniqueId('group'),
            name: "Bride's Immediate Family",
            guests: otherBrideFamily,
            tier: 1,
            category: "immediateFamily",
            priority: 85,
            side: "Bride",
            tableType: "Family Tables"
          });
        }
      }
      
      if (groomFamily.length > 0) {
        const otherGroomFamily = groomFamily.filter(guest => 
          !groomParents.includes(guest)
        );
        
        if (otherGroomFamily.length > 0) {
          groups.push({
            id: generateUniqueId('group'),
            name: "Groom's Immediate Family",
            guests: otherGroomFamily,
            tier: 1,
            category: "immediateFamily",
            priority: 85,
            side: "Groom",
            tableType: "Family Tables"
          });
        }
      }
    } else {
      // Mix sides together
      const otherImmediateFamily = [
        ...brideFamily.filter(guest => !brideParents.includes(guest)),
        ...groomFamily.filter(guest => !groomParents.includes(guest))
      ];
      
      if (otherImmediateFamily.length > 0) {
        groups.push({
          id: generateUniqueId('group'),
          name: "Immediate Family",
          guests: otherImmediateFamily,
          tier: 1,
          category: "immediateFamily",
          priority: 85,
          tableType: "Family Tables"
        });
      }
    }
  }

  /**
   * Process extended family guests
   * @param {Array} extendedFamily - Extended family guests
   * @param {Array} groups - Output groups
   */
  processExtendedFamily(extendedFamily, groups) {
    if (!extendedFamily || extendedFamily.length === 0) return;
    
    // Group by family group ID for family integrity
    const familyGroups = this.groupByFamilyId(extendedFamily);
    
    // Create a group for each family
    Object.entries(familyGroups).forEach(([familyId, members]) => {
      // Skip tiny groups if we don't want to keep small families together
      if (members.length < 2 && !this.config.prioritizeKeepingFamiliesTogether) {
        return;
      }
      
      // Determine side for the family group
      const side = this.determineFamilySide(members);
      
      groups.push({
        id: generateUniqueId('group'),
        name: `Extended Family: ${members[0].surname}`,
        guests: members,
        tier: 2,
        category: "extendedFamily",
        priority: 75,
        side: side,
        familyGroupId: familyId,
        tableType: "Family Tables"
      });
    });
    
    // Collect ungrouped extended family members
    const ungroupedMembers = extendedFamily.filter(guest => 
      !Object.values(familyGroups).some(group => group.includes(guest))
    );
    
    if (ungroupedMembers.length > 0) {
      // Group by side
      const brideSideMembers = ungroupedMembers.filter(guest => guest.side === "Bride");
      const groomSideMembers = ungroupedMembers.filter(guest => guest.side === "Groom");
      const otherMembers = ungroupedMembers.filter(guest => 
        guest.side !== "Bride" && guest.side !== "Groom"
      );
      
      if (brideSideMembers.length > 0) {
        groups.push({
          id: generateUniqueId('group'),
          name: "Bride's Extended Family",
          guests: brideSideMembers,
          tier: 2,
          category: "extendedFamily",
          priority: 70,
          side: "Bride",
          tableType: "Family Tables"
        });
      }
      
      if (groomSideMembers.length > 0) {
        groups.push({
          id: generateUniqueId('group'),
          name: "Groom's Extended Family",
          guests: groomSideMembers,
          tier: 2,
          category: "extendedFamily",
          priority: 70,
          side: "Groom",
          tableType: "Family Tables"
        });
      }
      
      if (otherMembers.length > 0) {
        groups.push({
          id: generateUniqueId('group'),
          name: "Other Extended Family",
          guests: otherMembers,
          tier: 2,
          category: "extendedFamily",
          priority: 65,
          tableType: "Family Tables"
        });
      }
    }
  }

  /**
   * Process high status guests (religious leaders, community leaders, sponsors)
   * @param {Array} religiousLeaders - Religious leaders
   * @param {Array} communityLeaders - Community leaders
   * @param {Array} sponsors - Sponsors
   * @param {Array} groups - Output groups
   */
  processHighStatusGuests(religiousLeaders, communityLeaders, sponsors, groups) {
    // Process religious leaders
    if (religiousLeaders && religiousLeaders.length > 0) {
      groups.push({
        id: generateUniqueId('group'),
        name: "Religious Leaders",
        guests: religiousLeaders,
        tier: 2,
        category: "highStatus",
        priority: 80,
        tableType: "VIP Table"
      });
    }
    
    // Process community leaders
    if (communityLeaders && communityLeaders.length > 0) {
      groups.push({
        id: generateUniqueId('group'),
        name: "Community Leaders",
        guests: communityLeaders,
        tier: 2,
        category: "highStatus",
        priority: 75,
        tableType: "VIP Table"
      });
    }
    
    // Process sponsors
    if (sponsors && sponsors.length > 0) {
      groups.push({
        id: generateUniqueId('group'),
        name: "Wedding Sponsors",
        guests: sponsors,
        tier: 2,
        category: "highStatus",
        priority: 70,
        tableType: "VIP Table"
      });
    }
  }

  /**
   * Process friends
   * @param {Array} brideFriends - Bride's friends
   * @param {Array} groomFriends - Groom's friends
   * @param {Array} mutualFriends - Mutual friends
   * @param {Array} groups - Output groups
   */
  processFriends(brideFriends, groomFriends, mutualFriends, groups) {
    // Process based on attire matching preference
    const attireMatchingPriority = this.config.attireMatchingPriority || 3;
    
    if (attireMatchingPriority > 7) {
      // High priority for attire matching - group by attire first
      this.groupByAttire([...brideFriends, ...groomFriends, ...mutualFriends], groups, 3, "Friend");
    } else {
      // Normal processing - group by side first
      
      // Process bride's friends
      if (brideFriends && brideFriends.length > 0) {
        groups.push({
          id: generateUniqueId('group'),
          name: "Bride's Friends",
          guests: brideFriends,
          tier: 3,
          category: "friends",
          priority: 60,
          side: "Bride",
          tableType: "Standard"
        });
      }
      
      // Process groom's friends
      if (groomFriends && groomFriends.length > 0) {
        groups.push({
          id: generateUniqueId('group'),
          name: "Groom's Friends",
          guests: groomFriends,
          tier: 3,
          category: "friends",
          priority: 60,
          side: "Groom",
          tableType: "Standard"
        });
      }
      
      // Process mutual friends
      if (mutualFriends && mutualFriends.length > 0) {
        groups.push({
          id: generateUniqueId('group'),
          name: "Mutual Friends",
          guests: mutualFriends,
          tier: 3,
          category: "friends",
          priority: 55,
          side: "Both",
          tableType: "Standard"
        });
      }
    }
  }

  /**
   * Process colleagues
   * @param {Array} colleagues - Colleague guests
   * @param {Array} groups - Output groups
   */
  processColleagues(colleagues, groups) {
    if (!colleagues || colleagues.length === 0) return;
    
    // Group by side (bride's colleagues vs groom's colleagues)
    const brideColleagues = colleagues.filter(guest => guest.side === "Bride");
    const groomColleagues = colleagues.filter(guest => guest.side === "Groom");
    const otherColleagues = colleagues.filter(guest => 
      guest.side !== "Bride" && guest.side !== "Groom"
    );
    
    if (brideColleagues.length > 0) {
      groups.push({
        id: generateUniqueId('group'),
        name: "Bride's Colleagues",
        guests: brideColleagues,
        tier: 3,
        category: "colleagues",
        priority: 50,
        side: "Bride",
        tableType: "Standard"
      });
    }
    
    if (groomColleagues.length > 0) {
      groups.push({
        id: generateUniqueId('group'),
        name: "Groom's Colleagues",
        guests: groomColleagues,
        tier: 3,
        category: "colleagues",
        priority: 50,
        side: "Groom",
        tableType: "Standard"
      });
    }
    
    if (otherColleagues.length > 0) {
      groups.push({
        id: generateUniqueId('group'),
        name: "Other Colleagues",
        guests: otherColleagues,
        tier: 3,
        category: "colleagues",
        priority: 45,
        tableType: "Standard"
      });
    }
  }

  /**
   * Process general guests
   * @param {Array} generalGuests - General guests
   * @param {Array} groups - Output groups
   */
  processGeneralGuests(generalGuests, groups) {
    if (!generalGuests || generalGuests.length === 0) return;
    
    // Group by attire if attire matching is important
    const attireMatchingPriority = this.config.attireMatchingPriority || 3;
    
    if (attireMatchingPriority > 7) {
      // High priority for attire matching
      this.groupByAttire(generalGuests, groups, 4, "General");
    } else {
      // Group by side instead
      const brideSide = generalGuests.filter(guest => guest.side === "Bride");
      const groomSide = generalGuests.filter(guest => guest.side === "Groom");
      const other = generalGuests.filter(guest => 
        guest.side !== "Bride" && guest.side !== "Groom"
      );
      
      if (brideSide.length > 0) {
        groups.push({
          id: generateUniqueId('group'),
          name: "Bride's Side Guests",
          guests: brideSide,
          tier: 4,
          category: "general",
          priority: 40,
          side: "Bride",
          tableType: "Standard"
        });
      }
      
      if (groomSide.length > 0) {
        groups.push({
          id: generateUniqueId('group'),
          name: "Groom's Side Guests",
          guests: groomSide,
          tier: 4,
          category: "general",
          priority: 40,
          side: "Groom",
          tableType: "Standard"
        });
      }
      
      if (other.length > 0) {
        groups.push({
          id: generateUniqueId('group'),
          name: "Other Guests",
          guests: other,
          tier: 4,
          category: "general",
          priority: 35,
          tableType: "Standard"
        });
      }
    }
  }

  /**
   * Process vendor guests
   * @param {Array} vendors - Vendor guests
   * @param {Array} groups - Output groups
   */
  processVendors(vendors, groups) {
    if (!vendors || vendors.length === 0) return;
    
    groups.push({
      id: generateUniqueId('group'),
      name: "Vendors",
      guests: vendors,
      tier: 4,
      category: "vendors",
      priority: 30,
      tableType: "Vendor Table"
    });
  }

  /**
   * Process special categories
   * @param {Object} special - Special category guests
   * @param {Array} groups - Output groups
   */
  processSpecialCategories(special, groups) {
    // Process accessibility needs
    if (special.accessibility && special.accessibility.length > 0) {
      groups.push({
        id: generateUniqueId('group'),
        name: "Guests with Accessibility Needs",
        guests: special.accessibility,
        tier: "special",
        category: "accessibility",
        priority: 85, // High priority for accessibility
        tableType: "Accessibility Table",
        requiresSpecialTable: true
      });
    }
    
    // Process elderly guests
    if (special.elderly && special.elderly.length > 0) {
      groups.push({
        id: generateUniqueId('group'),
        name: "Elderly Guests",
        guests: special.elderly,
        tier: "special",
        category: "elderly",
        priority: 80,
        tableType: "Accessibility Table",
        requiresSpecialTable: true
      });
    }
    
    // Process children
    if (special.children && special.children.length > 0) {
      groups.push({
        id: generateUniqueId('group'),
        name: "Children's Table",
        guests: special.children,
        tier: "special",
        category: "children",
        priority: 75,
        tableType: "Children's Table",
        requiresSpecialTable: true
      });
    }
    
    // Process international guests
    if (special.international && special.international.length > 0) {
      groups.push({
        id: generateUniqueId('group'),
        name: "International Guests",
        guests: special.international,
        tier: "special",
        category: "international",
        priority: 70,
        tableType: "Standard"
      });
    }
  }

  /**
   * Helper function to group guests by attire
   * @param {Array} guests - Guests to group
   * @param {Array} groups - Output groups
   * @param {Number} tier - Tier for these groups
   * @param {String} categoryPrefix - Prefix for group category
   */
  groupByAttire(guests, groups, tier, categoryPrefix) {
    if (!guests || guests.length === 0) return;
    
    // Group by attire
    const attireGroups = {};
    
    guests.forEach(guest => {
      if (guest.attireInfo && guest.attireInfo.hasAttire) {
        const attireId = guest.attireInfo.attireId;
        if (!attireGroups[attireId]) {
          attireGroups[attireId] = [];
        }
        attireGroups[attireId].push(guest);
      }
    });
    
    // Create groups for each attire
    Object.entries(attireGroups).forEach(([attireId, attireGuests]) => {
      const attireType = attireGuests[0].attireInfo.attireType || "Unknown Attire";
      
      groups.push({
        id: generateUniqueId('group'),
        name: `${attireType} Group`,
        guests: attireGuests,
        tier: tier,
        category: `${categoryPrefix.toLowerCase()}ByAttire`,
        priority: 45 + (tier * 5),
        attireId: attireId,
        tableType: "Standard"
      });
    });
    
    // Collect guests without attire information
    const noAttireGuests = guests.filter(guest => 
      !guest.attireInfo || !guest.attireInfo.hasAttire
    );
    
    if (noAttireGuests.length > 0) {
      groups.push({
        id: generateUniqueId('group'),
        name: `${categoryPrefix}s Without Specific Attire`,
        guests: noAttireGuests,
        tier: tier,
        category: `${categoryPrefix.toLowerCase()}NoAttire`,
        priority: 40 + (tier * 5),
        tableType: "Standard"
      });
    }
  }

  /**
   * Helper function to group guests by family ID
   * @param {Array} guests - Guests to group
   * @returns {Object} Map of family ID to family members
   */
  groupByFamilyId(guests) {
    const families = {};
    
    guests.forEach(guest => {
      if (guest.familyGroupId) {
        if (!families[guest.familyGroupId]) {
          families[guest.familyGroupId] = [];
        }
        families[guest.familyGroupId].push(guest);
      }
    });
    
    return families;
  }

  /**
   * Helper function to determine the side for a family group
   * @param {Array} familyMembers - Family members
   * @returns {String} Side designation
   */
  determineFamilySide(familyMembers) {
    const sideCounts = {
      "Bride": 0,
      "Groom": 0,
      "Both": 0,
      "Unknown": 0
    };
    
    familyMembers.forEach(member => {
      const side = member.side || "Unknown";
      sideCounts[side] = (sideCounts[side] || 0) + 1;
    });
    
    // Find the majority side
    let maxSide = "Unknown";
    let maxCount = 0;
    
    Object.entries(sideCounts).forEach(([side, count]) => {
      if (count > maxCount) {
        maxCount = count;
        maxSide = side;
      }
    });
    
    return maxSide;
  }
}

export default RelationshipGrouper;