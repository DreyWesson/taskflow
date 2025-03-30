// import { useState, useEffect, useCallback } from "react";
// import useSeating from "./useSeating";
// import { createSeatingPlan } from "../../../seating-algorithm";
// import { attireCategories, config, guestsData } from "../../../seed";


// function useSeatingManager(initialGuests = [], initialTables = {}) {
//   // UI state
//   const [searchTerm, setSearchTerm] = useState("");
//   const [success, setSuccess] = useState(false);
//   const [activeTab, setActiveTab] = useState("config"); // Start with config tab active
//   const [animateSuccess, setAnimateSuccess] = useState(false);
//   const [selectedStrategy, setSelectedStrategy] = useState("balanced");
//   const [showCustomSettings, setShowCustomSettings] = useState(false);
//   const [showAdvancedOptions, setShowAdvancedOptions] = useState(false);
//   const [showAdvanced, setShowAdvanced] = useState(false);
//   const [error, setError] = useState(null);
//   const [loadingTable, setLoadingTable] = useState(false);
//   const [guestAnalysis, setGuestAnalysis] = useState(null);



//   const countTotalGuests = (guestList) => {
//     let count = 0;
//     guestList.forEach((guest) => {
//       count++; // Count main guest
//       if (guest.plusOne) count++; // Count plus one
//       if (guest.subGuests) count += guest.subGuests.length; // Count sub guests
//     });
//     return count;
//   };

//   const countGuestsByType = (guestList, type) => {
//     let count = 0;
//     guestList.forEach((guest) => {
//       if (
//         guest.hierarchy &&
//         guest.hierarchy.toString().toLowerCase().includes(type)
//       )
//         count++;
//       if (
//         guest.plusOne &&
//         guest.plusOne.hierarchy &&
//         guest.plusOne.hierarchy.toString().toLowerCase().includes(type)
//       )
//         count++;
//       if (guest.subGuests) {
//         guest.subGuests.forEach((subGuest) => {
//           if (
//             subGuest.hierarchy &&
//             subGuest.hierarchy.toString().toLowerCase().includes(type)
//           )
//             count++;
//         });
//       }
//     });
//     return count;
//   };

//   const countGuestsByDisability = (guestList) => {
//     let count = 0;
//     guestList.forEach((guest) => {
//       if (guest.hasDisability) count++;
//       if (guest.plusOne && guest.plusOne.hasDisability) count++;
//       if (guest.subGuests) {
//         guest.subGuests.forEach((subGuest) => {
//           if (subGuest.hasDisability) count++;
//         });
//       }
//     });
//     return count;
//   };

//   const handleGenerateTables = () => {
//     if (!guests || guests.length === 0) return;

//     console.log(
//       "🔄 TableGenerator - Generate tables called with configuration:",
//       {
//         tableTypes,
//         capacities: tableCapacities,
//         guestCount: guestAnalysis?.totalGuests || 0,
//       }
//     );

//     setLoadingTable(true);

//     // Simulate API delay
//     setTimeout(() => {
//       try {
//         // Generate simple tables based on configuration
//         const generatedTables = generateSimpleTables(
//           tableTypes,
//           tableCapacities,
//           guests
//         );

//         // Set tables in the context
//         setTablesDirectly(generatedTables);

//         console.log(
//           "🔄 TableGenerator - Tables generated:",
//           Object.keys(generatedTables).map((key) => ({
//             name: key,
//             type: generatedTables[key].type,
//             capacity: generatedTables[key].capacity,
//           }))
//         );

//         // Show success
//         setSuccess(true);
//         setTimeout(() => setSuccess(false), 2000);
//         setError(null);
//       } catch (err) {
//         console.error("🔄 TableGenerator - Error generating tables:", err);
//         setError(
//           "Failed to generate tables: " + (err.message || "Unknown error")
//         );
//       } finally {
//         setLoadingTable(false);
//       }
//     }, 500);
//   };

//   const generateSimpleTables = (types, capacities, guests) => {
//     const tables = {};
//     let tableCount = 0;

//     // Calculate rough number of each table type needed
//     const totalGuests = guestAnalysis?.totalGuests || guests.length;
//     const vipCount = guestAnalysis?.vipCount || 0;
//     const disabilityCount = guestAnalysis?.disabilityCount || 0;
//     const regularCount = totalGuests - vipCount - disabilityCount;

//     // Generate VIP tables
//     if (types.includes("VIP") && vipCount > 0) {
//       const vipTablesNeeded = Math.ceil(vipCount / capacities.vipTableCapacity);
//       for (let i = 0; i < vipTablesNeeded; i++) {
//         const tableName = `VIP Table ${i + 1}`;
//         tables[tableName] = {
//           type: "VIP",
//           capacity: capacities.vipTableCapacity,
//           availableSeats: capacities.vipTableCapacity,
//           guests: [],
//         };
//         tableCount++;
//       }
//     }

//     // Generate Accessibility tables
//     if (types.includes("Accessibility") && disabilityCount > 0) {
//       const accessibilityTablesNeeded = Math.ceil(
//         disabilityCount / capacities.accessibilityTableCapacity
//       );
//       for (let i = 0; i < accessibilityTablesNeeded; i++) {
//         const tableName = `Accessibility Table ${i + 1}`;
//         tables[tableName] = {
//           type: "Accessibility",
//           capacity: capacities.accessibilityTableCapacity,
//           availableSeats: capacities.accessibilityTableCapacity,
//           guests: [],
//         };
//         tableCount++;
//       }
//     }

//     // Generate Standard tables
//     if (types.includes("Standard") && regularCount > 0) {
//       const standardTablesNeeded = Math.ceil(
//         regularCount / capacities.standardTableCapacity
//       );
//       for (let i = 0; i < standardTablesNeeded; i++) {
//         const tableName = `Table ${i + 1}`;
//         tables[tableName] = {
//           type: "Standard",
//           capacity: capacities.standardTableCapacity,
//           availableSeats: capacities.standardTableCapacity,
//           guests: [],
//         };
//         tableCount++;
//       }
//     }

//     // Ensure at least one table is created if none were made
//     if (tableCount === 0 && types.includes("Standard")) {
//       tables["Table 1"] = {
//         type: "Standard",
//         capacity: capacities.standardTableCapacity,
//         availableSeats: capacities.standardTableCapacity,
//         guests: [],
//       };
//     }

//     return tables;
//   };

//   const toggleTableType = (type) => {
//     console.log("🔄 TableGenerator - Toggle table type:", type);
//     if (tableTypes.includes(type)) {
//       // Don't allow removing all table types
//       if (tableTypes.length > 1) {
//         setTableTypes(tableTypes.filter((t) => t !== type));
//       }
//     } else {
//       setTableTypes([...tableTypes, type]);
//     }
//   };

//   const updateCapacity = (key, delta) => {
//     console.log(
//       `🔄 TableGenerator - Update capacity: ${key} ${
//         delta > 0 ? "+" : ""
//       }${delta}`
//     );
//     setTableCapacities((prev) => {
//       // Calculate the new value
//       const newValue = Math.max(2, prev[key] + delta);

//       // Enforce min/max relationships
//       if (key === "minCapacity" && newValue > prev.maxCapacity) {
//         return { ...prev, [key]: prev.maxCapacity };
//       }
//       if (key === "maxCapacity" && newValue < prev.minCapacity) {
//         return { ...prev, [key]: prev.minCapacity };
//       }

//       return { ...prev, [key]: newValue };
//     });
//   };

//   // Use our custom hook for business logic
//   const seatingContext = useSeating(initialGuests, initialTables);
//   const {
//     validation,
//     loading,
//     assignmentComplete,
//     handleResetAssignments,
//     handleAutoAssign,
//     guests,
//     tables,
//     applyPreset,
//     updateSetting,
//     settings,
//     setTablesDirectly,
//   } = seatingContext;

//   // Initialize with the default strategy
//   useEffect(() => {
//     // Apply the initial strategy when component mounts
//     // applyPreset(selectedStrategy);
//   }, []);

//   // Show animation when assignment completes
//   useEffect(() => {
//     if (assignmentComplete) {
//       setAnimateSuccess(true);
//       const timer = setTimeout(() => setAnimateSuccess(false), 1000);
//       return () => clearTimeout(timer);
//     }
//   }, [assignmentComplete]);

//   // Handler to change seating strategy
//   const handleStrategyChange = (strategy) => {
//     setSelectedStrategy(strategy);
//     applyPreset(strategy);
//   };

//   // Handler to auto-assign and switch tabs
//   const handleAssignAndSwitchTab = () => {
//     // Ensure the selected strategy is applied before running auto-assignment
//     // applyPreset(selectedStrategy);
//     createSeatingPlan(guestsData, attireCategories, tableTypes, config);
//     handleGenerateTables();
//     handleAutoAssign();
//     setActiveTab("tables"); // Switch to tables view after assignment
//   };

//   // Handler to reset assignments and switch tabs
//   const handleResetAndSwitchTab = () => {
//     handleResetAssignments();
//     setActiveTab("config"); // Switch back to config tab
//     setShowCustomSettings(false); // Reset to show strategy cards view
//   };

//   // Handler for custom settings changes
//   const handleCustomSettingChange = (category, name, value) => {
//     updateSetting(category, name, value);
//   };

//   const [tableTypes, setTableTypes] = useState([
//     "VIP",
//     "Accessibility",
//     "Standard",
//   ]);
//   const [tableCapacities, setTableCapacities] = useState({
//     defaultCapacity: 8,
//     maxCapacity: 12,
//     minCapacity: 4,
//     vipTableCapacity: 6,
//     accessibilityTableCapacity: 6,
//     standardTableCapacity: 8,
//     extraCapacityBuffer: 10,
//   });

//   useEffect(() => {
//     if (guests && guests.length > 0) {
//       // Simple analysis based on guest data
//       const analysis = {
//         totalGuests: countTotalGuests(guests),
//         mainGuestCount: guests.length,
//         vipCount: countGuestsByType(guests, "vip"),
//         disabilityCount: countGuestsByDisability(guests),
//       };
//       setGuestAnalysis(analysis);
//     }
//   }, [guests]);
//   return {activeTab,assignmentComplete, guests,validation,loading,showCustomSettings,showAdvanced,guestAnalysis,tableTypes,tableCapacities,handleGenerateTables,success,loadingTable,error,selectedStrategy,settings,handleAssignAndSwitchTab,searchTerm,seatingContext,setSearchTerm,animateSuccess,tables,handleResetAndSwitchTab,setShowAdvanced,toggleTableType,handleCustomSettingChange,handleStrategyChange, setTableCapacities,updateCapacity,setShowCustomSettings,showAdvancedOptions,setActiveTab,setShowAdvancedOptions}
// }

// export default useSeatingManager;

import { useState, useEffect, useCallback, useMemo } from "react";
import { createSeatingPlan } from "../../../seating-algorithm";
import { attireCategories, config, guestsData } from "../../../seed";

function useSeatingManager(initialGuests = guestsData, initialTables = {}) {
  // UI state
  const [searchTerm, setSearchTerm] = useState("");
  const [success, setSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState("config");
  const [animateSuccess, setAnimateSuccess] = useState(false);
  const [selectedStrategy, setSelectedStrategy] = useState("balanced");
  const [showCustomSettings, setShowCustomSettings] = useState(false);
  const [showAdvancedOptions, setShowAdvancedOptions] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [error, setError] = useState(null);
  const [loadingTable, setLoadingTable] = useState(false);
  const [guestAnalysis, setGuestAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [assignmentComplete, setAssignmentComplete] = useState(false);
  const [validation, setValidation] = useState({ warnings: [] });

  // Data state
  const [guests, setGuests] = useState(initialGuests);
  const [seatingData, setSeatingData] = useState({
    seatingPlan: { tables: [] },
    stats: {},
    guests: initialGuests,
    allGuests: [] // Will be populated when needed
  });

  // Settings state
  const [settings, setSettings] = useState({
    keepFamiliesTogether: true,
    strictHierarchySeparation: false,
    allowSplitFamilies: true,
    balanceTables: true,
    priorityWeights: {
      familyGroup: 9,
      hierarchy: 7,
      side: 5,
      disability: 10,
      prioritySeating: 8,
      rsvpStatus: 6,
      foodChoice: 4,
      attire: 3,
      tablePreference: 2
    }
  });

  // Table configuration state
  const [tableTypes, setTableTypes] = useState([
    "VIP",
    "Accessibility", 
    "Standard"
  ]);
  
  const [tableCapacities, setTableCapacities] = useState({
    defaultCapacity: 8,
    maxCapacity: 12,
    minCapacity: 4,
    vipTableCapacity: 6,
    accessibilityTableCapacity: 6,
    standardTableCapacity: 8,
    extraCapacityBuffer: 10,
  });

  // Extract tables from seating data for easier access
  const tables = useMemo(() => {
    return seatingData.seatingPlan?.tables || [];
  }, [seatingData.seatingPlan]);

  // Guest analysis functions
  const countTotalGuests = useCallback((guestList) => {
    if (!guestList) return 0;
    
    let count = 0;
    guestList.forEach((guest) => {
      count++; // Count main guest
      if (guest.additionalGuests) count += guest.additionalGuests.length;
    });
    return count;
  }, []);

  const countGuestsByType = useCallback((guestList, type) => {
    if (!guestList) return 0;
    
    let count = 0;
    guestList.forEach((guest) => {
      if (guest.isVip) count++;
      
      if (guest.additionalGuests) {
        guest.additionalGuests.forEach((additionalGuest) => {
          // Plus ones usually inherit VIP status from primary guest
          if (guest.isVip) count++;
        });
      }
    });
    return count;
  }, []);

  const countGuestsByDisability = useCallback((guestList) => {
    if (!guestList) return 0;
    
    let count = 0;
    guestList.forEach((guest) => {
      if (guest.hasAccessibilityNeeds || guest.accessibility) count++;
      
      if (guest.additionalGuests) {
        guest.additionalGuests.forEach((additionalGuest) => {
          if (additionalGuest.hasAccessibilityNeeds || additionalGuest.accessibility) count++;
        });
      }
    });
    return count;
  }, []);

  // Analyze guests when they change
  useEffect(() => {
    if (guests && guests.length > 0) {
      const analysis = {
        totalGuests: countTotalGuests(guests),
        mainGuestCount: guests.length,
        vipCount: countGuestsByType(guests, "vip"),
        disabilityCount: countGuestsByDisability(guests)
      };
      setGuestAnalysis(analysis);
    }
  }, [guests, countTotalGuests, countGuestsByType, countGuestsByDisability]);

  // Helper functions for table generation
  const generateSimpleTables = (types, capacities, guestList) => {
    // Calculate rough number of each table type needed
    const totalGuests = guestAnalysis?.totalGuests || countTotalGuests(guestList);
    const vipCount = guestAnalysis?.vipCount || countGuestsByType(guestList, "vip");
    const disabilityCount = guestAnalysis?.disabilityCount || countGuestsByDisability(guestList);
    const regularCount = totalGuests - vipCount - disabilityCount;

    // Create array to store generated tables
    const generatedTables = [];
    let tableCount = 0;

    // Generate VIP tables
    if (types.includes("VIP") && vipCount > 0) {
      const vipTablesNeeded = Math.ceil(vipCount / capacities.vipTableCapacity);
      for (let i = 0; i < vipTablesNeeded; i++) {
        const tableId = `vip-table-${i + 1}`;
        generatedTables.push({
          id: tableId,
          type: "VIP Table",
          capacity: capacities.vipTableCapacity,
          guests: [],
          remainingCapacity: capacities.vipTableCapacity
        });
        tableCount++;
      }
    }

    // Generate Accessibility tables
    if (types.includes("Accessibility") && disabilityCount > 0) {
      const accessibilityTablesNeeded = Math.ceil(
        disabilityCount / capacities.accessibilityTableCapacity
      );
      for (let i = 0; i < accessibilityTablesNeeded; i++) {
        const tableId = `accessibility-table-${i + 1}`;
        generatedTables.push({
          id: tableId,
          type: "Accessibility Table",
          capacity: capacities.accessibilityTableCapacity,
          guests: [],
          remainingCapacity: capacities.accessibilityTableCapacity
        });
        tableCount++;
      }
    }

    // Generate Standard tables
    if (types.includes("Standard") && regularCount > 0) {
      const standardTablesNeeded = Math.ceil(
        regularCount / capacities.standardTableCapacity
      );
      for (let i = 0; i < standardTablesNeeded; i++) {
        const tableId = `standard-table-${i + 1}`;
        generatedTables.push({
          id: tableId,
          type: "Standard Table",
          capacity: capacities.standardTableCapacity,
          guests: [],
          remainingCapacity: capacities.standardTableCapacity
        });
        tableCount++;
      }
    }

    // Ensure at least one table is created if none were made
    if (tableCount === 0 && types.includes("Standard")) {
      generatedTables.push({
        id: "standard-table-1",
        type: "Standard Table",
        capacity: capacities.standardTableCapacity,
        guests: [],
        remainingCapacity: capacities.standardTableCapacity
      });
    }

    return generatedTables;
  };

  // Handle toggling table types
  const toggleTableType = (type) => {
    if (tableTypes.includes(type)) {
      // Don't allow removing all table types
      if (tableTypes.length > 1) {
        setTableTypes(tableTypes.filter(t => t !== type));
      }
    } else {
      setTableTypes([...tableTypes, type]);
    }
  };

  // Handle updating table capacities
  const updateCapacity = (key, delta) => {
    setTableCapacities(prev => {
      // Calculate the new value
      const newValue = Math.max(2, prev[key] + delta);

      // Enforce min/max relationships
      if (key === "minCapacity" && newValue > prev.maxCapacity) {
        return { ...prev, [key]: prev.maxCapacity };
      }
      if (key === "maxCapacity" && newValue < prev.minCapacity) {
        return { ...prev, [key]: prev.minCapacity };
      }

      return { ...prev, [key]: newValue };
    });
  };

  // Handle generating tables
  const handleGenerateTables = async () => {
    if (!guests || guests.length === 0) {
      setError("No guests available to assign.");
      return;
    }

    setLoadingTable(true);
    setError(null);

    try {
      // Convert tableTypes to the required format for seating algorithm
      const algorithmTableTypes = tableTypes.map(type => ({
        name: type,
        description: `${type} Tables`
      }));

      // Generate the seating plan
      const result = createSeatingPlan(
        guests,
        attireCategories,
        algorithmTableTypes,
        config
      );

      // Update the seating data with the result
      setSeatingData({
        seatingPlan: result.seatingPlan,
        stats: result.stats,
        guests: result.guests,
        allGuests: result.allGuests || []
      });

      // Mark assignment as complete
      setAssignmentComplete(true);
      setSuccess(true);

      // Show success animation
      setAnimateSuccess(true);
      setTimeout(() => setAnimateSuccess(false), 1000);

      // Switch to tables view
      setTimeout(() => {
        setActiveTab("tables");
      }, 800);
    } catch (err) {
      console.error("Error generating seating plan:", err);
      setError("Failed to generate seating plan: " + (err.message || "Unknown error"));
    } finally {
      setLoadingTable(false);
    }
  };

  // Handle seating strategy changes
  const handleStrategyChange = (strategy) => {
    setSelectedStrategy(strategy);
    
    // Apply preset settings based on selected strategy
    switch (strategy) {
      case "balanced":
        setSettings({
          ...settings,
          keepFamiliesTogether: true,
          strictHierarchySeparation: false,
          priorityWeights: {
            ...settings.priorityWeights,
            familyGroup: 7,
            hierarchy: 7,
            side: 7,
            disability: 7,
            prioritySeating: 7
          }
        });
        break;
      case "family":
        setSettings({
          ...settings,
          keepFamiliesTogether: true,
          allowSplitFamilies: false,
          priorityWeights: {
            ...settings.priorityWeights,
            familyGroup: 10,
            hierarchy: 5,
            side: 7
          }
        });
        break;
      case "hierarchy":
        setSettings({
          ...settings,
          strictHierarchySeparation: true,
          priorityWeights: {
            ...settings.priorityWeights,
            hierarchy: 10,
            familyGroup: 6,
            side: 8
          }
        });
        break;
      case "accessibility":
        setSettings({
          ...settings,
          priorityWeights: {
            ...settings.priorityWeights,
            disability: 10,
            familyGroup: 8,
            hierarchy: 6,
            side: 5
          }
        });
        break;
    }
  };

  // Handle custom setting changes
  const handleCustomSettingChange = (category, name, value) => {
    if (category) {
      setSettings({
        ...settings,
        [category]: {
          ...settings[category],
          [name]: value
        }
      });
    } else {
      setSettings({
        ...settings,
        [name]: value
      });
    }
  };

  // Handle auto-assign and switch tabs
  const handleAssignAndSwitchTab = () => {
    handleGenerateTables();
  };

  // Handle reset and switch tabs
  const handleResetAndSwitchTab = () => {
    setSeatingData({
      seatingPlan: { tables: [] },
      stats: {},
      guests: initialGuests,
      allGuests: []
    });
    setAssignmentComplete(false);
    setSuccess(false);
    setActiveTab("config");
    setShowCustomSettings(false);
  };

  // Create seating context for child components
  const seatingContext = {
    tables: seatingData.seatingPlan?.tables || [],
    guests: seatingData.guests || guests,
    allGuests: seatingData.allGuests || [],
    
    // Helper functions
    getTableColor: (tableName) => {
      if (!tableName) return "border-gray-500";
      
      // If tableName is an object (a table), extract its type
      const tableType = typeof tableName === 'object' ? tableName.type : 
        // Otherwise, find the table by name and get its type
        seatingData.seatingPlan?.tables?.find(t => t.id === tableName)?.type || "";
      
      if (tableType.includes("VIP")) return "border-red-500";
      if (tableType.includes("Head")) return "border-purple-500";
      if (tableType.includes("Family")) return "border-blue-500";
      if (tableType.includes("Accessibility")) return "border-blue-500";
      return "border-green-500";
    },
    
    getGuestSideColor: (side) => {
      if (side === "Bride") return "bg-pink-500";
      if (side === "Groom") return "bg-blue-500";
      if (side === "Both") return "bg-purple-500";
      return "bg-gray-500";
    },
    
    // Convert the seating data format to match the expected format for your components
    getGuestById: (guestId) => {
      // First, check in main guests
      const mainGuest = seatingData.guests?.find(g => g.id === guestId);
      if (mainGuest) return mainGuest;
      
      // Then, check in all guests if available
      const allGuest = seatingData.allGuests?.find(g => g.id === guestId);
      if (allGuest) return allGuest;
      
      // If not found, check the additionalGuests arrays in each main guest
      let additionalGuest = null;
      seatingData.guests?.some(guest => {
        if (guest.additionalGuests) {
          const found = guest.additionalGuests.find(g => g.id === guestId);
          if (found) {
            additionalGuest = found;
            return true;
          }
        }
        return false;
      });
      
      if (additionalGuest) return additionalGuest;
      
      // If still not found, return a placeholder
      return {
        id: guestId,
        name: guestId, // Use ID as fallback name
        side: "Unknown",
        relationshipToCouple: "Guest"
      };
    }
  };

  return {
    // UI state
    activeTab,
    assignmentComplete,
    loading,
    loadingTable,
    showCustomSettings,
    showAdvanced,
    showAdvancedOptions,
    success,
    animateSuccess,
    searchTerm,
    error,
    
    // Data
    guests,
    tables,
    guestAnalysis,
    seatingContext,
    validation,
    
    // Configuration
    tableTypes,
    tableCapacities,
    selectedStrategy,
    settings,
    
    // Actions
    setActiveTab,
    setSearchTerm,
    setShowCustomSettings,
    setShowAdvanced,
    setShowAdvancedOptions,
    setTableCapacities,
    
    // Handlers
    handleAssignAndSwitchTab,
    handleResetAndSwitchTab,
    handleGenerateTables,
    handleStrategyChange,
    handleCustomSettingChange,
    toggleTableType,
    updateCapacity
  };
}

export default useSeatingManager;