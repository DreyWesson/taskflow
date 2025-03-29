import { useState, useEffect, useCallback } from "react";
import useSeating from "./useSeating";
import { createSeatingPlan } from "../../../seating-algorithm";
import { attireCategories, config, guestsData } from "../../../seed";


function useSeatingManager(initialGuests = [], initialTables = {}) {
  // UI state
  const [searchTerm, setSearchTerm] = useState("");
  const [success, setSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState("config"); // Start with config tab active
  const [animateSuccess, setAnimateSuccess] = useState(false);
  const [selectedStrategy, setSelectedStrategy] = useState("balanced");
  const [showCustomSettings, setShowCustomSettings] = useState(false);
  const [showAdvancedOptions, setShowAdvancedOptions] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [error, setError] = useState(null);
  const [loadingTable, setLoadingTable] = useState(false);
  const [guestAnalysis, setGuestAnalysis] = useState(null);



  const countTotalGuests = (guestList) => {
    let count = 0;
    guestList.forEach((guest) => {
      count++; // Count main guest
      if (guest.plusOne) count++; // Count plus one
      if (guest.subGuests) count += guest.subGuests.length; // Count sub guests
    });
    return count;
  };

  const countGuestsByType = (guestList, type) => {
    let count = 0;
    guestList.forEach((guest) => {
      if (
        guest.hierarchy &&
        guest.hierarchy.toString().toLowerCase().includes(type)
      )
        count++;
      if (
        guest.plusOne &&
        guest.plusOne.hierarchy &&
        guest.plusOne.hierarchy.toString().toLowerCase().includes(type)
      )
        count++;
      if (guest.subGuests) {
        guest.subGuests.forEach((subGuest) => {
          if (
            subGuest.hierarchy &&
            subGuest.hierarchy.toString().toLowerCase().includes(type)
          )
            count++;
        });
      }
    });
    return count;
  };

  const countGuestsByDisability = (guestList) => {
    let count = 0;
    guestList.forEach((guest) => {
      if (guest.hasDisability) count++;
      if (guest.plusOne && guest.plusOne.hasDisability) count++;
      if (guest.subGuests) {
        guest.subGuests.forEach((subGuest) => {
          if (subGuest.hasDisability) count++;
        });
      }
    });
    return count;
  };

  const handleGenerateTables = () => {
    if (!guests || guests.length === 0) return;

    console.log(
      "🔄 TableGenerator - Generate tables called with configuration:",
      {
        tableTypes,
        capacities: tableCapacities,
        guestCount: guestAnalysis?.totalGuests || 0,
      }
    );

    setLoadingTable(true);

    // Simulate API delay
    setTimeout(() => {
      try {
        // Generate simple tables based on configuration
        const generatedTables = generateSimpleTables(
          tableTypes,
          tableCapacities,
          guests
        );

        // Set tables in the context
        setTablesDirectly(generatedTables);

        console.log(
          "🔄 TableGenerator - Tables generated:",
          Object.keys(generatedTables).map((key) => ({
            name: key,
            type: generatedTables[key].type,
            capacity: generatedTables[key].capacity,
          }))
        );

        // Show success
        setSuccess(true);
        setTimeout(() => setSuccess(false), 2000);
        setError(null);
      } catch (err) {
        console.error("🔄 TableGenerator - Error generating tables:", err);
        setError(
          "Failed to generate tables: " + (err.message || "Unknown error")
        );
      } finally {
        setLoadingTable(false);
      }
    }, 500);
  };

  const generateSimpleTables = (types, capacities, guests) => {
    const tables = {};
    let tableCount = 0;

    // Calculate rough number of each table type needed
    const totalGuests = guestAnalysis?.totalGuests || guests.length;
    const vipCount = guestAnalysis?.vipCount || 0;
    const disabilityCount = guestAnalysis?.disabilityCount || 0;
    const regularCount = totalGuests - vipCount - disabilityCount;

    // Generate VIP tables
    if (types.includes("VIP") && vipCount > 0) {
      const vipTablesNeeded = Math.ceil(vipCount / capacities.vipTableCapacity);
      for (let i = 0; i < vipTablesNeeded; i++) {
        const tableName = `VIP Table ${i + 1}`;
        tables[tableName] = {
          type: "VIP",
          capacity: capacities.vipTableCapacity,
          availableSeats: capacities.vipTableCapacity,
          guests: [],
        };
        tableCount++;
      }
    }

    // Generate Accessibility tables
    if (types.includes("Accessibility") && disabilityCount > 0) {
      const accessibilityTablesNeeded = Math.ceil(
        disabilityCount / capacities.accessibilityTableCapacity
      );
      for (let i = 0; i < accessibilityTablesNeeded; i++) {
        const tableName = `Accessibility Table ${i + 1}`;
        tables[tableName] = {
          type: "Accessibility",
          capacity: capacities.accessibilityTableCapacity,
          availableSeats: capacities.accessibilityTableCapacity,
          guests: [],
        };
        tableCount++;
      }
    }

    // Generate Standard tables
    if (types.includes("Standard") && regularCount > 0) {
      const standardTablesNeeded = Math.ceil(
        regularCount / capacities.standardTableCapacity
      );
      for (let i = 0; i < standardTablesNeeded; i++) {
        const tableName = `Table ${i + 1}`;
        tables[tableName] = {
          type: "Standard",
          capacity: capacities.standardTableCapacity,
          availableSeats: capacities.standardTableCapacity,
          guests: [],
        };
        tableCount++;
      }
    }

    // Ensure at least one table is created if none were made
    if (tableCount === 0 && types.includes("Standard")) {
      tables["Table 1"] = {
        type: "Standard",
        capacity: capacities.standardTableCapacity,
        availableSeats: capacities.standardTableCapacity,
        guests: [],
      };
    }

    return tables;
  };

  const toggleTableType = (type) => {
    console.log("🔄 TableGenerator - Toggle table type:", type);
    if (tableTypes.includes(type)) {
      // Don't allow removing all table types
      if (tableTypes.length > 1) {
        setTableTypes(tableTypes.filter((t) => t !== type));
      }
    } else {
      setTableTypes([...tableTypes, type]);
    }
  };

  const updateCapacity = (key, delta) => {
    console.log(
      `🔄 TableGenerator - Update capacity: ${key} ${
        delta > 0 ? "+" : ""
      }${delta}`
    );
    setTableCapacities((prev) => {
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

  // Use our custom hook for business logic
  const seatingContext = useSeating(initialGuests, initialTables);
  const {
    validation,
    loading,
    assignmentComplete,
    handleResetAssignments,
    handleAutoAssign,
    guests,
    tables,
    applyPreset,
    updateSetting,
    settings,
    setTablesDirectly,
  } = seatingContext;

  // Initialize with the default strategy
  useEffect(() => {
    // Apply the initial strategy when component mounts
    // applyPreset(selectedStrategy);
  }, []);

  // Show animation when assignment completes
  useEffect(() => {
    if (assignmentComplete) {
      setAnimateSuccess(true);
      const timer = setTimeout(() => setAnimateSuccess(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [assignmentComplete]);

  // Handler to change seating strategy
  const handleStrategyChange = (strategy) => {
    setSelectedStrategy(strategy);
    applyPreset(strategy);
  };

  // Handler to auto-assign and switch tabs
  const handleAssignAndSwitchTab = () => {
    // Ensure the selected strategy is applied before running auto-assignment
    // applyPreset(selectedStrategy);
    createSeatingPlan(guestsData, attireCategories, tableTypes, config);
    handleGenerateTables();
    handleAutoAssign();
    setActiveTab("tables"); // Switch to tables view after assignment
  };

  // Handler to reset assignments and switch tabs
  const handleResetAndSwitchTab = () => {
    handleResetAssignments();
    setActiveTab("config"); // Switch back to config tab
    setShowCustomSettings(false); // Reset to show strategy cards view
  };

  // Handler for custom settings changes
  const handleCustomSettingChange = (category, name, value) => {
    updateSetting(category, name, value);
  };

  const [tableTypes, setTableTypes] = useState([
    "VIP",
    "Accessibility",
    "Standard",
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

  useEffect(() => {
    if (guests && guests.length > 0) {
      // Simple analysis based on guest data
      const analysis = {
        totalGuests: countTotalGuests(guests),
        mainGuestCount: guests.length,
        vipCount: countGuestsByType(guests, "vip"),
        disabilityCount: countGuestsByDisability(guests),
      };
      setGuestAnalysis(analysis);
    }
  }, [guests]);
  return {activeTab,assignmentComplete, guests,validation,loading,showCustomSettings,showAdvanced,guestAnalysis,tableTypes,tableCapacities,handleGenerateTables,success,loadingTable,error,selectedStrategy,settings,handleAssignAndSwitchTab,searchTerm,seatingContext,setSearchTerm,animateSuccess,tables,handleResetAndSwitchTab,setShowAdvanced,toggleTableType,handleCustomSettingChange,handleStrategyChange, setTableCapacities,updateCapacity,setShowCustomSettings,showAdvancedOptions,setActiveTab,setShowAdvancedOptions}
}

export default useSeatingManager;