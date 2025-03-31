import React, { useState, useEffect } from 'react';
import { assignSeating } from './AssignmentTracker';
import { presets, sampleGuests, sampleTables } from './seed';

function SeatingManager({ initialGuests = [], initialTables = {} }) {
  // State management
  const [guests, setGuests] = useState(initialGuests);
  const [tables, setTables] = useState(initialTables);
  const [validation, setValidation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [assignmentComplete, setAssignmentComplete] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('tables');
  const [configVisible, setConfigVisible] = useState(false);
  const [settings, setSettings] = useState({
    keepFamiliesTogether: true,
    priorityWeights: {
      hierarchy: 10,
      disability: 9,
      side: 7,
      food: 5,
      attire: 3
    }
  });

  // Add state for advanced options
const [advancedVisible, setAdvancedVisible] = useState(false);

// Predefined presets


// Apply a preset configuration
const applyPreset = (presetName) => {
  if (presets[presetName]) {
    setSettings(presets[presetName]);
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
};

  // Load default data if not provided
  useEffect(() => {
    if (initialGuests.length === 0) {
      loadSampleGuestData();
    }
  }, []);
  useEffect(() => {

    if (Object.keys(initialTables).length === 0) {
      // Setup default tables based on screenshot
      setTables(() => sampleTables);
    }
  }, []);

  // Load sample guest data
  const loadSampleGuestData = () => {
    // Sample data would be loaded here
    // For now, using static sample data
    setGuests(() => sampleGuests);
  };

const handleAutoAssign = () => {
    setLoading(true);
    
    // Using setTimeout to prevent UI from freezing
    setTimeout(() => {
      try {
        // Run the seating algorithm
        const result = assignSeating(guests, tables);
        
        // Update state with results - do this once, not multiple times
        setTables(result.tables);
        setValidation(result.validation);
        setAssignmentComplete(true);
        
        // Don't call calculateStatistics separately since it just returns a value
        // and doesn't need to trigger state updates
      } catch (error) {
        console.error("Error assigning seats:", error);
      } finally {
        setLoading(false);
      }
    }, 100);
  };

  // Calculate seating statistics
  // const calculateStatistics = (assignedTables) => {
  //   const stats = {
  //     totalGuests: 0,
  //     totalAssigned: 0,
  //     totalCapacity: 0,
  //     availableSeats: 0,
  //     utilization: 0
  //   };
    
  //   // Count total guests, capacity and utilization
  //   Object.values(assignedTables).forEach(table => {
  //     stats.totalGuests += table.guests.length;
  //     stats.totalCapacity += table.capacity;
  //     stats.availableSeats += table.availableSeats;
  //   });
    
  //   stats.totalAssigned = stats.totalGuests;
  //   stats.utilization = Math.round((stats.totalAssigned / stats.totalCapacity) * 100);
    
  //   return stats;
  // };
  /**
 * Calculate statistics for display in the UI
 * @returns {Object} Statistics object with calculated metrics
 */
calculateStatistics() {
  // Initialize default values to prevent NaN
  const stats = {
    utilization: 0,
    totalCapacity: 0,
    availableSeats: 0,
    brideCount: 0,
    groomCount: 0,
    totalGuests: 0
  };
  
  // Ensure tables array exists
  if (!this.tables || !Array.isArray(this.tables) || this.tables.length === 0) {
    return stats;
  }
  
  // Calculate total capacity and filled seats
  let totalCapacity = 0;
  let filledSeats = 0;
  
  this.tables.forEach(table => {
    if (table.capacity) {
      totalCapacity += table.capacity;
    }
    
    if (table.guests && Array.isArray(table.guests)) {
      filledSeats += table.guests.length;
    }
  });
  
  // Calculate metrics
  stats.totalCapacity = totalCapacity;
  stats.availableSeats = Math.max(0, totalCapacity - filledSeats);
  stats.utilization = totalCapacity > 0 ? Math.round((filledSeats / totalCapacity) * 100) : 0;
  
  // Count guests by side if allGuests is available
  if (this.allGuests && Array.isArray(this.allGuests)) {
    stats.totalGuests = this.allGuests.length;
    
    // Count by side
    this.allGuests.forEach(guest => {
      if (guest.side === "Bride") {
        stats.brideCount++;
      } else if (guest.side === "Groom") {
        stats.groomCount++;
      }
    });
  }
  
  return stats;
}

  // Filter tables based on search term
  const getFilteredTables = () => {
    if (!searchTerm) return tables;
    
    const filteredTables = {};
    Object.entries(tables).forEach(([tableName, table]) => {
      if (tableName.toLowerCase().includes(searchTerm.toLowerCase())) {
        filteredTables[tableName] = table;
      }
    });
    
    return filteredTables;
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

  // Reset all table assignments
  const handleResetAssignments = () => {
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
  };

  // Handle manual guest reassignment (drag and drop would be implemented here)
  const handleMoveGuest = (guestName, fromTable, toTable) => {
    if (!tables[fromTable] || !tables[toTable]) return;
    
    // Find the guest in the source table
    const guestIndex = tables[fromTable].guests.findIndex(g => g.name === guestName);
    if (guestIndex === -1) return;
    
    // Check if target table has space
    if (tables[toTable].availableSeats <= 0) return;
    
    // Create updated tables object
    const updatedTables = {...tables};
    
    // Get the guest and remove from source table
    const guest = {...updatedTables[fromTable].guests[guestIndex]};
    updatedTables[fromTable].guests.splice(guestIndex, 1);
    updatedTables[fromTable].availableSeats++;
    
    // Add to target table
    updatedTables[toTable].guests.push(guest);
    updatedTables[toTable].availableSeats--;
    
    // Update state
    setTables(updatedTables);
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
  const ConfigPanel = () => {
    if (!configVisible) return null;
    
    return (
      <div className="mb-6 p-6 bg-gray-50 rounded-lg shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg text-gray-700 font-medium">Seating Configuration</h3>
          <button className="text-gray-400 hover:text-gray-500">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 5L5 15M5 5L15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        
        <div className="mb-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.keepFamiliesTogether}
              onChange={e => updateSetting(null, 'keepFamiliesTogether', e.target.checked)}
              className="rounded text-blue-400 focus:ring-blue-200"
            />
            <span className="text-gray-600">Prioritize keeping families together</span>
          </label>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* First column - Seating Priorities */}
          <div>
            <h4 className="font-medium text-gray-600 mb-3">Seating Priorities</h4>
            <div className="space-y-5">
              <div>
                <label className="flex justify-between mb-1">
                  <span className="block text-sm text-gray-500">Family Group</span>
                  <span className="text-sm text-gray-500">{settings.priorityWeights.familyGroup}</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="15"
                  value={settings.priorityWeights.familyGroup}
                  onChange={e => updateSetting('priorityWeights', 'familyGroup', parseInt(e.target.value))}
                  className="w-full accent-blue-400"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>Not Important</span>
                  <span>Very Important</span>
                </div>
              </div>
              
              <div>
                <label className="flex justify-between mb-1">
                  <span className="block text-sm text-gray-500">Hierarchy (VIP Status)</span>
                  <span className="text-sm text-gray-500">{settings.priorityWeights.hierarchy}</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="15"
                  value={settings.priorityWeights.hierarchy}
                  onChange={e => updateSetting('priorityWeights', 'hierarchy', parseInt(e.target.value))}
                  className="w-full accent-blue-400"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>Not Important</span>
                  <span>Very Important</span>
                </div>
              </div>
              
              <div>
                <label className="flex justify-between mb-1">
                  <span className="block text-sm text-gray-500">Side (Bride/Groom)</span>
                  <span className="text-sm text-gray-500">{settings.priorityWeights.side}</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="15"
                  value={settings.priorityWeights.side}
                  onChange={e => updateSetting('priorityWeights', 'side', parseInt(e.target.value))}
                  className="w-full accent-blue-400"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>Mix Freely</span>
                  <span>Keep Separate</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Second column - Special Needs */}
          <div>
            <h4 className="font-medium text-gray-600 mb-3">Special Needs & Preferences</h4>
            <div className="space-y-5">
              <div>
                <label className="flex justify-between mb-1">
                  <span className="block text-sm text-gray-500">Disability Accommodation</span>
                  <span className="text-sm text-gray-500">{settings.priorityWeights.disability}</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="15"
                  value={settings.priorityWeights.disability}
                  onChange={e => updateSetting('priorityWeights', 'disability', parseInt(e.target.value))}
                  className="w-full accent-blue-400"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>Optional</span>
                  <span>Mandatory</span>
                </div>
              </div>
              
              <div>
                <label className="flex justify-between mb-1">
                  <span className="block text-sm text-gray-500">Priority Seating</span>
                  <span className="text-sm text-gray-500">{settings.priorityWeights.prioritySeating}</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="15"
                  value={settings.priorityWeights.prioritySeating}
                  onChange={e => updateSetting('priorityWeights', 'prioritySeating', parseInt(e.target.value))}
                  className="w-full accent-blue-400"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>Ignore</span>
                  <span>Respect</span>
                </div>
              </div>
              
              <div>
                <label className="flex justify-between mb-1">
                  <span className="block text-sm text-gray-500">RSVP Status</span>
                  <span className="text-sm text-gray-500">{settings.priorityWeights.rsvpStatus}</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="15"
                  value={settings.priorityWeights.rsvpStatus}
                  onChange={e => updateSetting('priorityWeights', 'rsvpStatus', parseInt(e.target.value))}
                  className="w-full accent-blue-400"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>Equal</span>
                  <span>Confirmed First</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Third row - Preference Matching */}
        <div className="mt-6">
          <h4 className="font-medium text-gray-600 mb-3">Preference Matching</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className="flex justify-between mb-1">
                <span className="block text-sm text-gray-500">Food Choice</span>
                <span className="text-sm text-gray-500">{settings.priorityWeights.foodChoice}</span>
              </label>
              <input
                type="range"
                min="0"
                max="10"
                value={settings.priorityWeights.foodChoice}
                onChange={e => updateSetting('priorityWeights', 'foodChoice', parseInt(e.target.value))}
                className="w-full accent-blue-400"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>Ignore</span>
                <span>Group</span>
              </div>
            </div>
            
            <div>
              <label className="flex justify-between mb-1">
                <span className="block text-sm text-gray-500">Attire</span>
                <span className="text-sm text-gray-500">{settings.priorityWeights.attire}</span>
              </label>
              <input
                type="range"
                min="0"
                max="10"
                value={settings.priorityWeights.attire}
                onChange={e => updateSetting('priorityWeights', 'attire', parseInt(e.target.value))}
                className="w-full accent-blue-400"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>Mix</span>
                <span>Match</span>
              </div>
            </div>
            
            <div>
              <label className="flex justify-between mb-1">
                <span className="block text-sm text-gray-500">Table Preference</span>
                <span className="text-sm text-gray-500">{settings.priorityWeights.tablePreference || 0}</span>
              </label>
              <input
                type="range"
                min="0"
                max="10"
                value={settings.priorityWeights.tablePreference || 0}
                onChange={e => updateSetting('priorityWeights', 'tablePreference', parseInt(e.target.value))}
                className="w-full accent-blue-400"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>Ignore</span>
                <span>Honor</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Presets and Actions */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button 
            onClick={() => applyPreset('balanced')}
            className="px-3 py-1 text-sm text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
          >
            Balanced
          </button>
          <button 
            onClick={() => applyPreset('familyFocused')}
            className="px-3 py-1 text-sm text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
          >
            Family Focused
          </button>
          <button 
            onClick={() => applyPreset('hierarchyFocused')}
            className="px-3 py-1 text-sm text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
          >
            Hierarchy Focused
          </button>
          <button 
            onClick={() => applyPreset('accessibilityFocused')}
            className="px-3 py-1 text-sm text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
          >
            Accessibility Focused
          </button>
          <button 
            onClick={() => resetSettings()}
            className="px-3 py-1 text-sm text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors ml-auto"
          >
            Reset to Default
          </button>
        </div>
        
        {/* Advanced Options */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <h4 className="font-medium text-gray-600">Advanced Options</h4>
            <button 
              onClick={() => setAdvancedVisible(!advancedVisible)}
              className="text-sm text-blue-400 hover:text-blue-500"
            >
              {advancedVisible ? 'Hide' : 'Show'}
            </button>
          </div>
          
          {advancedVisible && (
            <div className="mt-3 space-y-3">
              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.strictHierarchySeparation}
                    onChange={e => updateSetting(null, 'strictHierarchySeparation', e.target.checked)}
                    className="rounded text-blue-400 focus:ring-blue-200"
                  />
                  <span className="text-sm text-gray-500">Strict hierarchy separation (don't mix VIPs with general guests)</span>
                </label>
              </div>
              
              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.allowSplitFamilies}
                    onChange={e => updateSetting(null, 'allowSplitFamilies', e.target.checked)}
                    className="rounded text-blue-400 focus:ring-blue-200"
                  />
                  <span className="text-sm text-gray-500">Allow splitting families when necessary</span>
                </label>
              </div>
              
              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.balanceTables}
                    onChange={e => updateSetting(null, 'balanceTables', e.target.checked)}
                    className="rounded text-blue-400 focus:ring-blue-200"
                  />
                  <span className="text-sm text-gray-500">Balance table sizes (distribute guests evenly)</span>
                </label>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };
  // const ConfigPanel = () => {
  //   if (!configVisible) return null;
    
  //   return (
  //     <div className="mb-6 p-4 bg-white rounded shadow">
  //       <h3 className="text-lg font-medium mb-3">Seating Configuration</h3>
        
  //       <div className="mb-4">
  //         <label className="flex items-center gap-2 cursor-pointer">
  //           <input
  //             type="checkbox"
  //             checked={settings.keepFamiliesTogether}
  //             onChange={e => updateSetting(null, 'keepFamiliesTogether', e.target.checked)}
  //             className="rounded"
  //           />
  //           <span>Prioritize keeping families together</span>
  //         </label>
  //       </div>
        
  //       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  //         {/* First column - Seating Priorities */}
  //         <div>
  //           <h4 className="font-medium mb-2">Seating Priorities</h4>
  //           <div className="space-y-4">
  //             <div>
  //               <label className="flex justify-between">
  //                 <span className="block text-sm">Family Group</span>
  //                 <span className="text-sm font-medium">{settings.priorityWeights.familyGroup}</span>
  //               </label>
  //               <input
  //                 type="range"
  //                 min="0"
  //                 max="15"
  //                 value={settings.priorityWeights.familyGroup}
  //                 onChange={e => updateSetting('priorityWeights', 'familyGroup', parseInt(e.target.value))}
  //                 className="w-full"
  //               />
  //               <div className="flex justify-between text-xs text-gray-500">
  //                 <span>Not Important</span>
  //                 <span>Very Important</span>
  //               </div>
  //             </div>
              
  //             <div>
  //               <label className="flex justify-between">
  //                 <span className="block text-sm">Hierarchy (VIP Status)</span>
  //                 <span className="text-sm font-medium">{settings.priorityWeights.hierarchy}</span>
  //               </label>
  //               <input
  //                 type="range"
  //                 min="0"
  //                 max="15"
  //                 value={settings.priorityWeights.hierarchy}
  //                 onChange={e => updateSetting('priorityWeights', 'hierarchy', parseInt(e.target.value))}
  //                 className="w-full"
  //               />
  //               <div className="flex justify-between text-xs text-gray-500">
  //                 <span>Not Important</span>
  //                 <span>Very Important</span>
  //               </div>
  //             </div>
              
  //             <div>
  //               <label className="flex justify-between">
  //                 <span className="block text-sm">Side (Bride/Groom)</span>
  //                 <span className="text-sm font-medium">{settings.priorityWeights.side}</span>
  //               </label>
  //               <input
  //                 type="range"
  //                 min="0"
  //                 max="15"
  //                 value={settings.priorityWeights.side}
  //                 onChange={e => updateSetting('priorityWeights', 'side', parseInt(e.target.value))}
  //                 className="w-full"
  //               />
  //               <div className="flex justify-between text-xs text-gray-500">
  //                 <span>Mix Freely</span>
  //                 <span>Keep Separate</span>
  //               </div>
  //             </div>
  //           </div>
  //         </div>
          
  //         {/* Second column - Special Needs */}
  //         <div>
  //           <h4 className="font-medium mb-2">Special Needs & Preferences</h4>
  //           <div className="space-y-4">
  //             <div>
  //               <label className="flex justify-between">
  //                 <span className="block text-sm">Disability Accommodation</span>
  //                 <span className="text-sm font-medium">{settings.priorityWeights.disability}</span>
  //               </label>
  //               <input
  //                 type="range"
  //                 min="0"
  //                 max="15"
  //                 value={settings.priorityWeights.disability}
  //                 onChange={e => updateSetting('priorityWeights', 'disability', parseInt(e.target.value))}
  //                 className="w-full"
  //               />
  //               <div className="flex justify-between text-xs text-gray-500">
  //                 <span>Optional</span>
  //                 <span>Mandatory</span>
  //               </div>
  //             </div>
              
  //             <div>
  //               <label className="flex justify-between">
  //                 <span className="block text-sm">Priority Seating</span>
  //                 <span className="text-sm font-medium">{settings.priorityWeights.prioritySeating}</span>
  //               </label>
  //               <input
  //                 type="range"
  //                 min="0"
  //                 max="15"
  //                 value={settings.priorityWeights.prioritySeating}
  //                 onChange={e => updateSetting('priorityWeights', 'prioritySeating', parseInt(e.target.value))}
  //                 className="w-full"
  //               />
  //               <div className="flex justify-between text-xs text-gray-500">
  //                 <span>Ignore</span>
  //                 <span>Respect</span>
  //               </div>
  //             </div>
              
  //             <div>
  //               <label className="flex justify-between">
  //                 <span className="block text-sm">RSVP Status</span>
  //                 <span className="text-sm font-medium">{settings.priorityWeights.rsvpStatus}</span>
  //               </label>
  //               <input
  //                 type="range"
  //                 min="0"
  //                 max="15"
  //                 value={settings.priorityWeights.rsvpStatus}
  //                 onChange={e => updateSetting('priorityWeights', 'rsvpStatus', parseInt(e.target.value))}
  //                 className="w-full"
  //               />
  //               <div className="flex justify-between text-xs text-gray-500">
  //                 <span>Equal</span>
  //                 <span>Confirmed First</span>
  //               </div>
  //             </div>
  //           </div>
  //         </div>
  //       </div>
        
  //       {/* Third row - Preference Matching */}
  //       <div className="mt-6">
  //         <h4 className="font-medium mb-2">Preference Matching</h4>
  //         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
  //           <div>
  //             <label className="flex justify-between">
  //               <span className="block text-sm">Food Choice</span>
  //               <span className="text-sm font-medium">{settings.priorityWeights.foodChoice}</span>
  //             </label>
  //             <input
  //               type="range"
  //               min="0"
  //               max="10"
  //               value={settings.priorityWeights.foodChoice}
  //               onChange={e => updateSetting('priorityWeights', 'foodChoice', parseInt(e.target.value))}
  //               className="w-full"
  //             />
  //             <div className="flex justify-between text-xs text-gray-500">
  //               <span>Ignore</span>
  //               <span>Group</span>
  //             </div>
  //           </div>
            
  //           <div>
  //             <label className="flex justify-between">
  //               <span className="block text-sm">Attire</span>
  //               <span className="text-sm font-medium">{settings.priorityWeights.attire}</span>
  //             </label>
  //             <input
  //               type="range"
  //               min="0"
  //               max="10"
  //               value={settings.priorityWeights.attire}
  //               onChange={e => updateSetting('priorityWeights', 'attire', parseInt(e.target.value))}
  //               className="w-full"
  //             />
  //             <div className="flex justify-between text-xs text-gray-500">
  //               <span>Mix</span>
  //               <span>Match</span>
  //             </div>
  //           </div>
            
  //           <div>
  //             <label className="flex justify-between">
  //               <span className="block text-sm">Table Preference</span>
  //               <span className="text-sm font-medium">{settings.priorityWeights.tablePreference || 0}</span>
  //             </label>
  //             <input
  //               type="range"
  //               min="0"
  //               max="10"
  //               value={settings.priorityWeights.tablePreference || 0}
  //               onChange={e => updateSetting('priorityWeights', 'tablePreference', parseInt(e.target.value))}
  //               className="w-full"
  //             />
  //             <div className="flex justify-between text-xs text-gray-500">
  //               <span>Ignore</span>
  //               <span>Honor</span>
  //             </div>
  //           </div>
  //         </div>
  //       </div>
        
  //       {/* Presets and Actions */}
  //       <div className="mt-6 flex flex-wrap gap-2">
  //         <button 
  //           onClick={() => applyPreset('balanced')}
  //           className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200"
  //         >
  //           Balanced
  //         </button>
  //         <button 
  //           onClick={() => applyPreset('familyFocused')}
  //           className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200"
  //         >
  //           Family Focused
  //         </button>
  //         <button 
  //           onClick={() => applyPreset('hierarchyFocused')}
  //           className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200"
  //         >
  //           Hierarchy Focused
  //         </button>
  //         <button 
  //           onClick={() => applyPreset('accessibilityFocused')}
  //           className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200"
  //         >
  //           Accessibility Focused
  //         </button>
  //         <button 
  //           onClick={() => resetSettings()}
  //           className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200 ml-auto"
  //         >
  //           Reset to Default
  //         </button>
  //       </div>
        
  //       {/* Advanced Options */}
  //       <div className="mt-6 pt-4 border-t border-gray-200">
  //         <div className="flex items-center justify-between">
  //           <h4 className="font-medium">Advanced Options</h4>
  //           <button 
  //             onClick={() => setAdvancedVisible(!advancedVisible)}
  //             className="text-sm text-blue-600 hover:text-blue-800"
  //           >
  //             {advancedVisible ? 'Hide' : 'Show'}
  //           </button>
  //         </div>
          
  //         {advancedVisible && (
  //           <div className="mt-3 space-y-3">
  //             <div>
  //               <label className="flex items-center gap-2 cursor-pointer">
  //                 <input
  //                   type="checkbox"
  //                   checked={settings.strictHierarchySeparation}
  //                   onChange={e => updateSetting(null, 'strictHierarchySeparation', e.target.checked)}
  //                   className="rounded"
  //                 />
  //                 <span className="text-sm">Strict hierarchy separation (don't mix VIPs with general guests)</span>
  //               </label>
  //             </div>
              
  //             <div>
  //               <label className="flex items-center gap-2 cursor-pointer">
  //                 <input
  //                   type="checkbox"
  //                   checked={settings.allowSplitFamilies}
  //                   onChange={e => updateSetting(null, 'allowSplitFamilies', e.target.checked)}
  //                   className="rounded"
  //                 />
  //                 <span className="text-sm">Allow splitting families when necessary</span>
  //               </label>
  //             </div>
              
  //             <div>
  //               <label className="flex items-center gap-2 cursor-pointer">
  //                 <input
  //                   type="checkbox"
  //                   checked={settings.balanceTables}
  //                   onChange={e => updateSetting(null, 'balanceTables', e.target.checked)}
  //                   className="rounded"
  //                 />
  //                 <span className="text-sm">Balance table sizes (distribute guests evenly)</span>
  //               </label>
  //             </div>
  //           </div>
  //         )}
  //       </div>
  //     </div>
  //   );
  // };

  // Render table cards
  const renderTables = () => {
    const filteredTables = getFilteredTables();
    
    return Object.entries(filteredTables).map(([tableName, table]) => {
      const filledPercentage = ((table.capacity - table.availableSeats) / table.capacity) * 100;
      
      return (
        <div 
          key={tableName} 
          className={`mb-6 border-l-4 ${getTableColor(tableName)} p-4 bg-white rounded shadow`}
        >
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-medium">{tableName}</h3>
            <div className="flex gap-2">
              <button className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200">VIEW</button>
              <button className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200">EDIT</button>
            </div>
          </div>
          
          <div className="text-sm text-gray-600">
            {table.capacity - table.availableSeats} seats • {table.availableSeats} available
          </div>
          
          <div className="text-sm text-gray-600">
            {filledPercentage.toFixed(0)}% filled
          </div>
          
          {table.guests.length > 0 && (
            <div className="mt-3">
              <h4 className="font-medium text-sm mb-1">Assigned Guests:</h4>
              <ul className="text-sm text-gray-700 space-y-1">
                {table.guests.map((guest, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${getGuestSideColor(guest.side)}`}></span>
                    <span>{guest.name}</span>
                    <span className="text-xs text-gray-500">({guest.hierarchy || 'Guest'})</span>
                    {guest.hasDisability && (
                      <span className="text-xs bg-blue-100 text-blue-800 px-1 rounded">Accessibility</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      );
    });
  };

  // Render guest list
  const renderGuestList = () => {
    if (activeTab !== 'guests') return null;
    
    // Flatten guest list for easier display
    const flattenedGuests = [];
    guests.forEach(guest => {
      flattenedGuests.push({...guest, isMainGuest: true});
      
      if (guest.subGuests) {
        guest.subGuests.forEach(subGuest => {
          flattenedGuests.push({
            ...subGuest, 
            isMainGuest: false,
            mainGuest: guest.name
          });
        });
      }
    });
    
    return (
      <div className="bg-white rounded shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Side
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Table
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {flattenedGuests.map((guest, idx) => {
              // Find which table this guest is assigned to
              let assignedTable = "Not assigned";
              
              Object.entries(tables).forEach(([tableName, table]) => {
                if (table.guests.some(g => g.name === guest.name)) {
                  assignedTable = tableName;
                }
              });
              
              return (
                <tr key={idx} className={guest.isMainGuest ? '' : 'bg-gray-50'}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className={`flex-shrink-0 h-2 w-2 rounded-full ${getGuestSideColor(guest.side)}`}></div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {guest.isMainGuest ? guest.name : `↳ ${guest.name}`}
                        </div>
                        <div className="text-xs text-gray-500">{guest.hierarchy}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-900">{guest.side}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      guest.rsvpStatus === 'Confirmed' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {guest.rsvpStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {assignedTable}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  };

  // Render validation warnings
  const renderWarnings = () => {
    if (activeTab !== 'warnings' || !validation) return null;
    
    return (
      <div className="bg-white rounded shadow p-4">
        {validation.issues.length > 0 && (
          <div className="mb-4">
            <h3 className="text-lg font-medium text-red-700 mb-2">Issues</h3>
            <ul className="space-y-2">
              {validation.issues.map((issue, idx) => (
                <li key={idx} className="flex items-start gap-2 text-red-700">
                  <svg className="h-5 w-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  <span>{issue.message}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        
        {validation.warnings.length > 0 && (
          <div>
            <h3 className="text-lg font-medium text-yellow-700 mb-2">Warnings</h3>
            <ul className="space-y-2">
              {validation.warnings.map((warning, idx) => (
                <li key={idx} className="flex items-start gap-2 text-yellow-700">
                  <svg className="h-5 w-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  <span>{warning.message}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        
        {validation.issues.length === 0 && validation.warnings.length === 0 && (
          <div className="text-green-700">
            <p>No issues or warnings found with the current seating arrangement.</p>
          </div>
        )}
      </div>
    );
  };

  // Render statistics
  const renderStatistics = () => {
    if (!assignmentComplete) return null;
    
    const stats = calculateStatistics(tables);
    
    return (
      <div className="mt-4 p-4 bg-gray-50 border rounded">
        <h3 className="font-medium mb-2">Assignment Statistics</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <div className="text-sm text-gray-600">Total Guests</div>
            <div className="text-xl font-semibold">{stats.totalAssigned}</div>
          </div>
          <div>
            <div className="text-sm text-gray-600">Available Seats</div>
            <div className="text-xl font-semibold">{stats.availableSeats}</div>
          </div>
          <div>
            <div className="text-sm text-gray-600">Utilization</div>
            <div className="text-xl font-semibold">{stats.utilization}%</div>
          </div>
          <div>
            <div className="text-sm text-gray-600">Total Tables</div>
            <div className="text-xl font-semibold">{Object.keys(tables).length}</div>
          </div>
        </div>
      </div>
    );
  };

  // Main render method
  return (
    <div className="p-4">
      {/* Configuration panel */}
      <ConfigPanel />
      
      {/* Tabs navigation */}
      <div className="border-b border-gray-200 mb-4">
  <div className="flex justify-between items-center">
    <nav className="-mb-px flex space-x-8">
      <button
        onClick={() => setActiveTab('tables')}
        className={`${
          activeTab === 'tables'
            ? 'border-blue-500 text-blue-600'
            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
        } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
      >
        Tables
      </button>
      <button
        onClick={() => setActiveTab('guests')}
        className={`${
          activeTab === 'guests'
            ? 'border-blue-500 text-blue-600'
            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
        } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
      >
        Guest List
      </button>
      <button
        onClick={() => setActiveTab('warnings')}
        className={`${
          activeTab === 'warnings'
            ? 'border-blue-500 text-blue-600'
            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
        } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
      >
        Warnings
        {validation && validation.warnings && validation.warnings.length > 0 && (
          <span className="ml-2 bg-orange-100 text-orange-800 px-2 py-0.5 rounded-full text-xs">
            {validation.warnings.length}
          </span>
        )}
      </button>
    </nav>
    
    <div className="flex gap-2">
      <input 
        type="text" 
        placeholder="Filter tables..." 
        className="px-3 py-2 border rounded text-sm"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <button 
        className="bg-gray-100 px-3 py-2 rounded"
        title="Search"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </button>
      <button
        onClick={() => setConfigVisible(!configVisible)}
        className={`px-3 py-2 rounded ${configVisible ? 'bg-blue-100 text-blue-700' : 'bg-gray-100'}`}
        title="Settings"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </button>
    </div>
  </div>
</div>
      
      
      {/* Main content area */}
      <div className="mb-6">
        {activeTab === 'tables' && renderTables()}
        {activeTab === 'guests' && renderGuestList()}
        {activeTab === 'warnings' && renderWarnings()}
      </div>
      
      {/* Action buttons */}
      <div className="flex gap-4">
        <button
          onClick={handleAutoAssign}
          disabled={loading}
          className="flex-1 py-3 bg-red-500 text-white font-medium rounded hover:bg-red-600 transition-colors disabled:bg-red-300"
        >
          {loading ? 'ASSIGNING GUESTS...' : 'AUTO-ASSIGN REMAINING GUESTS'}
        </button>
        
        {assignmentComplete && (
          <button
            onClick={handleResetAssignments}
            className="py-3 px-4 bg-gray-200 text-gray-800 font-medium rounded hover:bg-gray-300 transition-colors"
          >
            RESET
          </button>
        )}
      </div>
      
      {/* Statistics */}
      {renderStatistics()}
      
      {/* Success message */}
      {assignmentComplete && (
        <div className="mt-4 p-4 bg-green-100 text-green-800 rounded">
          <p className="font-medium">Assignment complete!</p>
          <p className="text-sm">All guests have been assigned to tables based on their preferences and relationships.</p>
        </div>
      )}
    </div>
  );
}

export default SeatingManager;