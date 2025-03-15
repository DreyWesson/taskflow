// comprehensive-sample-data.js
// This dataset includes various edge cases and complex scenarios to test the algorithm

const sampleGuests = [
    // Case 1: VIP family with mixed hierarchy (demonstrates family grouping vs. hierarchy separation)
    {
      name: "Chief Adebayo",
      side: "Bride",
      foodChoice: "Nigerian (Jollof)",
      attire: "Aso Ebi",
      hierarchy: "VIP (Father)",
      tablePreference: "VIP",
      hasDisability: false,
      dietaryRestrictions: "None",
      rsvpStatus: "Confirmed",
      prioritySeating: false,
      subGuests: [
        {
          name: "Mrs. Adebayo",
          side: "Bride",
          foodChoice: "Nigerian (Moi Moi)",
          attire: "Aso Ebi",
          hierarchy: "VIP (Mother)",
          tablePreference: "VIP",
          hasDisability: false,
          dietaryRestrictions: "None",
          rsvpStatus: "Confirmed",
          prioritySeating: false
        },
        {
          name: "Tunde Adebayo",
          side: "Bride",
          foodChoice: "Continental (Grilled Chicken)",
          attire: "Casual",
          hierarchy: "General Guest",
          tablePreference: "Family",
          hasDisability: false,
          dietaryRestrictions: "None",
          rsvpStatus: "Confirmed",
          prioritySeating: false
        },
        {
          name: "Bola Adebayo",
          side: "Bride",
          foodChoice: "Nigerian (Jollof)",
          attire: "Formal",
          hierarchy: "General Guest",
          tablePreference: "Family",
          hasDisability: false,
          dietaryRestrictions: "None",
          rsvpStatus: "Confirmed",
          prioritySeating: false
        }
      ]
    },
    
    // Case 2: VIP with disability (tests disability accommodation priority over VIP status)
    {
      name: "Dr. Okonkwo",
      side: "Groom",
      foodChoice: "Continental (Salad)",
      attire: "Formal",
      hierarchy: "VIP",
      tablePreference: "VIP",
      hasDisability: true,
      dietaryRestrictions: "Gluten-free",
      rsvpStatus: "Confirmed",
      prioritySeating: true,
      subGuests: [
        {
          name: "Mrs. Okonkwo",
          side: "Groom",
          foodChoice: "Nigerian (Jollof)",
          attire: "Formal",
          hierarchy: "Special Guest",
          tablePreference: "VIP",
          hasDisability: false,
          dietaryRestrictions: "None",
          rsvpStatus: "Confirmed",
          prioritySeating: false
        }
      ]
    },
    
    // Case 3: Large family that may exceed table capacity (tests splitting families when necessary)
    {
      name: "Mr. Nnamdi",
      side: "Groom",
      foodChoice: "Nigerian (Swallow)",
      attire: "Traditional",
      hierarchy: "Special Guest",
      tablePreference: "Family",
      hasDisability: false,
      dietaryRestrictions: "None",
      rsvpStatus: "Confirmed",
      prioritySeating: false,
      subGuests: [
        {
          name: "Mrs. Nnamdi",
          side: "Groom",
          foodChoice: "Nigerian (Jollof)",
          attire: "Traditional",
          hierarchy: "Special Guest",
          tablePreference: "Family",
          hasDisability: false,
          dietaryRestrictions: "None",
          rsvpStatus: "Confirmed",
          prioritySeating: false
        },
        {
          name: "Chioma Nnamdi",
          side: "Groom",
          foodChoice: "Nigerian (Jollof)",
          attire: "Casual",
          hierarchy: "General Guest",
          tablePreference: "Family",
          hasDisability: false,
          dietaryRestrictions: "None",
          rsvpStatus: "Confirmed",
          prioritySeating: false
        },
        {
          name: "Emeka Nnamdi",
          side: "Groom",
          foodChoice: "Nigerian (Moi Moi)",
          attire: "Casual",
          hierarchy: "General Guest",
          tablePreference: "Family",
          hasDisability: false,
          dietaryRestrictions: "None",
          rsvpStatus: "Confirmed",
          prioritySeating: false
        },
        {
          name: "Uche Nnamdi",
          side: "Groom",
          foodChoice: "Nigerian (Swallow)",
          attire: "Casual",
          hierarchy: "General Guest",
          tablePreference: "Family",
          hasDisability: false,
          dietaryRestrictions: "None",
          rsvpStatus: "Confirmed",
          prioritySeating: false
        },
        {
          name: "Ngozi Nnamdi",
          side: "Groom",
          foodChoice: "Nigerian (Jollof)",
          attire: "Casual",
          hierarchy: "General Guest",
          tablePreference: "Family",
          hasDisability: false,
          dietaryRestrictions: "None",
          rsvpStatus: "Confirmed",
          prioritySeating: false
        }
      ]
    },
    
    // Case 4: Family with disability and dietary restrictions (tests multiple special requirements)
    {
      name: "Mr. Ibrahim",
      side: "Bride",
      foodChoice: "Continental (Grilled Chicken)",
      attire: "Formal",
      hierarchy: "Special Guest",
      tablePreference: "Accessibility",
      hasDisability: true,
      dietaryRestrictions: "None",
      rsvpStatus: "Confirmed",
      prioritySeating: true,
      subGuests: [
        {
          name: "Mrs. Ibrahim",
          side: "Bride",
          foodChoice: "Nigerian (Jollof)",
          attire: "Formal",
          hierarchy: "Special Guest",
          tablePreference: "Accessibility",
          hasDisability: false,
          dietaryRestrictions: "Vegetarian",
          rsvpStatus: "Confirmed",
          prioritySeating: false
        }
      ]
    },
    
    // Case 5: RSVP pending but VIP (tests RSVP status handling)
    {
      name: "Senator Okafor",
      side: "Groom",
      foodChoice: "Nigerian (Swallow)",
      attire: "Aso Ebi",
      hierarchy: "VIP",
      tablePreference: "VIP",
      hasDisability: false,
      dietaryRestrictions: "None",
      rsvpStatus: "Pending",
      prioritySeating: true,
      subGuests: []
    },
    
    // Case 6: Special Guest with priority seating (tests priority seating flag)
    {
      name: "Chief Eze",
      side: "Bride",
      foodChoice: "Nigerian (Jollof)",
      attire: "Traditional",
      hierarchy: "Special Guest",
      tablePreference: "Standard",
      hasDisability: false,
      dietaryRestrictions: "None",
      rsvpStatus: "Confirmed",
      prioritySeating: true,
      subGuests: []
    },
    
    // Case 7: Mixed bride/groom family (tests side balancing)
    {
      name: "Mr. Johnson",
      side: "Bride",
      foodChoice: "Continental (Salad)",
      attire: "Formal",
      hierarchy: "General Guest",
      tablePreference: "Family",
      hasDisability: false,
      dietaryRestrictions: "None",
      rsvpStatus: "Confirmed",
      prioritySeating: false,
      subGuests: [
        {
          name: "Mrs. Johnson",
          side: "Groom",
          foodChoice: "Nigerian (Jollof)",
          attire: "Formal",
          hierarchy: "General Guest",
          tablePreference: "Family",
          hasDisability: false,
          dietaryRestrictions: "None",
          rsvpStatus: "Confirmed",
          prioritySeating: false
        }
      ]
    },
    
    // Case 8: Multiple families with same food preferences (tests food grouping)
    {
      name: "Mr. Adeleke",
      side: "Bride",
      foodChoice: "Nigerian (Jollof)",
      attire: "Aso Ebi",
      hierarchy: "General Guest",
      tablePreference: "Random",
      hasDisability: false,
      dietaryRestrictions: "None",
      rsvpStatus: "Confirmed",
      prioritySeating: false,
      subGuests: []
    },
    {
      name: "Mr. Bakare",
      side: "Bride",
      foodChoice: "Nigerian (Jollof)",
      attire: "Aso Ebi",
      hierarchy: "General Guest",
      tablePreference: "Random",
      hasDisability: false,
      dietaryRestrictions: "None",
      rsvpStatus: "Confirmed",
      prioritySeating: false,
      subGuests: []
    },
    
    // Case 9: Guest with specific table preference (tests preference handling)
    {
      name: "Ms. Adeyemi",
      side: "Groom",
      foodChoice: "Continental (Grilled Chicken)",
      attire: "Formal",
      hierarchy: "General Guest",
      tablePreference: "Standard Table 1", // Specific table preference
      hasDisability: false,
      dietaryRestrictions: "None",
      rsvpStatus: "Confirmed",
      prioritySeating: false,
      subGuests: []
    },
    
    // Case 10: Multiple guests with disabilities (tests limited accessibility seating)
    {
      name: "Mr. Chukwu",
      side: "Groom",
      foodChoice: "Nigerian (Swallow)",
      attire: "Formal",
      hierarchy: "General Guest",
      tablePreference: "Accessibility",
      hasDisability: true,
      dietaryRestrictions: "None",
      rsvpStatus: "Confirmed",
      prioritySeating: true,
      subGuests: []
    },
    {
      name: "Mrs. Okoli",
      side: "Bride",
      foodChoice: "Nigerian (Moi Moi)",
      attire: "Formal",
      hierarchy: "General Guest",
      tablePreference: "Accessibility",
      hasDisability: true,
      dietaryRestrictions: "None",
      rsvpStatus: "Confirmed",
      prioritySeating: true,
      subGuests: []
    },
    
    // Case 11: VIP with multiple subguests of different hierarchies (complex family structure)
    {
      name: "Governor Sanusi",
      side: "Groom",
      foodChoice: "Nigerian (Swallow)",
      attire: "Aso Ebi",
      hierarchy: "VIP",
      tablePreference: "VIP",
      hasDisability: false,
      dietaryRestrictions: "None",
      rsvpStatus: "Confirmed",
      prioritySeating: true,
      subGuests: [
        {
          name: "Mrs. Sanusi",
          side: "Groom",
          foodChoice: "Nigerian (Jollof)",
          attire: "Aso Ebi",
          hierarchy: "VIP",
          tablePreference: "VIP",
          hasDisability: false,
          dietaryRestrictions: "None",
          rsvpStatus: "Confirmed",
          prioritySeating: false
        },
        {
          name: "Amina Sanusi",
          side: "Groom",
          foodChoice: "Continental (Salad)",
          attire: "Formal",
          hierarchy: "Special Guest",
          tablePreference: "VIP",
          hasDisability: false,
          dietaryRestrictions: "None",
          rsvpStatus: "Confirmed",
          prioritySeating: false
        },
        {
          name: "Ibrahim Sanusi",
          side: "Groom",
          foodChoice: "Nigerian (Swallow)",
          attire: "Formal",
          hierarchy: "Special Guest",
          tablePreference: "VIP",
          hasDisability: false,
          dietaryRestrictions: "None",
          rsvpStatus: "Confirmed",
          prioritySeating: false
        }
      ]
    }
  ];
  
  // Table configuration
  const sampleTables = {
    'VIP Table 1': {
      name: 'VIP Table 1',
      capacity: 4,
      availableSeats: 4,
      guests: []
    },
    'VIP Table 2': {
      name: 'VIP Table 2',
      capacity: 4,
      availableSeats: 4,
      guests: []
    },
    'Accessibility Table': {
      name: 'Accessibility Table',
      capacity: 4,
      availableSeats: 4,
      guests: []
    },
    'Standard Table 1': {
      name: 'Standard Table 1',
      capacity: 6,
      availableSeats: 6,
      guests: []
    },
    'Standard Table 2': {
      name: 'Standard Table 2',
      capacity: 6,
      availableSeats: 6,
      guests: []
    },
    'Standard Table 3': {
      name: 'Standard Table 3',
      capacity: 6,
      availableSeats: 6,
      guests: []
    }
  };

  // const initialFilledTables = {
  //     'VIP Table 1': {
  //       id: 'vip-table-1',
  //       type: 'VIP',
  //       capacity: 4,
  //       filled: 4,
  //       shape: 'circle',
  //       position: { x: 250, y: 150 },
  //       guests: [
  //         { name: 'Chief Adebayo', hierarchy: 'VIP (Father)', side: 'Bride' },
  //         { name: 'Mrs. Adebayo', hierarchy: 'VIP (Mother)', side: 'Bride' },
  //         { name: 'Tunde Adebayo', hierarchy: 'General Guest', side: 'Bride' },
  //         { name: 'Bola Adebayo', hierarchy: 'General Guest', side: 'Bride' }
  //       ],
  //       satisfaction: 98
  //     },
  //     'VIP Table 2': {
  //       id: 'vip-table-2',
  //       type: 'VIP',
  //       capacity: 4,
  //       filled: 4,
  //       shape: 'circle',
  //       position: { x: 450, y: 150 },
  //       guests: [
  //         { name: 'Governor Sanusi', hierarchy: 'VIP', side: 'Groom' },
  //         { name: 'Mrs. Sanusi', hierarchy: 'VIP', side: 'Groom' },
  //         { name: 'Amina Sanusi', hierarchy: 'Special Guest', side: 'Groom' },
  //         { name: 'Ibrahim Sanusi', hierarchy: 'Special Guest', side: 'Groom' }
  //       ],
  //       satisfaction: 95
  //     },
  //     'Accessibility Table': {
  //       id: 'accessibility-table',
  //       type: 'Accessibility',
  //       capacity: 4,
  //       filled: 4,
  //       shape: 'circle',
  //       position: { x: 350, y: 280 },
  //       guests: [
  //         { name: 'Dr. Okonkwo', hierarchy: 'VIP', side: 'Groom', accessibility: true },
  //         { name: 'Mrs. Okonkwo', hierarchy: 'Special Guest', side: 'Groom' },
  //         { name: 'Mr. Ibrahim', hierarchy: 'Special Guest', side: 'Bride', accessibility: true },
  //         { name: 'Mrs. Ibrahim', hierarchy: 'Special Guest', side: 'Bride' }
  //       ],
  //       satisfaction: 90
  //     },
  //     'Standard Table 1': {
  //       id: 'standard-table-1',
  //       type: 'Standard',
  //       capacity: 6,
  //       filled: 6,
  //       shape: 'circle',
  //       position: { x: 150, y: 350 },
  //       guests: [
  //         { name: 'Mr. Nnamdi', hierarchy: 'Special Guest', side: 'Groom' },
  //         { name: 'Mrs. Nnamdi', hierarchy: 'Special Guest', side: 'Groom' },
  //         { name: 'Chioma Nnamdi', hierarchy: 'General Guest', side: 'Groom' },
  //         { name: 'Emeka Nnamdi', hierarchy: 'General Guest', side: 'Groom' },
  //         { name: 'Uche Nnamdi', hierarchy: 'General Guest', side: 'Groom' },
  //         { name: 'Ngozi Nnamdi', hierarchy: 'General Guest', side: 'Groom' }
  //       ],
  //       satisfaction: 92
  //     },
  //     'Standard Table 2': {
  //       id: 'standard-table-2',
  //       type: 'Standard',
  //       capacity: 6,
  //       filled: 6,
  //       shape: 'circle',
  //       position: { x: 350, y: 450 },
  //       guests: [
  //         { name: 'Mr. Johnson', hierarchy: 'General Guest', side: 'Bride' },
  //         { name: 'Mrs. Johnson', hierarchy: 'General Guest', side: 'Groom' },
  //         { name: 'Chief Eze', hierarchy: 'Special Guest', side: 'Bride' },
  //         { name: 'Mr. Chukwu', hierarchy: 'General Guest', side: 'Groom', accessibility: true },
  //         { name: 'Mrs. Okoli', hierarchy: 'General Guest', side: 'Bride', accessibility: true },
  //         { name: 'Mr. Adeleke', hierarchy: 'General Guest', side: 'Bride' }
  //       ],
  //       satisfaction: 87
  //     },
  //     'Standard Table 3': {
  //       id: 'standard-table-3',
  //       type: 'Standard',
  //       capacity: 6,
  //       filled: 3,
  //       shape: 'circle',
  //       position: { x: 550, y: 350 },
  //       guests: [
  //         { name: 'Mr. Bakare', hierarchy: 'General Guest', side: 'Bride' },
  //         { name: 'Ms. Adeyemi', hierarchy: 'General Guest', side: 'Groom' },
  //         { name: 'Senator Okafor', hierarchy: 'VIP', side: 'Groom' }
  //       ],
  //       satisfaction: 76
  //     },
  //   }
  // floor-plan-seed.js
// This file contains the seed data specifically formatted for the floor plan component

const initialFilledTables = {
  // Table data with guest assignments and positions
  tables: {
    'VIP Table 1': {
      id: 'vip-table-1',
      type: 'VIP',
      capacity: 4,
      filled: 4,
      shape: 'circle',
      position: { x: 250, y: 150 },
      guests: [
        { 
          name: 'Chief Adebayo', 
          hierarchy: 'VIP (Father)', 
          side: 'Bride',
          foodChoice: 'Nigerian (Jollof)',
          attire: 'Aso Ebi',
          dietaryRestrictions: 'None',
          rsvpStatus: 'Confirmed',
          prioritySeating: false,
          hasDisability: false
        },
        { 
          name: 'Mrs. Adebayo', 
          hierarchy: 'VIP (Mother)', 
          side: 'Bride',
          foodChoice: 'Nigerian (Moi Moi)',
          attire: 'Aso Ebi',
          dietaryRestrictions: 'None',
          rsvpStatus: 'Confirmed',
          prioritySeating: false,
          hasDisability: false
        },
        { 
          name: 'Tunde Adebayo', 
          hierarchy: 'General Guest', 
          side: 'Bride',
          foodChoice: 'Continental (Grilled Chicken)',
          attire: 'Casual',
          dietaryRestrictions: 'None',
          rsvpStatus: 'Confirmed',
          prioritySeating: false,
          hasDisability: false
        },
        { 
          name: 'Bola Adebayo', 
          hierarchy: 'General Guest', 
          side: 'Bride',
          foodChoice: 'Nigerian (Jollof)',
          attire: 'Formal',
          dietaryRestrictions: 'None',
          rsvpStatus: 'Confirmed',
          prioritySeating: false,
          hasDisability: false
        }
      ],
      satisfaction: 98
    },
    'VIP Table 2': {
      id: 'vip-table-2',
      type: 'VIP',
      capacity: 4,
      filled: 4,
      shape: 'circle',
      position: { x: 550, y: 150 },
      guests: [
        { 
          name: 'Governor Sanusi', 
          hierarchy: 'VIP', 
          side: 'Groom',
          foodChoice: 'Nigerian (Swallow)',
          attire: 'Aso Ebi',
          dietaryRestrictions: 'None',
          rsvpStatus: 'Confirmed',
          prioritySeating: true,
          hasDisability: false
        },
        { 
          name: 'Mrs. Sanusi', 
          hierarchy: 'VIP', 
          side: 'Groom',
          foodChoice: 'Nigerian (Jollof)',
          attire: 'Aso Ebi',
          dietaryRestrictions: 'None',
          rsvpStatus: 'Confirmed',
          prioritySeating: false,
          hasDisability: false
        },
        { 
          name: 'Amina Sanusi', 
          hierarchy: 'Special Guest', 
          side: 'Groom',
          foodChoice: 'Continental (Salad)',
          attire: 'Formal',
          dietaryRestrictions: 'None',
          rsvpStatus: 'Confirmed',
          prioritySeating: false,
          hasDisability: false
        },
        { 
          name: 'Ibrahim Sanusi', 
          hierarchy: 'Special Guest', 
          side: 'Groom',
          foodChoice: 'Nigerian (Swallow)',
          attire: 'Formal',
          dietaryRestrictions: 'None',
          rsvpStatus: 'Confirmed',
          prioritySeating: false,
          hasDisability: false
        }
      ],
      satisfaction: 95
    },
    'Accessibility Table': {
      id: 'accessibility-table',
      type: 'Accessibility',
      capacity: 4,
      filled: 4,
      shape: 'circle',
      position: { x: 400, y: 300 },
      guests: [
        { 
          name: 'Dr. Okonkwo', 
          hierarchy: 'VIP', 
          side: 'Groom',
          foodChoice: 'Continental (Salad)',
          attire: 'Formal',
          dietaryRestrictions: 'Gluten-free',
          rsvpStatus: 'Confirmed',
          prioritySeating: true,
          hasDisability: true
        },
        { 
          name: 'Mrs. Okonkwo', 
          hierarchy: 'Special Guest', 
          side: 'Groom',
          foodChoice: 'Nigerian (Jollof)',
          attire: 'Formal',
          dietaryRestrictions: 'None',
          rsvpStatus: 'Confirmed',
          prioritySeating: false,
          hasDisability: false
        },
        { 
          name: 'Mr. Ibrahim', 
          hierarchy: 'Special Guest', 
          side: 'Bride',
          foodChoice: 'Continental (Grilled Chicken)',
          attire: 'Formal',
          dietaryRestrictions: 'None',
          rsvpStatus: 'Confirmed',
          prioritySeating: true,
          hasDisability: true
        },
        { 
          name: 'Mrs. Ibrahim', 
          hierarchy: 'Special Guest', 
          side: 'Bride',
          foodChoice: 'Nigerian (Jollof)',
          attire: 'Formal',
          dietaryRestrictions: 'Vegetarian',
          rsvpStatus: 'Confirmed',
          prioritySeating: false,
          hasDisability: false
        }
      ],
      satisfaction: 90
    },
    'Standard Table 1': {
      id: 'standard-table-1',
      type: 'Standard',
      capacity: 6,
      filled: 6,
      shape: 'circle',
      position: { x: 200, y: 400 },
      guests: [
        { 
          name: 'Mr. Nnamdi', 
          hierarchy: 'Special Guest', 
          side: 'Groom',
          foodChoice: 'Nigerian (Swallow)',
          attire: 'Traditional',
          dietaryRestrictions: 'None',
          rsvpStatus: 'Confirmed',
          prioritySeating: false,
          hasDisability: false
        },
        { 
          name: 'Mrs. Nnamdi', 
          hierarchy: 'Special Guest', 
          side: 'Groom',
          foodChoice: 'Nigerian (Jollof)',
          attire: 'Traditional',
          dietaryRestrictions: 'None',
          rsvpStatus: 'Confirmed',
          prioritySeating: false,
          hasDisability: false
        },
        { 
          name: 'Chioma Nnamdi', 
          hierarchy: 'General Guest', 
          side: 'Groom',
          foodChoice: 'Nigerian (Jollof)',
          attire: 'Casual',
          dietaryRestrictions: 'None',
          rsvpStatus: 'Confirmed',
          prioritySeating: false,
          hasDisability: false
        },
        { 
          name: 'Emeka Nnamdi', 
          hierarchy: 'General Guest', 
          side: 'Groom',
          foodChoice: 'Nigerian (Moi Moi)',
          attire: 'Casual',
          dietaryRestrictions: 'None',
          rsvpStatus: 'Confirmed',
          prioritySeating: false,
          hasDisability: false
        },
        { 
          name: 'Uche Nnamdi', 
          hierarchy: 'General Guest', 
          side: 'Groom',
          foodChoice: 'Nigerian (Swallow)',
          attire: 'Casual',
          dietaryRestrictions: 'None',
          rsvpStatus: 'Confirmed',
          prioritySeating: false,
          hasDisability: false
        },
        { 
          name: 'Ngozi Nnamdi', 
          hierarchy: 'General Guest', 
          side: 'Groom',
          foodChoice: 'Nigerian (Jollof)',
          attire: 'Casual',
          dietaryRestrictions: 'None',
          rsvpStatus: 'Confirmed',
          prioritySeating: false,
          hasDisability: false
        }
      ],
      satisfaction: 92
    },
    'Standard Table 2': {
      id: 'standard-table-2',
      type: 'Standard',
      capacity: 6,
      filled: 6,
      shape: 'circle',
      position: { x: 400, y: 450 },
      guests: [
        { 
          name: 'Mr. Johnson', 
          hierarchy: 'General Guest', 
          side: 'Bride',
          foodChoice: 'Continental (Salad)',
          attire: 'Formal',
          dietaryRestrictions: 'None',
          rsvpStatus: 'Confirmed',
          prioritySeating: false,
          hasDisability: false
        },
        { 
          name: 'Mrs. Johnson', 
          hierarchy: 'General Guest', 
          side: 'Groom',
          foodChoice: 'Nigerian (Jollof)',
          attire: 'Formal',
          dietaryRestrictions: 'None',
          rsvpStatus: 'Confirmed',
          prioritySeating: false,
          hasDisability: false
        },
        { 
          name: 'Chief Eze', 
          hierarchy: 'Special Guest', 
          side: 'Bride',
          foodChoice: 'Nigerian (Jollof)',
          attire: 'Traditional',
          dietaryRestrictions: 'None',
          rsvpStatus: 'Confirmed',
          prioritySeating: true,
          hasDisability: false
        },
        { 
          name: 'Mr. Chukwu', 
          hierarchy: 'General Guest', 
          side: 'Groom',
          foodChoice: 'Nigerian (Swallow)',
          attire: 'Formal',
          dietaryRestrictions: 'None',
          rsvpStatus: 'Confirmed',
          prioritySeating: true,
          hasDisability: true
        },
        { 
          name: 'Mrs. Okoli', 
          hierarchy: 'General Guest', 
          side: 'Bride',
          foodChoice: 'Nigerian (Moi Moi)',
          attire: 'Formal',
          dietaryRestrictions: 'None',
          rsvpStatus: 'Confirmed',
          prioritySeating: true,
          hasDisability: true
        },
        { 
          name: 'Mr. Adeleke', 
          hierarchy: 'General Guest', 
          side: 'Bride',
          foodChoice: 'Nigerian (Jollof)',
          attire: 'Aso Ebi',
          dietaryRestrictions: 'None',
          rsvpStatus: 'Confirmed',
          prioritySeating: false,
          hasDisability: false
        }
      ],
      satisfaction: 87
    },
    'Standard Table 3': {
      id: 'standard-table-3',
      type: 'Standard',
      capacity: 6,
      filled: 3,
      shape: 'circle',
      position: { x: 600, y: 400 },
      guests: [
        { 
          name: 'Mr. Bakare', 
          hierarchy: 'General Guest', 
          side: 'Bride',
          foodChoice: 'Nigerian (Jollof)',
          attire: 'Aso Ebi',
          dietaryRestrictions: 'None',
          rsvpStatus: 'Confirmed',
          prioritySeating: false,
          hasDisability: false
        },
        { 
          name: 'Ms. Adeyemi', 
          hierarchy: 'General Guest', 
          side: 'Groom',
          foodChoice: 'Continental (Grilled Chicken)',
          attire: 'Formal',
          dietaryRestrictions: 'None',
          rsvpStatus: 'Confirmed',
          prioritySeating: false,
          hasDisability: false
        },
        { 
          name: 'Senator Okafor', 
          hierarchy: 'VIP', 
          side: 'Groom',
          foodChoice: 'Nigerian (Swallow)',
          attire: 'Aso Ebi',
          dietaryRestrictions: 'None',
          rsvpStatus: 'Pending',
          prioritySeating: true,
          hasDisability: false
        }
      ],
      satisfaction: 76
    }
  },

  // Venue configurations for different layouts
  venueLayouts: {
    rectangular: {
      dimensions: { width: 800, height: 600 },
      features: {
        stage: { enabled: true, position: { x: 400, y: 60 }, width: 250, height: 60 },
        danceFloor: { enabled: true, position: { x: 400, y: 200 }, radius: 60 },
        entrance: { enabled: true, position: { x: 400, y: 550 }, width: 80 }
      },
      tablePositions: {
        'VIP Table 1': { x: 250, y: 150 },
        'VIP Table 2': { x: 550, y: 150 },
        'Accessibility Table': { x: 400, y: 300 },
        'Standard Table 1': { x: 200, y: 400 },
        'Standard Table 2': { x: 400, y: 450 },
        'Standard Table 3': { x: 600, y: 400 }
      }
    },
    square: {
      dimensions: { width: 700, height: 700 },
      features: {
        stage: { enabled: true, position: { x: 350, y: 80 }, width: 250, height: 60 },
        danceFloor: { enabled: true, position: { x: 350, y: 350 }, radius: 70 },
        entrance: { enabled: true, position: { x: 350, y: 620 }, width: 80 }
      },
      tablePositions: {
        'VIP Table 1': { x: 250, y: 180 },
        'VIP Table 2': { x: 450, y: 180 },
        'Accessibility Table': { x: 350, y: 500 },
        'Standard Table 1': { x: 180, y: 350 },
        'Standard Table 2': { x: 350, y: 220 },
        'Standard Table 3': { x: 520, y: 350 }
      }
    },
    circular: {
      dimensions: { width: 700, height: 700 },
      features: {
        stage: { enabled: true, position: { x: 350, y: 100 }, width: 200, height: 50 },
        danceFloor: { enabled: true, position: { x: 350, y: 350 }, radius: 80 },
        entrance: { enabled: true, position: { x: 350, y: 600 }, width: 80 }
      },
      tablePositions: {
        'VIP Table 1': { x: 350, y: 180 },
        'VIP Table 2': { x: 500, y: 250 },
        'Accessibility Table': { x: 500, y: 450 },
        'Standard Table 1': { x: 350, y: 520 },
        'Standard Table 2': { x: 200, y: 450 },
        'Standard Table 3': { x: 200, y: 250 }
      }
    },
    banquet: {
      dimensions: { width: 800, height: 600 },
      features: {
        stage: { enabled: true, position: { x: 400, y: 60 }, width: 300, height: 70 },
        danceFloor: { enabled: false, position: { x: 0, y: 0 }, radius: 0 },
        entrance: { enabled: true, position: { x: 400, y: 550 }, width: 80 }
      },
      tablePositions: {
        'VIP Table 1': { x: 300, y: 150 },
        'VIP Table 2': { x: 500, y: 150 },
        'Accessibility Table': { x: 200, y: 300 },
        'Standard Table 1': { x: 400, y: 300 },
        'Standard Table 2': { x: 600, y: 300 },
        'Standard Table 3': { x: 400, y: 450 }
      }
    },
    theater: {
      dimensions: { width: 800, height: 600 },
      features: {
        stage: { enabled: true, position: { x: 400, y: 60 }, width: 350, height: 80 },
        danceFloor: { enabled: true, position: { x: 400, y: 200 }, radius: 40 },
        entrance: { enabled: true, position: { x: 400, y: 550 }, width: 80 }
      },
      tablePositions: {
        'VIP Table 1': { x: 320, y: 150 },
        'VIP Table 2': { x: 480, y: 150 },
        'Accessibility Table': { x: 250, y: 250 },
        'Standard Table 1': { x: 400, y: 250 },
        'Standard Table 2': { x: 550, y: 250 },
        'Standard Table 3': { x: 400, y: 350 }
      }
    }
  },

  // Saved custom layouts
  savedLayouts: [
    { 
      id: 'default', 
      name: 'Default Layout', 
      thumbnail: '🏛️',
      template: 'rectangular'
    },
    { 
      id: 'banquet', 
      name: 'Banquet Style', 
      thumbnail: '🍽️',
      template: 'banquet'
    },
    { 
      id: 'theater', 
      name: 'Theater Style', 
      thumbnail: '🎭',
      template: 'theater'
    }
  ],

  // Statistics and metrics
  metrics: {
    brideCount: 14,
    groomCount: 13,
    vipCount: 6,
    specialGuestCount: 9,
    generalGuestCount: 12,
    accessibilityCount: 4,
    totalCapacity: 30,
    utilizationRate: 90
  }
};
  
  export { sampleGuests, sampleTables, initialFilledTables };