// import React, { useEffect, useState } from "react";
// import useSeating from "../../../hooks/useSeating";

// function Seating({ initialGuests = [], initialTables = {} }) {
//   // UI state
//   const [searchTerm, setSearchTerm] = useState("");
//   const [activeTab, setActiveTab] = useState("config"); // Start with config tab active
//   const [advancedVisible, setAdvancedVisible] = useState(false);

//   // Use our custom hook for business logic
//   const {
//     guests,
//     tables,
//     validation,
//     loading,
//     assignmentComplete,
//     settings,
//     currentPreset,
//     handleAutoAssign,
//     handleResetAssignments,
//     updateSetting,
//     applyPreset,
//     resetSettings,
//     calculateStatistics,
//     getTableColor,
//     getGuestSideColor,
//     findGuestTableAssignment,
//     getFlattenedGuests,
//   } = useSeating(initialGuests, initialTables);

//   // Debug function to inspect table content
//   const debugTable = (tableName, table) => {
//     // console.log(`Table ${tableName}:`, {
//     //   capacity: table.capacity,
//     //   availableSeats: table.availableSeats,
//     //   guestCount: table.guests ? table.guests.length : 0,
//     //   guests: table.guests ? table.guests.map(g => g.name) : []
//     // });
//   };

//   useEffect(() => {
//     console.log(validation);

//     return () => {};
//   }, [validation]);

//   // const circleSize = 80;
//   // const strokeWidth = 6;
//   // const radius = (circleSize - strokeWidth) / 2;
//   // const circumference = 2 * Math.PI * radius;
//   // const dashOffset = circumference - (calculateStatistics().utilization / 100) * circumference;
//   const circleSize = 120;
//   const strokeWidth = 10;
//   const radius = (circleSize - strokeWidth) / 2;
//   const circumference = 2 * Math.PI * radius;
//   const dashOffset = circumference - (calculateStatistics().utilization / 100) * circumference;

//   // Calculate percentages for the distribution bar
//   const groomPercentage = (calculateStatistics().groomCount / calculateStatistics().totalGuests) * 100;
//   const bridePercentage = (calculateStatistics().brideCount / calculateStatistics().totalGuests) * 100;

//   // Render configuration panel
//   const renderConfigPanel = () => {
//     if (activeTab !== "config") return null;

//     return (
//       <div className="mb-6 p-4 bg-white rounded shadow">
//         <div className="mb-4 border-b pb-2">
//           <h3 className="text-lg font-medium">Seating Configuration</h3>
//           <p className="text-sm text-gray-500">
//             Configure settings before auto-assigning guests to tables
//           </p>
//         </div>

//         {/* Presets at the top for better visibility */}
//         <div className="mb-4">
//           <h4 className="font-medium mb-2">Preset Configurations</h4>
//           <div className="flex flex-wrap gap-2">
//             <button
//               onClick={() => applyPreset("balanced")}
//               className={`px-3 py-1 text-sm rounded border ${
//                 currentPreset === "balanced"
//                   ? "bg-gray-100 border-gray-300 font-medium"
//                   : "bg-white hover:bg-gray-50"
//               }`}
//             >
//               Balanced
//             </button>
//             <button
//               onClick={() => applyPreset("familyFocused")}
//               className={`px-3 py-1 text-sm rounded border ${
//                 currentPreset === "familyFocused"
//                   ? "bg-gray-100 border-gray-300 font-medium"
//                   : "bg-white hover:bg-gray-50"
//               }`}
//             >
//               Family Focused
//             </button>
//             <button
//               onClick={() => applyPreset("hierarchyFocused")}
//               className={`px-3 py-1 text-sm rounded border ${
//                 currentPreset === "hierarchyFocused"
//                   ? "bg-gray-100 border-gray-300 font-medium"
//                   : "bg-white hover:bg-gray-50"
//               }`}
//             >
//               Hierarchy Focused
//             </button>
//             <button
//               onClick={() => applyPreset("accessibilityFocused")}
//               className={`px-3 py-1 text-sm rounded border ${
//                 currentPreset === "accessibilityFocused"
//                   ? "bg-gray-100 border-gray-300 font-medium"
//                   : "bg-white hover:bg-gray-50"
//               }`}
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
//               onChange={(e) =>
//                 updateSetting(null, "keepFamiliesTogether", e.target.checked)
//               }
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
//                   <span className="text-sm font-medium">
//                     {settings.priorityWeights.familyGroup}
//                   </span>
//                 </label>
//                 <input
//                   type="range"
//                   min="0"
//                   max="15"
//                   value={settings.priorityWeights.familyGroup || 0}
//                   onChange={(e) =>
//                     updateSetting(
//                       "priorityWeights",
//                       "familyGroup",
//                       parseInt(e.target.value)
//                     )
//                   }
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
//                   <span className="text-sm font-medium">
//                     {settings.priorityWeights.hierarchy}
//                   </span>
//                 </label>
//                 <input
//                   type="range"
//                   min="0"
//                   max="15"
//                   value={settings.priorityWeights.hierarchy}
//                   onChange={(e) =>
//                     updateSetting(
//                       "priorityWeights",
//                       "hierarchy",
//                       parseInt(e.target.value)
//                     )
//                   }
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
//                   <span className="text-sm font-medium">
//                     {settings.priorityWeights.side}
//                   </span>
//                 </label>
//                 <input
//                   type="range"
//                   min="0"
//                   max="15"
//                   value={settings.priorityWeights.side}
//                   onChange={(e) =>
//                     updateSetting(
//                       "priorityWeights",
//                       "side",
//                       parseInt(e.target.value)
//                     )
//                   }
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
//                   <span className="block text-sm">
//                     Disability Accommodation
//                   </span>
//                   <span className="text-sm font-medium">
//                     {settings.priorityWeights.disability}
//                   </span>
//                 </label>
//                 <input
//                   type="range"
//                   min="0"
//                   max="15"
//                   value={settings.priorityWeights.disability}
//                   onChange={(e) =>
//                     updateSetting(
//                       "priorityWeights",
//                       "disability",
//                       parseInt(e.target.value)
//                     )
//                   }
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
//                   <span className="text-sm font-medium">
//                     {settings.priorityWeights.prioritySeating}
//                   </span>
//                 </label>
//                 <input
//                   type="range"
//                   min="0"
//                   max="15"
//                   value={settings.priorityWeights.prioritySeating}
//                   onChange={(e) =>
//                     updateSetting(
//                       "priorityWeights",
//                       "prioritySeating",
//                       parseInt(e.target.value)
//                     )
//                   }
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
//                   <span className="text-sm font-medium">
//                     {settings.priorityWeights.rsvpStatus}
//                   </span>
//                 </label>
//                 <input
//                   type="range"
//                   min="0"
//                   max="15"
//                   value={settings.priorityWeights.rsvpStatus}
//                   onChange={(e) =>
//                     updateSetting(
//                       "priorityWeights",
//                       "rsvpStatus",
//                       parseInt(e.target.value)
//                     )
//                   }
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
//                 <span className="text-sm font-medium">
//                   {settings.priorityWeights.foodChoice}
//                 </span>
//               </label>
//               <input
//                 type="range"
//                 min="0"
//                 max="10"
//                 value={settings.priorityWeights.foodChoice}
//                 onChange={(e) =>
//                   updateSetting(
//                     "priorityWeights",
//                     "foodChoice",
//                     parseInt(e.target.value)
//                   )
//                 }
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
//                 <span className="text-sm font-medium">
//                   {settings.priorityWeights.attire}
//                 </span>
//               </label>
//               <input
//                 type="range"
//                 min="0"
//                 max="10"
//                 value={settings.priorityWeights.attire}
//                 onChange={(e) =>
//                   updateSetting(
//                     "priorityWeights",
//                     "attire",
//                     parseInt(e.target.value)
//                   )
//                 }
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
//                 <span className="text-sm font-medium">
//                   {settings.priorityWeights.tablePreference || 0}
//                 </span>
//               </label>
//               <input
//                 type="range"
//                 min="0"
//                 max="10"
//                 value={settings.priorityWeights.tablePreference || 0}
//                 onChange={(e) =>
//                   updateSetting(
//                     "priorityWeights",
//                     "tablePreference",
//                     parseInt(e.target.value)
//                   )
//                 }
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
//               {advancedVisible ? "Hide" : "Show"}
//             </button>
//           </div>

//           {advancedVisible && (
//             <div className="mt-3 space-y-3">
//               <div>
//                 <label className="flex items-center gap-2 cursor-pointer">
//                   <input
//                     type="checkbox"
//                     checked={settings.strictHierarchySeparation}
//                     onChange={(e) =>
//                       updateSetting(
//                         null,
//                         "strictHierarchySeparation",
//                         e.target.checked
//                       )
//                     }
//                     className="rounded"
//                   />
//                   <span className="text-sm">
//                     Strict hierarchy separation (don't mix VIPs with general
//                     guests)
//                   </span>
//                 </label>
//               </div>

//               <div>
//                 <label className="flex items-center gap-2 cursor-pointer">
//                   <input
//                     type="checkbox"
//                     checked={settings.allowSplitFamilies}
//                     onChange={(e) =>
//                       updateSetting(
//                         null,
//                         "allowSplitFamilies",
//                         e.target.checked
//                       )
//                     }
//                     className="rounded"
//                   />
//                   <span className="text-sm">
//                     Allow splitting families when necessary
//                   </span>
//                 </label>
//               </div>

//               <div>
//                 <label className="flex items-center gap-2 cursor-pointer">
//                   <input
//                     type="checkbox"
//                     checked={settings.balanceTables}
//                     onChange={(e) =>
//                       updateSetting(null, "balanceTables", e.target.checked)
//                     }
//                     className="rounded"
//                   />
//                   <span className="text-sm">
//                     Balance table sizes (distribute guests evenly)
//                   </span>
//                 </label>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Action button for this view */}
//         <div className="mt-6 flex justify-center">
//           <button
//             onClick={() => {
//               handleAutoAssign();
//               setActiveTab("tables"); // Switch to tables view after assignment
//             }}
//             disabled={loading}
//             className="px-8 py-3 bg-red-600 text-white font-medium rounded hover:bg-red-700 transition-colors disabled:bg-red-400"
//           >
//             {loading
//               ? "Assigning Guests..."
//               : "Auto-Assign Guests with These Settings"}
//           </button>
//         </div>
//       </div>
//     );
//   };

//   // Render table cards
//   const renderTables = () => {
//     if (activeTab !== "tables") return null;

//     // Filter tables based on search term
//     const getFilteredTables = () => {
//       if (!searchTerm) return tables;

//       const filteredTables = {};
//       Object.entries(tables).forEach(([tableName, table]) => {
//         if (tableName.toLowerCase().includes(searchTerm.toLowerCase())) {
//           filteredTables[tableName] = table;
//         }
//       });

//       return filteredTables;
//     };

//     const filteredTables = getFilteredTables();
//     const tableEntries = Object.entries(filteredTables);

//     if (tableEntries.length === 0) {
//       return (
//         <div className="text-center py-10">
//           <p className="text-gray-500">No tables match your search criteria.</p>
//         </div>
//       );
//     }

//     return (
//       <div>
//         <div className="mb-4 flex justify-between items-center">
//           <h3 className="text-lg font-medium">Table Assignments</h3>
//           <div className="flex">
//             <input
//               type="text"
//               placeholder="Filter tables..."
//               className="px-3 py-2 border rounded-l text-sm"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//             <button className="bg-gray-100 px-3 py-2 rounded-r border-t border-r border-b hover:bg-gray-200">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 className="h-5 w-5"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
//                 />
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
//             const filledPercentage = (filledSeats / table.capacity) * 100;

//             // Determine progress bar color based on table type
//             let progressColor = "bg-gray-300";
//             if (tableName.includes("VIP")) {
//               progressColor = "bg-red-200";
//             } else if (tableName.includes("Accessibility")) {
//               progressColor = "bg-blue-200";
//             } else if (tableName.includes("Standard")) {
//               progressColor = "bg-green-200";
//             }

//             return (
//               <div
//                 key={tableName}
//                 className={`border-l-4 ${getTableColor(
//                   tableName
//                 )} p-4 bg-white rounded shadow`}
//               >
//                 <div className="flex justify-between items-center mb-2">
//                   <h3 className="text-lg font-medium">{tableName}</h3>
//                   <div className="flex">
//                     <button className="px-3 py-1 text-sm bg-gray-100 rounded-l border hover:bg-gray-200">
//                       VIEW
//                     </button>
//                     <button className="px-3 py-1 text-sm bg-gray-100 rounded-r border-t border-r border-b hover:bg-gray-200">
//                       EDIT
//                     </button>
//                   </div>
//                 </div>

//                 <div className="text-sm text-gray-600 mb-1">
//                   {filledSeats} seats filled • {table.availableSeats || 0}{" "}
//                   available
//                 </div>

//                 <div className="w-full bg-gray-100 rounded-full h-1.5 mb-3">
//                   <div
//                     className={`${progressColor} h-1.5 rounded-full`}
//                     style={{ width: `${filledPercentage}%` }}
//                   ></div>
//                 </div>

//                 {guests.length > 0 ? (
//                   <div className="mt-3">
//                     <h4 className="font-medium text-sm mb-1">
//                       Assigned Guests:
//                     </h4>
//                     <ul className="text-sm text-gray-700 space-y-1">
//                       {guests.map((guest, idx) => (
//                         <li key={idx} className="flex items-center gap-2">
//                           <span
//                             className={`w-2 h-2 rounded-full ${getGuestSideColor(
//                               guest.side
//                             )}`}
//                           ></span>
//                           <span>{guest.name}</span>
//                           <span className="text-xs text-gray-500">
//                             ({guest.hierarchy || "Guest"})
//                           </span>
//                           {guest.hasDisability && (
//                             <span className="text-xs bg-blue-50 text-blue-600 px-1 rounded">
//                               Accessibility
//                             </span>
//                           )}
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
//                 ) : (
//                   <div className="mt-3 text-sm text-gray-500">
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
//     if (activeTab !== "guests") return null;

//     // Use the flattened guests from our hook
//     const flattenedGuests = getFlattenedGuests();

//     return (
//       <div className="bg-white rounded shadow overflow-hidden">
//         <div className="p-4 border-b">
//           <h3 className="text-lg font-medium">Guest List</h3>
//           <p className="text-sm text-gray-500">
//             All guests and their current table assignments
//           </p>
//         </div>
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-50">
//             <tr>
//               <th
//                 scope="col"
//                 className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//               >
//                 Name
//               </th>
//               <th
//                 scope="col"
//                 className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//               >
//                 Side
//               </th>
//               <th
//                 scope="col"
//                 className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//               >
//                 Status
//               </th>
//               <th
//                 scope="col"
//                 className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//               >
//                 Table
//               </th>
//             </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {flattenedGuests.map((guest, idx) => {
//               // Get table assignment from our helper
//               const assignedTable = findGuestTableAssignment(guest.name);

//               return (
//                 <tr key={idx} className={guest.isMainGuest ? "" : "bg-gray-50"}>
//                   <td className="px-6 py-4 whitespace-nowrap">
//                     <div className="flex items-center">
//                       <div
//                         className={`flex-shrink-0 h-2 w-2 rounded-full ${getGuestSideColor(
//                           guest.side
//                         )}`}
//                       ></div>
//                       <div className="ml-4">
//                         <div className="text-sm font-medium text-gray-900">
//                           {guest.isMainGuest ? guest.name : `↳ ${guest.name}`}
//                         </div>
//                         <div className="text-xs text-gray-500">
//                           {guest.hierarchy}
//                         </div>
//                       </div>
//                     </div>
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap">
//                     <span className="text-sm text-gray-900">{guest.side}</span>
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap">
//                     <span
//                       className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
//                         guest.rsvpStatus === "Confirmed"
//                           ? "bg-green-100 text-green-800"
//                           : "bg-yellow-100 text-yellow-800"
//                       }`}
//                     >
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
//     if (activeTab !== "warnings" || !validation) return null;

//     return (
//       <div className="bg-white rounded shadow p-4">
//         <h3 className="text-lg font-medium mb-2">Validation Results</h3>

//         {validation.issues && validation.issues.length > 0 && (
//           <div className="mb-4">
//             <h4 className="text-lg font-medium text-red-700 mb-2">Issues</h4>
//             <ul className="space-y-2">
//               {validation.issues.map((issue, idx) => (
//                 <li key={idx} className="flex items-start gap-2 text-red-700">
//                   <svg
//                     className="h-5 w-5 flex-shrink-0"
//                     fill="currentColor"
//                     viewBox="0 0 20 20"
//                   >
//                     <path
//                       fillRule="evenodd"
//                       d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
//                       clipRule="evenodd"
//                     />
//                   </svg>
//                   <span>{issue.message}</span>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}

//         {validation.warnings && validation.warnings.length > 0 && (
//           <div>
//             <h4 className="text-lg font-medium text-yellow-700 mb-2">
//               Warnings
//             </h4>
//             <ul className="space-y-2">
//               {validation.warnings.map((warning, idx) => (
//                 <li
//                   key={idx}
//                   className="flex items-start gap-2 text-yellow-700"
//                 >
//                   <svg
//                     className="h-5 w-5 flex-shrink-0"
//                     fill="currentColor"
//                     viewBox="0 0 20 20"
//                   >
//                     <path
//                       fillRule="evenodd"
//                       d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
//                       clipRule="evenodd"
//                     />
//                   </svg>
//                   <span>{warning.message}</span>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}

//         {(!validation.issues || validation.issues.length === 0) &&
//           (!validation.warnings || validation.warnings.length === 0) && (
//             <div className="text-green-700 p-4 bg-green-50 rounded">
//               <p className="flex items-center">
//                 <svg
//                   className="h-5 w-5 mr-2"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                 >
//                   <path
//                     fillRule="evenodd"
//                     d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
//                     clipRule="evenodd"
//                   />
//                 </svg>
//                 No issues or warnings found with the current seating
//                 arrangement.
//               </p>
//             </div>
//           )}
//       </div>
//     );
//   };

//   // Main render method
//   return (
//     <div className="p-4 bg-white min-h-screen">
//       {/* Header */}
//       <div className="mb-4 flex justify-between items-center">
//         <h2 className="text-xl font-bold">Wedding Seating Manager</h2>
//         {assignmentComplete && (
//           <button
//             onClick={() => {
//               handleResetAssignments();
//               setActiveTab("config"); // Switch back to config tab
//             }}
//             className="px-4 py-2 bg-gray-100 text-gray-800 font-medium rounded border hover:bg-gray-200 transition-colors"
//           >
//             RESET ASSIGNMENTS
//           </button>
//         )}
//       </div>

//       {/* Assignment complete message */}
//       {assignmentComplete && (
//         <div className="mb-4 p-4 bg-green-50 border border-green-200 text-green-800 rounded flex items-center">
//           <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
//             <path
//               fillRule="evenodd"
//               d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
//               clipRule="evenodd"
//             />
//           </svg>
//           <div>
//             <p className="font-medium">Assignment complete!</p>
//             <p className="text-sm">
//               All guests have been assigned to tables based on your settings.
//             </p>
//           </div>
//         </div>
//       )}

//       {/* Tabs navigation */}
//       <div className="border-b border-gray-200 mb-4">
//         <nav className="-mb-px flex space-x-8">
//           <button
//             onClick={() => setActiveTab("config")}
//             className={`${
//               activeTab === "config"
//                 ? "border-blue-600 text-blue-600"
//                 : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
//             } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
//           >
//             Configuration
//           </button>
//           <button
//             onClick={() => setActiveTab("tables")}
//             className={`${
//               activeTab === "tables"
//                 ? "border-blue-600 text-blue-600"
//                 : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
//             } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
//           >
//             Tables
//             {assignmentComplete && (
//               <span className="ml-2 bg-gray-100 text-gray-800 px-2 py-0.5 rounded-full text-xs">
//                 {Object.keys(tables).length}
//               </span>
//             )}
//           </button>
//           <button
//             onClick={() => setActiveTab("guests")}
//             className={`${
//               activeTab === "guests"
//                 ? "border-blue-600 text-blue-600"
//                 : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
//             } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
//           >
//             Guest List
//           </button>
//           <button
//             onClick={() => setActiveTab("warnings")}
//             className={`${
//               activeTab === "warnings"
//                 ? "border-blue-600 text-blue-600"
//                 : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
//             } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
//           >
//             Validation
//             {validation &&
//               validation.warnings &&
//               validation.warnings.length > 0 && (
//                 <span className="ml-2 bg-gray-100 text-gray-800 px-2 py-0.5 rounded-full text-xs">
//                   {validation.warnings.length}
//                 </span>
//               )}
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
//       {assignmentComplete && (
//         <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-100 max-w-xl">
//       <h3 className="text-xl text-gray-800 font-medium mb-6">Assignment Statistics</h3>
      
//       <div className="grid grid-cols-2 gap-8 mb-8">
//         {/* Left column - Utilization ring */}
//         <div className="flex items-center justify-center">
//           <div className="relative" style={{ width: circleSize, height: circleSize }}>
//             <svg className="w-full h-full transform -rotate-90">
//               <circle 
//                 cx={circleSize/2} 
//                 cy={circleSize/2} 
//                 r={radius}
//                 fill="transparent"
//                 stroke="#e5e7eb"
//                 strokeWidth={strokeWidth}
//               />
//               <circle 
//                 cx={circleSize/2} 
//                 cy={circleSize/2} 
//                 r={radius}
//                 fill="transparent"
//                 stroke="#22c55e"
//                 strokeWidth={strokeWidth}
//                 strokeDasharray={circumference}
//                 strokeDashoffset={dashOffset}
//                 strokeLinecap="round"
//               />
//             </svg>
//             <div className="absolute inset-0 flex flex-col items-center justify-center">
//               <span className="text-3xl font-bold text-gray-800">{calculateStatistics().utilization}%</span>
//               <span className="text-sm text-gray-500">Utilization</span>
//             </div>
//           </div>
//         </div>
        
//         {/* Right column - Stats */}
//         <div className="flex flex-col justify-between">
//           <div className="grid grid-cols-2 gap-6">
//             <div className="bg-gray-50 rounded-lg p-4">
//               <div className="text-sm text-gray-500 mb-1">Total Guests</div>
//               <div className="text-3xl font-semibold text-gray-800">{calculateStatistics().totalGuests}</div>
//             </div>
            
//             <div className="bg-gray-50 rounded-lg p-4">
//               <div className="text-sm text-gray-500 mb-1">Available</div>
//               <div className="text-3xl font-semibold text-gray-800">{calculateStatistics().availableSeats}</div>
//             </div>
            
//             <div className="bg-gray-50 rounded-lg p-4">
//               <div className="text-sm text-gray-500 mb-1">Total Tables</div>
//               <div className="text-3xl font-semibold text-gray-800">{Object.keys(tables).length}</div>
//             </div>
            
//             <div className="bg-gray-50 rounded-lg p-4">
//               <div className="text-sm text-gray-500 mb-1">Capacity</div>
//               <div className="text-3xl font-semibold text-gray-800">{calculateStatistics().totalCapacity}</div>
//             </div>
//           </div>
//         </div>
//       </div>
      
//       {/* Side distribution */}
//       <div>
//         <div className="text-sm text-gray-500 mb-3">Guest Distribution</div>
//         <div className="flex items-center mb-2">
//           <div className="w-full h-3 rounded-full overflow-hidden flex">
//             <div 
//               className="bg-blue-500 h-3"
//               style={{ width: `${groomPercentage}%` }}
//             ></div>
//             <div 
//               className="bg-pink-500 h-3"
//               style={{ width: `${bridePercentage}%` }}
//             ></div>
//           </div>
//         </div>
//         <div className="flex justify-between">
//           <span className="flex items-center">
//             <span className="w-3 h-3 rounded-full bg-blue-500 mr-2"></span>
//             <span className="text-sm font-medium">{calculateStatistics().groomCount} Groom Side</span>
//           </span>
//           <span className="flex items-center">
//             <span className="text-sm font-medium">{calculateStatistics().brideCount} Bride Side</span>
//             <span className="w-3 h-3 rounded-full bg-pink-500 ml-2"></span>
//           </span>
//         </div>
//       </div>
//     </div>
//       )}
//     </div>
//   );
// }

// export default Seating;
import React, { useState } from "react";
import useSeating from "../../../hooks/useSeating";
import ConfigurationPanel from "./ConfigurationPanel";
import TablesView from "./TablesView";
import GuestListView from "./GuestComponent/GuestListView";
import ValidationView from "./ValidationView";
import StatisticsPanel from "./StatisticsPanel";

function Seating({ initialGuests = [], initialTables = {} }) {
  // UI state
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("config"); // Start with config tab active

  // Use our custom hook for business logic
  const seatingContext = useSeating(initialGuests, initialTables);
  const { 
    validation, 
    loading, 
    assignmentComplete, 
    handleResetAssignments,
    handleAutoAssign
  } = seatingContext;

  // Handler to auto-assign and switch tabs
  const handleAssignAndSwitchTab = () => {
    handleAutoAssign();
    setActiveTab("tables"); // Switch to tables view after assignment
  };

  // Handler to reset assignments and switch tabs
  const handleResetAndSwitchTab = () => {
    handleResetAssignments();
    setActiveTab("config"); // Switch back to config tab
  };

  return (
    <div className="p-4 bg-white min-h-screen">
      {/* Header */}
      <div className="mb-4 flex justify-between items-center">
        <h2 className="text-xl font-bold">Wedding Seating Manager</h2>
        {assignmentComplete && (
          <button
            onClick={handleResetAndSwitchTab}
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
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
          <div>
            <p className="font-medium">Assignment complete!</p>
            <p className="text-sm">
              All guests have been assigned to tables based on your settings.
            </p>
          </div>
        </div>
      )}

      {/* Tabs navigation */}
      <TabNavigation 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        seatingContext={seatingContext}
      />

      {/* Main content area */}
      <div className="mb-6">
        {activeTab === "config" && (
          <ConfigurationPanel 
            seatingContext={seatingContext}
            onAssign={handleAssignAndSwitchTab}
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
          />
        )}
        
        {activeTab === "warnings" && (
          <ValidationView 
            validation={validation}
          />
        )}
      </div>

      {/* Statistics */}
      {assignmentComplete && (
        <StatisticsPanel seatingContext={seatingContext} />
      )}
    </div>
  );
}

function TabNavigation({ activeTab, setActiveTab, seatingContext }) {
  const { assignmentComplete, validation, tables } = seatingContext;
  
  return (
    <div className="border-b border-gray-200 mb-4">
      <nav className="-mb-px flex space-x-8">
        <TabButton 
          label="Configuration"
          tabId="config"
          activeTab={activeTab}
          onClick={() => setActiveTab("config")}
        />
        
        <TabButton 
          label="Tables"
          tabId="tables"
          activeTab={activeTab}
          onClick={() => setActiveTab("tables")}
          badge={assignmentComplete ? Object.keys(tables).length : null}
        />
        
        <TabButton 
          label="Guest List"
          tabId="guests"
          activeTab={activeTab}
          onClick={() => setActiveTab("guests")}
        />
        
        <TabButton 
          label="Validation"
          tabId="warnings"
          activeTab={activeTab}
          onClick={() => setActiveTab("warnings")}
          badge={validation && validation.warnings ? validation.warnings.length : null}
        />
      </nav>
    </div>
  );
}

function TabButton({ label, tabId, activeTab, onClick, badge = null }) {
  return (
    <button
      onClick={onClick}
      className={`${
        activeTab === tabId
          ? "border-blue-600 text-blue-600"
          : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
      } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
    >
      {label}
      {badge !== null && (
        <span className="ml-2 bg-gray-100 text-gray-800 px-2 py-0.5 rounded-full text-xs">
          {badge}
        </span>
      )}
    </button>
  );
}

export default Seating;