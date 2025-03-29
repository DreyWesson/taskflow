// // // // // /**
// // // // //  * Nigerian Wedding Intelligent Seating Algorithm
// // // // //  * A modular system that creates optimal seating arrangements for wedding guests
// // // // //  * based on relationships, preferences, and custom configuration parameters.
// // // // //  */

// // // // // // Main orchestrator class
// // // // // class SeatingArrangementSystem {
// // // // //     constructor(guestsData, attireCategories, tableTypes, config) {
// // // // //       this.guestsData = guestsData;
// // // // //       this.attireCategories = attireCategories;
// // // // //       this.tableTypes = tableTypes;
// // // // //       this.config = config;
      
// // // // //       // Initialize processors
// // // // //       this.guestAnalyzer = new GuestAnalyzer(attireCategories);
// // // // //       this.relationshipGraph = new RelationshipGraph();
// // // // //       this.guestScorer = new GuestScorer(config);
// // // // //       this.groupCreator = new GuestGroupCreator(config);
// // // // //       this.tableAssigner = new TableAssigner(tableTypes, config);
// // // // //     }
  
// // // // //     generateSeatingPlan() {
// // // // //       // Step 1: Analyze all guests and create enhanced profiles
// // // // //       const guestProfiles = this.guestsData.map(guest => 
// // // // //         this.guestAnalyzer.createGuestProfile(guest)
// // // // //       );
  
// // // // //       // Step 2: Create relationship network
// // // // //       const relationshipNetwork = this.relationshipGraph.buildNetwork(guestProfiles);
  
// // // // //       // Step 3: Score guests based on various criteria
// // // // //       const scoredGuests = this.guestScorer.scoreGuests(guestProfiles, relationshipNetwork);
  
// // // // //       // Step 4: Create logical groups of guests
// // // // //       const guestGroups = this.groupCreator.createGroups(scoredGuests, relationshipNetwork);
  
// // // // //       // Step 5: Assign groups to appropriate tables
// // // // //       const seatingPlan = this.tableAssigner.assignTables(guestGroups, scoredGuests);
  
// // // // //       return {
// // // // //         seatingPlan,
// // // // //         stats: this.generateStats(seatingPlan),
// // // // //         guests: scoredGuests
// // // // //       };
// // // // //     }
  
// // // // //     generateStats(seatingPlan) {
// // // // //       // Calculate statistics about the seating plan
// // // // //       const totalTables = seatingPlan.tables.length;
// // // // //       const totalGuests = seatingPlan.tables.reduce((sum, table) => sum + table.guests.length, 0);
      
// // // // //       return {
// // // // //         totalTables,
// // // // //         totalGuests,
// // // // //         tablesByType: this.countTablesByType(seatingPlan.tables),
// // // // //         averageTableSize: totalGuests / totalTables
// // // // //       };
// // // // //     }
  
// // // // //     countTablesByType(tables) {
// // // // //       return tables.reduce((counts, table) => {
// // // // //         counts[table.type] = (counts[table.type] || 0) + 1;
// // // // //         return counts;
// // // // //       }, {});
// // // // //     }
// // // // //   }
  
// // // // //   /**
// // // // //    * Responsible for analyzing guest data and creating enriched profiles
// // // // //    * with additional metadata needed for the seating algorithm
// // // // //    */
// // // // //   class GuestAnalyzer {
// // // // //     constructor(attireCategories) {
// // // // //       this.attireCategories = attireCategories;
// // // // //     }
  
// // // // //     createGuestProfile(guest) {
// // // // //       // Extract base info
// // // // //       const profile = {
// // // // //         id: guest.id,
// // // // //         name: `${guest.name} ${guest.surname}`,
// // // // //         firstName: guest.name,
// // // // //         lastName: guest.surname,
// // // // //         email: guest.email,
// // // // //         phone: guest.phone,
        
// // // // //         // Side and relationship info
// // // // //         side: guest.connections.side,
// // // // //         relationshipToCouple: guest.connections.relationshipToCouple,
        
// // // // //         // RSVP status and participating events
// // // // //         rsvpStatus: guest.eventParticipation.rsvpStatus,
// // // // //         events: guest.eventParticipation.events,
        
// // // // //         // Special requirements
// // // // //         dietary: guest.specialRequirements.dietary,
// // // // //         accessibility: guest.specialRequirements.accessibility,
// // // // //         preferredFood: guest.specialRequirements.preferredFood,
// // // // //         notes: guest.specialRequirements.notes,
        
// // // // //         // Additional calculation fields
// // // // //         isVip: this.determineVipStatus(guest),
// // // // //         isConfirmed: guest.eventParticipation.rsvpStatus === "Confirmed",
// // // // //         hasAccessibilityNeeds: guest.specialRequirements.accessibility,
        
// // // // //         // Attire info 
// // // // //         attire: this.extractAttireInfo(guest.attireSelections),
        
// // // // //         // Calculate family group
// // // // //         familyId: this.determineFamilyId(guest),
        
// // // // //         // Process additional guests
// // // // //         additionalGuests: this.processAdditionalGuests(guest.additionalGuests, guest.id),
        
// // // // //         // Original data reference for any other needed info
// // // // //         originalData: guest
// // // // //       };
      
// // // // //       return profile;
// // // // //     }
  
// // // // //     determineVipStatus(guest) {
// // // // //       // Determine VIP status based on relationship, contributions, etc.
// // // // //       const vipRelationships = ["Grandparent", "Parent", "Sibling", "Uncle", "Aunt"];
      
// // // // //       // Check relationship
// // // // //       if (vipRelationships.includes(guest.connections.relationshipToCouple)) {
// // // // //         return true;
// // // // //       }
      
// // // // //       // Check financial contribution (if over 100,000 is VIP)
// // // // //       const totalContribution = guest.contributions.monetary.reduce((sum, contrib) => sum + contrib.amount, 0);
// // // // //       if (totalContribution > 100000) {
// // // // //         return true;
// // // // //       }
      
// // // // //       return false;
// // // // //     }
  
// // // // //     extractAttireInfo(attireSelections) {
// // // // //       if (!attireSelections || attireSelections.length === 0) {
// // // // //         return null;
// // // // //       }
      
// // // // //       // Extract the primary attire info
// // // // //       const primaryAttire = attireSelections[0];
      
// // // // //       // Map attire selection to category
// // // // //       const attireCategory = this.attireCategories.find(
// // // // //         category => category.id === primaryAttire.attireId
// // // // //       );
      
// // // // //       return {
// // // // //         id: primaryAttire.attireId,
// // // // //         type: primaryAttire.attireType,
// // // // //         category: attireCategory ? attireCategory.name : null,
// // // // //         side: this.determineAttireSide(primaryAttire.attireType),
// // // // //         ordered: primaryAttire.ordered
// // // // //       };
// // // // //     }
  
// // // // //     determineAttireSide(attireType) {
// // // // //       if (!attireType) return null;
      
// // // // //       if (attireType.includes("Bride's Side")) {
// // // // //         return "Bride";
// // // // //       } else if (attireType.includes("Groom's Side")) {
// // // // //         return "Groom";
// // // // //       } else if (attireType.includes("Bridesmaid")) {
// // // // //         return "Bride";
// // // // //       } else if (attireType.includes("Groomsmen")) {
// // // // //         return "Groom";
// // // // //       } else {
// // // // //         return "General";
// // // // //       }
// // // // //     }
  
// // // // //     determineFamilyId(guest) {
// // // // //       // Create a family ID based on surname and side
// // // // //       return `${guest.surname.toLowerCase()}-${guest.connections.side.toLowerCase()}`;
// // // // //     }
  
// // // // //     processAdditionalGuests(additionalGuests, primaryGuestId) {
// // // // //       if (!additionalGuests || additionalGuests.length === 0) {
// // // // //         return [];
// // // // //       }
      
// // // // //       return additionalGuests.map(subGuest => ({
// // // // //         id: subGuest.id,
// // // // //         name: `${subGuest.name} ${subGuest.surname}`,
// // // // //         firstName: subGuest.name,
// // // // //         lastName: subGuest.surname,
// // // // //         relationship: subGuest.relationship,
// // // // //         primaryGuestId: primaryGuestId,
        
// // // // //         // Event participation
// // // // //         events: subGuest.events,
        
// // // // //         // Special requirements
// // // // //         dietary: subGuest.dietary || [],
// // // // //         accessibility: subGuest.accessibility,
// // // // //         preferredFood: subGuest.preferredFood || [],
// // // // //         notes: subGuest.notes,
        
// // // // //         // Attire info
// // // // //         attire: subGuest.attireSelected ? {
// // // // //           type: subGuest.attireType,
// // // // //           id: subGuest.attireCategoryId,
// // // // //           side: this.determineAttireSide(subGuest.attireType)
// // // // //         } : null
// // // // //       }));
// // // // //     }
// // // // //   }
  
// // // // //   /**
// // // // //    * Responsible for building a relationship graph between guests
// // // // //    * to understand connections and groups
// // // // //    */
// // // // //   class RelationshipGraph {
// // // // //     constructor() {
// // // // //       this.graph = {
// // // // //         nodes: {},
// // // // //         edges: {}
// // // // //       };
// // // // //     }
  
// // // // //     buildNetwork(guestProfiles) {
// // // // //       // Initialize graph with all guests as nodes
// // // // //       this.initializeNodes(guestProfiles);
      
// // // // //       // Create family relationships
// // // // //       this.createFamilyRelationships(guestProfiles);
      
// // // // //       // Create side-based relationships (bride/groom side)
// // // // //       this.createSideRelationships(guestProfiles);
      
// // // // //       // Create attire-based relationships
// // // // //       this.createAttireRelationships(guestProfiles);
      
// // // // //       return this.graph;
// // // // //     }
  
// // // // //     initializeNodes(guestProfiles) {
// // // // //       // Create a node for each primary guest
// // // // //       guestProfiles.forEach(guest => {
// // // // //         this.graph.nodes[guest.id] = {
// // // // //           id: guest.id,
// // // // //           name: guest.name,
// // // // //           side: guest.side,
// // // // //           familyId: guest.familyId,
// // // // //           isVip: guest.isVip,
// // // // //           isConfirmed: guest.isConfirmed,
// // // // //           hasAccessibilityNeeds: guest.hasAccessibilityNeeds,
// // // // //           connections: []
// // // // //         };
        
// // // // //         // Add connections to additional guests
// // // // //         guest.additionalGuests.forEach(subGuest => {
// // // // //           this.graph.nodes[subGuest.id] = {
// // // // //             id: subGuest.id,
// // // // //             name: subGuest.name,
// // // // //             side: guest.side, // Inherit side from primary guest
// // // // //             familyId: guest.familyId,
// // // // //             isVip: guest.isVip, // Inherit VIP status
// // // // //             isConfirmed: guest.isConfirmed,
// // // // //             hasAccessibilityNeeds: subGuest.accessibility,
// // // // //             isPlusOne: true,
// // // // //             primaryGuestId: guest.id,
// // // // //             connections: []
// // // // //           };
          
// // // // //           // Create strong edge between primary guest and their plus-one
// // // // //           this.addEdge(guest.id, subGuest.id, {
// // // // //             type: "family",
// // // // //             relationship: subGuest.relationship,
// // // // //             weight: 10 // Strong connection
// // // // //           });
// // // // //         });
// // // // //       });
// // // // //     }
  
// // // // //     createFamilyRelationships(guestProfiles) {
// // // // //       // Group guests by family ID
// // // // //       const familyGroups = {};
      
// // // // //       // Collect guests into family groups
// // // // //       guestProfiles.forEach(guest => {
// // // // //         if (!familyGroups[guest.familyId]) {
// // // // //           familyGroups[guest.familyId] = [];
// // // // //         }
        
// // // // //         familyGroups[guest.familyId].push(guest.id);
        
// // // // //         // Also add additional guests to the family group
// // // // //         guest.additionalGuests.forEach(subGuest => {
// // // // //           familyGroups[guest.familyId].push(subGuest.id);
// // // // //         });
// // // // //       });
      
// // // // //       // Create edges between all members of each family
// // // // //       Object.values(familyGroups).forEach(family => {
// // // // //         if (family.length > 1) {
// // // // //           // Create edges between all family members
// // // // //           for (let i = 0; i < family.length; i++) {
// // // // //             for (let j = i + 1; j < family.length; j++) {
// // // // //               this.addEdge(family[i], family[j], {
// // // // //                 type: "family",
// // // // //                 weight: 9 // Strong family connection
// // // // //               });
// // // // //             }
// // // // //           }
// // // // //         }
// // // // //       });
// // // // //     }
  
// // // // //     createSideRelationships(guestProfiles) {
// // // // //       // Group guests by side (bride/groom)
// // // // //       const sideGroups = {
// // // // //         "Bride": [],
// // // // //         "Groom": [],
// // // // //         "Both": [],
// // // // //         "General": []
// // // // //       };
      
// // // // //       // Collect guests by side
// // // // //       guestProfiles.forEach(guest => {
// // // // //         if (sideGroups[guest.side]) {
// // // // //           sideGroups[guest.side].push(guest.id);
// // // // //         } else {
// // // // //           sideGroups["General"].push(guest.id);
// // // // //         }
        
// // // // //         // Also add additional guests to the appropriate side
// // // // //         guest.additionalGuests.forEach(subGuest => {
// // // // //           const side = subGuest.attire?.side || guest.side;
// // // // //           if (sideGroups[side]) {
// // // // //             sideGroups[side].push(subGuest.id);
// // // // //           } else {
// // // // //             sideGroups["General"].push(subGuest.id);
// // // // //           }
// // // // //         });
// // // // //       });
      
// // // // //       // Create moderate connections between people on the same side
// // // // //       Object.entries(sideGroups).forEach(([side, members]) => {
// // // // //         if (side !== "General" && members.length > 1) {
// // // // //           // Create edges between all members of the same side
// // // // //           for (let i = 0; i < members.length; i++) {
// // // // //             for (let j = i + 1; j < members.length; j++) {
// // // // //               // Only create an edge if they're not already connected more strongly
// // // // //               if (!this.hasStrongerConnection(members[i], members[j], 4)) {
// // // // //                 this.addEdge(members[i], members[j], {
// // // // //                   type: "side",
// // // // //                   side: side,
// // // // //                   weight: 4 // Moderate connection for same side
// // // // //                 });
// // // // //               }
// // // // //             }
// // // // //           }
// // // // //         }
// // // // //       });
// // // // //     }
  
// // // // //     createAttireRelationships(guestProfiles) {
// // // // //       // Group guests by attire type
// // // // //       const attireGroups = {};
      
// // // // //       // Collect guests by attire
// // // // //       guestProfiles.forEach(guest => {
// // // // //         if (guest.attire) {
// // // // //           const attireId = guest.attire.id;
// // // // //           if (!attireGroups[attireId]) {
// // // // //             attireGroups[attireId] = [];
// // // // //           }
// // // // //           attireGroups[attireId].push(guest.id);
// // // // //         }
        
// // // // //         // Also add additional guests with attire
// // // // //         guest.additionalGuests.forEach(subGuest => {
// // // // //           if (subGuest.attire) {
// // // // //             const attireId = subGuest.attire.id;
// // // // //             if (!attireGroups[attireId]) {
// // // // //               attireGroups[attireId] = [];
// // // // //             }
// // // // //             attireGroups[attireId].push(subGuest.id);
// // // // //           }
// // // // //         });
// // // // //       });
      
// // // // //       // Create weak connections between people with matching attire
// // // // //       Object.values(attireGroups).forEach(members => {
// // // // //         if (members.length > 1) {
// // // // //           // Create edges between all members with matching attire
// // // // //           for (let i = 0; i < members.length; i++) {
// // // // //             for (let j = i + 1; j < members.length; j++) {
// // // // //               // Only create an edge if they're not already connected more strongly
// // // // //               if (!this.hasStrongerConnection(members[i], members[j], 3)) {
// // // // //                 this.addEdge(members[i], members[j], {
// // // // //                   type: "attire",
// // // // //                   weight: 3 // Weak connection for matching attire
// // // // //                 });
// // // // //               }
// // // // //             }
// // // // //           }
// // // // //         }
// // // // //       });
// // // // //     }
  
// // // // //     addEdge(nodeA, nodeB, attributes) {
// // // // //       // Create an ID for the edge
// // // // //       const edgeId = [nodeA, nodeB].sort().join("-");
      
// // // // //       // Only add the edge if it doesn't exist or has a lower weight
// // // // //       if (!this.graph.edges[edgeId] || this.graph.edges[edgeId].weight < attributes.weight) {
// // // // //         this.graph.edges[edgeId] = {
// // // // //           source: nodeA,
// // // // //           target: nodeB,
// // // // //           ...attributes
// // // // //         };
        
// // // // //         // Add connection references to both nodes
// // // // //         this.graph.nodes[nodeA].connections.push(nodeB);
// // // // //         this.graph.nodes[nodeB].connections.push(nodeA);
// // // // //       }
// // // // //     }
  
// // // // //     hasStrongerConnection(nodeA, nodeB, threshold) {
// // // // //       // Check if there is already a connection with a weight higher than threshold
// // // // //       const edgeId = [nodeA, nodeB].sort().join("-");
// // // // //       return this.graph.edges[edgeId] && this.graph.edges[edgeId].weight > threshold;
// // // // //     }
// // // // //   }
  
// // // // //   /**
// // // // //    * Responsible for scoring guests based on various criteria
// // // // //    * to determine seating priority and importance
// // // // //    */
// // // // //   class GuestScorer {
// // // // //     constructor(config) {
// // // // //       this.config = config;
// // // // //     }
  
// // // // //     scoreGuests(guestProfiles, relationshipNetwork) {
// // // // //       return guestProfiles.map(guest => {
// // // // //         // Calculate base score components
// // // // //         const baseScore = this.calculateBaseScore(guest);
        
// // // // //         // Calculate relationship score
// // // // //         const relationshipScore = this.calculateRelationshipScore(guest, relationshipNetwork);
        
// // // // //         // Calculate priority score based on configuration weights
// // // // //         const priorityScore = this.calculatePriorityScore(guest, baseScore);
        
// // // // //         // Merge scores with the guest profile
// // // // //         return {
// // // // //           ...guest,
// // // // //           scores: {
// // // // //             ...baseScore,
// // // // //             relationshipScore,
// // // // //             priorityScore,
// // // // //             totalScore: priorityScore + relationshipScore
// // // // //           }
// // // // //         };
// // // // //       });
// // // // //     }
  
// // // // //     calculateBaseScore(guest) {
// // // // //       // Start with base scores
// // // // //       const scores = {
// // // // //         vipScore: guest.isVip ? 10 : 0,
// // // // //         rsvpScore: guest.isConfirmed ? 10 : 0,
// // // // //         sideScore: this.calculateSideScore(guest.side),
// // // // //         accessibilityScore: guest.hasAccessibilityNeeds ? 10 : 0,
// // // // //         foodScore: this.calculateFoodScore(guest.preferredFood, guest.dietary)
// // // // //       };
      
// // // // //       // Calculate composite scores
// // // // //       scores.importanceScore = scores.vipScore + scores.rsvpScore * 0.5;
      
// // // // //       return scores;
// // // // //     }
  
// // // // //     calculateSideScore(side) {
// // // // //       // Score based on which side the guest belongs to
// // // // //       switch(side) {
// // // // //         case "Bride":
// // // // //         case "Groom":
// // // // //           return 8;
// // // // //         case "Both":
// // // // //           return 10;
// // // // //         default:
// // // // //           return 5;
// // // // //       }
// // // // //     }
  
// // // // //     calculateFoodScore(preferredFood, dietary) {
// // // // //       // Basic scoring for food preferences
// // // // //       let score = 0;
      
// // // // //       // Add points for having specific food preferences
// // // // //       if (preferredFood && preferredFood.length > 0) {
// // // // //         score += 3;
// // // // //       }
      
// // // // //       // Add points for dietary restrictions (more important to accommodate)
// // // // //       if (dietary && dietary.length > 0) {
// // // // //         score += 5;
// // // // //       }
      
// // // // //       return score;
// // // // //     }
  
// // // // //     calculateRelationshipScore(guest, relationshipNetwork) {
// // // // //       // Calculate score based on network connections
// // // // //       if (!relationshipNetwork.nodes[guest.id]) {
// // // // //         return 0;
// // // // //       }
      
// // // // //       const node = relationshipNetwork.nodes[guest.id];
      
// // // // //       // Count number of strong connections (weight > 7)
// // // // //       let strongConnectionCount = 0;
// // // // //       let totalConnectionWeight = 0;
      
// // // // //       node.connections.forEach(connectedId => {
// // // // //         const edgeId = [guest.id, connectedId].sort().join("-");
// // // // //         const edge = relationshipNetwork.edges[edgeId];
        
// // // // //         if (edge) {
// // // // //           if (edge.weight > 7) {
// // // // //             strongConnectionCount++;
// // // // //           }
// // // // //           totalConnectionWeight += edge.weight;
// // // // //         }
// // // // //       });
      
// // // // //       // Calculate final relationship score
// // // // //       return (strongConnectionCount * 2) + (totalConnectionWeight / 10);
// // // // //     }
  
// // // // //     calculatePriorityScore(guest, baseScore) {
// // // // //       // Apply configuration weights to calculate priority score
// // // // //       return (
// // // // //         (baseScore.rsvpScore * this.config.rsvpPriority / 10) +
// // // // //         (baseScore.sideScore * this.config.sideSeparationPriority / 10) +
// // // // //         (baseScore.foodScore * this.config.foodPreferencePriority / 10) +
// // // // //         (baseScore.vipScore * 0.8) + // VIP status always has high importance
// // // // //         (baseScore.accessibilityScore * 0.9) // Accessibility needs always have high importance
// // // // //       );
// // // // //     }
// // // // //   }
  
// // // // //   /**
// // // // //    * Responsible for creating logical groups of guests
// // // // //    * that should be seated together
// // // // //    */
// // // // //   class GuestGroupCreator {
// // // // //     constructor(config) {
// // // // //       this.config = config;
// // // // //     }
  
// // // // //     createGroups(scoredGuests, relationshipNetwork) {
// // // // //       // Map of guest IDs to their profiles for easy lookup
// // // // //       const guestMap = {};
// // // // //       scoredGuests.forEach(guest => {
// // // // //         guestMap[guest.id] = guest;
        
// // // // //         // Also map additional guests
// // // // //         guest.additionalGuests.forEach(subGuest => {
// // // // //           guestMap[subGuest.id] = {
// // // // //             ...subGuest,
// // // // //             scores: guest.scores // Inherit scores from primary guest
// // // // //           };
// // // // //         });
// // // // //       });
      
// // // // //       // Step 1: Create initial groups based on family relationships
// // // // //       let groups = this.createInitialFamilyGroups(scoredGuests, guestMap, relationshipNetwork);
      
// // // // //       // Step 2: Merge small groups based on relationship strength
// // // // //       groups = this.mergeSmallGroups(groups, relationshipNetwork);
      
// // // // //       // Step 3: Split oversized groups if needed
// // // // //       groups = this.splitOversizedGroups(groups, relationshipNetwork);
      
// // // // //       // Step 4: Balance groups based on size constraints
// // // // //       groups = this.balanceGroups(groups);
      
// // // // //       return groups;
// // // // //     }
  
// // // // //     createInitialFamilyGroups(scoredGuests, guestMap, relationshipNetwork) {
// // // // //       // Map to track which guests have been assigned to groups
// // // // //       const assignedGuests = new Set();
// // // // //       const groups = [];
      
// // // // //       // Process guests in order of priority (highest first)
// // // // //       const sortedGuests = [...scoredGuests].sort((a, b) => 
// // // // //         b.scores.totalScore - a.scores.totalScore
// // // // //       );
      
// // // // //       sortedGuests.forEach(primaryGuest => {
// // // // //         // Skip if already assigned
// // // // //         if (assignedGuests.has(primaryGuest.id)) {
// // // // //           return;
// // // // //         }
        
// // // // //         // Start a new group with this guest
// // // // //         const group = {
// // // // //           id: `group-${groups.length + 1}`,
// // // // //           members: [primaryGuest.id],
// // // // //           side: primaryGuest.side,
// // // // //           hasAccessibilityNeeds: primaryGuest.hasAccessibilityNeeds,
// // // // //           isVip: primaryGuest.isVip,
// // // // //           avgScore: primaryGuest.scores.totalScore,
// // // // //           familyIds: new Set([primaryGuest.familyId])
// // // // //         };
        
// // // // //         // Add this guest's additional guests to the group
// // // // //         primaryGuest.additionalGuests.forEach(subGuest => {
// // // // //           group.members.push(subGuest.id);
// // // // //           assignedGuests.add(subGuest.id);
          
// // // // //           // Update group properties
// // // // //           group.hasAccessibilityNeeds = group.hasAccessibilityNeeds || subGuest.accessibility;
// // // // //         });
        
// // // // //         // Try to add family members
// // // // //         this.addFamilyMembersToGroup(
// // // // //           primaryGuest, 
// // // // //           group, 
// // // // //           assignedGuests, 
// // // // //           guestMap, 
// // // // //           relationshipNetwork
// // // // //         );
        
// // // // //         // Add the completed group
// // // // //         groups.push(group);
        
// // // // //         // Mark primary guest as assigned
// // // // //         assignedGuests.add(primaryGuest.id);
// // // // //       });
      
// // // // //       // Calculate average scores and stats for each group
// // // // //       groups.forEach(group => {
// // // // //         group.avgScore = group.members.reduce((sum, memberId) => {
// // // // //           const member = guestMap[memberId];
// // // // //           return sum + (member.scores?.totalScore || 0);
// // // // //         }, 0) / group.members.length;
        
// // // // //         group.totalMembers = group.members.length;
// // // // //       });
      
// // // // //       return groups;
// // // // //     }
  
// // // // //     addFamilyMembersToGroup(primary, group, assignedGuests, guestMap, relationshipNetwork) {
// // // // //       // Get all connections from relationship network
// // // // //       const node = relationshipNetwork.nodes[primary.id];
// // // // //       if (!node) return;
      
// // // // //       // Process each connection
// // // // //       node.connections.forEach(connectedId => {
// // // // //         // Skip if already assigned
// // // // //         if (assignedGuests.has(connectedId)) {
// // // // //           return;
// // // // //         }
        
// // // // //         const connectedGuest = guestMap[connectedId];
// // // // //         if (!connectedGuest) return;
        
// // // // //         // Check edge type and weight
// // // // //         const edgeId = [primary.id, connectedId].sort().join("-");
// // // // //         const edge = relationshipNetwork.edges[edgeId];
        
// // // // //         // Add to group if it's a strong family connection
// // // // //         if (edge && edge.type === "family" && edge.weight >= 7) {
// // // // //           // Add to group
// // // // //           group.members.push(connectedId);
// // // // //           assignedGuests.add(connectedId);
          
// // // // //           // Update group properties
// // // // //           group.hasAccessibilityNeeds = group.hasAccessibilityNeeds || 
// // // // //                                        connectedGuest.hasAccessibilityNeeds || 
// // // // //                                        connectedGuest.accessibility;
// // // // //           group.isVip = group.isVip || connectedGuest.isVip;
          
// // // // //           if (connectedGuest.familyId) {
// // // // //             group.familyIds.add(connectedGuest.familyId);
// // // // //           }
          
// // // // //           // Recursively add their +1s if they have them
// // // // //           if (connectedGuest.additionalGuests) {
// // // // //             connectedGuest.additionalGuests.forEach(subGuest => {
// // // // //               if (!assignedGuests.has(subGuest.id)) {
// // // // //                 group.members.push(subGuest.id);
// // // // //                 assignedGuests.add(subGuest.id);
                
// // // // //                 // Update group properties
// // // // //                 group.hasAccessibilityNeeds = group.hasAccessibilityNeeds || subGuest.accessibility;
// // // // //               }
// // // // //             });
// // // // //           }
// // // // //         }
// // // // //       });
// // // // //     }
  
// // // // //     mergeSmallGroups(groups, relationshipNetwork) {
// // // // //       // Don't merge if prioritizing family integrity
// // // // //       if (this.config.prioritizeKeepingFamiliesTogether) {
// // // // //         return groups;
// // // // //       }
      
// // // // //       // Sort groups by size (smallest first)
// // // // //       groups.sort((a, b) => a.members.length - b.members.length);
      
// // // // //       const mergedGroups = [];
// // // // //       const processedGroups = new Set();
      
// // // // //       // Process each small group
// // // // //       groups.forEach((group, idx) => {
// // // // //         // Skip if already processed
// // // // //         if (processedGroups.has(idx)) {
// // // // //           return;
// // // // //         }
        
// // // // //         // If group is too small, try to merge
// // // // //         if (group.members.length < this.config.minTableCapacity) {
// // // // //           // Find the best group to merge with
// // // // //           let bestMatchIdx = -1;
// // // // //           let bestMatchScore = -1;
          
// // // // //           for (let i = 0; i < groups.length; i++) {
// // // // //             // Skip if same group or already processed
// // // // //             if (i === idx || processedGroups.has(i)) {
// // // // //               continue;
// // // // //             }
            
// // // // //             const targetGroup = groups[i];
            
// // // // //             // Skip if combined size would be too large
// // // // //             if (group.members.length + targetGroup.members.length > this.config.maxTableCapacity) {
// // // // //               continue;
// // // // //             }
            
// // // // //             // Calculate compatibility score
// // // // //             const compatibilityScore = this.calculateGroupCompatibility(
// // // // //               group, 
// // // // //               targetGroup,
// // // // //               relationshipNetwork
// // // // //             );
            
// // // // //             if (compatibilityScore > bestMatchScore) {
// // // // //               bestMatchScore = compatibilityScore;
// // // // //               bestMatchIdx = i;
// // // // //             }
// // // // //           }
          
// // // // //           // If found a good match, merge the groups
// // // // //           if (bestMatchIdx >= 0 && bestMatchScore > 0) {
// // // // //             const targetGroup = groups[bestMatchIdx];
            
// // // // //             // Create merged group
// // // // //             const mergedGroup = {
// // // // //               id: `merged-${group.id}-${targetGroup.id}`,
// // // // //               members: [...group.members, ...targetGroup.members],
// // // // //               side: this.determineMergedSide(group.side, targetGroup.side),
// // // // //               hasAccessibilityNeeds: group.hasAccessibilityNeeds || targetGroup.hasAccessibilityNeeds,
// // // // //               isVip: group.isVip || targetGroup.isVip,
// // // // //               avgScore: (group.avgScore * group.members.length + 
// // // // //                         targetGroup.avgScore * targetGroup.members.length) / 
// // // // //                         (group.members.length + targetGroup.members.length),
// // // // //               familyIds: new Set([...group.familyIds, ...targetGroup.familyIds]),
// // // // //               totalMembers: group.members.length + targetGroup.members.length
// // // // //             };
            
// // // // //             mergedGroups.push(mergedGroup);
            
// // // // //             // Mark both groups as processed
// // // // //             processedGroups.add(idx);
// // // // //             processedGroups.add(bestMatchIdx);
// // // // //           } else {
// // // // //             // No good match, keep the group as is
// // // // //             mergedGroups.push({ ...group });
// // // // //             processedGroups.add(idx);
// // // // //           }
// // // // //         } else {
// // // // //           // Group is big enough, keep as is
// // // // //           mergedGroups.push({ ...group });
// // // // //           processedGroups.add(idx);
// // // // //         }
// // // // //       });
      
// // // // //       // Add any unprocessed groups
// // // // //       groups.forEach((group, idx) => {
// // // // //         if (!processedGroups.has(idx)) {
// // // // //           mergedGroups.push({ ...group });
// // // // //         }
// // // // //       });
      
// // // // //       return mergedGroups;
// // // // //     }
  
// // // // //     calculateGroupCompatibility(groupA, groupB, relationshipNetwork) {
// // // // //       // Calculate how compatible two groups are for merging
      
// // // // //       // Check side compatibility
// // // // //       const sideCompatibility = this.config.strictSideSeparation && 
// // // // //                                groupA.side !== groupB.side ? 0 : 1;
      
// // // // //       if (sideCompatibility === 0) {
// // // // //         return 0; // Incompatible sides
// // // // //       }
      
// // // // //       // Count existing connections between members
// // // // //       let connectionCount = 0;
      
// // // // //       groupA.members.forEach(memberA => {
// // // // //         groupB.members.forEach(memberB => {
// // // // //           const edgeId = [memberA, memberB].sort().join("-");
// // // // //           if (relationshipNetwork.edges[edgeId]) {
// // // // //             connectionCount += relationshipNetwork.edges[edgeId].weight;
// // // // //           }
// // // // //         });
// // // // //       });
      
// // // // //       // Calculate overall compatibility score
// // // // //       const avgConnectionStrength = connectionCount / (groupA.members.length * groupB.members.length);
      
// // // // //       return avgConnectionStrength * sideCompatibility;
// // // // //     }
  
// // // // //     determineMergedSide(sideA, sideB) {
// // // // //       // Determine what side a merged group should be considered
// // // // //       if (sideA === sideB) {
// // // // //         return sideA;
// // // // //       } else if (sideA === "Both" || sideB === "Both") {
// // // // //         return "Both";
// // // // //       } else {
// // // // //         return "Mixed"; // A mix of bride and groom sides
// // // // //       }
// // // // //     }
  
// // // // //     splitOversizedGroups(groups, relationshipNetwork) {
// // // // //       // Check if splitting families is allowed
// // // // //       if (!this.config.allowSplittingFamilies) {
// // // // //         return groups;
// // // // //       }
      
// // // // //       const finalGroups = [];
      
// // // // //       groups.forEach(group => {
// // // // //         // If group is too large, split it
// // // // //         if (group.members.length > this.config.maxTableCapacity) {
// // // // //           // Use community detection to find natural splits
// // // // //           const subgroups = this.findSubgroups(group, relationshipNetwork);
// // // // //           finalGroups.push(...subgroups);
// // // // //         } else {
// // // // //           finalGroups.push(group);
// // // // //         }
// // // // //       });
      
// // // // //       return finalGroups;
// // // // //     }
  
// // // // //     findSubgroups(group, relationshipNetwork) {
// // // // //       // Extract subgraph of just this group's members
// // // // //       const subgraph = {
// // // // //         nodes: {},
// // // // //         edges: {}
// // // // //       };
      
// // // // //       // Add nodes
// // // // //       group.members.forEach(memberId => {
// // // // //         if (relationshipNetwork.nodes[memberId]) {
// // // // //           subgraph.nodes[memberId] = { ...relationshipNetwork.nodes[memberId] };
// // // // //         }
// // // // //       });
      
// // // // //       // Add edges within this group
// // // // //       group.members.forEach(memberA => {
// // // // //         group.members.forEach(memberB => {
// // // // //           if (memberA !== memberB) {
// // // // //             const edgeId = [memberA, memberB].sort().join("-");
// // // // //             if (relationshipNetwork.edges[edgeId]) {
// // // // //               subgraph.edges[edgeId] = { ...relationshipNetwork.edges[edgeId] };
// // // // //             }
// // // // //           }
// // // // //         });
// // // // //       });
      
// // // // //       // Use a simplified community detection approach (greedy modularity maximization)
// // // // //       const communities = this.detectCommunities(subgraph, group.members);
      
// // // // //       // Convert communities into new groups
// // // // //       const subgroups = communities.map((community, idx) => {
// // // // //         // Calculate new group properties
// // // // //         const isVip = community.some(memberId => 
// // // // //           relationshipNetwork.nodes[memberId]?.isVip
// // // // //         );
        
// // // // //         const hasAccessibilityNeeds = community.some(memberId => 
// // // // //           relationshipNetwork.nodes[memberId]?.hasAccessibilityNeeds
// // // // //         );
        
// // // // //         // Determine side for the subgroup
// // // // //         const sides = community.map(memberId => 
// // // // //           relationshipNetwork.nodes[memberId]?.side
// // // // //         ).filter(Boolean);
        
// // // // //         const side = this.determinePredominantSide(sides);
        
// // // // //         // Create the new group
// // // // //         return {
// // // // //           id: `${group.id}-split-${idx + 1}`,
// // // // //           members: community,
// // // // //           side,
// // // // //           hasAccessibilityNeeds,
// // // // //           isVip,
// // // // //           avgScore: group.avgScore, // Inherit average score
// // // // //           familyIds: new Set([...group.familyIds]), // Inherit family IDs
// // // // //           totalMembers: community.length,
// // // // //           splitFromGroup: group.id
// // // // //         };
// // // // //       });
      
// // // // //       return subgroups;
// // // // //     }
  
// // // // //     detectCommunities(graph, members) {
// // // // //       // Simplified greedy modularity-based community detection
// // // // //       // Start with each node in its own community
// // // // //       const communities = {};
// // // // //       members.forEach(memberId => {
// // // // //         if (graph.nodes[memberId]) {
// // // // //           communities[memberId] = [memberId];
// // // // //         }
// // // // //       });
      
// // // // //       // Iteratively merge communities based on connection strength
// // // // //       let merged = true;
// // // // //       while (merged && Object.keys(communities).length > 1) {
// // // // //         merged = false;
        
// // // // //         // Find the best merge candidates
// // // // //         let bestMerge = null;
// // // // //         let bestMergeScore = -1;
        
// // // // //         const communityIds = Object.keys(communities);
        
// // // // //         for (let i = 0; i < communityIds.length; i++) {
// // // // //           for (let j = i + 1; j < communityIds.length; j++) {
// // // // //             const communityA = communities[communityIds[i]];
// // // // //             const communityB = communities[communityIds[j]];
            
// // // // //             // Skip if merged community would be too large
// // // // //             if (communityA.length + communityB.length > this.config.maxTableCapacity) {
// // // // //               continue;
// // // // //             }
            
// // // // //             // Calculate connection strength between communities
// // // // //             let connectionStrength = 0;
            
// // // // //             communityA.forEach(memberA => {
// // // // //               communityB.forEach(memberB => {
// // // // //                 const edgeId = [memberA, memberB].sort().join("-");
// // // // //                 if (graph.edges[edgeId]) {
// // // // //                   connectionStrength += graph.edges[edgeId].weight;
// // // // //                 }
// // // // //               });
// // // // //             });
            
// // // // //             // Normalize by community sizes
// // // // //             const score = connectionStrength / (communityA.length * communityB.length);
            
// // // // //             if (score > bestMergeScore) {
// // // // //               bestMergeScore = score;
// // // // //               bestMerge = [communityIds[i], communityIds[j]];
// // // // //             }
// // // // //           }
// // // // //         }
        
// // // // //         // Merge the best candidates if found
// // // // //         if (bestMerge && bestMergeScore > 0.3) { // Threshold for merging
// // // // //           const [communityA, communityB] = bestMerge;
          
// // // // //           // Create merged community
// // // // //           communities[communityA] = [
// // // // //             ...communities[communityA],
// // // // //             ...communities[communityB]
// // // // //           ];
          
// // // // //           // Remove the merged community
// // // // //           delete communities[communityB];
          
// // // // //           merged = true;
// // // // //         }
// // // // //       }
      
// // // // //       return Object.values(communities);
// // // // //     }
  
// // // // //     determinePredominantSide(sides) {
// // // // //       // Count occurrences of each side
// // // // //       const counts = sides.reduce((acc, side) => {
// // // // //         acc[side] = (acc[side] || 0) + 1;
// // // // //         return acc;
// // // // //       }, {});
      
// // // // //       // Find the most common side
// // // // //       let predominantSide = "General";
// // // // //       let maxCount = 0;
      
// // // // //       Object.entries(counts).forEach(([side, count]) => {
// // // // //         if (count > maxCount) {
// // // // //           maxCount = count;
// // // // //           predominantSide = side;
// // // // //         }
// // // // //       });
      
// // // // //       return predominantSide;
// // // // //     }
    
// // // // //     balanceGroups(groups) {
// // // // //       // Balance group sizes if needed
// // // // //       if (!this.config.balanceTableSizes) {
// // // // //         return groups;
// // // // //       }
      
// // // // //       const balancedGroups = [...groups];
      
// // // // //       // Sort by size (largest first)
// // // // //       balancedGroups.sort((a, b) => b.members.length - a.members.length);
      
// // // // //       // Identify too-small groups
// // // // //       const smallGroups = balancedGroups.filter(
// // // // //         group => group.members.length < this.config.minTableCapacity
// // // // //       );
      
// // // // //       // Distribute members from large groups to small ones if possible
// // // // //       if (smallGroups.length > 0) {
// // // // //         for (let i = 0; i < balancedGroups.length; i++) {
// // // // //           const largeGroup = balancedGroups[i];
          
// // // // //           // Skip if not large enough to donate members
// // // // //           if (largeGroup.members.length <= this.config.standardTableCapacity) {
// // // // //             continue;
// // // // //           }
          
// // // // //           // Identify members that could potentially be moved
// // // // //           // (prefer members without strong family ties to the group)
// // // // //           const movableMembers = this.identifyMovableMembers(largeGroup);
          
// // // // //           // Try to move members to small groups
// // // // //           for (const smallGroup of smallGroups) {
// // // // //             // Skip if small group is now large enough
// // // // //             if (smallGroup.members.length >= this.config.minTableCapacity) {
// // // // //               continue;
// // // // //             }
            
// // // // //             // Calculate how many members are needed
// // // // //             const neededMembers = this.config.minTableCapacity - smallGroup.members.length;
            
// // // // //             // Find compatible members to move
// // // // //             const compatibleMembers = this.findCompatibleMembers(
// // // // //               movableMembers, 
// // // // //               smallGroup,
// // // // //               neededMembers
// // // // //             );
            
// // // // //             // Move the members
// // // // //             compatibleMembers.forEach(memberId => {
// // // // //               // Remove from large group
// // // // //               largeGroup.members = largeGroup.members.filter(id => id !== memberId);
              
// // // // //               // Add to small group
// // // // //               smallGroup.members.push(memberId);
              
// // // // //               // Remove from movable members
// // // // //               movableMembers.splice(movableMembers.indexOf(memberId), 1);
// // // // //             });
            
// // // // //             // Update group sizes
// // // // //             largeGroup.totalMembers = largeGroup.members.length;
// // // // //             smallGroup.totalMembers = smallGroup.members.length;
            
// // // // //             // Stop if large group is now at or below standard capacity
// // // // //             if (largeGroup.members.length <= this.config.standardTableCapacity) {
// // // // //               break;
// // // // //             }
// // // // //           }
// // // // //         }
// // // // //       }
      
// // // // //       return balancedGroups;
// // // // //     }
  
// // // // //     identifyMovableMembers(group) {
// // // // //       // Identify members that could be moved to other groups
// // // // //       // (prefer non-family members or those with weaker connections)
      
// // // // //       // For this simplified implementation, just return a copy of all members
// // // // //       // In a real implementation, you'd analyze the connection strengths and family ties
// // // // //       return [...group.members];
// // // // //     }
  
// // // // //     findCompatibleMembers(movableMembers, targetGroup, count) {
// // // // //       // In a real implementation, you'd find members most compatible with the target group
// // // // //       // For this simplified version, just take the first n members
// // // // //       return movableMembers.slice(0, count);
// // // // //     }
// // // // //   }
  
// // // // //   /**
// // // // //    * Responsible for assigning guest groups to appropriate tables
// // // // //    * and optimizing the overall arrangement
// // // // //    */
// // // // //   class TableAssigner {
// // // // //     constructor(tableTypes, config) {
// // // // //       this.tableTypes = tableTypes;
// // // // //       this.config = config;
// // // // //     }
  
// // // // //     assignTables(guestGroups, scoredGuests) {
// // // // //       // Step 1: Determine the number and types of tables needed
// // // // //       const tableRequirements = this.calculateTableRequirements(guestGroups);
      
// // // // //       // Step 2: Create the actual tables
// // // // //       const tables = this.createTables(tableRequirements);
      
// // // // //       // Step 3: Sort guest groups by special needs and importance
// // // // //       const sortedGroups = this.sortGroupsByPriority(guestGroups);
      
// // // // //       // Step 4: Assign groups to tables
// // // // //       const assignments = this.assignGroupsToTables(sortedGroups, tables);
      
// // // // //       // Step 5: Optimize placement within tables
// // // // //       const optimizedPlan = this.optimizePlacement(assignments);
      
// // // // //       return optimizedPlan;
// // // // //     }
  
// // // // //     calculateTableRequirements(guestGroups) {
// // // // //       // Count total guests
// // // // //       const totalGuests = guestGroups.reduce((sum, group) => sum + group.totalMembers, 0);
      
// // // // //       // Count special needs
// // // // //       const vipGuests = guestGroups.filter(group => group.isVip).reduce(
// // // // //         (sum, group) => sum + group.totalMembers, 0
// // // // //       );
      
// // // // //       const accessibilityGuests = guestGroups.filter(
// // // // //         group => group.hasAccessibilityNeeds
// // // // //       ).reduce((sum, group) => sum + group.totalMembers, 0);
      
// // // // //       // Calculate table requirements
// // // // //       const requirements = {
// // // // //         headTable: 1, // Always have one head table
// // // // //         vipTables: Math.ceil(vipGuests / this.config.vipTableCapacity),
// // // // //         accessibilityTables: Math.ceil(accessibilityGuests / this.config.accessibilityTableCapacity),
// // // // //         standardTables: 0
// // // // //       };
      
// // // // //       // Calculate remaining guests
// // // // //       const remainingGuests = totalGuests - vipGuests - accessibilityGuests;
      
// // // // //       // Determine standard tables needed
// // // // //       requirements.standardTables = Math.ceil(remainingGuests / this.config.standardTableCapacity);
      
// // // // //       // Add buffer tables if specified
// // // // //       const bufferTables = Math.ceil(
// // // // //         (requirements.vipTables + requirements.accessibilityTables + requirements.standardTables) *
// // // // //         (this.config.capacityBuffer / 100)
// // // // //       );
      
// // // // //       requirements.standardTables += bufferTables;
      
// // // // //       return requirements;
// // // // //     }
  
// // // // //     createTables(tableRequirements) {
// // // // //       const tables = [];
      
// // // // //       // Create head table
// // // // //       tables.push({
// // // // //         id: "table-head",
// // // // //         type: "Head Table",
// // // // //         capacity: 8, // Typical head table size
// // // // //         assignedGuests: [],
// // // // //         priority: 100 // Highest priority
// // // // //       });
      
// // // // //       // Create VIP tables
// // // // //       for (let i = 0; i < tableRequirements.vipTables; i++) {
// // // // //         tables.push({
// // // // //           id: `table-vip-${i + 1}`,
// // // // //           type: "VIP Table",
// // // // //           capacity: this.config.vipTableCapacity,
// // // // //           assignedGuests: [],
// // // // //           priority: 90 // High priority
// // // // //         });
// // // // //       }
      
// // // // //       // Create accessibility tables
// // // // //       for (let i = 0; i < tableRequirements.accessibilityTables; i++) {
// // // // //         tables.push({
// // // // //           id: `table-access-${i + 1}`,
// // // // //           type: "Reserved Tables", // Use the "Reserved Tables" type for accessibility
// // // // //           capacity: this.config.accessibilityTableCapacity,
// // // // //           assignedGuests: [],
// // // // //           isAccessible: true,
// // // // //           priority: 85 // High priority
// // // // //         });
// // // // //       }
      
// // // // //       // Create standard tables
// // // // //       for (let i = 0; i < tableRequirements.standardTables; i++) {
// // // // //         tables.push({
// // // // //           id: `table-std-${i + 1}`,
// // // // //           type: "General Guest Tables",
// // // // //           capacity: this.config.standardTableCapacity,
// // // // //           assignedGuests: [],
// // // // //           priority: 50 // Standard priority
// // // // //         });
// // // // //       }
      
// // // // //       return tables;
// // // // //     }
  
// // // // //     sortGroupsByPriority(guestGroups) {
// // // // //       // Copy the groups to avoid modifying originals
// // // // //       const sortedGroups = [...guestGroups];
      
// // // // //       // Sort by:
// // // // //       // 1. Accessibility needs (highest)
// // // // //       // 2. VIP status
// // // // //       // 3. Group size (larger first)
// // // // //       // 4. Average score
// // // // //       sortedGroups.sort((a, b) => {
// // // // //         if (a.hasAccessibilityNeeds !== b.hasAccessibilityNeeds) {
// // // // //           return a.hasAccessibilityNeeds ? -1 : 1;
// // // // //         }
        
// // // // //         if (a.isVip !== b.isVip) {
// // // // //           return a.isVip ? -1 : 1;
// // // // //         }
        
// // // // //         if (a.totalMembers !== b.totalMembers) {
// // // // //           return b.totalMembers - a.totalMembers;
// // // // //         }
        
// // // // //         return b.avgScore - a.avgScore;
// // // // //       });
      
// // // // //       return sortedGroups;
// // // // //     }
  
// // // // //     assignGroupsToTables(sortedGroups, tables) {
// // // // //       // Create a copy of tables to work with
// // // // //       const workingTables = tables.map(table => ({
// // // // //         ...table,
// // // // //         remainingCapacity: table.capacity,
// // // // //         guests: []
// // // // //       }));
      
// // // // //       // Track which groups have been assigned
// // // // //       const assignedGroups = new Set();
      
// // // // //       // First pass: handle accessibility needs
// // // // //       sortedGroups.forEach(group => {
// // // // //         if (group.hasAccessibilityNeeds && !assignedGroups.has(group.id)) {
// // // // //           // Find accessibility tables with enough capacity
// // // // //           const accessibleTables = workingTables.filter(
// // // // //             table => table.isAccessible && table.remainingCapacity >= group.totalMembers
// // // // //           );
          
// // // // //           if (accessibleTables.length > 0) {
// // // // //             // Sort by remaining capacity (choose the best fit)
// // // // //             accessibleTables.sort((a, b) => a.remainingCapacity - b.remainingCapacity);
            
// // // // //             // Assign to the best-fit table
// // // // //             const targetTable = accessibleTables[0];
// // // // //             targetTable.guests = [...targetTable.guests, ...group.members];
// // // // //             targetTable.remainingCapacity -= group.totalMembers;
            
// // // // //             assignedGroups.add(group.id);
// // // // //           }
// // // // //         }
// // // // //       });
      
// // // // //       // Second pass: handle VIP groups
// // // // //       sortedGroups.forEach(group => {
// // // // //         if (group.isVip && !assignedGroups.has(group.id)) {
// // // // //           // First try the head table if it's appropriate
// // // // //           if (group.totalMembers <= workingTables[0].remainingCapacity) {
// // // // //             workingTables[0].guests = [...workingTables[0].guests, ...group.members];
// // // // //             workingTables[0].remainingCapacity -= group.totalMembers;
// // // // //             assignedGroups.add(group.id);
// // // // //           } else {
// // // // //             // Find VIP tables with enough capacity
// // // // //             const vipTables = workingTables.filter(
// // // // //               table => table.type === "VIP Table" && 
// // // // //                      table.remainingCapacity >= group.totalMembers
// // // // //             );
            
// // // // //             if (vipTables.length > 0) {
// // // // //               // Sort by remaining capacity (choose the best fit)
// // // // //               vipTables.sort((a, b) => a.remainingCapacity - b.remainingCapacity);
              
// // // // //               // Assign to the best-fit table
// // // // //               const targetTable = vipTables[0];
// // // // //               targetTable.guests = [...targetTable.guests, ...group.members];
// // // // //               targetTable.remainingCapacity -= group.totalMembers;
              
// // // // //               assignedGroups.add(group.id);
// // // // //             }
// // // // //           }
// // // // //         }
// // // // //       });
      
// // // // //       // Third pass: assign remaining groups to available tables
// // // // //       sortedGroups.forEach(group => {
// // // // //         if (!assignedGroups.has(group.id)) {
// // // // //           // Find tables with enough capacity
// // // // //           const eligibleTables = workingTables.filter(
// // // // //             table => table.remainingCapacity >= group.totalMembers
// // // // //           );
          
// // // // //           if (eligibleTables.length > 0) {
// // // // //             // Sort by table type priority and remaining capacity
// // // // //             eligibleTables.sort((a, b) => {
// // // // //               if (a.priority !== b.priority) {
// // // // //                 return b.priority - a.priority;
// // // // //               }
// // // // //               return a.remainingCapacity - b.remainingCapacity;
// // // // //             });
            
// // // // //             // Assign to the best-fit table
// // // // //             const targetTable = eligibleTables[0];
// // // // //             targetTable.guests = [...targetTable.guests, ...group.members];
// // // // //             targetTable.remainingCapacity -= group.totalMembers;
            
// // // // //             assignedGroups.add(group.id);
// // // // //           }
// // // // //         }
// // // // //       });
      
// // // // //       // Final pass: assign any remaining groups by splitting if necessary
// // // // //       sortedGroups.forEach(group => {
// // // // //         if (!assignedGroups.has(group.id) && this.config.allowSplittingFamilies) {
// // // // //           // We need to split this group
// // // // //           const members = [...group.members];
          
// // // // //           while (members.length > 0) {
// // // // //             // Find table with largest remaining capacity
// // // // //             workingTables.sort((a, b) => b.remainingCapacity - a.remainingCapacity);
            
// // // // //             const targetTable = workingTables[0];
// // // // //             const membersToMove = members.splice(0, targetTable.remainingCapacity);
            
// // // // //             targetTable.guests = [...targetTable.guests, ...membersToMove];
// // // // //             targetTable.remainingCapacity -= membersToMove.length;
// // // // //           }
          
// // // // //           assignedGroups.add(group.id);
// // // // //         }
// // // // //       });
      
// // // // //       // Check if any groups remain unassigned
// // // // //       const unassignedGroups = sortedGroups.filter(group => !assignedGroups.has(group.id));
      
// // // // //       if (unassignedGroups.length > 0) {
// // // // //         // In a real implementation, you might create additional tables here
// // // // //         console.warn(`Warning: ${unassignedGroups.length} groups couldn't be assigned to tables`);
// // // // //       }
      
// // // // //       // Convert the working tables back to the expected format
// // // // //       return {
// // // // //         tables: workingTables.map(table => ({
// // // // //           id: table.id,
// // // // //           type: table.type,
// // // // //           capacity: table.capacity,
// // // // //           guests: table.guests,
// // // // //           remainingCapacity: table.remainingCapacity,
// // // // //           isAccessible: table.isAccessible
// // // // //         })),
// // // // //         unassignedGroups: unassignedGroups.map(group => group.id)
// // // // //       };
// // // // //     }
  
// // // // //     optimizePlacement(assignments) {
// // // // //       // In a real implementation, this would optimize guest placement within tables
// // // // //       // For this simplified version, return the assignments as is
// // // // //       return assignments;
// // // // //     }
// // // // //   }
  
// // // // //   // Usage example
// // // // //   function createSeatingPlan(guestsData, attireCategories, tableTypes, config) {
// // // // //     const seatingSystem = new SeatingArrangementSystem(
// // // // //       guestsData, 
// // // // //       attireCategories, 
// // // // //       tableTypes, 
// // // // //       config
// // // // //     );
    
// // // // //     return seatingSystem.generateSeatingPlan();
// // // // //   }
  
// // // // //   // Export the main function and classes
// // // // //   export  {
// // // // //     createSeatingPlan,
// // // // //     SeatingArrangementSystem,
// // // // //     GuestAnalyzer,
// // // // //     RelationshipGraph,
// // // // //     GuestScorer,
// // // // //     GuestGroupCreator,
// // // // //     TableAssigner
// // // // //   };

// // // // /**
// // // //  * Nigerian Wedding Intelligent Seating Algorithm
// // // //  * A modular system that creates optimal seating arrangements for wedding guests
// // // //  * based on relationships, preferences, and custom configuration parameters.
// // // //  */

// // // // // Main orchestrator class
// // // // class SeatingArrangementSystem {
// // // //     constructor(guestsData, attireCategories, tableTypes, config) {
// // // //       this.guestsData = guestsData;
// // // //       this.attireCategories = attireCategories;
// // // //       this.tableTypes = tableTypes;
// // // //       this.config = config;
      
// // // //       // Initialize processors
// // // //       this.guestAnalyzer = new GuestAnalyzer(attireCategories);
// // // //       this.relationshipGraph = new RelationshipGraph();
// // // //       this.guestScorer = new GuestScorer(config);
// // // //       this.groupCreator = new GuestGroupCreator(config);
// // // //       this.tableAssigner = new TableAssigner(tableTypes, config);
// // // //     }
  
// // // //     generateSeatingPlan() {
// // // //       // Step 1: Analyze all guests and create enhanced profiles
// // // //       const guestProfiles = this.guestsData.map(guest => 
// // // //         this.guestAnalyzer.createGuestProfile(guest)
// // // //       );
  
// // // //       // Step 2: Create relationship network
// // // //       const relationshipNetwork = this.relationshipGraph.buildNetwork(guestProfiles);
  
// // // //       // Step 3: Score guests based on various criteria
// // // //       const scoredGuests = this.guestScorer.scoreGuests(guestProfiles, relationshipNetwork);
  
// // // //       // Step 4: Create logical groups of guests
// // // //       const guestGroups = this.groupCreator.createGroups(scoredGuests, relationshipNetwork);
  
// // // //       // Step 5: Assign groups to appropriate tables
// // // //       const seatingPlan = this.tableAssigner.assignTables(guestGroups, scoredGuests);
  
// // // //       // Step 6: Post-process the seating plan to ensure tables are properly utilized
// // // //       const optimizedPlan = this.optimizeTableUtilization(seatingPlan);
  
// // // //       return {
// // // //         seatingPlan: optimizedPlan,
// // // //         stats: this.generateStats(optimizedPlan),
// // // //         guests: scoredGuests,
// // // //         allGuests: this.getAllGuests(scoredGuests) // Include flattened list of all guests (primary + additional)
// // // //       };
// // // //     }
  
// // // //     optimizeTableUtilization(seatingPlan) {
// // // //       const tables = [...seatingPlan.tables];
      
// // // //       // Sort tables by occupancy rate (emptier tables first)
// // // //       tables.sort((a, b) => {
// // // //         const occupancyA = a.guests.length / a.capacity;
// // // //         const occupancyB = b.guests.length / b.capacity;
// // // //         return occupancyA - occupancyB;
// // // //       });
  
// // // //       // Find empty or under-utilized tables
// // // //       const emptyTables = tables.filter(table => table.guests.length === 0);
      
// // // //       // If we have empty tables, we should consolidate guests
// // // //       if (emptyTables.length > 0) {
// // // //         // Remove empty tables from the plan
// // // //         const reducedTables = tables.filter(table => table.guests.length > 0);
        
// // // //         // Update the seating plan
// // // //         return {
// // // //           ...seatingPlan,
// // // //           tables: reducedTables,
// // // //           unassignedGroups: seatingPlan.unassignedGroups || []
// // // //         };
// // // //       }
      
// // // //       return seatingPlan;
// // // //     }
  
// // // //     getAllGuests(scoredGuests) {
// // // //       // Flatten the list of guests to include both primary and additional guests
// // // //       const allGuests = [];
      
// // // //       scoredGuests.forEach(guest => {
// // // //         // Add primary guest
// // // //         allGuests.push(guest);
        
// // // //         // Add all additional guests with proper metadata
// // // //         if (guest.additionalGuests && guest.additionalGuests.length > 0) {
// // // //           guest.additionalGuests.forEach(additionalGuest => {
// // // //             allGuests.push({
// // // //               ...additionalGuest,
// // // //               isPlusOne: true,
// // // //               primaryGuestId: guest.id,
// // // //               // Inherit some properties from primary guest if not present
// // // //               side: additionalGuest.side || guest.side,
// // // //               relationshipToCouple: additionalGuest.relationship || 'Guest of ' + guest.relationshipToCouple,
// // // //               scores: additionalGuest.scores || guest.scores
// // // //             });
// // // //           });
// // // //         }
// // // //       });
      
// // // //       return allGuests;
// // // //     }
  
// // // //     generateStats(seatingPlan) {
// // // //       // Calculate statistics about the seating plan
// // // //       const totalTables = seatingPlan.tables.length;
// // // //       const totalGuests = seatingPlan.tables.reduce((sum, table) => sum + table.guests.length, 0);
      
// // // //       return {
// // // //         totalTables,
// // // //         totalGuests,
// // // //         tablesByType: this.countTablesByType(seatingPlan.tables),
// // // //         averageTableSize: totalGuests / totalTables
// // // //       };
// // // //     }
  
// // // //     countTablesByType(tables) {
// // // //       return tables.reduce((counts, table) => {
// // // //         counts[table.type] = (counts[table.type] || 0) + 1;
// // // //         return counts;
// // // //       }, {});
// // // //     }
// // // //   }
  
// // // //   /**
// // // //    * Responsible for analyzing guest data and creating enriched profiles
// // // //    * with additional metadata needed for the seating algorithm
// // // //    */
// // // //   class GuestAnalyzer {
// // // //     constructor(attireCategories) {
// // // //       this.attireCategories = attireCategories;
// // // //     }
  
// // // //     createGuestProfile(guest) {
// // // //       // Extract base info
// // // //       const profile = {
// // // //         id: guest.id,
// // // //         name: `${guest.name} ${guest.surname}`,
// // // //         firstName: guest.name,
// // // //         lastName: guest.surname,
// // // //         email: guest.email,
// // // //         phone: guest.phone,
        
// // // //         // Side and relationship info
// // // //         side: guest.connections.side,
// // // //         relationshipToCouple: guest.connections.relationshipToCouple,
        
// // // //         // RSVP status and participating events
// // // //         rsvpStatus: guest.eventParticipation.rsvpStatus,
// // // //         events: guest.eventParticipation.events,
        
// // // //         // Special requirements
// // // //         dietary: guest.specialRequirements.dietary,
// // // //         accessibility: guest.specialRequirements.accessibility,
// // // //         preferredFood: guest.specialRequirements.preferredFood,
// // // //         notes: guest.specialRequirements.notes,
        
// // // //         // Additional calculation fields
// // // //         isVip: this.determineVipStatus(guest),
// // // //         isConfirmed: guest.eventParticipation.rsvpStatus === "Confirmed",
// // // //         hasAccessibilityNeeds: guest.specialRequirements.accessibility,
        
// // // //         // Attire info 
// // // //         attire: this.extractAttireInfo(guest.attireSelections),
        
// // // //         // Calculate family group
// // // //         familyId: this.determineFamilyId(guest),
        
// // // //         // Process additional guests
// // // //         additionalGuests: this.processAdditionalGuests(guest.additionalGuests, guest.id),
        
// // // //         // Original data reference for any other needed info
// // // //         originalData: guest
// // // //       };
      
// // // //       return profile;
// // // //     }
  
// // // //     determineVipStatus(guest) {
// // // //       // Determine VIP status based on relationship, contributions, etc.
// // // //       const vipRelationships = ["Grandparent", "Parent", "Sibling", "Uncle", "Aunt"];
      
// // // //       // Check relationship
// // // //       if (vipRelationships.includes(guest.connections.relationshipToCouple)) {
// // // //         return true;
// // // //       }
      
// // // //       // Check financial contribution (if over 100,000 is VIP)
// // // //       const totalContribution = guest.contributions.monetary.reduce((sum, contrib) => sum + contrib.amount, 0);
// // // //       if (totalContribution > 100000) {
// // // //         return true;
// // // //       }
      
// // // //       return false;
// // // //     }
  
// // // //     extractAttireInfo(attireSelections) {
// // // //       if (!attireSelections || attireSelections.length === 0) {
// // // //         return null;
// // // //       }
      
// // // //       // Extract the primary attire info
// // // //       const primaryAttire = attireSelections[0];
      
// // // //       // Map attire selection to category
// // // //       const attireCategory = this.attireCategories.find(
// // // //         category => category.id === primaryAttire.attireId
// // // //       );
      
// // // //       return {
// // // //         id: primaryAttire.attireId,
// // // //         type: primaryAttire.attireType,
// // // //         category: attireCategory ? attireCategory.name : null,
// // // //         side: this.determineAttireSide(primaryAttire.attireType),
// // // //         ordered: primaryAttire.ordered
// // // //       };
// // // //     }
  
// // // //     determineAttireSide(attireType) {
// // // //       if (!attireType) return null;
      
// // // //       if (attireType.includes("Bride's Side")) {
// // // //         return "Bride";
// // // //       } else if (attireType.includes("Groom's Side")) {
// // // //         return "Groom";
// // // //       } else if (attireType.includes("Bridesmaid")) {
// // // //         return "Bride";
// // // //       } else if (attireType.includes("Groomsmen")) {
// // // //         return "Groom";
// // // //       } else {
// // // //         return "General";
// // // //       }
// // // //     }
  
// // // //     determineFamilyId(guest) {
// // // //       // Create a family ID based on surname and side
// // // //       return `${guest.surname.toLowerCase()}-${guest.connections.side.toLowerCase()}`;
// // // //     }
  
// // // //     processAdditionalGuests(additionalGuests, primaryGuestId) {
// // // //       if (!additionalGuests || additionalGuests.length === 0) {
// // // //         return [];
// // // //       }
      
// // // //       return additionalGuests.map(subGuest => ({
// // // //         id: subGuest.id,
// // // //         name: `${subGuest.name} ${subGuest.surname}`,
// // // //         firstName: subGuest.name,
// // // //         lastName: subGuest.surname,
// // // //         relationship: subGuest.relationship,
// // // //         primaryGuestId: primaryGuestId,
        
// // // //         // Event participation
// // // //         events: subGuest.events,
        
// // // //         // RSVP status - inherit from primary guest
// // // //         isConfirmed: true, // Assume confirmed if they're an additional guest
        
// // // //         // Special requirements
// // // //         dietary: subGuest.dietary || [],
// // // //         accessibility: subGuest.accessibility,
// // // //         hasAccessibilityNeeds: subGuest.accessibility,
// // // //         preferredFood: subGuest.preferredFood || [],
// // // //         notes: subGuest.notes,
        
// // // //         // Attire info
// // // //         attire: subGuest.attireSelected ? {
// // // //           type: subGuest.attireType,
// // // //           id: subGuest.attireCategoryId,
// // // //           side: this.determineAttireSide(subGuest.attireType)
// // // //         } : null,
        
// // // //         // Ensure they have a family ID for grouping
// // // //         familyId: subGuest.surname.toLowerCase() + '-additional'
// // // //       }));
// // // //     }
// // // //   }
  
// // // //   /**
// // // //    * Responsible for building a relationship graph between guests
// // // //    * to understand connections and groups
// // // //    */
// // // //   class RelationshipGraph {
// // // //     constructor() {
// // // //       this.graph = {
// // // //         nodes: {},
// // // //         edges: {}
// // // //       };
// // // //     }
  
// // // //     buildNetwork(guestProfiles) {
// // // //       // Initialize graph with all guests as nodes
// // // //       this.initializeNodes(guestProfiles);
      
// // // //       // Create family relationships
// // // //       this.createFamilyRelationships(guestProfiles);
      
// // // //       // Create side-based relationships (bride/groom side)
// // // //       this.createSideRelationships(guestProfiles);
      
// // // //       // Create attire-based relationships
// // // //       this.createAttireRelationships(guestProfiles);
      
// // // //       return this.graph;
// // // //     }
  
// // // //     initializeNodes(guestProfiles) {
// // // //       // Create a node for each primary guest
// // // //       guestProfiles.forEach(guest => {
// // // //         this.graph.nodes[guest.id] = {
// // // //           id: guest.id,
// // // //           name: guest.name,
// // // //           side: guest.side,
// // // //           familyId: guest.familyId,
// // // //           isVip: guest.isVip,
// // // //           isConfirmed: guest.isConfirmed,
// // // //           hasAccessibilityNeeds: guest.hasAccessibilityNeeds,
// // // //           connections: []
// // // //         };
        
// // // //         // Add connections to additional guests
// // // //         guest.additionalGuests.forEach(subGuest => {
// // // //           this.graph.nodes[subGuest.id] = {
// // // //             id: subGuest.id,
// // // //             name: subGuest.name,
// // // //             side: guest.side, // Inherit side from primary guest
// // // //             familyId: guest.familyId,
// // // //             isVip: guest.isVip, // Inherit VIP status
// // // //             isConfirmed: guest.isConfirmed,
// // // //             hasAccessibilityNeeds: subGuest.accessibility,
// // // //             isPlusOne: true,
// // // //             primaryGuestId: guest.id,
// // // //             connections: []
// // // //           };
          
// // // //           // Create strong edge between primary guest and their plus-one
// // // //           this.addEdge(guest.id, subGuest.id, {
// // // //             type: "family",
// // // //             relationship: subGuest.relationship,
// // // //             weight: 10 // Strong connection
// // // //           });
// // // //         });
// // // //       });
// // // //     }
  
// // // //     createFamilyRelationships(guestProfiles) {
// // // //       // Group guests by family ID
// // // //       const familyGroups = {};
      
// // // //       // Collect guests into family groups
// // // //       guestProfiles.forEach(guest => {
// // // //         if (!familyGroups[guest.familyId]) {
// // // //           familyGroups[guest.familyId] = [];
// // // //         }
        
// // // //         familyGroups[guest.familyId].push(guest.id);
        
// // // //         // Also add additional guests to the family group
// // // //         guest.additionalGuests.forEach(subGuest => {
// // // //           familyGroups[guest.familyId].push(subGuest.id);
// // // //         });
// // // //       });
      
// // // //       // Create edges between all members of each family
// // // //       Object.values(familyGroups).forEach(family => {
// // // //         if (family.length > 1) {
// // // //           // Create edges between all family members
// // // //           for (let i = 0; i < family.length; i++) {
// // // //             for (let j = i + 1; j < family.length; j++) {
// // // //               this.addEdge(family[i], family[j], {
// // // //                 type: "family",
// // // //                 weight: 9 // Strong family connection
// // // //               });
// // // //             }
// // // //           }
// // // //         }
// // // //       });
// // // //     }
  
// // // //     createSideRelationships(guestProfiles) {
// // // //       // Group guests by side (bride/groom)
// // // //       const sideGroups = {
// // // //         "Bride": [],
// // // //         "Groom": [],
// // // //         "Both": [],
// // // //         "General": []
// // // //       };
      
// // // //       // Collect guests by side
// // // //       guestProfiles.forEach(guest => {
// // // //         if (sideGroups[guest.side]) {
// // // //           sideGroups[guest.side].push(guest.id);
// // // //         } else {
// // // //           sideGroups["General"].push(guest.id);
// // // //         }
        
// // // //         // Also add additional guests to the appropriate side
// // // //         guest.additionalGuests.forEach(subGuest => {
// // // //           const side = subGuest.attire?.side || guest.side;
// // // //           if (sideGroups[side]) {
// // // //             sideGroups[side].push(subGuest.id);
// // // //           } else {
// // // //             sideGroups["General"].push(subGuest.id);
// // // //           }
// // // //         });
// // // //       });
      
// // // //       // Create moderate connections between people on the same side
// // // //       Object.entries(sideGroups).forEach(([side, members]) => {
// // // //         if (side !== "General" && members.length > 1) {
// // // //           // Create edges between all members of the same side
// // // //           for (let i = 0; i < members.length; i++) {
// // // //             for (let j = i + 1; j < members.length; j++) {
// // // //               // Only create an edge if they're not already connected more strongly
// // // //               if (!this.hasStrongerConnection(members[i], members[j], 4)) {
// // // //                 this.addEdge(members[i], members[j], {
// // // //                   type: "side",
// // // //                   side: side,
// // // //                   weight: 4 // Moderate connection for same side
// // // //                 });
// // // //               }
// // // //             }
// // // //           }
// // // //         }
// // // //       });
// // // //     }
  
// // // //     createAttireRelationships(guestProfiles) {
// // // //       // Group guests by attire type
// // // //       const attireGroups = {};
      
// // // //       // Collect guests by attire
// // // //       guestProfiles.forEach(guest => {
// // // //         if (guest.attire) {
// // // //           const attireId = guest.attire.id;
// // // //           if (!attireGroups[attireId]) {
// // // //             attireGroups[attireId] = [];
// // // //           }
// // // //           attireGroups[attireId].push(guest.id);
// // // //         }
        
// // // //         // Also add additional guests with attire
// // // //         guest.additionalGuests.forEach(subGuest => {
// // // //           if (subGuest.attire) {
// // // //             const attireId = subGuest.attire.id;
// // // //             if (!attireGroups[attireId]) {
// // // //               attireGroups[attireId] = [];
// // // //             }
// // // //             attireGroups[attireId].push(subGuest.id);
// // // //           }
// // // //         });
// // // //       });
      
// // // //       // Create weak connections between people with matching attire
// // // //       Object.values(attireGroups).forEach(members => {
// // // //         if (members.length > 1) {
// // // //           // Create edges between all members with matching attire
// // // //           for (let i = 0; i < members.length; i++) {
// // // //             for (let j = i + 1; j < members.length; j++) {
// // // //               // Only create an edge if they're not already connected more strongly
// // // //               if (!this.hasStrongerConnection(members[i], members[j], 3)) {
// // // //                 this.addEdge(members[i], members[j], {
// // // //                   type: "attire",
// // // //                   weight: 3 // Weak connection for matching attire
// // // //                 });
// // // //               }
// // // //             }
// // // //           }
// // // //         }
// // // //       });
// // // //     }
  
// // // //     addEdge(nodeA, nodeB, attributes) {
// // // //       // Create an ID for the edge
// // // //       const edgeId = [nodeA, nodeB].sort().join("-");
      
// // // //       // Only add the edge if it doesn't exist or has a lower weight
// // // //       if (!this.graph.edges[edgeId] || this.graph.edges[edgeId].weight < attributes.weight) {
// // // //         this.graph.edges[edgeId] = {
// // // //           source: nodeA,
// // // //           target: nodeB,
// // // //           ...attributes
// // // //         };
        
// // // //         // Add connection references to both nodes
// // // //         this.graph.nodes[nodeA].connections.push(nodeB);
// // // //         this.graph.nodes[nodeB].connections.push(nodeA);
// // // //       }
// // // //     }
  
// // // //     hasStrongerConnection(nodeA, nodeB, threshold) {
// // // //       // Check if there is already a connection with a weight higher than threshold
// // // //       const edgeId = [nodeA, nodeB].sort().join("-");
// // // //       return this.graph.edges[edgeId] && this.graph.edges[edgeId].weight > threshold;
// // // //     }
// // // //   }
  
// // // //   /**
// // // //    * Responsible for scoring guests based on various criteria
// // // //    * to determine seating priority and importance
// // // //    */
// // // //   class GuestScorer {
// // // //     constructor(config) {
// // // //       this.config = config;
// // // //     }
  
// // // //     scoreGuests(guestProfiles, relationshipNetwork) {
// // // //       return guestProfiles.map(guest => {
// // // //         // Calculate base score components
// // // //         const baseScore = this.calculateBaseScore(guest);
        
// // // //         // Calculate relationship score
// // // //         const relationshipScore = this.calculateRelationshipScore(guest, relationshipNetwork);
        
// // // //         // Calculate priority score based on configuration weights
// // // //         const priorityScore = this.calculatePriorityScore(guest, baseScore);
        
// // // //         // Merge scores with the guest profile
// // // //         return {
// // // //           ...guest,
// // // //           scores: {
// // // //             ...baseScore,
// // // //             relationshipScore,
// // // //             priorityScore,
// // // //             totalScore: priorityScore + relationshipScore
// // // //           }
// // // //         };
// // // //       });
// // // //     }
  
// // // //     calculateBaseScore(guest) {
// // // //       // Start with base scores
// // // //       const scores = {
// // // //         vipScore: guest.isVip ? 10 : 0,
// // // //         rsvpScore: guest.isConfirmed ? 10 : 0,
// // // //         sideScore: this.calculateSideScore(guest.side),
// // // //         accessibilityScore: guest.hasAccessibilityNeeds ? 10 : 0,
// // // //         foodScore: this.calculateFoodScore(guest.preferredFood, guest.dietary)
// // // //       };
      
// // // //       // Calculate composite scores
// // // //       scores.importanceScore = scores.vipScore + scores.rsvpScore * 0.5;
      
// // // //       return scores;
// // // //     }
  
// // // //     calculateSideScore(side) {
// // // //       // Score based on which side the guest belongs to
// // // //       switch(side) {
// // // //         case "Bride":
// // // //         case "Groom":
// // // //           return 8;
// // // //         case "Both":
// // // //           return 10;
// // // //         default:
// // // //           return 5;
// // // //       }
// // // //     }
  
// // // //     calculateFoodScore(preferredFood, dietary) {
// // // //       // Basic scoring for food preferences
// // // //       let score = 0;
      
// // // //       // Add points for having specific food preferences
// // // //       if (preferredFood && preferredFood.length > 0) {
// // // //         score += 3;
// // // //       }
      
// // // //       // Add points for dietary restrictions (more important to accommodate)
// // // //       if (dietary && dietary.length > 0) {
// // // //         score += 5;
// // // //       }
      
// // // //       return score;
// // // //     }
  
// // // //     calculateRelationshipScore(guest, relationshipNetwork) {
// // // //       // Calculate score based on network connections
// // // //       if (!relationshipNetwork.nodes[guest.id]) {
// // // //         return 0;
// // // //       }
      
// // // //       const node = relationshipNetwork.nodes[guest.id];
      
// // // //       // Count number of strong connections (weight > 7)
// // // //       let strongConnectionCount = 0;
// // // //       let totalConnectionWeight = 0;
      
// // // //       node.connections.forEach(connectedId => {
// // // //         const edgeId = [guest.id, connectedId].sort().join("-");
// // // //         const edge = relationshipNetwork.edges[edgeId];
        
// // // //         if (edge) {
// // // //           if (edge.weight > 7) {
// // // //             strongConnectionCount++;
// // // //           }
// // // //           totalConnectionWeight += edge.weight;
// // // //         }
// // // //       });
      
// // // //       // Calculate final relationship score
// // // //       return (strongConnectionCount * 2) + (totalConnectionWeight / 10);
// // // //     }
  
// // // //     calculatePriorityScore(guest, baseScore) {
// // // //       // Apply configuration weights to calculate priority score
// // // //       return (
// // // //         (baseScore.rsvpScore * this.config.rsvpPriority / 10) +
// // // //         (baseScore.sideScore * this.config.sideSeparationPriority / 10) +
// // // //         (baseScore.foodScore * this.config.foodPreferencePriority / 10) +
// // // //         (baseScore.vipScore * 0.8) + // VIP status always has high importance
// // // //         (baseScore.accessibilityScore * 0.9) // Accessibility needs always have high importance
// // // //       );
// // // //     }
// // // //   }
  
// // // //   /**
// // // //    * Responsible for creating logical groups of guests
// // // //    * that should be seated together
// // // //    */
// // // //   class GuestGroupCreator {
// // // //     constructor(config) {
// // // //       this.config = config;
// // // //     }
  
// // // //     createGroups(scoredGuests, relationshipNetwork) {
// // // //       // Map of guest IDs to their profiles for easy lookup
// // // //       const guestMap = {};
// // // //       scoredGuests.forEach(guest => {
// // // //         guestMap[guest.id] = guest;
        
// // // //         // Also map additional guests
// // // //         guest.additionalGuests.forEach(subGuest => {
// // // //           guestMap[subGuest.id] = {
// // // //             ...subGuest,
// // // //             scores: guest.scores // Inherit scores from primary guest
// // // //           };
// // // //         });
// // // //       });
      
// // // //       // Step 1: Create initial groups based on family relationships
// // // //       let groups = this.createInitialFamilyGroups(scoredGuests, guestMap, relationshipNetwork);
      
// // // //       // Step 2: Merge small groups based on relationship strength
// // // //       groups = this.mergeSmallGroups(groups, relationshipNetwork);
      
// // // //       // Step 3: Split oversized groups if needed
// // // //       groups = this.splitOversizedGroups(groups, relationshipNetwork);
      
// // // //       // Step 4: Balance groups based on size constraints
// // // //       groups = this.balanceGroups(groups);
      
// // // //       return groups;
// // // //     }
  
// // // //     createInitialFamilyGroups(scoredGuests, guestMap, relationshipNetwork) {
// // // //       // Map to track which guests have been assigned to groups
// // // //       const assignedGuests = new Set();
// // // //       const groups = [];
      
// // // //       // Process guests in order of priority (highest first)
// // // //       const sortedGuests = [...scoredGuests].sort((a, b) => 
// // // //         b.scores.totalScore - a.scores.totalScore
// // // //       );
      
// // // //       sortedGuests.forEach(primaryGuest => {
// // // //         // Skip if already assigned
// // // //         if (assignedGuests.has(primaryGuest.id)) {
// // // //           return;
// // // //         }
        
// // // //         // Start a new group with this guest
// // // //         const group = {
// // // //           id: `group-${groups.length + 1}`,
// // // //           members: [primaryGuest.id],
// // // //           side: primaryGuest.side,
// // // //           hasAccessibilityNeeds: primaryGuest.hasAccessibilityNeeds,
// // // //           isVip: primaryGuest.isVip,
// // // //           avgScore: primaryGuest.scores.totalScore,
// // // //           familyIds: new Set([primaryGuest.familyId])
// // // //         };
        
// // // //         // Add this guest's additional guests to the group
// // // //         primaryGuest.additionalGuests.forEach(subGuest => {
// // // //           group.members.push(subGuest.id);
// // // //           assignedGuests.add(subGuest.id);
          
// // // //           // Update group properties
// // // //           group.hasAccessibilityNeeds = group.hasAccessibilityNeeds || subGuest.accessibility;
// // // //         });
        
// // // //         // Try to add family members
// // // //         this.addFamilyMembersToGroup(
// // // //           primaryGuest, 
// // // //           group, 
// // // //           assignedGuests, 
// // // //           guestMap, 
// // // //           relationshipNetwork
// // // //         );
        
// // // //         // Add the completed group
// // // //         groups.push(group);
        
// // // //         // Mark primary guest as assigned
// // // //         assignedGuests.add(primaryGuest.id);
// // // //       });
      
// // // //       // Calculate average scores and stats for each group
// // // //       groups.forEach(group => {
// // // //         group.avgScore = group.members.reduce((sum, memberId) => {
// // // //           const member = guestMap[memberId];
// // // //           return sum + (member.scores?.totalScore || 0);
// // // //         }, 0) / group.members.length;
        
// // // //         group.totalMembers = group.members.length;
// // // //       });
      
// // // //       return groups;
// // // //     }
  
// // // //     addFamilyMembersToGroup(primary, group, assignedGuests, guestMap, relationshipNetwork) {
// // // //       // Get all connections from relationship network
// // // //       const node = relationshipNetwork.nodes[primary.id];
// // // //       if (!node) return;
      
// // // //       // Process each connection
// // // //       node.connections.forEach(connectedId => {
// // // //         // Skip if already assigned
// // // //         if (assignedGuests.has(connectedId)) {
// // // //           return;
// // // //         }
        
// // // //         const connectedGuest = guestMap[connectedId];
// // // //         if (!connectedGuest) return;
        
// // // //         // Check edge type and weight
// // // //         const edgeId = [primary.id, connectedId].sort().join("-");
// // // //         const edge = relationshipNetwork.edges[edgeId];
        
// // // //         // Add to group if it's a strong family connection
// // // //         if (edge && edge.type === "family" && edge.weight >= 7) {
// // // //           // Add to group
// // // //           group.members.push(connectedId);
// // // //           assignedGuests.add(connectedId);
          
// // // //           // Update group properties
// // // //           group.hasAccessibilityNeeds = group.hasAccessibilityNeeds || 
// // // //                                        connectedGuest.hasAccessibilityNeeds || 
// // // //                                        connectedGuest.accessibility;
// // // //           group.isVip = group.isVip || connectedGuest.isVip;
          
// // // //           if (connectedGuest.familyId) {
// // // //             group.familyIds.add(connectedGuest.familyId);
// // // //           }
          
// // // //           // Recursively add their +1s if they have them
// // // //           if (connectedGuest.additionalGuests) {
// // // //             connectedGuest.additionalGuests.forEach(subGuest => {
// // // //               if (!assignedGuests.has(subGuest.id)) {
// // // //                 group.members.push(subGuest.id);
// // // //                 assignedGuests.add(subGuest.id);
                
// // // //                 // Update group properties
// // // //                 group.hasAccessibilityNeeds = group.hasAccessibilityNeeds || subGuest.accessibility;
// // // //               }
// // // //             });
// // // //           }
// // // //         }
// // // //       });
// // // //     }
  
// // // //     mergeSmallGroups(groups, relationshipNetwork) {
// // // //       // Don't merge if prioritizing family integrity
// // // //       if (this.config.prioritizeKeepingFamiliesTogether) {
// // // //         return groups;
// // // //       }
      
// // // //       // Sort groups by size (smallest first)
// // // //       groups.sort((a, b) => a.members.length - b.members.length);
      
// // // //       const mergedGroups = [];
// // // //       const processedGroups = new Set();
      
// // // //       // Process each small group
// // // //       groups.forEach((group, idx) => {
// // // //         // Skip if already processed
// // // //         if (processedGroups.has(idx)) {
// // // //           return;
// // // //         }
        
// // // //         // If group is too small, try to merge
// // // //         if (group.members.length < this.config.minTableCapacity) {
// // // //           // Find the best group to merge with
// // // //           let bestMatchIdx = -1;
// // // //           let bestMatchScore = -1;
          
// // // //           for (let i = 0; i < groups.length; i++) {
// // // //             // Skip if same group or already processed
// // // //             if (i === idx || processedGroups.has(i)) {
// // // //               continue;
// // // //             }
            
// // // //             const targetGroup = groups[i];
            
// // // //             // Skip if combined size would be too large
// // // //             if (group.members.length + targetGroup.members.length > this.config.maxTableCapacity) {
// // // //               continue;
// // // //             }
            
// // // //             // Calculate compatibility score
// // // //             const compatibilityScore = this.calculateGroupCompatibility(
// // // //               group, 
// // // //               targetGroup,
// // // //               relationshipNetwork
// // // //             );
            
// // // //             if (compatibilityScore > bestMatchScore) {
// // // //               bestMatchScore = compatibilityScore;
// // // //               bestMatchIdx = i;
// // // //             }
// // // //           }
          
// // // //           // If found a good match, merge the groups
// // // //           if (bestMatchIdx >= 0 && bestMatchScore > 0) {
// // // //             const targetGroup = groups[bestMatchIdx];
            
// // // //             // Create merged group
// // // //             const mergedGroup = {
// // // //               id: `merged-${group.id}-${targetGroup.id}`,
// // // //               members: [...group.members, ...targetGroup.members],
// // // //               side: this.determineMergedSide(group.side, targetGroup.side),
// // // //               hasAccessibilityNeeds: group.hasAccessibilityNeeds || targetGroup.hasAccessibilityNeeds,
// // // //               isVip: group.isVip || targetGroup.isVip,
// // // //               avgScore: (group.avgScore * group.members.length + 
// // // //                         targetGroup.avgScore * targetGroup.members.length) / 
// // // //                         (group.members.length + targetGroup.members.length),
// // // //               familyIds: new Set([...group.familyIds, ...targetGroup.familyIds]),
// // // //               totalMembers: group.members.length + targetGroup.members.length
// // // //             };
            
// // // //             mergedGroups.push(mergedGroup);
            
// // // //             // Mark both groups as processed
// // // //             processedGroups.add(idx);
// // // //             processedGroups.add(bestMatchIdx);
// // // //           } else {
// // // //             // No good match, keep the group as is
// // // //             mergedGroups.push({ ...group });
// // // //             processedGroups.add(idx);
// // // //           }
// // // //         } else {
// // // //           // Group is big enough, keep as is
// // // //           mergedGroups.push({ ...group });
// // // //           processedGroups.add(idx);
// // // //         }
// // // //       });
      
// // // //       // Add any unprocessed groups
// // // //       groups.forEach((group, idx) => {
// // // //         if (!processedGroups.has(idx)) {
// // // //           mergedGroups.push({ ...group });
// // // //         }
// // // //       });
      
// // // //       return mergedGroups;
// // // //     }
  
// // // //     calculateGroupCompatibility(groupA, groupB, relationshipNetwork) {
// // // //       // Calculate how compatible two groups are for merging
      
// // // //       // Check side compatibility
// // // //       const sideCompatibility = this.config.strictSideSeparation && 
// // // //                                groupA.side !== groupB.side ? 0 : 1;
      
// // // //       if (sideCompatibility === 0) {
// // // //         return 0; // Incompatible sides
// // // //       }
      
// // // //       // Count existing connections between members
// // // //       let connectionCount = 0;
      
// // // //       groupA.members.forEach(memberA => {
// // // //         groupB.members.forEach(memberB => {
// // // //           const edgeId = [memberA, memberB].sort().join("-");
// // // //           if (relationshipNetwork.edges[edgeId]) {
// // // //             connectionCount += relationshipNetwork.edges[edgeId].weight;
// // // //           }
// // // //         });
// // // //       });
      
// // // //       // Calculate overall compatibility score
// // // //       const avgConnectionStrength = connectionCount / (groupA.members.length * groupB.members.length);
      
// // // //       return avgConnectionStrength * sideCompatibility;
// // // //     }
  
// // // //     determineMergedSide(sideA, sideB) {
// // // //       // Determine what side a merged group should be considered
// // // //       if (sideA === sideB) {
// // // //         return sideA;
// // // //       } else if (sideA === "Both" || sideB === "Both") {
// // // //         return "Both";
// // // //       } else {
// // // //         return "Mixed"; // A mix of bride and groom sides
// // // //       }
// // // //     }
  
// // // //     splitOversizedGroups(groups, relationshipNetwork) {
// // // //       // Check if splitting families is allowed
// // // //       if (!this.config.allowSplittingFamilies) {
// // // //         return groups;
// // // //       }
      
// // // //       const finalGroups = [];
      
// // // //       groups.forEach(group => {
// // // //         // If group is too large, split it
// // // //         if (group.members.length > this.config.maxTableCapacity) {
// // // //           // Use community detection to find natural splits
// // // //           const subgroups = this.findSubgroups(group, relationshipNetwork);
// // // //           finalGroups.push(...subgroups);
// // // //         } else {
// // // //           finalGroups.push(group);
// // // //         }
// // // //       });
      
// // // //       return finalGroups;
// // // //     }
  
// // // //     findSubgroups(group, relationshipNetwork) {
// // // //       // Extract subgraph of just this group's members
// // // //       const subgraph = {
// // // //         nodes: {},
// // // //         edges: {}
// // // //       };
      
// // // //       // Add nodes
// // // //       group.members.forEach(memberId => {
// // // //         if (relationshipNetwork.nodes[memberId]) {
// // // //           subgraph.nodes[memberId] = { ...relationshipNetwork.nodes[memberId] };
// // // //         }
// // // //       });
      
// // // //       // Add edges within this group
// // // //       group.members.forEach(memberA => {
// // // //         group.members.forEach(memberB => {
// // // //           if (memberA !== memberB) {
// // // //             const edgeId = [memberA, memberB].sort().join("-");
// // // //             if (relationshipNetwork.edges[edgeId]) {
// // // //               subgraph.edges[edgeId] = { ...relationshipNetwork.edges[edgeId] };
// // // //             }
// // // //           }
// // // //         });
// // // //       });
      
// // // //       // Use a simplified community detection approach (greedy modularity maximization)
// // // //       const communities = this.detectCommunities(subgraph, group.members);
      
// // // //       // Convert communities into new groups
// // // //       const subgroups = communities.map((community, idx) => {
// // // //         // Calculate new group properties
// // // //         const isVip = community.some(memberId => 
// // // //           relationshipNetwork.nodes[memberId]?.isVip
// // // //         );
        
// // // //         const hasAccessibilityNeeds = community.some(memberId => 
// // // //           relationshipNetwork.nodes[memberId]?.hasAccessibilityNeeds
// // // //         );
        
// // // //         // Determine side for the subgroup
// // // //         const sides = community.map(memberId => 
// // // //           relationshipNetwork.nodes[memberId]?.side
// // // //         ).filter(Boolean);
        
// // // //         const side = this.determinePredominantSide(sides);
        
// // // //         // Create the new group
// // // //         return {
// // // //           id: `${group.id}-split-${idx + 1}`,
// // // //           members: community,
// // // //           side,
// // // //           hasAccessibilityNeeds,
// // // //           isVip,
// // // //           avgScore: group.avgScore, // Inherit average score
// // // //           familyIds: new Set([...group.familyIds]), // Inherit family IDs
// // // //           totalMembers: community.length,
// // // //           splitFromGroup: group.id
// // // //         };
// // // //       });
      
// // // //       return subgroups;
// // // //     }
  
// // // //     detectCommunities(graph, members) {
// // // //       // Simplified greedy modularity-based community detection
// // // //       // Start with each node in its own community
// // // //       const communities = {};
// // // //       members.forEach(memberId => {
// // // //         if (graph.nodes[memberId]) {
// // // //           communities[memberId] = [memberId];
// // // //         }
// // // //       });
      
// // // //       // Iteratively merge communities based on connection strength
// // // //       let merged = true;
// // // //       while (merged && Object.keys(communities).length > 1) {
// // // //         merged = false;
        
// // // //         // Find the best merge candidates
// // // //         let bestMerge = null;
// // // //         let bestMergeScore = -1;
        
// // // //         const communityIds = Object.keys(communities);
        
// // // //         for (let i = 0; i < communityIds.length; i++) {
// // // //           for (let j = i + 1; j < communityIds.length; j++) {
// // // //             const communityA = communities[communityIds[i]];
// // // //             const communityB = communities[communityIds[j]];
            
// // // //             // Skip if merged community would be too large
// // // //             if (communityA.length + communityB.length > this.config.maxTableCapacity) {
// // // //               continue;
// // // //             }
            
// // // //             // Calculate connection strength between communities
// // // //             let connectionStrength = 0;
            
// // // //             communityA.forEach(memberA => {
// // // //               communityB.forEach(memberB => {
// // // //                 const edgeId = [memberA, memberB].sort().join("-");
// // // //                 if (graph.edges[edgeId]) {
// // // //                   connectionStrength += graph.edges[edgeId].weight;
// // // //                 }
// // // //               });
// // // //             });
            
// // // //             // Normalize by community sizes
// // // //             const score = connectionStrength / (communityA.length * communityB.length);
            
// // // //             if (score > bestMergeScore) {
// // // //               bestMergeScore = score;
// // // //               bestMerge = [communityIds[i], communityIds[j]];
// // // //             }
// // // //           }
// // // //         }
        
// // // //         // Merge the best candidates if found
// // // //         if (bestMerge && bestMergeScore > 0.3) { // Threshold for merging
// // // //           const [communityA, communityB] = bestMerge;
          
// // // //           // Create merged community
// // // //           communities[communityA] = [
// // // //             ...communities[communityA],
// // // //             ...communities[communityB]
// // // //           ];
          
// // // //           // Remove the merged community
// // // //           delete communities[communityB];
          
// // // //           merged = true;
// // // //         }
// // // //       }
      
// // // //       return Object.values(communities);
// // // //     }
  
// // // //     determinePredominantSide(sides) {
// // // //       // Count occurrences of each side
// // // //       const counts = sides.reduce((acc, side) => {
// // // //         acc[side] = (acc[side] || 0) + 1;
// // // //         return acc;
// // // //       }, {});
      
// // // //       // Find the most common side
// // // //       let predominantSide = "General";
// // // //       let maxCount = 0;
      
// // // //       Object.entries(counts).forEach(([side, count]) => {
// // // //         if (count > maxCount) {
// // // //           maxCount = count;
// // // //           predominantSide = side;
// // // //         }
// // // //       });
      
// // // //       return predominantSide;
// // // //     }
    
// // // //     balanceGroups(groups) {
// // // //       // Balance group sizes if needed
// // // //       if (!this.config.balanceTableSizes) {
// // // //         return groups;
// // // //       }
      
// // // //       const balancedGroups = [...groups];
      
// // // //       // Sort by size (largest first)
// // // //       balancedGroups.sort((a, b) => b.members.length - a.members.length);
      
// // // //       // Identify too-small groups
// // // //       const smallGroups = balancedGroups.filter(
// // // //         group => group.members.length < this.config.minTableCapacity
// // // //       );
      
// // // //       // Distribute members from large groups to small ones if possible
// // // //       if (smallGroups.length > 0) {
// // // //         for (let i = 0; i < balancedGroups.length; i++) {
// // // //           const largeGroup = balancedGroups[i];
          
// // // //           // Skip if not large enough to donate members
// // // //           if (largeGroup.members.length <= this.config.standardTableCapacity) {
// // // //             continue;
// // // //           }
          
// // // //           // Identify members that could potentially be moved
// // // //           // (prefer members without strong family ties to the group)
// // // //           const movableMembers = this.identifyMovableMembers(largeGroup);
          
// // // //           // Try to move members to small groups
// // // //           for (const smallGroup of smallGroups) {
// // // //             // Skip if small group is now large enough
// // // //             if (smallGroup.members.length >= this.config.minTableCapacity) {
// // // //               continue;
// // // //             }
            
// // // //             // Calculate how many members are needed
// // // //             const neededMembers = this.config.minTableCapacity - smallGroup.members.length;
            
// // // //             // Find compatible members to move
// // // //             const compatibleMembers = this.findCompatibleMembers(
// // // //               movableMembers, 
// // // //               smallGroup,
// // // //               neededMembers
// // // //             );
            
// // // //             // Move the members
// // // //             compatibleMembers.forEach(memberId => {
// // // //               // Remove from large group
// // // //               largeGroup.members = largeGroup.members.filter(id => id !== memberId);
              
// // // //               // Add to small group
// // // //               smallGroup.members.push(memberId);
              
// // // //               // Remove from movable members
// // // //               movableMembers.splice(movableMembers.indexOf(memberId), 1);
// // // //             });
            
// // // //             // Update group sizes
// // // //             largeGroup.totalMembers = largeGroup.members.length;
// // // //             smallGroup.totalMembers = smallGroup.members.length;
            
// // // //             // Stop if large group is now at or below standard capacity
// // // //             if (largeGroup.members.length <= this.config.standardTableCapacity) {
// // // //               break;
// // // //             }
// // // //           }
// // // //         }
// // // //       }
      
// // // //       return balancedGroups;
// // // //     }
  
// // // //     identifyMovableMembers(group) {
// // // //       // Identify members that could be moved to other groups
// // // //       // (prefer non-family members or those with weaker connections)
      
// // // //       // For this simplified implementation, just return a copy of all members
// // // //       // In a real implementation, you'd analyze the connection strengths and family ties
// // // //       return [...group.members];
// // // //     }
  
// // // //     findCompatibleMembers(movableMembers, targetGroup, count) {
// // // //       // In a real implementation, you'd find members most compatible with the target group
// // // //       // For this simplified version, just take the first n members
// // // //       return movableMembers.slice(0, count);
// // // //     }
// // // //   }
  
// // // //   /**
// // // //    * Responsible for assigning guest groups to appropriate tables
// // // //    * and optimizing the overall arrangement
// // // //    */
// // // //   class TableAssigner {
// // // //     constructor(tableTypes, config) {
// // // //       this.tableTypes = tableTypes;
// // // //       this.config = config;
// // // //     }
  
// // // //     assignTables(guestGroups, scoredGuests) {
// // // //       // Step 1: Determine the number and types of tables needed
// // // //       const tableRequirements = this.calculateTableRequirements(guestGroups);
      
// // // //       // Step 2: Create the actual tables
// // // //       const tables = this.createTables(tableRequirements);
      
// // // //       // Step 3: Sort guest groups by special needs and importance
// // // //       const sortedGroups = this.sortGroupsByPriority(guestGroups);
      
// // // //       // Step 4: Assign groups to tables
// // // //       const assignments = this.assignGroupsToTables(sortedGroups, tables);
      
// // // //       // Step 5: Optimize placement within tables
// // // //       const optimizedPlan = this.optimizePlacement(assignments);
      
// // // //       return optimizedPlan;
// // // //     }
  
// // // //     calculateTableRequirements(guestGroups) {
// // // //       // Count total guests
// // // //       const totalGuests = guestGroups.reduce((sum, group) => sum + group.totalMembers, 0);
      
// // // //       // Count special needs
// // // //       const vipGuests = guestGroups.filter(group => group.isVip).reduce(
// // // //         (sum, group) => sum + group.totalMembers, 0
// // // //       );
      
// // // //       const accessibilityGuests = guestGroups.filter(
// // // //         group => group.hasAccessibilityNeeds
// // // //       ).reduce((sum, group) => sum + group.totalMembers, 0);
      
// // // //       // Calculate table requirements
// // // //       const requirements = {
// // // //         headTable: 1, // Always have one head table
// // // //         vipTables: Math.ceil(vipGuests / this.config.vipTableCapacity),
// // // //         accessibilityTables: Math.ceil(accessibilityGuests / this.config.accessibilityTableCapacity),
// // // //         standardTables: 0
// // // //       };
      
// // // //       // Calculate remaining guests
// // // //       const remainingGuests = totalGuests - vipGuests - accessibilityGuests;
      
// // // //       // Determine standard tables needed
// // // //       requirements.standardTables = Math.ceil(remainingGuests / this.config.standardTableCapacity);
      
// // // //       // Add buffer tables if specified
// // // //       const bufferTables = Math.ceil(
// // // //         (requirements.vipTables + requirements.accessibilityTables + requirements.standardTables) *
// // // //         (this.config.capacityBuffer / 100)
// // // //       );
      
// // // //       requirements.standardTables += bufferTables;
      
// // // //       return requirements;
// // // //     }
  
// // // //     createTables(tableRequirements) {
// // // //       const tables = [];
      
// // // //       // Create head table (smaller - just for bride, groom, and close wedding party)
// // // //       tables.push({
// // // //         id: "table-head",
// // // //         type: "Head Table",
// // // //         capacity: 6, // Smaller head table size focused on wedding party
// // // //         assignedGuests: [],
// // // //         priority: 100, // Highest priority
// // // //         specialPurpose: "wedding-party"
// // // //       });
      
// // // //       // Create family tables
// // // //       tables.push({
// // // //         id: "table-family-bride",
// // // //         type: "Family Tables",
// // // //         capacity: 8, // Standard capacity
// // // //         assignedGuests: [],
// // // //         priority: 95, // Very high priority
// // // //         side: "Bride",
// // // //         specialPurpose: "bride-family"
// // // //       });
      
// // // //       tables.push({
// // // //         id: "table-family-groom",
// // // //         type: "Family Tables",
// // // //         capacity: 8, // Standard capacity
// // // //         assignedGuests: [],
// // // //         priority: 95, // Very high priority
// // // //         side: "Groom",
// // // //         specialPurpose: "groom-family"
// // // //       });
      
// // // //       // Create VIP tables
// // // //       for (let i = 0; i < tableRequirements.vipTables; i++) {
// // // //         tables.push({
// // // //           id: `table-vip-${i + 1}`,
// // // //           type: "VIP Table",
// // // //           capacity: this.config.vipTableCapacity,
// // // //           assignedGuests: [],
// // // //           priority: 90 // High priority
// // // //         });
// // // //       }
      
// // // //       // Create accessibility tables
// // // //       for (let i = 0; i < tableRequirements.accessibilityTables; i++) {
// // // //         tables.push({
// // // //           id: `table-access-${i + 1}`,
// // // //           type: "Reserved Tables", // Use the "Reserved Tables" type for accessibility
// // // //           capacity: this.config.accessibilityTableCapacity,
// // // //           assignedGuests: [],
// // // //           isAccessible: true,
// // // //           priority: 85 // High priority
// // // //         });
// // // //       }
      
// // // //       // Create standard tables
// // // //       for (let i = 0; i < tableRequirements.standardTables; i++) {
// // // //         tables.push({
// // // //           id: `table-std-${i + 1}`,
// // // //           type: "General Guest Tables",
// // // //           capacity: this.config.standardTableCapacity,
// // // //           assignedGuests: [],
// // // //           priority: 50 // Standard priority
// // // //         });
// // // //       }
      
// // // //       return tables;
// // // //     }
  
// // // //     sortGroupsByPriority(guestGroups) {
// // // //       // Copy the groups to avoid modifying originals
// // // //       const sortedGroups = [...guestGroups];
      
// // // //       // Sort by:
// // // //       // 1. Accessibility needs (highest)
// // // //       // 2. VIP status
// // // //       // 3. Group size (larger first)
// // // //       // 4. Average score
// // // //       sortedGroups.sort((a, b) => {
// // // //         if (a.hasAccessibilityNeeds !== b.hasAccessibilityNeeds) {
// // // //           return a.hasAccessibilityNeeds ? -1 : 1;
// // // //         }
        
// // // //         if (a.isVip !== b.isVip) {
// // // //           return a.isVip ? -1 : 1;
// // // //         }
        
// // // //         if (a.totalMembers !== b.totalMembers) {
// // // //           return b.totalMembers - a.totalMembers;
// // // //         }
        
// // // //         return b.avgScore - a.avgScore;
// // // //       });
      
// // // //       return sortedGroups;
// // // //     }
  
// // // //     assignGroupsToTables(sortedGroups, tables) {
// // // //       // Create a copy of tables to work with
// // // //       const workingTables = tables.map(table => ({
// // // //         ...table,
// // // //         remainingCapacity: table.capacity,
// // // //         guests: []
// // // //       }));
      
// // // //       // Track which groups have been assigned
// // // //       const assignedGroups = new Set();
      
// // // //       // ------ PRIORITIZED SEATING PASSES ------
      
// // // //       // First pass: Focus on assigning bride's family to bride's family table
// // // //       this.assignGroupsToTableBySide(sortedGroups, workingTables, assignedGroups, "Bride", "bride-family");
      
// // // //       // Second pass: Focus on assigning groom's family to groom's family table
// // // //       this.assignGroupsToTableBySide(sortedGroups, workingTables, assignedGroups, "Groom", "groom-family");
      
// // // //       // Third pass: handle accessibility needs
// // // //       sortedGroups.forEach(group => {
// // // //         if (group.hasAccessibilityNeeds && !assignedGroups.has(group.id)) {
// // // //           // Find accessibility tables with enough capacity
// // // //           const accessibleTables = workingTables.filter(
// // // //             table => table.isAccessible && table.remainingCapacity >= group.totalMembers
// // // //           );
          
// // // //           if (accessibleTables.length > 0) {
// // // //             // Sort by remaining capacity (choose the best fit)
// // // //             accessibleTables.sort((a, b) => a.remainingCapacity - b.remainingCapacity);
            
// // // //             // Assign to the best-fit table
// // // //             const targetTable = accessibleTables[0];
// // // //             targetTable.guests = [...targetTable.guests, ...group.members];
// // // //             targetTable.remainingCapacity -= group.totalMembers;
            
// // // //             assignedGroups.add(group.id);
// // // //           }
// // // //         }
// // // //       });
      
// // // //       // Fourth pass: handle VIP groups
// // // //       sortedGroups.forEach(group => {
// // // //         if (group.isVip && !assignedGroups.has(group.id)) {
// // // //           // Find VIP tables with enough capacity
// // // //           const vipTables = workingTables.filter(
// // // //             table => table.type === "VIP Table" && 
// // // //                    table.remainingCapacity >= group.totalMembers
// // // //           );
          
// // // //           if (vipTables.length > 0) {
// // // //             // Sort by remaining capacity (choose the best fit)
// // // //             vipTables.sort((a, b) => a.remainingCapacity - b.remainingCapacity);
            
// // // //             // Assign to the best-fit table
// // // //             const targetTable = vipTables[0];
// // // //             targetTable.guests = [...targetTable.guests, ...group.members];
// // // //             targetTable.remainingCapacity -= group.totalMembers;
            
// // // //             assignedGroups.add(group.id);
// // // //           }
// // // //         }
// // // //       });
      
// // // //       // Fifth pass: assign remaining groups to available tables
// // // //       sortedGroups.forEach(group => {
// // // //         if (!assignedGroups.has(group.id)) {
// // // //           // Find tables with enough capacity
// // // //           let eligibleTables = workingTables.filter(
// // // //             table => table.remainingCapacity >= group.totalMembers
// // // //           );
          
// // // //           // Skip head table for general assignment
// // // //           eligibleTables = eligibleTables.filter(table => 
// // // //             table.id !== "table-head" && 
// // // //             !table.specialPurpose
// // // //           );
          
// // // //           if (eligibleTables.length > 0) {
// // // //             // Sort by table type priority and remaining capacity
// // // //             eligibleTables.sort((a, b) => {
// // // //               if (a.priority !== b.priority) {
// // // //                 return b.priority - a.priority;
// // // //               }
              
// // // //               // Prefer tables with more similar guests (by side)
// // // //               if (group.side && a.side === group.side && b.side !== group.side) {
// // // //                 return -1;
// // // //               }
// // // //               if (group.side && b.side === group.side && a.side !== group.side) {
// // // //                 return 1;
// // // //               }
              
// // // //               // Then focus on best space utilization
// // // //               return a.remainingCapacity - b.remainingCapacity;
// // // //             });
            
// // // //             // Assign to the best-fit table
// // // //             const targetTable = eligibleTables[0];
// // // //             targetTable.guests = [...targetTable.guests, ...group.members];
// // // //             targetTable.remainingCapacity -= group.totalMembers;
            
// // // //             assignedGroups.add(group.id);
// // // //           }
// // // //         }
// // // //       });
      
// // // //       // Final pass: assign any remaining groups by splitting if necessary
// // // //       sortedGroups.forEach(group => {
// // // //         if (!assignedGroups.has(group.id) && this.config.allowSplittingFamilies) {
// // // //           // We need to split this group
// // // //           const members = [...group.members];
          
// // // //           while (members.length > 0) {
// // // //             // Find table with largest remaining capacity
// // // //             let availableTables = workingTables.filter(table => 
// // // //               table.remainingCapacity > 0 && 
// // // //               table.id !== "table-head" && 
// // // //               !table.specialPurpose
// // // //             );
            
// // // //             if (availableTables.length === 0) {
// // // //               // No more room anywhere - would need to create more tables
// // // //               // For now, just warn about this
// // // //               console.warn(`No more room for ${members.length} members from group ${group.id}`);
// // // //               break;
// // // //             }
            
// // // //             // Sort by remaining capacity
// // // //             availableTables.sort((a, b) => b.remainingCapacity - a.remainingCapacity);
            
// // // //             const targetTable = availableTables[0];
// // // //             const membersToMove = members.splice(0, targetTable.remainingCapacity);
            
// // // //             targetTable.guests = [...targetTable.guests, ...membersToMove];
// // // //             targetTable.remainingCapacity -= membersToMove.length;
// // // //           }
          
// // // //           assignedGroups.add(group.id);
// // // //         }
// // // //       });
      
// // // //       // Final step: manually assign any VIPs/wedding party to head table if still empty
// // // //       if (workingTables[0].guests.length === 0) {
// // // //         // Find the highest-ranked VIPs to place at head table
// // // //         const assignedVIPGuests = this.selectTopVIPsForHeadTable(sortedGroups, workingTables[0].capacity);
        
// // // //         if (assignedVIPGuests.length > 0) {
// // // //           workingTables[0].guests = assignedVIPGuests;
// // // //           workingTables[0].remainingCapacity = workingTables[0].capacity - assignedVIPGuests.length;
// // // //         }
// // // //       }
      
// // // //       // Ensure no empty tables in final assignment
// // // //       const nonEmptyTables = workingTables.filter(table => table.guests.length > 0);
      
// // // //       // Check if any groups remain unassigned
// // // //       const unassignedGroups = sortedGroups.filter(group => !assignedGroups.has(group.id));
      
// // // //       if (unassignedGroups.length > 0) {
// // // //         console.warn(`Warning: ${unassignedGroups.length} groups couldn't be assigned to tables`);
// // // //       }
      
// // // //       // Convert the working tables back to the expected format
// // // //       return {
// // // //         tables: nonEmptyTables.map(table => ({
// // // //           id: table.id,
// // // //           type: table.type,
// // // //           capacity: table.capacity,
// // // //           guests: table.guests,
// // // //           remainingCapacity: table.remainingCapacity,
// // // //           isAccessible: table.isAccessible,
// // // //           side: table.side,
// // // //           specialPurpose: table.specialPurpose
// // // //         })),
// // // //         unassignedGroups: unassignedGroups.map(group => group.id)
// // // //       };
// // // //     }
    
// // // //     assignGroupsToTableBySide(groups, tables, assignedGroups, side, specialPurpose) {
// // // //       // Find the appropriate table
// // // //       const targetTable = tables.find(t => t.specialPurpose === specialPurpose);
// // // //       if (!targetTable) return;
      
// // // //       // Find groups from this side
// // // //       const sideGroups = groups.filter(g => 
// // // //         g.side === side && 
// // // //         !assignedGroups.has(g.id)
// // // //       );
      
// // // //       // Sort by importance
// // // //       sideGroups.sort((a, b) => b.avgScore - a.avgScore);
      
// // // //       // Assign groups until the table is full
// // // //       for (const group of sideGroups) {
// // // //         // Skip if too large for remaining capacity
// // // //         if (group.totalMembers > targetTable.remainingCapacity) continue;
        
// // // //         // Assign the group
// // // //         targetTable.guests = [...targetTable.guests, ...group.members];
// // // //         targetTable.remainingCapacity -= group.totalMembers;
// // // //         assignedGroups.add(group.id);
        
// // // //         // Stop if table is full
// // // //         if (targetTable.remainingCapacity <= 0) break;
// // // //       }
// // // //     }
    
// // // //     selectTopVIPsForHeadTable(groups, maxCapacity) {
// // // //       // Flatten all guest IDs
// // // //       const allGuestIds = [];
// // // //       groups.forEach(group => {
// // // //         group.members.forEach(memberId => {
// // // //           allGuestIds.push({
// // // //             id: memberId,
// // // //             groupId: group.id,
// // // //             score: group.avgScore,
// // // //             isVip: group.isVip
// // // //           });
// // // //         });
// // // //       });
      
// // // //       // Sort by VIP status and score
// // // //       allGuestIds.sort((a, b) => {
// // // //         if (a.isVip !== b.isVip) {
// // // //           return a.isVip ? -1 : 1;
// // // //         }
// // // //         return b.score - a.score;
// // // //       });
      
// // // //       // Take the top VIPs based on capacity
// // // //       return allGuestIds.slice(0, maxCapacity).map(g => g.id);
// // // //     }
  
// // // //     optimizePlacement(assignments) {
// // // //       // In a real implementation, this would optimize guest placement within tables
// // // //       // For this simplified version, return the assignments as is
// // // //       return assignments;
// // // //     }
// // // //   }
  
// // // //   // Usage example
// // // //   function createSeatingPlan(guestsData, attireCategories, tableTypes, config) {
// // // //     const seatingSystem = new SeatingArrangementSystem(
// // // //       guestsData, 
// // // //       attireCategories, 
// // // //       tableTypes, 
// // // //       config
// // // //     );
    
// // // //     return seatingSystem.generateSeatingPlan();
// // // //   }

// // // /**
// // //  * Nigerian Wedding Intelligent Seating Algorithm
// // //  * A modular system that creates optimal seating arrangements for wedding guests
// // //  * based on relationships, preferences, and custom configuration parameters.
// // //  */

// // // // Main orchestrator class
// // // class SeatingArrangementSystem {
// // //     constructor(guestsData, attireCategories, tableTypes, config) {
// // //       this.guestsData = guestsData;
// // //       this.attireCategories = attireCategories;
// // //       this.tableTypes = tableTypes;
// // //       this.config = config;
      
// // //       // Initialize processors
// // //       this.guestAnalyzer = new GuestAnalyzer(attireCategories);
// // //       this.relationshipGraph = new RelationshipGraph();
// // //       this.guestScorer = new GuestScorer(config);
// // //       this.groupCreator = new GuestGroupCreator(config);
// // //       this.tableAssigner = new TableAssigner(tableTypes, config);
// // //     }
  
// // //     generateSeatingPlan() {
// // //       // Step 1: Analyze all guests and create enhanced profiles
// // //       const guestProfiles = this.guestsData.map(guest => 
// // //         this.guestAnalyzer.createGuestProfile(guest)
// // //       );
  
// // //       // Step 2: Create relationship network
// // //       const relationshipNetwork = this.relationshipGraph.buildNetwork(guestProfiles);
  
// // //       // Step 3: Score guests based on various criteria
// // //       const scoredGuests = this.guestScorer.scoreGuests(guestProfiles, relationshipNetwork);
  
// // //       // Step 4: Create logical groups of guests
// // //       const guestGroups = this.groupCreator.createGroups(scoredGuests, relationshipNetwork);
  
// // //       // Step 5: Assign groups to appropriate tables
// // //       const seatingPlan = this.tableAssigner.assignTables(guestGroups, scoredGuests);
  
// // //       // Step 6: Post-process the seating plan to ensure tables are properly utilized
// // //       const optimizedPlan = this.optimizeTableUtilization(seatingPlan);
  
// // //       return {
// // //         seatingPlan: optimizedPlan,
// // //         stats: this.generateStats(optimizedPlan),
// // //         guests: scoredGuests,
// // //         allGuests: this.getAllGuests(scoredGuests) // Include flattened list of all guests (primary + additional)
// // //       };
// // //     }
  
// // //     optimizeTableUtilization(seatingPlan) {
// // //       const tables = [...seatingPlan.tables];
      
// // //       // Sort tables by occupancy rate (emptier tables first)
// // //       tables.sort((a, b) => {
// // //         const occupancyA = a.guests.length / a.capacity;
// // //         const occupancyB = b.guests.length / b.capacity;
// // //         return occupancyA - occupancyB;
// // //       });
  
// // //       // Find empty or under-utilized tables
// // //       const emptyTables = tables.filter(table => table.guests.length === 0);
      
// // //       // If we have empty tables, we should consolidate guests
// // //       if (emptyTables.length > 0) {
// // //         // Remove empty tables from the plan
// // //         const reducedTables = tables.filter(table => table.guests.length > 0);
        
// // //         // Update the seating plan
// // //         return {
// // //           ...seatingPlan,
// // //           tables: reducedTables,
// // //           unassignedGroups: seatingPlan.unassignedGroups || []
// // //         };
// // //       }
      
// // //       return seatingPlan;
// // //     }
  
// // //     getAllGuests(scoredGuests) {
// // //       // Flatten the list of guests to include both primary and additional guests
// // //       const allGuests = [];
      
// // //       scoredGuests.forEach(guest => {
// // //         // Add primary guest
// // //         allGuests.push(guest);
        
// // //         // Add all additional guests with proper metadata
// // //         if (guest.additionalGuests && guest.additionalGuests.length > 0) {
// // //           guest.additionalGuests.forEach(additionalGuest => {
// // //             allGuests.push({
// // //               ...additionalGuest,
// // //               isPlusOne: true,
// // //               primaryGuestId: guest.id,
// // //               // Inherit some properties from primary guest if not present
// // //               side: additionalGuest.side || guest.side,
// // //               relationshipToCouple: additionalGuest.relationship || 'Guest of ' + guest.relationshipToCouple,
// // //               scores: additionalGuest.scores || guest.scores
// // //             });
// // //           });
// // //         }
// // //       });
      
// // //       return allGuests;
// // //     }
  
// // //     generateStats(seatingPlan) {
// // //       // Calculate statistics about the seating plan
// // //       const totalTables = seatingPlan.tables.length;
// // //       const totalGuests = seatingPlan.tables.reduce((sum, table) => sum + table.guests.length, 0);
      
// // //       return {
// // //         totalTables,
// // //         totalGuests,
// // //         tablesByType: this.countTablesByType(seatingPlan.tables),
// // //         averageTableSize: totalGuests / totalTables
// // //       };
// // //     }
  
// // //     countTablesByType(tables) {
// // //       return tables.reduce((counts, table) => {
// // //         counts[table.type] = (counts[table.type] || 0) + 1;
// // //         return counts;
// // //       }, {});
// // //     }
// // //   }
  
// // //   /**
// // //    * Responsible for analyzing guest data and creating enriched profiles
// // //    * with additional metadata needed for the seating algorithm
// // //    */
// // //   class GuestAnalyzer {
// // //     constructor(attireCategories) {
// // //       this.attireCategories = attireCategories;
// // //     }
  
// // //     createGuestProfile(guest) {
// // //       // Extract base info
// // //       const profile = {
// // //         id: guest.id,
// // //         name: `${guest.name} ${guest.surname}`,
// // //         firstName: guest.name,
// // //         lastName: guest.surname,
// // //         email: guest.email,
// // //         phone: guest.phone,
        
// // //         // Side and relationship info
// // //         side: guest.connections.side,
// // //         relationshipToCouple: guest.connections.relationshipToCouple,
        
// // //         // RSVP status and participating events
// // //         rsvpStatus: guest.eventParticipation.rsvpStatus,
// // //         events: guest.eventParticipation.events,
        
// // //         // Special requirements
// // //         dietary: guest.specialRequirements.dietary,
// // //         accessibility: guest.specialRequirements.accessibility,
// // //         preferredFood: guest.specialRequirements.preferredFood,
// // //         notes: guest.specialRequirements.notes,
        
// // //         // Additional calculation fields
// // //         isVip: this.determineVipStatus(guest),
// // //         isConfirmed: guest.eventParticipation.rsvpStatus === "Confirmed",
// // //         hasAccessibilityNeeds: guest.specialRequirements.accessibility,
        
// // //         // Attire info 
// // //         attire: this.extractAttireInfo(guest.attireSelections),
        
// // //         // Calculate family group
// // //         familyId: this.determineFamilyId(guest),
        
// // //         // Is this a bride or groom?
// // //         isBrideOrGroom: this.isBrideOrGroom(guest),
        
// // //         // Process additional guests
// // //         additionalGuests: this.processAdditionalGuests(guest.additionalGuests, guest.id),
        
// // //         // Original data reference for any other needed info
// // //         originalData: guest
// // //       };
      
// // //       return profile;
// // //     }
  
// // //     determineVipStatus(guest) {
// // //       // Special case - if they're the bride or groom, they're definitely VIP
// // //       if (guest.connections.relationshipToCouple === "Bride" || 
// // //           guest.connections.relationshipToCouple === "Groom") {
// // //         return true;
// // //       }
      
// // //       // Wedding party members are VIPs
// // //       const weddingPartyRoles = ["Best Man", "Maid of Honor", "Bridesmaid", "Groomsman"];
// // //       if (weddingPartyRoles.includes(guest.connections.relationshipToCouple)) {
// // //         return true;
// // //       }
      
// // //       // Determine VIP status based on relationship, contributions, etc.
// // //       const vipRelationships = ["Grandparent", "Parent", "Sibling", "Uncle", "Aunt"];
      
// // //       // Check relationship
// // //       if (vipRelationships.includes(guest.connections.relationshipToCouple)) {
// // //         return true;
// // //       }
      
// // //       // Check financial contribution (if over 100,000 is VIP)
// // //       const totalContribution = guest.contributions.monetary.reduce((sum, contrib) => sum + contrib.amount, 0);
// // //       if (totalContribution > 100000) {
// // //         return true;
// // //       }
      
// // //       return false;
// // //     }
  
// // //     isBrideOrGroom(guest) {
// // //       return guest.connections.relationshipToCouple === "Bride" || 
// // //              guest.connections.relationshipToCouple === "Groom";
// // //     }
  
// // //     extractAttireInfo(attireSelections) {
// // //       if (!attireSelections || attireSelections.length === 0) {
// // //         return null;
// // //       }
      
// // //       // Extract the primary attire info
// // //       const primaryAttire = attireSelections[0];
      
// // //       // Map attire selection to category
// // //       const attireCategory = this.attireCategories.find(
// // //         category => category.id === primaryAttire.attireId
// // //       );
      
// // //       return {
// // //         id: primaryAttire.attireId,
// // //         type: primaryAttire.attireType,
// // //         category: attireCategory ? attireCategory.name : null,
// // //         side: this.determineAttireSide(primaryAttire.attireType),
// // //         ordered: primaryAttire.ordered
// // //       };
// // //     }
  
// // //     determineAttireSide(attireType) {
// // //       if (!attireType) return null;
      
// // //       if (attireType.includes("Bride's Side")) {
// // //         return "Bride";
// // //       } else if (attireType.includes("Groom's Side")) {
// // //         return "Groom";
// // //       } else if (attireType.includes("Bridesmaid")) {
// // //         return "Bride";
// // //       } else if (attireType.includes("Groomsmen")) {
// // //         return "Groom";
// // //       } else {
// // //         return "General";
// // //       }
// // //     }
  
// // //     determineFamilyId(guest) {
// // //       // Create a family ID based on surname and side
// // //       return `${guest.surname.toLowerCase()}-${guest.connections.side.toLowerCase()}`;
// // //     }
  
// // //     processAdditionalGuests(additionalGuests, primaryGuestId) {
// // //       if (!additionalGuests || additionalGuests.length === 0) {
// // //         return [];
// // //       }
      
// // //       return additionalGuests.map(subGuest => ({
// // //         id: subGuest.id,
// // //         name: `${subGuest.name} ${subGuest.surname}`,
// // //         firstName: subGuest.name,
// // //         lastName: subGuest.surname,
// // //         relationship: subGuest.relationship,
// // //         primaryGuestId: primaryGuestId,
        
// // //         // Event participation
// // //         events: subGuest.events,
        
// // //         // RSVP status - inherit from primary guest
// // //         isConfirmed: true, // Assume confirmed if they're an additional guest
        
// // //         // Special requirements
// // //         dietary: subGuest.dietary || [],
// // //         accessibility: subGuest.accessibility,
// // //         hasAccessibilityNeeds: subGuest.accessibility,
// // //         preferredFood: subGuest.preferredFood || [],
// // //         notes: subGuest.notes,
        
// // //         // Attire info
// // //         attire: subGuest.attireSelected ? {
// // //           type: subGuest.attireType,
// // //           id: subGuest.attireCategoryId,
// // //           side: this.determineAttireSide(subGuest.attireType)
// // //         } : null,
        
// // //         // Ensure they have a family ID for grouping
// // //         familyId: subGuest.surname.toLowerCase() + '-additional'
// // //       }));
// // //     }
// // //   }
  
// // //   /**
// // //    * Responsible for building a relationship graph between guests
// // //    * to understand connections and groups
// // //    */
// // //   class RelationshipGraph {
// // //     constructor() {
// // //       this.graph = {
// // //         nodes: {},
// // //         edges: {}
// // //       };
// // //     }
  
// // //     buildNetwork(guestProfiles) {
// // //       // Initialize graph with all guests as nodes
// // //       this.initializeNodes(guestProfiles);
      
// // //       // Create family relationships
// // //       this.createFamilyRelationships(guestProfiles);
      
// // //       // Create side-based relationships (bride/groom side)
// // //       this.createSideRelationships(guestProfiles);
      
// // //       // Create attire-based relationships
// // //       this.createAttireRelationships(guestProfiles);
      
// // //       return this.graph;
// // //     }
  
// // //     initializeNodes(guestProfiles) {
// // //       // Create a node for each primary guest
// // //       guestProfiles.forEach(guest => {
// // //         this.graph.nodes[guest.id] = {
// // //           id: guest.id,
// // //           name: guest.name,
// // //           side: guest.side,
// // //           familyId: guest.familyId,
// // //           isVip: guest.isVip,
// // //           isConfirmed: guest.isConfirmed,
// // //           hasAccessibilityNeeds: guest.hasAccessibilityNeeds,
// // //           connections: []
// // //         };
        
// // //         // Add connections to additional guests
// // //         guest.additionalGuests.forEach(subGuest => {
// // //           this.graph.nodes[subGuest.id] = {
// // //             id: subGuest.id,
// // //             name: subGuest.name,
// // //             side: guest.side, // Inherit side from primary guest
// // //             familyId: guest.familyId,
// // //             isVip: guest.isVip, // Inherit VIP status
// // //             isConfirmed: guest.isConfirmed,
// // //             hasAccessibilityNeeds: subGuest.accessibility,
// // //             isPlusOne: true,
// // //             primaryGuestId: guest.id,
// // //             connections: []
// // //           };
          
// // //           // Create strong edge between primary guest and their plus-one
// // //           this.addEdge(guest.id, subGuest.id, {
// // //             type: "family",
// // //             relationship: subGuest.relationship,
// // //             weight: 10 // Strong connection
// // //           });
// // //         });
// // //       });
// // //     }
  
// // //     createFamilyRelationships(guestProfiles) {
// // //       // Group guests by family ID
// // //       const familyGroups = {};
      
// // //       // Collect guests into family groups
// // //       guestProfiles.forEach(guest => {
// // //         if (!familyGroups[guest.familyId]) {
// // //           familyGroups[guest.familyId] = [];
// // //         }
        
// // //         familyGroups[guest.familyId].push(guest.id);
        
// // //         // Also add additional guests to the family group
// // //         guest.additionalGuests.forEach(subGuest => {
// // //           familyGroups[guest.familyId].push(subGuest.id);
// // //         });
// // //       });
      
// // //       // Create edges between all members of each family
// // //       Object.values(familyGroups).forEach(family => {
// // //         if (family.length > 1) {
// // //           // Create edges between all family members
// // //           for (let i = 0; i < family.length; i++) {
// // //             for (let j = i + 1; j < family.length; j++) {
// // //               this.addEdge(family[i], family[j], {
// // //                 type: "family",
// // //                 weight: 9 // Strong family connection
// // //               });
// // //             }
// // //           }
// // //         }
// // //       });
// // //     }
  
// // //     createSideRelationships(guestProfiles) {
// // //       // Group guests by side (bride/groom)
// // //       const sideGroups = {
// // //         "Bride": [],
// // //         "Groom": [],
// // //         "Both": [],
// // //         "General": []
// // //       };
      
// // //       // Collect guests by side
// // //       guestProfiles.forEach(guest => {
// // //         if (sideGroups[guest.side]) {
// // //           sideGroups[guest.side].push(guest.id);
// // //         } else {
// // //           sideGroups["General"].push(guest.id);
// // //         }
        
// // //         // Also add additional guests to the appropriate side
// // //         guest.additionalGuests.forEach(subGuest => {
// // //           const side = subGuest.attire?.side || guest.side;
// // //           if (sideGroups[side]) {
// // //             sideGroups[side].push(subGuest.id);
// // //           } else {
// // //             sideGroups["General"].push(subGuest.id);
// // //           }
// // //         });
// // //       });
      
// // //       // Create moderate connections between people on the same side
// // //       Object.entries(sideGroups).forEach(([side, members]) => {
// // //         if (side !== "General" && members.length > 1) {
// // //           // Create edges between all members of the same side
// // //           for (let i = 0; i < members.length; i++) {
// // //             for (let j = i + 1; j < members.length; j++) {
// // //               // Only create an edge if they're not already connected more strongly
// // //               if (!this.hasStrongerConnection(members[i], members[j], 4)) {
// // //                 this.addEdge(members[i], members[j], {
// // //                   type: "side",
// // //                   side: side,
// // //                   weight: 4 // Moderate connection for same side
// // //                 });
// // //               }
// // //             }
// // //           }
// // //         }
// // //       });
// // //     }
  
// // //     createAttireRelationships(guestProfiles) {
// // //       // Group guests by attire type
// // //       const attireGroups = {};
      
// // //       // Collect guests by attire
// // //       guestProfiles.forEach(guest => {
// // //         if (guest.attire) {
// // //           const attireId = guest.attire.id;
// // //           if (!attireGroups[attireId]) {
// // //             attireGroups[attireId] = [];
// // //           }
// // //           attireGroups[attireId].push(guest.id);
// // //         }
        
// // //         // Also add additional guests with attire
// // //         guest.additionalGuests.forEach(subGuest => {
// // //           if (subGuest.attire) {
// // //             const attireId = subGuest.attire.id;
// // //             if (!attireGroups[attireId]) {
// // //               attireGroups[attireId] = [];
// // //             }
// // //             attireGroups[attireId].push(subGuest.id);
// // //           }
// // //         });
// // //       });
      
// // //       // Create weak connections between people with matching attire
// // //       Object.values(attireGroups).forEach(members => {
// // //         if (members.length > 1) {
// // //           // Create edges between all members with matching attire
// // //           for (let i = 0; i < members.length; i++) {
// // //             for (let j = i + 1; j < members.length; j++) {
// // //               // Only create an edge if they're not already connected more strongly
// // //               if (!this.hasStrongerConnection(members[i], members[j], 3)) {
// // //                 this.addEdge(members[i], members[j], {
// // //                   type: "attire",
// // //                   weight: 3 // Weak connection for matching attire
// // //                 });
// // //               }
// // //             }
// // //           }
// // //         }
// // //       });
// // //     }
  
// // //     addEdge(nodeA, nodeB, attributes) {
// // //       // Create an ID for the edge
// // //       const edgeId = [nodeA, nodeB].sort().join("-");
      
// // //       // Only add the edge if it doesn't exist or has a lower weight
// // //       if (!this.graph.edges[edgeId] || this.graph.edges[edgeId].weight < attributes.weight) {
// // //         this.graph.edges[edgeId] = {
// // //           source: nodeA,
// // //           target: nodeB,
// // //           ...attributes
// // //         };
        
// // //         // Add connection references to both nodes
// // //         this.graph.nodes[nodeA].connections.push(nodeB);
// // //         this.graph.nodes[nodeB].connections.push(nodeA);
// // //       }
// // //     }
  
// // //     hasStrongerConnection(nodeA, nodeB, threshold) {
// // //       // Check if there is already a connection with a weight higher than threshold
// // //       const edgeId = [nodeA, nodeB].sort().join("-");
// // //       return this.graph.edges[edgeId] && this.graph.edges[edgeId].weight > threshold;
// // //     }
// // //   }
  
// // //   /**
// // //    * Responsible for scoring guests based on various criteria
// // //    * to determine seating priority and importance
// // //    */
// // //   class GuestScorer {
// // //     constructor(config) {
// // //       this.config = config;
// // //     }
  
// // //     scoreGuests(guestProfiles, relationshipNetwork) {
// // //       return guestProfiles.map(guest => {
// // //         // Calculate base score components
// // //         const baseScore = this.calculateBaseScore(guest);
        
// // //         // Calculate relationship score
// // //         const relationshipScore = this.calculateRelationshipScore(guest, relationshipNetwork);
        
// // //         // Calculate priority score based on configuration weights
// // //         const priorityScore = this.calculatePriorityScore(guest, baseScore);
        
// // //         // Merge scores with the guest profile
// // //         return {
// // //           ...guest,
// // //           scores: {
// // //             ...baseScore,
// // //             relationshipScore,
// // //             priorityScore,
// // //             totalScore: priorityScore + relationshipScore
// // //           }
// // //         };
// // //       });
// // //     }
  
// // //     calculateBaseScore(guest) {
// // //       // Start with base scores
// // //       const scores = {
// // //         vipScore: guest.isVip ? 10 : 0,
// // //         rsvpScore: guest.isConfirmed ? 10 : 0,
// // //         sideScore: this.calculateSideScore(guest.side),
// // //         accessibilityScore: guest.hasAccessibilityNeeds ? 10 : 0,
// // //         foodScore: this.calculateFoodScore(guest.preferredFood, guest.dietary)
// // //       };
      
// // //       // Calculate composite scores
// // //       scores.importanceScore = scores.vipScore + scores.rsvpScore * 0.5;
      
// // //       return scores;
// // //     }
  
// // //     calculateSideScore(side) {
// // //       // Score based on which side the guest belongs to
// // //       switch(side) {
// // //         case "Bride":
// // //         case "Groom":
// // //           return 8;
// // //         case "Both":
// // //           return 10;
// // //         default:
// // //           return 5;
// // //       }
// // //     }
  
// // //     calculateFoodScore(preferredFood, dietary) {
// // //       // Basic scoring for food preferences
// // //       let score = 0;
      
// // //       // Add points for having specific food preferences
// // //       if (preferredFood && preferredFood.length > 0) {
// // //         score += 3;
// // //       }
      
// // //       // Add points for dietary restrictions (more important to accommodate)
// // //       if (dietary && dietary.length > 0) {
// // //         score += 5;
// // //       }
      
// // //       return score;
// // //     }
  
// // //     calculateRelationshipScore(guest, relationshipNetwork) {
// // //       // Calculate score based on network connections
// // //       if (!relationshipNetwork.nodes[guest.id]) {
// // //         return 0;
// // //       }
      
// // //       const node = relationshipNetwork.nodes[guest.id];
      
// // //       // Count number of strong connections (weight > 7)
// // //       let strongConnectionCount = 0;
// // //       let totalConnectionWeight = 0;
      
// // //       node.connections.forEach(connectedId => {
// // //         const edgeId = [guest.id, connectedId].sort().join("-");
// // //         const edge = relationshipNetwork.edges[edgeId];
        
// // //         if (edge) {
// // //           if (edge.weight > 7) {
// // //             strongConnectionCount++;
// // //           }
// // //           totalConnectionWeight += edge.weight;
// // //         }
// // //       });
      
// // //       // Calculate final relationship score
// // //       return (strongConnectionCount * 2) + (totalConnectionWeight / 10);
// // //     }
  
// // //     calculatePriorityScore(guest, baseScore) {
// // //       // Apply configuration weights to calculate priority score
// // //       return (
// // //         (baseScore.rsvpScore * this.config.rsvpPriority / 10) +
// // //         (baseScore.sideScore * this.config.sideSeparationPriority / 10) +
// // //         (baseScore.foodScore * this.config.foodPreferencePriority / 10) +
// // //         (baseScore.vipScore * 0.8) + // VIP status always has high importance
// // //         (baseScore.accessibilityScore * 0.9) // Accessibility needs always have high importance
// // //       );
// // //     }
// // //   }
  
// // //   /**
// // //    * Responsible for creating logical groups of guests
// // //    * that should be seated together
// // //    */
// // //   class GuestGroupCreator {
// // //     constructor(config) {
// // //       this.config = config;
// // //     }
  
// // //     createGroups(scoredGuests, relationshipNetwork) {
// // //       // Map of guest IDs to their profiles for easy lookup
// // //       const guestMap = {};
// // //       scoredGuests.forEach(guest => {
// // //         guestMap[guest.id] = guest;
        
// // //         // Also map additional guests
// // //         guest.additionalGuests.forEach(subGuest => {
// // //           guestMap[subGuest.id] = {
// // //             ...subGuest,
// // //             scores: guest.scores // Inherit scores from primary guest
// // //           };
// // //         });
// // //       });
      
// // //       // Step 1: Create initial groups based on family relationships
// // //       let groups = this.createInitialFamilyGroups(scoredGuests, guestMap, relationshipNetwork);
      
// // //       // Step 2: Merge small groups based on relationship strength
// // //       groups = this.mergeSmallGroups(groups, relationshipNetwork);
      
// // //       // Step 3: Split oversized groups if needed
// // //       groups = this.splitOversizedGroups(groups, relationshipNetwork);
      
// // //       // Step 4: Balance groups based on size constraints
// // //       groups = this.balanceGroups(groups);
      
// // //       return groups;
// // //     }
  
// // //     createInitialFamilyGroups(scoredGuests, guestMap, relationshipNetwork) {
// // //       // Map to track which guests have been assigned to groups
// // //       const assignedGuests = new Set();
// // //       const groups = [];
      
// // //       // Process guests in order of priority (highest first)
// // //       const sortedGuests = [...scoredGuests].sort((a, b) => 
// // //         b.scores.totalScore - a.scores.totalScore
// // //       );
      
// // //       sortedGuests.forEach(primaryGuest => {
// // //         // Skip if already assigned
// // //         if (assignedGuests.has(primaryGuest.id)) {
// // //           return;
// // //         }
        
// // //         // Start a new group with this guest
// // //         const group = {
// // //           id: `group-${groups.length + 1}`,
// // //           members: [primaryGuest.id],
// // //           side: primaryGuest.side,
// // //           hasAccessibilityNeeds: primaryGuest.hasAccessibilityNeeds,
// // //           isVip: primaryGuest.isVip,
// // //           avgScore: primaryGuest.scores.totalScore,
// // //           familyIds: new Set([primaryGuest.familyId])
// // //         };
        
// // //         // Add this guest's additional guests to the group
// // //         primaryGuest.additionalGuests.forEach(subGuest => {
// // //           group.members.push(subGuest.id);
// // //           assignedGuests.add(subGuest.id);
          
// // //           // Update group properties
// // //           group.hasAccessibilityNeeds = group.hasAccessibilityNeeds || subGuest.accessibility;
// // //         });
        
// // //         // Try to add family members
// // //         this.addFamilyMembersToGroup(
// // //           primaryGuest, 
// // //           group, 
// // //           assignedGuests, 
// // //           guestMap, 
// // //           relationshipNetwork
// // //         );
        
// // //         // Add the completed group
// // //         groups.push(group);
        
// // //         // Mark primary guest as assigned
// // //         assignedGuests.add(primaryGuest.id);
// // //       });
      
// // //       // Calculate average scores and stats for each group
// // //       groups.forEach(group => {
// // //         group.avgScore = group.members.reduce((sum, memberId) => {
// // //           const member = guestMap[memberId];
// // //           return sum + (member.scores?.totalScore || 0);
// // //         }, 0) / group.members.length;
        
// // //         group.totalMembers = group.members.length;
// // //       });
      
// // //       return groups;
// // //     }
  
// // //     addFamilyMembersToGroup(primary, group, assignedGuests, guestMap, relationshipNetwork) {
// // //       // Get all connections from relationship network
// // //       const node = relationshipNetwork.nodes[primary.id];
// // //       if (!node) return;
      
// // //       // Process each connection
// // //       node.connections.forEach(connectedId => {
// // //         // Skip if already assigned
// // //         if (assignedGuests.has(connectedId)) {
// // //           return;
// // //         }
        
// // //         const connectedGuest = guestMap[connectedId];
// // //         if (!connectedGuest) return;
        
// // //         // Check edge type and weight
// // //         const edgeId = [primary.id, connectedId].sort().join("-");
// // //         const edge = relationshipNetwork.edges[edgeId];
        
// // //         // Add to group if it's a strong family connection
// // //         if (edge && edge.type === "family" && edge.weight >= 7) {
// // //           // Add to group
// // //           group.members.push(connectedId);
// // //           assignedGuests.add(connectedId);
          
// // //           // Update group properties
// // //           group.hasAccessibilityNeeds = group.hasAccessibilityNeeds || 
// // //                                        connectedGuest.hasAccessibilityNeeds || 
// // //                                        connectedGuest.accessibility;
// // //           group.isVip = group.isVip || connectedGuest.isVip;
          
// // //           if (connectedGuest.familyId) {
// // //             group.familyIds.add(connectedGuest.familyId);
// // //           }
          
// // //           // Recursively add their +1s if they have them
// // //           if (connectedGuest.additionalGuests) {
// // //             connectedGuest.additionalGuests.forEach(subGuest => {
// // //               if (!assignedGuests.has(subGuest.id)) {
// // //                 group.members.push(subGuest.id);
// // //                 assignedGuests.add(subGuest.id);
                
// // //                 // Update group properties
// // //                 group.hasAccessibilityNeeds = group.hasAccessibilityNeeds || subGuest.accessibility;
// // //               }
// // //             });
// // //           }
// // //         }
// // //       });
// // //     }
  
// // //     mergeSmallGroups(groups, relationshipNetwork) {
// // //       // Don't merge if prioritizing family integrity
// // //       if (this.config.prioritizeKeepingFamiliesTogether) {
// // //         return groups;
// // //       }
      
// // //       // Sort groups by size (smallest first)
// // //       groups.sort((a, b) => a.members.length - b.members.length);
      
// // //       const mergedGroups = [];
// // //       const processedGroups = new Set();
      
// // //       // Process each small group
// // //       groups.forEach((group, idx) => {
// // //         // Skip if already processed
// // //         if (processedGroups.has(idx)) {
// // //           return;
// // //         }
        
// // //         // If group is too small, try to merge
// // //         if (group.members.length < this.config.minTableCapacity) {
// // //           // Find the best group to merge with
// // //           let bestMatchIdx = -1;
// // //           let bestMatchScore = -1;
          
// // //           for (let i = 0; i < groups.length; i++) {
// // //             // Skip if same group or already processed
// // //             if (i === idx || processedGroups.has(i)) {
// // //               continue;
// // //             }
            
// // //             const targetGroup = groups[i];
            
// // //             // Skip if combined size would be too large
// // //             if (group.members.length + targetGroup.members.length > this.config.maxTableCapacity) {
// // //               continue;
// // //             }
            
// // //             // Calculate compatibility score
// // //             const compatibilityScore = this.calculateGroupCompatibility(
// // //               group, 
// // //               targetGroup,
// // //               relationshipNetwork
// // //             );
            
// // //             if (compatibilityScore > bestMatchScore) {
// // //               bestMatchScore = compatibilityScore;
// // //               bestMatchIdx = i;
// // //             }
// // //           }
          
// // //           // If found a good match, merge the groups
// // //           if (bestMatchIdx >= 0 && bestMatchScore > 0) {
// // //             const targetGroup = groups[bestMatchIdx];
            
// // //             // Create merged group
// // //             const mergedGroup = {
// // //               id: `merged-${group.id}-${targetGroup.id}`,
// // //               members: [...group.members, ...targetGroup.members],
// // //               side: this.determineMergedSide(group.side, targetGroup.side),
// // //               hasAccessibilityNeeds: group.hasAccessibilityNeeds || targetGroup.hasAccessibilityNeeds,
// // //               isVip: group.isVip || targetGroup.isVip,
// // //               avgScore: (group.avgScore * group.members.length + 
// // //                         targetGroup.avgScore * targetGroup.members.length) / 
// // //                         (group.members.length + targetGroup.members.length),
// // //               familyIds: new Set([...group.familyIds, ...targetGroup.familyIds]),
// // //               totalMembers: group.members.length + targetGroup.members.length
// // //             };
            
// // //             mergedGroups.push(mergedGroup);
            
// // //             // Mark both groups as processed
// // //             processedGroups.add(idx);
// // //             processedGroups.add(bestMatchIdx);
// // //           } else {
// // //             // No good match, keep the group as is
// // //             mergedGroups.push({ ...group });
// // //             processedGroups.add(idx);
// // //           }
// // //         } else {
// // //           // Group is big enough, keep as is
// // //           mergedGroups.push({ ...group });
// // //           processedGroups.add(idx);
// // //         }
// // //       });
      
// // //       // Add any unprocessed groups
// // //       groups.forEach((group, idx) => {
// // //         if (!processedGroups.has(idx)) {
// // //           mergedGroups.push({ ...group });
// // //         }
// // //       });
      
// // //       return mergedGroups;
// // //     }
  
// // //     calculateGroupCompatibility(groupA, groupB, relationshipNetwork) {
// // //       // Calculate how compatible two groups are for merging
      
// // //       // Check side compatibility
// // //       const sideCompatibility = this.config.strictSideSeparation && 
// // //                                groupA.side !== groupB.side ? 0 : 1;
      
// // //       if (sideCompatibility === 0) {
// // //         return 0; // Incompatible sides
// // //       }
      
// // //       // Count existing connections between members
// // //       let connectionCount = 0;
      
// // //       groupA.members.forEach(memberA => {
// // //         groupB.members.forEach(memberB => {
// // //           const edgeId = [memberA, memberB].sort().join("-");
// // //           if (relationshipNetwork.edges[edgeId]) {
// // //             connectionCount += relationshipNetwork.edges[edgeId].weight;
// // //           }
// // //         });
// // //       });
      
// // //       // Calculate overall compatibility score
// // //       const avgConnectionStrength = connectionCount / (groupA.members.length * groupB.members.length);
      
// // //       return avgConnectionStrength * sideCompatibility;
// // //     }
  
// // //     determineMergedSide(sideA, sideB) {
// // //       // Determine what side a merged group should be considered
// // //       if (sideA === sideB) {
// // //         return sideA;
// // //       } else if (sideA === "Both" || sideB === "Both") {
// // //         return "Both";
// // //       } else {
// // //         return "Mixed"; // A mix of bride and groom sides
// // //       }
// // //     }
  
// // //     splitOversizedGroups(groups, relationshipNetwork) {
// // //       // Check if splitting families is allowed
// // //       if (!this.config.allowSplittingFamilies) {
// // //         return groups;
// // //       }
      
// // //       const finalGroups = [];
      
// // //       groups.forEach(group => {
// // //         // If group is too large, split it
// // //         if (group.members.length > this.config.maxTableCapacity) {
// // //           // Use community detection to find natural splits
// // //           const subgroups = this.findSubgroups(group, relationshipNetwork);
// // //           finalGroups.push(...subgroups);
// // //         } else {
// // //           finalGroups.push(group);
// // //         }
// // //       });
      
// // //       return finalGroups;
// // //     }
  
// // //     findSubgroups(group, relationshipNetwork) {
// // //       // Extract subgraph of just this group's members
// // //       const subgraph = {
// // //         nodes: {},
// // //         edges: {}
// // //       };
      
// // //       // Add nodes
// // //       group.members.forEach(memberId => {
// // //         if (relationshipNetwork.nodes[memberId]) {
// // //           subgraph.nodes[memberId] = { ...relationshipNetwork.nodes[memberId] };
// // //         }
// // //       });
      
// // //       // Add edges within this group
// // //       group.members.forEach(memberA => {
// // //         group.members.forEach(memberB => {
// // //           if (memberA !== memberB) {
// // //             const edgeId = [memberA, memberB].sort().join("-");
// // //             if (relationshipNetwork.edges[edgeId]) {
// // //               subgraph.edges[edgeId] = { ...relationshipNetwork.edges[edgeId] };
// // //             }
// // //           }
// // //         });
// // //       });
      
// // //       // Use a simplified community detection approach (greedy modularity maximization)
// // //       const communities = this.detectCommunities(subgraph, group.members);
      
// // //       // Convert communities into new groups
// // //       const subgroups = communities.map((community, idx) => {
// // //         // Calculate new group properties
// // //         const isVip = community.some(memberId => 
// // //           relationshipNetwork.nodes[memberId]?.isVip
// // //         );
        
// // //         const hasAccessibilityNeeds = community.some(memberId => 
// // //           relationshipNetwork.nodes[memberId]?.hasAccessibilityNeeds
// // //         );
        
// // //         // Determine side for the subgroup
// // //         const sides = community.map(memberId => 
// // //           relationshipNetwork.nodes[memberId]?.side
// // //         ).filter(Boolean);
        
// // //         const side = this.determinePredominantSide(sides);
        
// // //         // Create the new group
// // //         return {
// // //           id: `${group.id}-split-${idx + 1}`,
// // //           members: community,
// // //           side,
// // //           hasAccessibilityNeeds,
// // //           isVip,
// // //           avgScore: group.avgScore, // Inherit average score
// // //           familyIds: new Set([...group.familyIds]), // Inherit family IDs
// // //           totalMembers: community.length,
// // //           splitFromGroup: group.id
// // //         };
// // //       });
      
// // //       return subgroups;
// // //     }
  
// // //     detectCommunities(graph, members) {
// // //       // Simplified greedy modularity-based community detection
// // //       // Start with each node in its own community
// // //       const communities = {};
// // //       members.forEach(memberId => {
// // //         if (graph.nodes[memberId]) {
// // //           communities[memberId] = [memberId];
// // //         }
// // //       });
      
// // //       // Iteratively merge communities based on connection strength
// // //       let merged = true;
// // //       while (merged && Object.keys(communities).length > 1) {
// // //         merged = false;
        
// // //         // Find the best merge candidates
// // //         let bestMerge = null;
// // //         let bestMergeScore = -1;
        
// // //         const communityIds = Object.keys(communities);
        
// // //         for (let i = 0; i < communityIds.length; i++) {
// // //           for (let j = i + 1; j < communityIds.length; j++) {
// // //             const communityA = communities[communityIds[i]];
// // //             const communityB = communities[communityIds[j]];
            
// // //             // Skip if merged community would be too large
// // //             if (communityA.length + communityB.length > this.config.maxTableCapacity) {
// // //               continue;
// // //             }
            
// // //             // Calculate connection strength between communities
// // //             let connectionStrength = 0;
            
// // //             communityA.forEach(memberA => {
// // //               communityB.forEach(memberB => {
// // //                 const edgeId = [memberA, memberB].sort().join("-");
// // //                 if (graph.edges[edgeId]) {
// // //                   connectionStrength += graph.edges[edgeId].weight;
// // //                 }
// // //               });
// // //             });
            
// // //             // Normalize by community sizes
// // //             const score = connectionStrength / (communityA.length * communityB.length);
            
// // //             if (score > bestMergeScore) {
// // //               bestMergeScore = score;
// // //               bestMerge = [communityIds[i], communityIds[j]];
// // //             }
// // //           }
// // //         }
        
// // //         // Merge the best candidates if found
// // //         if (bestMerge && bestMergeScore > 0.3) { // Threshold for merging
// // //           const [communityA, communityB] = bestMerge;
          
// // //           // Create merged community
// // //           communities[communityA] = [
// // //             ...communities[communityA],
// // //             ...communities[communityB]
// // //           ];
          
// // //           // Remove the merged community
// // //           delete communities[communityB];
          
// // //           merged = true;
// // //         }
// // //       }
      
// // //       return Object.values(communities);
// // //     }
  
// // //     determinePredominantSide(sides) {
// // //       // Count occurrences of each side
// // //       const counts = sides.reduce((acc, side) => {
// // //         acc[side] = (acc[side] || 0) + 1;
// // //         return acc;
// // //       }, {});
      
// // //       // Find the most common side
// // //       let predominantSide = "General";
// // //       let maxCount = 0;
      
// // //       Object.entries(counts).forEach(([side, count]) => {
// // //         if (count > maxCount) {
// // //           maxCount = count;
// // //           predominantSide = side;
// // //         }
// // //       });
      
// // //       return predominantSide;
// // //     }
    
// // //     balanceGroups(groups) {
// // //       // Balance group sizes if needed
// // //       if (!this.config.balanceTableSizes) {
// // //         return groups;
// // //       }
      
// // //       const balancedGroups = [...groups];
      
// // //       // Sort by size (largest first)
// // //       balancedGroups.sort((a, b) => b.members.length - a.members.length);
      
// // //       // Identify too-small groups
// // //       const smallGroups = balancedGroups.filter(
// // //         group => group.members.length < this.config.minTableCapacity
// // //       );
      
// // //       // Distribute members from large groups to small ones if possible
// // //       if (smallGroups.length > 0) {
// // //         for (let i = 0; i < balancedGroups.length; i++) {
// // //           const largeGroup = balancedGroups[i];
          
// // //           // Skip if not large enough to donate members
// // //           if (largeGroup.members.length <= this.config.standardTableCapacity) {
// // //             continue;
// // //           }
          
// // //           // Identify members that could potentially be moved
// // //           // (prefer members without strong family ties to the group)
// // //           const movableMembers = this.identifyMovableMembers(largeGroup);
          
// // //           // Try to move members to small groups
// // //           for (const smallGroup of smallGroups) {
// // //             // Skip if small group is now large enough
// // //             if (smallGroup.members.length >= this.config.minTableCapacity) {
// // //               continue;
// // //             }
            
// // //             // Calculate how many members are needed
// // //             const neededMembers = this.config.minTableCapacity - smallGroup.members.length;
            
// // //             // Find compatible members to move
// // //             const compatibleMembers = this.findCompatibleMembers(
// // //               movableMembers, 
// // //               smallGroup,
// // //               neededMembers
// // //             );
            
// // //             // Move the members
// // //             compatibleMembers.forEach(memberId => {
// // //               // Remove from large group
// // //               largeGroup.members = largeGroup.members.filter(id => id !== memberId);
              
// // //               // Add to small group
// // //               smallGroup.members.push(memberId);
              
// // //               // Remove from movable members
// // //               movableMembers.splice(movableMembers.indexOf(memberId), 1);
// // //             });
            
// // //             // Update group sizes
// // //             largeGroup.totalMembers = largeGroup.members.length;
// // //             smallGroup.totalMembers = smallGroup.members.length;
            
// // //             // Stop if large group is now at or below standard capacity
// // //             if (largeGroup.members.length <= this.config.standardTableCapacity) {
// // //               break;
// // //             }
// // //           }
// // //         }
// // //       }
      
// // //       return balancedGroups;
// // //     }
  
// // //     identifyMovableMembers(group) {
// // //       // Identify members that could be moved to other groups
// // //       // (prefer non-family members or those with weaker connections)
      
// // //       // For this simplified implementation, just return a copy of all members
// // //       // In a real implementation, you'd analyze the connection strengths and family ties
// // //       return [...group.members];
// // //     }
  
// // //     findCompatibleMembers(movableMembers, targetGroup, count) {
// // //       // In a real implementation, you'd find members most compatible with the target group
// // //       // For this simplified version, just take the first n members
// // //       return movableMembers.slice(0, count);
// // //     }
// // //   }
  
// // //   /**
// // //    * Responsible for assigning guest groups to appropriate tables
// // //    * and optimizing the overall arrangement
// // //    */
// // //   class TableAssigner {
// // //     constructor(tableTypes, config) {
// // //       this.tableTypes = tableTypes;
// // //       this.config = config;
// // //     }
  
// // //     assignTables(guestGroups, scoredGuests) {
// // //       // Step 1: Determine the number and types of tables needed
// // //       const tableRequirements = this.calculateTableRequirements(guestGroups);
      
// // //       // Step 2: Create the actual tables
// // //       const tables = this.createTables(tableRequirements);
      
// // //       // Step 3: Sort guest groups by special needs and importance
// // //       const sortedGroups = this.sortGroupsByPriority(guestGroups);
      
// // //       // Step 4: Assign groups to tables
// // //       const assignments = this.assignGroupsToTables(sortedGroups, tables);
      
// // //       // Step 5: Optimize placement within tables
// // //       const optimizedPlan = this.optimizePlacement(assignments);
      
// // //       return optimizedPlan;
// // //     }
  
// // //     calculateTableRequirements(guestGroups) {
// // //       // Count total guests
// // //       const totalGuests = guestGroups.reduce((sum, group) => sum + group.totalMembers, 0);
      
// // //       // Count special needs
// // //       const vipGuests = guestGroups.filter(group => group.isVip).reduce(
// // //         (sum, group) => sum + group.totalMembers, 0
// // //       );
      
// // //       const accessibilityGuests = guestGroups.filter(
// // //         group => group.hasAccessibilityNeeds
// // //       ).reduce((sum, group) => sum + group.totalMembers, 0);
      
// // //       // Calculate table requirements
// // //       const requirements = {
// // //         headTable: 1, // Always have one head table
// // //         vipTables: Math.ceil(vipGuests / this.config.vipTableCapacity),
// // //         accessibilityTables: Math.ceil(accessibilityGuests / this.config.accessibilityTableCapacity),
// // //         standardTables: 0
// // //       };
      
// // //       // Calculate remaining guests
// // //       const remainingGuests = totalGuests - vipGuests - accessibilityGuests;
      
// // //       // Determine standard tables needed
// // //       requirements.standardTables = Math.ceil(remainingGuests / this.config.standardTableCapacity);
      
// // //       // Add buffer tables if specified
// // //       const bufferTables = Math.ceil(
// // //         (requirements.vipTables + requirements.accessibilityTables + requirements.standardTables) *
// // //         (this.config.capacityBuffer / 100)
// // //       );
      
// // //       requirements.standardTables += bufferTables;
      
// // //       return requirements;
// // //     }
  
// // //     createTables(tableRequirements) {
// // //       const tables = [];
      
// // //       // Create head table (smaller - just for bride, groom, and close wedding party)
// // //       tables.push({
// // //         id: "table-head",
// // //         type: "Head Table",
// // //         capacity: 6, // Smaller head table size focused on wedding party
// // //         assignedGuests: [],
// // //         priority: 100, // Highest priority
// // //         specialPurpose: "wedding-party"
// // //       });
      
// // //       // Create family tables
// // //       tables.push({
// // //         id: "table-family-bride",
// // //         type: "Family Tables",
// // //         capacity: 8, // Standard capacity
// // //         assignedGuests: [],
// // //         priority: 95, // Very high priority
// // //         side: "Bride",
// // //         specialPurpose: "bride-family"
// // //       });
      
// // //       tables.push({
// // //         id: "table-family-groom",
// // //         type: "Family Tables",
// // //         capacity: 8, // Standard capacity
// // //         assignedGuests: [],
// // //         priority: 95, // Very high priority
// // //         side: "Groom",
// // //         specialPurpose: "groom-family"
// // //       });
      
// // //       // Create VIP tables
// // //       for (let i = 0; i < tableRequirements.vipTables; i++) {
// // //         tables.push({
// // //           id: `table-vip-${i + 1}`,
// // //           type: "VIP Table",
// // //           capacity: this.config.vipTableCapacity,
// // //           assignedGuests: [],
// // //           priority: 90 // High priority
// // //         });
// // //       }
      
// // //       // Create accessibility tables
// // //       for (let i = 0; i < tableRequirements.accessibilityTables; i++) {
// // //         tables.push({
// // //           id: `table-access-${i + 1}`,
// // //           type: "Reserved Tables", // Use the "Reserved Tables" type for accessibility
// // //           capacity: this.config.accessibilityTableCapacity,
// // //           assignedGuests: [],
// // //           isAccessible: true,
// // //           priority: 85 // High priority
// // //         });
// // //       }
      
// // //       // Create standard tables
// // //       for (let i = 0; i < tableRequirements.standardTables; i++) {
// // //         tables.push({
// // //           id: `table-std-${i + 1}`,
// // //           type: "General Guest Tables",
// // //           capacity: this.config.standardTableCapacity,
// // //           assignedGuests: [],
// // //           priority: 50 // Standard priority
// // //         });
// // //       }
      
// // //       return tables;
// // //     }
  
// // //     sortGroupsByPriority(guestGroups) {
// // //       // Copy the groups to avoid modifying originals
// // //       const sortedGroups = [...guestGroups];
      
// // //       // Sort by:
// // //       // 1. Accessibility needs (highest)
// // //       // 2. VIP status
// // //       // 3. Group size (larger first)
// // //       // 4. Average score
// // //       sortedGroups.sort((a, b) => {
// // //         if (a.hasAccessibilityNeeds !== b.hasAccessibilityNeeds) {
// // //           return a.hasAccessibilityNeeds ? -1 : 1;
// // //         }
        
// // //         if (a.isVip !== b.isVip) {
// // //           return a.isVip ? -1 : 1;
// // //         }
        
// // //         if (a.totalMembers !== b.totalMembers) {
// // //           return b.totalMembers - a.totalMembers;
// // //         }
        
// // //         return b.avgScore - a.avgScore;
// // //       });
      
// // //       return sortedGroups;
// // //     }
  
// // //     assignGroupsToTables(sortedGroups, tables) {
// // //       // Create a copy of tables to work with
// // //       const workingTables = tables.map(table => ({
// // //         ...table,
// // //         remainingCapacity: table.capacity,
// // //         guests: []
// // //       }));
      
// // //       // Track which guests have been assigned to avoid duplicates
// // //       const assignedGuests = new Set();
      
// // //       // Track which groups have been assigned
// // //       const assignedGroups = new Set();
      
// // //       // ------ HEAD TABLE ASSIGNMENT - HIGHEST PRIORITY ------
      
// // //       // Find the head table
// // //       const headTable = workingTables.find(table => table.id === "table-head");
      
// // //       if (headTable) {
// // //         // First, look for bride and groom
// // //         const brideAndGroom = sortedGroups.filter(group => {
// // //           return group.members.some(memberId => {
// // //             const member = this.findGuestById(memberId, sortedGroups);
// // //             return member && (
// // //               member.relationshipToCouple === "Bride" || 
// // //               member.relationshipToCouple === "Groom"
// // //             );
// // //           });
// // //         });
        
// // //         // Assign bride and groom first
// // //         if (brideAndGroom.length > 0) {
// // //           brideAndGroom.forEach(group => {
// // //             // Find the bride/groom in this group
// // //             const vipMembers = group.members.filter(memberId => {
// // //               const member = this.findGuestById(memberId, sortedGroups);
// // //               return member && (
// // //                 member.relationshipToCouple === "Bride" || 
// // //                 member.relationshipToCouple === "Groom"
// // //               );
// // //             });
            
// // //             // Assign these VIP members
// // //             vipMembers.forEach(memberId => {
// // //               if (!assignedGuests.has(memberId) && headTable.remainingCapacity > 0) {
// // //                 headTable.guests.push(memberId);
// // //                 headTable.remainingCapacity -= 1;
// // //                 assignedGuests.add(memberId);
// // //               }
// // //             });
            
// // //             // Mark group as fully or partially assigned
// // //             if (vipMembers.length === group.members.length) {
// // //               assignedGroups.add(group.id);
// // //             }
// // //           });
// // //         }
        
// // //         // If head table still has space, add wedding party (best man, maid of honor, etc.)
// // //         if (headTable.remainingCapacity > 0) {
// // //           const weddingParty = sortedGroups.filter(group => {
// // //             return group.members.some(memberId => {
// // //               const member = this.findGuestById(memberId, sortedGroups);
// // //               return member && (
// // //                 member.relationshipToCouple === "Best Man" || 
// // //                 member.relationshipToCouple === "Maid of Honor" ||
// // //                 member.relationshipToCouple === "Bridesmaid" ||
// // //                 member.relationshipToCouple === "Groomsman"
// // //               );
// // //             });
// // //           });
          
// // //           // Assign wedding party members
// // //           if (weddingParty.length > 0) {
// // //             weddingParty.forEach(group => {
// // //               const partyMembers = group.members.filter(memberId => {
// // //                 const member = this.findGuestById(memberId, sortedGroups);
// // //                 return member && (
// // //                   member.relationshipToCouple === "Best Man" || 
// // //                   member.relationshipToCouple === "Maid of Honor" ||
// // //                   member.relationshipToCouple === "Bridesmaid" ||
// // //                   member.relationshipToCouple === "Groomsman"
// // //                 );
// // //               });
              
// // //               // Assign these members
// // //               partyMembers.forEach(memberId => {
// // //                 if (!assignedGuests.has(memberId) && headTable.remainingCapacity > 0) {
// // //                   headTable.guests.push(memberId);
// // //                   headTable.remainingCapacity -= 1;
// // //                   assignedGuests.add(memberId);
// // //                 }
// // //               });
              
// // //               // Mark group as fully or partially assigned
// // //               if (partyMembers.length === group.members.length) {
// // //                 assignedGroups.add(group.id);
// // //               }
// // //             });
// // //           }
// // //         }
        
// // //         // If head table is still empty, leave it empty rather than filling with non-wedding party
// // //         if (headTable.guests.length === 0) {
// // //           console.log("Head table could not be assigned with bride, groom, or wedding party.");
// // //         }
// // //       }
      
// // //       // ------ REGULAR TABLE ASSIGNMENTS ------
      
// // //       // First pass: Focus on assigning bride's family to bride's family table
// // //       this.assignGroupsToTableBySide(
// // //         sortedGroups, 
// // //         workingTables, 
// // //         assignedGroups, 
// // //         assignedGuests,
// // //         "Bride", 
// // //         "bride-family"
// // //       );
      
// // //       // Second pass: Focus on assigning groom's family to groom's family table
// // //       this.assignGroupsToTableBySide(
// // //         sortedGroups, 
// // //         workingTables, 
// // //         assignedGroups, 
// // //         assignedGuests,
// // //         "Groom", 
// // //         "groom-family"
// // //       );
      
// // //       // Third pass: handle accessibility needs
// // //       sortedGroups.forEach(group => {
// // //         if (group.hasAccessibilityNeeds && !assignedGroups.has(group.id)) {
// // //           // Find accessibility tables with enough capacity
// // //           const accessibleTables = workingTables.filter(
// // //             table => table.isAccessible && table.remainingCapacity >= this.countUnassignedMembers(group, assignedGuests)
// // //           );
          
// // //           if (accessibleTables.length > 0) {
// // //             // Sort by remaining capacity (choose the best fit)
// // //             accessibleTables.sort((a, b) => a.remainingCapacity - b.remainingCapacity);
            
// // //             // Assign to the best-fit table
// // //             const targetTable = accessibleTables[0];
// // //             this.assignGroupMembersToTable(group, targetTable, assignedGuests);
            
// // //             assignedGroups.add(group.id);
// // //           }
// // //         }
// // //       });
      
// // //       // Fourth pass: handle VIP groups
// // //       sortedGroups.forEach(group => {
// // //         if (group.isVip && !assignedGroups.has(group.id)) {
// // //           // Find VIP tables with enough capacity
// // //           const vipTables = workingTables.filter(
// // //             table => table.type === "VIP Table" && 
// // //                    table.remainingCapacity >= this.countUnassignedMembers(group, assignedGuests)
// // //           );
          
// // //           if (vipTables.length > 0) {
// // //             // Sort by remaining capacity (choose the best fit)
// // //             vipTables.sort((a, b) => a.remainingCapacity - b.remainingCapacity);
            
// // //             // Assign to the best-fit table
// // //             const targetTable = vipTables[0];
// // //             this.assignGroupMembersToTable(group, targetTable, assignedGuests);
            
// // //             assignedGroups.add(group.id);
// // //           }
// // //         }
// // //       });
      
// // //       // Fifth pass: assign remaining groups to available tables
// // //       sortedGroups.forEach(group => {
// // //         if (!assignedGroups.has(group.id)) {
// // //           // Skip if all members are already assigned
// // //           if (this.countUnassignedMembers(group, assignedGuests) === 0) {
// // //             assignedGroups.add(group.id);
// // //             return;
// // //           }
          
// // //           // Find tables with enough capacity
// // //           let eligibleTables = workingTables.filter(
// // //             table => table.remainingCapacity >= this.countUnassignedMembers(group, assignedGuests)
// // //           );
          
// // //           // Skip head table for general assignment
// // //           eligibleTables = eligibleTables.filter(table => 
// // //             table.id !== "table-head" && 
// // //             !table.specialPurpose
// // //           );
          
// // //           if (eligibleTables.length > 0) {
// // //             // Sort by table type priority and remaining capacity
// // //             eligibleTables.sort((a, b) => {
// // //               if (a.priority !== b.priority) {
// // //                 return b.priority - a.priority;
// // //               }
              
// // //               // Prefer tables with more similar guests (by side)
// // //               if (group.side && a.side === group.side && b.side !== group.side) {
// // //                 return -1;
// // //               }
// // //               if (group.side && b.side === group.side && a.side !== group.side) {
// // //                 return 1;
// // //               }
              
// // //               // Then focus on best space utilization
// // //               return a.remainingCapacity - b.remainingCapacity;
// // //             });
            
// // //             // Assign to the best-fit table
// // //             const targetTable = eligibleTables[0];
// // //             this.assignGroupMembersToTable(group, targetTable, assignedGuests);
            
// // //             assignedGroups.add(group.id);
// // //           }
// // //         }
// // //       });
      
// // //       // Final pass: assign any remaining groups by splitting if necessary
// // //       sortedGroups.forEach(group => {
// // //         if (!assignedGroups.has(group.id) && this.config.allowSplittingFamilies) {
// // //           // Skip if all members are already assigned
// // //           if (this.countUnassignedMembers(group, assignedGuests) === 0) {
// // //             assignedGroups.add(group.id);
// // //             return;
// // //           }
          
// // //           // We need to split this group
// // //           const unassignedMembers = group.members.filter(
// // //             memberId => !assignedGuests.has(memberId)
// // //           );
          
// // //           // Assign members to tables with remaining capacity
// // //           this.distributeUnassignedMembers(unassignedMembers, workingTables, assignedGuests);
          
// // //           assignedGroups.add(group.id);
// // //         }
// // //       });
      
// // //       // Remove empty tables from the final output
// // //       const nonEmptyTables = workingTables.filter(table => table.guests.length > 0);
      
// // //       // Check if any groups remain unassigned
// // //       const unassignedGroups = sortedGroups.filter(group => {
// // //         return !assignedGroups.has(group.id) && 
// // //               this.countUnassignedMembers(group, assignedGuests) > 0;
// // //       });
      
// // //       if (unassignedGroups.length > 0) {
// // //         console.warn(`Warning: ${unassignedGroups.length} groups couldn't be assigned to tables`);
// // //       }
      
// // //       // Convert the working tables back to the expected format
// // //       return {
// // //         tables: nonEmptyTables.map(table => ({
// // //           id: table.id,
// // //           type: table.type,
// // //           capacity: table.capacity,
// // //           guests: table.guests,
// // //           remainingCapacity: table.remainingCapacity,
// // //           isAccessible: table.isAccessible,
// // //           side: table.side,
// // //           specialPurpose: table.specialPurpose
// // //         })),
// // //         unassignedGroups: unassignedGroups.map(group => group.id),
// // //         unassignedGuests: this.countTotalUnassignedGuests(sortedGroups, assignedGuests)
// // //       };
// // //     }
    
// // //     countTotalUnassignedGuests(groups, assignedGuests) {
// // //       let count = 0;
// // //       groups.forEach(group => {
// // //         group.members.forEach(memberId => {
// // //           if (!assignedGuests.has(memberId)) {
// // //             count++;
// // //           }
// // //         });
// // //       });
// // //       return count;
// // //     }
    
// // //     countUnassignedMembers(group, assignedGuests) {
// // //       return group.members.filter(memberId => !assignedGuests.has(memberId)).length;
// // //     }
    
// // //     findGuestById(guestId, groups) {
// // //       // Helper to find a guest by ID across all groups
// // //       for (const group of groups) {
// // //         const member = group.members.find(id => id === guestId);
// // //         if (member) {
// // //           // Return the actual guest data
// // //           return member;
// // //         }
// // //       }
// // //       return null;
// // //     }
    
// // //     assignGroupMembersToTable(group, table, assignedGuests) {
// // //       // Only assign members that haven't been assigned elsewhere
// // //       const unassignedMembers = group.members.filter(
// // //         memberId => !assignedGuests.has(memberId)
// // //       );
      
// // //       // Assign as many as will fit
// // //       const membersToAssign = unassignedMembers.slice(0, table.remainingCapacity);
      
// // //       membersToAssign.forEach(memberId => {
// // //         table.guests.push(memberId);
// // //         assignedGuests.add(memberId);
// // //       });
      
// // //       table.remainingCapacity -= membersToAssign.length;
// // //     }
    
// // //     distributeUnassignedMembers(members, tables, assignedGuests) {
// // //       // Assign members to tables with space, one by one
// // //       for (const memberId of members) {
// // //         if (assignedGuests.has(memberId)) continue;
        
// // //         // Find any table with space
// // //         const availableTables = tables.filter(table => 
// // //           table.remainingCapacity > 0 && 
// // //           table.id !== "table-head" &&
// // //           !table.specialPurpose
// // //         );
        
// // //         if (availableTables.length === 0) {
// // //           // No more space anywhere
// // //           break;
// // //         }
        
// // //         // Select best table
// // //         availableTables.sort((a, b) => {
// // //           // Prefer tables that are closer to being full
// // //           return a.remainingCapacity - b.remainingCapacity;
// // //         });
        
// // //         const targetTable = availableTables[0];
// // //         targetTable.guests.push(memberId);
// // //         targetTable.remainingCapacity -= 1;
// // //         assignedGuests.add(memberId);
// // //       }
// // //     }
    
// // //     assignGroupsToTableBySide(groups, tables, assignedGroups, assignedGuests, side, specialPurpose) {
// // //       // Find the appropriate table
// // //       const targetTable = tables.find(t => t.specialPurpose === specialPurpose);
// // //       if (!targetTable) return;
      
// // //       // Find groups from this side
// // //       const sideGroups = groups.filter(g => 
// // //         g.side === side && 
// // //         !assignedGroups.has(g.id)
// // //       );
      
// // //       // Sort by importance
// // //       sideGroups.sort((a, b) => b.avgScore - a.avgScore);
      
// // //       // Assign groups until the table is full
// // //       for (const group of sideGroups) {
// // //         // Count unassigned members
// // //         const unassignedCount = this.countUnassignedMembers(group, assignedGuests);
        
// // //         // Skip if all members are already assigned
// // //         if (unassignedCount === 0) {
// // //           assignedGroups.add(group.id);
// // //           continue;
// // //         }
        
// // //         // Skip if too large for remaining capacity
// // //         if (unassignedCount > targetTable.remainingCapacity) continue;
        
// // //         // Assign the group
// // //         this.assignGroupMembersToTable(group, targetTable, assignedGuests);
        
// // //         // Mark group as assigned
// // //         assignedGroups.add(group.id);
        
// // //         // Stop if table is full
// // //         if (targetTable.remainingCapacity <= 0) break;
// // //       }
// // //     }
    
// // //     selectTopVIPsForHeadTable(groups, maxCapacity) {
// // //       // Flatten all guest IDs
// // //       const allGuestIds = [];
// // //       groups.forEach(group => {
// // //         group.members.forEach(memberId => {
// // //           allGuestIds.push({
// // //             id: memberId,
// // //             groupId: group.id,
// // //             score: group.avgScore,
// // //             isVip: group.isVip
// // //           });
// // //         });
// // //       });
      
// // //       // Sort by VIP status and score
// // //       allGuestIds.sort((a, b) => {
// // //         if (a.isVip !== b.isVip) {
// // //           return a.isVip ? -1 : 1;
// // //         }
// // //         return b.score - a.score;
// // //       });
      
// // //       // Take the top VIPs based on capacity
// // //       return allGuestIds.slice(0, maxCapacity).map(g => g.id);
// // //     }
  
// // //     optimizePlacement(assignments) {
// // //       // In a real implementation, this would optimize guest placement within tables
// // //       // For this simplified version, return the assignments as is
// // //       return assignments;
// // //     }
// // //   }
  
// // //   // Usage example
// // //   function createSeatingPlan(guestsData, attireCategories, tableTypes, config) {
// // //     const seatingSystem = new SeatingArrangementSystem(
// // //       guestsData, 
// // //       attireCategories, 
// // //       tableTypes, 
// // //       config
// // //     );
    
// // //     return seatingSystem.generateSeatingPlan();
// // //   }
  
  
// // // //   // Export the main function and classes
// // //   export {
// // //     createSeatingPlan,
// // //     SeatingArrangementSystem,
// // //     GuestAnalyzer,
// // //     RelationshipGraph,
// // //     GuestScorer,
// // //     GuestGroupCreator,
// // //     TableAssigner
// // //   };
// // /**
// //  * Nigerian Wedding Intelligent Seating Algorithm
// //  * A modular system that creates optimal seating arrangements for wedding guests
// //  * based on relationships, preferences, and custom configuration parameters.
// //  */

// // // Main orchestrator class
// // class SeatingArrangementSystem {
// //     constructor(guestsData, attireCategories, tableTypes, config) {
// //       this.guestsData = guestsData;
// //       this.attireCategories = attireCategories;
// //       this.tableTypes = tableTypes;
// //       this.config = config;
      
// //       // Initialize processors
// //       this.guestAnalyzer = new GuestAnalyzer(attireCategories);
// //       this.relationshipGraph = new RelationshipGraph();
// //       this.guestScorer = new GuestScorer(config);
// //       this.groupCreator = new GuestGroupCreator(config);
// //       this.tableAssigner = new TableAssigner(tableTypes, config);
// //     }
  
// //     generateSeatingPlan() {
// //       // Step 1: Analyze all guests and create enhanced profiles
// //       const guestProfiles = this.guestsData.map(guest => 
// //         this.guestAnalyzer.createGuestProfile(guest)
// //       );
  
// //       // Step 2: Create relationship network
// //       const relationshipNetwork = this.relationshipGraph.buildNetwork(guestProfiles);
  
// //       // Step 3: Score guests based on various criteria
// //       const scoredGuests = this.guestScorer.scoreGuests(guestProfiles, relationshipNetwork);
  
// //       // Step 4: Create logical groups of guests
// //       const guestGroups = this.groupCreator.createGroups(scoredGuests, relationshipNetwork);
  
// //       // Step 5: Assign groups to appropriate tables
// //       const seatingPlan = this.tableAssigner.assignTables(guestGroups, scoredGuests);
  
// //       // Step 6: Post-process the seating plan to ensure tables are properly utilized
// //       const optimizedPlan = this.optimizeTableUtilization(seatingPlan);
  
// //       return {
// //         seatingPlan: optimizedPlan,
// //         stats: this.generateStats(optimizedPlan),
// //         guests: scoredGuests,
// //         allGuests: this.getAllGuests(scoredGuests) // Include flattened list of all guests (primary + additional)
// //       };
// //     }
  
// //     optimizeTableUtilization(seatingPlan) {
// //       const tables = [...seatingPlan.tables];
      
// //       // Sort tables by occupancy rate (emptier tables first)
// //       tables.sort((a, b) => {
// //         const occupancyA = a.guests.length / a.capacity;
// //         const occupancyB = b.guests.length / b.capacity;
// //         return occupancyA - occupancyB;
// //       });
  
// //       // Find empty or under-utilized tables
// //       const emptyTables = tables.filter(table => table.guests.length === 0);
      
// //       // If we have empty tables, we should consolidate guests
// //       if (emptyTables.length > 0) {
// //         // Remove empty tables from the plan
// //         const reducedTables = tables.filter(table => table.guests.length > 0);
        
// //         // Update the seating plan
// //         return {
// //           ...seatingPlan,
// //           tables: reducedTables,
// //           unassignedGroups: seatingPlan.unassignedGroups || []
// //         };
// //       }
      
// //       return seatingPlan;
// //     }
  
// //     getAllGuests(scoredGuests) {
// //       // Flatten the list of guests to include both primary and additional guests
// //       const allGuests = [];
      
// //       scoredGuests.forEach(guest => {
// //         // Add primary guest
// //         allGuests.push(guest);
        
// //         // Add all additional guests with proper metadata
// //         if (guest.additionalGuests && guest.additionalGuests.length > 0) {
// //           guest.additionalGuests.forEach(additionalGuest => {
// //             allGuests.push({
// //               ...additionalGuest,
// //               isPlusOne: true,
// //               primaryGuestId: guest.id,
// //               // Inherit some properties from primary guest if not present
// //               side: additionalGuest.side || guest.side,
// //               relationshipToCouple: additionalGuest.relationship || 'Guest of ' + guest.relationshipToCouple,
// //               scores: additionalGuest.scores || guest.scores
// //             });
// //           });
// //         }
// //       });
      
// //       return allGuests;
// //     }
  
// //     generateStats(seatingPlan) {
// //       // Calculate statistics about the seating plan
// //       const totalTables = seatingPlan.tables.length;
// //       const totalGuests = seatingPlan.tables.reduce((sum, table) => sum + table.guests.length, 0);
      
// //       return {
// //         totalTables,
// //         totalGuests,
// //         tablesByType: this.countTablesByType(seatingPlan.tables),
// //         averageTableSize: totalGuests / totalTables
// //       };
// //     }
  
// //     countTablesByType(tables) {
// //       return tables.reduce((counts, table) => {
// //         counts[table.type] = (counts[table.type] || 0) + 1;
// //         return counts;
// //       }, {});
// //     }
// //   }
  
// //   /**
// //    * Responsible for analyzing guest data and creating enriched profiles
// //    * with additional metadata needed for the seating algorithm
// //    */
// //   class GuestAnalyzer {
// //     constructor(attireCategories) {
// //       this.attireCategories = attireCategories;
// //     }
  
// //     createGuestProfile(guest) {
// //       // Extract base info
// //       const profile = {
// //         id: guest.id,
// //         name: `${guest.name} ${guest.surname}`,
// //         firstName: guest.name,
// //         lastName: guest.surname,
// //         email: guest.email,
// //         phone: guest.phone,
        
// //         // Side and relationship info
// //         side: guest.connections.side,
// //         relationshipToCouple: guest.connections.relationshipToCouple,
        
// //         // RSVP status and participating events
// //         rsvpStatus: guest.eventParticipation.rsvpStatus,
// //         events: guest.eventParticipation.events,
        
// //         // Special requirements
// //         dietary: guest.specialRequirements.dietary,
// //         accessibility: guest.specialRequirements.accessibility,
// //         preferredFood: guest.specialRequirements.preferredFood,
// //         notes: guest.specialRequirements.notes,
        
// //         // Additional calculation fields
// //         isVip: this.determineVipStatus(guest),
// //         isConfirmed: guest.eventParticipation.rsvpStatus === "Confirmed",
// //         hasAccessibilityNeeds: guest.specialRequirements.accessibility,
        
// //         // Attire info 
// //         attire: this.extractAttireInfo(guest.attireSelections),
        
// //         // Calculate family group
// //         familyId: this.determineFamilyId(guest),
        
// //         // Is this a bride or groom?
// //         isBrideOrGroom: this.isBrideOrGroom(guest),
        
// //         // Process additional guests
// //         additionalGuests: this.processAdditionalGuests(guest.additionalGuests, guest.id),
        
// //         // Original data reference for any other needed info
// //         originalData: guest
// //       };
      
// //       return profile;
// //     }
  
// //     determineVipStatus(guest) {
// //       // Special case - if they're the bride or groom, they're definitely VIP
// //       if (guest.connections.relationshipToCouple === "Bride" || 
// //           guest.connections.relationshipToCouple === "Groom") {
// //         return true;
// //       }
      
// //       // Wedding party members are VIPs
// //       const weddingPartyRoles = ["Best Man", "Maid of Honor", "Bridesmaid", "Groomsman"];
// //       if (weddingPartyRoles.includes(guest.connections.relationshipToCouple)) {
// //         return true;
// //       }
      
// //       // Determine VIP status based on relationship, contributions, etc.
// //       const vipRelationships = ["Grandparent", "Parent", "Sibling", "Uncle", "Aunt"];
      
// //       // Check relationship
// //       if (vipRelationships.includes(guest.connections.relationshipToCouple)) {
// //         return true;
// //       }
      
// //       // Check financial contribution (if over 100,000 is VIP)
// //       const totalContribution = guest.contributions.monetary.reduce((sum, contrib) => sum + contrib.amount, 0);
// //       if (totalContribution > 100000) {
// //         return true;
// //       }
      
// //       return false;
// //     }
  
// //     isBrideOrGroom(guest) {
// //       return guest.connections.relationshipToCouple === "Bride" || 
// //              guest.connections.relationshipToCouple === "Groom";
// //     }
  
// //     extractAttireInfo(attireSelections) {
// //       if (!attireSelections || attireSelections.length === 0) {
// //         return null;
// //       }
      
// //       // Extract the primary attire info
// //       const primaryAttire = attireSelections[0];
      
// //       // Map attire selection to category
// //       const attireCategory = this.attireCategories.find(
// //         category => category.id === primaryAttire.attireId
// //       );
      
// //       return {
// //         id: primaryAttire.attireId,
// //         type: primaryAttire.attireType,
// //         category: attireCategory ? attireCategory.name : null,
// //         side: this.determineAttireSide(primaryAttire.attireType),
// //         ordered: primaryAttire.ordered
// //       };
// //     }
  
// //     determineAttireSide(attireType) {
// //       if (!attireType) return null;
      
// //       if (attireType.includes("Bride's Side")) {
// //         return "Bride";
// //       } else if (attireType.includes("Groom's Side")) {
// //         return "Groom";
// //       } else if (attireType.includes("Bridesmaid")) {
// //         return "Bride";
// //       } else if (attireType.includes("Groomsmen")) {
// //         return "Groom";
// //       } else {
// //         return "General";
// //       }
// //     }
  
// //     determineFamilyId(guest) {
// //       // Create a family ID based on surname and side
// //       return `${guest.surname.toLowerCase()}-${guest.connections.side.toLowerCase()}`;
// //     }
  
// //     processAdditionalGuests(additionalGuests, primaryGuestId) {
// //       if (!additionalGuests || additionalGuests.length === 0) {
// //         return [];
// //       }
      
// //       return additionalGuests.map(subGuest => ({
// //         id: subGuest.id,
// //         name: `${subGuest.name} ${subGuest.surname}`,
// //         firstName: subGuest.name,
// //         lastName: subGuest.surname,
// //         relationship: subGuest.relationship,
// //         primaryGuestId: primaryGuestId,
        
// //         // Event participation
// //         events: subGuest.events,
        
// //         // RSVP status - inherit from primary guest
// //         isConfirmed: true, // Assume confirmed if they're an additional guest
        
// //         // Special requirements
// //         dietary: subGuest.dietary || [],
// //         accessibility: subGuest.accessibility,
// //         hasAccessibilityNeeds: subGuest.accessibility,
// //         preferredFood: subGuest.preferredFood || [],
// //         notes: subGuest.notes,
        
// //         // Attire info
// //         attire: subGuest.attireSelected ? {
// //           type: subGuest.attireType,
// //           id: subGuest.attireCategoryId,
// //           side: this.determineAttireSide(subGuest.attireType)
// //         } : null,
        
// //         // Ensure they have a family ID for grouping
// //         familyId: subGuest.surname.toLowerCase() + '-additional'
// //       }));
// //     }
// //   }
  
// //   /**
// //    * Responsible for building a relationship graph between guests
// //    * to understand connections and groups
// //    */
// //   class RelationshipGraph {
// //     constructor() {
// //       this.graph = {
// //         nodes: {},
// //         edges: {}
// //       };
// //     }
  
// //     buildNetwork(guestProfiles) {
// //       // Initialize graph with all guests as nodes
// //       this.initializeNodes(guestProfiles);
      
// //       // Create family relationships
// //       this.createFamilyRelationships(guestProfiles);
      
// //       // Create side-based relationships (bride/groom side)
// //       this.createSideRelationships(guestProfiles);
      
// //       // Create attire-based relationships
// //       this.createAttireRelationships(guestProfiles);
      
// //       return this.graph;
// //     }
  
// //     initializeNodes(guestProfiles) {
// //       // Create a node for each primary guest
// //       guestProfiles.forEach(guest => {
// //         this.graph.nodes[guest.id] = {
// //           id: guest.id,
// //           name: guest.name,
// //           side: guest.side,
// //           familyId: guest.familyId,
// //           isVip: guest.isVip,
// //           isConfirmed: guest.isConfirmed,
// //           hasAccessibilityNeeds: guest.hasAccessibilityNeeds,
// //           connections: []
// //         };
        
// //         // Add connections to additional guests
// //         guest.additionalGuests.forEach(subGuest => {
// //           this.graph.nodes[subGuest.id] = {
// //             id: subGuest.id,
// //             name: subGuest.name,
// //             side: guest.side, // Inherit side from primary guest
// //             familyId: guest.familyId,
// //             isVip: guest.isVip, // Inherit VIP status
// //             isConfirmed: guest.isConfirmed,
// //             hasAccessibilityNeeds: subGuest.accessibility,
// //             isPlusOne: true,
// //             primaryGuestId: guest.id,
// //             connections: []
// //           };
          
// //           // Create strong edge between primary guest and their plus-one
// //           this.addEdge(guest.id, subGuest.id, {
// //             type: "family",
// //             relationship: subGuest.relationship,
// //             weight: 10 // Strong connection
// //           });
// //         });
// //       });
// //     }
  
// //     createFamilyRelationships(guestProfiles) {
// //       // Group guests by family ID
// //       const familyGroups = {};
      
// //       // Collect guests into family groups
// //       guestProfiles.forEach(guest => {
// //         if (!familyGroups[guest.familyId]) {
// //           familyGroups[guest.familyId] = [];
// //         }
        
// //         familyGroups[guest.familyId].push(guest.id);
        
// //         // Also add additional guests to the family group
// //         guest.additionalGuests.forEach(subGuest => {
// //           familyGroups[guest.familyId].push(subGuest.id);
// //         });
// //       });
      
// //       // Create edges between all members of each family
// //       Object.values(familyGroups).forEach(family => {
// //         if (family.length > 1) {
// //           // Create edges between all family members
// //           for (let i = 0; i < family.length; i++) {
// //             for (let j = i + 1; j < family.length; j++) {
// //               this.addEdge(family[i], family[j], {
// //                 type: "family",
// //                 weight: 9 // Strong family connection
// //               });
// //             }
// //           }
// //         }
// //       });
// //     }
  
// //     createSideRelationships(guestProfiles) {
// //       // Group guests by side (bride/groom)
// //       const sideGroups = {
// //         "Bride": [],
// //         "Groom": [],
// //         "Both": [],
// //         "General": []
// //       };
      
// //       // Collect guests by side
// //       guestProfiles.forEach(guest => {
// //         if (sideGroups[guest.side]) {
// //           sideGroups[guest.side].push(guest.id);
// //         } else {
// //           sideGroups["General"].push(guest.id);
// //         }
        
// //         // Also add additional guests to the appropriate side
// //         guest.additionalGuests.forEach(subGuest => {
// //           const side = subGuest.attire?.side || guest.side;
// //           if (sideGroups[side]) {
// //             sideGroups[side].push(subGuest.id);
// //           } else {
// //             sideGroups["General"].push(subGuest.id);
// //           }
// //         });
// //       });
      
// //       // Create moderate connections between people on the same side
// //       Object.entries(sideGroups).forEach(([side, members]) => {
// //         if (side !== "General" && members.length > 1) {
// //           // Create edges between all members of the same side
// //           for (let i = 0; i < members.length; i++) {
// //             for (let j = i + 1; j < members.length; j++) {
// //               // Only create an edge if they're not already connected more strongly
// //               if (!this.hasStrongerConnection(members[i], members[j], 4)) {
// //                 this.addEdge(members[i], members[j], {
// //                   type: "side",
// //                   side: side,
// //                   weight: 4 // Moderate connection for same side
// //                 });
// //               }
// //             }
// //           }
// //         }
// //       });
// //     }
  
// //     createAttireRelationships(guestProfiles) {
// //       // Group guests by attire type
// //       const attireGroups = {};
      
// //       // Collect guests by attire
// //       guestProfiles.forEach(guest => {
// //         if (guest.attire) {
// //           const attireId = guest.attire.id;
// //           if (!attireGroups[attireId]) {
// //             attireGroups[attireId] = [];
// //           }
// //           attireGroups[attireId].push(guest.id);
// //         }
        
// //         // Also add additional guests with attire
// //         guest.additionalGuests.forEach(subGuest => {
// //           if (subGuest.attire) {
// //             const attireId = subGuest.attire.id;
// //             if (!attireGroups[attireId]) {
// //               attireGroups[attireId] = [];
// //             }
// //             attireGroups[attireId].push(subGuest.id);
// //           }
// //         });
// //       });
      
// //       // Create weak connections between people with matching attire
// //       Object.values(attireGroups).forEach(members => {
// //         if (members.length > 1) {
// //           // Create edges between all members with matching attire
// //           for (let i = 0; i < members.length; i++) {
// //             for (let j = i + 1; j < members.length; j++) {
// //               // Only create an edge if they're not already connected more strongly
// //               if (!this.hasStrongerConnection(members[i], members[j], 3)) {
// //                 this.addEdge(members[i], members[j], {
// //                   type: "attire",
// //                   weight: 3 // Weak connection for matching attire
// //                 });
// //               }
// //             }
// //           }
// //         }
// //       });
// //     }
  
// //     addEdge(nodeA, nodeB, attributes) {
// //       // Create an ID for the edge
// //       const edgeId = [nodeA, nodeB].sort().join("-");
      
// //       // Only add the edge if it doesn't exist or has a lower weight
// //       if (!this.graph.edges[edgeId] || this.graph.edges[edgeId].weight < attributes.weight) {
// //         this.graph.edges[edgeId] = {
// //           source: nodeA,
// //           target: nodeB,
// //           ...attributes
// //         };
        
// //         // Add connection references to both nodes
// //         this.graph.nodes[nodeA].connections.push(nodeB);
// //         this.graph.nodes[nodeB].connections.push(nodeA);
// //       }
// //     }
  
// //     hasStrongerConnection(nodeA, nodeB, threshold) {
// //       // Check if there is already a connection with a weight higher than threshold
// //       const edgeId = [nodeA, nodeB].sort().join("-");
// //       return this.graph.edges[edgeId] && this.graph.edges[edgeId].weight > threshold;
// //     }
// //   }
  
// //   /**
// //    * Responsible for scoring guests based on various criteria
// //    * to determine seating priority and importance
// //    */
// //   class GuestScorer {
// //     constructor(config) {
// //       this.config = config;
// //     }
  
// //     scoreGuests(guestProfiles, relationshipNetwork) {
// //       return guestProfiles.map(guest => {
// //         // Calculate base score components
// //         const baseScore = this.calculateBaseScore(guest);
        
// //         // Calculate relationship score
// //         const relationshipScore = this.calculateRelationshipScore(guest, relationshipNetwork);
        
// //         // Calculate priority score based on configuration weights
// //         const priorityScore = this.calculatePriorityScore(guest, baseScore);
        
// //         // Merge scores with the guest profile
// //         return {
// //           ...guest,
// //           scores: {
// //             ...baseScore,
// //             relationshipScore,
// //             priorityScore,
// //             totalScore: priorityScore + relationshipScore
// //           }
// //         };
// //       });
// //     }
  
// //     calculateBaseScore(guest) {
// //       // Start with base scores
// //       const scores = {
// //         vipScore: guest.isVip ? 10 : 0,
// //         rsvpScore: guest.isConfirmed ? 10 : 0,
// //         sideScore: this.calculateSideScore(guest.side),
// //         accessibilityScore: guest.hasAccessibilityNeeds ? 10 : 0,
// //         foodScore: this.calculateFoodScore(guest.preferredFood, guest.dietary)
// //       };
      
// //       // Calculate composite scores
// //       scores.importanceScore = scores.vipScore + scores.rsvpScore * 0.5;
      
// //       return scores;
// //     }
  
// //     calculateSideScore(side) {
// //       // Score based on which side the guest belongs to
// //       switch(side) {
// //         case "Bride":
// //         case "Groom":
// //           return 8;
// //         case "Both":
// //           return 10;
// //         default:
// //           return 5;
// //       }
// //     }
  
// //     calculateFoodScore(preferredFood, dietary) {
// //       // Basic scoring for food preferences
// //       let score = 0;
      
// //       // Add points for having specific food preferences
// //       if (preferredFood && preferredFood.length > 0) {
// //         score += 3;
// //       }
      
// //       // Add points for dietary restrictions (more important to accommodate)
// //       if (dietary && dietary.length > 0) {
// //         score += 5;
// //       }
      
// //       return score;
// //     }
  
// //     calculateRelationshipScore(guest, relationshipNetwork) {
// //       // Calculate score based on network connections
// //       if (!relationshipNetwork.nodes[guest.id]) {
// //         return 0;
// //       }
      
// //       const node = relationshipNetwork.nodes[guest.id];
      
// //       // Count number of strong connections (weight > 7)
// //       let strongConnectionCount = 0;
// //       let totalConnectionWeight = 0;
      
// //       node.connections.forEach(connectedId => {
// //         const edgeId = [guest.id, connectedId].sort().join("-");
// //         const edge = relationshipNetwork.edges[edgeId];
        
// //         if (edge) {
// //           if (edge.weight > 7) {
// //             strongConnectionCount++;
// //           }
// //           totalConnectionWeight += edge.weight;
// //         }
// //       });
      
// //       // Calculate final relationship score
// //       return (strongConnectionCount * 2) + (totalConnectionWeight / 10);
// //     }
  
// //     calculatePriorityScore(guest, baseScore) {
// //       // Apply configuration weights to calculate priority score
// //       return (
// //         (baseScore.rsvpScore * this.config.rsvpPriority / 10) +
// //         (baseScore.sideScore * this.config.sideSeparationPriority / 10) +
// //         (baseScore.foodScore * this.config.foodPreferencePriority / 10) +
// //         (baseScore.vipScore * 0.8) + // VIP status always has high importance
// //         (baseScore.accessibilityScore * 0.9) // Accessibility needs always have high importance
// //       );
// //     }
// //   }
  
// //   /**
// //    * Responsible for creating logical groups of guests
// //    * that should be seated together
// //    */
// //   class GuestGroupCreator {
// //     constructor(config) {
// //       this.config = config;
// //     }
  
// //     createGroups(scoredGuests, relationshipNetwork) {
// //       // Map of guest IDs to their profiles for easy lookup
// //       const guestMap = {};
// //       scoredGuests.forEach(guest => {
// //         guestMap[guest.id] = guest;
        
// //         // Also map additional guests
// //         guest.additionalGuests.forEach(subGuest => {
// //           guestMap[subGuest.id] = {
// //             ...subGuest,
// //             scores: guest.scores // Inherit scores from primary guest
// //           };
// //         });
// //       });
      
// //       // Step 1: Create initial groups based on family relationships
// //       let groups = this.createInitialFamilyGroups(scoredGuests, guestMap, relationshipNetwork);
      
// //       // Step 2: Merge small groups based on relationship strength
// //       groups = this.mergeSmallGroups(groups, relationshipNetwork);
      
// //       // Step 3: Split oversized groups if needed
// //       groups = this.splitOversizedGroups(groups, relationshipNetwork);
      
// //       // Step 4: Balance groups based on size constraints
// //       groups = this.balanceGroups(groups);
      
// //       return groups;
// //     }
  
// //     createInitialFamilyGroups(scoredGuests, guestMap, relationshipNetwork) {
// //       // Map to track which guests have been assigned to groups
// //       const assignedGuests = new Set();
// //       const groups = [];
      
// //       // Process guests in order of priority (highest first)
// //       const sortedGuests = [...scoredGuests].sort((a, b) => 
// //         b.scores.totalScore - a.scores.totalScore
// //       );
      
// //       sortedGuests.forEach(primaryGuest => {
// //         // Skip if already assigned
// //         if (assignedGuests.has(primaryGuest.id)) {
// //           return;
// //         }
        
// //         // Start a new group with this guest
// //         const group = {
// //           id: `group-${groups.length + 1}`,
// //           members: [primaryGuest.id],
// //           side: primaryGuest.side,
// //           hasAccessibilityNeeds: primaryGuest.hasAccessibilityNeeds,
// //           isVip: primaryGuest.isVip,
// //           avgScore: primaryGuest.scores.totalScore,
// //           familyIds: new Set([primaryGuest.familyId])
// //         };
        
// //         // Add this guest's additional guests to the group
// //         primaryGuest.additionalGuests.forEach(subGuest => {
// //           group.members.push(subGuest.id);
// //           assignedGuests.add(subGuest.id);
          
// //           // Update group properties
// //           group.hasAccessibilityNeeds = group.hasAccessibilityNeeds || subGuest.accessibility;
// //         });
        
// //         // Try to add family members
// //         this.addFamilyMembersToGroup(
// //           primaryGuest, 
// //           group, 
// //           assignedGuests, 
// //           guestMap, 
// //           relationshipNetwork
// //         );
        
// //         // Add the completed group
// //         groups.push(group);
        
// //         // Mark primary guest as assigned
// //         assignedGuests.add(primaryGuest.id);
// //       });
      
// //       // Calculate average scores and stats for each group
// //       groups.forEach(group => {
// //         group.avgScore = group.members.reduce((sum, memberId) => {
// //           const member = guestMap[memberId];
// //           return sum + (member.scores?.totalScore || 0);
// //         }, 0) / group.members.length;
        
// //         group.totalMembers = group.members.length;
// //       });
      
// //       return groups;
// //     }
  
// //     addFamilyMembersToGroup(primary, group, assignedGuests, guestMap, relationshipNetwork) {
// //       // Get all connections from relationship network
// //       const node = relationshipNetwork.nodes[primary.id];
// //       if (!node) return;
      
// //       // Process each connection
// //       node.connections.forEach(connectedId => {
// //         // Skip if already assigned
// //         if (assignedGuests.has(connectedId)) {
// //           return;
// //         }
        
// //         const connectedGuest = guestMap[connectedId];
// //         if (!connectedGuest) return;
        
// //         // Check edge type and weight
// //         const edgeId = [primary.id, connectedId].sort().join("-");
// //         const edge = relationshipNetwork.edges[edgeId];
        
// //         // Add to group if it's a strong family connection
// //         if (edge && edge.type === "family" && edge.weight >= 7) {
// //           // Add to group
// //           group.members.push(connectedId);
// //           assignedGuests.add(connectedId);
          
// //           // Update group properties
// //           group.hasAccessibilityNeeds = group.hasAccessibilityNeeds || 
// //                                        connectedGuest.hasAccessibilityNeeds || 
// //                                        connectedGuest.accessibility;
// //           group.isVip = group.isVip || connectedGuest.isVip;
          
// //           if (connectedGuest.familyId) {
// //             group.familyIds.add(connectedGuest.familyId);
// //           }
          
// //           // Recursively add their +1s if they have them
// //           if (connectedGuest.additionalGuests) {
// //             connectedGuest.additionalGuests.forEach(subGuest => {
// //               if (!assignedGuests.has(subGuest.id)) {
// //                 group.members.push(subGuest.id);
// //                 assignedGuests.add(subGuest.id);
                
// //                 // Update group properties
// //                 group.hasAccessibilityNeeds = group.hasAccessibilityNeeds || subGuest.accessibility;
// //               }
// //             });
// //           }
// //         }
// //       });
// //     }
  
// //     mergeSmallGroups(groups, relationshipNetwork) {
// //       // Don't merge if prioritizing family integrity
// //       if (this.config.prioritizeKeepingFamiliesTogether) {
// //         return groups;
// //       }
      
// //       // Sort groups by size (smallest first)
// //       groups.sort((a, b) => a.members.length - b.members.length);
      
// //       const mergedGroups = [];
// //       const processedGroups = new Set();
      
// //       // Process each small group
// //       groups.forEach((group, idx) => {
// //         // Skip if already processed
// //         if (processedGroups.has(idx)) {
// //           return;
// //         }
        
// //         // If group is too small, try to merge
// //         if (group.members.length < this.config.minTableCapacity) {
// //           // Find the best group to merge with
// //           let bestMatchIdx = -1;
// //           let bestMatchScore = -1;
          
// //           for (let i = 0; i < groups.length; i++) {
// //             // Skip if same group or already processed
// //             if (i === idx || processedGroups.has(i)) {
// //               continue;
// //             }
            
// //             const targetGroup = groups[i];
            
// //             // Skip if combined size would be too large
// //             if (group.members.length + targetGroup.members.length > this.config.maxTableCapacity) {
// //               continue;
// //             }
            
// //             // Calculate compatibility score
// //             const compatibilityScore = this.calculateGroupCompatibility(
// //               group, 
// //               targetGroup,
// //               relationshipNetwork
// //             );
            
// //             if (compatibilityScore > bestMatchScore) {
// //               bestMatchScore = compatibilityScore;
// //               bestMatchIdx = i;
// //             }
// //           }
          
// //           // If found a good match, merge the groups
// //           if (bestMatchIdx >= 0 && bestMatchScore > 0) {
// //             const targetGroup = groups[bestMatchIdx];
            
// //             // Create merged group
// //             const mergedGroup = {
// //               id: `merged-${group.id}-${targetGroup.id}`,
// //               members: [...group.members, ...targetGroup.members],
// //               side: this.determineMergedSide(group.side, targetGroup.side),
// //               hasAccessibilityNeeds: group.hasAccessibilityNeeds || targetGroup.hasAccessibilityNeeds,
// //               isVip: group.isVip || targetGroup.isVip,
// //               avgScore: (group.avgScore * group.members.length + 
// //                         targetGroup.avgScore * targetGroup.members.length) / 
// //                         (group.members.length + targetGroup.members.length),
// //               familyIds: new Set([...group.familyIds, ...targetGroup.familyIds]),
// //               totalMembers: group.members.length + targetGroup.members.length
// //             };
            
// //             mergedGroups.push(mergedGroup);
            
// //             // Mark both groups as processed
// //             processedGroups.add(idx);
// //             processedGroups.add(bestMatchIdx);
// //           } else {
// //             // No good match, keep the group as is
// //             mergedGroups.push({ ...group });
// //             processedGroups.add(idx);
// //           }
// //         } else {
// //           // Group is big enough, keep as is
// //           mergedGroups.push({ ...group });
// //           processedGroups.add(idx);
// //         }
// //       });
      
// //       // Add any unprocessed groups
// //       groups.forEach((group, idx) => {
// //         if (!processedGroups.has(idx)) {
// //           mergedGroups.push({ ...group });
// //         }
// //       });
      
// //       return mergedGroups;
// //     }
  
// //     calculateGroupCompatibility(groupA, groupB, relationshipNetwork) {
// //       // Calculate how compatible two groups are for merging
      
// //       // Check side compatibility
// //       const sideCompatibility = this.config.strictSideSeparation && 
// //                                groupA.side !== groupB.side ? 0 : 1;
      
// //       if (sideCompatibility === 0) {
// //         return 0; // Incompatible sides
// //       }
      
// //       // Count existing connections between members
// //       let connectionCount = 0;
      
// //       groupA.members.forEach(memberA => {
// //         groupB.members.forEach(memberB => {
// //           const edgeId = [memberA, memberB].sort().join("-");
// //           if (relationshipNetwork.edges[edgeId]) {
// //             connectionCount += relationshipNetwork.edges[edgeId].weight;
// //           }
// //         });
// //       });
      
// //       // Calculate overall compatibility score
// //       const avgConnectionStrength = connectionCount / (groupA.members.length * groupB.members.length);
      
// //       return avgConnectionStrength * sideCompatibility;
// //     }
  
// //     determineMergedSide(sideA, sideB) {
// //       // Determine what side a merged group should be considered
// //       if (sideA === sideB) {
// //         return sideA;
// //       } else if (sideA === "Both" || sideB === "Both") {
// //         return "Both";
// //       } else {
// //         return "Mixed"; // A mix of bride and groom sides
// //       }
// //     }
  
// //     splitOversizedGroups(groups, relationshipNetwork) {
// //       // Check if splitting families is allowed
// //       if (!this.config.allowSplittingFamilies) {
// //         return groups;
// //       }
      
// //       const finalGroups = [];
      
// //       groups.forEach(group => {
// //         // If group is too large, split it
// //         if (group.members.length > this.config.maxTableCapacity) {
// //           // Use community detection to find natural splits
// //           const subgroups = this.findSubgroups(group, relationshipNetwork);
// //           finalGroups.push(...subgroups);
// //         } else {
// //           finalGroups.push(group);
// //         }
// //       });
      
// //       return finalGroups;
// //     }
  
// //     findSubgroups(group, relationshipNetwork) {
// //       // Extract subgraph of just this group's members
// //       const subgraph = {
// //         nodes: {},
// //         edges: {}
// //       };
      
// //       // Add nodes
// //       group.members.forEach(memberId => {
// //         if (relationshipNetwork.nodes[memberId]) {
// //           subgraph.nodes[memberId] = { ...relationshipNetwork.nodes[memberId] };
// //         }
// //       });
      
// //       // Add edges within this group
// //       group.members.forEach(memberA => {
// //         group.members.forEach(memberB => {
// //           if (memberA !== memberB) {
// //             const edgeId = [memberA, memberB].sort().join("-");
// //             if (relationshipNetwork.edges[edgeId]) {
// //               subgraph.edges[edgeId] = { ...relationshipNetwork.edges[edgeId] };
// //             }
// //           }
// //         });
// //       });
      
// //       // Use a simplified community detection approach (greedy modularity maximization)
// //       const communities = this.detectCommunities(subgraph, group.members);
      
// //       // Convert communities into new groups
// //       const subgroups = communities.map((community, idx) => {
// //         // Calculate new group properties
// //         const isVip = community.some(memberId => 
// //           relationshipNetwork.nodes[memberId]?.isVip
// //         );
        
// //         const hasAccessibilityNeeds = community.some(memberId => 
// //           relationshipNetwork.nodes[memberId]?.hasAccessibilityNeeds
// //         );
        
// //         // Determine side for the subgroup
// //         const sides = community.map(memberId => 
// //           relationshipNetwork.nodes[memberId]?.side
// //         ).filter(Boolean);
        
// //         const side = this.determinePredominantSide(sides);
        
// //         // Create the new group
// //         return {
// //           id: `${group.id}-split-${idx + 1}`,
// //           members: community,
// //           side,
// //           hasAccessibilityNeeds,
// //           isVip,
// //           avgScore: group.avgScore, // Inherit average score
// //           familyIds: new Set([...group.familyIds]), // Inherit family IDs
// //           totalMembers: community.length,
// //           splitFromGroup: group.id
// //         };
// //       });
      
// //       return subgroups;
// //     }
  
// //     detectCommunities(graph, members) {
// //       // Simplified greedy modularity-based community detection
// //       // Start with each node in its own community
// //       const communities = {};
// //       members.forEach(memberId => {
// //         if (graph.nodes[memberId]) {
// //           communities[memberId] = [memberId];
// //         }
// //       });
      
// //       // Iteratively merge communities based on connection strength
// //       let merged = true;
// //       while (merged && Object.keys(communities).length > 1) {
// //         merged = false;
        
// //         // Find the best merge candidates
// //         let bestMerge = null;
// //         let bestMergeScore = -1;
        
// //         const communityIds = Object.keys(communities);
        
// //         for (let i = 0; i < communityIds.length; i++) {
// //           for (let j = i + 1; j < communityIds.length; j++) {
// //             const communityA = communities[communityIds[i]];
// //             const communityB = communities[communityIds[j]];
            
// //             // Skip if merged community would be too large
// //             if (communityA.length + communityB.length > this.config.maxTableCapacity) {
// //               continue;
// //             }
            
// //             // Calculate connection strength between communities
// //             let connectionStrength = 0;
            
// //             communityA.forEach(memberA => {
// //               communityB.forEach(memberB => {
// //                 const edgeId = [memberA, memberB].sort().join("-");
// //                 if (graph.edges[edgeId]) {
// //                   connectionStrength += graph.edges[edgeId].weight;
// //                 }
// //               });
// //             });
            
// //             // Normalize by community sizes
// //             const score = connectionStrength / (communityA.length * communityB.length);
            
// //             if (score > bestMergeScore) {
// //               bestMergeScore = score;
// //               bestMerge = [communityIds[i], communityIds[j]];
// //             }
// //           }
// //         }
        
// //         // Merge the best candidates if found
// //         if (bestMerge && bestMergeScore > 0.3) { // Threshold for merging
// //           const [communityA, communityB] = bestMerge;
          
// //           // Create merged community
// //           communities[communityA] = [
// //             ...communities[communityA],
// //             ...communities[communityB]
// //           ];
          
// //           // Remove the merged community
// //           delete communities[communityB];
          
// //           merged = true;
// //         }
// //       }
      
// //       return Object.values(communities);
// //     }
  
// //     determinePredominantSide(sides) {
// //       // Count occurrences of each side
// //       const counts = sides.reduce((acc, side) => {
// //         acc[side] = (acc[side] || 0) + 1;
// //         return acc;
// //       }, {});
      
// //       // Find the most common side
// //       let predominantSide = "General";
// //       let maxCount = 0;
      
// //       Object.entries(counts).forEach(([side, count]) => {
// //         if (count > maxCount) {
// //           maxCount = count;
// //           predominantSide = side;
// //         }
// //       });
      
// //       return predominantSide;
// //     }
    
// //     balanceGroups(groups) {
// //       // Balance group sizes if needed
// //       if (!this.config.balanceTableSizes) {
// //         return groups;
// //       }
      
// //       const balancedGroups = [...groups];
      
// //       // Sort by size (largest first)
// //       balancedGroups.sort((a, b) => b.members.length - a.members.length);
      
// //       // Identify too-small groups
// //       const smallGroups = balancedGroups.filter(
// //         group => group.members.length < this.config.minTableCapacity
// //       );
      
// //       // Distribute members from large groups to small ones if possible
// //       if (smallGroups.length > 0) {
// //         for (let i = 0; i < balancedGroups.length; i++) {
// //           const largeGroup = balancedGroups[i];
          
// //           // Skip if not large enough to donate members
// //           if (largeGroup.members.length <= this.config.standardTableCapacity) {
// //             continue;
// //           }
          
// //           // Identify members that could potentially be moved
// //           // (prefer members without strong family ties to the group)
// //           const movableMembers = this.identifyMovableMembers(largeGroup);
          
// //           // Try to move members to small groups
// //           for (const smallGroup of smallGroups) {
// //             // Skip if small group is now large enough
// //             if (smallGroup.members.length >= this.config.minTableCapacity) {
// //               continue;
// //             }
            
// //             // Calculate how many members are needed
// //             const neededMembers = this.config.minTableCapacity - smallGroup.members.length;
            
// //             // Find compatible members to move
// //             const compatibleMembers = this.findCompatibleMembers(
// //               movableMembers, 
// //               smallGroup,
// //               neededMembers
// //             );
            
// //             // Move the members
// //             compatibleMembers.forEach(memberId => {
// //               // Remove from large group
// //               largeGroup.members = largeGroup.members.filter(id => id !== memberId);
              
// //               // Add to small group
// //               smallGroup.members.push(memberId);
              
// //               // Remove from movable members
// //               movableMembers.splice(movableMembers.indexOf(memberId), 1);
// //             });
            
// //             // Update group sizes
// //             largeGroup.totalMembers = largeGroup.members.length;
// //             smallGroup.totalMembers = smallGroup.members.length;
            
// //             // Stop if large group is now at or below standard capacity
// //             if (largeGroup.members.length <= this.config.standardTableCapacity) {
// //               break;
// //             }
// //           }
// //         }
// //       }
      
// //       return balancedGroups;
// //     }
  
// //     identifyMovableMembers(group) {
// //       // Identify members that could be moved to other groups
// //       // (prefer non-family members or those with weaker connections)
      
// //       // For this simplified implementation, just return a copy of all members
// //       // In a real implementation, you'd analyze the connection strengths and family ties
// //       return [...group.members];
// //     }
  
// //     findCompatibleMembers(movableMembers, targetGroup, count) {
// //       // In a real implementation, you'd find members most compatible with the target group
// //       // For this simplified version, just take the first n members
// //       return movableMembers.slice(0, count);
// //     }
// //   }
  
// //   /**
// //    * Responsible for assigning guest groups to appropriate tables
// //    * and optimizing the overall arrangement
// //    */
// //   class TableAssigner {
// //     constructor(tableTypes, config) {
// //       this.tableTypes = tableTypes;
// //       this.config = config;
// //     }
  
// //     assignTables(guestGroups, scoredGuests) {
// //       // Step 1: Determine the number and types of tables needed
// //       const tableRequirements = this.calculateTableRequirements(guestGroups);
      
// //       // Step 2: Create the actual tables
// //       const tables = this.createTables(tableRequirements);
      
// //       // Step 3: Sort guest groups by special needs and importance
// //       const sortedGroups = this.sortGroupsByPriority(guestGroups);
      
// //       // Step 4: Assign groups to tables
// //       const assignments = this.assignGroupsToTables(sortedGroups, tables);
      
// //       // Step 5: Optimize placement within tables
// //       const optimizedPlan = this.optimizePlacement(assignments);
      
// //       return optimizedPlan;
// //     }
  
// //     calculateTableRequirements(guestGroups) {
// //       // Count total guests
// //       const totalGuests = guestGroups.reduce((sum, group) => sum + group.totalMembers, 0);
      
// //       // Count special needs
// //       const vipGuests = guestGroups.filter(group => group.isVip).reduce(
// //         (sum, group) => sum + group.totalMembers, 0
// //       );
      
// //       const accessibilityGuests = guestGroups.filter(
// //         group => group.hasAccessibilityNeeds
// //       ).reduce((sum, group) => sum + group.totalMembers, 0);
      
// //       // Calculate table requirements
// //       const requirements = {
// //         headTable: 1, // Always have one head table
// //         vipTables: Math.ceil(vipGuests / this.config.vipTableCapacity),
// //         accessibilityTables: Math.ceil(accessibilityGuests / this.config.accessibilityTableCapacity),
// //         standardTables: 0
// //       };
      
// //       // Calculate remaining guests
// //       const remainingGuests = totalGuests - vipGuests - accessibilityGuests;
      
// //       // Determine standard tables needed
// //       requirements.standardTables = Math.ceil(remainingGuests / this.config.standardTableCapacity);
      
// //       // Add buffer tables if specified
// //       const bufferTables = Math.ceil(
// //         (requirements.vipTables + requirements.accessibilityTables + requirements.standardTables) *
// //         (this.config.capacityBuffer / 100)
// //       );
      
// //       requirements.standardTables += bufferTables;
      
// //       return requirements;
// //     }
  
// //     createTables(tableRequirements) {
// //       const tables = [];
      
// //       // Create head table (specifically for bride, groom, and wedding party)
// //       tables.push({
// //         id: "table-head",
// //         type: "Head Table",
// //         capacity: 8, // Larger head table to fit bride, groom and wedding party
// //         assignedGuests: [],
// //         priority: 100, // Highest priority
// //         specialPurpose: "wedding-party"
// //       });
      
// //       // Create family tables
// //       tables.push({
// //         id: "table-family-bride",
// //         type: "Family Tables",
// //         capacity: 8, // Standard capacity
// //         assignedGuests: [],
// //         priority: 95, // Very high priority
// //         side: "Bride",
// //         specialPurpose: "bride-family"
// //       });
      
// //       tables.push({
// //         id: "table-family-groom",
// //         type: "Family Tables",
// //         capacity: 8, // Standard capacity
// //         assignedGuests: [],
// //         priority: 95, // Very high priority
// //         side: "Groom",
// //         specialPurpose: "groom-family"
// //       });
      
// //       // Create VIP tables
// //       for (let i = 0; i < tableRequirements.vipTables; i++) {
// //         tables.push({
// //           id: `table-vip-${i + 1}`,
// //           type: "VIP Table",
// //           capacity: this.config.vipTableCapacity,
// //           assignedGuests: [],
// //           priority: 90 // High priority
// //         });
// //       }
      
// //       // Create accessibility tables
// //       for (let i = 0; i < tableRequirements.accessibilityTables; i++) {
// //         tables.push({
// //           id: `table-access-${i + 1}`,
// //           type: "Reserved Tables", // Use the "Reserved Tables" type for accessibility
// //           capacity: this.config.accessibilityTableCapacity,
// //           assignedGuests: [],
// //           isAccessible: true,
// //           priority: 85 // High priority
// //         });
// //       }
      
// //       // Create standard tables
// //       for (let i = 0; i < tableRequirements.standardTables; i++) {
// //         tables.push({
// //           id: `table-std-${i + 1}`,
// //           type: "General Guest Tables",
// //           capacity: this.config.standardTableCapacity,
// //           assignedGuests: [],
// //           priority: 50 // Standard priority
// //         });
// //       }
      
// //       return tables;
// //     }
  
// //     sortGroupsByPriority(guestGroups) {
// //       // Copy the groups to avoid modifying originals
// //       const sortedGroups = [...guestGroups];
      
// //       // Sort by:
// //       // 1. Accessibility needs (highest)
// //       // 2. VIP status
// //       // 3. Group size (larger first)
// //       // 4. Average score
// //       sortedGroups.sort((a, b) => {
// //         if (a.hasAccessibilityNeeds !== b.hasAccessibilityNeeds) {
// //           return a.hasAccessibilityNeeds ? -1 : 1;
// //         }
        
// //         if (a.isVip !== b.isVip) {
// //           return a.isVip ? -1 : 1;
// //         }
        
// //         if (a.totalMembers !== b.totalMembers) {
// //           return b.totalMembers - a.totalMembers;
// //         }
        
// //         return b.avgScore - a.avgScore;
// //       });
      
// //       return sortedGroups;
// //     }
  
// //     assignGroupsToTables(sortedGroups, tables) {
// //       // Create a copy of tables to work with
// //       const workingTables = tables.map(table => ({
// //         ...table,
// //         remainingCapacity: table.capacity,
// //         guests: []
// //       }));
      
// //       // Track which guests have been assigned to avoid duplicates
// //       const assignedGuests = new Set();
      
// //       // Track which groups have been assigned
// //       const assignedGroups = new Set();
      
// //       // ------ HEAD TABLE ASSIGNMENT - HIGHEST PRIORITY ------
      
// //       // Find the head table
// //       const headTable = workingTables.find(table => table.id === "table-head");
      
// //       if (headTable) {
// //         // First, look for bride and groom
// //         const brideAndGroom = sortedGroups.filter(group => {
// //           return group.members.some(memberId => {
// //             const member = this.findGuestById(memberId, sortedGroups);
// //             return member && (
// //               member.relationshipToCouple === "Bride" || 
// //               member.relationshipToCouple === "Groom"
// //             );
// //           });
// //         });
        
// //         // Assign bride and groom first
// //         if (brideAndGroom.length > 0) {
// //           brideAndGroom.forEach(group => {
// //             // Find the bride/groom in this group
// //             const vipMembers = group.members.filter(memberId => {
// //               const member = this.findGuestById(memberId, sortedGroups);
// //               return member && (
// //                 member.relationshipToCouple === "Bride" || 
// //                 member.relationshipToCouple === "Groom"
// //               );
// //             });
            
// //             // Assign these VIP members
// //             vipMembers.forEach(memberId => {
// //               if (!assignedGuests.has(memberId) && headTable.remainingCapacity > 0) {
// //                 headTable.guests.push(memberId);
// //                 headTable.remainingCapacity -= 1;
// //                 assignedGuests.add(memberId);
// //               }
// //             });
            
// //             // Mark group as fully or partially assigned
// //             if (vipMembers.length === group.members.length) {
// //               assignedGroups.add(group.id);
// //             }
// //           });
// //         }
        
// //         // If head table still has space, add wedding party (best man, maid of honor, etc.)
// //         if (headTable.remainingCapacity > 0) {
// //           const weddingParty = sortedGroups.filter(group => {
// //             return group.members.some(memberId => {
// //               const member = this.findGuestById(memberId, sortedGroups);
// //               return member && (
// //                 member.relationshipToCouple === "Best Man" || 
// //                 member.relationshipToCouple === "Maid of Honor" ||
// //                 member.relationshipToCouple === "Bridesmaid" ||
// //                 member.relationshipToCouple === "Groomsman"
// //               );
// //             });
// //           });
          
// //           // Assign wedding party members
// //           if (weddingParty.length > 0) {
// //             weddingParty.forEach(group => {
// //               const partyMembers = group.members.filter(memberId => {
// //                 const member = this.findGuestById(memberId, sortedGroups);
// //                 return member && (
// //                   member.relationshipToCouple === "Best Man" || 
// //                   member.relationshipToCouple === "Maid of Honor" ||
// //                   member.relationshipToCouple === "Bridesmaid" ||
// //                   member.relationshipToCouple === "Groomsman"
// //                 );
// //               });
              
// //               // Assign these members
// //               partyMembers.forEach(memberId => {
// //                 if (!assignedGuests.has(memberId) && headTable.remainingCapacity > 0) {
// //                   headTable.guests.push(memberId);
// //                   headTable.remainingCapacity -= 1;
// //                   assignedGuests.add(memberId);
// //                 }
// //               });
              
// //               // Mark group as fully or partially assigned
// //               if (partyMembers.length === group.members.length) {
// //                 assignedGroups.add(group.id);
// //               }
// //             });
// //           }
// //         }
        
// //         // If head table is still empty, leave it empty rather than filling with non-wedding party
// //         if (headTable.guests.length === 0) {
// //           console.log("Head table could not be assigned with bride, groom, or wedding party.");
// //         }
// //       }
      
// //       // ------ REGULAR TABLE ASSIGNMENTS ------
      
// //       // First pass: Focus on assigning bride's family to bride's family table
// //       this.assignGroupsToTableBySide(
// //         sortedGroups, 
// //         workingTables, 
// //         assignedGroups, 
// //         assignedGuests,
// //         "Bride", 
// //         "bride-family"
// //       );
      
// //       // Second pass: Focus on assigning groom's family to groom's family table
// //       this.assignGroupsToTableBySide(
// //         sortedGroups, 
// //         workingTables, 
// //         assignedGroups, 
// //         assignedGuests,
// //         "Groom", 
// //         "groom-family"
// //       );
      
// //       // Third pass: handle accessibility needs
// //       sortedGroups.forEach(group => {
// //         if (group.hasAccessibilityNeeds && !assignedGroups.has(group.id)) {
// //           // Find accessibility tables with enough capacity
// //           const accessibleTables = workingTables.filter(
// //             table => table.isAccessible && table.remainingCapacity >= this.countUnassignedMembers(group, assignedGuests)
// //           );
          
// //           if (accessibleTables.length > 0) {
// //             // Sort by remaining capacity (choose the best fit)
// //             accessibleTables.sort((a, b) => a.remainingCapacity - b.remainingCapacity);
            
// //             // Assign to the best-fit table
// //             const targetTable = accessibleTables[0];
// //             this.assignGroupMembersToTable(group, targetTable, assignedGuests);
            
// //             assignedGroups.add(group.id);
// //           }
// //         }
// //       });
      
// //       // Fourth pass: handle VIP groups
// //       sortedGroups.forEach(group => {
// //         if (group.isVip && !assignedGroups.has(group.id)) {
// //           // Find VIP tables with enough capacity
// //           const vipTables = workingTables.filter(
// //             table => table.type === "VIP Table" && 
// //                    table.remainingCapacity >= this.countUnassignedMembers(group, assignedGuests)
// //           );
          
// //           if (vipTables.length > 0) {
// //             // Sort by remaining capacity (choose the best fit)
// //             vipTables.sort((a, b) => a.remainingCapacity - b.remainingCapacity);
            
// //             // Assign to the best-fit table
// //             const targetTable = vipTables[0];
// //             this.assignGroupMembersToTable(group, targetTable, assignedGuests);
            
// //             assignedGroups.add(group.id);
// //           }
// //         }
// //       });
      
// //       // Fifth pass: assign remaining groups to available tables
// //       sortedGroups.forEach(group => {
// //         if (!assignedGroups.has(group.id)) {
// //           // Skip if all members are already assigned
// //           if (this.countUnassignedMembers(group, assignedGuests) === 0) {
// //             assignedGroups.add(group.id);
// //             return;
// //           }
          
// //           // Find tables with enough capacity
// //           let eligibleTables = workingTables.filter(
// //             table => table.remainingCapacity >= this.countUnassignedMembers(group, assignedGuests)
// //           );
          
// //           // Skip head table for general assignment
// //           eligibleTables = eligibleTables.filter(table => 
// //             table.id !== "table-head" && 
// //             !table.specialPurpose
// //           );
          
// //           if (eligibleTables.length > 0) {
// //             // Sort by table type priority and remaining capacity
// //             eligibleTables.sort((a, b) => {
// //               if (a.priority !== b.priority) {
// //                 return b.priority - a.priority;
// //               }
              
// //               // Prefer tables with more similar guests (by side)
// //               if (group.side && a.side === group.side && b.side !== group.side) {
// //                 return -1;
// //               }
// //               if (group.side && b.side === group.side && a.side !== group.side) {
// //                 return 1;
// //               }
              
// //               // Then focus on best space utilization
// //               return a.remainingCapacity - b.remainingCapacity;
// //             });
            
// //             // Assign to the best-fit table
// //             const targetTable = eligibleTables[0];
// //             this.assignGroupMembersToTable(group, targetTable, assignedGuests);
            
// //             assignedGroups.add(group.id);
// //           }
// //         }
// //       });
      
// //       // Final pass: assign any remaining groups by splitting if necessary
// //       sortedGroups.forEach(group => {
// //         if (!assignedGroups.has(group.id) && this.config.allowSplittingFamilies) {
// //           // Skip if all members are already assigned
// //           if (this.countUnassignedMembers(group, assignedGuests) === 0) {
// //             assignedGroups.add(group.id);
// //             return;
// //           }
          
// //           // We need to split this group
// //           const unassignedMembers = group.members.filter(
// //             memberId => !assignedGuests.has(memberId)
// //           );
          
// //           // Assign members to tables with remaining capacity
// //           this.distributeUnassignedMembers(unassignedMembers, workingTables, assignedGuests);
          
// //           assignedGroups.add(group.id);
// //         }
// //       });
      
// //       // Remove empty tables from the final output
// //       const nonEmptyTables = workingTables.filter(table => table.guests.length > 0);
      
// //       // Check if any groups remain unassigned
// //       const unassignedGroups = sortedGroups.filter(group => {
// //         return !assignedGroups.has(group.id) && 
// //               this.countUnassignedMembers(group, assignedGuests) > 0;
// //       });
      
// //       if (unassignedGroups.length > 0) {
// //         console.warn(`Warning: ${unassignedGroups.length} groups couldn't be assigned to tables`);
// //       }
      
// //       // Convert the working tables back to the expected format
// //       return {
// //         tables: nonEmptyTables.map(table => ({
// //           id: table.id,
// //           type: table.type,
// //           capacity: table.capacity,
// //           guests: table.guests,
// //           remainingCapacity: table.remainingCapacity,
// //           isAccessible: table.isAccessible,
// //           side: table.side,
// //           specialPurpose: table.specialPurpose
// //         })),
// //         unassignedGroups: unassignedGroups.map(group => group.id),
// //         unassignedGuests: this.countTotalUnassignedGuests(sortedGroups, assignedGuests)
// //       };
// //     }
    
// //     countTotalUnassignedGuests(groups, assignedGuests) {
// //       let count = 0;
// //       groups.forEach(group => {
// //         group.members.forEach(memberId => {
// //           if (!assignedGuests.has(memberId)) {
// //             count++;
// //           }
// //         });
// //       });
// //       return count;
// //     }
    
// //     countUnassignedMembers(group, assignedGuests) {
// //       return group.members.filter(memberId => !assignedGuests.has(memberId)).length;
// //     }
    
// //     findGuestById(guestId, groups) {
// //       // Helper to find a guest by ID across all groups
// //       for (const group of groups) {
// //         const member = group.members.find(id => id === guestId);
// //         if (member) {
// //           // Return the actual guest data
// //           return member;
// //         }
// //       }
// //       return null;
// //     }
    
// //     assignGroupMembersToTable(group, table, assignedGuests) {
// //       // Only assign members that haven't been assigned elsewhere
// //       const unassignedMembers = group.members.filter(
// //         memberId => !assignedGuests.has(memberId)
// //       );
      
// //       // Assign as many as will fit
// //       const membersToAssign = unassignedMembers.slice(0, table.remainingCapacity);
      
// //       membersToAssign.forEach(memberId => {
// //         table.guests.push(memberId);
// //         assignedGuests.add(memberId);
// //       });
      
// //       table.remainingCapacity -= membersToAssign.length;
// //     }
    
// //     distributeUnassignedMembers(members, tables, assignedGuests) {
// //       // Assign members to tables with space, one by one
// //       for (const memberId of members) {
// //         if (assignedGuests.has(memberId)) continue;
        
// //         // Find any table with space
// //         const availableTables = tables.filter(table => 
// //           table.remainingCapacity > 0 && 
// //           table.id !== "table-head" &&
// //           !table.specialPurpose
// //         );
        
// //         if (availableTables.length === 0) {
// //           // No more space anywhere
// //           break;
// //         }
        
// //         // Select best table
// //         availableTables.sort((a, b) => {
// //           // Prefer tables that are closer to being full
// //           return a.remainingCapacity - b.remainingCapacity;
// //         });
        
// //         const targetTable = availableTables[0];
// //         targetTable.guests.push(memberId);
// //         targetTable.remainingCapacity -= 1;
// //         assignedGuests.add(memberId);
// //       }
// //     }
    
// //     assignGroupsToTableBySide(groups, tables, assignedGroups, assignedGuests, side, specialPurpose) {
// //       // Find the appropriate table
// //       const targetTable = tables.find(t => t.specialPurpose === specialPurpose);
// //       if (!targetTable) return;
      
// //       // Find groups from this side
// //       const sideGroups = groups.filter(g => 
// //         g.side === side && 
// //         !assignedGroups.has(g.id)
// //       );
      
// //       // Sort by importance
// //       sideGroups.sort((a, b) => b.avgScore - a.avgScore);
      
// //       // Assign groups until the table is full
// //       for (const group of sideGroups) {
// //         // Count unassigned members
// //         const unassignedCount = this.countUnassignedMembers(group, assignedGuests);
        
// //         // Skip if all members are already assigned
// //         if (unassignedCount === 0) {
// //           assignedGroups.add(group.id);
// //           continue;
// //         }
        
// //         // Skip if too large for remaining capacity
// //         if (unassignedCount > targetTable.remainingCapacity) continue;
        
// //         // Assign the group
// //         this.assignGroupMembersToTable(group, targetTable, assignedGuests);
        
// //         // Mark group as assigned
// //         assignedGroups.add(group.id);
        
// //         // Stop if table is full
// //         if (targetTable.remainingCapacity <= 0) break;
// //       }
// //     }
    
// //     selectTopVIPsForHeadTable(groups, maxCapacity) {
// //       // Flatten all guest IDs
// //       const allGuestIds = [];
// //       groups.forEach(group => {
// //         group.members.forEach(memberId => {
// //           allGuestIds.push({
// //             id: memberId,
// //             groupId: group.id,
// //             score: group.avgScore,
// //             isVip: group.isVip
// //           });
// //         });
// //       });
      
// //       // Sort by VIP status and score
// //       allGuestIds.sort((a, b) => {
// //         if (a.isVip !== b.isVip) {
// //           return a.isVip ? -1 : 1;
// //         }
// //         return b.score - a.score;
// //       });
      
// //       // Take the top VIPs based on capacity
// //       return allGuestIds.slice(0, maxCapacity).map(g => g.id);
// //     }
  
// //     optimizePlacement(assignments) {
// //       // In a real implementation, this would optimize guest placement within tables
// //       // For this simplified version, return the assignments as is
// //       return assignments;
// //     }
// //   }
  
// //   // Usage example
// //   function createSeatingPlan(guestsData, attireCategories, tableTypes, config) {
// //     const seatingSystem = new SeatingArrangementSystem(
// //       guestsData, 
// //       attireCategories, 
// //       tableTypes, 
// //       config
// //     );
    
// //     return seatingSystem.generateSeatingPlan();
// //   }
  
// //   // Export the main function and classes
// // export  {
// //     createSeatingPlan,
// //     SeatingArrangementSystem,
// //     GuestAnalyzer,
// //     RelationshipGraph,
// //     GuestScorer,
// //     GuestGroupCreator,
// //     TableAssigner
// //   };
// /**
//  * Nigerian Wedding Intelligent Seating Algorithm
//  * A modular system that creates optimal seating arrangements for wedding guests
//  * based on relationships, preferences, and custom configuration parameters.
//  */

// // Main orchestrator class
// class SeatingArrangementSystem {
//     constructor(guestsData, attireCategories, tableTypes, config) {
//       this.guestsData = guestsData;
//       this.attireCategories = attireCategories;
//       this.tableTypes = tableTypes;
//       this.config = config;
      
//       // Initialize processors
//       this.guestAnalyzer = new GuestAnalyzer(attireCategories);
//       this.relationshipGraph = new RelationshipGraph();
//       this.guestScorer = new GuestScorer(config);
//       this.groupCreator = new GuestGroupCreator(config);
//       this.tableAssigner = new TableAssigner(tableTypes, config);
//     }
  
//     generateSeatingPlan() {
//       // Step 1: Analyze all guests and create enhanced profiles
//       const guestProfiles = this.guestsData.map(guest => 
//         this.guestAnalyzer.createGuestProfile(guest)
//       );
  
//       // Step 2: Create relationship network
//       const relationshipNetwork = this.relationshipGraph.buildNetwork(guestProfiles);
  
//       // Step 3: Score guests based on various criteria
//       const scoredGuests = this.guestScorer.scoreGuests(guestProfiles, relationshipNetwork);
  
//       // Step 4: Create logical groups of guests
//       const guestGroups = this.groupCreator.createGroups(scoredGuests, relationshipNetwork);
  
//       // Step 5: Assign groups to appropriate tables
//       const seatingPlan = this.tableAssigner.assignTables(guestGroups, scoredGuests);
  
//       // Step 6: Post-process the seating plan to ensure tables are properly utilized
//       const optimizedPlan = this.optimizeTableUtilization(seatingPlan);
  
//       return {
//         seatingPlan: optimizedPlan,
//         stats: this.generateStats(optimizedPlan),
//         guests: scoredGuests,
//         allGuests: this.getAllGuests(scoredGuests) // Include flattened list of all guests (primary + additional)
//       };
//     }
  
//     optimizeTableUtilization(seatingPlan) {
//       const tables = [...seatingPlan.tables];
      
//       // Sort tables by occupancy rate (emptier tables first)
//       tables.sort((a, b) => {
//         const occupancyA = a.guests.length / a.capacity;
//         const occupancyB = b.guests.length / b.capacity;
//         return occupancyA - occupancyB;
//       });
  
//       // Find empty or under-utilized tables
//       const emptyTables = tables.filter(table => table.guests.length === 0);
      
//       // If we have empty tables, we should consolidate guests
//       if (emptyTables.length > 0) {
//         // Remove empty tables from the plan
//         const reducedTables = tables.filter(table => table.guests.length > 0);
        
//         // Update the seating plan
//         return {
//           ...seatingPlan,
//           tables: reducedTables,
//           unassignedGroups: seatingPlan.unassignedGroups || []
//         };
//       }
      
//       return seatingPlan;
//     }
  
//     getAllGuests(scoredGuests) {
//       // Flatten the list of guests to include both primary and additional guests
//       const allGuests = [];
      
//       scoredGuests.forEach(guest => {
//         // Add primary guest
//         allGuests.push(guest);
        
//         // Add all additional guests with proper metadata
//         if (guest.additionalGuests && guest.additionalGuests.length > 0) {
//           guest.additionalGuests.forEach(additionalGuest => {
//             allGuests.push({
//               ...additionalGuest,
//               isPlusOne: true,
//               primaryGuestId: guest.id,
//               // Inherit some properties from primary guest if not present
//               side: additionalGuest.side || guest.side,
//               relationshipToCouple: additionalGuest.relationship || 'Guest of ' + guest.relationshipToCouple,
//               scores: additionalGuest.scores || guest.scores
//             });
//           });
//         }
//       });
      
//       return allGuests;
//     }
  
//     generateStats(seatingPlan) {
//       // Calculate statistics about the seating plan
//       const totalTables = seatingPlan.tables.length;
//       const totalGuests = seatingPlan.tables.reduce((sum, table) => sum + table.guests.length, 0);
      
//       return {
//         totalTables,
//         totalGuests,
//         tablesByType: this.countTablesByType(seatingPlan.tables),
//         averageTableSize: totalGuests / totalTables
//       };
//     }
  
//     countTablesByType(tables) {
//       return tables.reduce((counts, table) => {
//         counts[table.type] = (counts[table.type] || 0) + 1;
//         return counts;
//       }, {});
//     }
//   }
  
//   /**
//    * Responsible for analyzing guest data and creating enriched profiles
//    * with additional metadata needed for the seating algorithm
//    */
//   class GuestAnalyzer {
//     constructor(attireCategories) {
//       this.attireCategories = attireCategories;
//     }
  
//     createGuestProfile(guest) {
//       // Extract base info
//       const profile = {
//         id: guest.id,
//         name: `${guest.name} ${guest.surname}`,
//         firstName: guest.name,
//         lastName: guest.surname,
//         email: guest.email,
//         phone: guest.phone,
        
//         // Side and relationship info
//         side: guest.connections.side,
//         relationshipToCouple: guest.connections.relationshipToCouple,
        
//         // RSVP status and participating events
//         rsvpStatus: guest.eventParticipation.rsvpStatus,
//         events: guest.eventParticipation.events,
        
//         // Special requirements
//         dietary: guest.specialRequirements.dietary,
//         accessibility: guest.specialRequirements.accessibility,
//         preferredFood: guest.specialRequirements.preferredFood,
//         notes: guest.specialRequirements.notes,
        
//         // Additional calculation fields
//         isVip: this.determineVipStatus(guest),
//         isConfirmed: guest.eventParticipation.rsvpStatus === "Confirmed",
//         hasAccessibilityNeeds: guest.specialRequirements.accessibility,
        
//         // Attire info 
//         attire: this.extractAttireInfo(guest.attireSelections),
        
//         // Calculate family group
//         familyId: this.determineFamilyId(guest),
        
//         // Is this a bride or groom?
//         isBrideOrGroom: this.isBrideOrGroom(guest),
        
//         // Process additional guests
//         additionalGuests: this.processAdditionalGuests(guest.additionalGuests, guest.id),
        
//         // Original data reference for any other needed info
//         originalData: guest
//       };
      
//       return profile;
//     }
  
//     determineVipStatus(guest) {
//       // Special case - if they're the bride or groom, they're definitely VIP
//       if (guest.connections.relationshipToCouple === "Bride" || 
//           guest.connections.relationshipToCouple === "Groom" ||
//           guest.id === "bride" || 
//           guest.id === "groom") {
//         return true;
//       }
      
//       // Wedding party members are VIPs
//       const weddingPartyRoles = ["Best Man", "Maid of Honor", "Bridesmaid", "Groomsman"];
//       if (weddingPartyRoles.includes(guest.connections.relationshipToCouple)) {
//         return true;
//       }
      
//       // Determine VIP status based on relationship, contributions, etc.
//       const vipRelationships = ["Grandparent", "Parent", "Sibling", "Uncle", "Aunt"];
      
//       // Check relationship
//       if (vipRelationships.includes(guest.connections.relationshipToCouple)) {
//         return true;
//       }
      
//       // Check financial contribution (if over 100,000 is VIP)
//       const totalContribution = guest.contributions?.monetary?.reduce((sum, contrib) => sum + contrib.amount, 0) || 0;
//       if (totalContribution > 100000) {
//         return true;
//       }
      
//       return false;
//     }
  
//     isBrideOrGroom(guest) {
//       return guest.connections.relationshipToCouple === "Bride" || 
//              guest.connections.relationshipToCouple === "Groom" ||
//              guest.id === "bride" || 
//              guest.id === "groom";
//     }
  
//     extractAttireInfo(attireSelections) {
//       if (!attireSelections || attireSelections.length === 0) {
//         return null;
//       }
      
//       // Extract the primary attire info
//       const primaryAttire = attireSelections[0];
      
//       // Map attire selection to category
//       const attireCategory = this.attireCategories.find(
//         category => category.id === primaryAttire.attireId
//       );
      
//       return {
//         id: primaryAttire.attireId,
//         type: primaryAttire.attireType,
//         category: attireCategory ? attireCategory.name : null,
//         side: this.determineAttireSide(primaryAttire.attireType),
//         ordered: primaryAttire.ordered
//       };
//     }
  
//     determineAttireSide(attireType) {
//       if (!attireType) return null;
      
//       if (attireType.includes("Bride's Side")) {
//         return "Bride";
//       } else if (attireType.includes("Groom's Side")) {
//         return "Groom";
//       } else if (attireType.includes("Bridesmaid")) {
//         return "Bride";
//       } else if (attireType.includes("Groomsmen")) {
//         return "Groom";
//       } else {
//         return "General";
//       }
//     }
  
//     determineFamilyId(guest) {
//       // Create a family ID based on surname and side
//       return `${guest.surname.toLowerCase()}-${guest.connections.side.toLowerCase()}`;
//     }
  
//     processAdditionalGuests(additionalGuests, primaryGuestId) {
//       if (!additionalGuests || additionalGuests.length === 0) {
//         return [];
//       }
      
//       return additionalGuests.map(subGuest => ({
//         id: subGuest.id,
//         name: `${subGuest.name} ${subGuest.surname}`,
//         firstName: subGuest.name,
//         lastName: subGuest.surname,
//         relationship: subGuest.relationship,
//         primaryGuestId: primaryGuestId,
        
//         // Event participation
//         events: subGuest.events,
        
//         // RSVP status - inherit from primary guest
//         isConfirmed: true, // Assume confirmed if they're an additional guest
        
//         // Special requirements
//         dietary: subGuest.dietary || [],
//         accessibility: subGuest.accessibility,
//         hasAccessibilityNeeds: subGuest.accessibility,
//         preferredFood: subGuest.preferredFood || [],
//         notes: subGuest.notes,
        
//         // Attire info
//         attire: subGuest.attireSelected ? {
//           type: subGuest.attireType,
//           id: subGuest.attireCategoryId,
//           side: this.determineAttireSide(subGuest.attireType)
//         } : null,
        
//         // Ensure they have a family ID for grouping
//         familyId: subGuest.surname.toLowerCase() + '-additional'
//       }));
//     }
//   }
  
//   /**
//    * Responsible for building a relationship graph between guests
//    * to understand connections and groups
//    */
//   class RelationshipGraph {
//     constructor() {
//       this.graph = {
//         nodes: {},
//         edges: {}
//       };
//     }
  
//     buildNetwork(guestProfiles) {
//       // Initialize graph with all guests as nodes
//       this.initializeNodes(guestProfiles);
      
//       // Create family relationships
//       this.createFamilyRelationships(guestProfiles);
      
//       // Create side-based relationships (bride/groom side)
//       this.createSideRelationships(guestProfiles);
      
//       // Create attire-based relationships
//       this.createAttireRelationships(guestProfiles);
      
//       return this.graph;
//     }
  
//     initializeNodes(guestProfiles) {
//       // Create a node for each primary guest
//       guestProfiles.forEach(guest => {
//         this.graph.nodes[guest.id] = {
//           id: guest.id,
//           name: guest.name,
//           side: guest.side,
//           familyId: guest.familyId,
//           isVip: guest.isVip,
//           isConfirmed: guest.isConfirmed,
//           hasAccessibilityNeeds: guest.hasAccessibilityNeeds,
//           connections: []
//         };
        
//         // Add connections to additional guests
//         guest.additionalGuests.forEach(subGuest => {
//           this.graph.nodes[subGuest.id] = {
//             id: subGuest.id,
//             name: subGuest.name,
//             side: guest.side, // Inherit side from primary guest
//             familyId: guest.familyId,
//             isVip: guest.isVip, // Inherit VIP status
//             isConfirmed: guest.isConfirmed,
//             hasAccessibilityNeeds: subGuest.accessibility,
//             isPlusOne: true,
//             primaryGuestId: guest.id,
//             connections: []
//           };
          
//           // Create strong edge between primary guest and their plus-one
//           this.addEdge(guest.id, subGuest.id, {
//             type: "family",
//             relationship: subGuest.relationship,
//             weight: 10 // Strong connection
//           });
//         });
//       });
//     }
  
//     createFamilyRelationships(guestProfiles) {
//       // Group guests by family ID
//       const familyGroups = {};
      
//       // Collect guests into family groups
//       guestProfiles.forEach(guest => {
//         if (!familyGroups[guest.familyId]) {
//           familyGroups[guest.familyId] = [];
//         }
        
//         familyGroups[guest.familyId].push(guest.id);
        
//         // Also add additional guests to the family group
//         guest.additionalGuests.forEach(subGuest => {
//           familyGroups[guest.familyId].push(subGuest.id);
//         });
//       });
      
//       // Create edges between all members of each family
//       Object.values(familyGroups).forEach(family => {
//         if (family.length > 1) {
//           // Create edges between all family members
//           for (let i = 0; i < family.length; i++) {
//             for (let j = i + 1; j < family.length; j++) {
//               this.addEdge(family[i], family[j], {
//                 type: "family",
//                 weight: 9 // Strong family connection
//               });
//             }
//           }
//         }
//       });
//     }
  
//     createSideRelationships(guestProfiles) {
//       // Group guests by side (bride/groom)
//       const sideGroups = {
//         "Bride": [],
//         "Groom": [],
//         "Both": [],
//         "General": []
//       };
      
//       // Collect guests by side
//       guestProfiles.forEach(guest => {
//         if (sideGroups[guest.side]) {
//           sideGroups[guest.side].push(guest.id);
//         } else {
//           sideGroups["General"].push(guest.id);
//         }
        
//         // Also add additional guests to the appropriate side
//         guest.additionalGuests.forEach(subGuest => {
//           const side = subGuest.attire?.side || guest.side;
//           if (sideGroups[side]) {
//             sideGroups[side].push(subGuest.id);
//           } else {
//             sideGroups["General"].push(subGuest.id);
//           }
//         });
//       });
      
//       // Create moderate connections between people on the same side
//       Object.entries(sideGroups).forEach(([side, members]) => {
//         if (side !== "General" && members.length > 1) {
//           // Create edges between all members of the same side
//           for (let i = 0; i < members.length; i++) {
//             for (let j = i + 1; j < members.length; j++) {
//               // Only create an edge if they're not already connected more strongly
//               if (!this.hasStrongerConnection(members[i], members[j], 4)) {
//                 this.addEdge(members[i], members[j], {
//                   type: "side",
//                   side: side,
//                   weight: 4 // Moderate connection for same side
//                 });
//               }
//             }
//           }
//         }
//       });
//     }
  
//     createAttireRelationships(guestProfiles) {
//       // Group guests by attire type
//       const attireGroups = {};
      
//       // Collect guests by attire
//       guestProfiles.forEach(guest => {
//         if (guest.attire) {
//           const attireId = guest.attire.id;
//           if (!attireGroups[attireId]) {
//             attireGroups[attireId] = [];
//           }
//           attireGroups[attireId].push(guest.id);
//         }
        
//         // Also add additional guests with attire
//         guest.additionalGuests.forEach(subGuest => {
//           if (subGuest.attire) {
//             const attireId = subGuest.attire.id;
//             if (!attireGroups[attireId]) {
//               attireGroups[attireId] = [];
//             }
//             attireGroups[attireId].push(subGuest.id);
//           }
//         });
//       });
      
//       // Create weak connections between people with matching attire
//       Object.values(attireGroups).forEach(members => {
//         if (members.length > 1) {
//           // Create edges between all members with matching attire
//           for (let i = 0; i < members.length; i++) {
//             for (let j = i + 1; j < members.length; j++) {
//               // Only create an edge if they're not already connected more strongly
//               if (!this.hasStrongerConnection(members[i], members[j], 3)) {
//                 this.addEdge(members[i], members[j], {
//                   type: "attire",
//                   weight: 3 // Weak connection for matching attire
//                 });
//               }
//             }
//           }
//         }
//       });
//     }
  
//     addEdge(nodeA, nodeB, attributes) {
//       // Create an ID for the edge
//       const edgeId = [nodeA, nodeB].sort().join("-");
      
//       // Only add the edge if it doesn't exist or has a lower weight
//       if (!this.graph.edges[edgeId] || this.graph.edges[edgeId].weight < attributes.weight) {
//         this.graph.edges[edgeId] = {
//           source: nodeA,
//           target: nodeB,
//           ...attributes
//         };
        
//         // Add connection references to both nodes
//         this.graph.nodes[nodeA].connections.push(nodeB);
//         this.graph.nodes[nodeB].connections.push(nodeA);
//       }
//     }
  
//     hasStrongerConnection(nodeA, nodeB, threshold) {
//       // Check if there is already a connection with a weight higher than threshold
//       const edgeId = [nodeA, nodeB].sort().join("-");
//       return this.graph.edges[edgeId] && this.graph.edges[edgeId].weight > threshold;
//     }
//   }
  
//   /**
//    * Responsible for scoring guests based on various criteria
//    * to determine seating priority and importance
//    */
//   class GuestScorer {
//     constructor(config) {
//       this.config = config;
//     }
  
//     scoreGuests(guestProfiles, relationshipNetwork) {
//       return guestProfiles.map(guest => {
//         // Calculate base score components
//         const baseScore = this.calculateBaseScore(guest);
        
//         // Calculate relationship score
//         const relationshipScore = this.calculateRelationshipScore(guest, relationshipNetwork);
        
//         // Calculate priority score based on configuration weights
//         const priorityScore = this.calculatePriorityScore(guest, baseScore);
        
//         // Merge scores with the guest profile
//         return {
//           ...guest,
//           scores: {
//             ...baseScore,
//             relationshipScore,
//             priorityScore,
//             totalScore: priorityScore + relationshipScore
//           }
//         };
//       });
//     }
  
//     calculateBaseScore(guest) {
//       // Start with base scores
//       const scores = {
//         vipScore: guest.isVip ? 10 : 0,
//         rsvpScore: guest.isConfirmed ? 10 : 0,
//         sideScore: this.calculateSideScore(guest.side),
//         accessibilityScore: guest.hasAccessibilityNeeds ? 10 : 0,
//         foodScore: this.calculateFoodScore(guest.preferredFood, guest.dietary)
//       };
      
//       // Calculate composite scores
//       scores.importanceScore = scores.vipScore + scores.rsvpScore * 0.5;
      
//       return scores;
//     }
  
//     calculateSideScore(side) {
//       // Score based on which side the guest belongs to
//       switch(side) {
//         case "Bride":
//         case "Groom":
//           return 8;
//         case "Both":
//           return 10;
//         default:
//           return 5;
//       }
//     }
  
//     calculateFoodScore(preferredFood, dietary) {
//       // Basic scoring for food preferences
//       let score = 0;
      
//       // Add points for having specific food preferences
//       if (preferredFood && preferredFood.length > 0) {
//         score += 3;
//       }
      
//       // Add points for dietary restrictions (more important to accommodate)
//       if (dietary && dietary.length > 0) {
//         score += 5;
//       }
      
//       return score;
//     }
  
//     calculateRelationshipScore(guest, relationshipNetwork) {
//       // Calculate score based on network connections
//       if (!relationshipNetwork.nodes[guest.id]) {
//         return 0;
//       }
      
//       const node = relationshipNetwork.nodes[guest.id];
      
//       // Count number of strong connections (weight > 7)
//       let strongConnectionCount = 0;
//       let totalConnectionWeight = 0;
      
//       node.connections.forEach(connectedId => {
//         const edgeId = [guest.id, connectedId].sort().join("-");
//         const edge = relationshipNetwork.edges[edgeId];
        
//         if (edge) {
//           if (edge.weight > 7) {
//             strongConnectionCount++;
//           }
//           totalConnectionWeight += edge.weight;
//         }
//       });
      
//       // Calculate final relationship score
//       return (strongConnectionCount * 2) + (totalConnectionWeight / 10);
//     }
  
//     calculatePriorityScore(guest, baseScore) {
//       // Apply configuration weights to calculate priority score
//       return (
//         (baseScore.rsvpScore * this.config.rsvpPriority / 10) +
//         (baseScore.sideScore * this.config.sideSeparationPriority / 10) +
//         (baseScore.foodScore * this.config.foodPreferencePriority / 10) +
//         (baseScore.vipScore * 0.8) + // VIP status always has high importance
//         (baseScore.accessibilityScore * 0.9) // Accessibility needs always have high importance
//       );
//     }
//   }
  
//   /**
//    * Responsible for creating logical groups of guests
//    * that should be seated together
//    */
//   class GuestGroupCreator {
//     constructor(config) {
//       this.config = config;
//     }
  
//     createGroups(scoredGuests, relationshipNetwork) {
//       // Map of guest IDs to their profiles for easy lookup
//       const guestMap = {};
//       scoredGuests.forEach(guest => {
//         guestMap[guest.id] = guest;
        
//         // Also map additional guests
//         guest.additionalGuests.forEach(subGuest => {
//           guestMap[subGuest.id] = {
//             ...subGuest,
//             scores: guest.scores // Inherit scores from primary guest
//           };
//         });
//       });
      
//       // Step 1: Create initial groups based on family relationships
//       let groups = this.createInitialFamilyGroups(scoredGuests, guestMap, relationshipNetwork);
      
//       // Step 2: Merge small groups based on relationship strength
//       groups = this.mergeSmallGroups(groups, relationshipNetwork);
      
//       // Step 3: Split oversized groups if needed
//       groups = this.splitOversizedGroups(groups, relationshipNetwork);
      
//       // Step 4: Balance groups based on size constraints
//       groups = this.balanceGroups(groups);
      
//       return groups;
//     }
  
//     createInitialFamilyGroups(scoredGuests, guestMap, relationshipNetwork) {
//       // Map to track which guests have been assigned to groups
//       const assignedGuests = new Set();
//       const groups = [];
      
//       // Process guests in order of priority (highest first)
//       const sortedGuests = [...scoredGuests].sort((a, b) => 
//         b.scores.totalScore - a.scores.totalScore
//       );
      
//       sortedGuests.forEach(primaryGuest => {
//         // Skip if already assigned
//         if (assignedGuests.has(primaryGuest.id)) {
//           return;
//         }
        
//         // Start a new group with this guest
//         const group = {
//           id: `group-${groups.length + 1}`,
//           members: [primaryGuest.id],
//           side: primaryGuest.side,
//           hasAccessibilityNeeds: primaryGuest.hasAccessibilityNeeds,
//           isVip: primaryGuest.isVip,
//           avgScore: primaryGuest.scores.totalScore,
//           familyIds: new Set([primaryGuest.familyId])
//         };
        
//         // Add this guest's additional guests to the group
//         primaryGuest.additionalGuests.forEach(subGuest => {
//           group.members.push(subGuest.id);
//           assignedGuests.add(subGuest.id);
          
//           // Update group properties
//           group.hasAccessibilityNeeds = group.hasAccessibilityNeeds || subGuest.accessibility;
//         });
        
//         // Try to add family members
//         this.addFamilyMembersToGroup(
//           primaryGuest, 
//           group, 
//           assignedGuests, 
//           guestMap, 
//           relationshipNetwork
//         );
        
//         // Add the completed group
//         groups.push(group);
        
//         // Mark primary guest as assigned
//         assignedGuests.add(primaryGuest.id);
//       });
      
//       // Calculate average scores and stats for each group
//       groups.forEach(group => {
//         group.avgScore = group.members.reduce((sum, memberId) => {
//           const member = guestMap[memberId];
//           return sum + (member.scores?.totalScore || 0);
//         }, 0) / group.members.length;
        
//         group.totalMembers = group.members.length;
//       });
      
//       return groups;
//     }
  
//     addFamilyMembersToGroup(primary, group, assignedGuests, guestMap, relationshipNetwork) {
//       // Get all connections from relationship network
//       const node = relationshipNetwork.nodes[primary.id];
//       if (!node) return;
      
//       // Process each connection
//       node.connections.forEach(connectedId => {
//         // Skip if already assigned
//         if (assignedGuests.has(connectedId)) {
//           return;
//         }
        
//         const connectedGuest = guestMap[connectedId];
//         if (!connectedGuest) return;
        
//         // Check edge type and weight
//         const edgeId = [primary.id, connectedId].sort().join("-");
//         const edge = relationshipNetwork.edges[edgeId];
        
//         // Add to group if it's a strong family connection
//         if (edge && edge.type === "family" && edge.weight >= 7) {
//           // Add to group
//           group.members.push(connectedId);
//           assignedGuests.add(connectedId);
          
//           // Update group properties
//           group.hasAccessibilityNeeds = group.hasAccessibilityNeeds || 
//                                        connectedGuest.hasAccessibilityNeeds || 
//                                        connectedGuest.accessibility;
//           group.isVip = group.isVip || connectedGuest.isVip;
          
//           if (connectedGuest.familyId) {
//             group.familyIds.add(connectedGuest.familyId);
//           }
          
//           // Recursively add their +1s if they have them
//           if (connectedGuest.additionalGuests) {
//             connectedGuest.additionalGuests.forEach(subGuest => {
//               if (!assignedGuests.has(subGuest.id)) {
//                 group.members.push(subGuest.id);
//                 assignedGuests.add(subGuest.id);
                
//                 // Update group properties
//                 group.hasAccessibilityNeeds = group.hasAccessibilityNeeds || subGuest.accessibility;
//               }
//             });
//           }
//         }
//       });
//     }
  
//     mergeSmallGroups(groups, relationshipNetwork) {
//       // Don't merge if prioritizing family integrity
//       if (this.config.prioritizeKeepingFamiliesTogether) {
//         return groups;
//       }
      
//       // Sort groups by size (smallest first)
//       groups.sort((a, b) => a.members.length - b.members.length);
      
//       const mergedGroups = [];
//       const processedGroups = new Set();
      
//       // Process each small group
//       groups.forEach((group, idx) => {
//         // Skip if already processed
//         if (processedGroups.has(idx)) {
//           return;
//         }
        
//         // If group is too small, try to merge
//         if (group.members.length < this.config.minTableCapacity) {
//           // Find the best group to merge with
//           let bestMatchIdx = -1;
//           let bestMatchScore = -1;
          
//           for (let i = 0; i < groups.length; i++) {
//             // Skip if same group or already processed
//             if (i === idx || processedGroups.has(i)) {
//               continue;
//             }
            
//             const targetGroup = groups[i];
            
//             // Skip if combined size would be too large
//             if (group.members.length + targetGroup.members.length > this.config.maxTableCapacity) {
//               continue;
//             }
            
//             // Calculate compatibility score
//             const compatibilityScore = this.calculateGroupCompatibility(
//               group, 
//               targetGroup,
//               relationshipNetwork
//             );
            
//             if (compatibilityScore > bestMatchScore) {
//               bestMatchScore = compatibilityScore;
//               bestMatchIdx = i;
//             }
//           }
          
//           // If found a good match, merge the groups
//           if (bestMatchIdx >= 0 && bestMatchScore > 0) {
//             const targetGroup = groups[bestMatchIdx];
            
//             // Create merged group
//             const mergedGroup = {
//               id: `merged-${group.id}-${targetGroup.id}`,
//               members: [...group.members, ...targetGroup.members],
//               side: this.determineMergedSide(group.side, targetGroup.side),
//               hasAccessibilityNeeds: group.hasAccessibilityNeeds || targetGroup.hasAccessibilityNeeds,
//               isVip: group.isVip || targetGroup.isVip,
//               avgScore: (group.avgScore * group.members.length + 
//                         targetGroup.avgScore * targetGroup.members.length) / 
//                         (group.members.length + targetGroup.members.length),
//               familyIds: new Set([...group.familyIds, ...targetGroup.familyIds]),
//               totalMembers: group.members.length + targetGroup.members.length
//             };
            
//             mergedGroups.push(mergedGroup);
            
//             // Mark both groups as processed
//             processedGroups.add(idx);
//             processedGroups.add(bestMatchIdx);
//           } else {
//             // No good match, keep the group as is
//             mergedGroups.push({ ...group });
//             processedGroups.add(idx);
//           }
//         } else {
//           // Group is big enough, keep as is
//           mergedGroups.push({ ...group });
//           processedGroups.add(idx);
//         }
//       });
      
//       // Add any unprocessed groups
//       groups.forEach((group, idx) => {
//         if (!processedGroups.has(idx)) {
//           mergedGroups.push({ ...group });
//         }
//       });
      
//       return mergedGroups;
//     }
  
//     calculateGroupCompatibility(groupA, groupB, relationshipNetwork) {
//       // Calculate how compatible two groups are for merging
      
//       // Check side compatibility
//       const sideCompatibility = this.config.strictSideSeparation && 
//                                groupA.side !== groupB.side ? 0 : 1;
      
//       if (sideCompatibility === 0) {
//         return 0; // Incompatible sides
//       }
      
//       // Count existing connections between members
//       let connectionCount = 0;
      
//       groupA.members.forEach(memberA => {
//         groupB.members.forEach(memberB => {
//           const edgeId = [memberA, memberB].sort().join("-");
//           if (relationshipNetwork.edges[edgeId]) {
//             connectionCount += relationshipNetwork.edges[edgeId].weight;
//           }
//         });
//       });
      
//       // Calculate overall compatibility score
//       const avgConnectionStrength = connectionCount / (groupA.members.length * groupB.members.length);
      
//       return avgConnectionStrength * sideCompatibility;
//     }
  
//     determineMergedSide(sideA, sideB) {
//       // Determine what side a merged group should be considered
//       if (sideA === sideB) {
//         return sideA;
//       } else if (sideA === "Both" || sideB === "Both") {
//         return "Both";
//       } else {
//         return "Mixed"; // A mix of bride and groom sides
//       }
//     }
  
//     splitOversizedGroups(groups, relationshipNetwork) {
//       // Check if splitting families is allowed
//       if (!this.config.allowSplittingFamilies) {
//         return groups;
//       }
      
//       const finalGroups = [];
      
//       groups.forEach(group => {
//         // If group is too large, split it
//         if (group.members.length > this.config.maxTableCapacity) {
//           // Use community detection to find natural splits
//           const subgroups = this.findSubgroups(group, relationshipNetwork);
//           finalGroups.push(...subgroups);
//         } else {
//           finalGroups.push(group);
//         }
//       });
      
//       return finalGroups;
//     }
  
//     findSubgroups(group, relationshipNetwork) {
//       // Extract subgraph of just this group's members
//       const subgraph = {
//         nodes: {},
//         edges: {}
//       };
      
//       // Add nodes
//       group.members.forEach(memberId => {
//         if (relationshipNetwork.nodes[memberId]) {
//           subgraph.nodes[memberId] = { ...relationshipNetwork.nodes[memberId] };
//         }
//       });
      
//       // Add edges within this group
//       group.members.forEach(memberA => {
//         group.members.forEach(memberB => {
//           if (memberA !== memberB) {
//             const edgeId = [memberA, memberB].sort().join("-");
//             if (relationshipNetwork.edges[edgeId]) {
//               subgraph.edges[edgeId] = { ...relationshipNetwork.edges[edgeId] };
//             }
//           }
//         });
//       });
      
//       // Use a simplified community detection approach (greedy modularity maximization)
//       const communities = this.detectCommunities(subgraph, group.members);
      
//       // Convert communities into new groups
//       const subgroups = communities.map((community, idx) => {
//         // Calculate new group properties
//         const isVip = community.some(memberId => 
//           relationshipNetwork.nodes[memberId]?.isVip
//         );
        
//         const hasAccessibilityNeeds = community.some(memberId => 
//           relationshipNetwork.nodes[memberId]?.hasAccessibilityNeeds
//         );
        
//         // Determine side for the subgroup
//         const sides = community.map(memberId => 
//           relationshipNetwork.nodes[memberId]?.side
//         ).filter(Boolean);
        
//         const side = this.determinePredominantSide(sides);
        
//         // Create the new group
//         return {
//           id: `${group.id}-split-${idx + 1}`,
//           members: community,
//           side,
//           hasAccessibilityNeeds,
//           isVip,
//           avgScore: group.avgScore, // Inherit average score
//           familyIds: new Set([...group.familyIds]), // Inherit family IDs
//           totalMembers: community.length,
//           splitFromGroup: group.id
//         };
//       });
      
//       return subgroups;
//     }
  
//     detectCommunities(graph, members) {
//       // Simplified greedy modularity-based community detection
//       // Start with each node in its own community
//       const communities = {};
//       members.forEach(memberId => {
//         if (graph.nodes[memberId]) {
//           communities[memberId] = [memberId];
//         }
//       });
      
//       // Iteratively merge communities based on connection strength
//       let merged = true;
//       while (merged && Object.keys(communities).length > 1) {
//         merged = false;
        
//         // Find the best merge candidates
//         let bestMerge = null;
//         let bestMergeScore = -1;
        
//         const communityIds = Object.keys(communities);
        
//         for (let i = 0; i < communityIds.length; i++) {
//           for (let j = i + 1; j < communityIds.length; j++) {
//             const communityA = communities[communityIds[i]];
//             const communityB = communities[communityIds[j]];
            
//             // Skip if merged community would be too large
//             if (communityA.length + communityB.length > this.config.maxTableCapacity) {
//               continue;
//             }
            
//             // Calculate connection strength between communities
//             let connectionStrength = 0;
            
//             communityA.forEach(memberA => {
//               communityB.forEach(memberB => {
//                 const edgeId = [memberA, memberB].sort().join("-");
//                 if (graph.edges[edgeId]) {
//                   connectionStrength += graph.edges[edgeId].weight;
//                 }
//               });
//             });
            
//             // Normalize by community sizes
//             const score = connectionStrength / (communityA.length * communityB.length);
            
//             if (score > bestMergeScore) {
//               bestMergeScore = score;
//               bestMerge = [communityIds[i], communityIds[j]];
//             }
//           }
//         }
        
//         // Merge the best candidates if found
//         if (bestMerge && bestMergeScore > 0.3) { // Threshold for merging
//           const [communityA, communityB] = bestMerge;
          
//           // Create merged community
//           communities[communityA] = [
//             ...communities[communityA],
//             ...communities[communityB]
//           ];
          
//           // Remove the merged community
//           delete communities[communityB];
          
//           merged = true;
//         }
//       }
      
//       return Object.values(communities);
//     }
  
//     determinePredominantSide(sides) {
//       // Count occurrences of each side
//       const counts = sides.reduce((acc, side) => {
//         acc[side] = (acc[side] || 0) + 1;
//         return acc;
//       }, {});
      
//       // Find the most common side
//       let predominantSide = "General";
//       let maxCount = 0;
      
//       Object.entries(counts).forEach(([side, count]) => {
//         if (count > maxCount) {
//           maxCount = count;
//           predominantSide = side;
//         }
//       });
      
//       return predominantSide;
//     }
    
//     balanceGroups(groups) {
//       // Balance group sizes if needed
//       if (!this.config.balanceTableSizes) {
//         return groups;
//       }
      
//       const balancedGroups = [...groups];
      
//       // Sort by size (largest first)
//       balancedGroups.sort((a, b) => b.members.length - a.members.length);
      
//       // Identify too-small groups
//       const smallGroups = balancedGroups.filter(
//         group => group.members.length < this.config.minTableCapacity
//       );
      
//       // Distribute members from large groups to small ones if possible
//       if (smallGroups.length > 0) {
//         for (let i = 0; i < balancedGroups.length; i++) {
//           const largeGroup = balancedGroups[i];
          
//           // Skip if not large enough to donate members
//           if (largeGroup.members.length <= this.config.standardTableCapacity) {
//             continue;
//           }
          
//           // Identify members that could potentially be moved
//           // (prefer members without strong family ties to the group)
//           const movableMembers = this.identifyMovableMembers(largeGroup);
          
//           // Try to move members to small groups
//           for (const smallGroup of smallGroups) {
//             // Skip if small group is now large enough
//             if (smallGroup.members.length >= this.config.minTableCapacity) {
//               continue;
//             }
            
//             // Calculate how many members are needed
//             const neededMembers = this.config.minTableCapacity - smallGroup.members.length;
            
//             // Find compatible members to move
//             const compatibleMembers = this.findCompatibleMembers(
//               movableMembers, 
//               smallGroup,
//               neededMembers
//             );
            
//             // Move the members
//             compatibleMembers.forEach(memberId => {
//               // Remove from large group
//               largeGroup.members = largeGroup.members.filter(id => id !== memberId);
              
//               // Add to small group
//               smallGroup.members.push(memberId);
              
//               // Remove from movable members
//               movableMembers.splice(movableMembers.indexOf(memberId), 1);
//             });
            
//             // Update group sizes
//             largeGroup.totalMembers = largeGroup.members.length;
//             smallGroup.totalMembers = smallGroup.members.length;
            
//             // Stop if large group is now at or below standard capacity
//             if (largeGroup.members.length <= this.config.standardTableCapacity) {
//               break;
//             }
//           }
//         }
//       }
      
//       return balancedGroups;
//     }
  
//     identifyMovableMembers(group) {
//       // Identify members that could be moved to other groups
//       // (prefer non-family members or those with weaker connections)
      
//       // For this simplified implementation, just return a copy of all members
//       // In a real implementation, you'd analyze the connection strengths and family ties
//       return [...group.members];
//     }
  
//     findCompatibleMembers(movableMembers, targetGroup, count) {
//       // In a real implementation, you'd find members most compatible with the target group
//       // For this simplified version, just take the first n members
//       return movableMembers.slice(0, count);
//     }
//   }
  
//   /**
//    * Responsible for assigning guest groups to appropriate tables
//    * and optimizing the overall arrangement
//    */
//   class TableAssigner {
//     constructor(tableTypes, config) {
//       this.tableTypes = tableTypes;
//       this.config = config;
//     }
  
//     assignTables(guestGroups, scoredGuests) {
//       // Step 1: Determine the number and types of tables needed
//       const tableRequirements = this.calculateTableRequirements(guestGroups);
      
//       // Step 2: Create the actual tables
//       const tables = this.createTables(tableRequirements);
      
//       // Step 3: Sort guest groups by special needs and importance
//       const sortedGroups = this.sortGroupsByPriority(guestGroups);
      
//       // Step 4: Assign groups to tables
//       const assignments = this.assignGroupsToTables(sortedGroups, tables);
      
//       // Step 5: Optimize placement within tables
//       const optimizedPlan = this.optimizePlacement(assignments);
      
//       return optimizedPlan;
//     }
  
//     calculateTableRequirements(guestGroups) {
//       // Count total guests
//       const totalGuests = guestGroups.reduce((sum, group) => sum + group.totalMembers, 0);
      
//       // Count special needs
//       const vipGuests = guestGroups.filter(group => group.isVip).reduce(
//         (sum, group) => sum + group.totalMembers, 0
//       );
      
//       const accessibilityGuests = guestGroups.filter(
//         group => group.hasAccessibilityNeeds
//       ).reduce((sum, group) => sum + group.totalMembers, 0);
      
//       // Calculate table requirements
//       const requirements = {
//         headTable: 1, // Always have one head table
//         vipTables: Math.ceil(vipGuests / this.config.vipTableCapacity),
//         accessibilityTables: Math.ceil(accessibilityGuests / this.config.accessibilityTableCapacity),
//         standardTables: 0
//       };
      
//       // Calculate remaining guests
//       const remainingGuests = totalGuests - vipGuests - accessibilityGuests;
      
//       // Determine standard tables needed
//       requirements.standardTables = Math.ceil(remainingGuests / this.config.standardTableCapacity);
      
//       // Add buffer tables if specified
//       const bufferTables = Math.ceil(
//         (requirements.vipTables + requirements.accessibilityTables + requirements.standardTables) *
//         (this.config.capacityBuffer / 100)
//       );
      
//       requirements.standardTables += bufferTables;
      
//       return requirements;
//     }
  
//     createTables(tableRequirements) {
//       const tables = [];
      
//       // Create head table (specifically for bride, groom, and wedding party)
//       tables.push({
//         id: "table-head",
//         type: "Head Table",
//         capacity: 8, // Larger head table to fit bride, groom and wedding party
//         assignedGuests: [],
//         priority: 100, // Highest priority
//         specialPurpose: "wedding-party"
//       });
      
//       // Create family tables
//       tables.push({
//         id: "table-family-bride",
//         type: "Family Tables",
//         capacity: 8, // Standard capacity
//         assignedGuests: [],
//         priority: 95, // Very high priority
//         side: "Bride",
//         specialPurpose: "bride-family"
//       });
      
//       tables.push({
//         id: "table-family-groom",
//         type: "Family Tables",
//         capacity: 8, // Standard capacity
//         assignedGuests: [],
//         priority: 95, // Very high priority
//         side: "Groom",
//         specialPurpose: "groom-family"
//       });
      
//       // Create VIP tables
//       for (let i = 0; i < tableRequirements.vipTables; i++) {
//         tables.push({
//           id: `table-vip-${i + 1}`,
//           type: "VIP Table",
//           capacity: this.config.vipTableCapacity,
//           assignedGuests: [],
//           priority: 90 // High priority
//         });
//       }
      
//       // Create accessibility tables
//       for (let i = 0; i < tableRequirements.accessibilityTables; i++) {
//         tables.push({
//           id: `table-access-${i + 1}`,
//           type: "Reserved Tables", // Use the "Reserved Tables" type for accessibility
//           capacity: this.config.accessibilityTableCapacity,
//           assignedGuests: [],
//           isAccessible: true,
//           priority: 85 // High priority
//         });
//       }
      
//       // Create standard tables
//       for (let i = 0; i < tableRequirements.standardTables; i++) {
//         tables.push({
//           id: `table-std-${i + 1}`,
//           type: "General Guest Tables",
//           capacity: this.config.standardTableCapacity,
//           assignedGuests: [],
//           priority: 50 // Standard priority
//         });
//       }
      
//       return tables;
//     }
  
//     sortGroupsByPriority(guestGroups) {
//       // Copy the groups to avoid modifying originals
//       const sortedGroups = [...guestGroups];
      
//       // Sort by:
//       // 1. Accessibility needs (highest)
//       // 2. VIP status
//       // 3. Group size (larger first)
//       // 4. Average score
//       sortedGroups.sort((a, b) => {
//         if (a.hasAccessibilityNeeds !== b.hasAccessibilityNeeds) {
//           return a.hasAccessibilityNeeds ? -1 : 1;
//         }
        
//         if (a.isVip !== b.isVip) {
//           return a.isVip ? -1 : 1;
//         }
        
//         if (a.totalMembers !== b.totalMembers) {
//           return b.totalMembers - a.totalMembers;
//         }
        
//         return b.avgScore - a.avgScore;
//       });
      
//       return sortedGroups;
//     }
  
//     assignGroupsToTables(sortedGroups, tables) {
//       // Create a copy of tables to work with
//       const workingTables = tables.map(table => ({
//         ...table,
//         remainingCapacity: table.capacity,
//         guests: []
//       }));
      
//       // Track which guests have been assigned to avoid duplicates
//       const assignedGuests = new Set();
      
//       // Track which groups have been assigned
//       const assignedGroups = new Set();
      
//       // ------ STEP 0: DIRECT ASSIGNMENT FOR BRIDE, GROOM AND WEDDING PARTY ------
      
//       // Find the head table
//       const headTable = workingTables.find(table => table.id === "table-head");
      
//       if (headTable) {
//         // Directly find the bride, groom, and wedding party by role
//         const weddingPartyRoles = [
//           "Bride", "Groom", "Best Man", "Maid of Honor", "Bridesmaid", "Groomsman"
//         ];
        
//         // Directly search through all guests and extract wedding party members
//         const weddingPartyMembers = [];
//         sortedGroups.forEach(group => {
//           group.members.forEach(memberId => {
//             const relatedGuests = sortedGroups.filter(g => 
//               g.members.includes(memberId) || 
//               g.members.some(m => m === memberId)
//             );
            
//             // Check all related guests to determine if this is a wedding party member
//             const isWeddingPartyMember = relatedGuests.some(g => {
//               // Look for relationship either in group metadata or in the primary guest
//               return weddingPartyRoles.includes(g.relationshipToCouple);
//             });
            
//             if (isWeddingPartyMember && !assignedGuests.has(memberId)) {
//               // Get the specific role if available
//               const memberRole = relatedGuests.find(g => 
//                 weddingPartyRoles.includes(g.relationshipToCouple)
//               )?.relationshipToCouple || "Wedding Party";
              
//               weddingPartyMembers.push({
//                 id: memberId,
//                 role: memberRole,
//                 // Order: bride and groom first, then best man and maid of honor, then others
//                 priority: memberRole === "Bride" || memberRole === "Groom" ? 1 :
//                           memberRole === "Best Man" || memberRole === "Maid of Honor" ? 2 : 3
//               });
//             }
//           });
//         });
        
//         // Sort by priority
//         weddingPartyMembers.sort((a, b) => a.priority - b.priority);
        
//         // Hard-coded search for bride and groom if they weren't found
//         if (!weddingPartyMembers.some(m => m.role === "Bride")) {
//           const brideGuest = sortedGroups.find(g => 
//             g.members.some(id => id === "bride") ||
//             (g.relationshipToCouple === "Bride")
//           );
          
//           if (brideGuest) {
//             const brideId = brideGuest.members.find(id => id === "bride") || brideGuest.id;
//             weddingPartyMembers.push({
//               id: brideId,
//               role: "Bride",
//               priority: 1
//             });
//           }
//         }
        
//         if (!weddingPartyMembers.some(m => m.role === "Groom")) {
//           const groomGuest = sortedGroups.find(g => 
//             g.members.some(id => id === "groom") ||
//             (g.relationshipToCouple === "Groom")
//           );
          
//           if (groomGuest) {
//             const groomId = groomGuest.members.find(id => id === "groom") || groomGuest.id;
//             weddingPartyMembers.push({
//               id: groomId,
//               role: "Groom",
//               priority: 1
//             });
//           }
//         }
        
//         // Now do a direct search through all individual guests
//         for (const guest of sortedGroups) {
//           for (const memberId of guest.members) {
//             // Skip if already identified as wedding party
//             if (weddingPartyMembers.some(m => m.id === memberId)) {
//               continue;
//             }
            
//             // Check if this is the bride or groom by ID or relationship
//             if (memberId === "bride" || guest.relationshipToCouple === "Bride") {
//               weddingPartyMembers.push({
//                 id: memberId,
//                 role: "Bride",
//                 priority: 1
//               });
//             } else if (memberId === "groom" || guest.relationshipToCouple === "Groom") {
//               weddingPartyMembers.push({
//                 id: memberId,
//                 role: "Groom",
//                 priority: 1
//               });
//             } else if (weddingPartyRoles.includes(guest.relationshipToCouple)) {
//               weddingPartyMembers.push({
//                 id: memberId,
//                 role: guest.relationshipToCouple,
//                 priority: guest.relationshipToCouple === "Best Man" || 
//                            guest.relationshipToCouple === "Maid of Honor" ? 2 : 3
//               });
//             }
//           }
//         }
        
//         // Final sort by priority
//         weddingPartyMembers.sort((a, b) => a.priority - b.priority);
        
//         // Assign wedding party members to head table
//         console.log(`Found ${weddingPartyMembers.length} wedding party members:`, 
//                     weddingPartyMembers.map(m => `${m.role}: ${m.id}`).join(', '));
        
//         // Assign to head table
//         const assignedToHeadTable = [];
//         weddingPartyMembers.forEach(member => {
//           if (headTable.remainingCapacity > 0 && !assignedGuests.has(member.id)) {
//             headTable.guests.push(member.id);
//             assignedGuests.add(member.id);
//             headTable.remainingCapacity--;
//             assignedToHeadTable.push(member);
            
//             // Mark any groups containing this member as fully or partially assigned
//             sortedGroups.forEach(group => {
//               if (group.members.includes(member.id)) {
//                 const unassignedMembers = group.members.filter(id => !assignedGuests.has(id));
//                 if (unassignedMembers.length === 0) {
//                   assignedGroups.add(group.id);
//                 }
//               }
//             });
//           }
//         });
        
//         if (assignedToHeadTable.length > 0) {
//           console.log(`Successfully assigned ${assignedToHeadTable.length} wedding party members to head table:`,
//                       assignedToHeadTable.map(m => `${m.role}: ${m.id}`).join(', '));
//         } else {
//           console.log("Head table could not be assigned with bride, groom, or wedding party.");
//         }
//       }
      
//       // ------ REGULAR TABLE ASSIGNMENTS ------
      
//       // First pass: Focus on assigning bride's family to bride's family table
//       this.assignGroupsToTableBySide(
//         sortedGroups, 
//         workingTables, 
//         assignedGroups, 
//         assignedGuests,
//         "Bride", 
//         "bride-family"
//       );
      
//       // Second pass: Focus on assigning groom's family to groom's family table
//       this.assignGroupsToTableBySide(
//         sortedGroups, 
//         workingTables, 
//         assignedGroups, 
//         assignedGuests,
//         "Groom", 
//         "groom-family"
//       );
      
//       // Third pass: handle accessibility needs
//       sortedGroups.forEach(group => {
//         if (group.hasAccessibilityNeeds && !assignedGroups.has(group.id)) {
//           // Find accessibility tables with enough capacity
//           const accessibleTables = workingTables.filter(
//             table => table.isAccessible && table.remainingCapacity >= this.countUnassignedMembers(group, assignedGuests)
//           );
          
//           if (accessibleTables.length > 0) {
//             // Sort by remaining capacity (choose the best fit)
//             accessibleTables.sort((a, b) => a.remainingCapacity - b.remainingCapacity);
            
//             // Assign to the best-fit table
//             const targetTable = accessibleTables[0];
//             this.assignGroupMembersToTable(group, targetTable, assignedGuests);
            
//             assignedGroups.add(group.id);
//           }
//         }
//       });
      
//       // Fourth pass: handle VIP groups
//       sortedGroups.forEach(group => {
//         if (group.isVip && !assignedGroups.has(group.id)) {
//           // Find VIP tables with enough capacity
//           const vipTables = workingTables.filter(
//             table => table.type === "VIP Table" && 
//                    table.remainingCapacity >= this.countUnassignedMembers(group, assignedGuests)
//           );
          
//           if (vipTables.length > 0) {
//             // Sort by remaining capacity (choose the best fit)
//             vipTables.sort((a, b) => a.remainingCapacity - b.remainingCapacity);
            
//             // Assign to the best-fit table
//             const targetTable = vipTables[0];
//             this.assignGroupMembersToTable(group, targetTable, assignedGuests);
            
//             assignedGroups.add(group.id);
//           }
//         }
//       });
      
//       // Fifth pass: assign remaining groups to available tables
//       sortedGroups.forEach(group => {
//         if (!assignedGroups.has(group.id)) {
//           // Skip if all members are already assigned
//           if (this.countUnassignedMembers(group, assignedGuests) === 0) {
//             assignedGroups.add(group.id);
//             return;
//           }
          
//           // Find tables with enough capacity
//           let eligibleTables = workingTables.filter(
//             table => table.remainingCapacity >= this.countUnassignedMembers(group, assignedGuests)
//           );
          
//           // Skip head table for general assignment
//           eligibleTables = eligibleTables.filter(table => 
//             table.id !== "table-head" && 
//             !table.specialPurpose
//           );
          
//           if (eligibleTables.length > 0) {
//             // Sort by table type priority and remaining capacity
//             eligibleTables.sort((a, b) => {
//               if (a.priority !== b.priority) {
//                 return b.priority - a.priority;
//               }
              
//               // Prefer tables with more similar guests (by side)
//               if (group.side && a.side === group.side && b.side !== group.side) {
//                 return -1;
//               }
//               if (group.side && b.side === group.side && a.side !== group.side) {
//                 return 1;
//               }
              
//               // Then focus on best space utilization
//               return a.remainingCapacity - b.remainingCapacity;
//             });
            
//             // Assign to the best-fit table
//             const targetTable = eligibleTables[0];
//             this.assignGroupMembersToTable(group, targetTable, assignedGuests);
            
//             assignedGroups.add(group.id);
//           }
//         }
//       });
      
//       // Final pass: assign any remaining groups by splitting if necessary
//       sortedGroups.forEach(group => {
//         if (!assignedGroups.has(group.id) && this.config.allowSplittingFamilies) {
//           // Skip if all members are already assigned
//           if (this.countUnassignedMembers(group, assignedGuests) === 0) {
//             assignedGroups.add(group.id);
//             return;
//           }
          
//           // We need to split this group
//           const unassignedMembers = group.members.filter(
//             memberId => !assignedGuests.has(memberId)
//           );
          
//           // Assign members to tables with remaining capacity
//           this.distributeUnassignedMembers(unassignedMembers, workingTables, assignedGuests);
          
//           assignedGroups.add(group.id);
//         }
//       });
      
//       // Remove empty tables from the final output
//       const nonEmptyTables = workingTables.filter(table => table.guests.length > 0);
      
//       // Check if any groups remain unassigned
//       const unassignedGroups = sortedGroups.filter(group => {
//         return !assignedGroups.has(group.id) && 
//               this.countUnassignedMembers(group, assignedGuests) > 0;
//       });
      
//       if (unassignedGroups.length > 0) {
//         console.warn(`Warning: ${unassignedGroups.length} groups couldn't be assigned to tables`);
//       }
      
//       // Convert the working tables back to the expected format
//       return {
//         tables: nonEmptyTables.map(table => ({
//           id: table.id,
//           type: table.type,
//           capacity: table.capacity,
//           guests: table.guests,
//           remainingCapacity: table.remainingCapacity,
//           isAccessible: table.isAccessible,
//           side: table.side,
//           specialPurpose: table.specialPurpose
//         })),
//         unassignedGroups: unassignedGroups.map(group => group.id),
//         unassignedGuests: this.countTotalUnassignedGuests(sortedGroups, assignedGuests)
//       };
//     }
    
//     collectWeddingPartyGuests(groups) {
//       // Collect guests in order of importance for the head table
//       const weddingPartyRoles = [
//         "Bride", "Groom",            // Most important - must be together
//         "Best Man", "Maid of Honor", // Second most important
//         "Bridesmaid", "Groomsman"    // Third most important
//       ];
      
//       // Collect all guests
//       const allGuests = [];
//       groups.forEach(group => {
//         group.members.forEach(memberId => {
//           // Find the guest object
//           for (const g of groups) {
//             const primaryGuest = g.members.find(id => id === memberId);
//             if (primaryGuest) {
//               // Add relevant metadata
//               allGuests.push({
//                 id: memberId,
//                 relationshipToCouple: g.relationshipToCouple,
//                 groupId: g.id
//               });
//               break;
//             }
//           }
//         });
//       });
      
//       // Rank and sort guests for head table
//       const rankedGuests = allGuests
//         .filter(guest => weddingPartyRoles.includes(guest.relationshipToCouple))
//         .sort((a, b) => {
//           // Sort by role importance
//           const aIndex = weddingPartyRoles.indexOf(a.relationshipToCouple);
//           const bIndex = weddingPartyRoles.indexOf(b.relationshipToCouple);
//           return aIndex - bIndex;
//         });
      
//       return rankedGuests;
//     }
    
//     countTotalUnassignedGuests(groups, assignedGuests) {
//       let count = 0;
//       groups.forEach(group => {
//         group.members.forEach(memberId => {
//           if (!assignedGuests.has(memberId)) {
//             count++;
//           }
//         });
//       });
//       return count;
//     }
    
//     countUnassignedMembers(group, assignedGuests) {
//       return group.members.filter(memberId => !assignedGuests.has(memberId)).length;
//     }
    
//     findGuestById(guestId, groups) {
//       // Helper to find a guest by ID across all groups
//       for (const group of groups) {
//         const member = group.members.find(id => id === guestId);
//         if (member) {
//           // Return the actual guest data
//           return member;
//         }
//       }
//       return null;
//     }
    
//     assignGroupMembersToTable(group, table, assignedGuests) {
//       // Only assign members that haven't been assigned elsewhere
//       const unassignedMembers = group.members.filter(
//         memberId => !assignedGuests.has(memberId)
//       );
      
//       // Assign as many as will fit
//       const membersToAssign = unassignedMembers.slice(0, table.remainingCapacity);
      
//       membersToAssign.forEach(memberId => {
//         table.guests.push(memberId);
//         assignedGuests.add(memberId);
//       });
      
//       table.remainingCapacity -= membersToAssign.length;
//     }
    
//     distributeUnassignedMembers(members, tables, assignedGuests) {
//       // Assign members to tables with space, one by one
//       for (const memberId of members) {
//         if (assignedGuests.has(memberId)) continue;
        
//         // Find any table with space
//         const availableTables = tables.filter(table => 
//           table.remainingCapacity > 0 && 
//           table.id !== "table-head" &&
//           !table.specialPurpose
//         );
        
//         if (availableTables.length === 0) {
//           // No more space anywhere
//           break;
//         }
        
//         // Select best table
//         availableTables.sort((a, b) => {
//           // Prefer tables that are closer to being full
//           return a.remainingCapacity - b.remainingCapacity;
//         });
        
//         const targetTable = availableTables[0];
//         targetTable.guests.push(memberId);
//         targetTable.remainingCapacity -= 1;
//         assignedGuests.add(memberId);
//       }
//     }
    
//     assignGroupsToTableBySide(groups, tables, assignedGroups, assignedGuests, side, specialPurpose) {
//       // Find the appropriate table
//       const targetTable = tables.find(t => t.specialPurpose === specialPurpose);
//       if (!targetTable) return;
      
//       // Find groups from this side
//       const sideGroups = groups.filter(g => 
//         g.side === side && 
//         !assignedGroups.has(g.id)
//       );
      
//       // Sort by importance
//       sideGroups.sort((a, b) => b.avgScore - a.avgScore);
      
//       // Assign groups until the table is full
//       for (const group of sideGroups) {
//         // Count unassigned members
//         const unassignedCount = this.countUnassignedMembers(group, assignedGuests);
        
//         // Skip if all members are already assigned
//         if (unassignedCount === 0) {
//           assignedGroups.add(group.id);
//           continue;
//         }
        
//         // Skip if too large for remaining capacity
//         if (unassignedCount > targetTable.remainingCapacity) continue;
        
//         // Assign the group
//         this.assignGroupMembersToTable(group, targetTable, assignedGuests);
        
//         // Mark group as assigned
//         assignedGroups.add(group.id);
        
//         // Stop if table is full
//         if (targetTable.remainingCapacity <= 0) break;
//       }
//     }
    
//     selectTopVIPsForHeadTable(groups, maxCapacity) {
//       // Flatten all guest IDs
//       const allGuestIds = [];
//       groups.forEach(group => {
//         group.members.forEach(memberId => {
//           allGuestIds.push({
//             id: memberId,
//             groupId: group.id,
//             score: group.avgScore,
//             isVip: group.isVip
//           });
//         });
//       });
      
//       // Sort by VIP status and score
//       allGuestIds.sort((a, b) => {
//         if (a.isVip !== b.isVip) {
//           return a.isVip ? -1 : 1;
//         }
//         return b.score - a.score;
//       });
      
//       // Take the top VIPs based on capacity
//       return allGuestIds.slice(0, maxCapacity).map(g => g.id);
//     }
  
//     optimizePlacement(assignments) {
//       // In a real implementation, this would optimize guest placement within tables
//       // For this simplified version, return the assignments as is
//       return assignments;
//     }
//   }
  
//   // Usage example
//   function createSeatingPlan(guestsData, attireCategories, tableTypes, config) {
//     const seatingSystem = new SeatingArrangementSystem(
//       guestsData, 
//       attireCategories, 
//       tableTypes, 
//       config
//     );
    
//     return seatingSystem.generateSeatingPlan();
//   }
  
//   // Export the main function and classes
// export {
//     createSeatingPlan,
//     SeatingArrangementSystem,
//     GuestAnalyzer,
//     RelationshipGraph,
//     GuestScorer,
//     GuestGroupCreator,
//     TableAssigner
//   };
/**
 * Nigerian Wedding Intelligent Seating Algorithm
 * A modular system that creates optimal seating arrangements for wedding guests
 * based on relationships, preferences, and custom configuration parameters.
 */

// Main orchestrator class
class SeatingArrangementSystem {
    constructor(guestsData, attireCategories, tableTypes, config) {
      this.guestsData = guestsData;
      this.attireCategories = attireCategories;
      this.tableTypes = tableTypes;
      this.config = config;
      
      // Initialize processors
      this.guestAnalyzer = new GuestAnalyzer(attireCategories);
      this.relationshipGraph = new RelationshipGraph();
      this.guestScorer = new GuestScorer(config);
      this.groupCreator = new GuestGroupCreator(config);
      this.tableAssigner = new TableAssigner(tableTypes, config);
    }
  
    generateSeatingPlan() {
      // Step 1: Analyze all guests and create enhanced profiles
      const guestProfiles = this.guestsData.map(guest => 
        this.guestAnalyzer.createGuestProfile(guest)
      );
  
      // Step 2: Create relationship network
      const relationshipNetwork = this.relationshipGraph.buildNetwork(guestProfiles);
  
      // Step 3: Score guests based on various criteria
      const scoredGuests = this.guestScorer.scoreGuests(guestProfiles, relationshipNetwork);
  
      // Step 4: Create logical groups of guests
      const guestGroups = this.groupCreator.createGroups(scoredGuests, relationshipNetwork);
  
      // Step 5: Assign groups to appropriate tables
      const seatingPlan = this.tableAssigner.assignTables(guestGroups, scoredGuests);
  
      // Step 6: Post-process the seating plan to ensure tables are properly utilized
      const optimizedPlan = this.optimizeTableUtilization(seatingPlan);
  
      return {
        seatingPlan: optimizedPlan,
        stats: this.generateStats(optimizedPlan),
        guests: scoredGuests,
        allGuests: this.getAllGuests(scoredGuests) // Include flattened list of all guests (primary + additional)
      };
    }
  
    optimizeTableUtilization(seatingPlan) {
      const tables = [...seatingPlan.tables];
      
      // Sort tables by occupancy rate (emptier tables first)
      tables.sort((a, b) => {
        const occupancyA = a.guests.length / a.capacity;
        const occupancyB = b.guests.length / b.capacity;
        return occupancyA - occupancyB;
      });
  
      // Find empty or under-utilized tables
      const emptyTables = tables.filter(table => table.guests.length === 0);
      
      // If we have empty tables, we should consolidate guests
      if (emptyTables.length > 0) {
        // Remove empty tables from the plan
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
  
    getAllGuests(scoredGuests) {
      // Flatten the list of guests to include both primary and additional guests
      const allGuests = [];
      
      scoredGuests.forEach(guest => {
        // Add primary guest
        allGuests.push(guest);
        
        // Add all additional guests with proper metadata
        if (guest.additionalGuests && guest.additionalGuests.length > 0) {
          guest.additionalGuests.forEach(additionalGuest => {
            allGuests.push({
              ...additionalGuest,
              isPlusOne: true,
              primaryGuestId: guest.id,
              // Inherit some properties from primary guest if not present
              side: additionalGuest.side || guest.side,
              relationshipToCouple: additionalGuest.relationship || 'Guest of ' + guest.relationshipToCouple,
              scores: additionalGuest.scores || guest.scores
            });
          });
        }
      });
      
      return allGuests;
    }
  
    generateStats(seatingPlan) {
      // Calculate statistics about the seating plan
      const totalTables = seatingPlan.tables.length;
      const totalGuests = seatingPlan.tables.reduce((sum, table) => sum + table.guests.length, 0);
      
      return {
        totalTables,
        totalGuests,
        tablesByType: this.countTablesByType(seatingPlan.tables),
        averageTableSize: totalGuests / totalTables
      };
    }
  
    countTablesByType(tables) {
      return tables.reduce((counts, table) => {
        counts[table.type] = (counts[table.type] || 0) + 1;
        return counts;
      }, {});
    }
  }
  
  /**
   * Responsible for analyzing guest data and creating enriched profiles
   * with additional metadata needed for the seating algorithm
   */
  class GuestAnalyzer {
    constructor(attireCategories) {
      this.attireCategories = attireCategories;
    }
  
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
      const totalContribution = guest.contributions?.monetary?.reduce((sum, contrib) => sum + contrib.amount, 0) || 0;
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
  
  /**
   * Responsible for building a relationship graph between guests
   * to understand connections and groups
   */
  class RelationshipGraph {
    constructor() {
      this.graph = {
        nodes: {},
        edges: {}
      };
    }
  
    buildNetwork(guestProfiles) {
      // Initialize graph with all guests as nodes
      this.initializeNodes(guestProfiles);
      
      // Create family relationships
      this.createFamilyRelationships(guestProfiles);
      
      // Create side-based relationships (bride/groom side)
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
            primaryGuestId: guest.id,
            connections: []
          };
          
          // Create strong edge between primary guest and their plus-one
          this.addEdge(guest.id, subGuest.id, {
            type: "family",
            relationship: subGuest.relationship,
            weight: 10 // Strong connection
          });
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
              this.addEdge(family[i], family[j], {
                type: "family",
                weight: 9 // Strong family connection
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
      
      // Create moderate connections between people on the same side
      Object.entries(sideGroups).forEach(([side, members]) => {
        if (side !== "General" && members.length > 1) {
          // Create edges between all members of the same side
          for (let i = 0; i < members.length; i++) {
            for (let j = i + 1; j < members.length; j++) {
              // Only create an edge if they're not already connected more strongly
              if (!this.hasStrongerConnection(members[i], members[j], 4)) {
                this.addEdge(members[i], members[j], {
                  type: "side",
                  side: side,
                  weight: 4 // Moderate connection for same side
                });
              }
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
      
      // Create weak connections between people with matching attire
      Object.values(attireGroups).forEach(members => {
        if (members.length > 1) {
          // Create edges between all members with matching attire
          for (let i = 0; i < members.length; i++) {
            for (let j = i + 1; j < members.length; j++) {
              // Only create an edge if they're not already connected more strongly
              if (!this.hasStrongerConnection(members[i], members[j], 3)) {
                this.addEdge(members[i], members[j], {
                  type: "attire",
                  weight: 3 // Weak connection for matching attire
                });
              }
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
        this.graph.nodes[nodeA].connections.push(nodeB);
        this.graph.nodes[nodeB].connections.push(nodeA);
      }
    }
  
    hasStrongerConnection(nodeA, nodeB, threshold) {
      // Check if there is already a connection with a weight higher than threshold
      const edgeId = [nodeA, nodeB].sort().join("-");
      return this.graph.edges[edgeId] && this.graph.edges[edgeId].weight > threshold;
    }
  }
  
  /**
   * Responsible for scoring guests based on various criteria
   * to determine seating priority and importance
   */
  class GuestScorer {
    constructor(config) {
      this.config = config;
    }
  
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
  
  /**
   * Responsible for creating logical groups of guests
   * that should be seated together
   */
  class GuestGroupCreator {
    constructor(config) {
      this.config = config;
    }
  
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
          familyIds: new Set([primaryGuest.familyId])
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
  
    calculateGroupCompatibility(groupA, groupB, relationshipNetwork) {
      // Calculate how compatible two groups are for merging
      
      // Check side compatibility
      const sideCompatibility = this.config.strictSideSeparation && 
                               groupA.side !== groupB.side ? 0 : 1;
      
      if (sideCompatibility === 0) {
        return 0; // Incompatible sides
      }
      
      // Count existing connections between members
      let connectionCount = 0;
      
      groupA.members.forEach(memberA => {
        groupB.members.forEach(memberB => {
          const edgeId = [memberA, memberB].sort().join("-");
          if (relationshipNetwork.edges[edgeId]) {
            connectionCount += relationshipNetwork.edges[edgeId].weight;
          }
        });
      });
      
      // Calculate overall compatibility score
      const avgConnectionStrength = connectionCount / (groupA.members.length * groupB.members.length);
      
      return avgConnectionStrength * sideCompatibility;
    }
  
    determineMergedSide(sideA, sideB) {
      // Determine what side a merged group should be considered
      if (sideA === sideB) {
        return sideA;
      } else if (sideA === "Both" || sideB === "Both") {
        return "Both";
      } else {
        return "Mixed"; // A mix of bride and groom sides
      }
    }
  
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
  
    identifyMovableMembers(group) {
      // Identify members that could be moved to other groups
      // (prefer non-family members or those with weaker connections)
      
      // For this simplified implementation, just return a copy of all members
      // In a real implementation, you'd analyze the connection strengths and family ties
      return [...group.members];
    }
  
    findCompatibleMembers(movableMembers, targetGroup, count) {
      // In a real implementation, you'd find members most compatible with the target group
      // For this simplified version, just take the first n members
      return movableMembers.slice(0, count);
    }
  }
  
  /**
   * Responsible for assigning guest groups to appropriate tables
   * and optimizing the overall arrangement
   */
  class TableAssigner {
    constructor(tableTypes, config) {
      this.tableTypes = tableTypes;
      this.config = config;
    }
  
    assignTables(guestGroups, scoredGuests) {
      // Step 1: Determine the number and types of tables needed
      const tableRequirements = this.calculateTableRequirements(guestGroups);
      
      // Step 2: Create the actual tables
      const tables = this.createTables(tableRequirements);
      
      // Step 3: Sort guest groups by special needs and importance
      const sortedGroups = this.sortGroupsByPriority(guestGroups);
      
      // Step 4: Assign groups to tables
      const assignments = this.assignGroupsToTables(sortedGroups, tables);
      
      // Step 5: Optimize placement within tables
      const optimizedPlan = this.optimizePlacement(assignments);
      
      return optimizedPlan;
    }
  
    calculateTableRequirements(guestGroups) {
      // Count total guests
      const totalGuests = guestGroups.reduce((sum, group) => sum + group.totalMembers, 0);
      
      // Count special needs
      const vipGuests = guestGroups.filter(group => group.isVip).reduce(
        (sum, group) => sum + group.totalMembers, 0
      );
      
      const accessibilityGuests = guestGroups.filter(
        group => group.hasAccessibilityNeeds
      ).reduce((sum, group) => sum + group.totalMembers, 0);
      
      // Calculate table requirements
      const requirements = {
        headTable: 1, // Always have one head table
        vipTables: Math.ceil(vipGuests / this.config.vipTableCapacity),
        accessibilityTables: Math.ceil(accessibilityGuests / this.config.accessibilityTableCapacity),
        standardTables: 0
      };
      
      // Calculate remaining guests
      const remainingGuests = totalGuests - vipGuests - accessibilityGuests;
      
      // Determine standard tables needed
      requirements.standardTables = Math.ceil(remainingGuests / this.config.standardTableCapacity);
      
      // Add buffer tables if specified
      const bufferTables = Math.ceil(
        (requirements.vipTables + requirements.accessibilityTables + requirements.standardTables) *
        (this.config.capacityBuffer / 100)
      );
      
      requirements.standardTables += bufferTables;
      
      return requirements;
    }
  
    createTables(tableRequirements) {
      const tables = [];
      
      // Create head table (specifically for bride, groom, and wedding party)
      tables.push({
        id: "table-head",
        type: "Head Table",
        capacity: 8, // Larger head table to fit bride, groom and wedding party
        assignedGuests: [],
        priority: 100, // Highest priority
        specialPurpose: "wedding-party"
      });
      
      // Create family tables
      tables.push({
        id: "table-family-bride",
        type: "Family Tables",
        capacity: 8, // Standard capacity
        assignedGuests: [],
        priority: 95, // Very high priority
        side: "Bride",
        specialPurpose: "bride-family"
      });
      
      tables.push({
        id: "table-family-groom",
        type: "Family Tables",
        capacity: 8, // Standard capacity
        assignedGuests: [],
        priority: 95, // Very high priority
        side: "Groom",
        specialPurpose: "groom-family"
      });
      
      // Create VIP tables
      for (let i = 0; i < tableRequirements.vipTables; i++) {
        tables.push({
          id: `table-vip-${i + 1}`,
          type: "VIP Table",
          capacity: this.config.vipTableCapacity,
          assignedGuests: [],
          priority: 90 // High priority
        });
      }
      
      // Create accessibility tables
      for (let i = 0; i < tableRequirements.accessibilityTables; i++) {
        tables.push({
          id: `table-access-${i + 1}`,
          type: "Reserved Tables", // Use the "Reserved Tables" type for accessibility
          capacity: this.config.accessibilityTableCapacity,
          assignedGuests: [],
          isAccessible: true,
          priority: 85 // High priority
        });
      }
      
      // Create standard tables
      for (let i = 0; i < tableRequirements.standardTables; i++) {
        tables.push({
          id: `table-std-${i + 1}`,
          type: "General Guest Tables",
          capacity: this.config.standardTableCapacity,
          assignedGuests: [],
          priority: 50 // Standard priority
        });
      }
      
      return tables;
    }
  
    sortGroupsByPriority(guestGroups) {
      // Copy the groups to avoid modifying originals
      const sortedGroups = [...guestGroups];
      
      // Sort by:
      // 1. Accessibility needs (highest)
      // 2. VIP status
      // 3. Group size (larger first)
      // 4. Average score
      sortedGroups.sort((a, b) => {
        if (a.hasAccessibilityNeeds !== b.hasAccessibilityNeeds) {
          return a.hasAccessibilityNeeds ? -1 : 1;
        }
        
        if (a.isVip !== b.isVip) {
          return a.isVip ? -1 : 1;
        }
        
        if (a.totalMembers !== b.totalMembers) {
          return b.totalMembers - a.totalMembers;
        }
        
        return b.avgScore - a.avgScore;
      });
      
      return sortedGroups;
    }
  
    assignGroupsToTables(sortedGroups, tables) {
      // Create a copy of tables to work with
      const workingTables = tables.map(table => ({
        ...table,
        remainingCapacity: table.capacity,
        guests: []
      }));
      
      // Track which guests have been assigned to avoid duplicates
      const assignedGuests = new Set();
      
      // Track which groups have been assigned
      const assignedGroups = new Set();
      
      // ------ STEP 0: DIRECT ASSIGNMENT FOR BRIDE, GROOM AND WEDDING PARTY ------
      
      // Find the head table
      const headTable = workingTables.find(table => table.id === "table-head");
      
      if (headTable) {
        // Directly find the bride, groom, and wedding party by role and ID
        const weddingPartyRoles = [
          "Bride", "Groom", "Best Man", "Maid of Honor", "Bridesmaid", "Groomsman"
        ];
        
        // Special direct search for key wedding party members by ID - this is highest priority
        const keyIDs = ["bride", "groom", "best-man", "maid-of-honor"];
        
        // Directly search for these members by ID first
        const directKeyMembers = [];
        
        // First search for bride and groom
        for (const guest of sortedGroups) {
          for (const memberId of guest.members) {
            if (keyIDs.includes(memberId)) {
              // Determine role from ID
              let role = "Wedding Party";
              if (memberId === "bride") role = "Bride";
              else if (memberId === "groom") role = "Groom";
              else if (memberId === "best-man") role = "Best Man";
              else if (memberId === "maid-of-honor") role = "Maid of Honor";
              
              directKeyMembers.push({
                id: memberId,
                role: role,
                priority: memberId === "bride" || memberId === "groom" ? 1 : 2
              });
            }
          }
        }
        
        // Then search for members by relationship
        const weddingPartyMembers = [...directKeyMembers]; // Start with direct members
        
        // Add other members found by relationship
        for (const guest of sortedGroups) {
          // Skip if already found directly
          if (weddingPartyMembers.some(m => m.id === guest.id)) {
            continue;
          }
          
          if (weddingPartyRoles.includes(guest.relationshipToCouple)) {
            weddingPartyMembers.push({
              id: guest.id,
              role: guest.relationshipToCouple,
              priority: guest.relationshipToCouple === "Bride" || 
                       guest.relationshipToCouple === "Groom" ? 1 :
                       guest.relationshipToCouple === "Best Man" || 
                       guest.relationshipToCouple === "Maid of Honor" ? 2 : 3
            });
          }
        }
        
        // Final pass: look for best man and maid of honor specifically
        if (!weddingPartyMembers.some(m => m.role === "Best Man")) {
          const bestManGuest = sortedGroups.find(g => g.relationshipToCouple === "Best Man");
          if (bestManGuest) {
            weddingPartyMembers.push({
              id: bestManGuest.id,
              role: "Best Man",
              priority: 2
            });
          }
        }
        
        if (!weddingPartyMembers.some(m => m.role === "Maid of Honor")) {
          const maidOfHonorGuest = sortedGroups.find(g => g.relationshipToCouple === "Maid of Honor");
          if (maidOfHonorGuest) {
            weddingPartyMembers.push({
              id: maidOfHonorGuest.id,
              role: "Maid of Honor",
              priority: 2
            });
          }
        }
        
        // Final sort by priority
        weddingPartyMembers.sort((a, b) => a.priority - b.priority);
        
        // Assign wedding party members to head table
        console.log(`Found ${weddingPartyMembers.length} wedding party members:`, 
                    weddingPartyMembers.map(m => `${m.role}: ${m.id}`).join(', '));
        
        // Assign to head table
        const assignedToHeadTable = [];
        weddingPartyMembers.forEach(member => {
          if (headTable.remainingCapacity > 0 && !assignedGuests.has(member.id)) {
            headTable.guests.push(member.id);
            assignedGuests.add(member.id);
            headTable.remainingCapacity--;
            assignedToHeadTable.push(member);
            
            // Mark any groups containing this member as fully or partially assigned
            sortedGroups.forEach(group => {
              if (group.members.includes(member.id)) {
                const unassignedMembers = group.members.filter(id => !assignedGuests.has(id));
                if (unassignedMembers.length === 0) {
                  assignedGroups.add(group.id);
                }
              }
            });
          }
        });
        
        if (assignedToHeadTable.length > 0) {
          console.log(`Successfully assigned ${assignedToHeadTable.length} wedding party members to head table:`,
                      assignedToHeadTable.map(m => `${m.role}: ${m.id}`).join(', '));
        } else {
          console.log("Head table could not be assigned with bride, groom, or wedding party.");
        }
      }
      
      // ------ REGULAR TABLE ASSIGNMENTS ------
      
      // First pass: Focus on assigning bride's family to bride's family table
      this.assignGroupsToTableBySide(
        sortedGroups, 
        workingTables, 
        assignedGroups, 
        assignedGuests,
        "Bride", 
        "bride-family"
      );
      
      // Second pass: Focus on assigning groom's family to groom's family table
      this.assignGroupsToTableBySide(
        sortedGroups, 
        workingTables, 
        assignedGroups, 
        assignedGuests,
        "Groom", 
        "groom-family"
      );
      
      // Third pass: handle accessibility needs
      sortedGroups.forEach(group => {
        if (group.hasAccessibilityNeeds && !assignedGroups.has(group.id)) {
          // Find accessibility tables with enough capacity
          const accessibleTables = workingTables.filter(
            table => table.isAccessible && table.remainingCapacity >= this.countUnassignedMembers(group, assignedGuests)
          );
          
          if (accessibleTables.length > 0) {
            // Sort by remaining capacity (choose the best fit)
            accessibleTables.sort((a, b) => a.remainingCapacity - b.remainingCapacity);
            
            // Assign to the best-fit table
            const targetTable = accessibleTables[0];
            this.assignGroupMembersToTable(group, targetTable, assignedGuests);
            
            assignedGroups.add(group.id);
          }
        }
      });
      
      // Fourth pass: handle VIP groups
      sortedGroups.forEach(group => {
        if (group.isVip && !assignedGroups.has(group.id)) {
          // Find VIP tables with enough capacity
          const vipTables = workingTables.filter(
            table => table.type === "VIP Table" && 
                   table.remainingCapacity >= this.countUnassignedMembers(group, assignedGuests)
          );
          
          if (vipTables.length > 0) {
            // Sort by remaining capacity (choose the best fit)
            vipTables.sort((a, b) => a.remainingCapacity - b.remainingCapacity);
            
            // Assign to the best-fit table
            const targetTable = vipTables[0];
            this.assignGroupMembersToTable(group, targetTable, assignedGuests);
            
            assignedGroups.add(group.id);
          }
        }
      });
      
      // Fifth pass: assign remaining groups to available tables
      sortedGroups.forEach(group => {
        if (!assignedGroups.has(group.id)) {
          // Skip if all members are already assigned
          if (this.countUnassignedMembers(group, assignedGuests) === 0) {
            assignedGroups.add(group.id);
            return;
          }
          
          // Find tables with enough capacity
          let eligibleTables = workingTables.filter(
            table => table.remainingCapacity >= this.countUnassignedMembers(group, assignedGuests)
          );
          
          // Skip head table for general assignment
          eligibleTables = eligibleTables.filter(table => 
            table.id !== "table-head" && 
            !table.specialPurpose
          );
          
          if (eligibleTables.length > 0) {
            // Sort by table type priority and remaining capacity
            eligibleTables.sort((a, b) => {
              if (a.priority !== b.priority) {
                return b.priority - a.priority;
              }
              
              // Prefer tables with more similar guests (by side)
              if (group.side && a.side === group.side && b.side !== group.side) {
                return -1;
              }
              if (group.side && b.side === group.side && a.side !== group.side) {
                return 1;
              }
              
              // Then focus on best space utilization
              return a.remainingCapacity - b.remainingCapacity;
            });
            
            // Assign to the best-fit table
            const targetTable = eligibleTables[0];
            this.assignGroupMembersToTable(group, targetTable, assignedGuests);
            
            assignedGroups.add(group.id);
          }
        }
      });
      
      // Final pass: assign any remaining groups by splitting if necessary
      sortedGroups.forEach(group => {
        if (!assignedGroups.has(group.id) && this.config.allowSplittingFamilies) {
          // Skip if all members are already assigned
          if (this.countUnassignedMembers(group, assignedGuests) === 0) {
            assignedGroups.add(group.id);
            return;
          }
          
          // We need to split this group
          const unassignedMembers = group.members.filter(
            memberId => !assignedGuests.has(memberId)
          );
          
          // Assign members to tables with remaining capacity
          this.distributeUnassignedMembers(unassignedMembers, workingTables, assignedGuests);
          
          assignedGroups.add(group.id);
        }
      });
      
      // Remove empty tables from the final output
      const nonEmptyTables = workingTables.filter(table => table.guests.length > 0);
      
      // Check if any groups remain unassigned
      const unassignedGroups = sortedGroups.filter(group => {
        return !assignedGroups.has(group.id) && 
              this.countUnassignedMembers(group, assignedGuests) > 0;
      });
      
      if (unassignedGroups.length > 0) {
        console.warn(`Warning: ${unassignedGroups.length} groups couldn't be assigned to tables`);
      }
      
      // Convert the working tables back to the expected format
      return {
        tables: nonEmptyTables.map(table => ({
          id: table.id,
          type: table.type,
          capacity: table.capacity,
          guests: table.guests,
          remainingCapacity: table.remainingCapacity,
          isAccessible: table.isAccessible,
          side: table.side,
          specialPurpose: table.specialPurpose
        })),
        unassignedGroups: unassignedGroups.map(group => group.id),
        unassignedGuests: this.countTotalUnassignedGuests(sortedGroups, assignedGuests)
      };
    }
    
    collectWeddingPartyGuests(groups) {
      // Collect guests in order of importance for the head table
      const weddingPartyRoles = [
        "Bride", "Groom",            // Most important - must be together
        "Best Man", "Maid of Honor", // Second most important
        "Bridesmaid", "Groomsman"    // Third most important
      ];
      
      // Collect all guests
      const allGuests = [];
      groups.forEach(group => {
        group.members.forEach(memberId => {
          // Find the guest object
          for (const g of groups) {
            const primaryGuest = g.members.find(id => id === memberId);
            if (primaryGuest) {
              // Add relevant metadata
              allGuests.push({
                id: memberId,
                relationshipToCouple: g.relationshipToCouple,
                groupId: g.id
              });
              break;
            }
          }
        });
      });
      
      // Rank and sort guests for head table
      const rankedGuests = allGuests
        .filter(guest => weddingPartyRoles.includes(guest.relationshipToCouple))
        .sort((a, b) => {
          // Sort by role importance
          const aIndex = weddingPartyRoles.indexOf(a.relationshipToCouple);
          const bIndex = weddingPartyRoles.indexOf(b.relationshipToCouple);
          return aIndex - bIndex;
        });
      
      return rankedGuests;
    }
    
    countTotalUnassignedGuests(groups, assignedGuests) {
      let count = 0;
      groups.forEach(group => {
        group.members.forEach(memberId => {
          if (!assignedGuests.has(memberId)) {
            count++;
          }
        });
      });
      return count;
    }
    
    countUnassignedMembers(group, assignedGuests) {
      return group.members.filter(memberId => !assignedGuests.has(memberId)).length;
    }
    
    findGuestById(guestId, groups) {
      // Helper to find a guest by ID across all groups
      for (const group of groups) {
        const member = group.members.find(id => id === guestId);
        if (member) {
          // Return the actual guest data
          return member;
        }
      }
      return null;
    }
    
    assignGroupMembersToTable(group, table, assignedGuests) {
      // Only assign members that haven't been assigned elsewhere
      const unassignedMembers = group.members.filter(
        memberId => !assignedGuests.has(memberId)
      );
      
      // Assign as many as will fit
      const membersToAssign = unassignedMembers.slice(0, table.remainingCapacity);
      
      membersToAssign.forEach(memberId => {
        table.guests.push(memberId);
        assignedGuests.add(memberId);
      });
      
      table.remainingCapacity -= membersToAssign.length;
    }
    
    distributeUnassignedMembers(members, tables, assignedGuests) {
      // Assign members to tables with space, one by one
      for (const memberId of members) {
        if (assignedGuests.has(memberId)) continue;
        
        // Find any table with space
        const availableTables = tables.filter(table => 
          table.remainingCapacity > 0 && 
          table.id !== "table-head" &&
          !table.specialPurpose
        );
        
        if (availableTables.length === 0) {
          // No more space anywhere
          break;
        }
        
        // Select best table
        availableTables.sort((a, b) => {
          // Prefer tables that are closer to being full
          return a.remainingCapacity - b.remainingCapacity;
        });
        
        const targetTable = availableTables[0];
        targetTable.guests.push(memberId);
        targetTable.remainingCapacity -= 1;
        assignedGuests.add(memberId);
      }
    }
    
    assignGroupsToTableBySide(groups, tables, assignedGroups, assignedGuests, side, specialPurpose) {
      // Find the appropriate table
      const targetTable = tables.find(t => t.specialPurpose === specialPurpose);
      if (!targetTable) return;
      
      // Find groups from this side
      const sideGroups = groups.filter(g => 
        g.side === side && 
        !assignedGroups.has(g.id)
      );
      
      // Sort by importance
      sideGroups.sort((a, b) => b.avgScore - a.avgScore);
      
      // Assign groups until the table is full
      for (const group of sideGroups) {
        // Count unassigned members
        const unassignedCount = this.countUnassignedMembers(group, assignedGuests);
        
        // Skip if all members are already assigned
        if (unassignedCount === 0) {
          assignedGroups.add(group.id);
          continue;
        }
        
        // Skip if too large for remaining capacity
        if (unassignedCount > targetTable.remainingCapacity) continue;
        
        // Assign the group
        this.assignGroupMembersToTable(group, targetTable, assignedGuests);
        
        // Mark group as assigned
        assignedGroups.add(group.id);
        
        // Stop if table is full
        if (targetTable.remainingCapacity <= 0) break;
      }
    }
    
    selectTopVIPsForHeadTable(groups, maxCapacity) {
      // Flatten all guest IDs
      const allGuestIds = [];
      groups.forEach(group => {
        group.members.forEach(memberId => {
          allGuestIds.push({
            id: memberId,
            groupId: group.id,
            score: group.avgScore,
            isVip: group.isVip
          });
        });
      });
      
      // Sort by VIP status and score
      allGuestIds.sort((a, b) => {
        if (a.isVip !== b.isVip) {
          return a.isVip ? -1 : 1;
        }
        return b.score - a.score;
      });
      
      // Take the top VIPs based on capacity
      return allGuestIds.slice(0, maxCapacity).map(g => g.id);
    }
  
    optimizePlacement(assignments) {
      // In a real implementation, this would optimize guest placement within tables
      // For this simplified version, return the assignments as is
      return assignments;
    }
  }
  
  // Usage example
  function createSeatingPlan(guestsData, attireCategories, tableTypes, config) {
    const seatingSystem = new SeatingArrangementSystem(
      guestsData, 
      attireCategories, 
      tableTypes, 
      config
    );
    
    return seatingSystem.generateSeatingPlan();
  }
  
  // Export the main function and classes
export {
    createSeatingPlan,
    SeatingArrangementSystem,
    GuestAnalyzer,
    RelationshipGraph,
    GuestScorer,
    GuestGroupCreator,
    TableAssigner
  };