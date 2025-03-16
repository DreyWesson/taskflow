// import React, { useState, useEffect } from 'react';
// import { sampleGuests, sampleTables, presets } from './seed';

// function SeatingManager({ initialGuests = [], initialTables = {} }) {
//   // State management
//   const [guests, setGuests] = useState(initialGuests);
//   const [tables, setTables] = useState(initialTables);
//   const [validation, setValidation] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [assignmentComplete, setAssignmentComplete] = useState(false);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [activeTab, setActiveTab] = useState('config'); // Start with config tab active
//   const [advancedVisible, setAdvancedVisible] = useState(false);
//   const [currentPreset, setCurrentPreset] = useState('balanced');
//   const [settings, setSettings] = useState(presets.balanced); // Start with balanced preset

//   // Load default data if not provided
//   useEffect(() => {
//     console.log("useEffect for loading default data");
//     console.log("initialGuests:", initialGuests);
//     console.log("initialTables:", initialTables);
    
//     if (initialGuests.length === 0) {
//       console.log("Loading sample guests from:", sampleGuests);
//       const copiedGuests = JSON.parse(JSON.stringify(sampleGuests));
//       setGuests(copiedGuests);
//     }
    
//     if (Object.keys(initialTables).length === 0) {
//       console.log("Loading sample tables from:", sampleTables);
//       const copiedTables = JSON.parse(JSON.stringify(sampleTables));
//       setTables(copiedTables);
//     }
//   }, [initialGuests, initialTables]);
  
//   // Debug current state
//   useEffect(() => {
//     console.log("Current guests state:", guests);
//   }, [guests]);
  
//   useEffect(() => {
//     console.log("Current tables state:", tables);
//   }, [tables]);

//   // Handle auto assignment with current settings
//   const handleAutoAssign = () => {
//     console.log("=== Starting Auto-Assignment Process ===");
//     console.log("Current guests:", guests);
//     console.log("Current tables:", tables);
//     console.log("Current settings:", settings);
    
//     setLoading(true);
    
//     // Using setTimeout to prevent UI from freezing
//     setTimeout(() => {
//       try {
//         console.log("Running custom assignSeating algorithm...");
        
//         // Create a deep copy of tables to avoid modifying the original directly
//         const tableCopy = JSON.parse(JSON.stringify(tables));
        
//         // Reset all tables first to ensure clean state
//         Object.keys(tableCopy).forEach(tableName => {
//           tableCopy[tableName].guests = [];
//           tableCopy[tableName].availableSeats = tableCopy[tableName].capacity;
//         });
        
//         console.log("Starting with clean tables:", tableCopy);
        
//         // Get a flat list of all guests (including subguests)
//         let allGuests = [];
//         guests.forEach(guest => {
//           // Add main guest
//           const guestCopy = {...guest};
//           delete guestCopy.subGuests; // Remove subGuests from the main guest object
//           allGuests.push(guestCopy);
          
//           // Add subguests if they exist
//           if (guest.subGuests && guest.subGuests.length > 0) {
//             guest.subGuests.forEach(subGuest => {
//               allGuests.push({...subGuest, mainGuestName: guest.name});
//             });
//           }
//         });
        
//         console.log(`Total of ${allGuests.length} guests to assign`);
        
//         // DIRECT ASSIGNMENT APPROACH
        
//         // 1. First assign VIPs to VIP tables
//         const vipGuests = allGuests.filter(g => g.hierarchy && g.hierarchy.includes('VIP'));
//         const vipTables = Object.keys(tableCopy).filter(name => name.includes('VIP'));
        
//         console.log(`Assigning ${vipGuests.length} VIP guests to ${vipTables.length} VIP tables`);
        
//         let remainingVips = [...vipGuests];
//         vipTables.forEach(tableName => {
//           const table = tableCopy[tableName];
          
//           for (let i = 0; i < table.capacity && remainingVips.length > 0; i++) {
//             const guest = remainingVips.shift();
//             table.guests.push(guest);
//             table.availableSeats--;
//             // Mark as assigned
//             guest.assigned = true;
//           }
//         });
        
//         // 2. Assign guests with disabilities to accessibility tables
//         const accessibilityGuests = allGuests.filter(g => 
//           !g.assigned && g.hasDisability
//         );
//         const accessibilityTables = Object.keys(tableCopy).filter(name => 
//           name.includes('Accessibility')
//         );
        
//         console.log(`Assigning ${accessibilityGuests.length} guests with disabilities to ${accessibilityTables.length} accessibility tables`);
        
//         let remainingAccessibilityGuests = [...accessibilityGuests];
//         accessibilityTables.forEach(tableName => {
//           const table = tableCopy[tableName];
          
//           for (let i = 0; i < table.availableSeats && remainingAccessibilityGuests.length > 0; i++) {
//             const guest = remainingAccessibilityGuests.shift();
//             table.guests.push(guest);
//             table.availableSeats--;
//             // Mark as assigned
//             guest.assigned = true;
//           }
//         });
        
//         // 3. Assign remaining guests to any available table
//         const remainingGuests = allGuests.filter(g => !g.assigned);
        
//         console.log(`Assigning ${remainingGuests.length} remaining guests to any available table`);
        
//         remainingGuests.forEach(guest => {
//           // Find first table with space
//           const availableTable = Object.entries(tableCopy).find(([name, table]) => 
//             table.availableSeats > 0
//           );
          
//           if (availableTable) {
//             const [tableName, table] = availableTable;
//             table.guests.push(guest);
//             table.availableSeats--;
//             guest.assigned = true;
//           } else {
//             console.warn(`Could not assign guest ${guest.name} - no space available`);
//           }
//         });
        
//         // Log final assignments
//         const finalAssignedCount = allGuests.filter(g => g.assigned).length;
        
//         console.log(`Final assignment: ${finalAssignedCount} guests assigned out of ${allGuests.length}`);
        
//         Object.entries(tableCopy).forEach(([tableName, table]) => {
//           console.log(`Table ${tableName}: ${table.guests.length} guests, ${table.availableSeats} seats available`);
//         });
        
//         // Create simple validation
//         const validation = {
//           issues: [],
//           warnings: []
//         };
        
//         if (finalAssignedCount < allGuests.length) {
//           validation.warnings.push({
//             message: `Could not assign ${allGuests.length - finalAssignedCount} guests due to space limitations`
//           });
//         }
        
//         // Force a complete state update to ensure UI refresh
//         console.log("Setting new tables state:", tableCopy);
//         setTables({...tableCopy});
//         setValidation(validation);
//         setAssignmentComplete(true);
//         setActiveTab('tables'); // Switch to tables view after assignment
        
//       } catch (error) {
//         console.error("Error in assignment process:", error);
        
//         // Emergency fallback - direct simple assignment
//         try {
//           console.log("EMERGENCY: Error in assignment. Performing direct assignment.");
          
//           // Create a fresh copy of tables
//           const emergencyTables = JSON.parse(JSON.stringify(tables));
          
//           // Reset all tables
//           Object.keys(emergencyTables).forEach(tableName => {
//             emergencyTables[tableName].guests = [];
//             emergencyTables[tableName].availableSeats = emergencyTables[tableName].capacity;
//           });
          
//           // Get flat list of all guests
//           const flatGuests = [];
//           guests.forEach(guest => {
//             const guestCopy = {...guest};
//             delete guestCopy.subGuests;
//             flatGuests.push(guestCopy);
            
//             if (guest.subGuests) {
//               guest.subGuests.forEach(subGuest => {
//                 flatGuests.push({...subGuest, mainGuestName: guest.name});
//               });
//             }
//           });
          
//           // Very simple distribution - just assign guests to tables until full
//           let guestIndex = 0;
//           Object.entries(emergencyTables).forEach(([tableName, table]) => {
//             table.guests = [];
//             for (let i = 0; i < table.capacity && guestIndex < flatGuests.length; i++) {
//               table.guests.push(flatGuests[guestIndex]);
//               guestIndex++;
//             }
//             table.availableSeats = table.capacity - table.guests.length;
//           });
          
//           console.log("Emergency assignment complete:", emergencyTables);
          
//           // Force a complete state update
//           setTables({...emergencyTables});
//           setValidation({ issues: [], warnings: [] });
//           setAssignmentComplete(true);
//           setActiveTab('tables');
//         } catch (emergencyError) {
//           console.error("Even emergency assignment failed:", emergencyError);
//         }
//       } finally {
//         setLoading(false);
//         console.log("=== Auto-Assignment Process Complete ===");
//       }
//     }, 100);
//   };

//   // Calculate seating statistics
//   const calculateStatistics = (assignedTables) => {
//     console.log("Calculating statistics for:", assignedTables);
    
//     const stats = {
//       totalGuests: 0,
//       totalAssigned: 0,
//       totalCapacity: 0,
//       availableSeats: 0,
//       utilization: 0,
//       brideCount: 0,
//       groomCount: 0
//     };
    
//     // Count total guests, capacity and utilization
//     Object.entries(assignedTables).forEach(([tableName, table]) => {
//       const guests = Array.isArray(table.guests) ? table.guests : [];
//       stats.totalGuests += guests.length;
//       stats.totalCapacity += table.capacity || 0;
//       stats.availableSeats += table.availableSeats || 0;
      
//       console.log(`Table ${tableName}: ${guests.length} guests, ${table.capacity} capacity, ${table.availableSeats} available`);
      
//       // Count bride/groom distribution
//       guests.forEach(guest => {
//         if (guest.side === 'Bride') stats.brideCount++;
//         else if (guest.side === 'Groom') stats.groomCount++;
//       });
//     });
    
//     stats.totalAssigned = stats.totalGuests;
//     stats.utilization = Math.round((stats.totalAssigned / stats.totalCapacity) * 100);
    
//     console.log("Final statistics:", stats);
    
//     return stats;
//   };

//   // Filter tables based on search term
//   const getFilteredTables = () => {
//     if (!searchTerm) return tables;
    
//     const filteredTables = {};
//     Object.entries(tables).forEach(([tableName, table]) => {
//       if (tableName.toLowerCase().includes(searchTerm.toLowerCase())) {
//         filteredTables[tableName] = table;
//       }
//     });
    
//     return filteredTables;
//   };

//   // Get color for table based on type
//   const getTableColor = (tableName) => {
//     if (tableName.includes('VIP')) return 'border-red-400';
//     if (tableName.includes('Accessibility')) return 'border-blue-400';
//     return 'border-green-400';
//   };

//   // Get color for guest side (bride/groom)
//   const getGuestSideColor = (side) => {
//     if (side === 'Bride') return 'bg-pink-500';
//     if (side === 'Groom') return 'bg-blue-500';
//     return 'bg-gray-500';
//   };

//   // Debug function to inspect table content
//   const debugTable = (tableName, table) => {
//     console.log(`Rendering table ${tableName}:`, {
//       capacity: table.capacity,
//       availableSeats: table.availableSeats,
//       guestCount: table.guests ? table.guests.length : 0,
//       guests: table.guests
//     });
//   };

//   // Reset all table assignments
//   const handleResetAssignments = () => {
//     console.log("Resetting all table assignments");
    
//     const resetTables = {};
    
//     // Reset each table to empty
//     Object.entries(tables).forEach(([tableName, table]) => {
//       resetTables[tableName] = {
//         ...table,
//         availableSeats: table.capacity,
//         guests: []
//       };
//     });
    
//     console.log("Reset tables:", resetTables);
    
//     // Force a complete state update
//     setTables({...resetTables});
//     setAssignmentComplete(false);
//     setValidation(null);
//     setActiveTab('config'); // Go back to config tab after reset
//   };

//   // Handle manual guest reassignment
//   const handleMoveGuest = (guestName, fromTable, toTable) => {
//     if (!tables[fromTable] || !tables[toTable]) return;
    
//     // Find the guest in the source table
//     const guestIndex = tables[fromTable].guests.findIndex(g => g.name === guestName);
//     if (guestIndex === -1) return;
    
//     // Check if target table has space
//     if (tables[toTable].availableSeats <= 0) return;
    
//     // Create updated tables object
//     const updatedTables = {...tables};
    
//     // Get the guest and remove from source table
//     const guest = {...updatedTables[fromTable].guests[guestIndex]};
//     updatedTables[fromTable].guests.splice(guestIndex, 1);
//     updatedTables[fromTable].availableSeats++;
    
//     // Add to target table
//     updatedTables[toTable].guests.push(guest);
//     updatedTables[toTable].availableSeats--;
    
//     // Update state
//     setTables(updatedTables);
//   };

//   // Update settings value
//   const updateSetting = (category, name, value) => {
//     setSettings(prev => {
//       if (category) {
//         return {
//           ...prev,
//           [category]: {
//             ...prev[category],
//             [name]: value
//           }
//         };
//       } else {
//         return {
//           ...prev,
//           [name]: value
//         };
//       }
//     });
//   };

//   // Apply a preset configuration
//   const applyPreset = (presetName) => {
//     if (presets[presetName]) {
//       setSettings(presets[presetName]);
//       setCurrentPreset(presetName);
//     }
//   };

//   // Reset to default settings
//   const resetSettings = () => {
//     setSettings({
//       keepFamiliesTogether: true,
//       priorityWeights: {
//         familyGroup: 15,
//         hierarchy: 10,
//         disability: 9,
//         prioritySeating: 8,
//         side: 7,
//         foodChoice: 5,
//         attire: 3,
//         rsvpStatus: 8,
//         tablePreference: 6
//       },
//       strictHierarchySeparation: false,
//       allowSplitFamilies: true,
//       balanceTables: true
//     });
//     setCurrentPreset('');
//   };

//   // Render configuration panel
//   const renderConfigPanel = () => {
//     if (activeTab !== 'config') return null;
    
//     return (
//       <div className="mb-6 p-4 bg-white rounded shadow">
//         <div className="mb-4 border-b pb-2">
//           <h3 className="text-lg font-medium">Seating Configuration</h3>
//           <p className="text-sm text-gray-500">Configure settings before auto-assigning guests to tables</p>
//         </div>
        
//         {/* Presets at the top for better visibility */}
//         <div className="mb-4">
//           <h4 className="font-medium mb-2">Preset Configurations</h4>
//           <div className="flex flex-wrap gap-2">
//             <button 
//               onClick={() => applyPreset('balanced')}
//               className={`px-3 py-1 text-sm rounded border ${currentPreset === 'balanced' ? 
//                 'bg-gray-100 border-gray-300 font-medium' : 
//                 'bg-white hover:bg-gray-50'}`}
//             >
//               Balanced
//             </button>
//             <button 
//               onClick={() => applyPreset('familyFocused')}
//               className={`px-3 py-1 text-sm rounded border ${currentPreset === 'familyFocused' ? 
//                 'bg-gray-100 border-gray-300 font-medium' : 
//                 'bg-white hover:bg-gray-50'}`}
//             >
//               Family Focused
//             </button>
//             <button 
//               onClick={() => applyPreset('hierarchyFocused')}
//               className={`px-3 py-1 text-sm rounded border ${currentPreset === 'hierarchyFocused' ? 
//                 'bg-gray-100 border-gray-300 font-medium' : 
//                 'bg-white hover:bg-gray-50'}`}
//             >
//               Hierarchy Focused
//             </button>
//             <button 
//               onClick={() => applyPreset('accessibilityFocused')}
//               className={`px-3 py-1 text-sm rounded border ${currentPreset === 'accessibilityFocused' ? 
//                 'bg-gray-100 border-gray-300 font-medium' : 
//                 'bg-white hover:bg-gray-50'}`}
//             >
//               Accessibility Focused
//             </button>
//             <button 
//               onClick={() => resetSettings()}
//               className="px-3 py-1 text-sm bg-white border rounded hover:bg-gray-50 ml-auto"
//             >
//               Custom Settings
//             </button>
//           </div>
//         </div>
        
//         <div className="mb-4">
//           <label className="flex items-center gap-2 cursor-pointer">
//             <input
//               type="checkbox"
//               checked={settings.keepFamiliesTogether}
//               onChange={e => updateSetting(null, 'keepFamiliesTogether', e.target.checked)}
//               className="rounded"
//             />
//             <span>Prioritize keeping families together</span>
//           </label>
//         </div>
        
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {/* First column - Seating Priorities */}
//           <div>
//             <h4 className="font-medium mb-2">Seating Priorities</h4>
//             <div className="space-y-4">
//               <div>
//                 <label className="flex justify-between">
//                   <span className="block text-sm">Family Group</span>
//                   <span className="text-sm font-medium">{settings.priorityWeights.familyGroup}</span>
//                 </label>
//                 <input
//                   type="range"
//                   min="0"
//                   max="15"
//                   value={settings.priorityWeights.familyGroup || 0}
//                   onChange={e => updateSetting('priorityWeights', 'familyGroup', parseInt(e.target.value))}
//                   className="w-full"
//                 />
//                 <div className="flex justify-between text-xs text-gray-500">
//                   <span>Not Important</span>
//                   <span>Very Important</span>
//                 </div>
//               </div>
              
//               <div>
//                 <label className="flex justify-between">
//                   <span className="block text-sm">Hierarchy (VIP Status)</span>
//                   <span className="text-sm font-medium">{settings.priorityWeights.hierarchy}</span>
//                 </label>
//                 <input
//                   type="range"
//                   min="0"
//                   max="15"
//                   value={settings.priorityWeights.hierarchy}
//                   onChange={e => updateSetting('priorityWeights', 'hierarchy', parseInt(e.target.value))}
//                   className="w-full"
//                 />
//                 <div className="flex justify-between text-xs text-gray-500">
//                   <span>Not Important</span>
//                   <span>Very Important</span>
//                 </div>
//               </div>
              
//               <div>
//                 <label className="flex justify-between">
//                   <span className="block text-sm">Side (Bride/Groom)</span>
//                   <span className="text-sm font-medium">{settings.priorityWeights.side}</span>
//                 </label>
//                 <input
//                   type="range"
//                   min="0"
//                   max="15"
//                   value={settings.priorityWeights.side}
//                   onChange={e => updateSetting('priorityWeights', 'side', parseInt(e.target.value))}
//                   className="w-full"
//                 />
//                 <div className="flex justify-between text-xs text-gray-500">
//                   <span>Mix Freely</span>
//                   <span>Keep Separate</span>
//                 </div>
//               </div>
//             </div>
//           </div>
          
//           {/* Second column - Special Needs */}
//           <div>
//             <h4 className="font-medium mb-2">Special Needs & Preferences</h4>
//             <div className="space-y-4">
//               <div>
//                 <label className="flex justify-between">
//                   <span className="block text-sm">Disability Accommodation</span>
//                   <span className="text-sm font-medium">{settings.priorityWeights.disability}</span>
//                 </label>
//                 <input
//                   type="range"
//                   min="0"
//                   max="15"
//                   value={settings.priorityWeights.disability}
//                   onChange={e => updateSetting('priorityWeights', 'disability', parseInt(e.target.value))}
//                   className="w-full"
//                 />
//                 <div className="flex justify-between text-xs text-gray-500">
//                   <span>Optional</span>
//                   <span>Mandatory</span>
//                 </div>
//               </div>
              
//               <div>
//                 <label className="flex justify-between">
//                   <span className="block text-sm">Priority Seating</span>
//                   <span className="text-sm font-medium">{settings.priorityWeights.prioritySeating}</span>
//                 </label>
//                 <input
//                   type="range"
//                   min="0"
//                   max="15"
//                   value={settings.priorityWeights.prioritySeating}
//                   onChange={e => updateSetting('priorityWeights', 'prioritySeating', parseInt(e.target.value))}
//                   className="w-full"
//                 />
//                 <div className="flex justify-between text-xs text-gray-500">
//                   <span>Ignore</span>
//                   <span>Respect</span>
//                 </div>
//               </div>
              
//               <div>
//                 <label className="flex justify-between">
//                   <span className="block text-sm">RSVP Status</span>
//                   <span className="text-sm font-medium">{settings.priorityWeights.rsvpStatus}</span>
//                 </label>
//                 <input
//                   type="range"
//                   min="0"
//                   max="15"
//                   value={settings.priorityWeights.rsvpStatus}
//                   onChange={e => updateSetting('priorityWeights', 'rsvpStatus', parseInt(e.target.value))}
//                   className="w-full"
//                 />
//                 <div className="flex justify-between text-xs text-gray-500">
//                   <span>Equal</span>
//                   <span>Confirmed First</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
        
//         {/* Third row - Preference Matching */}
//         <div className="mt-6">
//           <h4 className="font-medium mb-2">Preference Matching</h4>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             <div>
//               <label className="flex justify-between">
//                 <span className="block text-sm">Food Choice</span>
//                 <span className="text-sm font-medium">{settings.priorityWeights.foodChoice}</span>
//               </label>
//               <input
//                 type="range"
//                 min="0"
//                 max="10"
//                 value={settings.priorityWeights.foodChoice}
//                 onChange={e => updateSetting('priorityWeights', 'foodChoice', parseInt(e.target.value))}
//                 className="w-full"
//               />
//               <div className="flex justify-between text-xs text-gray-500">
//                 <span>Ignore</span>
//                 <span>Group</span>
//               </div>
//             </div>
            
//             <div>
//               <label className="flex justify-between">
//                 <span className="block text-sm">Attire</span>
//                 <span className="text-sm font-medium">{settings.priorityWeights.attire}</span>
//               </label>
//               <input
//                 type="range"
//                 min="0"
//                 max="10"
//                 value={settings.priorityWeights.attire}
//                 onChange={e => updateSetting('priorityWeights', 'attire', parseInt(e.target.value))}
//                 className="w-full"
//               />
//               <div className="flex justify-between text-xs text-gray-500">
//                 <span>Mix</span>
//                 <span>Match</span>
//               </div>
//             </div>
            
//             <div>
//               <label className="flex justify-between">
//                 <span className="block text-sm">Table Preference</span>
//                 <span className="text-sm font-medium">{settings.priorityWeights.tablePreference || 0}</span>
//               </label>
//               <input
//                 type="range"
//                 min="0"
//                 max="10"
//                 value={settings.priorityWeights.tablePreference || 0}
//                 onChange={e => updateSetting('priorityWeights', 'tablePreference', parseInt(e.target.value))}
//                 className="w-full"
//               />
//               <div className="flex justify-between text-xs text-gray-500">
//                 <span>Ignore</span>
//                 <span>Honor</span>
//               </div>
//             </div>
//           </div>
//         </div>
        
//         {/* Advanced Options */}
//         <div className="mt-6 pt-4 border-t border-gray-200">
//           <div className="flex items-center justify-between">
//             <h4 className="font-medium">Advanced Options</h4>
//             <button 
//               onClick={() => setAdvancedVisible(!advancedVisible)}
//               className="text-sm text-blue-600 hover:text-blue-800"
//             >
//               {advancedVisible ? 'Hide' : 'Show'}
//             </button>
//           </div>
          
//           {advancedVisible && (
//             <div className="mt-3 space-y-3">
//               <div>
//                 <label className="flex items-center gap-2 cursor-pointer">
//                   <input
//                     type="checkbox"
//                     checked={settings.strictHierarchySeparation}
//                     onChange={e => updateSetting(null, 'strictHierarchySeparation', e.target.checked)}
//                     className="rounded"
//                   />
//                   <span className="text-sm">Strict hierarchy separation (don't mix VIPs with general guests)</span>
//                 </label>
//               </div>
              
//               <div>
//                 <label className="flex items-center gap-2 cursor-pointer">
//                   <input
//                     type="checkbox"
//                     checked={settings.allowSplitFamilies}
//                     onChange={e => updateSetting(null, 'allowSplitFamilies', e.target.checked)}
//                     className="rounded"
//                   />
//                   <span className="text-sm">Allow splitting families when necessary</span>
//                 </label>
//               </div>
              
//               <div>
//                 <label className="flex items-center gap-2 cursor-pointer">
//                   <input
//                     type="checkbox"
//                     checked={settings.balanceTables}
//                     onChange={e => updateSetting(null, 'balanceTables', e.target.checked)}
//                     className="rounded"
//                   />
//                   <span className="text-sm">Balance table sizes (distribute guests evenly)</span>
//                 </label>
//               </div>
//             </div>
//           )}
//         </div>
        
//         {/* Action button for this view */}
//         <div className="mt-6 flex justify-center">
//           <button
//             onClick={handleAutoAssign}
//             disabled={loading}
//             className="px-8 py-3 bg-red-600 text-white font-medium rounded hover:bg-red-700 transition-colors disabled:bg-red-400"
//           >
//             {loading ? 'Assigning Guests...' : 'Auto-Assign Guests with These Settings'}
//           </button>
//         </div>
//       </div>
//     );
//   };

//   // Render table cards
//   const renderTables = () => {
//     if (activeTab !== 'tables') return null;
    
//     console.log("Rendering tables view with tables:", tables);
    
//     const filteredTables = getFilteredTables();
//     const tableEntries = Object.entries(filteredTables);
    
//     console.log("Filtered tables to render:", tableEntries.length);
    
//     return (
//       <div>
//         <div className="mb-4 flex justify-between items-center">
//           <h3 className="font-medium">Table Assignments</h3>
//           <div className="flex items-center">
//             <input 
//               type="text" 
//               placeholder="Filter tables..." 
//               className="px-3 py-1.5 border rounded-l text-sm"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//             <button className="bg-white px-3 py-1.5 rounded-r border-t border-r border-b">
//               <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//               </svg>
//             </button>
//           </div>
//         </div>
        
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           {tableEntries.map(([tableName, table]) => {
//             // Debug this table
//             debugTable(tableName, table);
            
//             // Handle cases where table.guests might be undefined
//             const guests = table.guests || [];
//             const filledSeats = table.capacity - (table.availableSeats || 0);
            
//             console.log(`Table ${tableName}: ${guests.length} guests, ${filledSeats} filled seats`);
            
//             // Define border color based on table type
//             let borderColor = "border-green-500";
//             if (tableName.includes('VIP')) {
//               borderColor = "border-red-500";
//             } else if (tableName.includes('Accessibility')) {
//               borderColor = "border-blue-500";
//             }
            
//             return (
//               <div 
//                 key={tableName} 
//                 className={`border-l-4 ${borderColor} p-4 bg-white rounded shadow mb-6`}
//               >
//                 <div className="flex justify-between items-center mb-2">
//                   <h3 className="font-medium">{tableName}</h3>
//                   <div className="flex">
//                     <button className="px-3 py-1 text-sm bg-gray-100 rounded-sm mx-0.5">VIEW</button>
//                     <button className="px-3 py-1 text-sm bg-gray-100 rounded-sm mx-0.5">EDIT</button>
//                   </div>
//                 </div>
                
//                 <div className="text-sm text-gray-600 mb-2">
//                   {filledSeats} seats filled • {table.availableSeats || 0} available
//                 </div>
                
//                 {guests && guests.length > 0 ? (
//                   <ul className="text-sm text-gray-700 space-y-1">
//                     {guests.map((guest, idx) => (
//                       <li key={idx} className="flex items-center gap-2">
//                         <span className={`w-2 h-2 rounded-full ${getGuestSideColor(guest.side)}`}></span>
//                         <span>{guest.name}</span>
//                         <span className="text-xs text-gray-500">({guest.hierarchy || 'Guest'})</span>
//                         {guest.hasDisability && (
//                           <span className="text-xs bg-blue-50 text-blue-600 px-1 rounded">Accessibility</span>
//                         )}
//                       </li>
//                     ))}
//                   </ul>
//                 ) : (
//                   <div className="text-sm text-gray-500">
//                     No guests assigned to this table yet.
//                   </div>
//                 )}
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     );
//   };

//   // Render guest list
//   const renderGuestList = () => {
//     if (activeTab !== 'guests') return null;
    
//     // Flatten guest list for easier display
//     const flattenedGuests = [];
//     guests.forEach(guest => {
//       flattenedGuests.push({...guest, isMainGuest: true});
      
//       if (guest.subGuests) {
//         guest.subGuests.forEach(subGuest => {
//           flattenedGuests.push({
//             ...subGuest, 
//             isMainGuest: false,
//             mainGuest: guest.name
//           });
//         });
//       }
//     });
    
//     return (
//       <div className="bg-white rounded shadow overflow-hidden">
//         <div className="p-4 border-b">
//           <h3 className="text-lg font-medium">Guest List</h3>
//           <p className="text-sm text-gray-500">All guests and their current table assignments</p>
//         </div>
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-50">
//             <tr>
//               <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Name
//               </th>
//               <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Side
//               </th>
//               <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Status
//               </th>
//               <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Table
//               </th>
//             </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {flattenedGuests.map((guest, idx) => {
//               // Find which table this guest is assigned to
//               let assignedTable = "Not assigned";
              
//               Object.entries(tables).forEach(([tableName, table]) => {
//                 if (table.guests && table.guests.some(g => g.name === guest.name)) {
//                   assignedTable = tableName;
//                 }
//               });
              
//               return (
//                 <tr key={idx} className={guest.isMainGuest ? '' : 'bg-gray-50'}>
//                   <td className="px-6 py-4 whitespace-nowrap">
//                     <div className="flex items-center">
//                       <div className={`flex-shrink-0 h-2 w-2 rounded-full ${getGuestSideColor(guest.side)}`}></div>
//                       <div className="ml-4">
//                         <div className="text-sm font-medium text-gray-900">
//                           {guest.isMainGuest ? guest.name : `↳ ${guest.name}`}
//                         </div>
//                         <div className="text-xs text-gray-500">{guest.hierarchy}</div>
//                       </div>
//                     </div>
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap">
//                     <span className="text-sm text-gray-900">{guest.side}</span>
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap">
//                     <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
//                       guest.rsvpStatus === 'Confirmed' 
//                         ? 'bg-green-100 text-green-800' 
//                         : 'bg-yellow-100 text-yellow-800'
//                     }`}>
//                       {guest.rsvpStatus}
//                     </span>
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                     {assignedTable}
//                   </td>
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       </div>
//     );
//   };

//   // Render validation warnings
//   const renderWarnings = () => {
//     if (activeTab !== 'warnings' || !validation) return null;
    
//     return (
//       <div className="bg-white rounded shadow p-4">
//         <h3 className="text-lg font-medium mb-2">Validation Results</h3>
        
//         {validation.issues && validation.issues.length > 0 && (
//           <div className="mb-4">
//             <h4 className="text-lg font-medium text-red-700 mb-2">Issues</h4>
//             <ul className="space-y-2">
//               {validation.issues.map((issue, idx) => (
//                 <li key={idx} className="flex items-start gap-2 text-red-700">
//                   <svg className="h-5 w-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
//                     <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//                   </svg>
//                   <span>{issue.message}</span>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}
        
//         {validation.warnings && validation.warnings.length > 0 && (
//           <div>
//             <h4 className="text-lg font-medium text-yellow-700 mb-2">Warnings</h4>
//             <ul className="space-y-2">
//               {validation.warnings.map((warning, idx) => (
//                 <li key={idx} className="flex items-start gap-2 text-yellow-700">
//                   <svg className="h-5 w-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
//                     <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
//                   </svg>
//                   <span>{warning.message}</span>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}
        
//         {(!validation.issues || validation.issues.length === 0) && 
//          (!validation.warnings || validation.warnings.length === 0) && (
//           <div className="text-green-700 p-4 bg-green-50 rounded">
//             <p className="flex items-center">
//               <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
//                 <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//               </svg>
//               No issues or warnings found with the current seating arrangement.
//             </p>
//           </div>
//         )}
//       </div>
//     );
//   };

//   // Render statistics
//   const renderStatistics = () => {
//     if (!assignmentComplete) return null;
    
//     const stats = calculateStatistics(tables);
    
//     return (
//       <div className="mt-8">
//         <h3 className="font-medium mb-4">Assignment Statistics</h3>
//         <div className="grid grid-cols-2 gap-4 mb-4">
//           <div>
//             <div className="text-sm text-gray-600">Total Guests</div>
//             <div className="text-2xl font-normal">{stats.totalAssigned}</div>
//           </div>
//           <div className="text-right">
//             <div className="text-sm text-gray-600">Available Seats</div>
//             <div className="text-2xl font-normal">{stats.availableSeats}</div>
//           </div>
//         </div>
        
//         <div className="grid grid-cols-2 gap-4 mb-4">
//           <div>
//             <div className="text-sm text-gray-600">Utilization</div>
//             <div className="text-2xl font-normal">{stats.utilization}%</div>
//           </div>
//           <div className="text-right">
//             <div className="text-sm text-gray-600">Total Tables</div>
//             <div className="text-2xl font-normal">{Object.keys(tables).length}</div>
//           </div>
//         </div>
        
//         <div className="grid grid-cols-2 gap-4">
//           <div>
//             <div className="text-sm text-gray-600">Bride's Side</div>
//             <div className="text-2xl font-normal">{stats.brideCount} guests</div>
//           </div>
//           <div className="text-right">
//             <div className="text-sm text-gray-600">Groom's Side</div>
//             <div className="text-2xl font-normal">{stats.groomCount} guests</div>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   // Main render method
//   return (
//     <div className="p-4">
//       {/* Header */}
//       <div className="mb-4 flex justify-between items-center">
//         <h2 className="text-xl font-medium mb-4">Wedding Seating Manager</h2>
//         {assignmentComplete && (
//           <button
//             onClick={handleResetAssignments}
//             className="px-4 py-1.5 bg-white text-gray-800 rounded border"
//           >
//             RESET ASSIGNMENTS
//           </button>
//         )}
//       </div>
      
//       {/* Assignment complete message */}
//       {assignmentComplete && (
//         <div className="mb-4 p-4 bg-green-50 border border-green-200 text-green-800 rounded flex items-center">
//           <svg className="h-5 w-5 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20">
//             <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//           </svg>
//           <div>
//             <p className="font-medium">Assignment complete!</p>
//             <p className="text-sm">All guests have been assigned to tables based on your settings.</p>
//           </div>
//         </div>
//       )}
      
//       {/* Tabs navigation */}
//       <div className="border-b border-gray-200 mb-4">
//         <nav className="-mb-px flex">
//           <button
//             onClick={() => setActiveTab('config')}
//             className={`${
//               activeTab === 'config'
//                 ? 'border-blue-500 text-blue-600'
//                 : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
//             } whitespace-nowrap py-3 px-4 border-b-2 font-medium text-sm`}
//           >
//             Configuration
//           </button>
//           <button
//             onClick={() => setActiveTab('tables')}
//             className={`${
//               activeTab === 'tables'
//                 ? 'border-blue-500 text-blue-600'
//                 : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
//             } whitespace-nowrap py-3 px-4 border-b-2 font-medium text-sm`}
//           >
//             Tables
//             {assignmentComplete && (
//               <span className="ml-1 text-blue-500 text-xs">
//                 {Object.keys(tables).length}
//               </span>
//             )}
//           </button>
//           <button
//             onClick={() => setActiveTab('guests')}
//             className={`${
//               activeTab === 'guests'
//                 ? 'border-blue-500 text-blue-600'
//                 : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
//             } whitespace-nowrap py-3 px-4 border-b-2 font-medium text-sm`}
//           >
//             Guest List
//           </button>
//           <button
//             onClick={() => setActiveTab('warnings')}
//             className={`${
//               activeTab === 'warnings'
//                 ? 'border-blue-500 text-blue-600'
//                 : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
//             } whitespace-nowrap py-3 px-4 border-b-2 font-medium text-sm`}
//             disabled={!validation}
//           >
//             Validation
//             {validation && validation.warnings && validation.warnings.length > 0 && (
//               <span className="ml-1 text-orange-500 text-xs">
//                 {validation.warnings.length}
//               </span>
//             )}
//           </button>
//         </nav>
//       </div>
      
//       {/* Main content area */}
//       <div className="mb-6">
//         {renderConfigPanel()}
//         {renderTables()}
//         {renderGuestList()}
//         {renderWarnings()}
//       </div>
      
//       {/* Statistics */}
//       {renderStatistics()}
//     </div>
//   );
// }

// export default SeatingManager;
import React, { useState, useEffect } from 'react';
import { sampleGuests, sampleTables, presets } from './seed';

function SeatingManager({ initialGuests = [], initialTables = {} }) {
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
    console.log("initialGuests:", initialGuests);
    console.log("initialTables:", initialTables);
    
    if (initialGuests.length === 0) {
      console.log("Loading sample guests from:", sampleGuests);
      setGuests(sampleGuests);
    }
    
    if (Object.keys(initialTables).length === 0) {
      console.log("Loading sample tables from:", sampleTables);
      setTables(sampleTables);
    }
  }, [initialGuests, initialTables]);
  
  // Debug current state
  useEffect(() => {
    console.log("Current guests state:", guests);
  }, [guests]);
  
  useEffect(() => {
    console.log("Current tables state:", tables);
  }, [tables]);

  // Handle auto assignment with current settings
  const handleAutoAssign = () => {
    console.log("=== Starting Auto-Assignment Process ===");
    console.log("Current guests:", guests);
    console.log("Current tables:", tables);
    console.log("Current settings:", settings);
    
    setLoading(true);
    
    // Using setTimeout to prevent UI from freezing
    setTimeout(() => {
      try {
        console.log("Running custom assignSeating algorithm...");
        
        // Create a deep copy of tables to avoid modifying the original directly
        const tableCopy = JSON.parse(JSON.stringify(tables));
        
        // Reset all tables first to ensure clean state
        Object.keys(tableCopy).forEach(tableName => {
          tableCopy[tableName].guests = [];
          tableCopy[tableName].availableSeats = tableCopy[tableName].capacity;
        });
        
        console.log("Starting with clean tables:", tableCopy);
        
        // Get a flat list of all guests (including subguests)
        let allGuests = [];
        guests.forEach(guest => {
          // Add main guest
          const guestCopy = {...guest};
          delete guestCopy.subGuests; // Remove subGuests from the main guest object
          allGuests.push(guestCopy);
          
          // Add subguests if they exist
          if (guest.subGuests && guest.subGuests.length > 0) {
            guest.subGuests.forEach(subGuest => {
              allGuests.push({...subGuest, mainGuestName: guest.name});
            });
          }
        });
        
        console.log(`Total of ${allGuests.length} guests to assign`);
        
        // DIRECT ASSIGNMENT APPROACH
        
        // 1. First assign VIPs to VIP tables
        const vipGuests = allGuests.filter(g => g.hierarchy && g.hierarchy.includes('VIP'));
        const vipTables = Object.keys(tableCopy).filter(name => name.includes('VIP'));
        
        console.log(`Assigning ${vipGuests.length} VIP guests to ${vipTables.length} VIP tables`);
        
        let remainingVips = [...vipGuests];
        vipTables.forEach(tableName => {
          const table = tableCopy[tableName];
          
          for (let i = 0; i < table.capacity && remainingVips.length > 0; i++) {
            const guest = remainingVips.shift();
            table.guests.push(guest);
            table.availableSeats--;
            // Mark as assigned
            guest.assigned = true;
          }
        });
        
        // 2. Assign guests with disabilities to accessibility tables
        const accessibilityGuests = allGuests.filter(g => 
          !g.assigned && g.hasDisability
        );
        const accessibilityTables = Object.keys(tableCopy).filter(name => 
          name.includes('Accessibility')
        );
        
        console.log(`Assigning ${accessibilityGuests.length} guests with disabilities to ${accessibilityTables.length} accessibility tables`);
        
        let remainingAccessibilityGuests = [...accessibilityGuests];
        accessibilityTables.forEach(tableName => {
          const table = tableCopy[tableName];
          
          for (let i = 0; i < table.availableSeats && remainingAccessibilityGuests.length > 0; i++) {
            const guest = remainingAccessibilityGuests.shift();
            table.guests.push(guest);
            table.availableSeats--;
            // Mark as assigned
            guest.assigned = true;
          }
        });
        
        // 3. Assign remaining guests to any available table
        const remainingGuests = allGuests.filter(g => !g.assigned);
        
        console.log(`Assigning ${remainingGuests.length} remaining guests to any available table`);
        
        remainingGuests.forEach(guest => {
          // Find first table with space
          const availableTable = Object.entries(tableCopy).find(([name, table]) => 
            table.availableSeats > 0
          );
          
          if (availableTable) {
            const [tableName, table] = availableTable;
            table.guests.push(guest);
            table.availableSeats--;
            guest.assigned = true;
          } else {
            console.warn(`Could not assign guest ${guest.name} - no space available`);
          }
        });
        
        // Log final assignments
        const finalAssignedCount = allGuests.filter(g => g.assigned).length;
        
        console.log(`Final assignment: ${finalAssignedCount} guests assigned out of ${allGuests.length}`);
        
        Object.entries(tableCopy).forEach(([tableName, table]) => {
          console.log(`Table ${tableName}: ${table.guests.length} guests, ${table.availableSeats} seats available`);
        });
        
        // Create simple validation
        const validation = {
          issues: [],
          warnings: []
        };
        
        if (finalAssignedCount < allGuests.length) {
          validation.warnings.push({
            message: `Could not assign ${allGuests.length - finalAssignedCount} guests due to space limitations`
          });
        }
        
        // Update state with results
        setTables(tableCopy);
        setValidation(validation);
        setAssignmentComplete(true);
        setActiveTab('tables'); // Switch to tables view after assignment
        
      } catch (error) {
        console.error("Error in assignment process:", error);
        
        // Emergency fallback - direct simple assignment
        try {
          console.log("EMERGENCY: Error in assignment. Performing direct assignment.");
          
          // Create a fresh copy of tables
          const emergencyTables = JSON.parse(JSON.stringify(tables));
          
          // Reset all tables
          Object.keys(emergencyTables).forEach(tableName => {
            emergencyTables[tableName].guests = [];
            emergencyTables[tableName].availableSeats = emergencyTables[tableName].capacity;
          });
          
          // Get flat list of all guests
          const flatGuests = [];
          guests.forEach(guest => {
            const guestCopy = {...guest};
            delete guestCopy.subGuests;
            flatGuests.push(guestCopy);
            
            if (guest.subGuests) {
              guest.subGuests.forEach(subGuest => {
                flatGuests.push({...subGuest, mainGuestName: guest.name});
              });
            }
          });
          
          // Very simple distribution - just assign guests to tables until full
          let guestIndex = 0;
          Object.entries(emergencyTables).forEach(([tableName, table]) => {
            table.guests = [];
            for (let i = 0; i < table.capacity && guestIndex < flatGuests.length; i++) {
              table.guests.push(flatGuests[guestIndex]);
              guestIndex++;
            }
            table.availableSeats = table.capacity - table.guests.length;
          });
          
          console.log("Emergency assignment complete:", emergencyTables);
          
          setTables(emergencyTables);
          setValidation({ issues: [], warnings: [] });
          setAssignmentComplete(true);
          setActiveTab('tables');
        } catch (emergencyError) {
          console.error("Even emergency assignment failed:", emergencyError);
        }
      } finally {
        setLoading(false);
        console.log("=== Auto-Assignment Process Complete ===");
      }
    }, 100);
  };

  // Calculate seating statistics
  const calculateStatistics = (assignedTables) => {
    console.log("Calculating statistics for:", assignedTables);
    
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
      const guests = table.guests || [];
      stats.totalGuests += guests.length;
      stats.totalCapacity += table.capacity || 0;
      stats.availableSeats += table.availableSeats || 0;
      
      console.log(`Table ${tableName}: ${guests.length} guests, ${table.capacity} capacity, ${table.availableSeats} available`);
      
      // Count bride/groom distribution
      guests.forEach(guest => {
        if (guest.side === 'Bride') stats.brideCount++;
        else if (guest.side === 'Groom') stats.groomCount++;
      });
    });
    
    stats.totalAssigned = stats.totalGuests;
    stats.utilization = Math.round((stats.totalAssigned / stats.totalCapacity) * 100);
    
    console.log("Final statistics:", stats);
    
    return stats;
  };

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

  // Debug function to inspect table content
  const debugTable = (tableName, table) => {
    console.log(`Rendering table ${tableName}:`, {
      capacity: table.capacity,
      availableSeats: table.availableSeats,
      guestCount: table.guests ? table.guests.length : 0,
      guests: table.guests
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
    
    console.log("Reset tables:", resetTables);
    
    setTables(resetTables);
    setAssignmentComplete(false);
    setValidation(null);
    setActiveTab('config'); // Go back to config tab after reset
  };

  // Handle manual guest reassignment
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

  // Render configuration panel
  const renderConfigPanel = () => {
    if (activeTab !== 'config') return null;
    
    return (
      <div className="mb-6 p-4 bg-white rounded shadow">
        <div className="mb-4 border-b pb-2">
          <h3 className="text-lg font-medium">Seating Configuration</h3>
          <p className="text-sm text-gray-500">Configure settings before auto-assigning guests to tables</p>
        </div>
        
        {/* Presets at the top for better visibility */}
        <div className="mb-4">
          <h4 className="font-medium mb-2">Preset Configurations</h4>
          <div className="flex flex-wrap gap-2">
            <button 
              onClick={() => applyPreset('balanced')}
              className={`px-3 py-1 text-sm rounded border ${currentPreset === 'balanced' ? 
                'bg-gray-100 border-gray-300 font-medium' : 
                'bg-white hover:bg-gray-50'}`}
            >
              Balanced
            </button>
            <button 
              onClick={() => applyPreset('familyFocused')}
              className={`px-3 py-1 text-sm rounded border ${currentPreset === 'familyFocused' ? 
                'bg-gray-100 border-gray-300 font-medium' : 
                'bg-white hover:bg-gray-50'}`}
            >
              Family Focused
            </button>
            <button 
              onClick={() => applyPreset('hierarchyFocused')}
              className={`px-3 py-1 text-sm rounded border ${currentPreset === 'hierarchyFocused' ? 
                'bg-gray-100 border-gray-300 font-medium' : 
                'bg-white hover:bg-gray-50'}`}
            >
              Hierarchy Focused
            </button>
            <button 
              onClick={() => applyPreset('accessibilityFocused')}
              className={`px-3 py-1 text-sm rounded border ${currentPreset === 'accessibilityFocused' ? 
                'bg-gray-100 border-gray-300 font-medium' : 
                'bg-white hover:bg-gray-50'}`}
            >
              Accessibility Focused
            </button>
            <button 
              onClick={() => resetSettings()}
              className="px-3 py-1 text-sm bg-white border rounded hover:bg-gray-50 ml-auto"
            >
              Custom Settings
            </button>
          </div>
        </div>
        
        <div className="mb-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.keepFamiliesTogether}
              onChange={e => updateSetting(null, 'keepFamiliesTogether', e.target.checked)}
              className="rounded"
            />
            <span>Prioritize keeping families together</span>
          </label>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* First column - Seating Priorities */}
          <div>
            <h4 className="font-medium mb-2">Seating Priorities</h4>
            <div className="space-y-4">
              <div>
                <label className="flex justify-between">
                  <span className="block text-sm">Family Group</span>
                  <span className="text-sm font-medium">{settings.priorityWeights.familyGroup}</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="15"
                  value={settings.priorityWeights.familyGroup || 0}
                  onChange={e => updateSetting('priorityWeights', 'familyGroup', parseInt(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Not Important</span>
                  <span>Very Important</span>
                </div>
              </div>
              
              <div>
                <label className="flex justify-between">
                  <span className="block text-sm">Hierarchy (VIP Status)</span>
                  <span className="text-sm font-medium">{settings.priorityWeights.hierarchy}</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="15"
                  value={settings.priorityWeights.hierarchy}
                  onChange={e => updateSetting('priorityWeights', 'hierarchy', parseInt(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Not Important</span>
                  <span>Very Important</span>
                </div>
              </div>
              
              <div>
                <label className="flex justify-between">
                  <span className="block text-sm">Side (Bride/Groom)</span>
                  <span className="text-sm font-medium">{settings.priorityWeights.side}</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="15"
                  value={settings.priorityWeights.side}
                  onChange={e => updateSetting('priorityWeights', 'side', parseInt(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Mix Freely</span>
                  <span>Keep Separate</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Second column - Special Needs */}
          <div>
            <h4 className="font-medium mb-2">Special Needs & Preferences</h4>
            <div className="space-y-4">
              <div>
                <label className="flex justify-between">
                  <span className="block text-sm">Disability Accommodation</span>
                  <span className="text-sm font-medium">{settings.priorityWeights.disability}</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="15"
                  value={settings.priorityWeights.disability}
                  onChange={e => updateSetting('priorityWeights', 'disability', parseInt(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Optional</span>
                  <span>Mandatory</span>
                </div>
              </div>
              
              <div>
                <label className="flex justify-between">
                  <span className="block text-sm">Priority Seating</span>
                  <span className="text-sm font-medium">{settings.priorityWeights.prioritySeating}</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="15"
                  value={settings.priorityWeights.prioritySeating}
                  onChange={e => updateSetting('priorityWeights', 'prioritySeating', parseInt(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Ignore</span>
                  <span>Respect</span>
                </div>
              </div>
              
              <div>
                <label className="flex justify-between">
                  <span className="block text-sm">RSVP Status</span>
                  <span className="text-sm font-medium">{settings.priorityWeights.rsvpStatus}</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="15"
                  value={settings.priorityWeights.rsvpStatus}
                  onChange={e => updateSetting('priorityWeights', 'rsvpStatus', parseInt(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Equal</span>
                  <span>Confirmed First</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Third row - Preference Matching */}
        <div className="mt-6">
          <h4 className="font-medium mb-2">Preference Matching</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="flex justify-between">
                <span className="block text-sm">Food Choice</span>
                <span className="text-sm font-medium">{settings.priorityWeights.foodChoice}</span>
              </label>
              <input
                type="range"
                min="0"
                max="10"
                value={settings.priorityWeights.foodChoice}
                onChange={e => updateSetting('priorityWeights', 'foodChoice', parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Ignore</span>
                <span>Group</span>
              </div>
            </div>
            
            <div>
              <label className="flex justify-between">
                <span className="block text-sm">Attire</span>
                <span className="text-sm font-medium">{settings.priorityWeights.attire}</span>
              </label>
              <input
                type="range"
                min="0"
                max="10"
                value={settings.priorityWeights.attire}
                onChange={e => updateSetting('priorityWeights', 'attire', parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Mix</span>
                <span>Match</span>
              </div>
            </div>
            
            <div>
              <label className="flex justify-between">
                <span className="block text-sm">Table Preference</span>
                <span className="text-sm font-medium">{settings.priorityWeights.tablePreference || 0}</span>
              </label>
              <input
                type="range"
                min="0"
                max="10"
                value={settings.priorityWeights.tablePreference || 0}
                onChange={e => updateSetting('priorityWeights', 'tablePreference', parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Ignore</span>
                <span>Honor</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Advanced Options */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <h4 className="font-medium">Advanced Options</h4>
            <button 
              onClick={() => setAdvancedVisible(!advancedVisible)}
              className="text-sm text-blue-600 hover:text-blue-800"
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
                    className="rounded"
                  />
                  <span className="text-sm">Strict hierarchy separation (don't mix VIPs with general guests)</span>
                </label>
              </div>
              
              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.allowSplitFamilies}
                    onChange={e => updateSetting(null, 'allowSplitFamilies', e.target.checked)}
                    className="rounded"
                  />
                  <span className="text-sm">Allow splitting families when necessary</span>
                </label>
              </div>
              
              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.balanceTables}
                    onChange={e => updateSetting(null, 'balanceTables', e.target.checked)}
                    className="rounded"
                  />
                  <span className="text-sm">Balance table sizes (distribute guests evenly)</span>
                </label>
              </div>
            </div>
          )}
        </div>
        
        {/* Action button for this view */}
        <div className="mt-6 flex justify-center">
          <button
            onClick={handleAutoAssign}
            disabled={loading}
            className="px-8 py-3 bg-red-600 text-white font-medium rounded hover:bg-red-700 transition-colors disabled:bg-red-400"
          >
            {loading ? 'Assigning Guests...' : 'Auto-Assign Guests with These Settings'}
          </button>
        </div>
      </div>
    );
  };

  // Render table cards
  const renderTables = () => {
    if (activeTab !== 'tables') return null;
    
    console.log("Rendering tables view with tables:", tables);
    
    const filteredTables = getFilteredTables();
    const tableEntries = Object.entries(filteredTables);
    
    console.log("Filtered tables to render:", tableEntries.length);
    
    if (tableEntries.length === 0) {
      return (
        <div className="text-center py-10">
          <p className="text-gray-500">No tables match your search criteria.</p>
        </div>
      );
    }
    
    return (
      <div>
        <div className="mb-4 flex justify-between items-center">
          <h3 className="text-lg font-medium">Table Assignments</h3>
          <div className="flex">
            <input 
              type="text" 
              placeholder="Filter tables..." 
              className="px-3 py-2 border rounded-l text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="bg-gray-100 px-3 py-2 rounded-r border-t border-r border-b hover:bg-gray-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tableEntries.map(([tableName, table]) => {
            // Debug this table
            debugTable(tableName, table);
            
            // Handle cases where table.guests might be undefined
            const guests = table.guests || [];
            const filledSeats = table.capacity - (table.availableSeats || 0);
            const filledPercentage = (filledSeats / table.capacity) * 100;
            
            console.log(`Table ${tableName}: ${guests.length} guests, ${filledSeats} filled seats, ${filledPercentage}% filled`);
            
            // Determine progress bar color based on table type
            let progressColor = "bg-gray-300";
            if (tableName.includes('VIP')) {
              progressColor = "bg-red-200";
            } else if (tableName.includes('Accessibility')) {
              progressColor = "bg-blue-200";
            } else if (tableName.includes('Standard')) {
              progressColor = "bg-green-200";
            }
            
            return (
              <div 
                key={tableName} 
                className={`border-l-4 ${getTableColor(tableName)} p-4 bg-white rounded shadow`}
              >
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-lg font-medium">{tableName}</h3>
                  <div className="flex">
                    <button className="px-3 py-1 text-sm bg-gray-100 rounded-l border hover:bg-gray-200">VIEW</button>
                    <button className="px-3 py-1 text-sm bg-gray-100 rounded-r border-t border-r border-b hover:bg-gray-200">EDIT</button>
                  </div>
                </div>
                
                <div className="text-sm text-gray-600 mb-1">
                  {filledSeats} seats filled • {table.availableSeats || 0} available
                </div>
                
                <div className="w-full bg-gray-100 rounded-full h-1.5 mb-3">
                  <div 
                    className={`${progressColor} h-1.5 rounded-full`} 
                    style={{ width: `${filledPercentage}%` }}
                  ></div>
                </div>
                
                {guests.length > 0 ? (
                  <div className="mt-3">
                    <h4 className="font-medium text-sm mb-1">Assigned Guests:</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      {guests.map((guest, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${getGuestSideColor(guest.side)}`}></span>
                          <span>{guest.name}</span>
                          <span className="text-xs text-gray-500">({guest.hierarchy || 'Guest'})</span>
                          {guest.hasDisability && (
                            <span className="text-xs bg-blue-50 text-blue-600 px-1 rounded">Accessibility</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="mt-3 text-sm text-gray-500">
                    No guests assigned to this table yet.
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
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
        <div className="p-4 border-b">
          <h3 className="text-lg font-medium">Guest List</h3>
          <p className="text-sm text-gray-500">All guests and their current table assignments</p>
        </div>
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
                if (table.guests && table.guests.some(g => g.name === guest.name)) {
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
        <h3 className="text-lg font-medium mb-2">Validation Results</h3>
        
        {validation.issues && validation.issues.length > 0 && (
          <div className="mb-4">
            <h4 className="text-lg font-medium text-red-700 mb-2">Issues</h4>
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
        
        {validation.warnings && validation.warnings.length > 0 && (
          <div>
            <h4 className="text-lg font-medium text-yellow-700 mb-2">Warnings</h4>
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
        
        {(!validation.issues || validation.issues.length === 0) && 
         (!validation.warnings || validation.warnings.length === 0) && (
          <div className="text-green-700 p-4 bg-green-50 rounded">
            <p className="flex items-center">
              <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              No issues or warnings found with the current seating arrangement.
            </p>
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
      <div className="mt-4 border-t pt-4">
        <h3 className="font-medium mb-3">Assignment Statistics</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-4">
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
        
        <div className="mt-4 grid grid-cols-2 gap-4">
          <div>
            <div className="text-sm text-gray-600">Bride's Side</div>
            <div className="text-xl font-semibold">{stats.brideCount} guests</div>
          </div>
          <div>
            <div className="text-sm text-gray-600">Groom's Side</div>
            <div className="text-xl font-semibold">{stats.groomCount} guests</div>
          </div>
        </div>
      </div>
    );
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
        {renderConfigPanel()}
        {renderTables()}
        {renderGuestList()}
        {renderWarnings()}
      </div>
      
      {/* Statistics */}
      {renderStatistics()}
    </div>
  );
}

export default SeatingManager;