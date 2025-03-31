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
    attireMatchingPriority: 7
  };
  
  // Sample guest data (from your uploaded file)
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
  //         postWeddingBrunch: true
  //       }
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
  //       notes: "Close uncle of the bride, coming from Lagos."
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
  //         forEvent: "Wedding Ceremony"
  //       }
  //     ],
      
  //     // Contributions
  //     contributions: {
  //       monetary: [
  //         {
  //           amount: 100000,
  //           timestamp: "2023-03-20T10:15:30Z",
  //           paymentMethod: "Bank Transfer",
  //           purpose: "General",
  //           onBehalfOfFamily: true
  //         }
  //       ],
  //       gifts: []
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
  //           postWeddingBrunch: true
  //         },
  //         notes: null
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
  //           postWeddingBrunch: false
  //         },
  //         notes: "Will be arriving late to the welcome dinner."
  //       },
  //       {
  //           id: "plus-015",
  //           name: "Demilade",
  //           surname: "Ogunlana",
  //           relationship: "Child",
  //           contactMethod: "WhatsApp",
  //           contactValue: "+2348034567890",
  //           preferredFood: ["Fried Rice"],
  //           dietary: [],
  //           accessibility: false,
  //           attireSelected: true,
  //           attireType: "Bride's Side Aso-ebi (Men)",
  //           attireCategoryId: "a1f4d2b8-3c5e-47f2-b1d3-72a3f4b98d61",
  //           events: {
  //             welcomeDinner: true,
  //             weddingCeremony: true,
  //             postWeddingBrunch: false
  //           },
  //           notes: "Will be arriving late to the welcome dinner."
  //         },
  //         {
  //           id: "plus-016",
  //           name: "Temi",
  //           surname: "Ogunlana",
  //           relationship: "Child",
  //           contactMethod: "WhatsApp",
  //           contactValue: "+2348034567890",
  //           preferredFood: ["Fried Rice"],
  //           dietary: [],
  //           accessibility: false,
  //           attireSelected: true,
  //           attireType: "Bride's Side Aso-ebi (Men)",
  //           attireCategoryId: "a1f4d2b8-3c5e-47f2-b1d3-72a3f4b98d61",
  //           events: {
  //             welcomeDinner: true,
  //             weddingCeremony: true,
  //             postWeddingBrunch: false
  //           },
  //           notes: "Will be arriving late to the welcome dinner."
  //         }
  //     ]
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
  //         postWeddingBrunch: true
  //       }
  //     },
      
  //     connections: {
  //       side: "Groom",
  //       relationshipToCouple: "Cousin",
  //     },
      
  //     specialRequirements: {
  //       dietary: [],
  //       accessibility: false,
  //       preferredFood: ["Pounded Yam with Egusi Soup"],
  //       notes: "Cousin of the groom, representing the extended Eze family."
  //     },
      
  //     attireSelections: [
  //       {
  //         attireId: "c6e8f1d3-5a4b-4e2c-b6d9-87a4f1b9e3c2", // Groom's Side Aso-ebi (Men)
  //         attireType: "Groom's Side Aso-ebi (Men)",
  //         colorCode: "Blue & Silver",
  //         ordered: true,
  //         orderTimestamp: "2023-03-13T15:45:30Z",
  //         orderAmount: 35000,
  //         forEvent: "Wedding Ceremony"
  //       }
  //     ],
      
  //     contributions: {
  //       monetary: [
  //         {
  //           amount: 200000,
  //           timestamp: "2023-03-25T14:30:00Z",
  //           paymentMethod: "Cash",
  //           purpose: "Event Sponsorship",
  //           onBehalfOfFamily: true,
  //           familyName: "Eze Family Association"
  //         }
  //       ],
  //       gifts: []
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
  //           postWeddingBrunch: true
  //         },
  //         notes: null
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
  //           postWeddingBrunch: false
  //         },
  //         notes: null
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
  //           postWeddingBrunch: false
  //         },
  //         notes: null
  //       }
  //     ]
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
  //         postWeddingBrunch: true
  //       }
  //     },
      
  //     connections: {
  //       side: "Both",
  //       relationshipToCouple: "Friend",
  //     },
      
  //     specialRequirements: {
  //       dietary: ["Gluten-Free"],
  //       accessibility: false,
  //       preferredFood: ["Ofada Rice with Ayamase Sauce"],
  //       notes: "College friend of both bride and groom."
  //     },
      
  //     attireSelections: [
  //       {
  //         attireId: "f1a3c5d7-8e9b-4f2d-b6c7-91a2d3e4f5b8", // General Aso-ebi (Women)
  //         attireType: "General Aso-ebi (Women)",
  //         colorCode: "Gold",
  //         ordered: true,
  //         orderTimestamp: "2023-03-16T09:10:25Z",
  //         orderAmount: 40000,
  //         forEvent: "Wedding Ceremony"
  //       }
  //     ],
      
  //     contributions: {
  //       monetary: [
  //         {
  //           amount: 50000,
  //           timestamp: "2023-04-02T13:45:50Z",
  //           paymentMethod: "Bank Transfer",
  //           purpose: "General",
  //           onBehalfOfFamily: false
  //         }
  //       ],
  //       gifts: [
  //         {
  //           item: "Art piece",
  //           category: "Decor",
  //           estimatedValue: 75000,
  //           timestamp: "2023-04-10T11:30:20Z",
  //           jointGift: false
  //         }
  //       ]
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
  //           postWeddingBrunch: false
  //         },
  //         notes: null
  //       }
  //     ]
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
  //         postWeddingBrunch: false
  //       }
  //     },
      
  //     connections: {
  //       side: "Groom",
  //       relationshipToCouple: "Colleague",
  //     },
      
  //     specialRequirements: {
  //       dietary: [],
  //       accessibility: false,
  //       preferredFood: ["Amala with Ewedu Soup"],
  //       notes: "Work colleague of the groom."
  //     },
      
  //     attireSelections: [],
      
  //     contributions: {
  //       monetary: [
  //         {
  //           amount: 30000,
  //           timestamp: "2023-04-05T09:20:40Z",
  //           paymentMethod: "Mobile Transfer",
  //           purpose: "General",
  //           onBehalfOfFamily: false
  //         }
  //       ],
  //       gifts: []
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
  //           postWeddingBrunch: false
  //         },
  //         notes: "Organizing office gift."
  //       }
  //     ]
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
  //         postWeddingBrunch: true
  //       }
  //     },
      
  //     connections: {
  //       side: "Bride",
  //       relationshipToCouple: "Uncle",
  //     },
      
  //     specialRequirements: {
  //       dietary: [],
  //       accessibility: false,
  //       preferredFood: ["Amala with Ewedu and Gbegiri Soup"],
  //       notes: "Uncle of the bride, bringing family from Abuja."
  //     },
      
  //     attireSelections: [
  //       {
  //         attireId: "a1f4d2b8-3c5e-47f2-b1d3-72a3f4b98d61", // Bride's Side Aso-ebi (Men)
  //         attireType: "Bride's Side Aso-ebi (Men)",
  //         colorCode: "Purple & Gold",
  //         ordered: true,
  //         orderTimestamp: "2023-03-22T14:15:30Z",
  //         orderAmount: 35000,
  //         forEvent: "Wedding Ceremony"
  //       }
  //     ],
      
  //     contributions: {
  //       monetary: [
  //         {
  //           amount: 150000,
  //           timestamp: "2023-04-01T11:25:40Z",
  //           paymentMethod: "Bank Transfer",
  //           purpose: "General",
  //           onBehalfOfFamily: true,
  //           familyName: "Okoro Family"
  //         }
  //       ],
  //       gifts: []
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
  //           postWeddingBrunch: true
  //         },
  //         notes: null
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
  //           postWeddingBrunch: false
  //         },
  //         notes: null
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
  //           postWeddingBrunch: false
  //         },
  //         notes: null
  //       }
  //     ]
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
  //         postWeddingBrunch: false
  //       }
  //     },
      
  //     connections: {
  //       side: "Groom",
  //       relationshipToCouple: "Friend",
  //     },
      
  //     specialRequirements: {
  //       dietary: [],
  //       accessibility: false,
  //       preferredFood: ["Ofada Rice with Ayamase Sauce"],
  //       notes: "Unable to attend due to prior commitment, but sending well wishes and gift."
  //     },
      
  //     attireSelections: [],
      
  //     contributions: {
  //       monetary: [
  //         {
  //           amount: 50000,
  //           timestamp: "2023-04-05T10:30:15Z",
  //           paymentMethod: "Bank Transfer",
  //           purpose: "General",
  //           onBehalfOfFamily: false
  //         }
  //       ],
  //       gifts: []
  //     },
      
  //     additionalGuests: []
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
  //         postWeddingBrunch: true
  //       }
  //     },
      
  //     connections: {
  //       side: "Groom",
  //       relationshipToCouple: "Grandparent",
  //     },
      
  //     specialRequirements: {
  //       dietary: [],
  //       accessibility: true,
  //       preferredFood: ["Pounded Yam with Egusi Soup"],
  //       notes: "Grandfather of the groom, requires wheelchair access and seating near entrance."
  //     },
      
  //     attireSelections: [
  //       {
  //         attireId: "c6e8f1d3-5a4b-4e2c-b6d9-87a4f1b9e3c2", // Groom's Side Aso-ebi (Men)
  //         attireType: "Groom's Side Aso-ebi (Men)",
  //         colorCode: "Blue & Silver",
  //         ordered: true,
  //         orderTimestamp: "2023-03-25T09:45:30Z",
  //         orderAmount: 35000,
  //         forEvent: "Wedding Ceremony"
  //       }
  //     ],
      
  //     contributions: {
  //       monetary: [],
  //       gifts: [
  //         {
  //           item: "Traditional sculpture",
  //           category: "Decor",
  //           estimatedValue: 120000,
  //           timestamp: "2023-04-12T15:30:20Z",
  //           jointGift: false
  //         }
  //       ]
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
  //           postWeddingBrunch: true
  //         },
  //         notes: "Requires wheelchair access"
  //       }
  //     ]
  //   },
    
  //   // Add bride and groom
  //   {
  //     id: "bride",
  //     name: "Amara",
  //     surname: "Okafor",
  //     email: "amara.okafor@example.com",
  //     phone: "+2348012345679",
  //     registeredById: null,
  //     registrationTimestamp: "2023-03-01T09:00:00Z",
  //     invitationSent: true,
  //     lastUpdated: "2023-03-01T09:00:00Z",
  //     eventParticipation: {
  //       rsvpStatus: "Confirmed",
  //       events: {
  //         welcomeDinner: true,
  //         weddingCeremony: true,
  //         postWeddingBrunch: true
  //       }
  //     },
  //     connections: {
  //       side: "Bride",
  //       relationshipToCouple: "Bride",
  //     },
  //     specialRequirements: {
  //       dietary: [],
  //       accessibility: false,
  //       preferredFood: [],
  //       notes: "The bride!"
  //     },
  //     attireSelections: [],
  //     contributions: {
  //       monetary: [],
  //       gifts: []
  //     },
  //     additionalGuests: []
  //   },
  //   {
  //     id: "groom",
  //     name: "Chijioke",
  //     surname: "Nnamdi",
  //     email: "chijioke.nnamdi@example.com",
  //     phone: "+2348012345680",
  //     registeredById: null,
  //     registrationTimestamp: "2023-03-01T09:00:00Z",
  //     invitationSent: true,
  //     lastUpdated: "2023-03-01T09:00:00Z",
  //     eventParticipation: {
  //       rsvpStatus: "Confirmed",
  //       events: {
  //         welcomeDinner: true,
  //         weddingCeremony: true,
  //         postWeddingBrunch: true
  //       }
  //     },
  //     connections: {
  //       side: "Groom",
  //       relationshipToCouple: "Groom",
  //     },
  //     specialRequirements: {
  //       dietary: [],
  //       accessibility: false,
  //       preferredFood: [],
  //       notes: "The groom!"
  //     },
  //     attireSelections: [],
  //     contributions: {
  //       monetary: [],
  //       gifts: []
  //     },
  //     additionalGuests: []
  //   },
    
  //   // Add wedding party members
  //   {
  //     id: "best-man",
  //     name: "Oluwaseun",
  //     surname: "Adeyemi",
  //     email: "oluwaseun.adeyemi@example.com",
  //     phone: "+2348012345681",
  //     registeredById: null,
  //     registrationTimestamp: "2023-03-02T10:00:00Z",
  //     invitationSent: true,
  //     lastUpdated: "2023-03-02T10:00:00Z",
  //     eventParticipation: {
  //       rsvpStatus: "Confirmed",
  //       events: {
  //         welcomeDinner: true,
  //         weddingCeremony: true,
  //         postWeddingBrunch: true
  //       }
  //     },
  //     connections: {
  //       side: "Groom",
  //       relationshipToCouple: "Best Man",
  //     },
  //     specialRequirements: {
  //       dietary: [],
  //       accessibility: false,
  //       preferredFood: [],
  //       notes: "Best Man"
  //     },
  //     attireSelections: [
  //       {
  //         attireId: "h3c5e7f9-1a2b-4d6d-b8f3-72a4d5e6f7c9",
  //         attireType: "Groomsmen's Suits",
  //         colorCode: "Black & Gold",
  //         ordered: true,
  //         orderTimestamp: "2023-03-05T14:30:00Z",
  //         orderAmount: 45000,
  //         forEvent: "Wedding Ceremony"
  //       }
  //     ],
  //     contributions: {
  //       monetary: [],
  //       gifts: []
  //     },
  //     additionalGuests: []
  //   },
  //   {
  //     id: "maid-of-honor",
  //     name: "Chidinma",
  //     surname: "Eze",
  //     email: "chidinma.eze@example.com",
  //     phone: "+2348012345682",
  //     registeredById: null,
  //     registrationTimestamp: "2023-03-02T11:00:00Z",
  //     invitationSent: true,
  //     lastUpdated: "2023-03-02T11:00:00Z",
  //     eventParticipation: {
  //       rsvpStatus: "Confirmed",
  //       events: {
  //         welcomeDinner: true,
  //         weddingCeremony: true,
  //         postWeddingBrunch: true
  //       }
  //     },
  //     connections: {
  //       side: "Bride",
  //       relationshipToCouple: "Maid of Honor",
  //     },
  //     specialRequirements: {
  //       dietary: [],
  //       accessibility: false,
  //       preferredFood: [],
  //       notes: "Maid of Honor"
  //     },
  //     attireSelections: [
  //       {
  //         attireId: "g2b4d6f8-9a3c-5e7d-b1f2-83a4d5e6f7b9",
  //         attireType: "Bridesmaids' Dresses",
  //         colorCode: "Purple & Gold",
  //         ordered: true,
  //         orderTimestamp: "2023-03-05T15:00:00Z",
  //         orderAmount: 50000,
  //         forEvent: "Wedding Ceremony"
  //       }
  //     ],
  //     contributions: {
  //       monetary: [],
  //       gifts: []
  //     },
  //     additionalGuests: []
  //   }
  // ];

  const guestsData = [
    // WEDDING PARTY
    // -------------
    
    // Bride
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
        preferredFood: ["Jollof Rice", "Pounded Yam"],
        notes: "The bride!"
      },
      
      attireSelections: [
        {
          attireId: "bride-001",
          attireType: "Bridal Gown",
          colorCode: "White & Gold",
          ordered: true,
          orderTimestamp: "2023-02-01T10:00:00Z",
          orderAmount: 500000,
          forEvent: "Wedding Ceremony"
        }
      ],
      
      contributions: {
        monetary: [],
        gifts: []
      },
      
      additionalGuests: []
    },
    
    // Groom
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
        preferredFood: ["Pounded Yam", "Egusi Soup"],
        notes: "The groom!"
      },
      
      attireSelections: [
        {
          attireId: "groom-001",
          attireType: "Groom's Attire",
          colorCode: "Black & Gold",
          ordered: true,
          orderTimestamp: "2023-02-01T10:00:00Z",
          orderAmount: 300000,
          forEvent: "Wedding Ceremony"
        }
      ],
      
      contributions: {
        monetary: [],
        gifts: []
      },
      
      additionalGuests: []
    },
    
    // Best Man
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
        preferredFood: ["Jollof Rice"],
        notes: "Best Man - childhood friend of groom"
      },
      
      attireSelections: [
        {
          attireId: "groomsmen-001",
          attireType: "Groomsmen's Suits",
          colorCode: "Black & Gold",
          ordered: true,
          orderTimestamp: "2023-03-05T14:30:00Z",
          orderAmount: 45000,
          forEvent: "Wedding Ceremony"
        }
      ],
      
      contributions: {
        monetary: [
          {
            amount: 80000,
            timestamp: "2023-04-01T09:15:30Z",
            paymentMethod: "Bank Transfer",
            purpose: "Bachelor Party",
            onBehalfOfFamily: false
          }
        ],
        gifts: []
      },
      
      additionalGuests: [
        {
          id: "plus-best-man",
          name: "Abike",
          surname: "Johnson",
          relationship: "Partner",
          contactMethod: "Email",
          contactValue: "abike.johnson@example.com",
          preferredFood: ["Fried Rice"],
          dietary: [],
          accessibility: false,
          attireSelected: true,
          attireType: "Guest Attire (Women)",
          attireCategoryId: "guest-women-001",
          events: {
            welcomeDinner: true,
            weddingCeremony: true,
            postWeddingBrunch: true
          },
          notes: null
        }
      ]
    },
    
    // Maid of Honor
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
        dietary: ["No Seafood"],
        accessibility: false,
        preferredFood: ["Pounded Yam", "Vegetable Soup"],
        notes: "Maid of Honor - university roommate of bride"
      },
      
      attireSelections: [
        {
          attireId: "bridesmaids-001",
          attireType: "Bridesmaids' Dresses",
          colorCode: "Purple & Gold",
          ordered: true,
          orderTimestamp: "2023-03-05T15:00:00Z",
          orderAmount: 50000,
          forEvent: "Wedding Ceremony"
        }
      ],
      
      contributions: {
        monetary: [
          {
            amount: 75000,
            timestamp: "2023-04-02T14:20:10Z",
            paymentMethod: "Bank Transfer",
            purpose: "Bridal Shower",
            onBehalfOfFamily: false
          }
        ],
        gifts: []
      },
      
      additionalGuests: []
    },
    
    // Groomsman 1
    {
      id: "groomsman-1",
      name: "Emeka",
      surname: "Okonkwo",
      email: "emeka.okonkwo@example.com",
      phone: "+2348023456789",
      
      registeredById: null,
      registrationTimestamp: "2023-03-05T09:15:30Z",
      invitationSent: true,
      lastUpdated: "2023-03-10T14:20:15Z",
      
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
        relationshipToCouple: "Groomsman",
      },
      
      specialRequirements: {
        dietary: [],
        accessibility: false,
        preferredFood: ["Jollof Rice", "Moin Moin"],
        notes: "College friend of groom"
      },
      
      attireSelections: [
        {
          attireId: "groomsmen-001",
          attireType: "Groomsmen's Suits",
          colorCode: "Black & Gold",
          ordered: true,
          orderTimestamp: "2023-03-08T10:30:45Z",
          orderAmount: 45000,
          forEvent: "Wedding Ceremony"
        }
      ],
      
      contributions: {
        monetary: [
          {
            amount: 50000,
            timestamp: "2023-04-05T16:45:20Z",
            paymentMethod: "Bank Transfer",
            purpose: "Bachelor Party",
            onBehalfOfFamily: false
          }
        ],
        gifts: []
      },
      
      additionalGuests: [
        {
          id: "plus-groomsman-1",
          name: "Ifeoma",
          surname: "Nwosu",
          relationship: "Partner",
          contactMethod: "WhatsApp",
          contactValue: "+2348034567890",
          preferredFood: ["Fried Rice"],
          dietary: ["Vegetarian"],
          accessibility: false,
          attireSelected: true,
          attireType: "Guest Attire (Women)",
          attireCategoryId: "guest-women-001",
          events: {
            welcomeDinner: true,
            weddingCeremony: true,
            postWeddingBrunch: true
          },
          notes: null
        }
      ]
    },
    
    // Groomsman 2
    {
      id: "groomsman-2",
      name: "Tunde",
      surname: "Bakare",
      email: "tunde.bakare@example.com",
      phone: "+2348034567890",
      
      registeredById: null,
      registrationTimestamp: "2023-03-05T10:25:40Z",
      invitationSent: true,
      lastUpdated: "2023-03-10T15:30:25Z",
      
      eventParticipation: {
        rsvpStatus: "Confirmed",
        events: {
          welcomeDinner: true,
          weddingCeremony: true,
          postWeddingBrunch: false
        }
      },
      
      connections: {
        side: "Groom",
        relationshipToCouple: "Groomsman",
      },
      
      specialRequirements: {
        dietary: [],
        accessibility: false,
        preferredFood: ["Amala", "Ewedu Soup"],
        notes: "Work colleague of groom"
      },
      
      attireSelections: [
        {
          attireId: "groomsmen-001",
          attireType: "Groomsmen's Suits",
          colorCode: "Black & Gold",
          ordered: true,
          orderTimestamp: "2023-03-08T11:45:30Z",
          orderAmount: 45000,
          forEvent: "Wedding Ceremony"
        }
      ],
      
      contributions: {
        monetary: [
          {
            amount: 40000,
            timestamp: "2023-04-06T09:30:15Z",
            paymentMethod: "Mobile Transfer",
            purpose: "Bachelor Party",
            onBehalfOfFamily: false
          }
        ],
        gifts: []
      },
      
      additionalGuests: []
    },
    
    // Bridesmaid 1
    {
      id: "bridesmaid-1",
      name: "Funke",
      surname: "Adebayo",
      email: "funke.adebayo@example.com",
      phone: "+2348045678901",
      
      registeredById: null,
      registrationTimestamp: "2023-03-05T11:35:50Z",
      invitationSent: true,
      lastUpdated: "2023-03-10T16:40:35Z",
      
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
        relationshipToCouple: "Bridesmaid",
      },
      
      specialRequirements: {
        dietary: ["No Dairy"],
        accessibility: false,
        preferredFood: ["Jollof Rice", "Plantain"],
        notes: "Childhood friend of bride"
      },
      
      attireSelections: [
        {
          attireId: "bridesmaids-001",
          attireType: "Bridesmaids' Dresses",
          colorCode: "Purple & Gold",
          ordered: true,
          orderTimestamp: "2023-03-08T13:15:25Z",
          orderAmount: 50000,
          forEvent: "Wedding Ceremony"
        }
      ],
      
      contributions: {
        monetary: [
          {
            amount: 45000,
            timestamp: "2023-04-07T14:20:30Z",
            paymentMethod: "Bank Transfer",
            purpose: "Bridal Shower",
            onBehalfOfFamily: false
          }
        ],
        gifts: []
      },
      
      additionalGuests: [
        {
          id: "plus-bridesmaid-1",
          name: "Kayode",
          surname: "Johnson",
          relationship: "Partner",
          contactMethod: "Email",
          contactValue: "kayode.johnson@example.com",
          preferredFood: ["Jollof Rice"],
          dietary: [],
          accessibility: false,
          attireSelected: true,
          attireType: "Guest Attire (Men)",
          attireCategoryId: "guest-men-001",
          events: {
            welcomeDinner: false,
            weddingCeremony: true,
            postWeddingBrunch: false
          },
          notes: null
        }
      ]
    },
    
    // Bridesmaid 2
    {
      id: "bridesmaid-2",
      name: "Ngozi",
      surname: "Onyeka",
      email: "ngozi.onyeka@example.com",
      phone: "+2348056789012",
      
      registeredById: null,
      registrationTimestamp: "2023-03-05T12:45:30Z",
      invitationSent: true,
      lastUpdated: "2023-03-10T17:50:45Z",
      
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
        relationshipToCouple: "Bridesmaid",
      },
      
      specialRequirements: {
        dietary: [],
        accessibility: false,
        preferredFood: ["Pounded Yam", "Egusi Soup"],
        notes: "University friend of bride"
      },
      
      attireSelections: [
        {
          attireId: "bridesmaids-001",
          attireType: "Bridesmaids' Dresses",
          colorCode: "Purple & Gold",
          ordered: true,
          orderTimestamp: "2023-03-08T14:35:15Z",
          orderAmount: 50000,
          forEvent: "Wedding Ceremony"
        }
      ],
      
      contributions: {
        monetary: [
          {
            amount: 50000,
            timestamp: "2023-04-08T11:25:40Z",
            paymentMethod: "Bank Transfer",
            purpose: "Bridal Shower",
            onBehalfOfFamily: false
          }
        ],
        gifts: []
      },
      
      additionalGuests: []
    },
    
    // BRIDE'S FAMILY (MULTIPLE FAMILY GROUPS)
    // ---------------------------------------
    
    // Bride's Parents
    {
      id: "bride-father",
      name: "Chidi",
      surname: "Okafor",
      email: "chidi.okafor@example.com",
      phone: "+2348067890123",
      
      registeredById: null,
      registrationTimestamp: "2023-03-03T09:15:30Z",
      invitationSent: true,
      lastUpdated: "2023-03-08T14:30:45Z",
      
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
        relationshipToCouple: "Parent",
      },
      
      specialRequirements: {
        dietary: [],
        accessibility: false,
        preferredFood: ["Pounded Yam", "Egusi Soup"],
        notes: "Father of the bride"
      },
      
      attireSelections: [
        {
          attireId: "bride-parent-001",
          attireType: "Bride's Side Aso-ebi (Men)",
          colorCode: "Purple & Gold",
          ordered: true,
          orderTimestamp: "2023-03-10T10:15:30Z",
          orderAmount: 45000,
          forEvent: "Wedding Ceremony"
        }
      ],
      
      contributions: {
        monetary: [
          {
            amount: 2000000,
            timestamp: "2023-03-15T11:25:40Z",
            paymentMethod: "Bank Transfer",
            purpose: "Wedding Expenses",
            onBehalfOfFamily: true,
            familyName: "Okafor Family"
          }
        ],
        gifts: []
      },
      
      additionalGuests: [
        {
          id: "bride-mother",
          name: "Nneka",
          surname: "Okafor",
          relationship: "Spouse",
          contactMethod: "Phone",
          contactValue: "+2348078901234",
          preferredFood: ["Jollof Rice", "Moin Moin"],
          dietary: [],
          accessibility: false,
          attireSelected: true,
          attireType: "Bride's Side Aso-ebi (Women)",
          attireCategoryId: "bride-parent-002",
          events: {
            welcomeDinner: true,
            weddingCeremony: true,
            postWeddingBrunch: true
          },
          notes: "Mother of the bride"
        }
      ]
    },
    
    // Bride's Siblings - Family Group 1
    {
      id: "bride-brother",
      name: "Ikenna",
      surname: "Okafor",
      email: "ikenna.okafor@example.com",
      phone: "+2348089012345",
      
      registeredById: null,
      registrationTimestamp: "2023-03-04T10:30:45Z",
      invitationSent: true,
      lastUpdated: "2023-03-09T15:40:55Z",
      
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
        relationshipToCouple: "Sibling",
      },
      
      specialRequirements: {
        dietary: [],
        accessibility: false,
        preferredFood: ["Jollof Rice", "Chicken"],
        notes: "Brother of the bride"
      },
      
      attireSelections: [
        {
          attireId: "bride-side-men-001",
          attireType: "Bride's Side Aso-ebi (Men)",
          colorCode: "Purple & Gold",
          ordered: true,
          orderTimestamp: "2023-03-11T09:25:35Z",
          orderAmount: 35000,
          forEvent: "Wedding Ceremony"
        }
      ],
      
      contributions: {
        monetary: [
          {
            amount: 100000,
            timestamp: "2023-03-20T13:45:50Z",
            paymentMethod: "Bank Transfer",
            purpose: "Wedding Expenses",
            onBehalfOfFamily: false
          }
        ],
        gifts: []
      },
      
      additionalGuests: [
        {
          id: "bride-brother-wife",
          name: "Adaora",
          surname: "Okafor",
          relationship: "In-law",
          contactMethod: "Email",
          contactValue: "adaora.okafor@example.com",
          preferredFood: ["Pounded Yam", "Vegetable Soup"],
          dietary: [],
          accessibility: false,
          attireSelected: true,
          attireType: "Bride's Side Aso-ebi (Women)",
          attireCategoryId: "bride-side-women-001",
          events: {
            welcomeDinner: true,
            weddingCeremony: true,
            postWeddingBrunch: true
          },
          notes: "Sister-in-law of the bride"
        },
        {
          id: "bride-brother-child",
          name: "Obinna",
          surname: "Okafor",
          relationship: "Nephew",
          contactMethod: null,
          contactValue: null,
          preferredFood: ["Jollof Rice"],
          dietary: [],
          accessibility: false,
          attireSelected: true,
          attireType: "Children's Attire",
          attireCategoryId: "children-001",
          events: {
            welcomeDinner: false,
            weddingCeremony: true,
            postWeddingBrunch: false
          },
          notes: "Bride's nephew, age 8"
        }
      ]
    },
    
    // Bride's Sister - Family Group 1 continued
    {
      id: "bride-sister",
      name: "Chioma",
      surname: "Okafor",
      email: "chioma.okafor@example.com",
      phone: "+2348090123456",
      
      registeredById: null,
      registrationTimestamp: "2023-03-04T11:45:55Z",
      invitationSent: true,
      lastUpdated: "2023-03-09T16:55:30Z",
      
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
        relationshipToCouple: "Sibling",
      },
      
      specialRequirements: {
        dietary: ["No Seafood"],
        accessibility: false,
        preferredFood: ["Jollof Rice", "Plantain"],
        notes: "Sister of the bride"
      },
      
      attireSelections: [
        {
          attireId: "bride-side-women-001",
          attireType: "Bride's Side Aso-ebi (Women)",
          colorCode: "Purple & Gold",
          ordered: true,
          orderTimestamp: "2023-03-11T10:35:45Z",
          orderAmount: 40000,
          forEvent: "Wedding Ceremony"
        }
      ],
      
      contributions: {
        monetary: [
          {
            amount: 80000,
            timestamp: "2023-03-21T14:55:30Z",
            paymentMethod: "Bank Transfer",
            purpose: "Wedding Expenses",
            onBehalfOfFamily: false
          }
        ],
        gifts: [
          {
            item: "Traditional artwork",
            category: "Decor",
            estimatedValue: 50000,
            timestamp: "2023-04-15T09:15:30Z",
            jointGift: false
          }
        ]
      },
      
      additionalGuests: []
    },
    
    // Bride's Uncle's Family - Family Group 2
    {
      id: "bride-uncle-1",
      name: "Adebayo",
      surname: "Ogunlana",
      email: "adebayo.ogunlana@example.com",
      phone: "+2348012345678",
      
      registeredById: null,
      registrationTimestamp: "2023-03-10T09:15:30Z",
      invitationSent: true,
      lastUpdated: "2023-03-15T14:22:10Z",
      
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
        preferredFood: ["Jollof Rice"],
        notes: "Uncle of the bride, coming from Lagos."
      },
      
      attireSelections: [
        {
          attireId: "bride-side-men-001",
          attireType: "Bride's Side Aso-ebi (Men)",
          colorCode: "Purple & Gold",
          ordered: true,
          orderTimestamp: "2023-03-11T10:30:45Z",
          orderAmount: 35000,
          forEvent: "Wedding Ceremony"
        }
      ],
      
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
      
      additionalGuests: [
        {
          id: "bride-aunt-1",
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
          attireCategoryId: "bride-side-women-001",
          events: {
            welcomeDinner: true,
            weddingCeremony: true,
            postWeddingBrunch: true
          },
          notes: null
        },
        {
          id: "bride-cousin-1",
          name: "Tunde",
          surname: "Ogunlana",
          relationship: "Cousin",
          contactMethod: "WhatsApp",
          contactValue: "+2348034567890",
          preferredFood: ["Fried Rice"],
          dietary: [],
          accessibility: false,
          attireSelected: true,
          attireType: "Bride's Side Aso-ebi (Men)",
          attireCategoryId: "bride-side-men-001",
          events: {
            welcomeDinner: true,
            weddingCeremony: true,
            postWeddingBrunch: false
          },
          notes: "Cousin of the bride"
        },
        {
          id: "bride-cousin-2",
          name: "Demilade",
          surname: "Ogunlana",
          relationship: "Cousin",
          contactMethod: "WhatsApp",
          contactValue: "+2348034567891",
          preferredFood: ["Fried Rice"],
          dietary: [],
          accessibility: false,
          attireSelected: true,
          attireType: "Bride's Side Aso-ebi (Men)",
          attireCategoryId: "bride-side-men-001",
          events: {
            welcomeDinner: true,
            weddingCeremony: true,
            postWeddingBrunch: false
          },
          notes: "Cousin of the bride"
        }
      ]
    },
    
    // Bride's 2nd Uncle's Family - Family Group 3
    {
      id: "bride-uncle-2",
      name: "Joseph",
      surname: "Okoro",
      email: "joseph.okoro@example.com",
      phone: "+2348089012345",
      
      registeredById: null,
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
          attireId: "bride-side-men-001",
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
          id: "bride-aunt-2",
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
          id: "bride-cousin-3",
          name: "David",
          surname: "Okoro",
          relationship: "Cousin",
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
          id: "bride-cousin-4",
          name: "Mary",
          surname: "Okoro",
          relationship: "Cousin",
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
    
    // GROOM'S FAMILY (MULTIPLE FAMILY GROUPS)
    // ---------------------------------------
    
    // Groom's Parents
    {
      id: "groom-father",
      name: "Emeka",
      surname: "Nnamdi",
      email: "emeka.nnamdi@example.com",
      phone: "+2348000123456",
      
      registeredById: null,
      registrationTimestamp: "2023-03-03T10:25:45Z",
      invitationSent: true,
      lastUpdated: "2023-03-08T15:35:55Z",
      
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
        relationshipToCouple: "Parent",
      },
      
      specialRequirements: {
        dietary: [],
        accessibility: false,
        preferredFood: ["Pounded Yam", "Egusi Soup"],
        notes: "Father of the groom"
      },
      
      attireSelections: [
        {
          attireId: "groom-parent-001",
          attireType: "Groom's Side Aso-ebi (Men)",
          colorCode: "Blue & Silver",
          ordered: true,
          orderTimestamp: "2023-03-10T11:25:40Z",
          orderAmount: 45000,
          forEvent: "Wedding Ceremony"
        }
      ],
      
      contributions: {
        monetary: [
          {
            amount: 2000000,
            timestamp: "2023-03-15T12:35:50Z",
            paymentMethod: "Bank Transfer",
            purpose: "Wedding Expenses",
            onBehalfOfFamily: true,
            familyName: "Nnamdi Family"
          }
        ],
        gifts: []
      },
      
      additionalGuests: [
        {
          id: "groom-mother",
          name: "Oluchi",
          surname: "Nnamdi",
          relationship: "Spouse",
          contactMethod: "Phone",
          contactValue: "+2348000234567",
          preferredFood: ["Jollof Rice", "Chicken"],
          dietary: [],
          accessibility: false,
          attireSelected: true,
          attireType: "Groom's Side Aso-ebi (Women)",
          attireCategoryId: "groom-parent-002",
          events: {
            welcomeDinner: true,
            weddingCeremony: true,
            postWeddingBrunch: true
          },
          notes: "Mother of the groom"
        }
      ]
    },
    
    // Groom's Grandparents - Family Group 4 (with accessibility needs)
    {
      id: "groom-grandfather",
      name: "Emmanuel",
      surname: "Nwachukwu",
      email: "emmanuel.nwachukwu@example.com",
      phone: "+2348001234567",
      
      registeredById: null,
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
          attireId: "groom-side-men-001",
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
          id: "groom-grandmother",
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
    
    // Groom's Cousin's Family - Family Group 5
    {
      id: "groom-cousin-primary",
      name: "Chinedu",
      surname: "Eze",
      email: "chinedu.eze@example.com",
      phone: "+2348045678901",
      
      registeredById: null,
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
          attireId: "groom-side-men-001",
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
          id: "groom-cousin-spouse",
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
          attireCategoryId: "groom-side-women-001",
          events: {
            welcomeDinner: true,
            weddingCeremony: true,
            postWeddingBrunch: true
          },
          notes: null
        },
        {
          id: "groom-cousin-child-1",
          name: "Chioma",
          surname: "Eze",
          relationship: "Extended Family",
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
          id: "groom-cousin-child-2",
          name: "Emeka",
          surname: "Eze",
          relationship: "Extended Family",
          contactMethod: null,
          contactValue: null,
          preferredFood: ["Jollof Rice"],
          dietary: [],
          accessibility: false,
          attireSelected: true,
          attireType: "Groom's Side Aso-ebi (Men)",
          attireCategoryId: "groom-side-men-001",
          events: {
            welcomeDinner: false,
            weddingCeremony: true,
            postWeddingBrunch: false
          },
          notes: null
        }
      ]
    },
    
    // FRIENDS & COLLEAGUES (VARIOUS ATTIRE GROUPINGS)
    // ----------------------------------------------
    
    // Friend of Couple - General Attire Group 1
    {
      id: "friend-1",
      name: "Sarah",
      surname: "Johnson",
      email: "sarah.johnson@example.com",
      phone: "+2348056789012",
      
      registeredById: null,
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
          attireId: "general-women-001",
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
          id: "friend-1-plus",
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
    
    // Friend of Couple - General Attire Group 1 (continued)
    {
      id: "friend-2",
      name: "Michael",
      surname: "Olawale",
      email: "michael.olawale@example.com",
      phone: "+2348067890123",
      
      registeredById: null,
      registrationTimestamp: "2023-03-15T14:25:40Z",
      invitationSent: true,
      lastUpdated: "2023-03-21T10:35:50Z",
      
      eventParticipation: {
        rsvpStatus: "Confirmed",
        events: {
          welcomeDinner: false,
          weddingCeremony: true,
          postWeddingBrunch: false
        }
      },
      
      connections: {
        side: "Both",
        relationshipToCouple: "Friend",
      },
      
      specialRequirements: {
        dietary: [],
        accessibility: false,
        preferredFood: ["Jollof Rice", "Plantain"],
        notes: "University friend of both bride and groom."
      },
      
      attireSelections: [
        {
          attireId: "general-men-001",
          attireType: "General Aso-ebi (Men)",
          colorCode: "Gold",
          ordered: true,
          orderTimestamp: "2023-03-17T10:20:35Z",
          orderAmount: 35000,
          forEvent: "Wedding Ceremony"
        }
      ],
      
      contributions: {
        monetary: [
          {
            amount: 40000,
            timestamp: "2023-04-03T15:35:25Z",
            paymentMethod: "Mobile Transfer",
            purpose: "General",
            onBehalfOfFamily: false
          }
        ],
        gifts: []
      },
      
      additionalGuests: [
        {
          id: "friend-2-plus",
          name: "Amina",
          surname: "Olawale",
          relationship: "Spouse",
          contactMethod: "Email",
          contactValue: "amina.olawale@example.com",
          preferredFood: ["Fried Rice", "Moin Moin"],
          dietary: [],
          accessibility: false,
          attireSelected: true,
          attireType: "General Aso-ebi (Women)",
          attireCategoryId: "general-women-001",
          events: {
            welcomeDinner: false,
            weddingCeremony: true,
            postWeddingBrunch: false
          },
          notes: null
        }
      ]
    },
    
    // Work Colleagues - Groom's Side (Attire Group 2)
    {
      id: "colleague-1",
      name: "Daniel",
      surname: "Okafor",
      email: "daniel.okafor@example.com",
      phone: "+2348067890123",
      
      registeredById: null,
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
      
      attireSelections: [
        {
          attireId: "groom-colleagues-001",
          attireType: "Groom's Colleagues (Men)",
          colorCode: "Navy Blue",
          ordered: true,
          orderTimestamp: "2023-03-20T09:15:45Z",
          orderAmount: 30000,
          forEvent: "Wedding Ceremony"
        }
      ],
      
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
      
      additionalGuests: []
    },
    
    // Work Colleagues - Groom's Side (Attire Group 2 continued)
    {
      id: "colleague-2",
      name: "Blessing",
      surname: "Adeyemi",
      email: "blessing.adeyemi@example.com",
      phone: "+2348078901234",
      
      registeredById: null,
      registrationTimestamp: "2023-03-18T11:15:25Z",
      invitationSent: true,
      lastUpdated: "2023-03-22T15:40:35Z",
      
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
        dietary: ["Vegetarian"],
        accessibility: false,
        preferredFood: ["Vegetable Fried Rice"],
        notes: "Work colleague of the groom."
      },
      
      attireSelections: [
        {
          attireId: "groom-colleagues-002",
          attireType: "Groom's Colleagues (Women)",
          colorCode: "Navy Blue",
          ordered: true,
          orderTimestamp: "2023-03-20T10:25:55Z",
          orderAmount: 35000,
          forEvent: "Wedding Ceremony"
        }
      ],
      
      contributions: {
        monetary: [
          {
            amount: 25000,
            timestamp: "2023-04-05T10:30:50Z",
            paymentMethod: "Mobile Transfer",
            purpose: "General",
            onBehalfOfFamily: false
          }
        ],
        gifts: []
      },
      
      additionalGuests: []
    },
    
    // Work Colleagues - Bride's Side (Attire Group 3)
    {
      id: "colleague-3",
      name: "Jennifer",
      surname: "Udo",
      email: "jennifer.udo@example.com",
      phone: "+2348089012345",
      
      registeredById: null,
      registrationTimestamp: "2023-03-19T09:30:40Z",
      invitationSent: true,
      lastUpdated: "2023-03-23T16:50:45Z",
      
      eventParticipation: {
        rsvpStatus: "Confirmed",
        events: {
          welcomeDinner: false,
          weddingCeremony: true,
          postWeddingBrunch: true
        }
      },
      
      connections: {
        side: "Bride",
        relationshipToCouple: "Colleague",
      },
      
      specialRequirements: {
        dietary: [],
        accessibility: false,
        preferredFood: ["Jollof Rice", "Chicken"],
        notes: "Work colleague of the bride."
      },
      
      attireSelections: [
        {
          attireId: "bride-colleagues-001",
          attireType: "Bride's Colleagues (Women)",
          colorCode: "Lilac",
          ordered: true,
          orderTimestamp: "2023-03-21T11:35:25Z",
          orderAmount: 35000,
          forEvent: "Wedding Ceremony"
        }
      ],
      
      contributions: {
        monetary: [
          {
            amount: 30000,
            timestamp: "2023-04-06T14:25:15Z",
            paymentMethod: "Bank Transfer",
            purpose: "General",
            onBehalfOfFamily: false
          }
        ],
        gifts: []
      },
      
      additionalGuests: [
        {
          id: "colleague-3-plus",
          name: "Samuel",
          surname: "Udo",
          relationship: "Spouse",
          contactMethod: null,
          contactValue: null,
          preferredFood: ["Pounded Yam", "Egusi Soup"],
          dietary: [],
          accessibility: false,
          attireSelected: true,
          attireType: "General Guest Attire (Men)",
          attireCategoryId: "general-men-001",
          events: {
            welcomeDinner: false,
            weddingCeremony: true,
            postWeddingBrunch: false
          },
          notes: null
        }
      ]
    },
    
    // Work Colleagues - Bride's Side (Attire Group 3 continued)
    {
      id: "colleague-4",
      name: "Yewande",
      surname: "Balogun",
      email: "yewande.balogun@example.com",
      phone: "+2348090123456",
      
      registeredById: null,
      registrationTimestamp: "2023-03-19T10:45:50Z",
      invitationSent: true,
      lastUpdated: "2023-03-23T17:30:55Z",
      
      eventParticipation: {
        rsvpStatus: "Confirmed",
        events: {
          welcomeDinner: false,
          weddingCeremony: true,
          postWeddingBrunch: false
        }
      },
      
      connections: {
        side: "Bride",
        relationshipToCouple: "Colleague",
      },
      
      specialRequirements: {
        dietary: ["No Dairy"],
        accessibility: false,
        preferredFood: ["Jollof Rice", "Plantain"],
        notes: "Work colleague of the bride."
      },
      
      attireSelections: [
        {
          attireId: "bride-colleagues-001",
          attireType: "Bride's Colleagues (Women)",
          colorCode: "Lilac",
          ordered: true,
          orderTimestamp: "2023-03-21T12:45:35Z",
          orderAmount: 35000,
          forEvent: "Wedding Ceremony"
        }
      ],
      
      contributions: {
        monetary: [
          {
            amount: 25000,
            timestamp: "2023-04-06T15:35:25Z",
            paymentMethod: "Mobile Transfer",
            purpose: "General",
            onBehalfOfFamily: false
          }
        ],
        gifts: []
      },
      
      additionalGuests: []
    },
    
    // MISCELLANEOUS GUESTS FOR DIVERSE SCENARIOS
    // -----------------------------------------
    
    // Guest Declining Invitation
    {
      id: "declining-guest",
      name: "Ibrahim",
      surname: "Musa",
      email: "ibrahim.musa@example.com",
      phone: "+2348090123456",
      
      registeredById: null,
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
    
    // Guest with Different Dietary Requirements (Vegetarian)
    {
      id: "vegetarian-guest",
      name: "Aisha",
      surname: "Mohammed",
      email: "aisha.mohammed@example.com",
      phone: "+2348001234567",
      
      registeredById: null,
      registrationTimestamp: "2023-03-25T14:25:30Z",
      invitationSent: true,
      lastUpdated: "2023-03-30T16:30:45Z",
      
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
        relationshipToCouple: "Friend",
      },
      
      specialRequirements: {
        dietary: ["Vegetarian", "No Onions"],
        accessibility: false,
        preferredFood: ["Vegetable Jollof Rice", "Moin Moin"],
        notes: "Strict vegetarian with specific dietary restrictions"
      },
      
      attireSelections: [
        {
          attireId: "general-women-001",
          attireType: "General Aso-ebi (Women)",
          colorCode: "Gold",
          ordered: true,
          orderTimestamp: "2023-03-27T09:15:35Z",
          orderAmount: 40000,
          forEvent: "Wedding Ceremony"
        }
      ],
      
      contributions: {
        monetary: [
          {
            amount: 30000,
            timestamp: "2023-04-10T11:25:40Z",
            paymentMethod: "Mobile Transfer",
            purpose: "General",
            onBehalfOfFamily: false
          }
        ],
        gifts: []
      },
      
      additionalGuests: []
    },
    
    // International Guest
    {
      id: "international-guest",
      name: "James",
      surname: "Wilson",
      email: "james.wilson@example.com",
      phone: "+16175551234",
      
      registeredById: null,
      registrationTimestamp: "2023-03-26T10:35:45Z",
      invitationSent: true,
      lastUpdated: "2023-03-31T11:40:55Z",
      
      eventParticipation: {
        rsvpStatus: "Confirmed",
        events: {
          welcomeDinner: true,
          weddingCeremony: true,
          postWeddingBrunch: true
        }
      },
      
      connections: {
        side: "Both",
        relationshipToCouple: "Friend",
      },
      
      specialRequirements: {
        dietary: [],
        accessibility: false,
        preferredFood: ["Jollof Rice", "Chicken"],
        notes: "International friend from university days in the US"
      },
      
      attireSelections: [],
      
      contributions: {
        monetary: [
          {
            amount: 200,
            timestamp: "2023-04-12T13:25:40Z",
            paymentMethod: "International Transfer",
            purpose: "General",
            onBehalfOfFamily: false
          }
        ],
        gifts: [
          {
            item: "Traditional artwork from the US",
            category: "Decor",
            estimatedValue: 150000,
            timestamp: "2023-04-20T10:30:15Z",
            jointGift: false
          }
        ]
      },
      
      additionalGuests: [
        {
          id: "international-guest-plus",
          name: "Emily",
          surname: "Wilson",
          relationship: "Spouse",
          contactMethod: "Email",
          contactValue: "emily.wilson@example.com",
          preferredFood: ["Fried Rice"],
          dietary: ["No Spicy Food"],
          accessibility: false,
          attireSelected: false,
          attireType: null,
          attireCategoryId: null,
          events: {
            welcomeDinner: true,
            weddingCeremony: true,
            postWeddingBrunch: true
          },
          notes: "First time visiting Nigeria"
        }
      ]
    }
  ];
  
  export default guestsData;

export {guestsData, attireCategories, tableTypes, config}