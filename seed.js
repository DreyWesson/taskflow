// Example usage of the Wedding Seating Algorithm

// Import the algorithm
// const { createSeatingPlan } = require("./seating-algorithm");

// Sample data (already defined in your data)
// const guestsData = [
//   {
//     // Primary contact - Bride's family
//     id: "guest-001",
//     name: "Adebayo",
//     surname: "Ogunlana",
//     email: "adebayo.ogunlana@example.com",
//     phone: "+2348012345678",

//     // Registration metadata
//     registeredById: null, // Self-registered
//     registrationTimestamp: "2023-03-10T09:15:30Z",
//     invitationSent: true,
//     lastUpdated: "2023-03-15T14:22:10Z",

//     // Event participation
//     eventParticipation: {
//       rsvpStatus: "Confirmed", // "Pending", "Confirmed", "Declined", "Maybe"
//       events: {
//         welcomeDinner: true,
//         weddingCeremony: true,
//         postWeddingBrunch: true,
//       },
//     },

//     // Group connections
//     connections: {
//       side: "Bride", // "Bride", "Groom", "Both", "General"
//       relationshipToCouple: "Uncle", // Relationship to the bride/groom
//     },

//     // Special requirements
//     specialRequirements: {
//       dietary: [],
//       accessibility: false,
//       preferredFood: ["Jollof Rice"],
//       notes: "Close uncle of the bride, coming from Lagos.",
//     },

//     // Attire selections
//     attireSelections: [
//       {
//         attireId: "a1f4d2b8-3c5e-47f2-b1d3-72a3f4b98d61", // Bride's Side Aso-ebi (Men)
//         attireType: "Bride's Side Aso-ebi (Men)",
//         colorCode: "Purple & Gold",
//         ordered: true,
//         orderTimestamp: "2023-03-11T10:30:45Z",
//         orderAmount: 35000,
//         forEvent: "Wedding Ceremony",
//       },
//     ],

//     // Contributions
//     contributions: {
//       monetary: [
//         {
//           amount: 100000,
//           timestamp: "2023-03-20T10:15:30Z",
//           paymentMethod: "Bank Transfer",
//           purpose: "General",
//           onBehalfOfFamily: true,
//         },
//       ],
//       gifts: [],
//     },

//     // Subguests - their +2 guests
//     additionalGuests: [
//       {
//         id: "plus-001",
//         name: "Folake",
//         surname: "Ogunlana",
//         relationship: "Spouse",
//         contactMethod: "Email",
//         contactValue: "folake.ogunlana@example.com",
//         preferredFood: ["Vegetable Jollof Rice"],
//         dietary: ["Vegetarian"],
//         accessibility: false,
//         attireSelected: true,
//         attireType: "Bride's Side Aso-ebi (Women)",
//         attireCategoryId: "b3d5f6a9-8c2e-4f3a-b9a1-57d8e2c3f5b7",
//         events: {
//           welcomeDinner: true,
//           weddingCeremony: true,
//           postWeddingBrunch: true,
//         },
//         notes: null,
//       },
//       {
//         id: "plus-002",
//         name: "Tunde",
//         surname: "Ogunlana",
//         relationship: "Child",
//         contactMethod: "WhatsApp",
//         contactValue: "+2348034567890",
//         preferredFood: ["Fried Rice"],
//         dietary: [],
//         accessibility: false,
//         attireSelected: true,
//         attireType: "Bride's Side Aso-ebi (Men)",
//         attireCategoryId: "a1f4d2b8-3c5e-47f2-b1d3-72a3f4b98d61",
//         events: {
//           welcomeDinner: true,
//           weddingCeremony: true,
//           postWeddingBrunch: false,
//         },
//         notes: "Will be arriving late to the welcome dinner.",
//       },
//     ],
//   },

//   // Groom's side primary contact
//   {
//     id: "guest-002",
//     name: "Chinedu",
//     surname: "Eze",
//     email: "chinedu.eze@example.com",
//     phone: "+2348045678901",

//     registeredById: null, // Self-registered
//     registrationTimestamp: "2023-03-12T11:05:20Z",
//     invitationSent: true,
//     lastUpdated: "2023-03-16T09:30:15Z",

//     eventParticipation: {
//       rsvpStatus: "Confirmed",
//       events: {
//         welcomeDinner: true,
//         weddingCeremony: true,
//         postWeddingBrunch: true,
//       },
//     },

//     connections: {
//       side: "Groom",
//       relationshipToCouple: "Cousin",
//     },

//     specialRequirements: {
//       dietary: [],
//       accessibility: false,
//       preferredFood: ["Pounded Yam with Egusi Soup"],
//       notes: "Cousin of the groom, representing the extended Eze family.",
//     },

//     attireSelections: [
//       {
//         attireId: "c6e8f1d3-5a4b-4e2c-b6d9-87a4f1b9e3c2", // Groom's Side Aso-ebi (Men)
//         attireType: "Groom's Side Aso-ebi (Men)",
//         colorCode: "Blue & Silver",
//         ordered: true,
//         orderTimestamp: "2023-03-13T15:45:30Z",
//         orderAmount: 35000,
//         forEvent: "Wedding Ceremony",
//       },
//     ],

//     contributions: {
//       monetary: [
//         {
//           amount: 200000,
//           timestamp: "2023-03-25T14:30:00Z",
//           paymentMethod: "Cash",
//           purpose: "Event Sponsorship",
//           onBehalfOfFamily: true,
//           familyName: "Eze Family Association",
//         },
//       ],
//       gifts: [],
//     },

//     additionalGuests: [
//       {
//         id: "plus-003",
//         name: "Ngozi",
//         surname: "Eze",
//         relationship: "Spouse",
//         contactMethod: null,
//         contactValue: null,
//         preferredFood: ["Pounded Yam with Ogbono Soup"],
//         dietary: ["No Seafood"],
//         accessibility: false,
//         attireSelected: true,
//         attireType: "Groom's Side Aso-ebi (Women)",
//         attireCategoryId: "d7a2c4f5-9b3e-4d8a-b5f1-62c7d9e4a8f3",
//         events: {
//           welcomeDinner: true,
//           weddingCeremony: true,
//           postWeddingBrunch: true,
//         },
//         notes: null,
//       },
//       {
//         id: "plus-004",
//         name: "Chioma",
//         surname: "Eze",
//         relationship: "Child",
//         contactMethod: null,
//         contactValue: null,
//         preferredFood: ["Jollof Rice"],
//         dietary: [],
//         accessibility: false,
//         attireSelected: true,
//         attireType: "Groom's Side Aso-ebi (Women)",
//         events: {
//           welcomeDinner: false,
//           weddingCeremony: true,
//           postWeddingBrunch: false,
//         },
//         notes: null,
//       },
//       {
//         id: "plus-005",
//         name: "Emeka",
//         surname: "Eze",
//         relationship: "Child",
//         contactMethod: null,
//         contactValue: null,
//         preferredFood: ["Jollof Rice"],
//         dietary: [],
//         accessibility: false,
//         attireSelected: true,
//         attireType: "Groom's Side Aso-ebi (Men)",
//         attireCategoryId: "c6e8f1d3-5a4b-4e2c-b6d9-87a4f1b9e3c2",
//         events: {
//           welcomeDinner: false,
//           weddingCeremony: true,
//           postWeddingBrunch: false,
//         },
//         notes: null,
//       },
//     ],
//   },

//   // Friend of couple with +1
//   {
//     id: "guest-003",
//     name: "Sarah",
//     surname: "Johnson",
//     email: "sarah.johnson@example.com",
//     phone: "+2348056789012",

//     registeredById: null, // Self-registered
//     registrationTimestamp: "2023-03-14T16:20:35Z",
//     invitationSent: true,
//     lastUpdated: "2023-03-20T11:15:40Z",

//     eventParticipation: {
//       rsvpStatus: "Confirmed",
//       events: {
//         welcomeDinner: false,
//         weddingCeremony: true,
//         postWeddingBrunch: true,
//       },
//     },

//     connections: {
//       side: "Both",
//       relationshipToCouple: "Friend",
//     },

//     specialRequirements: {
//       dietary: ["Gluten-Free"],
//       accessibility: false,
//       preferredFood: ["Ofada Rice with Ayamase Sauce"],
//       notes: "College friend of both bride and groom.",
//     },

//     attireSelections: [
//       {
//         attireId: "f1a3c5d7-8e9b-4f2d-b6c7-91a2d3e4f5b8", // General Aso-ebi (Women)
//         attireType: "General Aso-ebi (Women)",
//         colorCode: "Gold",
//         ordered: true,
//         orderTimestamp: "2023-03-16T09:10:25Z",
//         orderAmount: 40000,
//         forEvent: "Wedding Ceremony",
//       },
//     ],

//     contributions: {
//       monetary: [
//         {
//           amount: 50000,
//           timestamp: "2023-04-02T13:45:50Z",
//           paymentMethod: "Bank Transfer",
//           purpose: "General",
//           onBehalfOfFamily: false,
//         },
//       ],
//       gifts: [
//         {
//           item: "Art piece",
//           category: "Decor",
//           estimatedValue: 75000,
//           timestamp: "2023-04-10T11:30:20Z",
//           jointGift: false,
//         },
//       ],
//     },

//     additionalGuests: [
//       {
//         id: "plus-006",
//         name: "Mark",
//         surname: "Taylor",
//         relationship: "Friend",
//         contactMethod: null,
//         contactValue: null,
//         preferredFood: ["Jollof Rice"],
//         dietary: [],
//         accessibility: false,
//         attireSelected: false,
//         attireType: null,
//         attireCategoryId: null,
//         events: {
//           welcomeDinner: false,
//           weddingCeremony: true,
//           postWeddingBrunch: false,
//         },
//         notes: null,
//       },
//     ],
//   },

//   // Work colleagues coming together
//   {
//     id: "guest-004",
//     name: "Daniel",
//     surname: "Okafor",
//     email: "daniel.okafor@example.com",
//     phone: "+2348067890123",

//     registeredById: null, // Self-registered
//     registrationTimestamp: "2023-03-18T10:05:15Z",
//     invitationSent: true,
//     lastUpdated: "2023-03-22T14:30:25Z",

//     eventParticipation: {
//       rsvpStatus: "Confirmed",
//       events: {
//         welcomeDinner: false,
//         weddingCeremony: true,
//         postWeddingBrunch: false,
//       },
//     },

//     connections: {
//       side: "Groom",
//       relationshipToCouple: "Colleague",
//     },

//     specialRequirements: {
//       dietary: [],
//       accessibility: false,
//       preferredFood: ["Amala with Ewedu Soup"],
//       notes: "Work colleague of the groom.",
//     },

//     attireSelections: [],

//     contributions: {
//       monetary: [
//         {
//           amount: 30000,
//           timestamp: "2023-04-05T09:20:40Z",
//           paymentMethod: "Mobile Transfer",
//           purpose: "General",
//           onBehalfOfFamily: false,
//         },
//       ],
//       gifts: [],
//     },

//     additionalGuests: [
//       {
//         id: "plus-007",
//         name: "Blessing",
//         surname: "Adeyemi",
//         relationship: "Colleague",
//         contactMethod: "Email",
//         contactValue: "blessing.adeyemi@example.com",
//         preferredFood: ["Fried Rice"],
//         dietary: [],
//         accessibility: false,
//         attireSelected: true,
//         attireType: "Groom's Side Aso-ebi (Women)",
//         events: {
//           welcomeDinner: false,
//           weddingCeremony: true,
//           postWeddingBrunch: false,
//         },
//         notes: "Organizing office gift.",
//       },
//     ],
//   },

//   // Extended family member with multiple plus ones
//   {
//     id: "guest-005",
//     name: "Joseph",
//     surname: "Okoro",
//     email: "joseph.okoro@example.com",
//     phone: "+2348089012345",

//     registeredById: null, // Self-registered
//     registrationTimestamp: "2023-03-21T09:30:15Z",
//     invitationSent: true,
//     lastUpdated: "2023-03-25T16:40:20Z",

//     eventParticipation: {
//       rsvpStatus: "Confirmed",
//       events: {
//         welcomeDinner: true,
//         weddingCeremony: true,
//         postWeddingBrunch: true,
//       },
//     },

//     connections: {
//       side: "Bride",
//       relationshipToCouple: "Uncle",
//     },

//     specialRequirements: {
//       dietary: [],
//       accessibility: false,
//       preferredFood: ["Amala with Ewedu and Gbegiri Soup"],
//       notes: "Uncle of the bride, bringing family from Abuja.",
//     },

//     attireSelections: [
//       {
//         attireId: "a1f4d2b8-3c5e-47f2-b1d3-72a3f4b98d61", // Bride's Side Aso-ebi (Men)
//         attireType: "Bride's Side Aso-ebi (Men)",
//         colorCode: "Purple & Gold",
//         ordered: true,
//         orderTimestamp: "2023-03-22T14:15:30Z",
//         orderAmount: 35000,
//         forEvent: "Wedding Ceremony",
//       },
//     ],

//     contributions: {
//       monetary: [
//         {
//           amount: 150000,
//           timestamp: "2023-04-01T11:25:40Z",
//           paymentMethod: "Bank Transfer",
//           purpose: "General",
//           onBehalfOfFamily: true,
//           familyName: "Okoro Family",
//         },
//       ],
//       gifts: [],
//     },

//     additionalGuests: [
//       {
//         id: "plus-008",
//         name: "Grace",
//         surname: "Okoro",
//         relationship: "Spouse",
//         contactMethod: null,
//         contactValue: null,
//         preferredFood: ["Pounded Yam with Egusi Soup"],
//         dietary: [],
//         accessibility: false,
//         attireSelected: true,
//         attireType: "Bride's Side Aso-ebi (Women)",
//         events: {
//           welcomeDinner: true,
//           weddingCeremony: true,
//           postWeddingBrunch: true,
//         },
//         notes: null,
//       },
//       {
//         id: "plus-009",
//         name: "David",
//         surname: "Okoro",
//         relationship: "Child",
//         contactMethod: null,
//         contactValue: null,
//         preferredFood: ["Jollof Rice"],
//         dietary: [],
//         accessibility: false,
//         attireSelected: true,
//         attireType: "Bride's Side Aso-ebi (Men)",
//         events: {
//           welcomeDinner: false,
//           weddingCeremony: true,
//           postWeddingBrunch: false,
//         },
//         notes: null,
//       },
//       {
//         id: "plus-010",
//         name: "Mary",
//         surname: "Okoro",
//         relationship: "Child",
//         contactMethod: null,
//         contactValue: null,
//         preferredFood: ["Moin Moin"],
//         dietary: ["No Nuts"],
//         accessibility: false,
//         attireSelected: true,
//         attireType: "Bride's Side Aso-ebi (Women)",
//         events: {
//           welcomeDinner: false,
//           weddingCeremony: true,
//           postWeddingBrunch: false,
//         },
//         notes: null,
//       },
//     ],
//   },

//   // Declining guest
//   {
//     id: "guest-006",
//     name: "Ibrahim",
//     surname: "Musa",
//     email: "ibrahim.musa@example.com",
//     phone: "+2348090123456",

//     registeredById: null, // Self-registered
//     registrationTimestamp: "2023-03-23T11:20:40Z",
//     invitationSent: true,
//     lastUpdated: "2023-03-30T09:15:25Z",

//     eventParticipation: {
//       rsvpStatus: "Declined",
//       events: {
//         welcomeDinner: false,
//         weddingCeremony: false,
//         postWeddingBrunch: false,
//       },
//     },

//     connections: {
//       side: "Groom",
//       relationshipToCouple: "Friend",
//     },

//     specialRequirements: {
//       dietary: [],
//       accessibility: false,
//       preferredFood: ["Ofada Rice with Ayamase Sauce"],
//       notes:
//         "Unable to attend due to prior commitment, but sending well wishes and gift.",
//     },

//     attireSelections: [],

//     contributions: {
//       monetary: [
//         {
//           amount: 50000,
//           timestamp: "2023-04-05T10:30:15Z",
//           paymentMethod: "Bank Transfer",
//           purpose: "General",
//           onBehalfOfFamily: false,
//         },
//       ],
//       gifts: [],
//     },

//     additionalGuests: [],
//   },

//   // Groom's side family with accessibility needs
//   {
//     id: "guest-007",
//     name: "Emmanuel",
//     surname: "Nwachukwu",
//     email: "emmanuel.nwachukwu@example.com",
//     phone: "+2348001234567",

//     registeredById: null, // Self-registered
//     registrationTimestamp: "2023-03-24T14:35:20Z",
//     invitationSent: true,
//     lastUpdated: "2023-03-31T10:25:45Z",

//     eventParticipation: {
//       rsvpStatus: "Confirmed",
//       events: {
//         welcomeDinner: false,
//         weddingCeremony: true,
//         postWeddingBrunch: true,
//       },
//     },

//     connections: {
//       side: "Groom",
//       relationshipToCouple: "Grandparent",
//     },

//     specialRequirements: {
//       dietary: [],
//       accessibility: true,
//       preferredFood: ["Pounded Yam with Egusi Soup"],
//       notes:
//         "Grandfather of the groom, requires wheelchair access and seating near entrance.",
//     },

//     attireSelections: [
//       {
//         attireId: "c6e8f1d3-5a4b-4e2c-b6d9-87a4f1b9e3c2", // Groom's Side Aso-ebi (Men)
//         attireType: "Groom's Side Aso-ebi (Men)",
//         colorCode: "Blue & Silver",
//         ordered: true,
//         orderTimestamp: "2023-03-25T09:45:30Z",
//         orderAmount: 35000,
//         forEvent: "Wedding Ceremony",
//       },
//     ],

//     contributions: {
//       monetary: [],
//       gifts: [
//         {
//           item: "Traditional sculpture",
//           category: "Decor",
//           estimatedValue: 120000,
//           timestamp: "2023-04-12T15:30:20Z",
//           jointGift: false,
//         },
//       ],
//     },

//     additionalGuests: [
//       {
//         id: "plus-011",
//         name: "Victoria",
//         surname: "Nwachukwu",
//         relationship: "Spouse",
//         contactMethod: null,
//         contactValue: null,
//         preferredFood: ["Moin Moin"],
//         dietary: [],
//         accessibility: true,
//         attireSelected: true,
//         attireType: "Groom's Side Aso-ebi (Women)",
//         events: {
//           welcomeDinner: false,
//           weddingCeremony: true,
//           postWeddingBrunch: true,
//         },
//         notes: "Requires wheelchair access",
//       },
//     ],
//   },
// ];

// // Define attire categories
// const attireCategories = [
//   {
//     id: "a1f4d2b8-3c5e-47f2-b1d3-72a3f4b98d61",
//     name: "Bride's Side Aso-ebi (Men)",
//     description:
//       "Traditional matching outfits for men from the bride's family and friends.",
//   },
//   {
//     id: "b3d5f6a9-8c2e-4f3a-b9a1-57d8e2c3f5b7",
//     name: "Bride's Side Aso-ebi (Women)",
//     description:
//       "Traditional matching outfits for women from the bride's family and friends.",
//   },
//   {
//     id: "c6e8f1d3-5a4b-4e2c-b6d9-87a4f1b9e3c2",
//     name: "Groom's Side Aso-ebi (Men)",
//     description:
//       "Traditional matching outfits for men from the groom's family and friends.",
//   },
//   {
//     id: "d7a2c4f5-9b3e-4d8a-b5f1-62c7d9e4a8f3",
//     name: "Groom's Side Aso-ebi (Women)",
//     description:
//       "Traditional matching outfits for women from the groom's family and friends.",
//   },
//   {
//     id: "e9d1f2a3-4b5c-6d8e-b7f9-12a3c4e5d6f7",
//     name: "General Aso-ebi (Men)",
//     description:
//       "Aso-ebi available for guests who want to wear the wedding colors.",
//   },
//   {
//     id: "f1a3c5d7-8e9b-4f2d-b6c7-91a2d3e4f5b8",
//     name: "General Aso-ebi (Women)",
//     description: "Aso-ebi available for female guests in the wedding colors.",
//   },
//   {
//     id: "g2b4d6f8-9a3c-5e7d-b1f2-83a4d5e6f7b9",
//     name: "Bridesmaids' Dresses",
//     description:
//       "Matching dresses for the bridesmaids, usually in the wedding theme colors.",
//   },
//   {
//     id: "h3c5e7f9-1a2b-4d6d-b8f3-72a4d5e6f7c9",
//     name: "Groomsmen's Suits",
//     description:
//       "Coordinated suits for the groomsmen, often matching the groom's style.",
//   },
// ];

// // Define table types
// const tableTypes = [
//   {
//     name: "Head Table",
//     description: "Reserved for the couple, often with the wedding party.",
//   },
//   {
//     name: "VIP Table",
//     description: "For immediate family, close friends, or special guests.",
//   },
//   {
//     name: "Family Tables",
//     description: "For parents, siblings, and close relatives.",
//   },
//   {
//     name: "General Guest Tables",
//     description: "For friends, colleagues, and extended family.",
//   },
//   {
//     name: "Bridal Party Table",
//     description:
//       "For bridesmaids and groomsmen if not seated at the head table.",
//   },
//   {
//     name: "Children's Table",
//     description: "For younger guests with kid-friendly settings.",
//   },
//   {
//     name: "Vendor Table",
//     description: "For photographers, coordinators, and other event staff.",
//   },
//   {
//     name: "Reserved Tables",
//     description: "For specific groups like elderly guests or sponsors.",
//   },
// ];

// // Define configuration
// const config = {
//   prioritizeKeepingFamiliesTogether: true,
//   strictSideSeparation: false,
//   allowSplittingFamilies: true,
//   balanceTableSizes: true,
//   vipTableCapacity: 6,
//   accessibilityTableCapacity: 6,
//   standardTableCapacity: 8,
//   minTableCapacity: 4,
//   maxTableCapacity: 12,
//   capacityBuffer: 10,
//   sideSeparationPriority: 7,
//   rsvpPriority: 8,
//   foodPreferencePriority: 5,
//   attireMatchingPriority: 3,
// };

// Generate seating plan
// const seatingPlan = createSeatingPlan(
//   guestsData,
//   attireCategories,
//   tableTypes,
//   config
// );

// // Display results
// console.log("=== Wedding Seating Plan ===");
// console.log(`Total tables: ${seatingPlan.stats.totalTables}`);
// console.log(`Total guests: ${seatingPlan.stats.totalGuests}`);
// console.log(
//   `Average table size: ${seatingPlan.stats.averageTableSize.toFixed(1)} guests`
// );
// console.log("\nTables by type:");
// Object.entries(seatingPlan.stats.tablesByType).forEach(([type, count]) => {
//   console.log(`- ${type}: ${count} tables`);
// });

// // Display detailed table assignments
// console.log("\n=== Table Assignments ===");
// seatingPlan.seatingPlan.tables.forEach((table) => {
//   console.log(`\nTable: ${table.id} (${table.type})`);
//   console.log(`Capacity: ${table.guests.length}/${table.capacity}`);

//   if (table.guests.length > 0) {
//     console.log("Guests:");
//     table.guests.forEach((guestId) => {
//       const guest =
//         seatingPlan.guests.find((g) => g.id === guestId) ||
//         seatingPlan.guests
//           .flatMap((g) => g.additionalGuests)
//           .find((g) => g.id === guestId);

//       if (guest) {
//         console.log(
//           `- ${guest.name} (${guest.relationshipToCouple || "Guest"})`
//         );
//       } else {
//         console.log(`- Unknown guest: ${guestId}`);
//       }
//     });
//   } else {
//     console.log("No guests assigned");
//   }
// });

// // Display any unassigned groups
// if (
//   seatingPlan.seatingPlan.unassignedGroups &&
//   seatingPlan.seatingPlan.unassignedGroups.length > 0
// ) {
//   console.log("\n=== Unassigned Groups ===");
//   seatingPlan.seatingPlan.unassignedGroups.forEach((groupId) => {
//     console.log(`- Group ${groupId} could not be assigned`);
//   });
// }

// // Create a visual representation of the seating arrangement
// console.log("\n=== Visual Seating Chart ===");
// console.log("(ASCII representation of tables with guest names would go here)");

// // Additional analysis functions could be added here:
// // - printFamilyDistribution()
// // - printSideDistribution()
// // - checkFoodCompatibility()
// // - etc.

// Define attire categories
const attireCategories = [
    {
      id: "a1f4d2b8-3c5e-47f2-b1d3-72a3f4b98d61",
      name: "Bride's Side Aso-ebi (Men)",
      description: "Traditional matching outfits for men from the bride's family and friends."
    },
    {
      id: "b3d5f6a9-8c2e-4f3a-b9a1-57d8e2c3f5b7",
      name: "Bride's Side Aso-ebi (Women)",
      description: "Traditional matching outfits for women from the bride's family and friends."
    },
    {
      id: "c6e8f1d3-5a4b-4e2c-b6d9-87a4f1b9e3c2",
      name: "Groom's Side Aso-ebi (Men)",
      description: "Traditional matching outfits for men from the groom's family and friends."
    },
    {
      id: "d7a2c4f5-9b3e-4d8a-b5f1-62c7d9e4a8f3",
      name: "Groom's Side Aso-ebi (Women)",
      description: "Traditional matching outfits for women from the groom's family and friends."
    },
    {
      id: "e9d1f2a3-4b5c-6d8e-b7f9-12a3c4e5d6f7",
      name: "General Aso-ebi (Men)",
      description: "Aso-ebi available for guests who want to wear the wedding colors."
    },
    {
      id: "f1a3c5d7-8e9b-4f2d-b6c7-91a2d3e4f5b8",
      name: "General Aso-ebi (Women)",
      description: "Aso-ebi available for female guests in the wedding colors."
    },
    {
      id: "g2b4d6f8-9a3c-5e7d-b1f2-83a4d5e6f7b9",
      name: "Bridesmaids' Dresses",
      description: "Matching dresses for the bridesmaids, usually in the wedding theme colors."
    },
    {
      id: "h3c5e7f9-1a2b-4d6d-b8f3-72a4d5e6f7c9",
      name: "Groomsmen's Suits",
      description: "Coordinated suits for the groomsmen, often matching the groom's style."
    }
  ];
  
  // Define table types
  const tableTypes = [
    {
      name: "Head Table",
      description: "Reserved for the couple, often with the wedding party.",
    },
    {
      name: "VIP Table",
      description: "For immediate family, close friends, or special guests.",
    },
    {
      name: "Family Tables",
      description: "For parents, siblings, and close relatives.",
    },
    {
      name: "General Guest Tables",
      description: "For friends, colleagues, and extended family.",
    },
    {
      name: "Bridal Party Table",
      description: "For bridesmaids and groomsmen if not seated at the head table.",
    },
    {
      name: "Children's Table",
      description: "For younger guests with kid-friendly settings.",
    },
    {
      name: "Vendor Table",
      description: "For photographers, coordinators, and other event staff.",
    },
    {
      name: "Reserved Tables",
      description: "For specific groups like elderly guests or sponsors.",
    },
  ];
  
  // Configuration
  const config = {
    prioritizeKeepingFamiliesTogether: true,
    strictSideSeparation: false,
    allowSplittingFamilies: true,
    balanceTableSizes: true,
    vipTableCapacity: 6,
    accessibilityTableCapacity: 6,
    standardTableCapacity: 8,
    minTableCapacity: 4,
    maxTableCapacity: 12,
    capacityBuffer: 10,
    sideSeparationPriority: 7,
    rsvpPriority: 8,
    foodPreferencePriority: 5,
    attireMatchingPriority: 3
  };
  
  // Sample guest data (from your uploaded file)
  const guestsData = [
    {
      // Primary contact - Bride's family
      id: "guest-001",
      name: "Adebayo",
      surname: "Ogunlana",
      email: "adebayo.ogunlana@example.com",
      phone: "+2348012345678",
      
      // Registration metadata
      registeredById: null, // Self-registered
      registrationTimestamp: "2023-03-10T09:15:30Z",
      invitationSent: true,
      lastUpdated: "2023-03-15T14:22:10Z",
      
      // Event participation
      eventParticipation: {
        rsvpStatus: "Confirmed", // "Pending", "Confirmed", "Declined", "Maybe"
        events: {
          welcomeDinner: true,
          weddingCeremony: true,
          postWeddingBrunch: true
        }
      },
      
      // Group connections
      connections: {
        side: "Bride", // "Bride", "Groom", "Both", "General"
        relationshipToCouple: "Uncle", // Relationship to the bride/groom
      },
      
      // Special requirements
      specialRequirements: {
        dietary: [],
        accessibility: false,
        preferredFood: ["Jollof Rice"],
        notes: "Close uncle of the bride, coming from Lagos."
      },
      
      // Attire selections
      attireSelections: [
        {
          attireId: "a1f4d2b8-3c5e-47f2-b1d3-72a3f4b98d61", // Bride's Side Aso-ebi (Men)
          attireType: "Bride's Side Aso-ebi (Men)",
          colorCode: "Purple & Gold",
          ordered: true,
          orderTimestamp: "2023-03-11T10:30:45Z",
          orderAmount: 35000,
          forEvent: "Wedding Ceremony"
        }
      ],
      
      // Contributions
      contributions: {
        monetary: [
          {
            amount: 100000,
            timestamp: "2023-03-20T10:15:30Z",
            paymentMethod: "Bank Transfer",
            purpose: "General",
            onBehalfOfFamily: true
          }
        ],
        gifts: []
      },
      
      // Subguests - their +2 guests
      additionalGuests: [
        {
          id: "plus-001",
          name: "Folake",
          surname: "Ogunlana",
          relationship: "Spouse",
          contactMethod: "Email",
          contactValue: "folake.ogunlana@example.com",
          preferredFood: ["Vegetable Jollof Rice"],
          dietary: ["Vegetarian"],
          accessibility: false,
          attireSelected: true,
          attireType: "Bride's Side Aso-ebi (Women)",
          attireCategoryId: "b3d5f6a9-8c2e-4f3a-b9a1-57d8e2c3f5b7",
          events: {
            welcomeDinner: true,
            weddingCeremony: true,
            postWeddingBrunch: true
          },
          notes: null
        },
        {
          id: "plus-002",
          name: "Tunde",
          surname: "Ogunlana",
          relationship: "Child",
          contactMethod: "WhatsApp",
          contactValue: "+2348034567890",
          preferredFood: ["Fried Rice"],
          dietary: [],
          accessibility: false,
          attireSelected: true,
          attireType: "Bride's Side Aso-ebi (Men)",
          attireCategoryId: "a1f4d2b8-3c5e-47f2-b1d3-72a3f4b98d61",
          events: {
            welcomeDinner: true,
            weddingCeremony: true,
            postWeddingBrunch: false
          },
          notes: "Will be arriving late to the welcome dinner."
        },
        {
            id: "plus-015",
            name: "Demilade",
            surname: "Ogunlana",
            relationship: "Child",
            contactMethod: "WhatsApp",
            contactValue: "+2348034567890",
            preferredFood: ["Fried Rice"],
            dietary: [],
            accessibility: false,
            attireSelected: true,
            attireType: "Bride's Side Aso-ebi (Men)",
            attireCategoryId: "a1f4d2b8-3c5e-47f2-b1d3-72a3f4b98d61",
            events: {
              welcomeDinner: true,
              weddingCeremony: true,
              postWeddingBrunch: false
            },
            notes: "Will be arriving late to the welcome dinner."
          },
          {
            id: "plus-016",
            name: "Temi",
            surname: "Ogunlana",
            relationship: "Child",
            contactMethod: "WhatsApp",
            contactValue: "+2348034567890",
            preferredFood: ["Fried Rice"],
            dietary: [],
            accessibility: false,
            attireSelected: true,
            attireType: "Bride's Side Aso-ebi (Men)",
            attireCategoryId: "a1f4d2b8-3c5e-47f2-b1d3-72a3f4b98d61",
            events: {
              welcomeDinner: true,
              weddingCeremony: true,
              postWeddingBrunch: false
            },
            notes: "Will be arriving late to the welcome dinner."
          }
      ]
    },
    
    // Groom's side primary contact
    {
      id: "guest-002",
      name: "Chinedu",
      surname: "Eze",
      email: "chinedu.eze@example.com",
      phone: "+2348045678901",
      
      registeredById: null, // Self-registered
      registrationTimestamp: "2023-03-12T11:05:20Z",
      invitationSent: true,
      lastUpdated: "2023-03-16T09:30:15Z",
      
      eventParticipation: {
        rsvpStatus: "Confirmed",
        events: {
          welcomeDinner: true,
          weddingCeremony: true,
          postWeddingBrunch: true
        }
      },
      
      connections: {
        side: "Groom",
        relationshipToCouple: "Cousin",
      },
      
      specialRequirements: {
        dietary: [],
        accessibility: false,
        preferredFood: ["Pounded Yam with Egusi Soup"],
        notes: "Cousin of the groom, representing the extended Eze family."
      },
      
      attireSelections: [
        {
          attireId: "c6e8f1d3-5a4b-4e2c-b6d9-87a4f1b9e3c2", // Groom's Side Aso-ebi (Men)
          attireType: "Groom's Side Aso-ebi (Men)",
          colorCode: "Blue & Silver",
          ordered: true,
          orderTimestamp: "2023-03-13T15:45:30Z",
          orderAmount: 35000,
          forEvent: "Wedding Ceremony"
        }
      ],
      
      contributions: {
        monetary: [
          {
            amount: 200000,
            timestamp: "2023-03-25T14:30:00Z",
            paymentMethod: "Cash",
            purpose: "Event Sponsorship",
            onBehalfOfFamily: true,
            familyName: "Eze Family Association"
          }
        ],
        gifts: []
      },
      
      additionalGuests: [
        {
          id: "plus-003",
          name: "Ngozi",
          surname: "Eze",
          relationship: "Spouse",
          contactMethod: null,
          contactValue: null,
          preferredFood: ["Pounded Yam with Ogbono Soup"],
          dietary: ["No Seafood"],
          accessibility: false,
          attireSelected: true,
          attireType: "Groom's Side Aso-ebi (Women)",
          attireCategoryId: "d7a2c4f5-9b3e-4d8a-b5f1-62c7d9e4a8f3",
          events: {
            welcomeDinner: true,
            weddingCeremony: true,
            postWeddingBrunch: true
          },
          notes: null
        },
        {
          id: "plus-004",
          name: "Chioma",
          surname: "Eze",
          relationship: "Child",
          contactMethod: null,
          contactValue: null,
          preferredFood: ["Jollof Rice"],
          dietary: [],
          accessibility: false,
          attireSelected: true,
          attireType: "Groom's Side Aso-ebi (Women)",
          events: {
            welcomeDinner: false,
            weddingCeremony: true,
            postWeddingBrunch: false
          },
          notes: null
        },
        {
          id: "plus-005",
          name: "Emeka",
          surname: "Eze",
          relationship: "Child",
          contactMethod: null,
          contactValue: null,
          preferredFood: ["Jollof Rice"],
          dietary: [],
          accessibility: false,
          attireSelected: true,
          attireType: "Groom's Side Aso-ebi (Men)",
          attireCategoryId: "c6e8f1d3-5a4b-4e2c-b6d9-87a4f1b9e3c2",
          events: {
            welcomeDinner: false,
            weddingCeremony: true,
            postWeddingBrunch: false
          },
          notes: null
        }
      ]
    },
    
    // Friend of couple with +1
    {
      id: "guest-003",
      name: "Sarah",
      surname: "Johnson",
      email: "sarah.johnson@example.com",
      phone: "+2348056789012",
      
      registeredById: null, // Self-registered
      registrationTimestamp: "2023-03-14T16:20:35Z",
      invitationSent: true,
      lastUpdated: "2023-03-20T11:15:40Z",
      
      eventParticipation: {
        rsvpStatus: "Confirmed",
        events: {
          welcomeDinner: false,
          weddingCeremony: true,
          postWeddingBrunch: true
        }
      },
      
      connections: {
        side: "Both",
        relationshipToCouple: "Friend",
      },
      
      specialRequirements: {
        dietary: ["Gluten-Free"],
        accessibility: false,
        preferredFood: ["Ofada Rice with Ayamase Sauce"],
        notes: "College friend of both bride and groom."
      },
      
      attireSelections: [
        {
          attireId: "f1a3c5d7-8e9b-4f2d-b6c7-91a2d3e4f5b8", // General Aso-ebi (Women)
          attireType: "General Aso-ebi (Women)",
          colorCode: "Gold",
          ordered: true,
          orderTimestamp: "2023-03-16T09:10:25Z",
          orderAmount: 40000,
          forEvent: "Wedding Ceremony"
        }
      ],
      
      contributions: {
        monetary: [
          {
            amount: 50000,
            timestamp: "2023-04-02T13:45:50Z",
            paymentMethod: "Bank Transfer",
            purpose: "General",
            onBehalfOfFamily: false
          }
        ],
        gifts: [
          {
            item: "Art piece",
            category: "Decor",
            estimatedValue: 75000,
            timestamp: "2023-04-10T11:30:20Z",
            jointGift: false
          }
        ]
      },
      
      additionalGuests: [
        {
          id: "plus-006",
          name: "Mark",
          surname: "Taylor",
          relationship: "Friend",
          contactMethod: null,
          contactValue: null,
          preferredFood: ["Jollof Rice"],
          dietary: [],
          accessibility: false,
          attireSelected: false,
          attireType: null,
          attireCategoryId: null,
          events: {
            welcomeDinner: false,
            weddingCeremony: true,
            postWeddingBrunch: false
          },
          notes: null
        }
      ]
    },
    
    // Work colleagues coming together
    {
      id: "guest-004",
      name: "Daniel",
      surname: "Okafor",
      email: "daniel.okafor@example.com",
      phone: "+2348067890123",
      
      registeredById: null, // Self-registered
      registrationTimestamp: "2023-03-18T10:05:15Z",
      invitationSent: true,
      lastUpdated: "2023-03-22T14:30:25Z",
      
      eventParticipation: {
        rsvpStatus: "Confirmed",
        events: {
          welcomeDinner: false,
          weddingCeremony: true,
          postWeddingBrunch: false
        }
      },
      
      connections: {
        side: "Groom",
        relationshipToCouple: "Colleague",
      },
      
      specialRequirements: {
        dietary: [],
        accessibility: false,
        preferredFood: ["Amala with Ewedu Soup"],
        notes: "Work colleague of the groom."
      },
      
      attireSelections: [],
      
      contributions: {
        monetary: [
          {
            amount: 30000,
            timestamp: "2023-04-05T09:20:40Z",
            paymentMethod: "Mobile Transfer",
            purpose: "General",
            onBehalfOfFamily: false
          }
        ],
        gifts: []
      },
      
      additionalGuests: [
        {
          id: "plus-007",
          name: "Blessing",
          surname: "Adeyemi",
          relationship: "Colleague",
          contactMethod: "Email",
          contactValue: "blessing.adeyemi@example.com",
          preferredFood: ["Fried Rice"],
          dietary: [],
          accessibility: false,
          attireSelected: true,
          attireType: "Groom's Side Aso-ebi (Women)",
          events: {
            welcomeDinner: false,
            weddingCeremony: true,
            postWeddingBrunch: false
          },
          notes: "Organizing office gift."
        }
      ]
    },
    
    // Extended family member with multiple plus ones
    {
      id: "guest-005",
      name: "Joseph",
      surname: "Okoro",
      email: "joseph.okoro@example.com",
      phone: "+2348089012345",
      
      registeredById: null, // Self-registered
      registrationTimestamp: "2023-03-21T09:30:15Z",
      invitationSent: true,
      lastUpdated: "2023-03-25T16:40:20Z",
      
      eventParticipation: {
        rsvpStatus: "Confirmed",
        events: {
          welcomeDinner: true,
          weddingCeremony: true,
          postWeddingBrunch: true
        }
      },
      
      connections: {
        side: "Bride",
        relationshipToCouple: "Uncle",
      },
      
      specialRequirements: {
        dietary: [],
        accessibility: false,
        preferredFood: ["Amala with Ewedu and Gbegiri Soup"],
        notes: "Uncle of the bride, bringing family from Abuja."
      },
      
      attireSelections: [
        {
          attireId: "a1f4d2b8-3c5e-47f2-b1d3-72a3f4b98d61", // Bride's Side Aso-ebi (Men)
          attireType: "Bride's Side Aso-ebi (Men)",
          colorCode: "Purple & Gold",
          ordered: true,
          orderTimestamp: "2023-03-22T14:15:30Z",
          orderAmount: 35000,
          forEvent: "Wedding Ceremony"
        }
      ],
      
      contributions: {
        monetary: [
          {
            amount: 150000,
            timestamp: "2023-04-01T11:25:40Z",
            paymentMethod: "Bank Transfer",
            purpose: "General",
            onBehalfOfFamily: true,
            familyName: "Okoro Family"
          }
        ],
        gifts: []
      },
      
      additionalGuests: [
        {
          id: "plus-008",
          name: "Grace",
          surname: "Okoro",
          relationship: "Spouse",
          contactMethod: null,
          contactValue: null,
          preferredFood: ["Pounded Yam with Egusi Soup"],
          dietary: [],
          accessibility: false,
          attireSelected: true,
          attireType: "Bride's Side Aso-ebi (Women)",
          events: {
            welcomeDinner: true,
            weddingCeremony: true,
            postWeddingBrunch: true
          },
          notes: null
        },
        {
          id: "plus-009",
          name: "David",
          surname: "Okoro",
          relationship: "Child",
          contactMethod: null,
          contactValue: null,
          preferredFood: ["Jollof Rice"],
          dietary: [],
          accessibility: false,
          attireSelected: true,
          attireType: "Bride's Side Aso-ebi (Men)",
          events: {
            welcomeDinner: false,
            weddingCeremony: true,
            postWeddingBrunch: false
          },
          notes: null
        },
        {
          id: "plus-010",
          name: "Mary",
          surname: "Okoro",
          relationship: "Child",
          contactMethod: null,
          contactValue: null,
          preferredFood: ["Moin Moin"],
          dietary: ["No Nuts"],
          accessibility: false,
          attireSelected: true,
          attireType: "Bride's Side Aso-ebi (Women)",
          events: {
            welcomeDinner: false,
            weddingCeremony: true,
            postWeddingBrunch: false
          },
          notes: null
        }
      ]
    },
    
    // Declining guest
    {
      id: "guest-006",
      name: "Ibrahim",
      surname: "Musa",
      email: "ibrahim.musa@example.com",
      phone: "+2348090123456",
      
      registeredById: null, // Self-registered
      registrationTimestamp: "2023-03-23T11:20:40Z",
      invitationSent: true,
      lastUpdated: "2023-03-30T09:15:25Z",
      
      eventParticipation: {
        rsvpStatus: "Declined",
        events: {
          welcomeDinner: false,
          weddingCeremony: false,
          postWeddingBrunch: false
        }
      },
      
      connections: {
        side: "Groom",
        relationshipToCouple: "Friend",
      },
      
      specialRequirements: {
        dietary: [],
        accessibility: false,
        preferredFood: ["Ofada Rice with Ayamase Sauce"],
        notes: "Unable to attend due to prior commitment, but sending well wishes and gift."
      },
      
      attireSelections: [],
      
      contributions: {
        monetary: [
          {
            amount: 50000,
            timestamp: "2023-04-05T10:30:15Z",
            paymentMethod: "Bank Transfer",
            purpose: "General",
            onBehalfOfFamily: false
          }
        ],
        gifts: []
      },
      
      additionalGuests: []
    },
    
    // Groom's side family with accessibility needs
    {
      id: "guest-007",
      name: "Emmanuel",
      surname: "Nwachukwu",
      email: "emmanuel.nwachukwu@example.com",
      phone: "+2348001234567",
      
      registeredById: null, // Self-registered
      registrationTimestamp: "2023-03-24T14:35:20Z",
      invitationSent: true,
      lastUpdated: "2023-03-31T10:25:45Z",
      
      eventParticipation: {
        rsvpStatus: "Confirmed",
        events: {
          welcomeDinner: false,
          weddingCeremony: true,
          postWeddingBrunch: true
        }
      },
      
      connections: {
        side: "Groom",
        relationshipToCouple: "Grandparent",
      },
      
      specialRequirements: {
        dietary: [],
        accessibility: true,
        preferredFood: ["Pounded Yam with Egusi Soup"],
        notes: "Grandfather of the groom, requires wheelchair access and seating near entrance."
      },
      
      attireSelections: [
        {
          attireId: "c6e8f1d3-5a4b-4e2c-b6d9-87a4f1b9e3c2", // Groom's Side Aso-ebi (Men)
          attireType: "Groom's Side Aso-ebi (Men)",
          colorCode: "Blue & Silver",
          ordered: true,
          orderTimestamp: "2023-03-25T09:45:30Z",
          orderAmount: 35000,
          forEvent: "Wedding Ceremony"
        }
      ],
      
      contributions: {
        monetary: [],
        gifts: [
          {
            item: "Traditional sculpture",
            category: "Decor",
            estimatedValue: 120000,
            timestamp: "2023-04-12T15:30:20Z",
            jointGift: false
          }
        ]
      },
      
      additionalGuests: [
        {
          id: "plus-011",
          name: "Victoria",
          surname: "Nwachukwu",
          relationship: "Spouse",
          contactMethod: null,
          contactValue: null,
          preferredFood: ["Moin Moin"],
          dietary: [],
          accessibility: true,
          attireSelected: true,
          attireType: "Groom's Side Aso-ebi (Women)",
          events: {
            welcomeDinner: false,
            weddingCeremony: true,
            postWeddingBrunch: true
          },
          notes: "Requires wheelchair access"
        }
      ]
    },
    
    // Add bride and groom
    {
      id: "bride",
      name: "Amara",
      surname: "Okafor",
      email: "amara.okafor@example.com",
      phone: "+2348012345679",
      registeredById: null,
      registrationTimestamp: "2023-03-01T09:00:00Z",
      invitationSent: true,
      lastUpdated: "2023-03-01T09:00:00Z",
      eventParticipation: {
        rsvpStatus: "Confirmed",
        events: {
          welcomeDinner: true,
          weddingCeremony: true,
          postWeddingBrunch: true
        }
      },
      connections: {
        side: "Bride",
        relationshipToCouple: "Bride",
      },
      specialRequirements: {
        dietary: [],
        accessibility: false,
        preferredFood: [],
        notes: "The bride!"
      },
      attireSelections: [],
      contributions: {
        monetary: [],
        gifts: []
      },
      additionalGuests: []
    },
    {
      id: "groom",
      name: "Chijioke",
      surname: "Nnamdi",
      email: "chijioke.nnamdi@example.com",
      phone: "+2348012345680",
      registeredById: null,
      registrationTimestamp: "2023-03-01T09:00:00Z",
      invitationSent: true,
      lastUpdated: "2023-03-01T09:00:00Z",
      eventParticipation: {
        rsvpStatus: "Confirmed",
        events: {
          welcomeDinner: true,
          weddingCeremony: true,
          postWeddingBrunch: true
        }
      },
      connections: {
        side: "Groom",
        relationshipToCouple: "Groom",
      },
      specialRequirements: {
        dietary: [],
        accessibility: false,
        preferredFood: [],
        notes: "The groom!"
      },
      attireSelections: [],
      contributions: {
        monetary: [],
        gifts: []
      },
      additionalGuests: []
    },
    
    // Add wedding party members
    {
      id: "best-man",
      name: "Oluwaseun",
      surname: "Adeyemi",
      email: "oluwaseun.adeyemi@example.com",
      phone: "+2348012345681",
      registeredById: null,
      registrationTimestamp: "2023-03-02T10:00:00Z",
      invitationSent: true,
      lastUpdated: "2023-03-02T10:00:00Z",
      eventParticipation: {
        rsvpStatus: "Confirmed",
        events: {
          welcomeDinner: true,
          weddingCeremony: true,
          postWeddingBrunch: true
        }
      },
      connections: {
        side: "Groom",
        relationshipToCouple: "Best Man",
      },
      specialRequirements: {
        dietary: [],
        accessibility: false,
        preferredFood: [],
        notes: "Best Man"
      },
      attireSelections: [
        {
          attireId: "h3c5e7f9-1a2b-4d6d-b8f3-72a4d5e6f7c9",
          attireType: "Groomsmen's Suits",
          colorCode: "Black & Gold",
          ordered: true,
          orderTimestamp: "2023-03-05T14:30:00Z",
          orderAmount: 45000,
          forEvent: "Wedding Ceremony"
        }
      ],
      contributions: {
        monetary: [],
        gifts: []
      },
      additionalGuests: []
    },
    {
      id: "maid-of-honor",
      name: "Chidinma",
      surname: "Eze",
      email: "chidinma.eze@example.com",
      phone: "+2348012345682",
      registeredById: null,
      registrationTimestamp: "2023-03-02T11:00:00Z",
      invitationSent: true,
      lastUpdated: "2023-03-02T11:00:00Z",
      eventParticipation: {
        rsvpStatus: "Confirmed",
        events: {
          welcomeDinner: true,
          weddingCeremony: true,
          postWeddingBrunch: true
        }
      },
      connections: {
        side: "Bride",
        relationshipToCouple: "Maid of Honor",
      },
      specialRequirements: {
        dietary: [],
        accessibility: false,
        preferredFood: [],
        notes: "Maid of Honor"
      },
      attireSelections: [
        {
          attireId: "g2b4d6f8-9a3c-5e7d-b1f2-83a4d5e6f7b9",
          attireType: "Bridesmaids' Dresses",
          colorCode: "Purple & Gold",
          ordered: true,
          orderTimestamp: "2023-03-05T15:00:00Z",
          orderAmount: 50000,
          forEvent: "Wedding Ceremony"
        }
      ],
      contributions: {
        monetary: [],
        gifts: []
      },
      additionalGuests: []
    }
  ];

export {guestsData, attireCategories, tableTypes, config}