// Distribute members from large groups to small ones
if (smallGroups.length > 0) {
    for (let i = 0; i < balancedGroups.length; i++) {
      const largeGroup = balancedGroups[i];
      
      // Skip if not large enough to donate members
      if (largeGroup.totalMembers <= this.config.standardTableCapacity) continue;
      
      // Identify members that could potentially be moved
      const movableMembers = this.identifyMovableMembers(largeGroup);
      
      // Try to move members to small groups
      for (const smallGroup of smallGroups) {
        // Skip if small group is now large enough
        if (smallGroup.totalMembers >= this.config.minTableCapacity) continue;
        
        // Calculate how many members are needed
        const neededMembers = this.config.minTableCapacity - smallGroup.totalMembers;
        
        // Find compatible members to move
        const compatibleMembers = this.findCompatibleMembers(
          movableMembers,
          smallGroup,
          neededMembers
        );
        
        // Move the members
        compatibleMembers.forEach(memberId => {
          // Remove from large group
          largeGroup.members = largeGroup.members.filter(id => id !== memberId);
          
          // Find and remove the profile
          const profileIndex = largeGroup.guestProfiles.findIndex(g => g.id === memberId);
          const profile = profileIndex >= 0 ? largeGroup.guestProfiles.splice(profileIndex, 1)[0] : null;
          
          // Add to small group
          smallGroup.members.push(memberId);
          if (profile) smallGroup.guestProfiles.push(profile);
          
          // Remove from movable members
          const idx = movableMembers.indexOf(memberId);
          if (idx >= 0) movableMembers.splice(idx, 1);
        });
        
        // Update group sizes
        largeGroup.totalMembers = largeGroup.members.length;
        smallGroup.totalMembers = smallGroup.members.length;
        
        // Stop if large group is now at or below standard capacity
        if (largeGroup.totalMembers <= this.config.standardTableCapacity) break;
      }
    }
  }
  
  return balancedGroups;
}

identifyMovableMembers(group) {
  // Identify members that could be moved to other groups
  // Focus on non-core family members and those with weaker connections
  
  // Calculate "centrality" of each member in the group
  const centrality = {};
  
  // Start with all members
  const potentialMovable = [...group.members];
  
  // Sort by "movability" (less central members are more movable)
  potentialMovable.sort((idA, idB) => {
    const profileA = group.guestProfiles.find(g => g.id === idA);
    const profileB = group.guestProfiles.find(g => g.id === idB);
    
    // Prefer keeping immediate family together
    if (profileA && profileB) {
      // VIPs and accessibility needs are harder to move
      if (profileA.isVip !== profileB.isVip) {
        return profileA.isVip ? 1 : -1; // Non-VIPs are more movable
      }
      
      if (profileA.hasAccessibilityNeeds !== profileB.hasAccessibilityNeeds) {
        return profileA.hasAccessibilityNeeds ? 1 : -1;
      }
      
      // Prefer keeping core relationships with the group
      const coreRelationships = ["Parent", "Sibling", "Child", "Spouse"];
      const aIsCore = profileA.relationshipToCouple && coreRelationships.includes(profileA.relationshipToCouple);
      const bIsCore = profileB.relationshipToCouple && coreRelationships.includes(profileB.relationshipToCouple);
      
      if (aIsCore !== bIsCore) {
        return aIsCore ? 1 : -1;
      }
    }
    
    // Default to random if no other criteria apply
    return Math.random() - 0.5;
  });
  
  // Take the most movable members up to a reasonable limit
  // Don't return more than half the group or it defeats the purpose of keeping groups together
  const maxMovable = Math.floor(group.totalMembers / 2);
  return potentialMovable.slice(0, maxMovable);
}

findCompatibleMembers(movableMembers, targetGroup, count) {
  // Find members most compatible with the target group
  // In a real implementation, you'd score compatibility based on relationships, side, etc.
  
  // For this simplified version, just prioritize putting people with
  // the same side and attire into the target group
  
  // Score each movable member for compatibility
  const scoredMembers = movableMembers.map(memberId => {
    let score = 0;
    
    // Find this member's profile
    const profile = targetGroup.guestProfiles.find(g => g.id === memberId);
    
    if (profile) {
      // Check side match
      if (profile.side === targetGroup.side) {
        score += 3;
      } else if (profile.side === "Both" || targetGroup.side === "Both") {
        score += 2;
      }
      
      // Check for family relationship with target group
      if (profile.familyId && targetGroup.familyIds.has(profile.familyId)) {
        score += 5;
      }
      
      // Check for attire match (if applicable)
      if (profile.attire && targetGroup.members.some(id => {
        const targetMember = targetGroup.guestProfiles.find(g => g.id === id);
        return targetMember && targetMember.attire && 
               targetMember.attire.id === profile.attire.id;
      })) {
        score += 2;
      }
    }
    
    return { memberId, score };
  });
  
  // Sort by score (highest first)
  scoredMembers.sort((a, b) => b.score - a.score);
  
  // Take the most compatible members up to the requested count
  return scoredMembers.slice(0, count).map(item => item.memberId);
}
}

/**
* Table assigner that assigns groups to tables based on tier and optimizations
*/
class TieredTableAssigner {
constructor(tableTypes, config) {
  this.tableTypes = tableTypes;
  this.config = config;
}

assignTables(optimizedGroups, guestProfiles) {
  // Step 1: Determine the number and types of tables needed
  const tableRequirements = this.calculateTableRequirements(optimizedGroups);
  
  // Step 2: Create the actual tables
  const tables = this.createTables(tableRequirements);
  
  // Step 3: Group optimization results by tiers for assignment
  const groupsByTier = this.groupOptimizationResultsByTier(optimizedGroups);
  
  // Step 4: Create a guest map for easy reference
  const guestMap = this.createGuestMap(guestProfiles);
  
  // Step 5: Track assignment progress
  const assignedGuests = new Set();
  const assignedGroups = new Set();
  
  // Step 6: First assign special needs groups
  this.assignSpecialNeedsGroups(
    groupsByTier.special || [],
    tables,
    assignedGuests,
    assignedGroups,
    guestMap
  );
  
  // Step 7: Assign tier 1 groups (wedding party and immediate family)
  this.assignTier1Groups(
    groupsByTier.tier1 || [],
    tables,
    assignedGuests,
    assignedGroups,
    guestMap
  );
  
  // Step 8: Assign tier 2 groups (extended family and status guests)
  this.assignTier2Groups(
    groupsByTier.tier2 || [],
    tables,
    assignedGuests,
    assignedGroups,
    guestMap
  );
  
  // Step 9: Assign tier 3 groups (friends and colleagues)
  this.assignTier3Groups(
    groupsByTier.tier3 || [],
    tables,
    assignedGuests,
    assignedGroups,
    guestMap
  );
  
  // Step 10: Assign tier 4 groups (general guests)
  this.assignTier4Groups(
    groupsByTier.tier4 || [],
    tables,
    assignedGuests,
    assignedGroups,
    guestMap
  );
  
  // Step 11: Handle any unassigned groups or guests
  const unassignedGroups = this.findUnassignedGroups(
    optimizedGroups, 
    assignedGroups
  );
  
  // Convert tables to expected format for return
  return {
    tables: tables.map(table => ({
      id: table.id,
      type: table.type,
      capacity: table.capacity,
      guests: table.guests,
      remainingCapacity: table.remainingCapacity,
      isAccessible: table.isAccessible,
      side: table.side,
      tier: table.tier,
      specialPurpose: table.specialPurpose
    })),
    unassignedGroups: unassignedGroups.map(group => group.id),
    unassignedGuests: this.countTotalUnassignedGuests(
      optimizedGroups,
      assignedGuests
    )
  };
}

calculateTableRequirements(optimizedGroups) {
  // Count total guests and by category
  const guestCounts = {
    total: 0,
    weddingParty: 0,
    brideFamily: 0,
    groomFamily: 0,
    vip: 0,
    accessibility: 0,
    children: 0,
    brideSide: 0,
    groomSide: 0,
    bothSides: 0
  };
  
  // Flatten all groups
  const allGroups = [];
  Object.values(optimizedGroups).forEach(tier => {
    Object.values(tier).forEach(groups => {
      allGroups.push(...groups);
    });
  });
  
  // Count guests in each category
  allGroups.forEach(group => {
    guestCounts.total += group.totalMembers;
    
    if (group.tier === 'tier1' && group.category === 'weddingParty') {
      guestCounts.weddingParty += group.totalMembers;
    }
    
    if (group.tier === 'tier1' && group.category === 'brideImmediateFamily') {
      guestCounts.brideFamily += group.totalMembers;
    }
    
    if (group.tier === 'tier1' && group.category === 'groomImmediateFamily') {
      guestCounts.groomFamily += group.totalMembers;
    }
    
    if (group.isVip) {
      guestCounts.vip += group.totalMembers;
    }
    
    if (group.hasAccessibilityNeeds || 
        (group.tier === 'special' && group.category === 'accessibility')) {
      guestCounts.accessibility += group.totalMembers;
    }
    
    if (group.tier === 'special' && group.category === 'children') {
      guestCounts.children += group.totalMembers;
    }
    
    // Count by side
    if (group.side === 'Bride') {
      guestCounts.brideSide += group.totalMembers;
    } else if (group.side === 'Groom') {
      guestCounts.groomSide += group.totalMembers;
    } else if (group.side === 'Both') {
      guestCounts.bothSides += group.totalMembers;
    }
  });
  
  // Calculate table requirements
  const requirements = {
    headTable: 1, // Always have one head table for wedding party
    brideFamily: Math.ceil(guestCounts.brideFamily / this.config.standardTableCapacity),
    groomFamily: Math.ceil(guestCounts.groomFamily / this.config.standardTableCapacity),
    vipTables: Math.ceil(guestCounts.vip / this.config.vipTableCapacity),
    accessibilityTables: Math.ceil(guestCounts.accessibility / this.config.accessibilityTableCapacity),
    childrenTable: guestCounts.children >= this.config.minTableCapacity ? 1 : 0,
    standardTables: 0 // Will calculate after accounting for special tables
  };
  
  // Special handling for strict side separation
  if (this.config.strictSideSeparation) {
    requirements.vipTablesBride = Math.ceil(
      guestCounts.vip * (guestCounts.brideSide / (guestCounts.brideSide + guestCounts.groomSide))
      / this.config.vipTableCapacity
    );
    
    requirements.vipTablesGroom = Math.ceil(
      guestCounts.vip * (guestCounts.groomSide / (guestCounts.brideSide + guestCounts.groomSide))
      / this.config.vipTableCapacity
    );
    
    requirements.standardTablesBride = Math.ceil(
      guestCounts.brideSide / this.config.standardTableCapacity
    );
    
    requirements.standardTablesGroom = Math.ceil(
      guestCounts.groomSide / this.config.standardTableCapacity
    );
    
    // Adjust for guests already accounted for
    const accountedBride = guestCounts.brideFamily + guestCounts.vip * (guestCounts.brideSide / (guestCounts.brideSide + guestCounts.groomSide));
    const accountedGroom = guestCounts.groomFamily + guestCounts.vip * (guestCounts.groomSide / (guestCounts.brideSide + guestCounts.groomSide));
    
    requirements.standardTablesBride = Math.ceil(
      (guestCounts.brideSide - accountedBride) / this.config.standardTableCapacity
    );
    
    requirements.standardTablesGroom = Math.ceil(
      (guestCounts.groomSide - accountedGroom) / this.config.standardTableCapacity
    );
  } else {
    // For mixed seating, calculate remaining guests after accounting for special tables
    const accountedGuests = 
      guestCounts.weddingParty + 
      guestCounts.brideFamily + 
      guestCounts.groomFamily + 
      guestCounts.vip + 
      guestCounts.accessibility + 
      guestCounts.children;
    
    const remainingGuests = guestCounts.total - accountedGuests;
    
    requirements.standardTables = Math.ceil(
      remainingGuests / this.config.standardTableCapacity
    );
  }
  
  // Add buffer tables
  const bufferTables = Math.ceil(
    (requirements.standardTables || 
     (requirements.standardTablesBride + requirements.standardTablesGroom)) * 
    (this.config.capacityBuffer / 100)
  );
  
  if (this.config.strictSideSeparation) {
    // Split buffer tables proportionally
    const brideRatio = guestCounts.brideSide / (guestCounts.brideSide + guestCounts.groomSide);
    requirements.standardTablesBride += Math.ceil(bufferTables * brideRatio);
    requirements.standardTablesGroom += Math.ceil(bufferTables * (1 - brideRatio));
  } else {
    requirements.standardTables += bufferTables;
  }
  
  return requirements;
}

createTables(tableRequirements) {
  const tables = [];
  
  // Create head table (for bride, groom, and wedding party)
  tables.push({
    id: "table-head",
    type: "Head Table",
    tier: "tier1",
    capacity: 8, // Standard head table size
    guests: [],
    remainingCapacity: 8,
    priority: 100, // Highest priority
    specialPurpose: "wedding-party",
    side: "Both", // Head table is for both sides
  });
  
  // Create bride's family table
  if (tableRequirements.brideFamily > 0) {
    tables.push({
      id: "table-family-bride",
      type: "Family Table",
      tier: "tier1",
      capacity: 8, // Standard capacity
      guests: [],
      remainingCapacity: 8,
      priority: 95, // Very high priority
      side: "Bride",
      specialPurpose: "bride-family"
    });
  }
  
  // Create groom's family table
  if (tableRequirements.groomFamily > 0) {
    tables.push({
      id: "table-family-groom",
      type: "Family Table",
      tier: "tier1",
      capacity: 8, // Standard capacity
      guests: [],
      remainingCapacity: 8,
      priority: 95, // Very high priority
      side: "Groom",
      specialPurpose: "groom-family"
    });
  }
  
  // Create VIP tables - either side-specific or mixed based on config
  if (this.config.strictSideSeparation) {
    // Bride's side VIP tables
    for (let i = 0; i < tableRequirements.vipTablesBride; i++) {
      tables.push({
        id: `table-vip-bride-${i + 1}`,
        type: "VIP Table",
        tier: "tier2",
        capacity: this.config.vipTableCapacity,
        guests: [],
        remainingCapacity: this.config.vipTableCapacity,
        priority: 90, // High priority
        side: "Bride"
      });
    }
    
    // Groom's side VIP tables
    for (let i = 0; i < tableRequirements.vipTablesGroom; i++) {
      tables.push({
        id: `table-vip-groom-${i + 1}`,
        type: "VIP Table",
        tier: "tier2",
        capacity: this.config.vipTableCapacity,
        guests: [],
        remainingCapacity: this.config.vipTableCapacity,
        priority: 90, // High priority
        side: "Groom"
      });
    }
  } else {
    // Mixed VIP tables
    for (let i = 0; i < tableRequirements.vipTables; i++) {
      tables.push({
        id: `table-vip-${i + 1}`,
        type: "VIP Table",
        tier: "tier2",
        capacity: this.config.vipTableCapacity,
        guests: [],
        remainingCapacity: this.config.vipTableCapacity,
        priority: 90, // High priority
        side: "Both"
      });
    }
  }
  
  // Create accessibility tables
  for (let i = 0; i < tableRequirements.accessibilityTables; i++) {
    tables.push({
      id: `table-access-${i + 1}`,
      type: "Accessible Table",
      tier: "special",
      capacity: this.config.accessibilityTableCapacity,
      guests: [],
      remainingCapacity: this.config.accessibilityTableCapacity,
      priority: 85, // High priority
      isAccessible: true,
      side: "Both" // Accessible tables can be mixed
    });
  }
  
  // Create children's table if needed
  if (tableRequirements.childrenTable > 0) {
    tables.push({
      id: "table-children",
      type: "Children's Table",
      tier: "special",
      capacity: this.config.standardTableCapacity,
      guests: [],
      remainingCapacity: this.config.standardTableCapacity,
      priority: 80,
      specialPurpose: "children",
      side: "Both" // Children's table is mixed
    });
  }
  
  // Create standard tables - either side-specific or mixed
  if (this.config.strictSideSeparation) {
    // Bride's side standard tables
    for (let i = 0; i < tableRequirements.standardTablesBride; i++) {
      tables.push({
        id: `table-bride-${i + 1}`,
        type: "Standard Table",
        tier: "tier3",
        capacity: this.config.standardTableCapacity,
        guests: [],
        remainingCapacity: this.config.standardTableCapacity,
        priority: 60,
        side: "Bride"
      });
    }
    
    // Groom's side standard tables
    for (let i = 0; i < tableRequirements.standardTablesGroom; i++) {
      tables.push({
        id: `table-groom-${i + 1}`,
        type: "Standard Table",
        tier: "tier3",
        capacity: this.config.standardTableCapacity,
        guests: [],
        remainingCapacity: this.config.standardTableCapacity,
        priority: 60,
        side: "Groom"
      });
    }
  } else {
    // Mixed standard tables
    for (let i = 0; i < tableRequirements.standardTables; i++) {
      tables.push({
        id: `table-std-${i + 1}`,
        type: "Standard Table",
        tier: "tier3",
        capacity: this.config.standardTableCapacity,
        guests: [],
        remainingCapacity: this.config.standardTableCapacity,
        priority: 60,
        side: "Both"
      });
    }
  }
  
  return tables;
}

groupOptimizationResultsByTier(optimizedGroups) {
  // Organize groups by tier for easier assignment
  const groupsByTier = {
    tier1: [],
    tier2: [],
    tier3: [],
    tier4: [],
    special: []
  };
  
  // Check if optimizedGroups is already organized by tier
  if (optimizedGroups.tier1 || optimizedGroups.special) {
    // Already organized by tier, just flatten categories within tiers
    Object.entries(optimizedGroups).forEach(([tierName, tierCategories]) => {
      Object.values(tierCategories).forEach(categoryGroups => {
        groupsByTier[tierName].push(...categoryGroups);
      });
    });
  } else {
    // Not organized by tier, assume flat array of groups
    optimizedGroups.forEach(group => {
      if (group.tier && groupsByTier[group.tier]) {
        groupsByTier[group.tier].push(group);
      } else {
        // Default to tier4 if no tier specified
        groupsByTier.tier4.push(group);
      }
    });
  }
  
  return groupsByTier;
}

createGuestMap(guestProfiles) {
  const guestMap = {};
  
  guestProfiles.forEach(guest => {
    guestMap[guest.id] = guest;
    
    // Also map additional guests
    guest.additionalGuests.forEach(subGuest => {
      guestMap[subGuest.id] = subGuest;
    });
  });
  
  return guestMap;
}

assignSpecialNeedsGroups(groups, tables, assignedGuests, assignedGroups, guestMap) {
  // First handle accessibility needs
  const accessibilityGroups = groups.filter(
    group => group.category === 'accessibility' || group.hasAccessibilityNeeds
  );
  
  accessibilityGroups.forEach(group => {
    // Find accessible tables with enough capacity
    const accessibleTables = tables.filter(
      table => table.isAccessible && table.remainingCapacity >= group.totalMembers
    );
    
    if (accessibleTables.length > 0) {
      // Sort by best fit (closest to capacity after assignment)
      accessibleTables.sort((a, b) => {
        return (a.remainingCapacity - group.totalMembers) - 
               (b.remainingCapacity - group.totalMembers);
      });
      
      // Assign to best-fit table
      const targetTable = accessibleTables[0];
      this.assignGroupToTable(group, targetTable, assignedGuests);
      assignedGroups.add(group.id);
    }
  });
  
  // Handle elderly guests similarly
  const elderlyGroups = groups.filter(
    group => group.category === 'elderly'
  );
  
  elderlyGroups.forEach(group => {
    // Prefer accessible tables for elderly too
    let eligibleTables = tables.filter(
      table => table.isAccessible && table.remainingCapacity >= group.totalMembers
    );
    
    // If no accessible tables available, use standard tables near entrances
    if (eligibleTables.length === 0) {
      eligibleTables = tables.filter(
        table => table.remainingCapacity >= group.totalMembers
      );
    }
    
    if (eligibleTables.length > 0) {
      // Sort by priority and best fit
      eligibleTables.sort((a, b) => {
        if (a.isAccessible !== b.isAccessible) {
          return a.isAccessible ? -1 : 1;
        }
        return (a.remainingCapacity - group.totalMembers) - 
               (b.remainingCapacity - group.totalMembers);
      });
      
      // Assign to best table
      const targetTable = eligibleTables[0];
      this.assignGroupToTable(group, targetTable, assignedGuests);
      assignedGroups.add(group.id);
    }
  });
  
  // Handle children if a dedicated table is available
  const childrenGroups = groups.filter(
    group => group.category === 'children'
  );
  
  if (childrenGroups.length > 0) {
    const childrenTable = tables.find(
      table => table.specialPurpose === 'children'
    );
    
    if (childrenTable) {
      // Assign children groups to the children's table
      childrenGroups.forEach(group => {
        // Only assign if there's enough space
        if (childrenTable.remainingCapacity >= group.totalMembers) {
          this.assignGroupToTable(group, childrenTable, assignedGuests);
          assignedGroups.add(group.id);
        }
      });
    }
  }
}

assignTier1Groups(groups, tables, assignedGuests, assignedGroups, guestMap) {
  // First assign wedding party to head table
  const weddingPartyGroups = groups.filter(
    group => group.category === 'weddingParty'
  );
  
  const headTable = tables.find(table => table.specialPurpose === 'wedding-party');
  
  if (headTable && weddingPartyGroups.length > 0) {
    // Sort by importance (bride/groom first, then best man/maid of honor, etc.)
    weddingPartyGroups.sort((a, b) => {
      // Check if either group contains bride or groom
      const aHasBrideGroom = a.members.some(id => {
        const guest = guestMap[id];
        return guest && (guest.isBrideOrGroom || 
                        guest.relationshipToCouple === 'Bride' || 
                        guest.relationshipToCouple === 'Groom');
      });
      
      const bHasBrideGroom = b.members.some(id => {
        const guest = guestMap[id];
        return guest && (guest.isBrideOrGroom || 
                        guest.relationshipToCouple === 'Bride' || 
                        guest.relationshipToCouple === 'Groom');
      });
      
      if (aHasBrideGroom !== bHasBrideGroom) {
        return aHasBrideGroom ? -1 : 1;
      }
      
      // Check for best man/maid of honor
      const aHasHonor = a.members.some(id => {
        const guest = guestMap[id];
        return guest && (guest.relationshipToCouple === 'Best Man' || 
                        guest.relationshipToCouple === 'Maid of Honor');
      });
      
      const bHasHonor = b.members.some(id => {
        const guest = guestMap[id];
        return guest && (guest.relationshipToCouple === 'Best Man' || 
                        guest.relationshipToCouple === 'Maid of Honor');
      });
      
      if (aHasHonor !== bHasHonor) {
        return aHasHonor ? -1 : 1;
      }
      
      // Default to group size
      return b.totalMembers - a.totalMembers;
    });
    
    // Assign wedding party groups to head table
    for (const group of weddingPartyGroups) {
      // Only assign if there's enough space
      if (headTable.remainingCapacity >= group.totalMembers) {
        this.assignGroupToTable(group, headTable, assignedGuests);
        assignedGroups.add(group.id);
      } else {
        // If not enough space, assign key members only
        const keyMembers = group.members.filter(id => {
          const guest = guestMap[id];
          return guest && (guest.isBrideOrGroom || 
                          guest.relationshipToCouple === 'Bride' || 
                          guest.relationshipToCouple === 'Groom' ||
                          guest.relationshipToCouple === 'Best Man' || 
                          guest.relationshipToCouple === 'Maid of Honor');
        });
        
        // Assign as many key members as will fit
        for (const memberId of keyMembers) {
          if (headTable.remainingCapacity > 0 && !assignedGuests.has(memberId)) {
            headTable.guests.push(memberId);
            headTable.remainingCapacity--;
            assignedGuests.add(memberId);
          }
        }
      }
    }
  }
  
  // Assign bride's immediate family
  const brideFamily = groups.filter(
    group => group.category === 'brideImmediateFamily'
  );
  
  const brideFamilyTable = tables.find(
    table => table.specialPurpose === 'bride-family'
  );
  
  if (brideFamilyTable && brideFamily.length > 0) {
    // Sort by relationships (parents first, then siblings)
    brideFamily.sort((a, b) => {
      // Parents take precedence
      const aHasParents = a.members.some(id => {
        const guest = guestMap[id];
        return guest && guest.relationshipToCouple === 'Parent';
      });
      
      const bHasParents = b.members.some(id => {
        const guest = guestMap[id];
        return guest && guest.relationshipToCouple === 'Parent';
      });
      
      if (aHasParents !== bHasParents) {
        return aHasParents ? -1 : 1;
      }
      
      // Then by group size
      return b.totalMembers - a.totalMembers;
    });
    
    // Assign bride/**
* Enhanced Nigerian Wedding Intelligent Seating Algorithm
* Hierarchical relationship-based implementation
*/

import { validateGuestData, validateTableTypes, mergeConfig, logPerformance } from './utils';

class EnhancedSeatingSystem {
/**
 * Constructor
 * @param {Array} guestsData - Array of guest data objects
 * @param {Array} attireCategories - Array of attire category objects
 * @param {Array} tableTypes - Array of table type objects
 * @param {Object} config - Configuration options
 */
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
  
  // Merge with default config
  this.config = mergeConfig(config);
  
  // Initialize components
  this.guestAnalyzer = new EnhancedGuestAnalyzer(attireCategories);
  this.relationshipGraph = new HierarchicalRelationshipGraph(this.config);
  this.groupCreator = new RelationshipGroupCreator(this.config);
  this.tableAssigner = new TieredTableAssigner(tableTypes, this.config);
}

/**
 * Generate a seating plan using the enhanced relationship-based approach
 * @returns {Object} The complete seating plan and related data
 */
generateSeatingPlan() {
  // Track performance metrics
  const metrics = {
    startTime: Date.now()
  };

  // Step 1: Analyze guests and create enhanced profiles
  const startGuestAnalysis = Date.now();
  const guestProfiles = this.guestsData.map(guest => 
    this.guestAnalyzer.createGuestProfile(guest)
  );
  metrics.guestAnalysisTime = Date.now() - startGuestAnalysis;

  // Step 2: Categorize guests into relationship tiers
  const startTierAssignment = Date.now();
  const tieredGuests = this.assignRelationshipTiers(guestProfiles);
  metrics.tierAssignmentTime = Date.now() - startTierAssignment;

  // Step 3: Create relationship network
  const startRelationship = Date.now();
  const relationshipNetwork = this.relationshipGraph.buildNetwork(guestProfiles, tieredGuests);
  metrics.relationshipGraphTime = Date.now() - startRelationship;

  // Step 4: Create groups based on relationships and family connections
  const startGroupCreation = Date.now();
  const relationshipGroups = this.groupCreator.createGroups(tieredGuests, relationshipNetwork);
  metrics.groupCreationTime = Date.now() - startGroupCreation;

  // Step 5: Apply configuration-specific optimizations
  const startConfigOptimization = Date.now();
  const optimizedGroups = this.applyConfigurationPreferences(relationshipGroups);
  metrics.configOptimizationTime = Date.now() - startConfigOptimization;

  // Step 6: Assign groups to tables based on tier and optimization
  const startTableAssignment = Date.now();
  const seatingPlan = this.tableAssigner.assignTables(optimizedGroups, guestProfiles);
  metrics.tableAssignmentTime = Date.now() - startTableAssignment;

  // Step 7: Post-process the seating plan
  const optimizedPlan = this.optimizeTableUtilization(seatingPlan);

  // Calculate total execution time
  metrics.totalTime = Date.now() - metrics.startTime;
  
  // Log performance metrics
  logPerformance(metrics);

  return {
    seatingPlan: optimizedPlan,
    stats: this.generateStats(optimizedPlan),
    guests: guestProfiles,
    allGuests: this.getAllGuests(guestProfiles),
    metrics
  };
}

/**
 * Assign relationship tiers to guests
 * @param {Array} guestProfiles - Array of enhanced guest profiles
 * @returns {Object} Guests organized by relationship tiers
 */
assignRelationshipTiers(guestProfiles) {
  // Initialize tier structure
  const tiers = {
    tier1: {  // Wedding party and immediate family
      weddingParty: [],
      brideImmediateFamily: [],
      groomImmediateFamily: []
    },
    tier2: {  // Close extended family and high-status guests
      brideExtendedFamily: [],
      groomExtendedFamily: [],
      religiousLeaders: [],
      communityLeaders: [],
      partnersSponsors: []
    },
    tier3: {  // Friends and colleagues
      brideFriends: [],
      groomFriends: [],
      mutualFriends: [],
      brideColleagues: [],
      groomColleagues: []
    },
    tier4: {  // Other guests
      generalGuests: [],
      vendors: [],
      internationalGuests: []
    },
    special: { // Special needs that override normal categorization
      accessibility: [],
      elderly: [],
      children: []
    }
  };

  // Categorize each guest into the appropriate tier and category
  guestProfiles.forEach(guest => {
    // Track if guest has been assigned to a category
    let assigned = false;

    // Check for special categories first (these can override normal tiering)
    if (guest.hasAccessibilityNeeds) {
      tiers.special.accessibility.push(guest);
      assigned = true;
    }

    if (guest.relationshipToCouple === "Grandparent" || 
        (guest.notes && guest.notes.toLowerCase().includes("elderly"))) {
      tiers.special.elderly.push(guest);
      assigned = true;
    }

    if (guest.notes && (guest.notes.toLowerCase().includes("child") || 
                        guest.notes.toLowerCase().includes("teen") || 
                        guest.notes.toLowerCase().includes("youth"))) {
      tiers.special.children.push(guest);
      assigned = true;
    }

    // If guest has special needs, they might still need regular category assignment
    // for relationship tracking, so we don't return early

    // Tier 1: Wedding Party and Immediate Family
    if (guest.isBrideOrGroom || 
        ["Best Man", "Maid of Honor", "Bridesmaid", "Groomsman"].includes(guest.relationshipToCouple)) {
      tiers.tier1.weddingParty.push(guest);
      assigned = true;
    } else if (["Parent", "Sibling"].includes(guest.relationshipToCouple)) {
      if (guest.side === "Bride") {
        tiers.tier1.brideImmediateFamily.push(guest);
      } else {
        tiers.tier1.groomImmediateFamily.push(guest);
      }
      assigned = true;
    }

    // Tier 2: Extended Family and High-Status Guests
    else if (["Uncle", "Aunt", "Cousin"].includes(guest.relationshipToCouple)) {
      if (guest.side === "Bride") {
        tiers.tier2.brideExtendedFamily.push(guest);
      } else {
        tiers.tier2.groomExtendedFamily.push(guest);
      }
      assigned = true;
    } else if (guest.relationshipToCouple === "Religious Leader" || 
              (guest.notes && (guest.notes.toLowerCase().includes("pastor") || 
                               guest.notes.toLowerCase().includes("imam")))) {
      tiers.tier2.religiousLeaders.push(guest);
      assigned = true;
    } else if (guest.relationshipToCouple === "Community Leader" || 
              (guest.notes && guest.notes.toLowerCase().includes("chief"))) {
      tiers.tier2.communityLeaders.push(guest);
      assigned = true;
    } else if (guest.contributions && guest.contributions.monetary && 
              guest.contributions.monetary.some(c => c.amount > 100000)) {
      tiers.tier2.partnersSponsors.push(guest);
      assigned = true;
    }

    // Tier 3: Friends and Colleagues
    else if (guest.relationshipToCouple === "Friend") {
      if (guest.side === "Bride") {
        tiers.tier3.brideFriends.push(guest);
      } else if (guest.side === "Groom") {
        tiers.tier3.groomFriends.push(guest);
      } else if (guest.side === "Both") {
        tiers.tier3.mutualFriends.push(guest);
      } else {
        tiers.tier4.generalGuests.push(guest);
      }
      assigned = true;
    } else if (guest.relationshipToCouple === "Colleague") {
      if (guest.side === "Bride") {
        tiers.tier3.brideColleagues.push(guest);
      } else if (guest.side === "Groom") {
        tiers.tier3.groomColleagues.push(guest);
      } else {
        tiers.tier4.generalGuests.push(guest);
      }
      assigned = true;
    }

    // Tier 4: Other Guests
    else if (guest.relationshipToCouple === "Vendor" || 
            guest.relationshipToCouple === "Service Provider") {
      tiers.tier4.vendors.push(guest);
      assigned = true;
    } else if (guest.notes && guest.notes.toLowerCase().includes("international")) {
      tiers.tier4.internationalGuests.push(guest);
      assigned = true;
    }

    // Fallback for unassigned guests
    if (!assigned) {
      tiers.tier4.generalGuests.push(guest);
    }
  });

  return tiers;
}

/**
 * Apply configuration preferences to the relationship groups
 * @param {Object} relationshipGroups - The groups created based on relationships
 * @returns {Object} Optimized groups after applying configuration
 */
applyConfigurationPreferences(relationshipGroups) {
  // Clone the groups to avoid modifying originals
  const optimizedGroups = JSON.parse(JSON.stringify(relationshipGroups));
  
  // Apply strict side separation if configured
  if (this.config.strictSideSeparation) {
    // For each tier, ensure groups maintain side separation
    Object.keys(optimizedGroups).forEach(tierKey => {
      const tier = optimizedGroups[tierKey];
      
      // Skip special tier as it has different handling
      if (tierKey === 'special') return;
      
      // For each category in the tier
      Object.keys(tier).forEach(categoryKey => {
        const groups = tier[categoryKey];
        
        // Filter groups to ensure they only contain members from the same side
        // This may result in splitting some groups
        const newGroups = [];
        
        groups.forEach(group => {
          // Group guests by side
          const sideGroups = {
            "Bride": [],
            "Groom": [],
            "Both": [],
            "General": []
          };
          
          // Categorize group members by side
          group.members.forEach(memberIndex => {
            const guest = group.guestProfiles[memberIndex];
            const side = guest.side || "General";
            sideGroups[side].push(memberIndex);
          });
          
          // Create new groups for each side (excluding empty ones)
          Object.entries(sideGroups).forEach(([side, members]) => {
            if (members.length > 0) {
              // Create a new group with only members of this side
              newGroups.push({
                ...group,
                members: members,
                side: side
              });
            }
          });
        });
        
        // Replace original groups with side-separated ones
        tier[categoryKey] = newGroups;
      });
    });
  }
  
  // Apply attire matching if prioritized
  if (this.config.attireMatchingPriority > 5) {
    // For each tier (except special needs), prioritize attire matching within groups
    Object.keys(optimizedGroups).forEach(tierKey => {
      if (tierKey === 'special') return;
      
      const tier = optimizedGroups[tierKey];
      
      Object.keys(tier).forEach(categoryKey => {
        const groups = tier[categoryKey];
        
        // For each group, subgroup by attire
        const newGroups = [];
        
        groups.forEach(group => {
          // Group by attire ID
          const attireGroups = {};
          
          group.members.forEach(memberIndex => {
            const guest = group.guestProfiles[memberIndex];
            const attireId = guest.attire?.id || 'no-attire';
            
            if (!attireGroups[attireId]) {
              attireGroups[attireId] = [];
            }
            
            attireGroups[attireId].push(memberIndex);
          });
          
          // If we have multiple attire types and the group is large enough to split
          if (Object.keys(attireGroups).length > 1 && 
              group.members.length > this.config.minTableCapacity * 1.5) {
            // Create a new group for each attire type
            Object.entries(attireGroups).forEach(([attireId, members]) => {
              if (members.length >= this.config.minTableCapacity) {
                newGroups.push({
                  ...group,
                  members: members,
                  attireId: attireId === 'no-attire' ? null : attireId
                });
              }
            });
            
            // Collect any small attire groups that couldn't form their own group
            const smallGroupMembers = [];
            Object.entries(attireGroups).forEach(([attireId, members]) => {
              if (members.length < this.config.minTableCapacity) {
                smallGroupMembers.push(...members);
              }
            });
            
            // If we have enough members in small groups, create a mixed attire group
            if (smallGroupMembers.length >= this.config.minTableCapacity) {
              newGroups.push({
                ...group,
                members: smallGroupMembers,
                attireId: 'mixed'
              });
            } else if (smallGroupMembers.length > 0) {
              // Otherwise, add them to the most suitable existing group
              // Find the group with the most similar attire or most space
              let bestGroup = newGroups[0];
              let bestScore = -1;
              
              for (const group of newGroups) {
                // Skip if adding these members would exceed table capacity
                if (group.members.length + smallGroupMembers.length > this.config.maxTableCapacity) {
                  continue;
                }
                
                // Calculate how much room the group has
                const score = this.config.maxTableCapacity - group.members.length;
                
                if (score > bestScore) {
                  bestScore = score;
                  bestGroup = group;
                }
              }
              
              // Add the small group members to the best group
              if (bestScore > 0) {
                bestGroup.members = [...bestGroup.members, ...smallGroupMembers];
              } else {
                // If no suitable group found, create a new one
                newGroups.push({
                  ...group,
                  members: smallGroupMembers,
                  attireId: 'mixed'
                });
              }
            }
          } else {
            // Group is not worth splitting by attire, keep as is
            newGroups.push(group);
          }
        });
        
        // Replace with new attire-prioritized groups
        tier[categoryKey] = newGroups;
      });
    });
  }
  
  // Apply additional optimizations based on other config parameters
  // ... (more configuration handling)
  
  return optimizedGroups;
}

/**
 * Optimize table utilization
 * @param {Object} seatingPlan - The initial seating plan
 * @returns {Object} Optimized seating plan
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
 * Generate statistics about the seating plan
 * @param {Object} seatingPlan - The seating plan
 * @returns {Object} Statistics about the seating plan
 */
generateStats(seatingPlan) {
  // Calculate statistics about the seating plan
  const totalTables = seatingPlan.tables.length;
  const totalGuests = seatingPlan.tables.reduce(
    (sum, table) => sum + table.guests.length, 0
  );
  
  // Calculate tier distribution
  const tierDistribution = {
    tier1: 0,
    tier2: 0,
    tier3: 0,
    tier4: 0,
    special: 0
  };
  
  // Calculate side distribution
  const sideDistribution = {
    Bride: 0,
    Groom: 0,
    Both: 0,
    General: 0
  };
  
  // Calculate other statistics...
  
  return {
    totalTables,
    totalGuests,
    tablesByType: this.countTablesByType(seatingPlan.tables),
    averageTableSize: totalGuests / totalTables,
    tierDistribution,
    sideDistribution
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

/**
 * Get a flattened list of all guests including plus-ones
 * @param {Array} guestProfiles - Array of primary guests with profiles
 * @returns {Array} Flattened list of all guests
 */
getAllGuests(guestProfiles) {
  // Flatten the list of guests to include both primary and additional guests
  const allGuests = [];
  
  guestProfiles.forEach(guest => {
    // Add primary guest
    allGuests.push(guest);
    
    // Add all additional guests
    if (guest.additionalGuests && guest.additionalGuests.length > 0) {
      guest.additionalGuests.forEach(additionalGuest => {
        allGuests.push({
          ...additionalGuest,
          isPlusOne: true,
          primaryGuestId: guest.id,
          // Inherit some properties from primary guest if not present
          side: additionalGuest.side || guest.side,
          relationshipToCouple: additionalGuest.relationship || 'Guest of ' + guest.relationshipToCouple,
          // Inherit scores if scoring is used
          scores: additionalGuest.scores || guest.scores
        });
      });
    }
  });
  
  return allGuests;
}
}

/**
* Enhanced Guest Analyzer that provides richer guest profiles
*/
class EnhancedGuestAnalyzer {
constructor(attireCategories) {
  this.attireCategories = attireCategories;
}

createGuestProfile(guest) {
  // Extract base info (similar to existing GuestAnalyzer)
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
    
    // Determine VIP status, family relationships, etc.
    isVip: this.determineVipStatus(guest),
    isBrideOrGroom: this.isBrideOrGroom(guest),
    isConfirmed: guest.eventParticipation.rsvpStatus === "Confirmed",
    hasAccessibilityNeeds: guest.specialRequirements.accessibility,
    
    // Additional attributes for enhanced categorization
    isElderly: this.isElderly(guest),
    isChild: this.isChild(guest),
    isInternational: this.isInternational(guest),
    isReligiousLeader: this.isReligiousLeader(guest),
    isCommunityLeader: this.isCommunityLeader(guest),
    isSponsor: this.isSponsor(guest),
    
    // Attire info
    attire: this.extractAttireInfo(guest.attireSelections),
    
    // Family grouping
    familyId: this.determineFamilyId(guest),
    
    // Process additional guests (plus ones)
    additionalGuests: this.processAdditionalGuests(guest.additionalGuests, guest.id),
    
    // Original data reference for any needed info
    originalData: guest
  };
  
  return profile;
}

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
  
  // Determine VIP status based on relationship
  const vipRelationships = ["Grandparent", "Parent", "Sibling", "Uncle", "Aunt"];
  if (vipRelationships.includes(guest.connections.relationshipToCouple)) {
    return true;
  }
  
  // Religious and community leaders are VIPs
  if (guest.connections.relationshipToCouple === "Religious Leader" ||
      guest.connections.relationshipToCouple === "Community Leader") {
    return true;
  }
  
  // Check financial contribution (if over 100,000 is VIP)
  const totalContribution = guest.contributions?.monetary?.reduce(
    (sum, contrib) => sum + contrib.amount, 0
  ) || 0;
  
  if (totalContribution > 100000) {
    return true;
  }
  
  return false;
}

isBrideOrGroom(guest) {
  return guest.connections.relationshipToCouple === "Bride" || 
         guest.connections.relationshipToCouple === "Groom" ||
         guest.id === "bride" || 
         guest.id === "groom";
}

isElderly(guest) {
  return guest.connections.relationshipToCouple === "Grandparent" || 
         (guest.specialRequirements.notes && 
          guest.specialRequirements.notes.toLowerCase().includes("elderly"));
}

isChild(guest) {
  return guest.specialRequirements.notes && 
         (guest.specialRequirements.notes.toLowerCase().includes("child") ||
          guest.specialRequirements.notes.toLowerCase().includes("teen") ||
          guest.specialRequirements.notes.toLowerCase().includes("youth"));
}

isInternational(guest) {
  return guest.specialRequirements.notes && 
         guest.specialRequirements.notes.toLowerCase().includes("international");
}

isReligiousLeader(guest) {
  return guest.connections.relationshipToCouple === "Religious Leader" ||
         (guest.specialRequirements.notes && 
          (guest.specialRequirements.notes.toLowerCase().includes("pastor") || 
           guest.specialRequirements.notes.toLowerCase().includes("imam")));
}

isCommunityLeader(guest) {
  return guest.connections.relationshipToCouple === "Community Leader" ||
         (guest.specialRequirements.notes && 
          guest.specialRequirements.notes.toLowerCase().includes("chief"));
}

isSponsor(guest) {
  // Check financial contribution
  const totalContribution = guest.contributions?.monetary?.reduce(
    (sum, contrib) => sum + contrib.amount, 0
  ) || 0;
  
  return totalContribution > 100000;
}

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

determineFamilyId(guest) {
  // Create a family ID based on surname and side
  return `${guest.surname.toLowerCase()}-${guest.connections.side.toLowerCase()}`;
}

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
    
    // Events
    events: subGuest.events,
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

/**
* Hierarchical relationship graph that builds connections based on tiered relationships
*/
class HierarchicalRelationshipGraph {
constructor(config) {
  this.graph = {
    nodes: {},
    edges: {}
  };
  
  this.config = config || {
    familyRelationshipWeight: 9,
    sideRelationshipWeight: 4,
    attireMatchingWeight: 3
  };
}

buildNetwork(guestProfiles, tieredGuests) {
  // Initialize graph with all guests as nodes
  this.initializeNodes(guestProfiles);
  
  // Create tier-based connections
  this.createTierBasedConnections(tieredGuests, guestProfiles);
  
  // Create family relationships
  this.createFamilyRelationships(guestProfiles);
  
  // Create side-based relationships
  this.createSideRelationships(guestProfiles);
  
  // Create attire-based relationships
  this.createAttireRelationships(guestProfiles);
  
  return this.graph;
}

initializeNodes(guestProfiles) {
  // Create a node for each primary guest
  guestProfiles.forEach(guest => {
    this.graph.nodes[guest.id] = {
      id: guest.id,
      name: guest.name,
      side: guest.side,
      familyId: guest.familyId,
      isVip: guest.isVip,
      isConfirmed: guest.isConfirmed,
      hasAccessibilityNeeds: guest.hasAccessibilityNeeds,
      relationshipToCouple: guest.relationshipToCouple,
      connections: []
    };
    
    // Add connections to additional guests
    guest.additionalGuests.forEach(subGuest => {
      this.graph.nodes[subGuest.id] = {
        id: subGuest.id,
        name: subGuest.name,
        side: guest.side, // Inherit side from primary guest
        familyId: guest.familyId,
        isVip: guest.isVip, // Inherit VIP status
        isConfirmed: guest.isConfirmed,
        hasAccessibilityNeeds: subGuest.accessibility,
        isPlusOne: true,
        relationshipToCouple: subGuest.relationship || `Guest of ${guest.relationshipToCouple}`,
        primaryGuestId: guest.id,
        connections: []
      };
      
      // Create strong edge between primary guest and their plus-one
      this.addEdge(guest.id, subGuest.id, {
        type: "family",
        relationship: subGuest.relationship,
        weight: 10 // Strongest connection - highest possible value
      });
    });
  });
}

createTierBasedConnections(tieredGuests, guestProfiles) {
  // Create a mapping of guest IDs to their profiles for easy lookup
  const guestMap = {};
  guestProfiles.forEach(guest => {
    guestMap[guest.id] = guest;
    
    // Also map additional guests
    guest.additionalGuests.forEach(subGuest => {
      guestMap[subGuest.id] = subGuest;
    });
  });
  
  // Process each tier to create strong connections within categories
  Object.entries(tieredGuests).forEach(([tierName, tier]) => {
    // For each category in the tier
    Object.entries(tier).forEach(([categoryName, guests]) => {
      // Skip empty categories
      if (guests.length <= 1) return;
      
      // Determine connection weight based on tier
      let connectionWeight;
      switch(tierName) {
        case 'tier1':
          connectionWeight = 9; // Very strong connections
          break;
        case 'tier2':
          connectionWeight = 7; // Strong connections
          break;
        case 'tier3':
          connectionWeight = 5; // Moderate connections
          break;
        case 'tier4':
          connectionWeight = 3; // Weak connections
          break;
        case 'special':
          connectionWeight = 6; // Special needs connections
          break;
        default:
          connectionWeight = 4;
      }
      
      // Create connections between all members of this category
      for (let i = 0; i < guests.length; i++) {
        for (let j = i + 1; j < guests.length; j++) {
          const guestA = guests[i];
          const guestB = guests[j];
          
          // Skip if already connected more strongly
          if (this.hasStrongerConnection(guestA.id, guestB.id, connectionWeight)) {
            continue;
          }
          
          // Create edge between these guests
          this.addEdge(guestA.id, guestB.id, {
            type: "tier",
            tier: tierName,
            category: categoryName,
            weight: connectionWeight
          });
        }
      }
    });
  });
}

createFamilyRelationships(guestProfiles) {
  // Group guests by family ID
  const familyGroups = {};
  
  // Collect guests into family groups
  guestProfiles.forEach(guest => {
    if (!familyGroups[guest.familyId]) {
      familyGroups[guest.familyId] = [];
    }
    
    familyGroups[guest.familyId].push(guest.id);
    
    // Also add additional guests to the family group
    guest.additionalGuests.forEach(subGuest => {
      familyGroups[guest.familyId].push(subGuest.id);
    });
  });
  
  // Create edges between all members of each family
  Object.values(familyGroups).forEach(family => {
    if (family.length > 1) {
      // Create edges between all family members
      for (let i = 0; i < family.length; i++) {
        for (let j = i + 1; j < family.length; j++) {
          // Use family relationship weight from config
          const familyWeight = this.config.familyRelationshipWeight || 9;
          
          // Skip if already connected more strongly
          if (this.hasStrongerConnection(family[i], family[j], familyWeight)) {
            continue;
          }
          
          this.addEdge(family[i], family[j], {
            type: "family",
            weight: familyWeight
          });
        }
      }
    }
  });
}

createSideRelationships(guestProfiles) {
  // Group guests by side (bride/groom)
  const sideGroups = {
    "Bride": [],
    "Groom": [],
    "Both": [],
    "General": []
  };
  
  // Collect guests by side
  guestProfiles.forEach(guest => {
    if (sideGroups[guest.side]) {
      sideGroups[guest.side].push(guest.id);
    } else {
      sideGroups["General"].push(guest.id);
    }
    
    // Also add additional guests to the appropriate side
    guest.additionalGuests.forEach(subGuest => {
      const side = subGuest.attire?.side || guest.side;
      if (sideGroups[side]) {
        sideGroups[side].push(subGuest.id);
      } else {
        sideGroups["General"].push(subGuest.id);
      }
    });
  });
  
  // Use side relationship weight from config
  const sideWeight = this.config.sideRelationshipWeight || 4;
  
  // Create moderate connections between people on the same side
  Object.entries(sideGroups).forEach(([side, members]) => {
    if (side !== "General" && members.length > 1) {
      // Create edges between all members of the same side
      for (let i = 0; i < members.length; i++) {
        for (let j = i + 1; j < members.length; j++) {
          // Skip if already connected more strongly
          if (this.hasStrongerConnection(members[i], members[j], sideWeight)) {
            continue;
          }
          
          this.addEdge(members[i], members[j], {
            type: "side",
            side: side,
            weight: sideWeight
          });
        }
      }
    }
  });
}

createAttireRelationships(guestProfiles) {
  // Group guests by attire type
  const attireGroups = {};
  
  // Collect guests by attire
  guestProfiles.forEach(guest => {
    if (guest.attire) {
      const attireId = guest.attire.id;
      if (!attireGroups[attireId]) {
        attireGroups[attireId] = [];
      }
      attireGroups[attireId].push(guest.id);
    }
    
    // Also add additional guests with attire
    guest.additionalGuests.forEach(subGuest => {
      if (subGuest.attire) {
        const attireId = subGuest.attire.id;
        if (!attireGroups[attireId]) {
          attireGroups[attireId] = [];
        }
        attireGroups[attireId].push(subGuest.id);
      }
    });
  });
  
  // Use attire matching weight from config
  const attireWeight = this.config.attireMatchingWeight || 3;
  
  // Create connections between people with matching attire
  Object.values(attireGroups).forEach(members => {
    if (members.length > 1) {
      // Create edges between all members with matching attire
      for (let i = 0; i < members.length; i++) {
        for (let j = i + 1; j < members.length; j++) {
          // Skip if already connected more strongly
          if (this.hasStrongerConnection(members[i], members[j], attireWeight)) {
            continue;
          }
          
          this.addEdge(members[i], members[j], {
            type: "attire",
            weight: attireWeight
          });
        }
      }
    }
  });
}

addEdge(nodeA, nodeB, attributes) {
  // Create an ID for the edge
  const edgeId = [nodeA, nodeB].sort().join("-");
  
  // Only add the edge if it doesn't exist or has a lower weight
  if (!this.graph.edges[edgeId] || this.graph.edges[edgeId].weight < attributes.weight) {
    this.graph.edges[edgeId] = {
      source: nodeA,
      target: nodeB,
      ...attributes
    };
    
    // Add connection references to both nodes
    if (this.graph.nodes[nodeA]) {
      this.graph.nodes[nodeA].connections.push(nodeB);
    }
    
    if (this.graph.nodes[nodeB]) {
      this.graph.nodes[nodeB].connections.push(nodeA);
    }
  }
}

hasStrongerConnection(nodeA, nodeB, threshold) {
  // Check if there is already a connection with a weight higher than threshold
  const edgeId = [nodeA, nodeB].sort().join("-");
  return this.graph.edges[edgeId] && this.graph.edges[edgeId].weight > threshold;
}
}

/**
* Group creator that forms groups based on relationship tiers
*/
class RelationshipGroupCreator {
constructor(config) {
  this.config = config;
}

createGroups(tieredGuests, relationshipNetwork) {
  // Create a unique ID for each group
  let groupIdCounter = 1;
  
  // Map to track which guests have been assigned to groups
  const assignedGuests = new Set();
  
  // Array to store all created groups
  const allGroups = [];
  
  // Process each tier in order of importance
  ['tier1', 'tier2', 'tier3', 'tier4', 'special'].forEach(tierName => {
    const tier = tieredGuests[tierName];
    
    // Process each category in the tier
    Object.entries(tier).forEach(([categoryName, guests]) => {
      // Skip empty categories
      if (guests.length === 0) return;
      
      // For special needs tier, we might need special handling
      if (tierName === 'special') {
        // Handle special needs categories
        this.handleSpecialNeedsCategory(
          categoryName, 
          guests, 
          assignedGuests, 
          allGroups, 
          groupIdCounter, 
          relationshipNetwork
        );
        
        // Update group counter
        groupIdCounter += guests.length;
        return;
      }
      
      // Group by family relationships first
      const familyGroups = this.groupByFamily(guests, assignedGuests);
      
      // Process each family group
      familyGroups.forEach(familyGroup => {
        // Create a new group
        const group = {
          id: `group-${groupIdCounter++}`,
          tier: tierName,
          category: categoryName,
          members: familyGroup.members.map(guest => guest.id),
          side: this.determinePredominantSide(familyGroup.members),
          hasAccessibilityNeeds: familyGroup.members.some(g => g.hasAccessibilityNeeds),
          isVip: familyGroup.members.some(g => g.isVip),
          familyIds: new Set(familyGroup.members.map(g => g.familyId).filter(Boolean)),
          totalMembers: familyGroup.members.length,
          guestProfiles: familyGroup.members
        };
        
        // Add to all groups
        allGroups.push(group);
        
        // Mark members as assigned
        familyGroup.members.forEach(guest => {
          assignedGuests.add(guest.id);
        });
      });
    });
  });
  
  // After initial grouping, check if we need to merge small groups
  let finalGroups = allGroups;
  
  // If configured, merge small groups into more optimally sized tables
  if (!this.config.prioritizeKeepingFamiliesTogether) {
    finalGroups = this.mergeSmallGroups(allGroups, relationshipNetwork);
  }
  
  // If configured, handle oversized groups
  if (this.config.allowSplittingFamilies) {
    finalGroups = this.splitOversizedGroups(finalGroups, relationshipNetwork);
  }
  
  // If configured, balance table sizes
  if (this.config.balanceTableSizes) {
    finalGroups = this.balanceGroupSizes(finalGroups);
  }
  
  return finalGroups;
}

groupByFamily(guests, assignedGuests) {
  // Group guests by family ID
  const familyGroups = {};
  
  // Collect all unassigned guests into their family groups
  guests.forEach(guest => {
    // Skip if already assigned to a group
    if (assignedGuests.has(guest.id)) return;
    
    const familyId = guest.familyId || 'unknown';
    
    if (!familyGroups[familyId]) {
      familyGroups[familyId] = {
        members: []
      };
    }
    
    familyGroups[familyId].members.push(guest);
    
    // Also add any additional guests (plus-ones) that belong to this guest
    if (guest.additionalGuests && guest.additionalGuests.length > 0) {
      guest.additionalGuests.forEach(subGuest => {
        if (!assignedGuests.has(subGuest.id)) {
          familyGroups[familyId].members.push(subGuest);
        }
      });
    }
  });
  
  // Convert the object to an array of groups
  return Object.values(familyGroups);
}

handleSpecialNeedsCategory(categoryName, guests, assignedGuests, allGroups, groupIdCounter, relationshipNetwork) {
  // Handle each special needs category differently
  switch(categoryName) {
    case 'accessibility':
      // For accessibility needs, we want to keep families together
      // but ensure they're at accessible tables
      this.handleAccessibilityNeeds(
        guests, 
        assignedGuests, 
        allGroups, 
        groupIdCounter
      );
      break;
      
    case 'elderly':
      // For elderly guests, similar to accessibility but with different table types
      this.handleElderlyNeeds(
        guests, 
        assignedGuests, 
        allGroups, 
        groupIdCounter
      );
      break;
      
    case 'children':
      // For children, we might want a separate children's table
      // or to keep them with their families
      this.handleChildrenNeeds(
        guests, 
        assignedGuests, 
        allGroups, 
        groupIdCounter
      );
      break;
      
    default:
      // For other special categories, use default handling
      const specialGroup = {
        id: `special-${categoryName}-${groupIdCounter}`,
        tier: 'special',
        category: categoryName,
        members: guests.map(g => g.id).filter(id => !assignedGuests.has(id)),
        side: this.determinePredominantSide(guests),
        hasAccessibilityNeeds: guests.some(g => g.hasAccessibilityNeeds),
        isVip: guests.some(g => g.isVip),
        familyIds: new Set(guests.map(g => g.familyId).filter(Boolean)),
        totalMembers: guests.length,
        guestProfiles: guests
      };
      
      if (specialGroup.members.length > 0) {
        allGroups.push(specialGroup);
        
        // Mark members as assigned
        specialGroup.members.forEach(id => {
          assignedGuests.add(id);
        });
      }
  }
}

handleAccessibilityNeeds(guests, assignedGuests, allGroups, groupIdCounter) {
  // Group by family first
  const familyGroups = this.groupByFamily(guests, assignedGuests);
  
  // Create a group for each family with accessibility needs
  familyGroups.forEach(familyGroup => {
    const group = {
      id: `access-group-${groupIdCounter++}`,
      tier: 'special',
      category: 'accessibility',
      members: familyGroup.members.map(g => g.id),
      side: this.determinePredominantSide(familyGroup.members),
      hasAccessibilityNeeds: true, // Always true for this category
      isVip: familyGroup.members.some(g => g.isVip),
      familyIds: new Set(familyGroup.members.map(g => g.familyId).filter(Boolean)),
      totalMembers: familyGroup.members.length,
      guestProfiles: familyGroup.members
    };
    
    if (group.members.length > 0) {
      allGroups.push(group);
      
      // Mark members as assigned
      group.members.forEach(id => {
        assignedGuests.add(id);
      });
    }
  });
}

handleElderlyNeeds(guests, assignedGuests, allGroups, groupIdCounter) {
  // Similar to accessibility but with different category
  const familyGroups = this.groupByFamily(guests, assignedGuests);
  
  familyGroups.forEach(familyGroup => {
    const group = {
      id: `elderly-group-${groupIdCounter++}`,
      tier: 'special',
      category: 'elderly',
      members: familyGroup.members.map(g => g.id),
      side: this.determinePredominantSide(familyGroup.members),
      hasAccessibilityNeeds: familyGroup.members.some(g => g.hasAccessibilityNeeds),
      isVip: familyGroup.members.some(g => g.isVip),
      familyIds: new Set(familyGroup.members.map(g => g.familyId).filter(Boolean)),
      totalMembers: familyGroup.members.length,
      guestProfiles: familyGroup.members
    };
    
    if (group.members.length > 0) {
      allGroups.push(group);
      
      // Mark members as assigned
      group.members.forEach(id => {
        assignedGuests.add(id);
      });
    }
  });
}

handleChildrenNeeds(guests, assignedGuests, allGroups, groupIdCounter) {
  // Decide whether to create a children's table or keep with parents
  if (this.config.createChildrenTable && guests.length >= this.config.minTableCapacity) {
    // Create a separate table for children
    const childrenGroup = {
      id: `children-table-${groupIdCounter++}`,
      tier: 'special',
      category: 'children',
      members: guests.map(g => g.id).filter(id => !assignedGuests.has(id)),
      side: 'Both', // Children table typically doesn't follow side rules
      hasAccessibilityNeeds: guests.some(g => g.hasAccessibilityNeeds),
      isVip: false, // Children table is not typically VIP
      familyIds: new Set(guests.map(g => g.familyId).filter(Boolean)),
      totalMembers: guests.filter(g => !assignedGuests.has(g.id)).length,
      guestProfiles: guests.filter(g => !assignedGuests.has(g.id))
    };
    
    if (childrenGroup.members.length > 0) {
      allGroups.push(childrenGroup);
      
      // Mark children as assigned
      childrenGroup.members.forEach(id => {
        assignedGuests.add(id);
      });
    }
  } else {
    // Keep children with their families - do nothing here as they'll be 
    // grouped with their families in the normal grouping process
  }
}

determinePredominantSide(guests) {
  // Count occurrences of each side
  const sideCounts = {
    'Bride': 0,
    'Groom': 0,
    'Both': 0,
    'General': 0
  };
  
  guests.forEach(guest => {
    const side = guest.side || 'General';
    sideCounts[side] = (sideCounts[side] || 0) + 1;
  });
  
  // Find the most common side
  let predominantSide = 'General';
  let maxCount = 0;
  
  Object.entries(sideCounts).forEach(([side, count]) => {
    if (count > maxCount) {
      maxCount = count;
      predominantSide = side;
    }
  });
  
  return predominantSide;
}

mergeSmallGroups(groups, relationshipNetwork) {
  // Sort groups by size (smallest first)
  groups.sort((a, b) => a.totalMembers - b.totalMembers);
  
  const mergedGroups = [];
  const processedGroups = new Set();
  
  // Process each small group
  groups.forEach((group, idx) => {
    // Skip if already processed
    if (processedGroups.has(idx)) return;
    
    // If group is too small, try to merge
    if (group.totalMembers < this.config.minTableCapacity) {
      // Find the best group to merge with
      let bestMatchIdx = -1;
      let bestMatchScore = -1;
      
      for (let i = 0; i < groups.length; i++) {
        // Skip if same group or already processed
        if (i === idx || processedGroups.has(i)) continue;
        
        const targetGroup = groups[i];
        
        // Skip if combined size would be too large
        if (group.totalMembers + targetGroup.totalMembers > this.config.maxTableCapacity) {
          continue;
        }
        
        // Calculate compatibility score
        const compatibilityScore = this.calculateGroupCompatibility(
          group, targetGroup, relationshipNetwork
        );
        
        if (compatibilityScore > bestMatchScore) {
          bestMatchScore = compatibilityScore;
          bestMatchIdx = i;
        }
      }
      
      // If found a good match, merge the groups
      if (bestMatchIdx >= 0 && bestMatchScore > 0) {
        const targetGroup = groups[bestMatchIdx];
        
        // Create merged group
        const mergedGroup = {
          id: `merged-${group.id}-${targetGroup.id}`,
          tier: this.determineMergedTier(group.tier, targetGroup.tier),
          category: 'merged',
          members: [...group.members, ...targetGroup.members],
          side: this.determineMergedSide(group.side, targetGroup.side),
          hasAccessibilityNeeds: group.hasAccessibilityNeeds || targetGroup.hasAccessibilityNeeds,
          isVip: group.isVip || targetGroup.isVip,
          familyIds: new Set([...group.familyIds, ...targetGroup.familyIds]),
          totalMembers: group.totalMembers + targetGroup.totalMembers,
          guestProfiles: [...group.guestProfiles, ...targetGroup.guestProfiles]
        };
        
        mergedGroups.push(mergedGroup);
        
        // Mark both groups as processed
        processedGroups.add(idx);
        processedGroups.add(bestMatchIdx);
      } else {
        // No good match, keep the group as is
        mergedGroups.push(group);
        processedGroups.add(idx);
      }
    } else {
      // Group is big enough, keep as is
      mergedGroups.push(group);
      processedGroups.add(idx);
    }
  });
  
  // Add any unprocessed groups
  groups.forEach((group, idx) => {
    if (!processedGroups.has(idx)) {
      mergedGroups.push(group);
    }
  });
  
  return mergedGroups;
}

calculateGroupCompatibility(groupA, groupB, relationshipNetwork) {
  // Check side compatibility based on configuration
  let sideCompatibility = 1;
  
  if (this.config.strictSideSeparation) {
    // With strict separation:
    // - Only groups from the same side can be merged
    // - "Both" side groups can merge with any side
    if (groupA.side !== groupB.side && 
        groupA.side !== "Both" && 
        groupB.side !== "Both") {
      return 0; // Completely incompatible sides with strict separation
    }
  } else {
    // With flexible separation, prefer same side but don't exclude different sides
    const sameSideBonus = this.config.sideSeparationPriority / 10;
    sideCompatibility = groupA.side === groupB.side ? 1 : (1 - sameSideBonus);
  }
  
  // Count tier compatibility
  const tierCompatibility = groupA.tier === groupB.tier ? 1 : 0.7;
  
  // Count existing connections between members
  let connectionCount = 0;
  let connectionStrength = 0;
  
  groupA.members.forEach(memberA => {
    groupB.members.forEach(memberB => {
      // Check relationship connections
      const edgeId = [memberA, memberB].sort().join("-");
      if (relationshipNetwork.edges[edgeId]) {
        connectionCount++;
        connectionStrength += relationshipNetwork.edges[edgeId].weight;
      }
    });
  });
  
  // Calculate average connection strength
  const totalPairs = groupA.members.length * groupB.members.length;
  const avgConnectionStrength = totalPairs > 0 ? connectionStrength / totalPairs : 0;
  
  // Return combined compatibility score
  return avgConnectionStrength * sideCompatibility * tierCompatibility;
}

determineMergedTier(tierA, tierB) {
  // Use the higher priority tier (lower number is higher priority)
  const tierOrder = {
    'tier1': 1,
    'tier2': 2,
    'tier3': 3,
    'tier4': 4,
    'special': 0 // Special has highest priority
  };
  
  return tierOrder[tierA] <= tierOrder[tierB] ? tierA : tierB;
}

determineMergedSide(sideA, sideB) {
  // Determine what side a merged group should be considered
  if (sideA === sideB) {
    return sideA;
  } else if (sideA === "Both") {
    return sideB; // "Both" takes the specific side if the other has one
  } else if (sideB === "Both") {
    return sideA; // "Both" takes the specific side if the other has one
  } else if (this.config.strictSideSeparation) {
    // With strict separation, this should never happen
    // But if it does, assign to the highest priority side
    return sideA === "Bride" ? sideA : sideB;
  } else {
    return "Mixed"; // A mix of bride and groom sides
  }
}

splitOversizedGroups(groups, relationshipNetwork) {
  const finalGroups = [];
  
  groups.forEach(group => {
    // If group is too large, split it
    if (group.totalMembers > this.config.maxTableCapacity) {
      // Use community detection to find natural splits
      const subgroups = this.findSubgroups(group, relationshipNetwork);
      finalGroups.push(...subgroups);
    } else {
      finalGroups.push(group);
    }
  });
  
  return finalGroups;
}

findSubgroups(group, relationshipNetwork) {
  // Implement community detection to split large groups
  // This is a simplified approach - in reality you might want a more sophisticated
  // community detection algorithm
  
  // Extract relevant edges for this group
  const relevantEdges = {};
  
  // Check all possible pairs within the group
  for (let i = 0; i < group.members.length; i++) {
    for (let j = i + 1; j < group.members.length; j++) {
      const edgeId = [group.members[i], group.members[j]].sort().join("-");
      
      if (relationshipNetwork.edges[edgeId]) {
        relevantEdges[edgeId] = relationshipNetwork.edges[edgeId].weight;
      }
    }
  }
  
  // Start with each node in its own community
  const communities = {};
  group.members.forEach(memberId => {
    communities[memberId] = [memberId];
  });
  
  // Iteratively merge communities
  let merging = true;
  while (merging && Object.keys(communities).length > 1) {
    merging = false;
    
    // Find the best pair of communities to merge
    let bestMerge = null;
    let bestScore = -1;
    
    const communityIds = Object.keys(communities);
    
    for (let i = 0; i < communityIds.length; i++) {
      for (let j = i + 1; j < communityIds.length; j++) {
        const commA = communities[communityIds[i]];
        const commB = communities[communityIds[j]];
        
        // Skip if merged community would be too large
        if (commA.length + commB.length > this.config.maxTableCapacity) continue;
        
        // Calculate connection strength between communities
        let score = 0;
        let pairs = 0;
        
        commA.forEach(memberA => {
          commB.forEach(memberB => {
            const edgeId = [memberA, memberB].sort().join("-");
            if (relevantEdges[edgeId]) {
              score += relevantEdges[edgeId];
            }
            pairs++;
          });
        });
        
        // Average connection strength
        score = pairs > 0 ? score / pairs : 0;
        
        if (score > bestScore) {
          bestScore = score;
          bestMerge = [communityIds[i], communityIds[j]];
        }
      }
    }
    
    // If we found communities to merge and score is above threshold
    if (bestMerge && bestScore > 0.3) {
      const [commIdA, commIdB] = bestMerge;
      
      // Merge communities
      communities[commIdA] = [...communities[commIdA], ...communities[commIdB]];
      delete communities[commIdB];
      
      merging = true;
    }
  }
  
  // Convert communities to subgroups
  const subgroups = Object.entries(communities).map(([_, members], idx) => {
    // Find guest profiles for these members
    const memberProfiles = group.guestProfiles.filter(guest => 
      members.includes(guest.id)
    );
    
    return {
      id: `${group.id}-split-${idx + 1}`,
      tier: group.tier,
      category: group.category,
      members: members,
      side: this.determinePredominantSide(memberProfiles),
      hasAccessibilityNeeds: memberProfiles.some(g => g.hasAccessibilityNeeds),
      isVip: memberProfiles.some(g => g.isVip),
      familyIds: new Set(memberProfiles.map(g => g.familyId).filter(Boolean)),
      totalMembers: members.length,
      guestProfiles: memberProfiles,
      splitFromGroup: group.id
    };
  });
  
  return subgroups;
}
/**
 * Balance group sizes by redistributing guests from large groups to small ones
 * @param {Array} groups - The groups to balance
 * @returns {Array} Balanced groups
 */
balanceGroupSizes(groups) {
    // Sort by size (largest first)
    const balancedGroups = [...groups].sort((a, b) => b.totalMembers - a.totalMembers);
    
    // Identify too-small groups
    const smallGroups = balancedGroups.filter(
      group => group.totalMembers < this.config.minTableCapacity
    );
    
    // Distribute members from large groups to small ones
    if (smallGroups.length > 0) {
      for (let i = 0; i < balancedGroups.length; i++) {
        const largeGroup = balancedGroups[i];
        
        // Skip if not large enough to donate members
        if (largeGroup.totalMembers <= this.config.standardTableCapacity) continue;
        
        // Identify members that could potentially be moved
        const movableMembers = this.identifyMovableMembers(largeGroup);
        
        // Try to move members to small groups
        for (const smallGroup of smallGroups) {
          // Skip if small group is now large enough
          if (smallGroup.totalMembers >= this.config.minTableCapacity) continue;
          
          // Calculate how many members are needed
          const neededMembers = this.config.minTableCapacity - smallGroup.totalMembers;
          
          // Find compatible members to move
          const compatibleMembers = this.findCompatibleMembers(
            movableMembers,
            smallGroup,
            neededMembers
          );
          
          // Move the members
          compatibleMembers.forEach(memberId => {
            // Remove from large group
            largeGroup.members = largeGroup.members.filter(id => id !== memberId);
            
            // Find and remove the profile
            const profileIndex = largeGroup.guestProfiles.findIndex(g => g.id === memberId);
            const profile = profileIndex >= 0 ? largeGroup.guestProfiles.splice(profileIndex, 1)[0] : null;
            
            // Add to small group
            smallGroup.members.push(memberId);
            if (profile) smallGroup.guestProfiles.push(profile);
            
            // Remove from movable members
            const idx = movableMembers.indexOf(memberId);
            if (idx >= 0) movableMembers.splice(idx, 1);
          });
          
          // Update group sizes
          largeGroup.totalMembers = largeGroup.members.length;
          smallGroup.totalMembers = smallGroup.members.length;
          
          // Stop if large group is now at or below standard capacity
          if (largeGroup.totalMembers <= this.config.standardTableCapacity) break;
        }
      }
    }
    
    return balancedGroups;
  }
  
  /**
   * Identify members that could be moved to other groups
   * @param {Object} group - The group to analyze
   * @returns {Array} List of movable member IDs
   */
  identifyMovableMembers(group) {
    // Identify members that could be moved to other groups
    // Focus on non-core family members and those with weaker connections
    
    // Calculate "centrality" of each member in the group
    const centrality = {};
    
    // Start with all members
    const potentialMovable = [...group.members];
    
    // Sort by "movability" (less central members are more movable)
    potentialMovable.sort((idA, idB) => {
      const profileA = group.guestProfiles.find(g => g.id === idA);
      const profileB = group.guestProfiles.find(g => g.id === idB);
      
      // Prefer keeping immediate family together
      if (profileA && profileB) {
        // VIPs and accessibility needs are harder to move
        if (profileA.isVip !== profileB.isVip) {
          return profileA.isVip ? 1 : -1; // Non-VIPs are more movable
        }
        
        if (profileA.hasAccessibilityNeeds !== profileB.hasAccessibilityNeeds) {
          return profileA.hasAccessibilityNeeds ? 1 : -1;
        }
        
        // Prefer keeping core relationships with the group
        const coreRelationships = ["Parent", "Sibling", "Child", "Spouse"];
        const aIsCore = profileA.relationshipToCouple && coreRelationships.includes(profileA.relationshipToCouple);
        const bIsCore = profileB.relationshipToCouple && coreRelationships.includes(profileB.relationshipToCouple);
        
        if (aIsCore !== bIsCore) {
          return aIsCore ? 1 : -1;
        }
      }
      
      // Default to random if no other criteria apply
      return Math.random() - 0.5;
    });
    
    // Take the most movable members up to a reasonable limit
    // Don't return more than half the group or it defeats the purpose of keeping groups together
    const maxMovable = Math.floor(group.totalMembers / 2);
    return potentialMovable.slice(0, maxMovable);
  }
  
  /**
   * Find members compatible with the target group
   * @param {Array} movableMembers - List of member IDs that could be moved
   * @param {Object} targetGroup - The group to move members to
   * @param {Number} count - How many members to move
   * @returns {Array} List of member IDs to move
   */
  findCompatibleMembers(movableMembers, targetGroup, count) {
    // Find members most compatible with the target group
    // In a real implementation, you'd score compatibility based on relationships, side, etc.
    
    // For this simplified version, just prioritize putting people with
    // the same side and attire into the target group
    
    // Score each movable member for compatibility
    const scoredMembers = movableMembers.map(memberId => {
      let score = 0;
      
      // Find this member's profile
      const profile = targetGroup.guestProfiles.find(g => g.id === memberId);
      
      if (profile) {
        // Check side match
        if (profile.side === targetGroup.side) {
          score += 3;
        } else if (profile.side === "Both" || targetGroup.side === "Both") {
          score += 2;
        }
        
        // Check for family relationship with target group
        if (profile.familyId && targetGroup.familyIds.has(profile.familyId)) {
          score += 5;
        }
        
        // Check for attire match (if applicable)
        if (profile.attire && targetGroup.members.some(id => {
          const targetMember = targetGroup.guestProfiles.find(g => g.id === id);
          return targetMember && targetMember.attire && 
                 targetMember.attire.id === profile.attire.id;
        })) {
          score += 2;
        }
      }
      
      return { memberId, score };
    });
    
    // Sort by score (highest first)
    scoredMembers.sort((a, b) => b.score - a.score);
    
    // Take the most compatible members up to the requested count
    return scoredMembers.slice(0, count).map(item => item.memberId);
  }