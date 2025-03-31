import React, { useState, useEffect } from "react";
import {
  Settings,
  Users,
  LayoutGrid,
  AlertTriangle,
} from "lucide-react";
import TablesView from "./TablesView";
import GuestListView from "./GuestComponent/GuestListView";
import ValidationView from "./ValidationView";
import StatisticsPanel from "./StatisticsPanel";
import ConfigurationPanel from "./ConfigurationPanel";
import { createSeatingPlan } from "./seating-algorithm";
import SearchBar from "./Common/SearchBar";
import { guestsData } from "../../../../../seed";
import createHierarchicalSeatingPlan, { SEATING_STRATEGIES } from "../../../../../Seat";
import SeatingTest from "../../../HierarchicalSeatingPlanner/SeatingTest";

function SeatingManager({ initialGuests = [...guestsData], initialTables = {}, attireCategories = [] }) {

  // State for tab navigation
  const [activeTab, setActiveTab] = useState("config");
  
  // State for guests and tables
  const [guests, setGuests] = useState(initialGuests);
  
  // Full seating data state (includes tables, guests, and allGuests)
  const [seatingData, setSeatingData] = useState({
    seatingPlan: { tables: [] },
    stats: {},
    guests: initialGuests,
    allGuests: [...initialGuests] // Initialize with main guests
  });
  
  // Search functionality
  const [searchTerm, setSearchTerm] = useState("");
  
  // Algorithm state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [assignmentComplete, setAssignmentComplete] = useState(false);
  
  // Config state directly mapped to algorithm params
  const [config, setConfig] = useState({
    // Core relationship weights
    familyRelationshipWeight: 9,
    sideRelationshipWeight: 4,
    attireMatchingWeight: 3,
    
    // Priorities
    sideSeparationPriority: 7,
    rsvpPriority: 8,
    foodPreferencePriority: 5,
    attireMatchingPriority: 3,
    
    // Boolean flags
    prioritizeKeepingFamiliesTogether: true,
    strictSideSeparation: false,
    allowSplittingFamilies: true,
    balanceTableSizes: true,
    strictTableAssignment: false,
    includeEmptyTables: false,
    
    // Table capacities
    vipTableCapacity: 6,
    accessibilityTableCapacity: 6,
    standardTableCapacity: 8,
    minTableCapacity: 4,
    maxTableCapacity: 12,
    capacityBuffer: 10,
  });
  
  // Table types selection
  const [tableTypes, setTableTypes] = useState(["VIP", "Standard"]);
  
  // Validation
  const [validation, setValidation] = useState({ warnings: [] });
  
  // Guest analysis
  const [guestAnalysis, setGuestAnalysis] = useState(null);
  
  // Helper function to get all guests (including plus ones)
  const getAllGuests = (guestList) => {
    if (!guestList) return [];
    
    const allGuests = [...guestList];
    
    // Add additional guests
    guestList.forEach(guest => {
      if (guest.additionalGuests && guest.additionalGuests.length > 0) {
        // Add side and relationship info to plus ones if missing
        const plusOnes = guest.additionalGuests.map(plusOne => ({
          ...plusOne,
          side: plusOne.side || guest.side,
          relationshipToCouple: plusOne.relationshipToCouple || "Guest",
          isPlusOne: true
        }));
        allGuests.push(...plusOnes);
      }
    });
    
    return allGuests;
  };
  
  // Effect to analyze guests when they change
  useEffect(() => {
    if (guests && guests.length > 0) {
      const analysis = {
        totalGuests: getAllGuests(guests).length,
        mainGuestCount: guests.length,
        vipCount: guests.filter(g => g.isVip).length,
        disabilityCount: guests.filter(g => g.hasAccessibilityNeeds).length
      };
      setGuestAnalysis(analysis);
      
      // Update the allGuests list in seatingData
      setSeatingData(prev => ({
        ...prev,
        guests: guests,
        allGuests: getAllGuests(guests)
      }));
    }
  }, [guests]);

  const handleConfigChange = (setting, value) => {
    if (setting === 'batchUpdate') {
      // Handle batch update by replacing the entire config object
      setConfig(value);
      console.log("Batch config update applied:", value);
    } else {
      // Handle individual setting updates
      setConfig(prevConfig => {
        const newConfig = {
          ...prevConfig,
          [setting]: value
        };
        console.log(`Updated ${setting} to ${value}`, newConfig);
        return newConfig;
      });
    }
  };

  // Handle toggle of table types
  const toggleTableType = (type) => {
    if (tableTypes.includes(type)) {
      setTableTypes(tableTypes.filter(t => t !== type));
    } else {
      setTableTypes([...tableTypes, type]);
    }
  };

  // Generate seating plan using the algorithm
  // const generateSeatingPlan = () => {
  //   console.log("Guest data before generating plan:", guests);
  //   if (!guests || guests.length === 0) {
  //     setError("No guests available to assign.");
  //     return;
  //   }

  //   setLoading(true);
  //   setError(null);
    
  //   try {
  //     // Convert table types to the format expected by the algorithm
  //     const algorithmTableTypes = tableTypes.map(type => ({
  //       name: type,
  //       description: `${type} Tables`
  //     }));
      
  //     // Generate the seating plan
  //     const result = createSeatingPlan(
  //       guests,
  //       attireCategories,
  //       algorithmTableTypes,
  //       config
  //     );

  //     console.log("Generated seating plan:", result);
      
  //     // Update seating data with the full result
  //     setSeatingData({
  //       seatingPlan: result.seatingPlan,
  //       stats: result.stats,
  //       guests: result.guests || guests,
  //       allGuests: result.allGuests || getAllGuests(guests)
  //     });
      
  //     // Mark assignment as complete
  //     setAssignmentComplete(true);
  //     setSuccess(true);
      
  //     // Switch to tables view
  //     setTimeout(() => {
  //       setActiveTab("tables");
  //     }, 800);
      
  //   } catch (err) {
  //     console.error("Error generating seating plan:", err);
  //     setError("Failed to generate seating plan: " + (err.message || "Unknown error"));
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const generateSeatingPlan = () => {
    console.log("Guest data before generating plan:", guests);
    if (!guests || guests.length === 0) {
      setError("No guests available to assign.");
      return;
    }
  
    setLoading(true);
    setError(null);
    
    try {
      // Convert table types to the format expected by the algorithm
      const algorithmTableTypes = tableTypes.map(type => ({
        name: type,
        description: `${type} Tables`
      }));
      
      // Generate the seating plan using the hierarchical algorithm
      const result = createHierarchicalSeatingPlan(
        guests,
        attireCategories,
        algorithmTableTypes,
        config
      );
  
      console.log("Generated seating plan:", result);
      
      // Update seating data with the full result
      setSeatingData({
        seatingPlan: result.seatingPlan,
        stats: result.stats,
        quality: result.quality || {}, // Include quality metrics
        guests: result.guests || guests,
        allGuests: result.allGuests || getAllGuests(guests)
      });
      
      // Update validation warnings
      if (result.stats && result.stats.warnings) {
        setValidation({
          warnings: result.stats.warnings
        });
      }
      
      // Mark assignment as complete
      setAssignmentComplete(true);
      setSuccess(true);
      
      // Switch to tables view
      setTimeout(() => {
        setActiveTab("tables");
      }, 800);
      
    } catch (err) {
      console.error("Error generating seating plan:", err);
      setError("Failed to generate seating plan: " + (err.message || "Unknown error"));
    } finally {
      setLoading(false);
    }
  };

  // Reset seating
  const resetSeating = () => {
    setSeatingData({
      seatingPlan: { tables: [] },
      stats: {},
      guests: initialGuests,
      allGuests: getAllGuests(initialGuests)
    });
    setAssignmentComplete(false);
    setSuccess(false);
    setActiveTab("config");
  };

  // Create seating context for child components
  const seatingContext = {
    // Data
    tables: seatingData.seatingPlan?.tables || [],
    guests: seatingData.guests || guests,
    allGuests: seatingData.allGuests || getAllGuests(guests),
    stats: seatingData.stats || {},
    config,
    
    // Quality metrics
    quality: seatingData.quality || {
      overallScore: 0,
      familyIntegrityScore: 0,
      relationshipScore: 0
    },
    
    // Helper functions
    getTableColor: (table) => {
      // Handle both tableName string and table object
      const tableType = typeof table === 'string' 
        ? table 
        : (table?.type || '');
      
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
    
    // The critical guest lookup function
    getGuestById: (guestId) => {
      if (!guestId) return null;
      
      // First check main guests
      const mainGuest = seatingData.guests?.find(g => g.id === guestId);
      if (mainGuest) return mainGuest;
      
      // Then check in allGuests if available
      const allGuest = seatingData.allGuests?.find(g => g.id === guestId);
      if (allGuest) return allGuest;
      
      // If not found, check additionalGuests arrays
      let additionalGuest = null;
      seatingData.guests?.some(guest => {
        if (guest.additionalGuests) {
          const found = guest.additionalGuests.find(g => g.id === guestId);
          if (found) {
            additionalGuest = {
              ...found,
              side: found.side || guest.side,
              isPlusOne: true
            };
            return true;
          }
        }
        return false;
      });
      
      if (additionalGuest) return additionalGuest;
      
      // If still not found, return a placeholder
      return {
        id: guestId,
        name: guestId, // Use ID as name
        side: "Unknown",
        relationshipToCouple: "Guest"
      };
    },
    
    // Find which table a guest is assigned to
    findGuestTableAssignment: (guestId) => {
      if (!seatingData.seatingPlan || !seatingData.seatingPlan.tables) {
        return "Unassigned";
      }
      
      for (const table of seatingData.seatingPlan.tables) {
        if (table.guests && table.guests.includes(guestId)) {
          return table.id;
        }
      }
      return "Unassigned";
    },
    
    // Calculate seating statistics
    calculateStatistics: () => {
      if (!seatingData.seatingPlan || !seatingData.seatingPlan.tables) {
        return {
          utilization: 0,
          totalGuests: 0,
          availableSeats: 0,
          totalCapacity: 0,
          brideCount: 0,
          groomCount: 0
        };
      }
      
      const tables = seatingData.seatingPlan.tables;
      
      // Count guests
      const totalGuests = tables.reduce(
        (sum, table) => sum + (table.guests?.length || 0), 0
      );
      
      // Sum up capacities
      const totalCapacity = tables.reduce(
        (sum, table) => sum + (table.capacity || 0), 0
      );
      
      // Count guests by side
      let brideCount = 0;
      let groomCount = 0;
      
      tables.forEach(table => {
        if (table.guests) {
          table.guests.forEach(guestId => {
            const guest = seatingContext.getGuestById(guestId);
            if (guest) {
              if (guest.side === "Bride") brideCount++;
              else if (guest.side === "Groom") groomCount++;
            }
          });
        }
      });
      
      return {
        utilization: totalCapacity > 0 ? Math.round((totalGuests / totalCapacity) * 100) : 0,
        totalGuests,
        availableSeats: totalCapacity - totalGuests,
        totalCapacity,
        brideCount,
        groomCount
      };
    }
  };

  return (
    <div className="p-4 bg-white min-h-screen">
      {/* Header */}
      <div className="flex items-center mb-6">
        <div className="bg-primary-100 p-2 rounded-lg text-primary-600 mr-3">
          <Users size={20} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-neutral-800">
            Wedding Seating Manager
          </h2>
          <p className="text-neutral-500 text-sm">
            Create the perfect seating arrangement for your special day
          </p>
        </div>
      </div>

      {/* Search input for tables and guests views */}
      {(activeTab === "tables" || activeTab === "guests") && (
        <div className="mb-6">
          <SearchBar 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={`Search ${activeTab === "tables" ? "tables" : "guests"}...`}
          />
        </div>
      )}

      {/* Success message */}
      {assignmentComplete && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-800 rounded-lg flex items-center">
          <div className="p-1.5 bg-green-500 text-white rounded-full mr-3">
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div>
            <p className="font-medium">Assignment Complete!</p>
            <p className="text-sm">
              All guests have been successfully assigned to tables.
            </p>
          </div>
        </div>
      )}

      {/* Tabs navigation */}
      <div className="mb-6">
        <div className="flex space-x-2 border-b border-neutral-200">
          <TabButton
            label="Configuration"
            icon={<Settings size={16} />}
            tabId="config"
            activeTab={activeTab}
            onClick={() => setActiveTab("config")}
          />

          <TabButton
            label="Tables"
            icon={<LayoutGrid size={16} />}
            tabId="tables"
            activeTab={activeTab}
            onClick={() => setActiveTab("tables")}
            badge={seatingData.seatingPlan?.tables?.length || 0}
          />

          <TabButton
            label="Guest List"
            icon={<Users size={16} />}
            tabId="guests"
            activeTab={activeTab}
            onClick={() => setActiveTab("guests")}
            badge={seatingData.guests?.length || 0}
          />

          <TabButton
            label="Validation"
            icon={<AlertTriangle size={16} />}
            tabId="warnings"
            activeTab={activeTab}
            onClick={() => setActiveTab("warnings")}
            badge={
              validation && validation.warnings
                ? validation.warnings.length
                : null
            }
          />
        </div>
      </div>

      {/* Main content area */}
      <div className="mb-6 bg-white rounded-lg border border-neutral-200 overflow-hidden relative">
        {loading && (
          <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-500 border-t-transparent"></div>
          </div>
        )}

        <div className="p-6">
          {activeTab === "config" && (
            <ConfigurationPanel 
              config={config}
              onConfigChange={handleConfigChange}
              tableTypes={tableTypes}
              toggleTableType={toggleTableType}
              guestAnalysis={guestAnalysis}
              onGenerateSeatingPlan={generateSeatingPlan}
              loading={loading}
              success={success}
              error={error}
              seatingStrategies={SEATING_STRATEGIES}
            />
          )}

          {activeTab === "tables" && (
            <TablesView
              seatingContext={seatingContext}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />
          )}

          {activeTab === "guests" && (
            <GuestListView
              seatingContext={seatingContext}
              searchTerm={searchTerm}
            />
          )}

          {activeTab === "warnings" && (
            <ValidationView validation={validation} />
          )}
        </div>
      </div>
      <SeatingTest/>

      {/* Statistics */}
      {assignmentComplete && (
        <div className="bg-neutral-50 rounded-lg p-6 border border-neutral-200">
          <h3 className="text-lg font-semibold mb-4 text-neutral-800 flex items-center">
            <svg
              className="w-5 h-5 mr-2 text-primary-600"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M3 3a1 1 0 000 2h10a1 1 0 100-2H3zm0 4a1 1 0 000 2h6a1 1 0 100-2H3zm0 4a1 1 0 100 2h4a1 1 0 100-2H3z"
                clipRule="evenodd"
              />
            </svg>
            Seating Statistics
          </h3>
          <StatisticsPanel seatingContext={seatingContext} />
        </div>
      )}

      {/* Reset button */}
      {assignmentComplete && (
        <div className="flex justify-end mt-4">
          <button
            onClick={resetSeating}
            className="px-4 py-2 bg-neutral-100 text-neutral-700 font-medium rounded-lg border border-neutral-200 hover:bg-neutral-200 transition-colors flex items-center"
          >
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            Reset Assignments
          </button>
        </div>
      )}
    </div>
  );
}

// Simple tab button component
function TabButton({
  label,
  tabId,
  activeTab,
  onClick,
  badge = null,
  icon = null,
}) {
  return (
    <button
      onClick={onClick}
      className={`py-2.5 px-4 rounded-t-lg text-sm font-medium flex items-center transition-colors ${
        activeTab === tabId
          ? "bg-primary-600 text-white border-b-2 border-primary-600"
          : "text-neutral-600 hover:text-neutral-800 border-b-2 border-transparent"
      }`}
    >
      {icon && <span className="mr-2">{icon}</span>}
      {label}
      {badge !== null && badge > 0 && (
        <span className="ml-2 bg-neutral-100 text-neutral-600 px-2 py-0.5 rounded-full text-xs">
          {badge}
        </span>
      )}
    </button>
  );
}

export default SeatingManager;