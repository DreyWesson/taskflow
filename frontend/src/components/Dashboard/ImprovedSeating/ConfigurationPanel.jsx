// import React, { useState, useEffect } from "react";
// import {
//   Edit,
//   Table,
//   Info,
//   RefreshCw,
//   Users,
//   PlusCircle,
//   Settings,
//   LayoutGrid,
//   AlertTriangle,
//   Search,
//   X,
//   ChevronDown,
//   ChevronUp,
//   Minus,
//   Plus,
// } from "lucide-react";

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

// const ConfigurationPanel = ({
//   config,
//   onConfigChange,
//   tableTypes,
//   toggleTableType,
//   guestAnalysis,
//   onGenerateSeatingPlan,
//   loading,
//   success,
//   error,
// }) => {
//   const [showCustomSettings, setShowCustomSettings] = useState(false);
//   const [showAdvanced, setShowAdvanced] = useState(false);
//   const [selectedStrategy, setSelectedStrategy] = useState(null);
  
//   // Debugging to verify config updates
//   useEffect(() => {
//     console.log("Config updated:", config);
//   }, [config]);

//   // Handle strategy selection with batch updates
//   const handleStrategyChange = (strategy) => {
//     setSelectedStrategy(strategy);
    
//     // Create a new config object with the updates
//     const newConfig = { ...config };

//     switch (strategy) {
//       case "balanced":
//         // Equal weights for all factors
//         newConfig.familyRelationshipWeight = 5;
//         newConfig.sideRelationshipWeight = 5;
//         newConfig.attireMatchingWeight = 5;
//         newConfig.sideSeparationPriority = 5;
//         newConfig.rsvpPriority = 5;
//         newConfig.foodPreferencePriority = 5;
//         newConfig.attireMatchingPriority = 5;
//         newConfig.strictSideSeparation = false;
//         newConfig.prioritizeKeepingFamiliesTogether = true;
//         newConfig.allowSplittingFamilies = true;
//         break;

//       case "family":
//         // Family-focused - prioritize keeping families together
//         newConfig.familyRelationshipWeight = 10;
//         newConfig.sideRelationshipWeight = 4;
//         newConfig.attireMatchingWeight = 3;
//         newConfig.sideSeparationPriority = 5;
//         newConfig.prioritizeKeepingFamiliesTogether = true;
//         newConfig.allowSplittingFamilies = false;
//         break;

//       case "side-separation":
//         // Side separation - strictly separate bride's and groom's sides
//         newConfig.sideRelationshipWeight = 9;
//         newConfig.familyRelationshipWeight = 7;
//         newConfig.attireMatchingWeight = 3;
//         newConfig.sideSeparationPriority = 10;
//         newConfig.strictSideSeparation = true;
//         break;

//       case "attire-matching":
//         // Attire matching - prioritize seating people with matching attire together
//         newConfig.attireMatchingWeight = 10;
//         newConfig.attireMatchingPriority = 10;
//         newConfig.familyRelationshipWeight = 5;
//         newConfig.sideRelationshipWeight = 3;
//         break;
//     }

//     // Apply all changes at once by passing the new config object to parent
//     // This ensures parent component gets all changes in one update
//     if (typeof onConfigChange === 'function') {
//       onConfigChange('batchUpdate', newConfig);
//     }

//     console.log("Strategy applied:", strategy, newConfig);
//   };

//   return (
//     <div>
//       {!showCustomSettings ? (
//         // Basic configuration view
//         <div>
//           <div className="mb-6">
//             <h3 className="text-lg font-semibold mb-3 text-neutral-800">
//               Seating Configuration
//             </h3>
//             <p className="text-neutral-500 mb-6">
//               Configure settings before auto-assigning guests to tables
//             </p>

//             {/* Strategy Selection */}
//             <div className="mb-6">
//               <h4 className="text-md font-medium mb-3 text-neutral-600">
//                 Choose a Seating Strategy:
//               </h4>
//               <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
//                 <StrategyCard
//                   title="Balanced"
//                   description="Equal importance to all factors"
//                   isSelected={selectedStrategy === "balanced"}
//                   onClick={() => handleStrategyChange("balanced")}
//                 />
//                 <StrategyCard
//                   title="Family Focused"
//                   description="Prioritize keeping families together"
//                   isSelected={selectedStrategy === "family"}
//                   onClick={() => handleStrategyChange("family")}
//                 />
//                 <StrategyCard
//                   title="Side Separation"
//                   description="Strictly separate bride's and groom's sides"
//                   isSelected={selectedStrategy === "side-separation"}
//                   onClick={() => handleStrategyChange("side-separation")}
//                 />
//                 <StrategyCard
//                   title="Attire Matching"
//                   description="Seat people with matching attire together"
//                   isSelected={selectedStrategy === "attire-matching"}
//                   onClick={() => handleStrategyChange("attire-matching")}
//                 />
//               </div>
//             </div>

//             <div className="mb-6">
//               {/* Header */}
//               <div className="flex items-center justify-between mb-6">
//                 <div className="flex items-center">
//                   <div className="bg-primary-100 p-2 rounded-lg mr-3">
//                     <Table size={20} className="text-primary-600" />
//                   </div>
//                   <div>
//                     <h3 className="text-lg font-semibold">Table Generator</h3>
//                     <p className="text-sm text-neutral-500">
//                       Configure and generate optimal tables
//                     </p>
//                   </div>
//                 </div>

//                 <button
//                   className="text-sm text-primary-600 flex items-center"
//                   onClick={() => setShowAdvanced(!showAdvanced)}
//                 >
//                   <Info size={16} className="mr-1" />
//                   {showAdvanced ? "Hide" : "Show"} Advanced Options
//                 </button>
//               </div>

//               {/* Guest summary */}
//               {guestAnalysis && (
//                 <div className="bg-neutral-50 p-4 rounded-lg mb-6">
//                   <div className="flex items-center mb-2">
//                     <Users size={16} className="text-neutral-600 mr-2" />
//                     <h4 className="font-medium">Guest Summary</h4>
//                   </div>
//                   <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                     <div>
//                       <div className="text-sm text-neutral-500">
//                         Total Guests
//                       </div>
//                       <div className="text-xl font-semibold">
//                         {guestAnalysis.totalGuests}
//                       </div>
//                     </div>
//                     <div>
//                       <div className="text-sm text-neutral-500">
//                         Main Guests
//                       </div>
//                       <div className="text-xl font-semibold">
//                         {guestAnalysis.mainGuestCount}
//                       </div>
//                     </div>
//                     <div>
//                       <div className="text-sm text-neutral-500">VIP Guests</div>
//                       <div className="text-xl font-semibold">
//                         {guestAnalysis.vipCount}
//                       </div>
//                     </div>
//                     <div>
//                       <div className="text-sm text-neutral-500">
//                         With Disabilities
//                       </div>
//                       <div className="text-xl font-semibold">
//                         {guestAnalysis.disabilityCount}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {/* Table types selection */}
//               <div className="mb-6">
//                 <h4 className="text-sm font-medium mb-3">Table Types</h4>
//                 <div className="flex flex-wrap gap-2">
//                   <TableTypeButton
//                     type="VIP"
//                     isSelected={tableTypes.includes("VIP")}
//                     icon={
//                       <div className="w-3 h-3 rounded-full bg-purple-500 mr-2" />
//                     }
//                     onClick={() => toggleTableType("VIP")}
//                   />
//                   <TableTypeButton
//                     type="Accessibility"
//                     isSelected={tableTypes.includes("Accessibility")}
//                     icon={
//                       <div className="w-3 h-3 rounded-full bg-blue-500 mr-2" />
//                     }
//                     onClick={() => toggleTableType("Accessibility")}
//                   />
//                   <TableTypeButton
//                     type="Standard"
//                     isSelected={tableTypes.includes("Standard")}
//                     icon={
//                       <div className="w-3 h-3 rounded-full bg-green-500 mr-2" />
//                     }
//                     onClick={() => toggleTableType("Standard")}
//                   />
//                 </div>
//               </div>

//               {/* Basic capacity settings */}
//               <div className="mb-6">
//                 <div className="flex justify-between items-center mb-3">
//                   <h4 className="text-sm font-medium">Table Capacities</h4>
//                   <div className="text-xs text-neutral-500 flex items-center">
//                     <Info size={12} className="mr-1" />
//                     Adjust how many guests each table can seat
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                   {tableTypes.includes("VIP") && (
//                     <CapacityControl
//                       label="VIP Tables"
//                       value={config.vipTableCapacity}
//                       onIncrease={() =>
//                         onConfigChange(
//                           "vipTableCapacity",
//                           config.vipTableCapacity + 1
//                         )
//                       }
//                       onDecrease={() =>
//                         onConfigChange(
//                           "vipTableCapacity",
//                           Math.max(1, config.vipTableCapacity - 1)
//                         )
//                       }
//                     />
//                   )}
//                   {tableTypes.includes("Accessibility") && (
//                     <CapacityControl
//                       label="Accessibility Tables"
//                       value={config.accessibilityTableCapacity}
//                       onIncrease={() =>
//                         onConfigChange(
//                           "accessibilityTableCapacity",
//                           config.accessibilityTableCapacity + 1
//                         )
//                       }
//                       onDecrease={() =>
//                         onConfigChange(
//                           "accessibilityTableCapacity",
//                           Math.max(1, config.accessibilityTableCapacity - 1)
//                         )
//                       }
//                     />
//                   )}
//                   {tableTypes.includes("Standard") && (
//                     <CapacityControl
//                       label="Standard Tables"
//                       value={config.standardTableCapacity}
//                       onIncrease={() =>
//                         onConfigChange(
//                           "standardTableCapacity",
//                           config.standardTableCapacity + 1
//                         )
//                       }
//                       onDecrease={() =>
//                         onConfigChange(
//                           "standardTableCapacity",
//                           Math.max(1, config.standardTableCapacity - 1)
//                         )
//                       }
//                     />
//                   )}
//                 </div>
//               </div>

//               {/* Advanced options */}
//               {showAdvanced && (
//                 <div className="mb-6 bg-neutral-50 p-4 rounded-lg">
//                   <h4 className="text-sm font-medium mb-3">
//                     Advanced Configuration
//                   </h4>

//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
//                     <CapacityControl
//                       label="Min Table Capacity"
//                       value={config.minTableCapacity}
//                       onIncrease={() =>
//                         onConfigChange(
//                           "minTableCapacity",
//                           config.minTableCapacity + 1
//                         )
//                       }
//                       onDecrease={() =>
//                         onConfigChange(
//                           "minTableCapacity",
//                           Math.max(1, config.minTableCapacity - 1)
//                         )
//                       }
//                     />
//                     <CapacityControl
//                       label="Max Table Capacity"
//                       value={config.maxTableCapacity}
//                       onIncrease={() =>
//                         onConfigChange(
//                           "maxTableCapacity",
//                           config.maxTableCapacity + 1
//                         )
//                       }
//                       onDecrease={() =>
//                         onConfigChange(
//                           "maxTableCapacity",
//                           Math.max(
//                             config.minTableCapacity,
//                             config.maxTableCapacity - 1
//                           )
//                         )
//                       }
//                     />
//                   </div>

//                   <div className="mb-4">
//                     <label className="block text-sm text-neutral-600 mb-1">
//                       Extra Capacity Buffer (%)
//                     </label>
//                     <input
//                       type="range"
//                       min="0"
//                       max="30"
//                       value={config.capacityBuffer}
//                       onChange={(e) =>
//                         onConfigChange(
//                           "capacityBuffer",
//                           parseInt(e.target.value)
//                         )
//                       }
//                       className="w-full h-2 bg-neutral-200 rounded-full accent-primary-600"
//                     />
//                     <div className="flex justify-between text-xs text-neutral-500 mt-1">
//                       <span>0%</span>
//                       <span>{config.capacityBuffer}%</span>
//                       <span>30%</span>
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="flex items-center mb-4">
//             <CustomSettingToggle
//               label="Prioritize keeping families together"
//               checked={config.prioritizeKeepingFamiliesTogether}
//               onChange={(value) =>
//                 onConfigChange("prioritizeKeepingFamiliesTogether", value)
//               }
//             />
//           </div>

//           {/* Bottom action buttons for Config tab */}
//           <div className="flex justify-between mt-6">
//             <button
//               onClick={() => setShowCustomSettings(true)}
//               className="px-4 py-2 bg-neutral-100 text-neutral-700 font-medium rounded-lg border border-neutral-200 hover:bg-neutral-200 transition-colors flex items-center"
//             >
//               <Edit size={16} className="mr-2" />
//               Advanced Settings
//             </button>
//             <div className="flex justify-end">
//               <button
//                 onClick={onGenerateSeatingPlan}
//                 className={`px-6 py-2.5 font-medium rounded-lg transition-colors flex items-center ${
//                   success
//                     ? "bg-green-600 hover:bg-green-700 text-white"
//                     : "bg-primary-600 hover:bg-primary-700 text-white"
//                 }`}
//                 disabled={loading}
//               >
//                 {loading ? (
//                   <>
//                     <div className="animate-spin rounded-full h-4 w-4 border-2 border-t-transparent border-white mr-2" />
//                     Generating...
//                   </>
//                 ) : success ? (
//                   <>
//                     <svg
//                       className="w-5 h-5 mr-2"
//                       fill="currentColor"
//                       viewBox="0 0 20 20"
//                     >
//                       <path
//                         fillRule="evenodd"
//                         d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
//                         clipRule="evenodd"
//                       />
//                     </svg>
//                     Tables Generated
//                   </>
//                 ) : (
//                   <>
//                     <RefreshCw size={18} className="mr-2" />
//                     Auto-Assign Guests
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>

//           {/* Error message */}
//           {error && (
//             <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg">
//               <div className="flex">
//                 <svg
//                   className="h-5 w-5 mr-2 flex-shrink-0 mt-0.5"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                 >
//                   <path
//                     fillRule="evenodd"
//                     d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
//                     clipRule="evenodd"
//                   />
//                 </svg>
//                 <div>{error}</div>
//               </div>
//             </div>
//           )}
//         </div>
//       ) : (
//         // Custom settings view - algorithm-specific settings
//         <div>
//           <div className="mb-6">
//             <h3 className="text-lg font-semibold mb-3 text-neutral-800">
//               Advanced Configuration Settings
//             </h3>
//             <p className="text-neutral-500 mb-6">
//               Fine-tune your seating arrangement preferences
//             </p>

//             <div className="space-y-6">
//               {/* Relationship Weights Section */}
//               <div>
//                 <h4 className="font-medium text-neutral-700 mb-4">
//                   Relationship Weights
//                 </h4>
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   <CustomSettingSlider
//                     label="Family Relationship Weight"
//                     value={config.familyRelationshipWeight}
//                     min={0}
//                     max={10}
//                     labelLeft="Low"
//                     labelRight="High"
//                     onChange={(value) =>
//                       onConfigChange("familyRelationshipWeight", value)
//                     }
//                   />

//                   <CustomSettingSlider
//                     label="Side Relationship Weight"
//                     value={config.sideRelationshipWeight}
//                     min={0}
//                     max={10}
//                     labelLeft="Low"
//                     labelRight="High"
//                     onChange={(value) =>
//                       onConfigChange("sideRelationshipWeight", value)
//                     }
//                   />

//                   <CustomSettingSlider
//                     label="Attire Matching Weight"
//                     value={config.attireMatchingWeight}
//                     min={0}
//                     max={10}
//                     labelLeft="Low"
//                     labelRight="High"
//                     onChange={(value) =>
//                       onConfigChange("attireMatchingWeight", value)
//                     }
//                   />
//                 </div>
//               </div>

//               {/* Priority Factors Section */}
//               <div>
//                 <h4 className="font-medium text-neutral-700 mb-4">
//                   Priority Factors
//                 </h4>
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   <CustomSettingSlider
//                     label="Side Separation Priority"
//                     value={config.sideSeparationPriority}
//                     min={0}
//                     max={10}
//                     labelLeft="Mix Freely"
//                     labelRight="Keep Separate"
//                     onChange={(value) =>
//                       onConfigChange("sideSeparationPriority", value)
//                     }
//                   />

//                   <CustomSettingSlider
//                     label="RSVP Priority"
//                     value={config.rsvpPriority}
//                     min={0}
//                     max={10}
//                     labelLeft="Equal"
//                     labelRight="Confirmed First"
//                     onChange={(value) => onConfigChange("rsvpPriority", value)}
//                   />

//                   <CustomSettingSlider
//                     label="Food Preference Priority"
//                     value={config.foodPreferencePriority}
//                     min={0}
//                     max={10}
//                     labelLeft="Ignore"
//                     labelRight="Group"
//                     onChange={(value) =>
//                       onConfigChange("foodPreferencePriority", value)
//                     }
//                   />

//                   <CustomSettingSlider
//                     label="Attire Matching Priority"
//                     value={config.attireMatchingPriority}
//                     min={0}
//                     max={10}
//                     labelLeft="Ignore"
//                     labelRight="Match"
//                     onChange={(value) =>
//                       onConfigChange("attireMatchingPriority", value)
//                     }
//                   />
//                 </div>
//               </div>

//               {/* Toggle Options */}
//               <div>
//                 <h4 className="font-medium text-neutral-700 mb-4">
//                   Advanced Options
//                 </h4>
//                 <div className="space-y-3">
//                   <CustomSettingToggle
//                     label="Strict side separation (don't mix bride's and groom's sides)"
//                     checked={config.strictSideSeparation}
//                     onChange={(value) =>
//                       onConfigChange("strictSideSeparation", value)
//                     }
//                   />

//                   <CustomSettingToggle
//                     label="Allow splitting families when necessary"
//                     checked={config.allowSplittingFamilies}
//                     onChange={(value) =>
//                       onConfigChange("allowSplittingFamilies", value)
//                     }
//                   />

//                   <CustomSettingToggle
//                     label="Balance table sizes (distribute guests evenly)"
//                     checked={config.balanceTableSizes}
//                     onChange={(value) =>
//                       onConfigChange("balanceTableSizes", value)
//                     }
//                   />

//                   <CustomSettingToggle
//                     label="Strict table assignment (respect table type designations)"
//                     checked={config.strictTableAssignment}
//                     onChange={(value) =>
//                       onConfigChange("strictTableAssignment", value)
//                     }
//                   />

//                   <CustomSettingToggle
//                     label="Include empty tables in results"
//                     checked={config.includeEmptyTables}
//                     onChange={(value) =>
//                       onConfigChange("includeEmptyTables", value)
//                     }
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Bottom action buttons for Custom Config */}
//           <div className="flex justify-between mt-6">
//             <button
//               onClick={() => setShowCustomSettings(false)}
//               className="px-4 py-2 bg-neutral-100 text-neutral-700 font-medium rounded-lg border border-neutral-200 hover:bg-neutral-200 transition-colors flex items-center"
//             >
//               Back to Basic Settings
//             </button>

//             <button
//               onClick={onGenerateSeatingPlan}
//               className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors flex items-center"
//               disabled={loading}
//             >
//               {loading ? (
//                 <>
//                   <div className="animate-spin rounded-full h-4 w-4 border-2 border-t-transparent border-white mr-2" />
//                   Generating...
//                 </>
//               ) : (
//                 <>
//                   <RefreshCw size={18} className="mr-2" />
//                   Auto-Assign Guests
//                 </>
//               )}
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ConfigurationPanel;
import React, { useState, useEffect } from "react";
import {
  Edit,
  Table,
  Info,
  RefreshCw,
  Users,
  PlusCircle,
  Settings,
  LayoutGrid,
  AlertTriangle,
  Search,
  X,
  ChevronDown,
  ChevronUp,
  Minus,
  Plus,
} from "lucide-react";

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

function StrategyCard({ title, description, isSelected, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`text-left p-4 rounded-lg transition-colors border ${
        isSelected
          ? "bg-primary-50 dark:bg-primary-900/30 border-primary-200 dark:border-primary-600"
          : "bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-700"
      }`}
    >
      <h4
        className={`font-medium mb-1 ${
          isSelected
            ? "text-primary-600 dark:text-primary-400"
            : "text-neutral-700 dark:text-neutral-200"
        }`}
      >
        {title}
      </h4>
      <p className="text-sm text-neutral-500 dark:text-neutral-400">
        {description}
      </p>
    </button>
  );
}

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

function CustomSettingSlider({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  labelLeft = null,
  labelRight = null,
}) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <label className="text-sm text-neutral-600 dark:text-neutral-400">
          {label}
        </label>
        <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
          {value}
        </span>
      </div>

      {(labelLeft || labelRight) && (
        <div className="flex justify-between text-xs text-neutral-500 dark:text-neutral-500 mb-1">
          <span>{labelLeft}</span>
          <span>{labelRight}</span>
        </div>
      )}

      <input
        type="range"
        min={min}
        max={max}
        value={value || 0}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="w-full h-2 bg-neutral-200 dark:bg-neutral-700 rounded-full accent-primary-600"
      />
    </div>
  );
}

function CustomSettingToggle({ label, checked, onChange }) {
  return (
    <div className="flex items-center">
      <button
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
          checked ? "bg-primary-600" : "bg-neutral-300 dark:bg-neutral-600"
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            checked ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
      <label className="ml-3 text-sm text-neutral-600 dark:text-neutral-400">
        {label}
      </label>
    </div>
  );
}

const ConfigurationPanel = ({
  config,
  onConfigChange,
  tableTypes,
  toggleTableType,
  guestAnalysis,
  onGenerateSeatingPlan,
  loading,
  success,
  error,
  seatingStrategies
}) => {
  const [showCustomSettings, setShowCustomSettings] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [selectedStrategy, setSelectedStrategy] = useState(null);
  
  // Debugging to verify config updates
  useEffect(() => {
    console.log("Config updated:", config);
  }, [config]);

  // Handle strategy selection with batch updates
  const handleStrategyChange = (strategy) => {
    setSelectedStrategy(strategy);
    
    // If we have predefined strategies from the hierarchical algorithm
    if (seatingStrategies && seatingStrategies[strategy]) {
      // Use the predefined strategy configuration
      const strategyConfig = seatingStrategies[strategy].config;
      
      // Apply strategy settings but keep the strategy name for reference
      onConfigChange('batchUpdate', { 
        ...config, 
        ...strategyConfig,
        strategy 
      });
      
      console.log("Hierarchical strategy applied:", strategy, strategyConfig);
      return;
    }
    
    // Fallback to the original strategies if hierarchical ones aren't available
    // Create a new config object with the updates
    const newConfig = { ...config };

    switch (strategy) {
      case "balanced":
        // Equal weights for all factors
        newConfig.familyRelationshipWeight = 5;
        newConfig.sideRelationshipWeight = 5;
        newConfig.attireMatchingWeight = 5;
        newConfig.sideSeparationPriority = 5;
        newConfig.rsvpPriority = 5;
        newConfig.foodPreferencePriority = 5;
        newConfig.attireMatchingPriority = 5;
        newConfig.strictSideSeparation = false;
        newConfig.prioritizeKeepingFamiliesTogether = true;
        newConfig.allowSplittingFamilies = true;
        break;

      case "family":
        // Family-focused - prioritize keeping families together
        newConfig.familyRelationshipWeight = 10;
        newConfig.sideRelationshipWeight = 4;
        newConfig.attireMatchingWeight = 3;
        newConfig.sideSeparationPriority = 5;
        newConfig.prioritizeKeepingFamiliesTogether = true;
        newConfig.allowSplittingFamilies = false;
        break;

      case "side-separation":
        // Side separation - strictly separate bride's and groom's sides
        newConfig.sideRelationshipWeight = 9;
        newConfig.familyRelationshipWeight = 7;
        newConfig.attireMatchingWeight = 3;
        newConfig.sideSeparationPriority = 10;
        newConfig.strictSideSeparation = true;
        break;

      case "attire-matching":
        // Attire matching - prioritize seating people with matching attire together
        newConfig.attireMatchingWeight = 10;
        newConfig.attireMatchingPriority = 10;
        newConfig.familyRelationshipWeight = 5;
        newConfig.sideRelationshipWeight = 3;
        break;
        
      case "traditional":
        // Traditional Nigerian - respects traditional hierarchies
        newConfig.familyRelationshipWeight = 8;
        newConfig.sideRelationshipWeight = 7;
        newConfig.sideSeparationPriority = 8;
        newConfig.prioritizeKeepingFamiliesTogether = true;
        newConfig.strictSideSeparation = true;
        break;
        
      case "accessibility":
        // Accessibility focused
        newConfig.accessibilityTableCapacity = 8;
        newConfig.strictTableAssignment = true;
        newConfig.balanceTableSizes = false;
        newConfig.allowMixingAgeGroups = false;
        break;
    }

    // Apply all changes at once by passing the new config object to parent
    // This ensures parent component gets all changes in one update
    if (typeof onConfigChange === 'function') {
      onConfigChange('batchUpdate', { ...newConfig, strategy });
    }

    console.log("Strategy applied:", strategy, newConfig);
  };

  // Render strategy cards based on available strategies
  const renderStrategyCards = () => {
    // If we have hierarchical strategies, use those
    if (seatingStrategies && Object.keys(seatingStrategies).length > 0) {
      return Object.entries(seatingStrategies).map(([key, strategy]) => (
        <StrategyCard
          key={key}
          title={strategy.name}
          description={strategy.description}
          isSelected={selectedStrategy === key}
          onClick={() => handleStrategyChange(key)}
        />
      ));
    }
    
    // Otherwise, use the default strategies
    return (
      <>
        <StrategyCard
          title="Balanced"
          description="Equal importance to all factors"
          isSelected={selectedStrategy === "balanced"}
          onClick={() => handleStrategyChange("balanced")}
        />
        <StrategyCard
          title="Family Focused"
          description="Prioritize keeping families together"
          isSelected={selectedStrategy === "family"}
          onClick={() => handleStrategyChange("family")}
        />
        <StrategyCard
          title="Side Separation"
          description="Strictly separate bride's and groom's sides"
          isSelected={selectedStrategy === "side-separation"}
          onClick={() => handleStrategyChange("side-separation")}
        />
        <StrategyCard
          title="Attire Matching"
          description="Seat people with matching attire together"
          isSelected={selectedStrategy === "attire-matching"}
          onClick={() => handleStrategyChange("attire-matching")}
        />
        <StrategyCard
          title="Traditional Nigerian"
          description="Respects traditional Nigerian social hierarchies"
          isSelected={selectedStrategy === "traditional"}
          onClick={() => handleStrategyChange("traditional")}
        />
        <StrategyCard
          title="Accessibility Focused"
          description="Prioritizes accommodating guests with special needs"
          isSelected={selectedStrategy === "accessibility"}
          onClick={() => handleStrategyChange("accessibility")}
        />
      </>
    );
  };

  return (
    <div>
      {!showCustomSettings ? (
        // Basic configuration view
        <div>
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3 text-neutral-800">
              Seating Configuration
            </h3>
            <p className="text-neutral-500 mb-6">
              Configure settings before auto-assigning guests to tables
            </p>

            {/* Strategy Selection */}
            <div className="mb-6">
              <h4 className="text-md font-medium mb-3 text-neutral-600">
                Choose a Seating Strategy:
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {renderStrategyCards()}
              </div>
            </div>

            <div className="mb-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <div className="bg-primary-100 p-2 rounded-lg mr-3">
                    <Table size={20} className="text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Table Generator</h3>
                    <p className="text-sm text-neutral-500">
                      Configure and generate optimal tables
                    </p>
                  </div>
                </div>

                <button
                  className="text-sm text-primary-600 flex items-center"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                >
                  <Info size={16} className="mr-1" />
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
                      <div className="text-sm text-neutral-500">
                        Total Guests
                      </div>
                      <div className="text-xl font-semibold">
                        {guestAnalysis.totalGuests}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-neutral-500">
                        Main Guests
                      </div>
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
                      <div className="text-sm text-neutral-500">
                        With Disabilities
                      </div>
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
                    icon={
                      <div className="w-3 h-3 rounded-full bg-purple-500 mr-2" />
                    }
                    onClick={() => toggleTableType("VIP")}
                  />
                  <TableTypeButton
                    type="Accessibility"
                    isSelected={tableTypes.includes("Accessibility")}
                    icon={
                      <div className="w-3 h-3 rounded-full bg-blue-500 mr-2" />
                    }
                    onClick={() => toggleTableType("Accessibility")}
                  />
                  <TableTypeButton
                    type="Standard"
                    isSelected={tableTypes.includes("Standard")}
                    icon={
                      <div className="w-3 h-3 rounded-full bg-green-500 mr-2" />
                    }
                    onClick={() => toggleTableType("Standard")}
                  />
                  <TableTypeButton
                    type="Family"
                    isSelected={tableTypes.includes("Family")}
                    icon={
                      <div className="w-3 h-3 rounded-full bg-blue-500 mr-2" />
                    }
                    onClick={() => toggleTableType("Family")}
                  />
                  <TableTypeButton
                    type="Head"
                    isSelected={tableTypes.includes("Head")}
                    icon={
                      <div className="w-3 h-3 rounded-full bg-purple-500 mr-2" />
                    }
                    onClick={() => toggleTableType("Head")}
                  />
                  <TableTypeButton
                    type="Children"
                    isSelected={tableTypes.includes("Children")}
                    icon={
                      <div className="w-3 h-3 rounded-full bg-pink-500 mr-2" />
                    }
                    onClick={() => toggleTableType("Children")}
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
                      value={config.vipTableCapacity}
                      onIncrease={() =>
                        onConfigChange(
                          "vipTableCapacity",
                          config.vipTableCapacity + 1
                        )
                      }
                      onDecrease={() =>
                        onConfigChange(
                          "vipTableCapacity",
                          Math.max(1, config.vipTableCapacity - 1)
                        )
                      }
                    />
                  )}
                  {tableTypes.includes("Accessibility") && (
                    <CapacityControl
                      label="Accessibility Tables"
                      value={config.accessibilityTableCapacity}
                      onIncrease={() =>
                        onConfigChange(
                          "accessibilityTableCapacity",
                          config.accessibilityTableCapacity + 1
                        )
                      }
                      onDecrease={() =>
                        onConfigChange(
                          "accessibilityTableCapacity",
                          Math.max(1, config.accessibilityTableCapacity - 1)
                        )
                      }
                    />
                  )}
                  {tableTypes.includes("Standard") && (
                    <CapacityControl
                      label="Standard Tables"
                      value={config.standardTableCapacity}
                      onIncrease={() =>
                        onConfigChange(
                          "standardTableCapacity",
                          config.standardTableCapacity + 1
                        )
                      }
                      onDecrease={() =>
                        onConfigChange(
                          "standardTableCapacity",
                          Math.max(1, config.standardTableCapacity - 1)
                        )
                      }
                    />
                  )}
                  {tableTypes.includes("Family") && (
                    <CapacityControl
                      label="Family Tables"
                      value={config.standardTableCapacity || 8}
                      onIncrease={() =>
                        onConfigChange(
                          "standardTableCapacity",
                          (config.standardTableCapacity || 8) + 1
                        )
                      }
                      onDecrease={() =>
                        onConfigChange(
                          "standardTableCapacity",
                          Math.max(1, (config.standardTableCapacity || 8) - 1)
                        )
                      }
                    />
                  )}
                </div>
              </div>

              {/* Advanced options */}
              {showAdvanced && (
                <div className="mb-6 bg-neutral-50 p-4 rounded-lg">
                  <h4 className="text-sm font-medium mb-3">
                    Advanced Configuration
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <CapacityControl
                      label="Min Table Capacity"
                      value={config.minTableCapacity}
                      onIncrease={() =>
                        onConfigChange(
                          "minTableCapacity",
                          config.minTableCapacity + 1
                        )
                      }
                      onDecrease={() =>
                        onConfigChange(
                          "minTableCapacity",
                          Math.max(1, config.minTableCapacity - 1)
                        )
                      }
                    />
                    <CapacityControl
                      label="Max Table Capacity"
                      value={config.maxTableCapacity}
                      onIncrease={() =>
                        onConfigChange(
                          "maxTableCapacity",
                          config.maxTableCapacity + 1
                        )
                      }
                      onDecrease={() =>
                        onConfigChange(
                          "maxTableCapacity",
                          Math.max(
                            config.minTableCapacity,
                            config.maxTableCapacity - 1
                          )
                        )
                      }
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
                      value={config.capacityBuffer}
                      onChange={(e) =>
                        onConfigChange(
                          "capacityBuffer",
                          parseInt(e.target.value)
                        )
                      }
                      className="w-full h-2 bg-neutral-200 rounded-full accent-primary-600"
                    />
                    <div className="flex justify-between text-xs text-neutral-500 mt-1">
                      <span>0%</span>
                      <span>{config.capacityBuffer}%</span>
                      <span>30%</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center mb-4 gap-4">
            <CustomSettingToggle
              label="Prioritize keeping families together"
              checked={config.prioritizeKeepingFamiliesTogether}
              onChange={(value) =>
                onConfigChange("prioritizeKeepingFamiliesTogether", value)
              }
            />
            
            <CustomSettingToggle
              label="Strict side separation"
              checked={config.strictSideSeparation}
              onChange={(value) =>
                onConfigChange("strictSideSeparation", value)
              }
            />
          </div>

          {/* Bottom action buttons for Config tab */}
          <div className="flex justify-between mt-6">
            <button
              onClick={() => setShowCustomSettings(true)}
              className="px-4 py-2 bg-neutral-100 text-neutral-700 font-medium rounded-lg border border-neutral-200 hover:bg-neutral-200 transition-colors flex items-center"
            >
              <Edit size={16} className="mr-2" />
              Advanced Settings
            </button>
            <div className="flex justify-end">
              <button
                onClick={onGenerateSeatingPlan}
                className={`px-6 py-2.5 font-medium rounded-lg transition-colors flex items-center ${
                  success
                    ? "bg-green-600 hover:bg-green-700 text-white"
                    : "bg-primary-600 hover:bg-primary-700 text-white"
                }`}
                disabled={loading}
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
                    Auto-Assign Guests
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Error message */}
          {error && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg">
              <div className="flex">
                <svg
                  className="h-5 w-5 mr-2 flex-shrink-0 mt-0.5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
                <div>{error}</div>
              </div>
            </div>
          )}
        </div>
      ) : (
        // Custom settings view - algorithm-specific settings
        <div>
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3 text-neutral-800">
              Advanced Configuration Settings
            </h3>
            <p className="text-neutral-500 mb-6">
              Fine-tune your seating arrangement preferences
            </p>

            <div className="space-y-6">
              {/* Relationship Weights Section */}
              <div>
                <h4 className="font-medium text-neutral-700 mb-4">
                  Relationship Weights
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <CustomSettingSlider
                    label="Family Relationship Weight"
                    value={config.familyRelationshipWeight}
                    min={0}
                    max={10}
                    labelLeft="Low"
                    labelRight="High"
                    onChange={(value) =>
                      onConfigChange("familyRelationshipWeight", value)
                    }
                  />

                  <CustomSettingSlider
                    label="Side Relationship Weight"
                    value={config.sideRelationshipWeight}
                    min={0}
                    max={10}
                    labelLeft="Low"
                    labelRight="High"
                    onChange={(value) =>
                      onConfigChange("sideRelationshipWeight", value)
                    }
                  />

                  <CustomSettingSlider
                    label="Attire Matching Weight"
                    value={config.attireMatchingWeight}
                    min={0}
                    max={10}
                    labelLeft="Low"
                    labelRight="High"
                    onChange={(value) =>
                      onConfigChange("attireMatchingWeight", value)
                    }
                  />
                </div>
              </div>

              {/* Priority Factors Section */}
              <div>
                <h4 className="font-medium text-neutral-700 mb-4">
                  Priority Factors
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <CustomSettingSlider
                    label="Side Separation Priority"
                    value={config.sideSeparationPriority}
                    min={0}
                    max={10}
                    labelLeft="Mix Freely"
                    labelRight="Keep Separate"
                    onChange={(value) =>
                      onConfigChange("sideSeparationPriority", value)
                    }
                  />

                  <CustomSettingSlider
                    label="RSVP Priority"
                    value={config.rsvpPriority}
                    min={0}
                    max={10}
                    labelLeft="Equal"
                    labelRight="Confirmed First"
                    onChange={(value) => onConfigChange("rsvpPriority", value)}
                  />

                  <CustomSettingSlider
                    label="Food Preference Priority"
                    value={config.foodPreferencePriority}
                    min={0}
                    max={10}
                    labelLeft="Ignore"
                    labelRight="Group"
                    onChange={(value) =>
                      onConfigChange("foodPreferencePriority", value)
                    }
                  />

                  <CustomSettingSlider
                    label="Attire Matching Priority"
                    value={config.attireMatchingPriority}
                    min={0}
                    max={10}
                    labelLeft="Ignore"
                    labelRight="Match"
                    onChange={(value) =>
                      onConfigChange("attireMatchingPriority", value)
                    }
                  />
                </div>
              </div>

              {/* Toggle Options */}
              <div>
                <h4 className="font-medium text-neutral-700 mb-4">
                  Advanced Options
                </h4>
                <div className="space-y-3">
                  <CustomSettingToggle
                    label="Strict side separation (don't mix bride's and groom's sides)"
                    checked={config.strictSideSeparation}
                    onChange={(value) =>
                      onConfigChange("strictSideSeparation", value)
                    }
                  />

                  <CustomSettingToggle
                    label="Allow splitting families when necessary"
                    checked={config.allowSplittingFamilies}
                    onChange={(value) =>
                      onConfigChange("allowSplittingFamilies", value)
                    }
                  />

                  <CustomSettingToggle
                    label="Balance table sizes (distribute guests evenly)"
                    checked={config.balanceTableSizes}
                    onChange={(value) =>
                      onConfigChange("balanceTableSizes", value)
                    }
                  />

                  <CustomSettingToggle
                    label="Strict table assignment (respect table type designations)"
                    checked={config.strictTableAssignment}
                    onChange={(value) =>
                      onConfigChange("strictTableAssignment", value)
                    }
                  />

                  <CustomSettingToggle
                    label="Include empty tables in results"
                    checked={config.includeEmptyTables}
                    onChange={(value) =>
                      onConfigChange("includeEmptyTables", value)
                    }
                  />
                  
                  {/* Additional hierarchical algorithm options */}
                  <CustomSettingToggle
                    label="Create separate children's table"
                    checked={config.createChildrenTable || false}
                    onChange={(value) =>
                      onConfigChange("createChildrenTable", value)
                    }
                  />
                  
                  <CustomSettingToggle
                    label="Allow mixing age groups"
                    checked={config.allowMixingAgeGroups !== false}
                    onChange={(value) =>
                      onConfigChange("allowMixingAgeGroups", value)
                    }
                  />
                  
                  <CustomSettingToggle
                    label="Respect cultural hierarchy"
                    checked={config.respectCulturalHierarchy !== false}
                    onChange={(value) =>
                      onConfigChange("respectCulturalHierarchy", value)
                    }
                  />
                </div>
              </div>
              
              {/* Nigerian-specific settings */}
              <div>
                <h4 className="font-medium text-neutral-700 mb-4">
                  Nigerian Wedding Settings
                </h4>
                <div className="space-y-3">
                  <CustomSettingSlider
                    label="Sponsor Threshold (₦)"
                    value={config.sponsorThreshold || 200000}
                    min={50000}
                    max={500000}
                    labelLeft="50,000"
                    labelRight="500,000"
                    onChange={(value) =>
                      onConfigChange("sponsorThreshold", value)
                    }
                  />
                  
                  <CustomSettingToggle
                    label="Group guests by community/village affiliation"
                    checked={config.groupByCommunity || false}
                    onChange={(value) =>
                      onConfigChange("groupByCommunity", value)
                    }
                  />
                  
                  <CustomSettingToggle
                    label="Prioritize religious leaders at VIP tables"
                    checked={config.prioritizeReligiousLeaders !== false}
                    onChange={(value) =>
                      onConfigChange("prioritizeReligiousLeaders", value)
                    }
                  />
                  
                  <CustomSettingToggle
                    label="Prioritize community leaders at VIP tables"
                    checked={config.prioritizeCommunityLeaders !== false}
                    onChange={(value) =>
                      onConfigChange("prioritizeCommunityLeaders", value)
                    }
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom action buttons for Custom Config */}
          <div className="flex justify-between mt-6">
            <button
              onClick={() => setShowCustomSettings(false)}
              className="px-4 py-2 bg-neutral-100 text-neutral-700 font-medium rounded-lg border border-neutral-200 hover:bg-neutral-200 transition-colors flex items-center"
            >
              Back to Basic Settings
            </button>

            <button
              onClick={onGenerateSeatingPlan}
              className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors flex items-center"
              disabled={loading}
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-t-transparent border-white mr-2" />
                  Generating...
                </>
              ) : (
                <>
                  <RefreshCw size={18} className="mr-2" />
                  Auto-Assign Guests
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConfigurationPanel;