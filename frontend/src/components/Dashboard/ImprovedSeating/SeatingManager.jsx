// import React, { useState, useEffect } from "react";
// import {
//   PlusCircle,
//   Settings,
//   Users,
//   LayoutGrid,
//   AlertTriangle,
//   Edit,
//   Search,
//   X,
//   ChevronDown,
//   ChevronUp,
//   Table,
//   Info,
//   RefreshCw,
//   Minus,
//   Plus,
// } from "lucide-react";
// // import useSeating from "../../../hooks/useSeating";
// import TablesView from "./TablesView";
// import GuestListView from "./GuestComponent/GuestListView";
// import ValidationView from "./ValidationView";
// import StatisticsPanel from "./StatisticsPanel";
// import useSeatingManager from "../../../hooks/useSeatingManager";
// import usePrint from "../../../hooks/usePrint";
// import { attireCategories, config, guestsData } from "../../../../../seed";
// import { createSeatingPlan } from "./seating-algorithm";
// // import { createSeatingPlan } from "../../../../../seating-algorithm";

// function Seating({ initialGuests = [], initialTables = {} }) {
//   const {
//     activeTab,
//     assignmentComplete,
//     guests,
//     validation,
//     loading,
//     showCustomSettings,
//     showAdvanced,
//     guestAnalysis,
//     tableTypes,
//     tableCapacities,
//     handleGenerateTables,
//     success,
//     loadingTable,
//     error,
//     selectedStrategy,
//     settings,
//     handleAssignAndSwitchTab,
//     searchTerm,
//     seatingContext,
//     setSearchTerm,
//     animateSuccess,
//     tables,
//     handleResetAndSwitchTab,
//     setShowAdvanced,
//     toggleTableType,
//     handleCustomSettingChange,
//     handleStrategyChange,
//     setTableCapacities,
//     updateCapacity,
//     setShowCustomSettings,
//     showAdvancedOptions,
//     setActiveTab,
//     setShowAdvancedOptions,
//   } = useSeatingManager();

//   // const seatingPlan = usePrint(guestsData, attireCategories, tableTypes, config);

//   useEffect(() => {
//     if (!guestsData || !attireCategories || !tableTypes || !config) return;

//     // console.log("Generating seating plan...");
//     const generatedSeatingPlan = createSeatingPlan(
//       guestsData,
//       attireCategories,
//       tableTypes,
//       config
//     );

//     console.log(
//       `Overall seating quality score: ${generatedSeatingPlan.quality.overallScore}`
//     );
//     console.log(
//       `Family integrity score: ${generatedSeatingPlan.quality.familyIntegrityScore}`
//     );

//     console.log("=== Wedding Seating Plan ===");
//     console.log(`Total tables: ${generatedSeatingPlan.stats.totalTables}`);
//     console.log(`Total guests: ${generatedSeatingPlan.stats.totalGuests}`);
//     console.log(
//       `Average table size: ${generatedSeatingPlan.stats.averageTableSize.toFixed(
//         1
//       )} guests`
//     );

//     console.log("\nTables by type:");
//     Object.entries(generatedSeatingPlan.stats.tablesByType).forEach(
//       ([type, count]) => {
//         console.log(`- ${type}: ${count} tables`);
//       }
//     );

//     console.log("\n=== Table Assignments ===");
//     generatedSeatingPlan.seatingPlan.tables.forEach((table) => {
//       console.log(`\nTable: ${table.id} (${table.type})`);
//       console.log(`Capacity: ${table.guests.length}/${table.capacity}`);

//       if (table.guests.length > 0) {
//         console.log("Guests:");
//         table.guests.forEach((guestId) => {
//           const guest =
//             generatedSeatingPlan.guests.find((g) => g.id === guestId) ||
//             generatedSeatingPlan.guests
//               .flatMap((g) => g.additionalGuests)
//               .find((g) => g.id === guestId);

//           if (guest) {
//             console.log(
//               `- ${guest.name} (${guest.relationshipToCouple || "Guest"})`
//             );
//           } else {
//             console.log(`- Unknown guest: ${guestId}`);
//           }
//         });
//       } else {
//         console.log("No guests assigned");
//       }
//     });

//     if (
//       generatedSeatingPlan.seatingPlan.unassignedGroups &&
//       generatedSeatingPlan.seatingPlan.unassignedGroups.length > 0
//     ) {
//       console.log("\n=== Unassigned Groups ===");
//       generatedSeatingPlan.seatingPlan.unassignedGroups.forEach((groupId) => {
//         console.log(`- Group ${groupId} could not be assigned`);
//       });
//     }

//     console.log("\n=== Visual Seating Chart ===");
//     console.log(
//       "(ASCII representation of tables with guest names would go here)"
//     );
//   }, [guestsData, attireCategories, tableTypes, config]);

//   return (
//     <div className="p-4 bg-white min-h-screen">
//       {/* Header */}
//       <div className="flex items-center mb-6">
//         <div className="bg-primary-100 dark:bg-primary-900 p-2 rounded-lg text-primary-600 dark:text-primary-400 mr-3">
//           <Users size={20} />
//         </div>
//         <div>
//           <h2 className="text-2xl font-bold text-neutral-800 dark:text-white">
//             Wedding Seating Manager
//           </h2>
//           <p className="text-neutral-500 dark:text-neutral-400 text-sm">
//             Create the perfect seating arrangement for your special day
//           </p>
//         </div>
//       </div>

//       {/* Search input for tables and guests views */}
//       {(activeTab === "tables" || activeTab === "guests") && (
//         <div className="mb-6">
//           <div className="relative w-full sm:w-64">
//             <input
//               type="text"
//               placeholder={`Search ${
//                 activeTab === "tables" ? "tables" : "guests"
//               }...`}
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full pl-10 pr-4 py-2 border rounded-lg border-neutral-300 dark:border-neutral-700 focus:border-primary-600 dark:focus:border-primary-500 focus:outline-none bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 placeholder-neutral-400 dark:placeholder-neutral-500 transition-colors"
//             />
//             <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 dark:text-neutral-500">
//               <Search size={16} />
//             </div>
//             {searchTerm && (
//               <button
//                 onClick={() => setSearchTerm("")}
//                 className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:text-neutral-500 dark:hover:text-neutral-300"
//               >
//                 <X size={16} />
//               </button>
//             )}
//           </div>
//         </div>
//       )}

//       {/* Assignment complete message */}
//       {assignmentComplete && (
//         <div
//           className={`mb-6 p-4 bg-green-50 border border-green-200 text-green-800 rounded-lg flex items-center ${
//             animateSuccess ? "animate-pulse" : ""
//           }`}
//         >
//           <div className="p-1.5 bg-green-500 text-white rounded-full mr-3">
//             <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
//               <path
//                 fillRule="evenodd"
//                 d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
//                 clipRule="evenodd"
//               />
//             </svg>
//           </div>
//           <div>
//             <p className="font-medium">Assignment Complete!</p>
//             <p className="text-sm">
//               All guests have been successfully assigned to tables based on your
//               settings.
//             </p>
//           </div>
//         </div>
//       )}

//       {/* Tabs navigation */}
//       <div className="mb-6">
//         <div className="flex space-x-2 border-b border-neutral-200 dark:border-neutral-700">
//           <TabButton
//             label="Configuration"
//             icon={<Settings size={16} />}
//             tabId="config"
//             activeTab={activeTab}
//             onClick={() => setActiveTab("config")}
//           />

//           <TabButton
//             label="Tables"
//             icon={<LayoutGrid size={16} />}
//             tabId="tables"
//             activeTab={activeTab}
//             onClick={() => setActiveTab("tables")}
//             badge={assignmentComplete ? Object.keys(tables).length : null}
//           />

//           <TabButton
//             label="Guest List"
//             icon={<Users size={16} />}
//             tabId="guests"
//             activeTab={activeTab}
//             onClick={() => setActiveTab("guests")}
//             badge={guests ? guests.length : null}
//           />

//           <TabButton
//             label="Validation"
//             icon={<AlertTriangle size={16} />}
//             tabId="warnings"
//             activeTab={activeTab}
//             onClick={() => setActiveTab("warnings")}
//             badge={
//               validation && validation.warnings
//                 ? validation.warnings.length
//                 : null
//             }
//           />
//         </div>
//       </div>

//       {/* Main content area */}
//       <div className="mb-6 bg-white dark:bg-neutral-900 rounded-lg border border-neutral-200 dark:border-neutral-800 overflow-hidden relative">
//         {loading && (
//           <div className="absolute inset-0 bg-white/80 dark:bg-neutral-900/80 flex items-center justify-center z-10">
//             <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-500 border-t-transparent"></div>
//           </div>
//         )}

//         <div className="p-6">
//           {activeTab === "config" && !showCustomSettings && (
//             <div>
//               <div className="mb-6">
//                 <h3 className="text-lg font-semibold mb-3 text-neutral-800 dark:text-white">
//                   Seating Configuration
//                 </h3>
//                 <p className="text-neutral-500 dark:text-neutral-400 mb-6">
//                   Configure settings before auto-assigning guests to tables
//                 </p>
//                 <div className="mb-6">
//                   {/* <TableGenerator seatingContext={seatingContext} /> */}
//                   {/* <div className="bg-white rounded-lg border border-neutral-200 shadow-sm p-6"> */}
//                   {/* Header */}
//                   <div className="flex items-center justify-between mb-6">
//                     <div className="flex items-center">
//                       <div className="bg-primary-100 p-2 rounded-lg mr-3">
//                         <Table size={20} className="text-primary-600" />
//                       </div>
//                       <div>
//                         <h3 className="text-lg font-semibold">
//                           Smart Table Generator
//                         </h3>
//                         <p className="text-sm text-neutral-500">
//                           Configure and generate optimal tables for your event
//                         </p>
//                       </div>
//                     </div>

//                     <button
//                       className="text-sm text-primary-600 flex items-center"
//                       onClick={() => setShowAdvanced(!showAdvanced)}
//                     >
//                       <Settings size={16} className="mr-1" />
//                       {showAdvanced ? "Hide" : "Show"} Advanced Options
//                     </button>
//                   </div>

//                   {/* Guest summary */}
//                   {guestAnalysis && (
//                     <div className="bg-neutral-50 p-4 rounded-lg mb-6">
//                       <div className="flex items-center mb-2">
//                         <Users size={16} className="text-neutral-600 mr-2" />
//                         <h4 className="font-medium">Guest Summary</h4>
//                       </div>
//                       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                         <div>
//                           <div className="text-sm text-neutral-500">
//                             Total Guests
//                           </div>
//                           <div className="text-xl font-semibold">
//                             {guestAnalysis.totalGuests}
//                           </div>
//                         </div>
//                         <div>
//                           <div className="text-sm text-neutral-500">
//                             Main Guests
//                           </div>
//                           <div className="text-xl font-semibold">
//                             {guestAnalysis.mainGuestCount}
//                           </div>
//                         </div>
//                         <div>
//                           <div className="text-sm text-neutral-500">
//                             VIP Guests
//                           </div>
//                           <div className="text-xl font-semibold">
//                             {guestAnalysis.vipCount}
//                           </div>
//                         </div>
//                         <div>
//                           <div className="text-sm text-neutral-500">
//                             With Disabilities
//                           </div>
//                           <div className="text-xl font-semibold">
//                             {guestAnalysis.disabilityCount}
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   )}

//                   {/* Table types selection */}
//                   <div className="mb-6">
//                     <h4 className="text-sm font-medium mb-3">Table Types</h4>
//                     <div className="flex flex-wrap gap-2">
//                       <TableTypeButton
//                         type="VIP"
//                         isSelected={tableTypes.includes("VIP")}
//                         icon={
//                           <div className="w-3 h-3 rounded-full bg-purple-500 mr-2" />
//                         }
//                         onClick={() => toggleTableType("VIP")}
//                       />
//                       <TableTypeButton
//                         type="Accessibility"
//                         isSelected={tableTypes.includes("Accessibility")}
//                         icon={
//                           <div className="w-3 h-3 rounded-full bg-blue-500 mr-2" />
//                         }
//                         onClick={() => toggleTableType("Accessibility")}
//                       />
//                       <TableTypeButton
//                         type="Standard"
//                         isSelected={tableTypes.includes("Standard")}
//                         icon={
//                           <div className="w-3 h-3 rounded-full bg-green-500 mr-2" />
//                         }
//                         onClick={() => toggleTableType("Standard")}
//                       />
//                     </div>
//                   </div>

//                   {/* Basic capacity settings */}
//                   <div className="mb-6">
//                     <div className="flex justify-between items-center mb-3">
//                       <h4 className="text-sm font-medium">Table Capacities</h4>
//                       <div className="text-xs text-neutral-500 flex items-center">
//                         <Info size={12} className="mr-1" />
//                         Adjust how many guests each table can seat
//                       </div>
//                     </div>

//                     <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                       {tableTypes.includes("VIP") && (
//                         <CapacityControl
//                           label="VIP Tables"
//                           value={tableCapacities.vipTableCapacity}
//                           onIncrease={() =>
//                             updateCapacity("vipTableCapacity", 1)
//                           }
//                           onDecrease={() =>
//                             updateCapacity("vipTableCapacity", -1)
//                           }
//                         />
//                       )}
//                       {tableTypes.includes("Accessibility") && (
//                         <CapacityControl
//                           label="Accessibility Tables"
//                           value={tableCapacities.accessibilityTableCapacity}
//                           onIncrease={() =>
//                             updateCapacity("accessibilityTableCapacity", 1)
//                           }
//                           onDecrease={() =>
//                             updateCapacity("accessibilityTableCapacity", -1)
//                           }
//                         />
//                       )}
//                       {tableTypes.includes("Standard") && (
//                         <CapacityControl
//                           label="Standard Tables"
//                           value={tableCapacities.standardTableCapacity}
//                           onIncrease={() =>
//                             updateCapacity("standardTableCapacity", 1)
//                           }
//                           onDecrease={() =>
//                             updateCapacity("standardTableCapacity", -1)
//                           }
//                         />
//                       )}
//                     </div>
//                   </div>

//                   {/* Advanced options */}
//                   {showAdvanced && (
//                     <div className="mb-6 bg-neutral-50 p-4 rounded-lg">
//                       <h4 className="text-sm font-medium mb-3">
//                         Advanced Configuration
//                       </h4>

//                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
//                         <CapacityControl
//                           label="Min Table Capacity"
//                           value={tableCapacities.minCapacity}
//                           onIncrease={() => updateCapacity("minCapacity", 1)}
//                           onDecrease={() => updateCapacity("minCapacity", -1)}
//                         />
//                         <CapacityControl
//                           label="Max Table Capacity"
//                           value={tableCapacities.maxCapacity}
//                           onIncrease={() => updateCapacity("maxCapacity", 1)}
//                           onDecrease={() => updateCapacity("maxCapacity", -1)}
//                         />
//                       </div>

//                       <div className="mb-4">
//                         <label className="block text-sm text-neutral-600 mb-1">
//                           Extra Capacity Buffer (%)
//                         </label>
//                         <input
//                           type="range"
//                           min="0"
//                           max="30"
//                           value={tableCapacities.extraCapacityBuffer}
//                           onChange={(e) =>
//                             setTableCapacities({
//                               ...tableCapacities,
//                               extraCapacityBuffer: parseInt(e.target.value),
//                             })
//                           }
//                           className="w-full h-2 bg-neutral-200 rounded-full accent-primary-600"
//                         />
//                         <div className="flex justify-between text-xs text-neutral-500 mt-1">
//                           <span>0%</span>
//                           <span>{tableCapacities.extraCapacityBuffer}%</span>
//                           <span>30%</span>
//                         </div>
//                       </div>
//                     </div>
//                   )}

//                   {/* Error message */}
//                   {error && (
//                     <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg">
//                       <div className="flex">
//                         <XCircle
//                           size={16}
//                           className="mr-2 flex-shrink-0 mt-0.5"
//                         />
//                         <div>{error}</div>
//                       </div>
//                     </div>
//                   )}
//                   {/* </div> */}
//                 </div>

//                 <h4 className="text-md font-medium mb-3 text-neutral-600 dark:text-neutral-300">
//                   Choose a Seating Strategy:
//                 </h4>
//                 <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
//                   <StrategyCard
//                     title="Balanced"
//                     description="Equal importance to all factors"
//                     isSelected={selectedStrategy === "balanced"}
//                     onClick={() => handleStrategyChange("balanced")}
//                   />
//                   <StrategyCard
//                     title="Family Focused"
//                     description="Prioritize keeping families together"
//                     isSelected={selectedStrategy === "family"}
//                     onClick={() => handleStrategyChange("family")}
//                   />
//                   <StrategyCard
//                     title="Hierarchy Focused"
//                     description="VIPs get special treatment"
//                     isSelected={selectedStrategy === "hierarchy"}
//                     onClick={() => handleStrategyChange("hierarchy")}
//                   />
//                   <StrategyCard
//                     title="Accessibility Focused"
//                     description="Prioritize special needs"
//                     isSelected={selectedStrategy === "accessibility"}
//                     onClick={() => handleStrategyChange("accessibility")}
//                   />
//                 </div>
//               </div>

//               <div className="flex items-center mb-4">
//                 <CustomSettingToggle
//                   label="Prioritize keeping families together"
//                   checked={settings.keepFamiliesTogether}
//                   onChange={(value) =>
//                     handleCustomSettingChange(
//                       null,
//                       "keepFamiliesTogether",
//                       value
//                     )
//                   }
//                 />
//               </div>

//               {/* Bottom action buttons for Config tab */}
//               <div className="flex justify-between mt-6">
//                 <button
//                   onClick={() => setShowCustomSettings(true)}
//                   className="px-4 py-2 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-medium rounded-lg border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors flex items-center"
//                 >
//                   <Edit size={16} className="mr-2" />
//                   Custom Settings
//                 </button>
//                 <div className="flex justify-end">
//                   <button
//                     onClick={handleAssignAndSwitchTab}
//                     className={`px-6 py-2.5 font-medium rounded-lg transition-colors flex items-center ${
//                       success
//                         ? "bg-green-600 hover:bg-green-700 text-white"
//                         : "bg-primary-600 hover:bg-primary-700 text-white"
//                     }`}
//                     disabled={loadingTable || !guests || guests.length === 0}
//                   >
//                     {loadingTable ? (
//                       <>
//                         <div className="animate-spin rounded-full h-4 w-4 border-2 border-t-transparent border-white mr-2" />
//                         Generating...
//                       </>
//                     ) : success ? (
//                       <>
//                         <svg
//                           className="w-5 h-5 mr-2"
//                           fill="currentColor"
//                           viewBox="0 0 20 20"
//                         >
//                           <path
//                             fillRule="evenodd"
//                             d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
//                             clipRule="evenodd"
//                           />
//                         </svg>
//                         Tables Generated
//                       </>
//                     ) : (
//                       <>
//                         <RefreshCw size={18} className="mr-2" />
//                         Auto-Assign Guests
//                       </>
//                     )}
//                   </button>
//                 </div>

//                 {/* Error message */}
//                 {error && (
//                   <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg">
//                     <div className="flex">
//                       <XCircle
//                         size={16}
//                         className="mr-2 flex-shrink-0 mt-0.5"
//                       />
//                       <div>{error}</div>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </div>
//           )}

//           {activeTab === "config" && showCustomSettings && (
//             <div>
//               <div className="mb-6">
//                 <h3 className="text-lg font-semibold mb-3 text-neutral-800 dark:text-white">
//                   Custom Configuration Settings
//                 </h3>
//                 <p className="text-neutral-500 dark:text-neutral-400 mb-6">
//                   Fine-tune your seating arrangement preferences
//                 </p>

//                 <div className="space-y-6">
//                   {/* Seating Priorities Section */}
//                   <div>
//                     <h4 className="font-medium text-neutral-700 dark:text-neutral-300 mb-4">
//                       Seating Priorities
//                     </h4>
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                       {/* Left Column - Main Priority Weights */}
//                       <div className="space-y-3">
//                         {/* <CustomSettingSlider
//                           label="Family Group"
//                           value={settings.priorityWeights.familyGroup || 0}
//                           min={0}
//                           max={10}
//                           labelLeft="Not Important"
//                           labelRight="Very Important"
//                           onChange={(value) =>
//                             handleCustomSettingChange(
//                               "priorityWeights",
//                               "familyGroup",
//                               value
//                             )
//                           }
//                         /> */}

//                         {/* <CustomSettingSlider
//                           label="Hierarchy (VIP Status)"
//                           value={settings.priorityWeights.hierarchy || 0}
//                           min={0}
//                           max={10}
//                           labelLeft="Not Important"
//                           labelRight="Very Important"
//                           onChange={(value) =>
//                             handleCustomSettingChange(
//                               "priorityWeights",
//                               "hierarchy",
//                               value
//                             )
//                           }
//                         /> */}

//                         <CustomSettingSlider
//                           label="Side (Bride/Groom)"
//                           value={settings.priorityWeights.side || 0}
//                           min={0}
//                           max={10}
//                           labelLeft="Mix Freely"
//                           labelRight="Keep Separate"
//                           onChange={(value) =>
//                             handleCustomSettingChange(
//                               "priorityWeights",
//                               "side",
//                               value
//                             )
//                           }
//                         />
//                       </div>

//                       {/* Right Column - Special Needs & Preferences */}
//                       <div className="space-y-3">
//                         {/* <CustomSettingSlider
//                           label="Disability Accommodation"
//                           value={settings.priorityWeights.disability || 0}
//                           min={0}
//                           max={10}
//                           labelLeft="Optional"
//                           labelRight="Mandatory"
//                           onChange={(value) =>
//                             handleCustomSettingChange(
//                               "priorityWeights",
//                               "disability",
//                               value
//                             )
//                           }
//                         /> */}

//                         <CustomSettingSlider
//                           label="Priority Seating"
//                           value={settings.priorityWeights.prioritySeating || 0}
//                           min={0}
//                           max={10}
//                           labelLeft="Ignore"
//                           labelRight="Respect"
//                           onChange={(value) =>
//                             handleCustomSettingChange(
//                               "priorityWeights",
//                               "prioritySeating",
//                               value
//                             )
//                           }
//                         />

//                         <CustomSettingSlider
//                           label="RSVP Status"
//                           value={settings.priorityWeights.rsvpStatus || 0}
//                           min={0}
//                           max={10}
//                           labelLeft="Equal"
//                           labelRight="Confirmed First"
//                           onChange={(value) =>
//                             handleCustomSettingChange(
//                               "priorityWeights",
//                               "rsvpStatus",
//                               value
//                             )
//                           }
//                         />
//                       </div>
//                     </div>
//                   </div>

//                   {/* Preference Matching Section */}
//                   <div>
//                     <h4 className="font-medium text-neutral-700 dark:text-neutral-300 mb-4">
//                       Preference Matching
//                     </h4>
//                     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                       <CustomSettingSlider
//                         label="Food Choice"
//                         value={settings.priorityWeights.foodChoice || 0}
//                         min={0}
//                         max={10}
//                         labelLeft="Ignore"
//                         labelRight="Group"
//                         onChange={(value) =>
//                           handleCustomSettingChange(
//                             "priorityWeights",
//                             "foodChoice",
//                             value
//                           )
//                         }
//                       />

//                       <CustomSettingSlider
//                         label="Attire"
//                         value={settings.priorityWeights.attire || 0}
//                         min={0}
//                         max={10}
//                         labelLeft="Ignore"
//                         labelRight="Match"
//                         onChange={(value) =>
//                           handleCustomSettingChange(
//                             "priorityWeights",
//                             "attire",
//                             value
//                           )
//                         }
//                       />

//                       {/* <CustomSettingSlider
//                         label="Table Preference"
//                         value={settings.priorityWeights.tablePreference || 0}
//                         min={0}
//                         max={10}
//                         labelLeft="Ignore"
//                         labelRight="Honor"
//                         onChange={(value) =>
//                           handleCustomSettingChange(
//                             "priorityWeights",
//                             "tablePreference",
//                             value
//                           )
//                         }
//                       /> */}
//                     </div>
//                   </div>

//                   {/* Advanced Options Section */}
//                   <div>
//                     <div
//                       className="flex items-center justify-between cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-800 p-2 rounded-lg transition-colors mb-2"
//                       onClick={() =>
//                         setShowAdvancedOptions(!showAdvancedOptions)
//                       }
//                     >
//                       <h4 className="font-medium text-neutral-700 dark:text-neutral-300">
//                         Advanced Options
//                       </h4>
//                       {showAdvancedOptions ? (
//                         <ChevronUp size={18} />
//                       ) : (
//                         <ChevronDown size={18} />
//                       )}
//                     </div>

//                     {showAdvancedOptions && (
//                       <div className="space-y-3 mt-3 pl-2">
//                         <CustomSettingToggle
//                           label="Strict hierarchy separation (don't mix VIPs with general guests)"
//                           checked={settings.strictHierarchySeparation}
//                           onChange={(value) =>
//                             handleCustomSettingChange(
//                               null,
//                               "strictHierarchySeparation",
//                               value
//                             )
//                           }
//                         />

//                         <CustomSettingToggle
//                           label="Allow splitting families when necessary"
//                           checked={settings.allowSplitFamilies}
//                           onChange={(value) =>
//                             handleCustomSettingChange(
//                               null,
//                               "allowSplitFamilies",
//                               value
//                             )
//                           }
//                         />

//                         <CustomSettingToggle
//                           label="Balance table sizes (distribute guests evenly)"
//                           checked={settings.balanceTables}
//                           onChange={(value) =>
//                             handleCustomSettingChange(
//                               null,
//                               "balanceTables",
//                               value
//                             )
//                           }
//                         />
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>

//               {/* Bottom action buttons for Custom Config */}
//               <div className="flex justify-between mt-6">
//                 <button
//                   onClick={() => setShowCustomSettings(false)}
//                   className="px-4 py-2 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-medium rounded-lg border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors flex items-center"
//                 >
//                   Back to Strategies
//                 </button>

//                 <button
//                   onClick={handleAssignAndSwitchTab}
//                   className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors flex items-center"
//                 >
//                   <PlusCircle size={18} className="mr-2" />
//                   Auto-Assign Guests
//                 </button>
//               </div>
//             </div>
//           )}

//           {activeTab === "tables" && (
//             <TablesView
//               seatingContext={seatingContext}
//               searchTerm={searchTerm}
//               setSearchTerm={setSearchTerm}
//             />
//           )}

//           {activeTab === "guests" && (
//             <GuestListView
//               seatingContext={seatingContext}
//               searchTerm={searchTerm}
//             />
//           )}

//           {activeTab === "warnings" && (
//             <ValidationView validation={validation} />
//           )}
//         </div>
//       </div>

//       {/* Statistics */}
//       {assignmentComplete && (
//         <div className="bg-neutral-50 dark:bg-neutral-800 rounded-lg p-6 border border-neutral-200 dark:border-neutral-700">
//           <h3 className="text-lg font-semibold mb-4 text-neutral-800 dark:text-white flex items-center">
//             <svg
//               className="w-5 h-5 mr-2 text-primary-600 dark:text-primary-400"
//               fill="currentColor"
//               viewBox="0 0 20 20"
//             >
//               <path
//                 fillRule="evenodd"
//                 d="M3 3a1 1 0 000 2h10a1 1 0 100-2H3zm0 4a1 1 0 000 2h6a1 1 0 100-2H3zm0 4a1 1 0 100 2h4a1 1 0 100-2H3z"
//                 clipRule="evenodd"
//               />
//             </svg>
//             Seating Statistics
//           </h3>
//           <StatisticsPanel seatingContext={seatingContext} />
//         </div>
//       )}

//       {/* Reset button - only shown when assignment is complete */}
//       {assignmentComplete && (
//         <div className="flex justify-end mt-4">
//           <button
//             onClick={handleResetAndSwitchTab}
//             className="px-4 py-2 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-medium rounded-lg border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors flex items-center"
//           >
//             <svg
//               className="w-4 h-4 mr-2"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
//               />
//             </svg>
//             Reset Assignments
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

// function TabButton({
//   label,
//   tabId,
//   activeTab,
//   onClick,
//   badge = null,
//   icon = null,
// }) {
//   return (
//     <button
//       onClick={onClick}
//       className={`py-2.5 px-4 rounded-t-lg text-sm font-medium flex items-center transition-colors ${
//         activeTab === tabId
//           ? "bg-primary-600 text-white border-b-2 border-primary-600"
//           : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200 border-b-2 border-transparent"
//       }`}
//     >
//       {icon && <span className="mr-2">{icon}</span>}
//       {label}
//       {badge !== null && (
//         <span
//           className={`ml-2 bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300 px-2 py-0.5 rounded-full text-xs`}
//         >
//           {badge}
//         </span>
//       )}
//     </button>
//   );
// }

// function StrategyCard({ title, description, isSelected, onClick }) {
//   return (
//     <button
//       onClick={onClick}
//       className={`text-left p-4 rounded-lg transition-colors border ${
//         isSelected
//           ? "bg-primary-50 dark:bg-primary-900/30 border-primary-200 dark:border-primary-600"
//           : "bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-700"
//       }`}
//     >
//       <h4
//         className={`font-medium mb-1 ${
//           isSelected
//             ? "text-primary-600 dark:text-primary-400"
//             : "text-neutral-700 dark:text-neutral-200"
//         }`}
//       >
//         {title}
//       </h4>
//       <p className="text-sm text-neutral-500 dark:text-neutral-400">
//         {description}
//       </p>
//     </button>
//   );
// }

// function CustomSettingSlider({
//   label,
//   value,
//   onChange,
//   min = 0,
//   max = 100,
//   labelLeft = null,
//   labelRight = null,
// }) {
//   return (
//     <div>
//       <div className="flex justify-between mb-1">
//         <label className="text-sm text-neutral-600 dark:text-neutral-400">
//           {label}
//         </label>
//         <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
//           {value}
//         </span>
//       </div>

//       {(labelLeft || labelRight) && (
//         <div className="flex justify-between text-xs text-neutral-500 dark:text-neutral-500 mb-1">
//           <span>{labelLeft}</span>
//           <span>{labelRight}</span>
//         </div>
//       )}

//       <input
//         type="range"
//         min={min}
//         max={max}
//         value={value || 0}
//         onChange={(e) => onChange(parseInt(e.target.value))}
//         className="w-full h-2 bg-neutral-200 dark:bg-neutral-700 rounded-full accent-primary-600"
//       />
//     </div>
//   );
// }

// function CustomSettingToggle({ label, checked, onChange }) {
//   return (
//     <div className="flex items-center">
//       <button
//         onClick={() => onChange(!checked)}
//         className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
//           checked ? "bg-primary-600" : "bg-neutral-300 dark:bg-neutral-600"
//         }`}
//       >
//         <span
//           className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
//             checked ? "translate-x-6" : "translate-x-1"
//           }`}
//         />
//       </button>
//       <label className="ml-3 text-sm text-neutral-600 dark:text-neutral-400">
//         {label}
//       </label>
//     </div>
//   );
// }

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

// export default Seating;


// import React, { useState, useEffect } from "react";
// import {
//   Settings,
//   Users,
//   LayoutGrid,
//   AlertTriangle,
// } from "lucide-react";
// import TablesView from "./TablesView";
// import GuestListView from "./GuestComponent/GuestListView";
// import ValidationView from "./ValidationView";
// import StatisticsPanel from "./StatisticsPanel";
// import ConfigurationPanel from "./ConfigurationPanel";
// import { createSeatingPlan } from "./seating-algorithm";
// import SearchBar from "./Common/SearchBar";
// import { guestsData } from "../../../../../seed";

// function SeatingManager({ initialGuests = [...guestsData], initialTables = {}, attireCategories = [] }) {
//   // State for tab navigation
//   const [activeTab, setActiveTab] = useState("config");
  
//   // State for guests and tables
//   const [guests, setGuests] = useState(initialGuests);
//   const [tables, setTables] = useState(initialTables);
  
//   // Search functionality
//   const [searchTerm, setSearchTerm] = useState("");
  
//   // Algorithm state
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [success, setSuccess] = useState(false);
//   const [assignmentComplete, setAssignmentComplete] = useState(false);
  
//   // Config state directly mapped to algorithm params
//   const [config, setConfig] = useState({
//     // Core relationship weights
//     familyRelationshipWeight: 9,
//     sideRelationshipWeight: 4,
//     attireMatchingWeight: 3,
    
//     // Priorities
//     sideSeparationPriority: 7,
//     rsvpPriority: 8,
//     foodPreferencePriority: 5,
//     attireMatchingPriority: 3,
    
//     // Boolean flags
//     prioritizeKeepingFamiliesTogether: true,
//     strictSideSeparation: false,
//     allowSplittingFamilies: true,
//     balanceTableSizes: true,
//     strictTableAssignment: false,
//     includeEmptyTables: false,
    
//     // Table capacities
//     vipTableCapacity: 6,
//     accessibilityTableCapacity: 6,
//     standardTableCapacity: 8,
//     minTableCapacity: 4,
//     maxTableCapacity: 12,
//     capacityBuffer: 10,
//   });
  
//   // Table types selection
//   const [tableTypes, setTableTypes] = useState(["VIP", "Standard"]);
  
//   // Validation
//   const [validation, setValidation] = useState({ warnings: [] });
  
//   // Guest analysis
//   const [guestAnalysis, setGuestAnalysis] = useState(null);
  
//   // Effect to analyze guests when they change
//   useEffect(() => {
//     if (guests && guests.length > 0) {
//       const analysis = {
//         totalGuests: guests.length,
//         mainGuestCount: guests.filter(g => !g.isPlusOne).length,
//         vipCount: guests.filter(g => g.isVip).length,
//         disabilityCount: guests.filter(g => g.hasAccessibilityNeeds).length
//       };
//       setGuestAnalysis(analysis);
//     }
//   }, [guests]);

//   // Handle config changes
//   const handleConfigChange = (setting, value) => {
//     setConfig({
//       ...config,
//       [setting]: value
//     });
//   };

//   // Handle toggle of table types
//   const toggleTableType = (type) => {
//     if (tableTypes.includes(type)) {
//       setTableTypes(tableTypes.filter(t => t !== type));
//     } else {
//       setTableTypes([...tableTypes, type]);
//     }
//   };

//   // Generate seating plan using the algorithm
//   const generateSeatingPlan = () => {
//     console.log("Guest data before generating plan:", guests);
//     if (!guests || guests.length === 0) {
//       setError("No guests available to assign.");
//       return;
//     }

//     setLoading(true);
//     setError(null);
    
//     try {
//       // Convert table types to the format expected by the algorithm
//       const algorithmTableTypes = tableTypes.map(type => ({
//         name: type,
//         description: `${type} Tables`
//       }));
      
//       // Generate the seating plan
//       const result = createSeatingPlan(
//         guests,
//         attireCategories,
//         algorithmTableTypes,
//         config
//       );

//       console.log(result);
      
//       // Update tables from the result
//       setTables(result.seatingPlan.tables);
      
//       // Mark assignment as complete
//       setAssignmentComplete(true);
//       setSuccess(true);
      
//       // Switch to tables view
//       setTimeout(() => {
//         setActiveTab("tables");
//       }, 800);
      
//     } catch (err) {
//       console.error("Error generating seating plan:", err);
//       setError("Failed to generate seating plan: " + (err.message || "Unknown error"));
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Reset seating
//   const resetSeating = () => {
//     setTables({});
//     setAssignmentComplete(false);
//     setSuccess(false);
//     setActiveTab("config");
//   };

//   // Create seating context for child components
//   const seatingContext = {
//     tables,
//     guests,
//     config,
//     quality: {
//       overallScore: 0, // Update with result from algorithm
//       familyIntegrityScore: 0,
//       relationshipScore: 0
//     },
//     getTableColor: (tableName) => {
//       if (tableName.includes("VIP")) return "border-purple-500";
//       if (tableName.includes("Accessibility")) return "border-blue-500";
//       return "border-green-500";
//     },
//     getGuestSideColor: (side) => {
//       if (side === "Bride") return "bg-pink-500";
//       if (side === "Groom") return "bg-blue-500";
//       return "bg-gray-500";
//     },
//     findGuestTableAssignment: (guestName) => {
//       // Find which table has this guest
//       for (const [tableName, table] of Object.entries(tables)) {
//         if (table.guests && table.guests.some(g => g.name === guestName)) {
//           return tableName;
//         }
//       }
//       return "Unassigned";
//     },
//     calculateStatistics: () => {
//       // Calculate statistics based on current tables and guests
//       const totalGuests = Object.values(tables).reduce(
//         (sum, table) => sum + (table.guests?.length || 0), 0
//       );
      
//       const totalCapacity = Object.values(tables).reduce(
//         (sum, table) => sum + (table.capacity || 0), 0
//       );
      
//       const brideCount = Object.values(tables).reduce(
//         (sum, table) => sum + (table.guests?.filter(g => g.side === "Bride").length || 0), 0
//       );
      
//       const groomCount = Object.values(tables).reduce(
//         (sum, table) => sum + (table.guests?.filter(g => g.side === "Groom").length || 0), 0
//       );
      
//       return {
//         utilization: totalCapacity > 0 ? Math.round((totalGuests / totalCapacity) * 100) : 0,
//         totalGuests,
//         availableSeats: totalCapacity - totalGuests,
//         totalCapacity,
//         brideCount,
//         groomCount
//       };
//     }
//   };

//   return (
//     <div className="p-4 bg-white min-h-screen">
//       {/* Header */}
//       <div className="flex items-center mb-6">
//         <div className="bg-primary-100 p-2 rounded-lg text-primary-600 mr-3">
//           <Users size={20} />
//         </div>
//         <div>
//           <h2 className="text-2xl font-bold text-neutral-800">
//             Wedding Seating Manager
//           </h2>
//           <p className="text-neutral-500 text-sm">
//             Create the perfect seating arrangement for your special day
//           </p>
//         </div>
//       </div>

//       {/* Search input for tables and guests views */}
//       {(activeTab === "tables" || activeTab === "guests") && (
//         <div className="mb-6">
//           <SearchBar 
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             placeholder={`Search ${activeTab === "tables" ? "tables" : "guests"}...`}
//           />
//         </div>
//       )}

//       {/* Success message */}
//       {assignmentComplete && (
//         <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-800 rounded-lg flex items-center">
//           <div className="p-1.5 bg-green-500 text-white rounded-full mr-3">
//             <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
//               <path
//                 fillRule="evenodd"
//                 d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
//                 clipRule="evenodd"
//               />
//             </svg>
//           </div>
//           <div>
//             <p className="font-medium">Assignment Complete!</p>
//             <p className="text-sm">
//               All guests have been successfully assigned to tables.
//             </p>
//           </div>
//         </div>
//       )}

//       {/* Tabs navigation */}
//       <div className="mb-6">
//         <div className="flex space-x-2 border-b border-neutral-200">
//           <TabButton
//             label="Configuration"
//             icon={<Settings size={16} />}
//             tabId="config"
//             activeTab={activeTab}
//             onClick={() => setActiveTab("config")}
//           />

//           <TabButton
//             label="Tables"
//             icon={<LayoutGrid size={16} />}
//             tabId="tables"
//             activeTab={activeTab}
//             onClick={() => setActiveTab("tables")}
//             badge={tables ? Object.keys(tables).length : null}
//           />

//           <TabButton
//             label="Guest List"
//             icon={<Users size={16} />}
//             tabId="guests"
//             activeTab={activeTab}
//             onClick={() => setActiveTab("guests")}
//             badge={guests ? guests.length : null}
//           />

//           <TabButton
//             label="Validation"
//             icon={<AlertTriangle size={16} />}
//             tabId="warnings"
//             activeTab={activeTab}
//             onClick={() => setActiveTab("warnings")}
//             badge={
//               validation && validation.warnings
//                 ? validation.warnings.length
//                 : null
//             }
//           />
//         </div>
//       </div>

//       {/* Main content area */}
//       <div className="mb-6 bg-white rounded-lg border border-neutral-200 overflow-hidden relative">
//         {loading && (
//           <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10">
//             <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-500 border-t-transparent"></div>
//           </div>
//         )}

//         <div className="p-6">
//           {activeTab === "config" && (
//             <ConfigurationPanel 
//               config={config}
//               onConfigChange={handleConfigChange}
//               tableTypes={tableTypes}
//               toggleTableType={toggleTableType}
//               guestAnalysis={guestAnalysis}
//               onGenerateSeatingPlan={generateSeatingPlan}
//               loading={loading}
//               success={success}
//               error={error}
//             />
//           )}

//           {activeTab === "tables" && (
//             <TablesView
//               seatingContext={seatingContext}
//               searchTerm={searchTerm}
//               setSearchTerm={setSearchTerm}
//             />
//           )}

//           {activeTab === "guests" && (
//             <GuestListView
//               seatingContext={seatingContext}
//               searchTerm={searchTerm}
//             />
//           )}

//           {activeTab === "warnings" && (
//             <ValidationView validation={validation} />
//           )}
//         </div>
//       </div>

//       {/* Statistics */}
//       {assignmentComplete && (
//         <div className="bg-neutral-50 rounded-lg p-6 border border-neutral-200">
//           <h3 className="text-lg font-semibold mb-4 text-neutral-800 flex items-center">
//             <svg
//               className="w-5 h-5 mr-2 text-primary-600"
//               fill="currentColor"
//               viewBox="0 0 20 20"
//             >
//               <path
//                 fillRule="evenodd"
//                 d="M3 3a1 1 0 000 2h10a1 1 0 100-2H3zm0 4a1 1 0 000 2h6a1 1 0 100-2H3zm0 4a1 1 0 100 2h4a1 1 0 100-2H3z"
//                 clipRule="evenodd"
//               />
//             </svg>
//             Seating Statistics
//           </h3>
//           <StatisticsPanel seatingContext={seatingContext} />
//         </div>
//       )}

//       {/* Reset button */}
//       {assignmentComplete && (
//         <div className="flex justify-end mt-4">
//           <button
//             onClick={resetSeating}
//             className="px-4 py-2 bg-neutral-100 text-neutral-700 font-medium rounded-lg border border-neutral-200 hover:bg-neutral-200 transition-colors flex items-center"
//           >
//             <svg
//               className="w-4 h-4 mr-2"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
//               />
//             </svg>
//             Reset Assignments
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

// // Simple tab button component
// function TabButton({
//   label,
//   tabId,
//   activeTab,
//   onClick,
//   badge = null,
//   icon = null,
// }) {
//   return (
//     <button
//       onClick={onClick}
//       className={`py-2.5 px-4 rounded-t-lg text-sm font-medium flex items-center transition-colors ${
//         activeTab === tabId
//           ? "bg-primary-600 text-white border-b-2 border-primary-600"
//           : "text-neutral-600 hover:text-neutral-800 border-b-2 border-transparent"
//       }`}
//     >
//       {icon && <span className="mr-2">{icon}</span>}
//       {label}
//       {badge !== null && (
//         <span className="ml-2 bg-neutral-100 text-neutral-600 px-2 py-0.5 rounded-full text-xs">
//           {badge}
//         </span>
//       )}
//     </button>
//   );
// }

// export default SeatingManager;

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

  // Handle config changes
  // const handleConfigChange = (setting, value) => {
  //   setConfig({
  //     ...config,
  //     [setting]: value
  //   });
  // };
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
      
      // Generate the seating plan
      const result = createSeatingPlan(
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
        guests: result.guests || guests,
        allGuests: result.allGuests || getAllGuests(guests)
      });
      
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