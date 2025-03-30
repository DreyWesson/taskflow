/**
 * Guest Group Creator
 * Creates logical groups of guests that should be seated together
 */

class GuestGroupCreator {
    /**
     * Constructor
     * @param {Object} config - Configuration options
     */
    constructor(config) {
      this.config = config;
    }
  
    /**
     * Create logical groups of guests
     * @param {Array} scoredGuests - Array of scored guest profiles
     * @param {Object} relationshipNetwork - The relationship graph
     * @returns {Array} Groups of guests
     */
    createGroups(scoredGuests, relationshipNetwork) {
      // Map of guest IDs to their profiles for easy lookup
      const guestMap = {};
      scoredGuests.forEach(guest => {
        guestMap[guest.id] = guest;
        
        // Also map additional guests
        guest.additionalGuests.forEach(subGuest => {
          guestMap[subGuest.id] = {
            ...subGuest,
            scores: guest.scores // Inherit scores from primary guest
          };
        });
      });
      
      // Step 1: Create initial groups based on family relationships
      let groups = this.createInitialFamilyGroups(scoredGuests, guestMap, relationshipNetwork);
      
      // Step 2: Merge small groups based on relationship strength
      groups = this.mergeSmallGroups(groups, relationshipNetwork);
      
      // Step 3: Split oversized groups if needed
      groups = this.splitOversizedGroups(groups, relationshipNetwork);
      
      // Step 4: Balance groups based on size constraints
      groups = this.balanceGroups(groups);
      
      return groups;
    }
  
    /**
     * Create initial groups based on family relationships
     * @param {Array} scoredGuests - Array of scored guest profiles
     * @param {Object} guestMap - Map of guest IDs to profiles
     * @param {Object} relationshipNetwork - The relationship graph
     * @returns {Array} Initial guest groups
     */
    createInitialFamilyGroups(scoredGuests, guestMap, relationshipNetwork) {
      // Map to track which guests have been assigned to groups
      const assignedGuests = new Set();
      const groups = [];
      
      // Process guests in order of priority (highest first)
      const sortedGuests = [...scoredGuests].sort((a, b) => 
        b.scores.totalScore - a.scores.totalScore
      );
      
      sortedGuests.forEach(primaryGuest => {
        // Skip if already assigned
        if (assignedGuests.has(primaryGuest.id)) {
          return;
        }
        
        // Start a new group with this guest
        const group = {
          id: `group-${groups.length + 1}`,
          members: [primaryGuest.id],
          side: primaryGuest.side,
          hasAccessibilityNeeds: primaryGuest.hasAccessibilityNeeds,
          isVip: primaryGuest.isVip,
          avgScore: primaryGuest.scores.totalScore,
          familyIds: new Set([primaryGuest.familyId]),
          relationshipToCouple: primaryGuest.relationshipToCouple
        };
        
        // Add this guest's additional guests to the group
        primaryGuest.additionalGuests.forEach(subGuest => {
          group.members.push(subGuest.id);
          assignedGuests.add(subGuest.id);
          
          // Update group properties
          group.hasAccessibilityNeeds = group.hasAccessibilityNeeds || subGuest.accessibility;
        });
        
        // Try to add family members
        this.addFamilyMembersToGroup(
          primaryGuest, 
          group, 
          assignedGuests, 
          guestMap, 
          relationshipNetwork
        );
        
        // Add the completed group
        groups.push(group);
        
        // Mark primary guest as assigned
        assignedGuests.add(primaryGuest.id);
      });
      
      // Calculate average scores and stats for each group
      groups.forEach(group => {
        group.avgScore = group.members.reduce((sum, memberId) => {
          const member = guestMap[memberId];
          return sum + (member.scores?.totalScore || 0);
        }, 0) / group.members.length;
        
        group.totalMembers = group.members.length;
      });
      
      return groups;
    }
  
    /**
     * Add family members to a group
     * @param {Object} primary - The primary guest
     * @param {Object} group - The group to add to
     * @param {Set} assignedGuests - Set of assigned guest IDs
     * @param {Object} guestMap - Map of guest IDs to profiles
     * @param {Object} relationshipNetwork - The relationship graph
     */
    addFamilyMembersToGroup(primary, group, assignedGuests, guestMap, relationshipNetwork) {
      // Get all connections from relationship network
      const node = relationshipNetwork.nodes[primary.id];
      if (!node) return;
      
      // Process each connection
      node.connections.forEach(connectedId => {
        // Skip if already assigned
        if (assignedGuests.has(connectedId)) {
          return;
        }
        
        const connectedGuest = guestMap[connectedId];
        if (!connectedGuest) return;
        
        // Check edge type and weight
        const edgeId = [primary.id, connectedId].sort().join("-");
        const edge = relationshipNetwork.edges[edgeId];
        
        // Add to group if it's a strong family connection
        if (edge && edge.type === "family" && edge.weight >= 7) {
          // Add to group
          group.members.push(connectedId);
          assignedGuests.add(connectedId);
          
          // Update group properties
          group.hasAccessibilityNeeds = group.hasAccessibilityNeeds || 
                                       connectedGuest.hasAccessibilityNeeds || 
                                       connectedGuest.accessibility;
          group.isVip = group.isVip || connectedGuest.isVip;
          
          if (connectedGuest.familyId) {
            group.familyIds.add(connectedGuest.familyId);
          }
          
          // Recursively add their +1s if they have them
          if (connectedGuest.additionalGuests) {
            connectedGuest.additionalGuests.forEach(subGuest => {
              if (!assignedGuests.has(subGuest.id)) {
                group.members.push(subGuest.id);
                assignedGuests.add(subGuest.id);
                
                // Update group properties
                group.hasAccessibilityNeeds = group.hasAccessibilityNeeds || subGuest.accessibility;
              }
            });
          }
        }
      });
    }
  
    /**
     * Merge small groups based on relationship strength
     * @param {Array} groups - Array of guest groups
     * @param {Object} relationshipNetwork - The relationship graph
     * @returns {Array} Merged guest groups
     */
    mergeSmallGroups(groups, relationshipNetwork) {
      // Don't merge if prioritizing family integrity
      if (this.config.prioritizeKeepingFamiliesTogether) {
        return groups;
      }
      
      // Sort groups by size (smallest first)
      groups.sort((a, b) => a.members.length - b.members.length);
      
      const mergedGroups = [];
      const processedGroups = new Set();
      
      // Process each small group
      groups.forEach((group, idx) => {
        // Skip if already processed
        if (processedGroups.has(idx)) {
          return;
        }
        
        // If group is too small, try to merge
        if (group.members.length < this.config.minTableCapacity) {
          // Find the best group to merge with
          let bestMatchIdx = -1;
          let bestMatchScore = -1;
          
          for (let i = 0; i < groups.length; i++) {
            // Skip if same group or already processed
            if (i === idx || processedGroups.has(i)) {
              continue;
            }
            
            const targetGroup = groups[i];
            
            // Skip if combined size would be too large
            if (group.members.length + targetGroup.members.length > this.config.maxTableCapacity) {
              continue;
            }
            
            // Calculate compatibility score
            const compatibilityScore = this.calculateGroupCompatibility(
              group, 
              targetGroup,
              relationshipNetwork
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
              members: [...group.members, ...targetGroup.members],
              side: this.determineMergedSide(group.side, targetGroup.side),
              hasAccessibilityNeeds: group.hasAccessibilityNeeds || targetGroup.hasAccessibilityNeeds,
              isVip: group.isVip || targetGroup.isVip,
              avgScore: (group.avgScore * group.members.length + 
                        targetGroup.avgScore * targetGroup.members.length) / 
                        (group.members.length + targetGroup.members.length),
              familyIds: new Set([...group.familyIds, ...targetGroup.familyIds]),
              totalMembers: group.members.length + targetGroup.members.length
            };
            
            mergedGroups.push(mergedGroup);
            
            // Mark both groups as processed
            processedGroups.add(idx);
            processedGroups.add(bestMatchIdx);
          } else {
            // No good match, keep the group as is
            mergedGroups.push({ ...group });
            processedGroups.add(idx);
          }
        } else {
          // Group is big enough, keep as is
          mergedGroups.push({ ...group });
          processedGroups.add(idx);
        }
      });
      
      // Add any unprocessed groups
      groups.forEach((group, idx) => {
        if (!processedGroups.has(idx)) {
          mergedGroups.push({ ...group });
        }
      });
      
      return mergedGroups;
    }
  
    // /**
    //  * Calculate compatibility between two groups
    //  * @param {Object} groupA - First group
    //  * @param {Object} groupB - Second group
    //  * @param {Object} relationshipNetwork - The relationship graph
    //  * @returns {number} Compatibility score
    //  */
    // calculateGroupCompatibility(groupA, groupB, relationshipNetwork) {
    //   // Calculate how compatible two groups are for merging
      
    //   // Check side compatibility
    //   const sideCompatibility = this.config.strictSideSeparation && 
    //                            groupA.side !== groupB.side ? 0 : 1;
      
    //   if (sideCompatibility === 0) {
    //     return 0; // Incompatible sides
    //   }
      
    //   // Count existing connections between members
    //   let connectionCount = 0;
      
    //   groupA.members.forEach(memberA => {
    //     groupB.members.forEach(memberB => {
    //       const edgeId = [memberA, memberB].sort().join("-");
    //       if (relationshipNetwork.edges[edgeId]) {
    //         connectionCount += relationshipNetwork.edges[edgeId].weight;
    //       }
    //     });
    //   });
      
    //   // Calculate overall compatibility score
    //   const avgConnectionStrength = connectionCount / (groupA.members.length * groupB.members.length);
      
    //   return avgConnectionStrength * sideCompatibility;
    // }
  
    // /**
    //  * Determine the side of a merged group
    //  * @param {string} sideA - Side of the first group
    //  * @param {string} sideB - Side of the second group
    //  * @returns {string} Merged side
    //  */
    // determineMergedSide(sideA, sideB) {
    //   // Determine what side a merged group should be considered
    //   if (sideA === sideB) {
    //     return sideA;
    //   } else if (sideA === "Both" || sideB === "Both") {
    //     return "Both";
    //   } else {
    //     return "Mixed"; // A mix of bride and groom sides
    //   }
    // }

/**
 * Calculate compatibility between two groups
 * @param {Object} groupA - First group
 * @param {Object} groupB - Second group
 * @param {Object} relationshipNetwork - The relationship graph
 * @returns {number} Compatibility score
 */
// calculateGroupCompatibility(groupA, groupB, relationshipNetwork) {
//     // Calculate how compatible two groups are for merging
    
//     // Check side compatibility - this is the key change for strict side separation
//     let sideCompatibility = 1;
    
//     if (this.config.strictSideSeparation) {
//       // With strict separation:
//       // - Only groups from the same side can be merged
//       // - "Both" side groups can merge with any side
//       if (groupA.side !== groupB.side && 
//           groupA.side !== "Both" && 
//           groupB.side !== "Both") {
//         return 0; // Completely incompatible sides with strict separation
//       }
//     } else {
//       // With flexible separation, we prefer same side but don't exclude different sides
//       sideCompatibility = groupA.side === groupB.side ? 1 : 0.5;
//     }
    
//     // Count existing connections between members
//     let connectionCount = 0;
    
//     groupA.members.forEach(memberA => {
//       groupB.members.forEach(memberB => {
//         const edgeId = [memberA, memberB].sort().join("-");
//         if (relationshipNetwork.edges[edgeId]) {
//           connectionCount += relationshipNetwork.edges[edgeId].weight;
//         }
//       });
//     });
    
//     // Calculate overall compatibility score
//     const avgConnectionStrength = connectionCount / (groupA.members.length * groupB.members.length);
    
//     return avgConnectionStrength * sideCompatibility;
//   }

/**
 * Calculate compatibility between two groups
 * @param {Object} groupA - First group
 * @param {Object} groupB - Second group
 * @param {Object} relationshipNetwork - The relationship graph
 * @returns {number} Compatibility score
 */
calculateGroupCompatibility(groupA, groupB, relationshipNetwork) {
    // Calculate how compatible two groups are for merging
    
    // Check side compatibility - this is the key change for strict side separation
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
      // With flexible separation, we prefer same side but don't exclude different sides
      // Use sideSeparationPriority from config to determine weight
      const sameSideBonus = this.config.sideSeparationPriority / 10;
      sideCompatibility = groupA.side === groupB.side ? 1 : (1 - sameSideBonus);
    }
    
    // Count existing connections between members
    let connectionCount = 0;
    let attireMatches = 0;
    let totalAttireComparisons = 0;
    
    // Create lookup map for quick access to guest profiles
    const guestMap = {};
    this.scoredGuests.forEach(guest => {
      guestMap[guest.id] = guest;
      guest.additionalGuests.forEach(subGuest => {
        guestMap[subGuest.id] = subGuest;
      });
    });
    
    groupA.members.forEach(memberA => {
      groupB.members.forEach(memberB => {
        // Check relationship connections
        const edgeId = [memberA, memberB].sort().join("-");
        if (relationshipNetwork.edges[edgeId]) {
          connectionCount += relationshipNetwork.edges[edgeId].weight;
        }
        
        // Check attire matches if config prioritizes it
        if (this.config.attireMatchingPriority > 0) {
          const guestA = guestMap[memberA];
          const guestB = guestMap[memberB];
          
          if (guestA && guestB && guestA.attire && guestB.attire) {
            totalAttireComparisons++;
            if (guestA.attire.id === guestB.attire.id) {
              attireMatches++;
            }
          }
        }
      });
    });
    
    // Calculate average connection strength
    const totalPairs = groupA.members.length * groupB.members.length;
    const avgConnectionStrength = totalPairs > 0 ? connectionCount / totalPairs : 0;
    
    // Calculate attire matching bonus based on config priority
    let attireBonus = 0;
    if (totalAttireComparisons > 0 && this.config.attireMatchingPriority > 0) {
      const attireMatchRate = attireMatches / totalAttireComparisons;
      attireBonus = attireMatchRate * (this.config.attireMatchingPriority / 10);
    }
    
    // Return combined compatibility score
    return (avgConnectionStrength * sideCompatibility) + attireBonus;
  }
  
  /**
   * Determine the side of a merged group
   * @param {string} sideA - Side of the first group
   * @param {string} sideB - Side of the second group
   * @returns {string} Merged side
   */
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
  
    /**
     * Split oversized groups
     * @param {Array} groups - Array of guest groups
     * @param {Object} relationshipNetwork - The relationship graph
     * @returns {Array} Split guest groups
     */
    splitOversizedGroups(groups, relationshipNetwork) {
      // Check if splitting families is allowed
      if (!this.config.allowSplittingFamilies) {
        return groups;
      }
      
      const finalGroups = [];
      
      groups.forEach(group => {
        // If group is too large, split it
        if (group.members.length > this.config.maxTableCapacity) {
          // Use community detection to find natural splits
          const subgroups = this.findSubgroups(group, relationshipNetwork);
          finalGroups.push(...subgroups);
        } else {
          finalGroups.push(group);
        }
      });
      
      return finalGroups;
    }
  
    /**
     * Find subgroups within a large group
     * @param {Object} group - The group to split
     * @param {Object} relationshipNetwork - The relationship graph
     * @returns {Array} Subgroups
     */
    findSubgroups(group, relationshipNetwork) {
      // Extract subgraph of just this group's members
      const subgraph = {
        nodes: {},
        edges: {}
      };
      
      // Add nodes
      group.members.forEach(memberId => {
        if (relationshipNetwork.nodes[memberId]) {
          subgraph.nodes[memberId] = { ...relationshipNetwork.nodes[memberId] };
        }
      });
      
      // Add edges within this group
      group.members.forEach(memberA => {
        group.members.forEach(memberB => {
          if (memberA !== memberB) {
            const edgeId = [memberA, memberB].sort().join("-");
            if (relationshipNetwork.edges[edgeId]) {
              subgraph.edges[edgeId] = { ...relationshipNetwork.edges[edgeId] };
            }
          }
        });
      });
      
      // Use a simplified community detection approach (greedy modularity maximization)
      const communities = this.detectCommunities(subgraph, group.members);
      
      // Convert communities into new groups
      const subgroups = communities.map((community, idx) => {
        // Calculate new group properties
        const isVip = community.some(memberId => 
          relationshipNetwork.nodes[memberId]?.isVip
        );
        
        const hasAccessibilityNeeds = community.some(memberId => 
          relationshipNetwork.nodes[memberId]?.hasAccessibilityNeeds
        );
        
        // Determine side for the subgroup
        const sides = community.map(memberId => 
          relationshipNetwork.nodes[memberId]?.side
        ).filter(Boolean);
        
        const side = this.determinePredominantSide(sides);
        
        // Create the new group
        return {
          id: `${group.id}-split-${idx + 1}`,
          members: community,
          side,
          hasAccessibilityNeeds,
          isVip,
          avgScore: group.avgScore, // Inherit average score
          familyIds: new Set([...group.familyIds]), // Inherit family IDs
          totalMembers: community.length,
          splitFromGroup: group.id
        };
      });
      
      return subgroups;
    }
  
    /**
     * Detect communities within a graph
     * @param {Object} graph - The graph
     * @param {Array} members - Member IDs
     * @returns {Array} Communities
     */
    detectCommunities(graph, members) {
      // Simplified greedy modularity-based community detection
      // Start with each node in its own community
      const communities = {};
      members.forEach(memberId => {
        if (graph.nodes[memberId]) {
          communities[memberId] = [memberId];
        }
      });
      
      // Iteratively merge communities based on connection strength
      let merged = true;
      while (merged && Object.keys(communities).length > 1) {
        merged = false;
        
        // Find the best merge candidates
        let bestMerge = null;
        let bestMergeScore = -1;
        
        const communityIds = Object.keys(communities);
        
        for (let i = 0; i < communityIds.length; i++) {
          for (let j = i + 1; j < communityIds.length; j++) {
            const communityA = communities[communityIds[i]];
            const communityB = communities[communityIds[j]];
            
            // Skip if merged community would be too large
            if (communityA.length + communityB.length > this.config.maxTableCapacity) {
              continue;
            }
            
            // Calculate connection strength between communities
            let connectionStrength = 0;
            
            communityA.forEach(memberA => {
              communityB.forEach(memberB => {
                const edgeId = [memberA, memberB].sort().join("-");
                if (graph.edges[edgeId]) {
                  connectionStrength += graph.edges[edgeId].weight;
                }
              });
            });
            
            // Normalize by community sizes
            const score = connectionStrength / (communityA.length * communityB.length);
            
            if (score > bestMergeScore) {
              bestMergeScore = score;
              bestMerge = [communityIds[i], communityIds[j]];
            }
          }
        }
        
        // Merge the best candidates if found
        if (bestMerge && bestMergeScore > 0.3) { // Threshold for merging
          const [communityA, communityB] = bestMerge;
          
          // Create merged community
          communities[communityA] = [
            ...communities[communityA],
            ...communities[communityB]
          ];
          
          // Remove the merged community
          delete communities[communityB];
          
          merged = true;
        }
      }
      
      return Object.values(communities);
    }
  
    /**
     * Determine the predominant side in a group
     * @param {Array} sides - Array of sides
     * @returns {string} Predominant side
     */
    determinePredominantSide(sides) {
      // Count occurrences of each side
      const counts = sides.reduce((acc, side) => {
        acc[side] = (acc[side] || 0) + 1;
        return acc;
      }, {});
      
      // Find the most common side
      let predominantSide = "General";
      let maxCount = 0;
      
      Object.entries(counts).forEach(([side, count]) => {
        if (count > maxCount) {
          maxCount = count;
          predominantSide = side;
        }
      });
      
      return predominantSide;
    }
    
    /**
     * Balance group sizes
     * @param {Array} groups - Array of guest groups
     * @returns {Array} Balanced guest groups
     */
    balanceGroups(groups) {
      // Balance group sizes if needed
      if (!this.config.balanceTableSizes) {
        return groups;
      }
      
      const balancedGroups = [...groups];
      
      // Sort by size (largest first)
      balancedGroups.sort((a, b) => b.members.length - a.members.length);
      
      // Identify too-small groups
      const smallGroups = balancedGroups.filter(
        group => group.members.length < this.config.minTableCapacity
      );
      
      // Distribute members from large groups to small ones if possible
      if (smallGroups.length > 0) {
        for (let i = 0; i < balancedGroups.length; i++) {
          const largeGroup = balancedGroups[i];
          
          // Skip if not large enough to donate members
          if (largeGroup.members.length <= this.config.standardTableCapacity) {
            continue;
          }
          
          // Identify members that could potentially be moved
          // (prefer members without strong family ties to the group)
          const movableMembers = this.identifyMovableMembers(largeGroup);
          
          // Try to move members to small groups
          for (const smallGroup of smallGroups) {
            // Skip if small group is now large enough
            if (smallGroup.members.length >= this.config.minTableCapacity) {
              continue;
            }
            
            // Calculate how many members are needed
            const neededMembers = this.config.minTableCapacity - smallGroup.members.length;
            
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
              
              // Add to small group
              smallGroup.members.push(memberId);
              
              // Remove from movable members
              movableMembers.splice(movableMembers.indexOf(memberId), 1);
            });
            
            // Update group sizes
            largeGroup.totalMembers = largeGroup.members.length;
            smallGroup.totalMembers = smallGroup.members.length;
            
            // Stop if large group is now at or below standard capacity
            if (largeGroup.members.length <= this.config.standardTableCapacity) {
              break;
            }
          }
        }
      }
      
      return balancedGroups;
    }
  
    /**
     * Identify members that could be moved to other groups
     * @param {Object} group - The group
     * @returns {Array} Movable member IDs
     */
    identifyMovableMembers(group) {
      // Identify members that could be moved to other groups
      // (prefer non-family members or those with weaker connections)
      
      // For this simplified implementation, just return a copy of all members
      // In a real implementation, you'd analyze the connection strengths and family ties
      return [...group.members];
    }
  
    /**
     * Find compatible members to move to another group
     * @param {Array} movableMembers - Movable member IDs
     * @param {Object} targetGroup - The target group
     * @param {number} count - Number of members to find
     * @returns {Array} Compatible member IDs
     */
    findCompatibleMembers(movableMembers, targetGroup, count) {
      // In a real implementation, you'd find members most compatible with the target group
      // For this simplified version, just take the first n members
      return movableMembers.slice(0, count);
    }
  }
  
  export default  GuestGroupCreator;