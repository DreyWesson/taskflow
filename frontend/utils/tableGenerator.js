/**
 * Generate optimal table configuration based on guest list and user preferences
 * @param {Array} guests - List of all guests (including subguests)
 * @param {Object} options - User preferences for table configuration
 * @returns {Object} Generated tables configuration
 */
export function generateOptimalTables(guests, options = {}) {
    console.log('🏁 Generating optimal table configuration');
    
    // Default options
    const tableOptions = {
      defaultCapacity: options.defaultCapacity || 8,
      maxCapacity: options.maxCapacity || 12,
      minCapacity: options.minCapacity || 4,
      vipTableCapacity: options.vipTableCapacity || 6,
      accessibilityTableCapacity: options.accessibilityTableCapacity || 6,
      standardTableCapacity: options.standardTableCapacity || 8,
      extraCapacityBuffer: options.extraCapacityBuffer || 10, // Percentage of extra capacity
      tableTypes: options.tableTypes || ['VIP', 'Accessibility', 'Standard'],
      ...options
    };
    
    console.log('⚙️ Table configuration options:', tableOptions);
    
    // Flatten the guest list to count all guests including subguests
    const flattenedGuests = flattenGuestList(guests);
    
    // Analyze guest needs
    const guestAnalysis = analyzeGuestNeeds(flattenedGuests);
    console.log('📊 Guest analysis results:', guestAnalysis);
    
    // Generate tables based on guest needs
    const tables = createTableConfiguration(guestAnalysis, tableOptions);
    console.log(`🪑 Created ${Object.keys(tables).length} tables`);
    
    return tables;
  }
  
  /**
   * Convert nested guest structure to flat list of all guests
   */
  export function flattenGuestList(guests) {
    const flatList = [];
    
    guests.forEach(guest => {
      // Add main guest
      const mainGuest = { ...guest, isMainGuest: true };
      delete mainGuest.subGuests;
      flatList.push(mainGuest);
      
      // Add all subguests if they exist
      if (guest.subGuests && guest.subGuests.length > 0) {
        guest.subGuests.forEach(subGuest => {
          flatList.push({
            ...subGuest,
            isMainGuest: false,
            mainGuestName: guest.name
          });
        });
      }
    });
    
    return flatList;
  }
  
  /**
   * Analyze guest list to determine needs for different table types
   */
  function analyzeGuestNeeds(guests) {
    // Count total guests
    const totalGuests = guests.length;
  
    // Count VIPs - check all possible VIP hierarchy types
    const vipGuests = guests.filter(g => 
      g.hierarchy && g.hierarchy.toString().toLowerCase().includes("vip")
    ).length;
  
    // Count guests with disabilities
    const guestsWithDisabilities = guests.filter(g => g.hasDisability).length;
  
    // Count guests with priority seating needs
    const prioritySeatingGuests = guests.filter(g => g.prioritySeating).length;
  
    // Count guests by family groups
    const familyGroups = new Map();
    guests.forEach(guest => {
      // Extract family name (last name)
      const familyName = guest.name.split(" ").pop();
  
      // Track direct family relationships
      let relationId = guest.mainGuestName || guest.name;
  
      // Group by relation ID to handle subguests properly
      if (!familyGroups.has(relationId)) {
        familyGroups.set(relationId, []);
      }
      familyGroups.get(relationId).push(guest);
    });
  
    // Calculate family size statistics
    const familySizes = Array.from(familyGroups.values()).map(group => group.length);
    const largestFamilySize = Math.max(...familySizes, 0);
    const averageFamilySize = familySizes.reduce((sum, size) => sum + size, 0) / 
                             (familySizes.length || 1);
    
    // Calculate distribution of family sizes for better table planning
    const familySizeDistribution = {};
    familySizes.forEach(size => {
      familySizeDistribution[size] = (familySizeDistribution[size] || 0) + 1;
    });
  
    return {
      totalGuests,
      vipGuests,
      guestsWithDisabilities,
      prioritySeatingGuests,
      familyGroups: familyGroups.size,
      largestFamilySize,
      averageFamilySize,
      familySizes,
      familySizeDistribution
    };
  }
  
  /**
   * Create table configuration based on guest analysis
   */
//   function createTableConfiguration(guestAnalysis, options) {
//     console.log("Creating table configuration with:", guestAnalysis);
    
//     const tables = {};
  
//     // Calculate total capacity needed with buffer
//     const totalCapacityNeeded = Math.ceil(
//       guestAnalysis.totalGuests * (1 + options.extraCapacityBuffer / 100)
//     );
    
//     console.log(`Total capacity needed: ${totalCapacityNeeded} (includes ${options.extraCapacityBuffer}% buffer)`);
  
//     // Track allocated capacity
//     let allocatedCapacity = 0;
  
//     // Step 1: Create VIP tables if needed and requested
//     if (options.tableTypes.includes("VIP") && guestAnalysis.vipGuests > 0) {
//       // Calculate VIP tables based on VIP count and desired fill ratio
//       // Use table capacity as base for calculations, not hardcoded numbers
//       const fillRatio = 0.8; // Target 80% table capacity as a reasonable default
//       const vipCapacityNeeded = Math.ceil(guestAnalysis.vipGuests / fillRatio);
//       const vipTableCount = Math.ceil(vipCapacityNeeded / options.vipTableCapacity);
      
//       console.log(`Creating ${vipTableCount} VIP tables for ${guestAnalysis.vipGuests} VIP guests`);
      
//       // Create VIP tables
//       for (let i = 1; i <= vipTableCount; i++) {
//         const tableName = `VIP Table ${i}`;
//         tables[tableName] = {
//           name: tableName,
//           type: "VIP",
//           capacity: options.vipTableCapacity,
//           availableSeats: options.vipTableCapacity,
//           guests: [],
//         };
//         allocatedCapacity += options.vipTableCapacity;
//       }
//     }
  
//     // Step 2: Create Accessibility tables if needed and requested
//     if (options.tableTypes.includes("Accessibility") && 
//         (guestAnalysis.guestsWithDisabilities > 0 || 
//          (guestAnalysis.prioritySeatingGuests && guestAnalysis.prioritySeatingGuests > 0))) {
      
//       // Calculate total guests needing accessibility features
//       const disabledGuests = guestAnalysis.guestsWithDisabilities || 0;
//       const priorityGuests = guestAnalysis.prioritySeatingGuests || 0;
      
//       // Count half of priority seating guests toward accessibility needs
//       const accessibilityNeedsCount = disabledGuests + Math.floor(priorityGuests / 2);
      
//       // Calculate needed tables based on table capacity
//       const accessibilityFillRatio = 0.7; // Lower ratio since these guests may need more space
//       const accessibilityCapacityNeeded = Math.ceil(accessibilityNeedsCount / accessibilityFillRatio);
//       const accessibilityTableCount = Math.ceil(accessibilityCapacityNeeded / options.accessibilityTableCapacity);
      
//       console.log(`Creating ${accessibilityTableCount} accessibility tables for ${accessibilityNeedsCount} guests with special needs`);
      
//       // Create Accessibility tables
//       for (let i = 1; i <= accessibilityTableCount; i++) {
//         const tableName = `Accessibility Table ${i}`;
//         tables[tableName] = {
//           name: tableName,
//           type: "Accessibility",
//           capacity: options.accessibilityTableCapacity,
//           availableSeats: options.accessibilityTableCapacity,
//           guests: [],
//         };
//         allocatedCapacity += options.accessibilityTableCapacity;
//       }
//     }
  
//     // Step 3: Create standard tables for remaining guests
//     if (options.tableTypes.includes("Standard")) {
//       // Estimate how many guests will need standard tables
//       // This is based on the idea that some guests with special needs will be seated at specialized tables
      
//       // First, estimate how many seats are available at special tables
//       const specialTableCapacity = Object.values(tables)
//         .filter(t => t.type === "VIP" || t.type === "Accessibility")
//         .reduce((sum, t) => sum + t.capacity, 0);
      
//       // Estimate special needs guests (VIPs and those with disabilities)
//       const vipGuestsCount = guestAnalysis.vipGuests || 0;
//       const disabledGuestsCount = guestAnalysis.guestsWithDisabilities || 0;
//       const specialNeedsGuests = vipGuestsCount + disabledGuestsCount;
      
//       // Determine how many guests likely need standard tables
//       // If we have more special tables than special needs guests, the remainder can accommodate some standard guests
//       let standardGuestsEstimate = guestAnalysis.totalGuests;
//       if (specialTableCapacity > 0) {
//         // Estimate that special tables will be filled to 85% with special needs guests
//         const specialTablesForSpecialNeeds = Math.min(specialNeedsGuests, specialTableCapacity * 0.85);
//         standardGuestsEstimate = guestAnalysis.totalGuests - specialTablesForSpecialNeeds;
//       }
      
//       // Apply buffer to standard guests estimate
//       const standardCapacityNeeded = Math.ceil(
//         standardGuestsEstimate * (1 + options.extraCapacityBuffer / 100)
//       );
      
//       // Calculate how many standard tables we need, considering family sizes
//       // If we have large families, we might need more tables to keep them together
//       const targetStandardFillRate = 0.85; // Target 85% fill rate for standard tables
      
//       // Account for large families if data is available
//       let largeFamily = 1;
//       if (guestAnalysis.largestFamilySize > options.standardTableCapacity * 0.7) {
//         // If we have families that would occupy most of a table, add extra tables
//         largeFamily = 1.15; // Add 15% more tables
//       }
      
//       const standardTableCount = Math.max(
//         1,
//         Math.ceil((standardCapacityNeeded / options.standardTableCapacity) * largeFamily / targetStandardFillRate)
//       );
      
//       console.log(`Creating ${standardTableCount} standard tables with capacity ${options.standardTableCapacity}`);
//       console.log(`For approximately ${standardGuestsEstimate} standard guests`);
  
//       // Create Standard tables
//       for (let i = 1; i <= standardTableCount; i++) {
//         const tableName = `Standard Table ${i}`;
//         tables[tableName] = {
//           name: tableName,
//           type: "Standard",
//           capacity: options.standardTableCapacity,
//           availableSeats: options.standardTableCapacity,
//           guests: [],
//         };
//         allocatedCapacity += options.standardTableCapacity;
//       }
//     }
  
//     // Log summary
//     const vipCapacity = Object.values(tables)
//       .filter(t => t.type === "VIP")
//       .reduce((sum, t) => sum + t.capacity, 0);
      
//     const accessibilityCapacity = Object.values(tables)
//       .filter(t => t.type === "Accessibility")
//       .reduce((sum, t) => sum + t.capacity, 0);
      
//     const standardCapacity = Object.values(tables)
//       .filter(t => t.type === "Standard")
//       .reduce((sum, t) => sum + t.capacity, 0);
  
//     console.log(`📊 Created tables with total capacity: ${allocatedCapacity} for ${guestAnalysis.totalGuests} guests`);
//     console.log(`    VIP capacity: ${vipCapacity}, Accessibility: ${accessibilityCapacity}, Standard: ${standardCapacity}`);
    
//     return tables;
//   }
/**
 * Create table configuration based on guest analysis with enhanced logging
 */
function createTableConfiguration(guestAnalysis, options) {
    console.log("🔍 DEBUG - Creating table configuration with analysis:", guestAnalysis);
    console.log("🔍 DEBUG - Using options:", options);
    
    const tables = {};
  
    // Calculate total capacity needed with buffer
    const totalCapacityNeeded = Math.ceil(
      guestAnalysis.totalGuests * (1 + options.extraCapacityBuffer / 100)
    );
    
    console.log(`🔍 DEBUG - Total capacity needed: ${totalCapacityNeeded} (includes ${options.extraCapacityBuffer}% buffer)`);
  
    // Track allocated capacity
    let allocatedCapacity = 0;
  
    // Step 1: Create VIP tables if needed and requested
    if (options.tableTypes.includes("VIP") && guestAnalysis.vipGuests > 0) {
      // Calculate VIP tables based on VIP count and desired fill ratio
      const fillRatio = 0.8; // Target 80% table capacity as a reasonable default
      const vipCapacityNeeded = Math.ceil(guestAnalysis.vipGuests / fillRatio);
      const vipTableCount = Math.ceil(vipCapacityNeeded / options.vipTableCapacity);
      
      console.log(`🔍 DEBUG - VIP calculation:
      * VIP guests: ${guestAnalysis.vipGuests}
      * Fill ratio: ${fillRatio}
      * VIP capacity needed: ${vipCapacityNeeded}
      * VIP table capacity: ${options.vipTableCapacity}
      * VIP table count calculated: ${vipTableCount}`);
      
      // Create VIP tables
      for (let i = 1; i <= vipTableCount; i++) {
        const tableName = `VIP Table ${i}`;
        tables[tableName] = {
          name: tableName,
          type: "VIP",
          capacity: options.vipTableCapacity,
          availableSeats: options.vipTableCapacity,
          guests: [],
        };
        allocatedCapacity += options.vipTableCapacity;
      }
    }
  
    // Step 2: Create Accessibility tables if needed and requested
    if (options.tableTypes.includes("Accessibility")) {
      // Calculate total guests needing accessibility features
      const disabledGuests = guestAnalysis.guestsWithDisabilities || 0;
      const priorityGuests = guestAnalysis.prioritySeatingGuests || 0;
      
      console.log(`🔍 DEBUG - Accessibility inputs:
      * Guests with disabilities: ${disabledGuests}
      * Guests with priority seating: ${priorityGuests}`);
      
      // Count half of priority seating guests toward accessibility needs
      const accessibilityNeedsCount = disabledGuests + Math.floor(priorityGuests / 2);
      
      // Calculate needed tables based on table capacity
      const accessibilityFillRatio = 0.7; // Lower ratio since these guests may need more space
      const accessibilityCapacityNeeded = Math.ceil(accessibilityNeedsCount / accessibilityFillRatio);
      const accessibilityTableCount = Math.ceil(accessibilityCapacityNeeded / options.accessibilityTableCapacity);
      
      console.log(`🔍 DEBUG - Accessibility calculation:
      * Accessibility needs count: ${accessibilityNeedsCount}
      * Fill ratio: ${accessibilityFillRatio}
      * Capacity needed: ${accessibilityCapacityNeeded}
      * Table capacity: ${options.accessibilityTableCapacity}
      * Table count calculated: ${accessibilityTableCount}`);
      
      // Create Accessibility tables
      for (let i = 1; i <= accessibilityTableCount; i++) {
        const tableName = `Accessibility Table ${i}`;
        tables[tableName] = {
          name: tableName,
          type: "Accessibility",
          capacity: options.accessibilityTableCapacity,
          availableSeats: options.accessibilityTableCapacity,
          guests: [],
        };
        allocatedCapacity += options.accessibilityTableCapacity;
      }
    }
  
    // Step 3: Create standard tables for remaining guests
    if (options.tableTypes.includes("Standard")) {
      // Estimate how many guests will need standard tables
      // First, estimate how many seats are available at special tables
      const specialTableCapacity = Object.values(tables)
        .filter(t => t.type === "VIP" || t.type === "Accessibility")
        .reduce((sum, t) => sum + t.capacity, 0);
      
      // Estimate special needs guests (VIPs and those with disabilities)
      const vipGuestsCount = guestAnalysis.vipGuests || 0;
      const disabledGuestsCount = guestAnalysis.guestsWithDisabilities || 0;
      const priorityGuestsCount = guestAnalysis.prioritySeatingGuests || 0;
      const specialNeedsGuests = vipGuestsCount + disabledGuestsCount;
      
      console.log(`🔍 DEBUG - Standard table inputs:
      * Special table capacity: ${specialTableCapacity}
      * VIP guests: ${vipGuestsCount}
      * Disabled guests: ${disabledGuestsCount}
      * Priority seating guests: ${priorityGuestsCount}
      * Total special needs guests: ${specialNeedsGuests}`);
      
      // Determine how many guests likely need standard tables
      // If we have more special tables than special needs guests, the remainder can accommodate some standard guests
      let standardGuestsEstimate = guestAnalysis.totalGuests;
      let specialTablesForSpecialNeeds = 0;
      
      if (specialTableCapacity > 0) {
        // Estimate that special tables will be filled to 85% with special needs guests
        specialTablesForSpecialNeeds = Math.min(specialNeedsGuests, specialTableCapacity * 0.85);
        standardGuestsEstimate = guestAnalysis.totalGuests - specialTablesForSpecialNeeds;
      }
      
      // Apply buffer to standard guests estimate
      const standardCapacityNeeded = Math.ceil(
        standardGuestsEstimate * (1 + options.extraCapacityBuffer / 100)
      );
      
      console.log(`🔍 DEBUG - Standard guests calculation:
      * Special tables filled with special needs: ${specialTablesForSpecialNeeds.toFixed(2)}
      * Standard guests estimate: ${standardGuestsEstimate.toFixed(2)}
      * With buffer: ${standardCapacityNeeded}`);
      
      // Calculate how many standard tables we need, considering family sizes
      // If we have large families, we might need more tables to keep them together
      const targetStandardFillRate = 0.85; // Target 85% fill rate for standard tables
      
      // Account for large families if data is available
      let largeFamily = 1;
      if (guestAnalysis.largestFamilySize > options.standardTableCapacity * 0.7) {
        // If we have families that would occupy most of a table, add extra tables
        largeFamily = 1.15; // Add 15% more tables
      }
      
      const standardTableCount = Math.max(
        1,
        Math.ceil((standardCapacityNeeded / options.standardTableCapacity) * largeFamily / targetStandardFillRate)
      );
      
      console.log(`🔍 DEBUG - Standard table calculation:
      * Standard capacity needed: ${standardCapacityNeeded}
      * Table capacity: ${options.standardTableCapacity}
      * Target fill rate: ${targetStandardFillRate}
      * Large family factor: ${largeFamily}
      * Raw table count: ${standardCapacityNeeded / options.standardTableCapacity}
      * Adjusted table count: ${(standardCapacityNeeded / options.standardTableCapacity) * largeFamily / targetStandardFillRate}
      * Final table count: ${standardTableCount}`);
  
      // Create Standard tables
      for (let i = 1; i <= standardTableCount; i++) {
        const tableName = `Standard Table ${i}`;
        tables[tableName] = {
          name: tableName,
          type: "Standard",
          capacity: options.standardTableCapacity,
          availableSeats: options.standardTableCapacity,
          guests: [],
        };
        allocatedCapacity += options.standardTableCapacity;
      }
    }
  
    // Log summary
    const vipCapacity = Object.values(tables)
      .filter(t => t.type === "VIP")
      .reduce((sum, t) => sum + t.capacity, 0);
      
    const accessibilityCapacity = Object.values(tables)
      .filter(t => t.type === "Accessibility")
      .reduce((sum, t) => sum + t.capacity, 0);
      
    const standardCapacity = Object.values(tables)
      .filter(t => t.type === "Standard")
      .reduce((sum, t) => sum + t.capacity, 0);
  
    console.log(`🔍 DEBUG - Final table allocation:
    * VIP tables: ${Object.values(tables).filter(t => t.type === "VIP").length} (${vipCapacity} seats)
    * Accessibility tables: ${Object.values(tables).filter(t => t.type === "Accessibility").length} (${accessibilityCapacity} seats)
    * Standard tables: ${Object.values(tables).filter(t => t.type === "Standard").length} (${standardCapacity} seats)
    * Total tables: ${Object.keys(tables).length}
    * Total capacity: ${allocatedCapacity} for ${guestAnalysis.totalGuests} guests
    * Buffer: ${((allocatedCapacity / guestAnalysis.totalGuests - 1) * 100).toFixed(2)}%`);
    
    return tables;
  }
  