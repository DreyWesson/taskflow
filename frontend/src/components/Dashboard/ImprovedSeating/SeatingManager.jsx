import React, { useState, useEffect } from 'react';
import { sampleGuests, sampleTables, presets } from '../EventSeating/seed';
// import { assignSeating } from './SeatingAssignment';

// Import components
import ConfigPanel from './ConfigPanel';
import TableList from './TableComponent';
import GuestList from './GuestList';
import ValidationPanel from './ValidationPanel';
import StatisticsPanel from './StatisticsPanel';
import { assignSeating } from '../EventSeating/AssignmentTracker';

function Seating({ initialGuests = [], initialTables = {} }) {
  // State management
  const [guests, setGuests] = useState(initialGuests);
  const [tables, setTables] = useState(initialTables);
  const [validation, setValidation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [assignmentComplete, setAssignmentComplete] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('config'); // Start with config tab active
  const [advancedVisible, setAdvancedVisible] = useState(false);
  const [currentPreset, setCurrentPreset] = useState('balanced');
  const [settings, setSettings] = useState(presets.balanced); // Start with balanced preset

  // Load default data if not provided
  useEffect(() => {
    console.log("useEffect for loading default data");
    
    if (initialGuests.length === 0) {
      console.log("Loading sample guests");
      setGuests(sampleGuests);
    }
    
    if (Object.keys(initialTables).length === 0) {
      console.log("Loading sample tables");
      setTables(sampleTables);
    }
  }, [initialGuests, initialTables]);

  // Handle auto assignment with current settings
  const handleAutoAssign = () => {
    console.log("=== Starting Auto-Assignment Process ===");
    console.log("Current settings:", settings);
    
    setLoading(true);
    
    // Using setTimeout to prevent UI from freezing
    setTimeout(() => {
      try {
        // Run the seating algorithm
        const result = assignSeating(guests, tables, settings);
        
        // Update state with results
        setTables(result.tables);
        setValidation(result.validation);
        setAssignmentComplete(true);
        setActiveTab('tables'); // Switch to tables view
      } catch (error) {
        console.error("Error assigning seats:", error);
        alert("There was an error assigning seats. Check the console for more details.");
      } finally {
        setLoading(false);
        console.log("=== Auto-Assignment Process Complete ===");
      }
    }, 100);
  };

  // Calculate seating statistics
  const calculateStatistics = (assignedTables) => {
    console.log("Calculating statistics");
    
    const stats = {
      totalGuests: 0,
      totalAssigned: 0,
      totalCapacity: 0,
      availableSeats: 0,
      utilization: 0,
      brideCount: 0,
      groomCount: 0
    };
    
    // Count total guests, capacity and utilization
    Object.entries(assignedTables).forEach(([tableName, table]) => {
      const tableGuests = table.guests || [];
      stats.totalGuests += tableGuests.length;
      stats.totalCapacity += table.capacity || 0;
      stats.availableSeats += table.availableSeats || 0;
      
      // Count bride/groom distribution
      tableGuests.forEach(guest => {
        if (guest.side === 'Bride') stats.brideCount++;
        else if (guest.side === 'Groom') stats.groomCount++;
      });
    });
    
    stats.totalAssigned = stats.totalGuests;
    stats.utilization = Math.round((stats.totalAssigned / stats.totalCapacity) * 100);
    
    return stats;
  };

  // Get color for table based on type
  const getTableColor = (tableName) => {
    if (tableName.includes('VIP')) return 'border-red-400';
    if (tableName.includes('Accessibility')) return 'border-blue-400';
    return 'border-green-400';
  };

  // Get color for guest side (bride/groom)
  const getGuestSideColor = (side) => {
    if (side === 'Bride') return 'bg-pink-500';
    if (side === 'Groom') return 'bg-blue-500';
    return 'bg-gray-500';
  };

  // Debug function to inspect table content
  const debugTable = (tableName, table) => {
    console.log(`Table ${tableName}:`, {
      capacity: table.capacity,
      availableSeats: table.availableSeats,
      guestCount: table.guests ? table.guests.length : 0
    });
  };

  // Reset all table assignments
  const handleResetAssignments = () => {
    console.log("Resetting all table assignments");
    
    const resetTables = {};
    
    // Reset each table to empty
    Object.entries(tables).forEach(([tableName, table]) => {
      resetTables[tableName] = {
        ...table,
        availableSeats: table.capacity,
        guests: []
      };
    });
    
    setTables(resetTables);
    setAssignmentComplete(false);
    setValidation(null);
    setActiveTab('config'); // Go back to config tab after reset
  };

  // Update settings value
  const updateSetting = (category, name, value) => {
    setSettings(prev => {
      if (category) {
        return {
          ...prev,
          [category]: {
            ...prev[category],
            [name]: value
          }
        };
      } else {
        return {
          ...prev,
          [name]: value
        };
      }
    });
  };

  // Apply a preset configuration
  const applyPreset = (presetName) => {
    if (presets[presetName]) {
      setSettings(presets[presetName]);
      setCurrentPreset(presetName);
    }
  };

  // Reset to default settings
  const resetSettings = () => {
    setSettings({
      keepFamiliesTogether: true,
      priorityWeights: {
        familyGroup: 15,
        hierarchy: 10,
        disability: 9,
        prioritySeating: 8,
        side: 7,
        foodChoice: 5,
        attire: 3,
        rsvpStatus: 8,
        tablePreference: 6
      },
      strictHierarchySeparation: false,
      allowSplitFamilies: true,
      balanceTables: true
    });
    setCurrentPreset('');
  };

  // Render the appropriate content based on active tab
  const renderTabContent = () => {
    switch (activeTab) {
      case 'config':
        return (
          <ConfigPanel 
            settings={settings}
            updateSetting={updateSetting}
            applyPreset={applyPreset}
            resetSettings={resetSettings}
            currentPreset={currentPreset}
            advancedVisible={advancedVisible}
            setAdvancedVisible={setAdvancedVisible}
            handleAutoAssign={handleAutoAssign}
            loading={loading}
          />
        );
      case 'tables':
        return (
          <TableList 
            tables={tables}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            getTableColor={getTableColor}
            getGuestSideColor={getGuestSideColor}
            debugTable={debugTable}
          />
        );
      case 'guests':
        return (
          <GuestList 
            guests={guests}
            tables={tables}
            getGuestSideColor={getGuestSideColor}
          />
        );
      case 'warnings':
        return (
          <ValidationPanel validation={validation} />
        );
      default:
        return <div>Select a tab to continue</div>;
    }
  };

  // Main render method
  return (
    <div className="p-4 bg-white min-h-screen">
      {/* Header */}
      <div className="mb-4 flex justify-between items-center">
        <h2 className="text-xl font-bold">Wedding Seating Manager</h2>
        {assignmentComplete && (
          <button
            onClick={handleResetAssignments}
            className="px-4 py-2 bg-gray-100 text-gray-800 font-medium rounded border hover:bg-gray-200 transition-colors"
          >
            RESET ASSIGNMENTS
          </button>
        )}
      </div>
      
      {/* Assignment complete message */}
      {assignmentComplete && (
        <div className="mb-4 p-4 bg-green-50 border border-green-200 text-green-800 rounded flex items-center">
          <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          <div>
            <p className="font-medium">Assignment complete!</p>
            <p className="text-sm">All guests have been assigned to tables based on your settings.</p>
          </div>
        </div>
      )}
      
      {/* Tabs navigation */}
      <div className="border-b border-gray-200 mb-4">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('config')}
            className={`${
              activeTab === 'config'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
          >
            Configuration
          </button>
          <button
            onClick={() => setActiveTab('tables')}
            className={`${
              activeTab === 'tables'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
            disabled={!assignmentComplete}
          >
            Tables
            {assignmentComplete && (
              <span className="ml-2 bg-gray-100 text-gray-800 px-2 py-0.5 rounded-full text-xs">
                {Object.keys(tables).length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('guests')}
            className={`${
              activeTab === 'guests'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
          >
            Guest List
          </button>
          <button
            onClick={() => setActiveTab('warnings')}
            className={`${
              activeTab === 'warnings'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
            disabled={!validation}
          >
            Validation
            {validation && validation.warnings && validation.warnings.length > 0 && (
              <span className="ml-2 bg-gray-100 text-gray-800 px-2 py-0.5 rounded-full text-xs">
                {validation.warnings.length}
              </span>
            )}
          </button>
        </nav>
      </div>
      
      {/* Main content area */}
      <div className="mb-6">
        {renderTabContent()}
      </div>
      
      {/* Statistics */}
      {assignmentComplete && (
        <StatisticsPanel tables={tables} calculateStatistics={calculateStatistics} />
      )}
    </div>
  );
}

export default Seating;