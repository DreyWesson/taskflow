import React, { useState, useEffect } from "react";
import {
  Plus,
  Minus,
  XCircle,
  Info,
  Settings,
  Table,
  Users,
  RefreshCw,
} from "lucide-react";
import { flattenGuestList, generateOptimalTables } from "../../../../utils/tableGenerator";


// const TableGenerator = ({ guests, onTablesGenerated }) => {
//   // State for table configuration options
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
//   const [showAdvanced, setShowAdvanced] = useState(false);
//   const [guestAnalysis, setGuestAnalysis] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState(false);
//   const [error, setError] = useState(null);

//   // Calculate guest stats when component mounts
//   useEffect(() => {
//     if (guests && guests.length > 0) {
//       // Flatten guests to get total count including subguests
//       const flattenedGuests = flattenGuestList(guests);

//       // Count VIPs and guests with disabilities
//       const vipCount = flattenedGuests.filter(
//         (g) =>
//           g.hierarchy && (g.hierarchy.includes("VIP") || g.hierarchy === "VIP")
//       ).length;

//       const disabilityCount = flattenedGuests.filter(
//         (g) => g.hasDisability
//       ).length;

//       setGuestAnalysis({
//         totalGuests: flattenedGuests.length,
//         vipCount,
//         disabilityCount,
//         mainGuestCount: guests.length,
//       });
//     }
//   }, [guests]);

//   // Handle generating tables
//   // const handleGenerateTables = () => {
//   //   if (!guests || guests.length === 0) return;

//   //   const options = {
//   //     tableTypes,
//   //     ...tableCapacities
//   //   };

//   //   const generatedTables = generateOptimalTables(guests, options);
//   //   onTablesGenerated(generatedTables);
//   // };
//   const handleGenerateTables = () => {
//     if (!guests || guests.length === 0) return;

//     // Show loading indicator
//     const loadingStart = performance.now();
//     setLoading(true);

//     // Use setTimeout to avoid UI freeze
//     setTimeout(() => {
//       try {
//         console.log("🚀 Generating tables with options:", {
//           tableTypes,
//           ...tableCapacities,
//         });

//         const options = {
//           tableTypes,
//           ...tableCapacities,
//         };

//         // Generate the tables
//         const generatedTables = generateOptimalTables(guests, options);

//         // Log success
//         console.log(
//           `✅ Generated ${
//             Object.keys(generatedTables).length
//           } tables with total capacity: ${Object.values(generatedTables).reduce(
//             (sum, table) => sum + table.capacity,
//             0
//           )}`
//         );
//         console.log(generatedTables);
//         console.log(guests)
//         // Call the callback
//         onTablesGenerated(generatedTables);

//         // Show a brief success message or notification
//         setSuccess(true);
//         setTimeout(() => setSuccess(false), 2000);
//       } catch (error) {
//         console.error("❌ Error generating tables:", error);
//         setError("Failed to generate tables. Please try again.");
//       } finally {
//         // Ensure we show loading for at least 500ms for UX
//         const elapsed = performance.now() - loadingStart;
//         setTimeout(() => setLoading(false), Math.max(0, 500 - elapsed));
//       }
//     }, 50);
//   };

//   // Handle toggling table types
//   const toggleTableType = (type) => {
//     if (tableTypes.includes(type)) {
//       // Don't allow removing all table types
//       if (tableTypes.length > 1) {
//         setTableTypes(tableTypes.filter((t) => t !== type));
//       }
//     } else {
//       setTableTypes([...tableTypes, type]);
//     }
//   };

//   // Handle capacity changes
//   const updateCapacity = (key, delta) => {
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

//   // Helper to flatten guest list (include subguests)
//   const flattenGuestList = (guestList) => {
//     const flat = [];
//     guestList.forEach((guest) => {
//       flat.push({ ...guest, isMainGuest: true });
//       if (guest.subGuests && guest.subGuests.length > 0) {
//         guest.subGuests.forEach((sg) => {
//           flat.push({ ...sg, isMainGuest: false, mainGuestName: guest.name });
//         });
//       }
//     });
//     return flat;
//   };

//   return (
//     <div className="bg-white rounded-lg border border-neutral-200 shadow-sm p-6">
//       {/* Header */}
//       <div className="flex items-center justify-between mb-6">
//         <div className="flex items-center">
//           <div className="bg-primary-100 p-2 rounded-lg mr-3">
//             <Table size={20} className="text-primary-600" />
//           </div>
//           <div>
//             <h3 className="text-lg font-semibold">Smart Table Generator</h3>
//             <p className="text-sm text-neutral-500">
//               Configure and generate optimal tables for your event
//             </p>
//           </div>
//         </div>

//         <button
//           className="text-sm text-primary-600 flex items-center"
//           onClick={() => setShowAdvanced(!showAdvanced)}
//         >
//           <Settings size={16} className="mr-1" />
//           {showAdvanced ? "Hide" : "Show"} Advanced Options
//         </button>
//       </div>

//       {/* Guest summary */}
//       {guestAnalysis && (
//         <div className="bg-neutral-50 p-4 rounded-lg mb-6">
//           <div className="flex items-center mb-2">
//             <Users size={16} className="text-neutral-600 mr-2" />
//             <h4 className="font-medium">Guest Summary</h4>
//           </div>
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//             <div>
//               <div className="text-sm text-neutral-500">Total Guests</div>
//               <div className="text-xl font-semibold">
//                 {guestAnalysis.totalGuests}
//               </div>
//             </div>
//             <div>
//               <div className="text-sm text-neutral-500">Main Guests</div>
//               <div className="text-xl font-semibold">
//                 {guestAnalysis.mainGuestCount}
//               </div>
//             </div>
//             <div>
//               <div className="text-sm text-neutral-500">VIP Guests</div>
//               <div className="text-xl font-semibold">
//                 {guestAnalysis.vipCount}
//               </div>
//             </div>
//             <div>
//               <div className="text-sm text-neutral-500">With Disabilities</div>
//               <div className="text-xl font-semibold">
//                 {guestAnalysis.disabilityCount}
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Table types selection */}
//       <div className="mb-6">
//         <h4 className="text-sm font-medium mb-3">Table Types</h4>
//         <div className="flex flex-wrap gap-2">
//           <TableTypeButton
//             type="VIP"
//             isSelected={tableTypes.includes("VIP")}
//             icon={<div className="w-3 h-3 rounded-full bg-purple-500 mr-2" />}
//             onClick={() => toggleTableType("VIP")}
//           />
//           <TableTypeButton
//             type="Accessibility"
//             isSelected={tableTypes.includes("Accessibility")}
//             icon={<div className="w-3 h-3 rounded-full bg-blue-500 mr-2" />}
//             onClick={() => toggleTableType("Accessibility")}
//           />
//           <TableTypeButton
//             type="Standard"
//             isSelected={tableTypes.includes("Standard")}
//             icon={<div className="w-3 h-3 rounded-full bg-green-500 mr-2" />}
//             onClick={() => toggleTableType("Standard")}
//           />
//         </div>
//       </div>

//       {/* Basic capacity settings */}
//       <div className="mb-6">
//         <div className="flex justify-between items-center mb-3">
//           <h4 className="text-sm font-medium">Table Capacities</h4>
//           <div className="text-xs text-neutral-500 flex items-center">
//             <Info size={12} className="mr-1" />
//             Adjust how many guests each table can seat
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           {tableTypes.includes("VIP") && (
//             <CapacityControl
//               label="VIP Tables"
//               value={tableCapacities.vipTableCapacity}
//               onIncrease={() => updateCapacity("vipTableCapacity", 1)}
//               onDecrease={() => updateCapacity("vipTableCapacity", -1)}
//             />
//           )}
//           {tableTypes.includes("Accessibility") && (
//             <CapacityControl
//               label="Accessibility Tables"
//               value={tableCapacities.accessibilityTableCapacity}
//               onIncrease={() => updateCapacity("accessibilityTableCapacity", 1)}
//               onDecrease={() =>
//                 updateCapacity("accessibilityTableCapacity", -1)
//               }
//             />
//           )}
//           {tableTypes.includes("Standard") && (
//             <CapacityControl
//               label="Standard Tables"
//               value={tableCapacities.standardTableCapacity}
//               onIncrease={() => updateCapacity("standardTableCapacity", 1)}
//               onDecrease={() => updateCapacity("standardTableCapacity", -1)}
//             />
//           )}
//         </div>
//       </div>

//       {/* Advanced options */}
//       {showAdvanced && (
//         <div className="mb-6 bg-neutral-50 p-4 rounded-lg">
//           <h4 className="text-sm font-medium mb-3">Advanced Configuration</h4>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
//             <CapacityControl
//               label="Min Table Capacity"
//               value={tableCapacities.minCapacity}
//               onIncrease={() => updateCapacity("minCapacity", 1)}
//               onDecrease={() => updateCapacity("minCapacity", -1)}
//             />
//             <CapacityControl
//               label="Max Table Capacity"
//               value={tableCapacities.maxCapacity}
//               onIncrease={() => updateCapacity("maxCapacity", 1)}
//               onDecrease={() => updateCapacity("maxCapacity", -1)}
//             />
//           </div>

//           <div className="mb-4">
//             <label className="block text-sm text-neutral-600 mb-1">
//               Extra Capacity Buffer (%)
//             </label>
//             <input
//               type="range"
//               min="0"
//               max="30"
//               value={tableCapacities.extraCapacityBuffer}
//               onChange={(e) =>
//                 setTableCapacities({
//                   ...tableCapacities,
//                   extraCapacityBuffer: parseInt(e.target.value),
//                 })
//               }
//               className="w-full h-2 bg-neutral-200 rounded-full accent-primary-600"
//             />
//             <div className="flex justify-between text-xs text-neutral-500 mt-1">
//               <span>0%</span>
//               <span>{tableCapacities.extraCapacityBuffer}%</span>
//               <span>30%</span>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Generate button */}
//       <div className="flex justify-end">
//         {/* <button
//           onClick={handleGenerateTables}
//           className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors flex items-center"
//           disabled={!guests || guests.length === 0}
//         >
//           <RefreshCw size={18} className="mr-2" />
//           Generate Optimal Tables
//         </button> */}
//         <button
//           onClick={handleGenerateTables}
//           className={`px-6 py-2.5 font-medium rounded-lg transition-colors flex items-center ${
//             success
//               ? "bg-green-600 hover:bg-green-700 text-white"
//               : "bg-primary-600 hover:bg-primary-700 text-white"
//           }`}
//           disabled={loading || !guests || guests.length === 0}
//         >
//           {loading ? (
//             <>
//               <div className="animate-spin rounded-full h-4 w-4 border-2 border-t-transparent border-white mr-2" />
//               Generating...
//             </>
//           ) : success ? (
//             <>
//               <svg
//                 className="w-5 h-5 mr-2"
//                 fill="currentColor"
//                 viewBox="0 0 20 20"
//               >
//                 <path
//                   fillRule="evenodd"
//                   d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
//                   clipRule="evenodd"
//                 />
//               </svg>
//               Tables Generated
//             </>
//           ) : (
//             <>
//               <RefreshCw size={18} className="mr-2" />
//               Generate Optimal Tables
//             </>
//           )}
//         </button>

//         {error && (
//           <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg">
//             <div className="flex">
//               <XCircle size={16} className="mr-2 flex-shrink-0 mt-0.5" />
//               <div>{error}</div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// // Table type selection button component
// const TableTypeButton = ({ type, isSelected, icon, onClick }) => {
//   return (
//     <button
//       onClick={onClick}
//       className={`px-3 py-2 rounded-lg border text-sm font-medium flex items-center transition-colors ${
//         isSelected
//           ? "bg-primary-50 border-primary-200 text-primary-700"
//           : "bg-white border-neutral-200 text-neutral-600 hover:bg-neutral-50"
//       }`}
//     >
//       {icon}
//       {type}
//     </button>
//   );
// };

// // Capacity control component with +/- buttons
// const CapacityControl = ({ label, value, onIncrease, onDecrease }) => {
//   return (
//     <div>
//       <label className="block text-sm text-neutral-600 mb-1">{label}</label>
//       <div className="flex">
//         <button
//           onClick={onDecrease}
//           className="bg-neutral-100 hover:bg-neutral-200 text-neutral-600 border border-neutral-300 rounded-l-lg p-2 transition-colors"
//         >
//           <Minus size={16} />
//         </button>
//         <div className="flex-grow border-t border-b border-neutral-300 flex items-center justify-center font-medium">
//           {value} seats
//         </div>
//         <button
//           onClick={onIncrease}
//           className="bg-neutral-100 hover:bg-neutral-200 text-neutral-600 border border-neutral-300 rounded-r-lg p-2 transition-colors"
//         >
//           <Plus size={16} />
//         </button>
//       </div>
//     </div>
//   );
// };

// export default TableGenerator;

const TableGenerator = ({ guests, onTablesGenerated }) => {
  // State for table configuration options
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
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [guestAnalysis, setGuestAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  // Calculate guest stats when component mounts
  useEffect(() => {
    if (guests && guests.length > 0) {
      // Flatten guests to get total count including subguests
      const flattenedGuests = flattenGuestList(guests);

      // Count VIPs and guests with disabilities
      const vipCount = flattenedGuests.filter(
        (g) =>
          g.hierarchy && g.hierarchy.toString().toLowerCase().includes("vip")
      ).length;

      const disabilityCount = flattenedGuests.filter(
        (g) => g.hasDisability
      ).length;

      setGuestAnalysis({
        totalGuests: flattenedGuests.length,
        vipCount,
        disabilityCount,
        mainGuestCount: guests.length,
      });
    }
  }, [guests]);

  // Handle generating tables
  const handleGenerateTables = () => {
    if (!guests || guests.length === 0) return;

    // Show loading indicator
    const loadingStart = performance.now();
    setLoading(true);
    setError(null);

    // Use setTimeout to avoid UI freeze
    setTimeout(() => {
      try {
        console.log("🚀 Generating tables with options:", {
          tableTypes,
          ...tableCapacities,
        });

        const options = {
          tableTypes,
          ...tableCapacities,
        };

        // Generate the tables
        const generatedTables = generateOptimalTables(guests, options);

        // Log success
        console.log(
          `✅ Generated ${
            Object.keys(generatedTables).length
          } tables with total capacity: ${Object.values(generatedTables).reduce(
            (sum, table) => sum + table.capacity,
            0
          )}`
        );
        console.log(generatedTables)

        // Call the callback
        onTablesGenerated(generatedTables);

        // Show a brief success message or notification
        setSuccess(true);
        setTimeout(() => setSuccess(false), 2000);
      } catch (error) {
        console.error("❌ Error generating tables:", error);
        setError(`Failed to generate tables: ${error.message}`);
      } finally {
        // Ensure we show loading for at least 500ms for UX
        const elapsed = performance.now() - loadingStart;
        setTimeout(() => setLoading(false), Math.max(0, 500 - elapsed));
      }
    }, 50);
  };

  // Handle toggling table types
  const toggleTableType = (type) => {
    if (tableTypes.includes(type)) {
      // Don't allow removing all table types
      if (tableTypes.length > 1) {
        setTableTypes(tableTypes.filter((t) => t !== type));
      }
    } else {
      setTableTypes([...tableTypes, type]);
    }
  };

  // Handle capacity changes
  const updateCapacity = (key, delta) => {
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

  return (
    <div className="bg-white rounded-lg border border-neutral-200 shadow-sm p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className="bg-primary-100 p-2 rounded-lg mr-3">
            <Table size={20} className="text-primary-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">Smart Table Generator</h3>
            <p className="text-sm text-neutral-500">
              Configure and generate optimal tables for your event
            </p>
          </div>
        </div>

        <button
          className="text-sm text-primary-600 flex items-center"
          onClick={() => setShowAdvanced(!showAdvanced)}
        >
          <Settings size={16} className="mr-1" />
          {showAdvanced ? "Hide" : "Show"} Advanced Options
        </button>
      </div>

      {/* Guest summary */}
      {guestAnalysis && (
        <div className="bg-neutral-50 p-4 rounded-lg mb-6">
          <div className="flex items-center mb-2">
            <Users size={16} className="text-neutral-600 mr-2" />
            <h4 className="font-medium">Guest Summary</h4>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <div className="text-sm text-neutral-500">Total Guests</div>
              <div className="text-xl font-semibold">
                {guestAnalysis.totalGuests}
              </div>
            </div>
            <div>
              <div className="text-sm text-neutral-500">Main Guests</div>
              <div className="text-xl font-semibold">
                {guestAnalysis.mainGuestCount}
              </div>
            </div>
            <div>
              <div className="text-sm text-neutral-500">VIP Guests</div>
              <div className="text-xl font-semibold">
                {guestAnalysis.vipCount}
              </div>
            </div>
            <div>
              <div className="text-sm text-neutral-500">With Disabilities</div>
              <div className="text-xl font-semibold">
                {guestAnalysis.disabilityCount}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Table types selection */}
      <div className="mb-6">
        <h4 className="text-sm font-medium mb-3">Table Types</h4>
        <div className="flex flex-wrap gap-2">
          <TableTypeButton
            type="VIP"
            isSelected={tableTypes.includes("VIP")}
            icon={<div className="w-3 h-3 rounded-full bg-purple-500 mr-2" />}
            onClick={() => toggleTableType("VIP")}
          />
          <TableTypeButton
            type="Accessibility"
            isSelected={tableTypes.includes("Accessibility")}
            icon={<div className="w-3 h-3 rounded-full bg-blue-500 mr-2" />}
            onClick={() => toggleTableType("Accessibility")}
          />
          <TableTypeButton
            type="Standard"
            isSelected={tableTypes.includes("Standard")}
            icon={<div className="w-3 h-3 rounded-full bg-green-500 mr-2" />}
            onClick={() => toggleTableType("Standard")}
          />
        </div>
      </div>

      {/* Basic capacity settings */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-3">
          <h4 className="text-sm font-medium">Table Capacities</h4>
          <div className="text-xs text-neutral-500 flex items-center">
            <Info size={12} className="mr-1" />
            Adjust how many guests each table can seat
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {tableTypes.includes("VIP") && (
            <CapacityControl
              label="VIP Tables"
              value={tableCapacities.vipTableCapacity}
              onIncrease={() => updateCapacity("vipTableCapacity", 1)}
              onDecrease={() => updateCapacity("vipTableCapacity", -1)}
            />
          )}
          {tableTypes.includes("Accessibility") && (
            <CapacityControl
              label="Accessibility Tables"
              value={tableCapacities.accessibilityTableCapacity}
              onIncrease={() => updateCapacity("accessibilityTableCapacity", 1)}
              onDecrease={() =>
                updateCapacity("accessibilityTableCapacity", -1)
              }
            />
          )}
          {tableTypes.includes("Standard") && (
            <CapacityControl
              label="Standard Tables"
              value={tableCapacities.standardTableCapacity}
              onIncrease={() => updateCapacity("standardTableCapacity", 1)}
              onDecrease={() => updateCapacity("standardTableCapacity", -1)}
            />
          )}
        </div>
      </div>

      {/* Advanced options */}
      {showAdvanced && (
        <div className="mb-6 bg-neutral-50 p-4 rounded-lg">
          <h4 className="text-sm font-medium mb-3">Advanced Configuration</h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <CapacityControl
              label="Min Table Capacity"
              value={tableCapacities.minCapacity}
              onIncrease={() => updateCapacity("minCapacity", 1)}
              onDecrease={() => updateCapacity("minCapacity", -1)}
            />
            <CapacityControl
              label="Max Table Capacity"
              value={tableCapacities.maxCapacity}
              onIncrease={() => updateCapacity("maxCapacity", 1)}
              onDecrease={() => updateCapacity("maxCapacity", -1)}
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm text-neutral-600 mb-1">
              Extra Capacity Buffer (%)
            </label>
            <input
              type="range"
              min="0"
              max="30"
              value={tableCapacities.extraCapacityBuffer}
              onChange={(e) =>
                setTableCapacities({
                  ...tableCapacities,
                  extraCapacityBuffer: parseInt(e.target.value),
                })
              }
              className="w-full h-2 bg-neutral-200 rounded-full accent-primary-600"
            />
            <div className="flex justify-between text-xs text-neutral-500 mt-1">
              <span>0%</span>
              <span>{tableCapacities.extraCapacityBuffer}%</span>
              <span>30%</span>
            </div>
          </div>
        </div>
      )}

      {/* Generate button */}
      <div className="flex justify-end">
        <button
          onClick={handleGenerateTables}
          className={`px-6 py-2.5 font-medium rounded-lg transition-colors flex items-center ${
            success
              ? "bg-green-600 hover:bg-green-700 text-white"
              : "bg-primary-600 hover:bg-primary-700 text-white"
          }`}
          disabled={loading || !guests || guests.length === 0}
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-t-transparent border-white mr-2" />
              Generating...
            </>
          ) : success ? (
            <>
              <svg
                className="w-5 h-5 mr-2"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              Tables Generated
            </>
          ) : (
            <>
              <RefreshCw size={18} className="mr-2" />
              Generate Optimal Tables
            </>
          )}
        </button>
      </div>

      {/* Error message */}
      {error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg">
          <div className="flex">
            <XCircle size={16} className="mr-2 flex-shrink-0 mt-0.5" />
            <div>{error}</div>
          </div>
        </div>
      )}
    </div>
  );
};

// Table type selection button component
const TableTypeButton = ({ type, isSelected, icon, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-2 rounded-lg border text-sm font-medium flex items-center transition-colors ${
        isSelected
          ? "bg-primary-50 border-primary-200 text-primary-700"
          : "bg-white border-neutral-200 text-neutral-600 hover:bg-neutral-50"
      }`}
    >
      {icon}
      {type}
    </button>
  );
};

// Capacity control component with +/- buttons
const CapacityControl = ({ label, value, onIncrease, onDecrease }) => {
  return (
    <div>
      <label className="block text-sm text-neutral-600 mb-1">{label}</label>
      <div className="flex">
        <button
          onClick={onDecrease}
          className="bg-neutral-100 hover:bg-neutral-200 text-neutral-600 border border-neutral-300 rounded-l-lg p-2 transition-colors"
        >
          <Minus size={16} />
        </button>
        <div className="flex-grow border-t border-b border-neutral-300 flex items-center justify-center font-medium">
          {value} seats
        </div>
        <button
          onClick={onIncrease}
          className="bg-neutral-100 hover:bg-neutral-200 text-neutral-600 border border-neutral-300 rounded-r-lg p-2 transition-colors"
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
};

export default TableGenerator;