// // import { useState, useEffect, useRef } from 'react';
// // import { sampleGuests, sampleTables, presets } from '../components/Dashboard/EventSeating/seed';
// // import useGuestManagement from './useGuestManagement';
// // import useTableManagement from './useTableManagement';
// // import useSeatingAssignment from './useSeatingAssignment';
// // import useSeatingValidation from './useSeatingValidation';
// // import { getTableColor, getGuestSideColor } from '../../utils/uiUtils';

// // const useSeating = (initialGuests = [], initialTables = {}) => {
// //   const initialized = useRef(false);
  
// //   // State management
// //   const [validation, setValidation] = useState(null);
// //   const [loading, setLoading] = useState(false);
// //   const [assignmentComplete, setAssignmentComplete] = useState(false);
// //   const [currentPreset, setCurrentPreset] = useState('balanced');
// //   const [settings, setSettings] = useState(presets.balanced); // Start with balanced preset

// //   // Initialize with specialized hooks
// //   const { 
// //     guests, 
// //     setGuests,
// //     getFlattenedGuests
// //   } = useGuestManagement(initialGuests, sampleGuests);

// //   const { 
// //     tables, 
// //     setTables,
// //     findGuestTableAssignment,
// //     handleMoveGuest: moveGuest
// //   } = useTableManagement(initialTables, sampleTables);

// //   const { assignSeating } = useSeatingAssignment();
// //   const { validateAssignments } = useSeatingValidation();

// //   // Initialize data
// //   useEffect(() => {
// //     if (initialized.current) return;
    
// //     if (initialGuests.length > 0) {
// //       setGuests(initialGuests);
// //     }
    
// //     if (Object.keys(initialTables).length > 0) {
// //       setTables(initialTables);
// //     }
    
// //     initialized.current = true;
// //   }, [initialGuests, initialTables, setGuests, setTables]);

// //   // Handle auto assignment with improved algorithm
// //   const handleAutoAssign = () => {
// //     setLoading(true);
    
// //     // Using setTimeout to prevent UI from freezing
// //     setTimeout(() => {
// //       try {
// //         // Run the seating algorithm
// //         const result = assignSeating(guests, tables, settings);
        
// //         // Update state with results
// //         setTables(result.tables);
// //         setValidation(result.validation);
// //         setAssignmentComplete(true);
// //       } catch (error) {
// //         console.error("Error in assignment process:", error);
// //       } finally {
// //         setLoading(false);
// //       }
// //     }, 100);
// //   };

// //   // Calculate seating statistics
// //   const calculateStatistics = () => {
// //     const stats = {
// //       totalGuests: 0,
// //       totalAssigned: 0,
// //       totalCapacity: 0,
// //       availableSeats: 0,
// //       utilization: 0,
// //       brideCount: 0,
// //       groomCount: 0
// //     };
    
// //     // Count total guests, capacity and utilization
// //     Object.entries(tables).forEach(([tableName, table]) => {
// //       const tableGuests = table.guests || [];
// //       stats.totalGuests += tableGuests.length;
// //       stats.totalCapacity += table.capacity || 0;
// //       stats.availableSeats += table.availableSeats || 0;
      
// //       // Count bride/groom distribution
// //       tableGuests.forEach(guest => {
// //         if (guest.side === 'Bride') stats.brideCount++;
// //         else if (guest.side === 'Groom') stats.groomCount++;
// //       });
// //     });
    
// //     stats.totalAssigned = stats.totalGuests;
// //     stats.utilization = Math.round((stats.totalAssigned / stats.totalCapacity) * 100);
    
// //     return stats;
// //   };

// //   // Reset all table assignments
// //   const handleResetAssignments = () => {
// //     // Important: Create a new object, don't modify the existing one
// //     const resetTables = {};
    
// //     // Reset each table to empty
// //     Object.entries(tables).forEach(([tableName, table]) => {
// //       resetTables[tableName] = {
// //         ...table,
// //         availableSeats: table.capacity,
// //         guests: []
// //       };
// //     });
    
// //     // Update state with reset tables
// //     setTables(resetTables);
// //     setAssignmentComplete(false);
// //     setValidation(null);
// //   };

// //   // Handle manual guest reassignment between tables
// //   const handleMoveGuest = (guestName, fromTable, toTable) => {
// //     const updatedTables = moveGuest(guestName, fromTable, toTable);
    
// //     if (updatedTables) {
// //       // Re-validate after manual move
// //       const assignmentInfo = {
// //         splitFamilies: new Set(),
// //         unassignedGuests: [],
// //         disabledGuestsNotInAccessibility: [],
// //         vipsNotInVipTables: []
// //       };
      
// //       const guest = updatedTables[toTable].guests.find(g => g.name === guestName);
      
// //       // Check if this move affects validation
// //       if (guest.hasDisability && !toTable.includes('Accessibility') && settings.priorityWeights.disability > 0) {
// //         assignmentInfo.disabledGuestsNotInAccessibility.push(guest.name);
// //       }
      
// //       if (guest.hierarchy && guest.hierarchy.includes('VIP') && !toTable.includes('VIP') && settings.priorityWeights.hierarchy > 0) {
// //         assignmentInfo.vipsNotInVipTables.push(guest.name);
// //       }
      
// //       const updatedValidation = validateAssignments(updatedTables, guests, settings, assignmentInfo);
// //       setValidation(updatedValidation);
// //     }
// //   };

// //   // Update settings value
// //   const updateSetting = (category, name, value) => {
// //     setSettings(prev => {
// //       if (category) {
// //         return {
// //           ...prev,
// //           [category]: {
// //             ...prev[category],
// //             [name]: value
// //           }
// //         };
// //       } else {
// //         return {
// //           ...prev,
// //           [name]: value
// //         };
// //       }
// //     });
// //   };

// //   // Apply a preset configuration
// //   const applyPreset = (presetName) => {
// //     if (presets[presetName]) {
// //       setSettings(presets[presetName]);
// //       setCurrentPreset(presetName);
// //     }
// //   };

// //   // Reset to default settings
// //   const resetSettings = () => {
// //     setSettings({
// //       ...presets.balanced,
// //       strictHierarchySeparation: false,
// //       allowSplitFamilies: true,
// //       balanceTables: true
// //     });
// //     setCurrentPreset('');
// //   };

// //   return {
// //     // State
// //     guests,
// //     tables,
// //     validation,
// //     loading,
// //     assignmentComplete,
// //     settings,
// //     currentPreset,
    
// //     // Actions
// //     handleAutoAssign,
// //     handleResetAssignments,
// //     updateSetting,
// //     applyPreset,
// //     resetSettings,
// //     handleMoveGuest,
    
// //     // Helpers
// //     calculateStatistics,
// //     getTableColor,
// //     getGuestSideColor,
// //     findGuestTableAssignment,
// //     getFlattenedGuests
// //   };
// // };

// // export default useSeating;

// import { useState, useEffect, useRef } from 'react';
// import { sampleGuests, sampleTables, presets } from '../components/Dashboard/EventSeating/seed';
// import useGuestManagement from './useGuestManagement';
// import useTableManagement from './useTableManagement';
// import useSeatingAssignment from './useSeatingAssignment';
// import useSeatingValidation from './useSeatingValidation';
// import { getTableColor, getGuestSideColor } from '../../utils/uiUtils';

// const useSeating = (initialGuests = [], initialTables = {}) => {
//   // console.log('🏁 useSeating hook initialized', { 
//   //   initialGuests: initialGuests.length, 
//   //   initialTables: Object.keys(initialTables).length 
//   // });
  
//   const initialized = useRef(false);
  
//   // State management
//   const [validation, setValidation] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [assignmentComplete, setAssignmentComplete] = useState(false);
//   const [currentPreset, setCurrentPreset] = useState('balanced');
//   const [settings, setSettings] = useState(presets.balanced); // Start with balanced preset
  
//   // console.log('⚙️ Initial settings', { 
//   //   currentPreset, 
//   //   familyPriority: settings.priorityWeights?.familyGroup,
//   //   hierarchyPriority: settings.priorityWeights?.hierarchy,
//   //   disabilityPriority: settings.priorityWeights?.disability,
//   //   keepFamiliesTogether: settings.keepFamiliesTogether,
//   //   balanceTables: settings.balanceTables
//   // });

//   // Initialize with specialized hooks
//   const { 
//     guests, 
//     setGuests,
//     getFlattenedGuests
//   } = useGuestManagement(initialGuests, sampleGuests);

//   const { 
//     tables, 
//     setTables,
//     findGuestTableAssignment,
//     handleMoveGuest: moveGuest
//   } = useTableManagement(initialTables, sampleTables);

//   const { assignSeating } = useSeatingAssignment();
//   const { validateAssignments } = useSeatingValidation();

//   // Initialize data
//   useEffect(() => {
//     if (initialized.current) return;
    
//     // console.log('🔄 Initializing data in useSeating');
    
//     if (initialGuests.length > 0) {
//       // console.log(`📋 Setting ${initialGuests.length} initial guests`);
//       setGuests(initialGuests);
//     } else {
//       // console.log('📋 Using sample guests data');
//     }
    
//     if (Object.keys(initialTables).length > 0) {
//       // console.log(`🪑 Setting ${Object.keys(initialTables).length} initial tables`);
//       setTables(initialTables);
//     } else {
//       // console.log('🪑 Using sample tables data');
//     }
    
//     initialized.current = true;
//   }, [initialGuests, initialTables, setGuests, setTables]);

//   // Handle auto assignment with improved algorithm
//   const handleAutoAssign = () => {
//     // console.log('🚀 Starting auto-assignment with settings:', {
//     //   currentPreset,
//     //   settings: {
//     //     priorityWeights: {
//     //       familyGroup: settings.priorityWeights.familyGroup,
//     //       hierarchy: settings.priorityWeights.hierarchy,
//     //       disability: settings.priorityWeights.disability,
//     //       prioritySeating: settings.priorityWeights.prioritySeating,
//     //       side: settings.priorityWeights.side,
//     //       rsvpStatus: settings.priorityWeights.rsvpStatus,
//     //       foodChoice: settings.priorityWeights.foodChoice,
//     //       attire: settings.priorityWeights.attire,
//     //       tablePreference: settings.priorityWeights.tablePreference
//     //     },
//     //     keepFamiliesTogether: settings.keepFamiliesTogether,
//     //     balanceTables: settings.balanceTables,
//     //     strictHierarchySeparation: settings.strictHierarchySeparation,
//     //     allowSplitFamilies: settings.allowSplitFamilies
//     //   }
//     // });
    
//     setLoading(true);
    
//     // Using setTimeout to prevent UI from freezing
//     setTimeout(() => {
//       try {
//         // console.time('⏱️ Seating Assignment');
        
//         // Run the seating algorithm
//         const result = assignSeating(guests, tables, settings);
        
//         // console.timeEnd('⏱️ Seating Assignment');
//         // console.log('✅ Assignment complete!', { 
//         //   tablesCount: Object.keys(result.tables).length,
//         //   validationWarnings: result.validation?.warnings?.length || 0
//         // });
        
//         // Update state with results
//         setTables(result.tables);
//         setValidation(result.validation);
//         setAssignmentComplete(true);
//       } catch (error) {
//         console.error("❌ Error in assignment process:", error);
//       } finally {
//         setLoading(false);
//       }
//     }, 100);
//   };

//   // Calculate seating statistics
//   const calculateStatistics = () => {
//     // console.log('📊 Calculating seating statistics');
    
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
//     Object.entries(tables).forEach(([tableName, table]) => {
//       const tableGuests = table.guests || [];
//       stats.totalGuests += tableGuests.length;
//       stats.totalCapacity += table.capacity || 0;
//       stats.availableSeats += table.availableSeats || 0;
      
//       // Count bride/groom distribution
//       tableGuests.forEach(guest => {
//         if (guest.side === 'Bride') stats.brideCount++;
//         else if (guest.side === 'Groom') stats.groomCount++;
//       });
//     });
    
//     stats.totalAssigned = stats.totalGuests;
//     stats.utilization = Math.round((stats.totalAssigned / stats.totalCapacity) * 100);
    
//     // console.log('📊 Statistics calculated:', stats);
    
//     return stats;
//   };

//   // Reset all table assignments
//   const handleResetAssignments = () => {
//     // console.log('🔄 Resetting all table assignments');
    
//     // Important: Create a new object, don't modify the existing one
//     const resetTables = {};
    
//     // Reset each table to empty
//     Object.entries(tables).forEach(([tableName, table]) => {
//       resetTables[tableName] = {
//         ...table,
//         availableSeats: table.capacity,
//         guests: []
//       };
//     });
    
//     // Update state with reset tables
//     setTables(resetTables);
//     setAssignmentComplete(false);
//     setValidation(null);
    
//     // console.log('✅ Assignments reset successfully');
//   };

//   // Handle manual guest reassignment between tables
//   const handleMoveGuest = (guestName, fromTable, toTable) => {
//     // console.log(`🔄 Moving guest "${guestName}" from "${fromTable}" to "${toTable}"`);
    
//     const updatedTables = moveGuest(guestName, fromTable, toTable);
    
//     if (updatedTables) {
//       // console.log('✅ Guest moved successfully');
      
//       // Re-validate after manual move
//       const assignmentInfo = {
//         splitFamilies: new Set(),
//         unassignedGuests: [],
//         disabledGuestsNotInAccessibility: [],
//         vipsNotInVipTables: []
//       };
      
//       const guest = updatedTables[toTable].guests.find(g => g.name === guestName);
      
//       // Check if this move affects validation
//       if (guest.hasDisability && !toTable.includes('Accessibility') && settings.priorityWeights.disability > 0) {
//         // console.log('⚠️ Guest with disability moved to non-accessibility table');
//         assignmentInfo.disabledGuestsNotInAccessibility.push(guest.name);
//       }
      
//       if (guest.hierarchy && guest.hierarchy.includes('VIP') && !toTable.includes('VIP') && settings.priorityWeights.hierarchy > 0) {
//         // console.log('⚠️ VIP guest moved to non-VIP table');
//         assignmentInfo.vipsNotInVipTables.push(guest.name);
//       }
      
//       // console.log('🔍 Re-validating assignments after manual move');
//       const updatedValidation = validateAssignments(updatedTables, guests, settings, assignmentInfo);
//       setValidation(updatedValidation);
//     } else {
//       // console.warn('❌ Failed to move guest');
//     }
//   };
//   const setTablesDirectly = (newTables) => {
//     setTables(newTables);
//     // Reset other state related to assignments
//     setAssignmentComplete(false);
//     setValidation(null);
//   };
//   // Update settings value
//   const updateSetting = (category, name, value) => {
//     // console.log(`⚙️ Updating setting: ${category ? `${category}.${name}` : name} = ${value}`);
    
//     setSettings(prev => {
//       let newSettings;
      
//       if (category) {
//         newSettings = {
//           ...prev,
//           [category]: {
//             ...prev[category],
//             [name]: value
//           }
//         };
//       } else {
//         newSettings = {
//           ...prev,
//           [name]: value
//         };
//       }
      
//       return newSettings;
//     });
//   };

//   const applyPreset = (presetName) => {
//     if (presets[presetName]) {
//       const presetSettings = presets[presetName];
      
//       // Ensure all boolean settings have defaults if missing
//       const completeSettings = {
//         ...presetSettings,
//         balanceTables: presetSettings.balanceTables !== undefined ? presetSettings.balanceTables : true,
//         strictHierarchySeparation: presetSettings.strictHierarchySeparation !== undefined ? presetSettings.strictHierarchySeparation : false,
//         allowSplitFamilies: presetSettings.allowSplitFamilies !== undefined ? presetSettings.allowSplitFamilies : true
//       };
      
//       setSettings(completeSettings);
//       setCurrentPreset(presetName);
//     }
//   };

//   // Reset to default settings
//   const resetSettings = () => {
//     // console.log('🔄 Resetting to default settings');
    
//     const defaultSettings = {
//       ...presets.balanced,
//       strictHierarchySeparation: false,
//       allowSplitFamilies: true,
//       balanceTables: true
//     };
    
//     setSettings(defaultSettings);
//     setCurrentPreset('');
    
//     // console.log('✅ Settings reset to defaults');
//   };

//   // Log settings changes
//   useEffect(() => {
//     if (initialized.current) {
//       // console.log('⚙️ Settings updated:', { 
//       //   currentPreset, 
//       //   familyPriority: settings.priorityWeights?.familyGroup,
//       //   hierarchyPriority: settings.priorityWeights?.hierarchy,
//       //   disabilityPriority: settings.priorityWeights?.disability,
//       //   keepFamiliesTogether: settings.keepFamiliesTogether,
//       //   balanceTables: settings.balanceTables
//       // });
//     }
//   }, [settings, currentPreset]);

//   return {
//     // State
//     guests,
//     tables,
//     validation,
//     loading,
//     assignmentComplete,
//     settings,
//     currentPreset,
//     setTablesDirectly,
    
//     // Actions
//     handleAutoAssign,
//     handleResetAssignments,
//     updateSetting,
//     applyPreset,
//     resetSettings,
//     handleMoveGuest,
    
//     // Helpers
//     calculateStatistics,
//     getTableColor,
//     getGuestSideColor,
//     findGuestTableAssignment,
//     getFlattenedGuests
//   };
// };

// export default useSeating;
// useSeating.js - Enhanced with integrated table generation
import { useState, useEffect, useRef } from 'react';
import { sampleGuests, sampleTables, presets } from '../components/Dashboard/EventSeating/seed';
import useGuestManagement from './useGuestManagement';
import useTableManagement from './useTableManagement';
import useSeatingAssignment from './useSeatingAssignment';
import useSeatingValidation from './useSeatingValidation';
import { getTableColor, getGuestSideColor } from '../../utils/uiUtils';
import { generateOptimalTables, flattenGuestList } from '../../utils/tableGenerator';

const useSeating = (initialGuests = [], initialTables = {}) => {
  const initialized = useRef(false);
  
  // State management
  const [validation, setValidation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [assignmentComplete, setAssignmentComplete] = useState(false);
  const [currentPreset, setCurrentPreset] = useState('balanced');
  const [settings, setSettings] = useState(presets.balanced); // Start with balanced preset
  
  // Initialize with specialized hooks
  const { 
    guests, 
    setGuests,
    getFlattenedGuests
  } = useGuestManagement(initialGuests, sampleGuests);

  const { 
    tables, 
    setTables,
    findGuestTableAssignment,
    handleMoveGuest: moveGuest
  } = useTableManagement(initialTables, sampleTables);

  const { assignSeating } = useSeatingAssignment();
  const { validateAssignments } = useSeatingValidation();

  // Initialize data
  useEffect(() => {
    if (initialized.current) return;
    
    if (initialGuests.length > 0) {
      setGuests(initialGuests);
    }
    
    if (Object.keys(initialTables).length > 0) {
      setTables(initialTables);
    }
    
    initialized.current = true;
  }, [initialGuests, initialTables, setGuests, setTables]);

  // Generate tables based on guest needs and configuration
  const generateTables = (tableOptions = {}) => {
    if (!guests || guests.length === 0) return;
    console.log("🔄 FLOW: Starting table generation with options:", tableOptions);
    console.log("🔄 FLOW: Current guest count:", guests.length);
    setLoading(true);
    
    try {
      // Use default options if none provided
      const options = {
        defaultCapacity: 8,
        maxCapacity: 12,
        minCapacity: 4,
        vipTableCapacity: 6,
        accessibilityTableCapacity: 6,
        standardTableCapacity: 8,
        extraCapacityBuffer: 10,
        tableTypes: ['VIP', 'Accessibility', 'Standard'],
        ...tableOptions
      };
      
      // Generate optimal tables using the utility function
      const generatedTables = generateOptimalTables(guests, options);
      
      // Reset assignments when tables change
      setTables(generatedTables);
      setAssignmentComplete(false);
      setValidation(null);
      
      return generatedTables;
    } catch (error) {
      console.error("Error generating tables:", error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Handle auto assignment with improved algorithm
  const handleAutoAssign = () => {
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
      } catch (error) {
        console.error("Error in assignment process:", error);
      } finally {
        setLoading(false);
      }
    }, 100);
  };

  // Calculate seating statistics - this now uses the actual table data
  const calculateStatistics = () => {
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
    Object.entries(tables).forEach(([tableName, table]) => {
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

  // Reset all table assignments
  const handleResetAssignments = () => {
    // Important: Create a new object, don't modify the existing one
    const resetTables = {};
    
    // Reset each table to empty
    Object.entries(tables).forEach(([tableName, table]) => {
      resetTables[tableName] = {
        ...table,
        availableSeats: table.capacity,
        guests: []
      };
    });
    
    // Update state with reset tables
    setTables(resetTables);
    setAssignmentComplete(false);
    setValidation(null);
  };

  // Handle manual guest reassignment between tables
  const handleMoveGuest = (guestName, fromTable, toTable) => {
    const updatedTables = moveGuest(guestName, fromTable, toTable);
    
    if (updatedTables) {
      // Re-validate after manual move
      const assignmentInfo = {
        splitFamilies: new Set(),
        unassignedGuests: [],
        disabledGuestsNotInAccessibility: [],
        vipsNotInVipTables: []
      };
      
      const guest = updatedTables[toTable].guests.find(g => g.name === guestName);
      
      // Check if this move affects validation
      if (guest.hasDisability && !toTable.includes('Accessibility') && settings.priorityWeights.disability > 0) {
        assignmentInfo.disabledGuestsNotInAccessibility.push(guest.name);
      }
      
      if (guest.hierarchy && guest.hierarchy.includes('VIP') && !toTable.includes('VIP') && settings.priorityWeights.hierarchy > 0) {
        assignmentInfo.vipsNotInVipTables.push(guest.name);
      }
      
      const updatedValidation = validateAssignments(updatedTables, guests, settings, assignmentInfo);
      setValidation(updatedValidation);
    }
  };

  // Set tables directly from TableGenerator component
  const setTablesDirectly = (newTables) => {
    setTables(newTables);
    // Reset other state related to assignments
    setAssignmentComplete(false);
    setValidation(null);
  };
  
  // Update settings value
  const updateSetting = (category, name, value) => {
    setSettings(prev => {
      let newSettings;
      
      if (category) {
        newSettings = {
          ...prev,
          [category]: {
            ...prev[category],
            [name]: value
          }
        };
      } else {
        newSettings = {
          ...prev,
          [name]: value
        };
      }
      
      return newSettings;
    });
  };

  // Apply a seating strategy preset
  const applyPreset = (presetName) => {
    if (presets[presetName]) {
      const presetSettings = presets[presetName];
      
      // Ensure all boolean settings have defaults if missing
      const completeSettings = {
        ...presetSettings,
        balanceTables: presetSettings.balanceTables !== undefined ? presetSettings.balanceTables : true,
        strictHierarchySeparation: presetSettings.strictHierarchySeparation !== undefined ? presetSettings.strictHierarchySeparation : false,
        allowSplitFamilies: presetSettings.allowSplitFamilies !== undefined ? presetSettings.allowSplitFamilies : true
      };
      
      setSettings(completeSettings);
      setCurrentPreset(presetName);
    }
  };

  // Reset to default settings
  const resetSettings = () => {
    const defaultSettings = {
      ...presets.balanced,
      strictHierarchySeparation: false,
      allowSplitFamilies: true,
      balanceTables: true
    };
    
    setSettings(defaultSettings);
    setCurrentPreset('');
  };

  // Generate guest analysis for TableGenerator
  const analyzeGuests = () => {
    if (!guests || guests.length === 0) return null;
    
    // Flatten guests to get total count including subguests
    const flattenedGuests = getFlattenedGuests();
    
    // Count VIPs and guests with disabilities
    const vipCount = flattenedGuests.filter(
      g => g.hierarchy && g.hierarchy.toString().toLowerCase().includes("vip")
    ).length;
    
    const disabilityCount = flattenedGuests.filter(
      g => g.hasDisability
    ).length;
    
    return {
      totalGuests: flattenedGuests.length,
      vipCount,
      disabilityCount,
      mainGuestCount: guests.length
    };
  };

  return {
    // State
    guests,
    tables,
    validation,
    loading,
    assignmentComplete,
    settings,
    currentPreset,
    
    // Actions
    setTablesDirectly,
    generateTables,
    handleAutoAssign,
    handleResetAssignments,
    updateSetting,
    applyPreset,
    resetSettings,
    handleMoveGuest,
    
    // Analysis
    calculateStatistics,
    analyzeGuests,
    
    // Helpers
    getTableColor,
    getGuestSideColor,
    findGuestTableAssignment,
    getFlattenedGuests
  };
};

export default useSeating;