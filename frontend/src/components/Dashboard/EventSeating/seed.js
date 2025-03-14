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
  
  export { sampleGuests, sampleTables };