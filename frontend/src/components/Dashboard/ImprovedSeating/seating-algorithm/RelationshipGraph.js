// /**
//  * Relationship Graph
//  * Builds a network of relationships between guests
//  */

// class RelationshipGraph {
//     /**
//      * Constructor
//      */
//     constructor() {
//       this.graph = {
//         nodes: {},
//         edges: {}
//       };
//     }
  
//     /**
//      * Build a relationship network between guests
//      * @param {Array} guestProfiles - Array of guest profile objects
//      * @returns {Object} The relationship graph
//      */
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
  
//     /**
//      * Initialize nodes in the graph for all guests
//      * @param {Array} guestProfiles - Array of guest profile objects
//      */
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
  
//     /**
//      * Create relationships between family members
//      * @param {Array} guestProfiles - Array of guest profile objects
//      */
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
  
//     /**
//      * Create relationships between guests on the same side (bride/groom)
//      * @param {Array} guestProfiles - Array of guest profile objects
//      */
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
  
//     /**
//      * Create relationships between guests with matching attire
//      * @param {Array} guestProfiles - Array of guest profile objects
//      */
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
  
//     /**
//      * Add an edge to the graph
//      * @param {string} nodeA - ID of the first node
//      * @param {string} nodeB - ID of the second node
//      * @param {Object} attributes - Edge attributes
//      */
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
//         if (this.graph.nodes[nodeA]) {
//           this.graph.nodes[nodeA].connections.push(nodeB);
//         }
        
//         if (this.graph.nodes[nodeB]) {
//           this.graph.nodes[nodeB].connections.push(nodeA);
//         }
//       }
//     }
  
//     /**
//      * Check if there is already a stronger connection between two nodes
//      * @param {string} nodeA - ID of the first node
//      * @param {string} nodeB - ID of the second node
//      * @param {number} threshold - Weight threshold
//      * @returns {boolean} Whether there is a stronger connection
//      */
//     hasStrongerConnection(nodeA, nodeB, threshold) {
//       // Check if there is already a connection with a weight higher than threshold
//       const edgeId = [nodeA, nodeB].sort().join("-");
//       return this.graph.edges[edgeId] && this.graph.edges[edgeId].weight > threshold;
//     }
//   }
  
//   export default RelationshipGraph;

/**
 * Relationship Graph
 * Builds a network of relationships between guests
 */

class RelationshipGraph {
    /**
     * Constructor
     * @param {Object} config - Configuration options
     */
    constructor(config) {
      this.graph = {
        nodes: {},
        edges: {}
      };
      
      // Store configuration for weight calculations
      this.config = config || {
        // Default weights if no config provided
        familyRelationshipWeight: 9,
        sideRelationshipWeight: 4,
        attireMatchingWeight: 3
      };
    }
  
    /**
     * Build a relationship network between guests
     * @param {Array} guestProfiles - Array of guest profile objects
     * @returns {Object} The relationship graph
     */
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
  
    /**
     * Initialize nodes in the graph for all guests
     * @param {Array} guestProfiles - Array of guest profile objects
     */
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
            weight: 10 // Strongest connection - use highest possible value
          });
        });
      });
    }
  
    /**
     * Create relationships between family members
     * @param {Array} guestProfiles - Array of guest profile objects
     */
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
                // Use weight from config instead of hardcoded value
                weight: this.config.familyRelationshipWeight || 9
              });
            }
          }
        }
      });
    }
  
    /**
     * Create relationships between guests on the same side (bride/groom)
     * @param {Array} guestProfiles - Array of guest profile objects
     */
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
              if (!this.hasStrongerConnection(members[i], members[j], this.config.sideRelationshipWeight || 4)) {
                this.addEdge(members[i], members[j], {
                  type: "side",
                  side: side,
                  // Use weight from config instead of hardcoded value
                  weight: this.config.sideRelationshipWeight || 4
                });
              }
            }
          }
        }
      });
    }
  
    /**
     * Create relationships between guests with matching attire
     * @param {Array} guestProfiles - Array of guest profile objects
     */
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
      
      // Get attire matching weight from config
      const attireWeight = this.config.attireMatchingWeight || 3;
      
      // Create weak connections between people with matching attire
      Object.values(attireGroups).forEach(members => {
        if (members.length > 1) {
          // Create edges between all members with matching attire
          for (let i = 0; i < members.length; i++) {
            for (let j = i + 1; j < members.length; j++) {
              // Only create an edge if they're not already connected more strongly
              if (!this.hasStrongerConnection(members[i], members[j], attireWeight)) {
                this.addEdge(members[i], members[j], {
                  type: "attire",
                  // Use weight from config instead of hardcoded value
                  weight: attireWeight
                });
              }
            }
          }
        }
      });
    }
  
    /**
     * Add an edge to the graph
     * @param {string} nodeA - ID of the first node
     * @param {string} nodeB - ID of the second node
     * @param {Object} attributes - Edge attributes
     */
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
  
    /**
     * Check if there is already a stronger connection between two nodes
     * @param {string} nodeA - ID of the first node
     * @param {string} nodeB - ID of the second node
     * @param {number} threshold - Weight threshold
     * @returns {boolean} Whether there is a stronger connection
     */
    hasStrongerConnection(nodeA, nodeB, threshold) {
      // Check if there is already a connection with a weight higher than threshold
      const edgeId = [nodeA, nodeB].sort().join("-");
      return this.graph.edges[edgeId] && this.graph.edges[edgeId].weight > threshold;
    }
}
  
  export default RelationshipGraph;
