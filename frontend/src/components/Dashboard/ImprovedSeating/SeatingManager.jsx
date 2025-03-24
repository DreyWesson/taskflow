// // import React, { useState } from "react";
// // import useSeating from "../../../hooks/useSeating";
// // import ConfigurationPanel from "./ConfigurationPanel";
// // import TablesView from "./TablesView";
// // import GuestListView from "./GuestComponent/GuestListView";
// // import ValidationView from "./ValidationView";
// // import StatisticsPanel from "./StatisticsPanel";

// // function Seating({ initialGuests = [], initialTables = {} }) {
// //   // UI state
// //   const [searchTerm, setSearchTerm] = useState("");
// //   const [activeTab, setActiveTab] = useState("config"); // Start with config tab active

// //   // Use our custom hook for business logic
// //   const seatingContext = useSeating(initialGuests, initialTables);
// //   const { 
// //     validation, 
// //     loading, 
// //     assignmentComplete, 
// //     handleResetAssignments,
// //     handleAutoAssign
// //   } = seatingContext;

// //   // Handler to auto-assign and switch tabs
// //   const handleAssignAndSwitchTab = () => {
// //     handleAutoAssign();
// //     setActiveTab("tables"); // Switch to tables view after assignment
// //   };

// //   // Handler to reset assignments and switch tabs
// //   const handleResetAndSwitchTab = () => {
// //     handleResetAssignments();
// //     setActiveTab("config"); // Switch back to config tab
// //   };

// //   return (
// //     <div className="p-4 bg-white min-h-screen">
// //       {/* Header */}
// //       <div className="mb-4 flex justify-between items-center">
// //         <h2 className="text-xl font-bold">Wedding Seating Manager</h2>
// //         {assignmentComplete && (
// //           <button
// //             onClick={handleResetAndSwitchTab}
// //             className="px-4 py-2 bg-gray-100 text-gray-800 font-medium rounded border hover:bg-gray-200 transition-colors"
// //           >
// //             RESET ASSIGNMENTS
// //           </button>
// //         )}
// //       </div>

// //       {/* Assignment complete message */}
// //       {assignmentComplete && (
// //         <div className="mb-4 p-4 bg-green-50 border border-green-200 text-green-800 rounded flex items-center">
// //           <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
// //             <path
// //               fillRule="evenodd"
// //               d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
// //               clipRule="evenodd"
// //             />
// //           </svg>
// //           <div>
// //             <p className="font-medium">Assignment complete!</p>
// //             <p className="text-sm">
// //               All guests have been assigned to tables based on your settings.
// //             </p>
// //           </div>
// //         </div>
// //       )}

// //       {/* Tabs navigation */}
// //       <TabNavigation 
// //         activeTab={activeTab} 
// //         setActiveTab={setActiveTab} 
// //         seatingContext={seatingContext}
// //       />

// //       {/* Main content area */}
// //       <div className="mb-6">
// //         {activeTab === "config" && (
// //           <ConfigurationPanel 
// //             seatingContext={seatingContext}
// //             onAssign={handleAssignAndSwitchTab}
// //           />
// //         )}
        
// //         {activeTab === "tables" && (
// //           <TablesView 
// //             seatingContext={seatingContext}
// //             searchTerm={searchTerm}
// //             setSearchTerm={setSearchTerm}
// //           />
// //         )}
        
// //         {activeTab === "guests" && (
// //           <GuestListView 
// //             seatingContext={seatingContext}
// //           />
// //         )}
        
// //         {activeTab === "warnings" && (
// //           <ValidationView 
// //             validation={validation}
// //           />
// //         )}
// //       </div>

// //       {/* Statistics */}
// //       {assignmentComplete && (
// //         <StatisticsPanel seatingContext={seatingContext} />
// //       )}
// //     </div>
// //   );
// // }

// // function TabNavigation({ activeTab, setActiveTab, seatingContext }) {
// //   const { assignmentComplete, validation, tables } = seatingContext;
  
// //   return (
// //     <div className="border-b border-gray-200 mb-4">
// //       <nav className="-mb-px flex space-x-8">
// //         <TabButton 
// //           label="Configuration"
// //           tabId="config"
// //           activeTab={activeTab}
// //           onClick={() => setActiveTab("config")}
// //         />
        
// //         <TabButton 
// //           label="Tables"
// //           tabId="tables"
// //           activeTab={activeTab}
// //           onClick={() => setActiveTab("tables")}
// //           badge={assignmentComplete ? Object.keys(tables).length : null}
// //         />
        
// //         <TabButton 
// //           label="Guest List"
// //           tabId="guests"
// //           activeTab={activeTab}
// //           onClick={() => setActiveTab("guests")}
// //         />
        
// //         <TabButton 
// //           label="Validation"
// //           tabId="warnings"
// //           activeTab={activeTab}
// //           onClick={() => setActiveTab("warnings")}
// //           badge={validation && validation.warnings ? validation.warnings.length : null}
// //         />
// //       </nav>
// //     </div>
// //   );
// // }

// // function TabButton({ label, tabId, activeTab, onClick, badge = null }) {
// //   return (
// //     <button
// //       onClick={onClick}
// //       className={`${
// //         activeTab === tabId
// //           ? "border-blue-600 text-blue-600"
// //           : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
// //       } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
// //     >
// //       {label}
// //       {badge !== null && (
// //         <span className="ml-2 bg-gray-100 text-gray-800 px-2 py-0.5 rounded-full text-xs">
// //           {badge}
// //         </span>
// //       )}
// //     </button>
// //   );
// // }

// // export default Seating;





// import React, { useState, useEffect } from "react";
// import { PlusCircle, Settings, Users, LayoutGrid, AlertTriangle, Edit, Search, X } from 'lucide-react';
// import useSeating from "../../../hooks/useSeating";
// import ConfigurationPanel from "./ConfigurationPanel";
// import TablesView from "./TablesView";
// import GuestListView from "./GuestComponent/GuestListView";
// import ValidationView from "./ValidationView";
// import StatisticsPanel from "./StatisticsPanel";

// function Seating({ initialGuests = [], initialTables = {} }) {
//   // UI state
//   const [searchTerm, setSearchTerm] = useState("");
//   const [activeTab, setActiveTab] = useState("config"); // Start with config tab active
//   const [animateSuccess, setAnimateSuccess] = useState(false);
//   const [selectedStrategy, setSelectedStrategy] = useState("balanced");
//   const [showCustomSettings, setShowCustomSettings] = useState(false);

//   // Use our custom hook for business logic
//   const seatingContext = useSeating(initialGuests, initialTables);
//   const { 
//     validation, 
//     loading, 
//     assignmentComplete, 
//     handleResetAssignments,
//     handleAutoAssign,
//     guests,
//     tables,
//     applyPreset,
//     updateSetting,
//     settings
//   } = seatingContext;

//   // Initialize with the default strategy
//   useEffect(() => {
//     // Apply the initial strategy when component mounts
//     applyPreset(selectedStrategy);
//   }, []);

//   // Show animation when assignment completes
//   useEffect(() => {
//     if (assignmentComplete) {
//       setAnimateSuccess(true);
//       const timer = setTimeout(() => setAnimateSuccess(false), 1000);
//       return () => clearTimeout(timer);
//     }
//   }, [assignmentComplete]);

//   // Handler to change seating strategy
//   const handleStrategyChange = (strategy) => {
//     setSelectedStrategy(strategy);
//     applyPreset(strategy);
//   };

//   // Handler to auto-assign and switch tabs
//   const handleAssignAndSwitchTab = () => {
//     // Ensure the selected strategy is applied before running auto-assignment
//     applyPreset(selectedStrategy);
//     handleAutoAssign();
//     setActiveTab("tables"); // Switch to tables view after assignment
//   };

//   // Handler to reset assignments and switch tabs
//   const handleResetAndSwitchTab = () => {
//     handleResetAssignments();
//     setActiveTab("config"); // Switch back to config tab
//     setShowCustomSettings(false); // Reset to show strategy cards view
//   };

//   // Handler for custom settings changes
//   const handleCustomSettingChange = (category, name, value) => {
//     updateSetting(category, name, value);
//   };

//   return (
//     <div className="p-4 bg-white min-h-screen">
//       {/* Header */}
//       <div className="flex items-center mb-6">
//         <div className="bg-primary-100 dark:bg-primary-900 p-2 rounded-lg text-primary-600 dark:text-primary-400 mr-3">
//           <Users size={20} />
//         </div>
//         <div>
//           <h2 className="text-2xl font-bold text-neutral-800 dark:text-white">Wedding Seating Manager</h2>
//           <p className="text-neutral-500 dark:text-neutral-400 text-sm">Create the perfect seating arrangement for your special day</p>
//         </div>
//       </div>

//       {/* Search input for tables and guests views */}
//       {(activeTab === "tables" || activeTab === "guests") && (
//         <div className="mb-6">
//           <div className="relative w-full sm:w-64">
//             <input
//               type="text"
//               placeholder={`Search ${activeTab === "tables" ? "tables" : "guests"}...`}
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full pl-10 pr-4 py-2 border rounded-lg border-neutral-300 dark:border-neutral-700 focus:border-primary-600 dark:focus:border-primary-500 focus:outline-none bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 placeholder-neutral-400 dark:placeholder-neutral-500 transition-colors duration-normal"
//             />
//             <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 dark:text-neutral-500">
//               <Search size={16} />
//             </div>
//             {searchTerm && (
//               <button 
//                 onClick={() => setSearchTerm('')}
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
//         <div className={`mb-6 p-4 bg-green-50 border border-green-200 text-green-800 rounded-lg flex items-center ${animateSuccess ? 'animate-pulse' : ''}`}>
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
//               All guests have been successfully assigned to tables based on your settings.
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
//             badge={validation && validation.warnings ? validation.warnings.length : null}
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
//                 <h3 className="text-lg font-semibold mb-3 text-neutral-800 dark:text-white">Seating Configuration</h3>
//                 <p className="text-neutral-500 dark:text-neutral-400 mb-6">Configure settings before auto-assigning guests to tables</p>
                
//                 <h4 className="text-md font-medium mb-3 text-neutral-600 dark:text-neutral-300">Choose a Seating Strategy:</h4>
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
              
//               {/* Bottom action buttons for Config tab */}
//               <div className="flex justify-between mt-6">
//                 <button
//                   onClick={() => setShowCustomSettings(true)}
//                   className="px-4 py-2 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-medium rounded-lg border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors duration-normal flex items-center"
//                 >
//                   <Edit size={16} className="mr-2" />
//                   Custom Settings
//                 </button>
                
//                 <button
//                   onClick={handleAssignAndSwitchTab}
//                   className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors duration-normal flex items-center"
//                 >
//                   <PlusCircle size={18} className="mr-2" />
//                   Auto-Assign Guests
//                 </button>
//               </div>
//             </div>
//           )}
          
//           {activeTab === "config" && showCustomSettings && (
//             <div>
//               <div className="mb-6">
//                 <h3 className="text-lg font-semibold mb-3 text-neutral-800 dark:text-white">Custom Configuration Settings</h3>
//                 <p className="text-neutral-500 dark:text-neutral-400 mb-6">Fine-tune your seating arrangement preferences</p>
                
//                 {/* This would be custom settings UI that matches your design */}
//                 <div className="space-y-6">
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                     <div className="space-y-4">
//                       <h4 className="font-medium text-neutral-700 dark:text-neutral-300">Priority Settings</h4>
//                       <div className="space-y-3">
//                         <CustomSettingSlider 
//                           label="Family Priority" 
//                           value={settings.priorityWeights.familyGroup} 
//                           onChange={(value) => handleCustomSettingChange('priorityWeights', 'familyGroup', value)}
//                         />
//                         <CustomSettingSlider 
//                           label="VIP Priority" 
//                           value={settings.priorityWeights.hierarchy} 
//                           onChange={(value) => handleCustomSettingChange('priorityWeights', 'hierarchy', value)}
//                         />
//                         <CustomSettingSlider 
//                           label="Accessibility Priority" 
//                           value={settings.priorityWeights.disability} 
//                           onChange={(value) => handleCustomSettingChange('priorityWeights', 'disability', value)}
//                         />
//                         <CustomSettingSlider 
//                           label="Priority Seating" 
//                           value={settings.priorityWeights.prioritySeating} 
//                           onChange={(value) => handleCustomSettingChange('priorityWeights', 'prioritySeating', value)}
//                         />
//                       </div>
//                     </div>
                    
//                     <div className="space-y-4">
//                       <h4 className="font-medium text-neutral-700 dark:text-neutral-300">Additional Options</h4>
//                       <div className="space-y-3">
//                         <CustomSettingToggle
//                           label="Keep families together"
//                           checked={settings.keepFamiliesTogether}
//                           onChange={(value) => handleCustomSettingChange(null, 'keepFamiliesTogether', value)}
//                         />
//                         <CustomSettingToggle
//                           label="Balance table sizes"
//                           checked={settings.balanceTables}
//                           onChange={(value) => handleCustomSettingChange(null, 'balanceTables', value)}
//                         />
//                         <CustomSettingToggle
//                           label="Strict hierarchy separation"
//                           checked={settings.strictHierarchySeparation}
//                           onChange={(value) => handleCustomSettingChange(null, 'strictHierarchySeparation', value)}
//                         />
//                         <CustomSettingToggle
//                           label="Allow splitting families if needed"
//                           checked={settings.allowSplitFamilies}
//                           onChange={(value) => handleCustomSettingChange(null, 'allowSplitFamilies', value)}
//                         />
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
              
//               {/* Bottom action buttons for Custom Config */}
//               <div className="flex justify-between mt-6">
//                 <button
//                   onClick={() => setShowCustomSettings(false)}
//                   className="px-4 py-2 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-medium rounded-lg border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors duration-normal flex items-center"
//                 >
//                   Back to Strategies
//                 </button>
                
//                 <button
//                   onClick={handleAssignAndSwitchTab}
//                   className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors duration-normal flex items-center"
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
//             <ValidationView 
//               validation={validation}
//             />
//           )}
//         </div>
//       </div>

//       {/* Statistics */}
//       {assignmentComplete && (
//         <div className="bg-neutral-50 dark:bg-neutral-800 rounded-lg p-6 border border-neutral-200 dark:border-neutral-700">
//           <h3 className="text-lg font-semibold mb-4 text-neutral-800 dark:text-white flex items-center">
//             <svg className="w-5 h-5 mr-2 text-primary-600 dark:text-primary-400" fill="currentColor" viewBox="0 0 20 20">
//               <path fillRule="evenodd" d="M3 3a1 1 0 000 2h10a1 1 0 100-2H3zm0 4a1 1 0 000 2h6a1 1 0 100-2H3zm0 4a1 1 0 100 2h4a1 1 0 100-2H3z" clipRule="evenodd" />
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
//             className="px-4 py-2 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-medium rounded-lg border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors duration-normal flex items-center"
//           >
//             <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
//             </svg>
//             Reset Assignments
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

// function TabButton({ label, tabId, activeTab, onClick, badge = null, icon = null }) {
//   return (
//     <button
//       onClick={onClick}
//       className={`py-2.5 px-4 rounded-t-lg text-sm font-medium flex items-center transition-colors duration-normal ${
//         activeTab === tabId 
//           ? 'bg-primary-600 text-white border-b-2 border-primary-600' 
//           : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200 border-b-2 border-transparent'
//       }`}
//     >
//       {icon && <span className="mr-2">{icon}</span>}
//       {label}
//       {badge !== null && (
//         <span className={`ml-2 bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300 px-2 py-0.5 rounded-full text-xs`}>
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
//       className={`text-left p-4 rounded-lg transition-colors duration-normal border ${
//         isSelected
//           ? 'bg-primary-50 dark:bg-primary-900/30 border-primary-200 dark:border-primary-600'
//           : 'bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-700'
//       }`}
//     >
//       <h4 className={`font-medium mb-1 ${isSelected ? 'text-primary-600 dark:text-primary-400' : 'text-neutral-700 dark:text-neutral-200'}`}>{title}</h4>
//       <p className="text-sm text-neutral-500 dark:text-neutral-400">{description}</p>
//     </button>
//   );
// }

// function CustomSettingSlider({ label, value, onChange }) {
//   return (
//     <div>
//       <div className="flex justify-between mb-1">
//         <label className="text-sm text-neutral-600 dark:text-neutral-400">{label}</label>
//         <span className="text-sm font-medium text-primary-600 dark:text-primary-400">{value}%</span>
//       </div>
//       <input 
//         type="range" 
//         min="0" 
//         max="100" 
//         value={value} 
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
//         className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${checked ? 'bg-primary-600' : 'bg-neutral-300 dark:bg-neutral-600'}`}
//       >
//         <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
//       </button>
//       <label className="ml-3 text-sm text-neutral-600 dark:text-neutral-400">{label}</label>
//     </div>
//   );
// }

// export default Seating;
import React, { useState, useEffect } from "react";
import { PlusCircle, Settings, Users, LayoutGrid, AlertTriangle, Edit, Search, X, ChevronDown, ChevronUp } from 'lucide-react';
import useSeating from "../../../hooks/useSeating";
import TablesView from "./TablesView";
import GuestListView from "./GuestComponent/GuestListView";
import ValidationView from "./ValidationView";
import StatisticsPanel from "./StatisticsPanel";

function Seating({ initialGuests = [], initialTables = {} }) {
  // UI state
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("config"); // Start with config tab active
  const [animateSuccess, setAnimateSuccess] = useState(false);
  const [selectedStrategy, setSelectedStrategy] = useState("balanced");
  const [showCustomSettings, setShowCustomSettings] = useState(false);
  const [showAdvancedOptions, setShowAdvancedOptions] = useState(false);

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
    settings
  } = seatingContext;

  // Initialize with the default strategy
  useEffect(() => {
    // Apply the initial strategy when component mounts
    applyPreset(selectedStrategy);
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
    applyPreset(selectedStrategy);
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

  return (
    <div className="p-4 bg-white min-h-screen">
      {/* Header */}
      <div className="flex items-center mb-6">
        <div className="bg-primary-100 dark:bg-primary-900 p-2 rounded-lg text-primary-600 dark:text-primary-400 mr-3">
          <Users size={20} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-neutral-800 dark:text-white">Wedding Seating Manager</h2>
          <p className="text-neutral-500 dark:text-neutral-400 text-sm">Create the perfect seating arrangement for your special day</p>
        </div>
      </div>

      {/* Search input for tables and guests views */}
      {(activeTab === "tables" || activeTab === "guests") && (
        <div className="mb-6">
          <div className="relative w-full sm:w-64">
            <input
              type="text"
              placeholder={`Search ${activeTab === "tables" ? "tables" : "guests"}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg border-neutral-300 dark:border-neutral-700 focus:border-primary-600 dark:focus:border-primary-500 focus:outline-none bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 placeholder-neutral-400 dark:placeholder-neutral-500 transition-colors"
            />
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 dark:text-neutral-500">
              <Search size={16} />
            </div>
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:text-neutral-500 dark:hover:text-neutral-300"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Assignment complete message */}
      {assignmentComplete && (
        <div className={`mb-6 p-4 bg-green-50 border border-green-200 text-green-800 rounded-lg flex items-center ${animateSuccess ? 'animate-pulse' : ''}`}>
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
              All guests have been successfully assigned to tables based on your settings.
            </p>
          </div>
        </div>
      )}

      {/* Tabs navigation */}
      <div className="mb-6">
        <div className="flex space-x-2 border-b border-neutral-200 dark:border-neutral-700">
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
            badge={assignmentComplete ? Object.keys(tables).length : null}
          />
          
          <TabButton 
            label="Guest List"
            icon={<Users size={16} />}
            tabId="guests"
            activeTab={activeTab}
            onClick={() => setActiveTab("guests")}
            badge={guests ? guests.length : null}
          />
          
          <TabButton 
            label="Validation"
            icon={<AlertTriangle size={16} />}
            tabId="warnings"
            activeTab={activeTab}
            onClick={() => setActiveTab("warnings")}
            badge={validation && validation.warnings ? validation.warnings.length : null}
          />
        </div>
      </div>

      {/* Main content area */}
      <div className="mb-6 bg-white dark:bg-neutral-900 rounded-lg border border-neutral-200 dark:border-neutral-800 overflow-hidden relative">
        {loading && (
          <div className="absolute inset-0 bg-white/80 dark:bg-neutral-900/80 flex items-center justify-center z-10">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-500 border-t-transparent"></div>
          </div>
        )}
        
        <div className="p-6">
          {activeTab === "config" && !showCustomSettings && (
            <div>
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3 text-neutral-800 dark:text-white">Seating Configuration</h3>
                <p className="text-neutral-500 dark:text-neutral-400 mb-6">Configure settings before auto-assigning guests to tables</p>
                
                <h4 className="text-md font-medium mb-3 text-neutral-600 dark:text-neutral-300">Choose a Seating Strategy:</h4>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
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
                    title="Hierarchy Focused"
                    description="VIPs get special treatment"
                    isSelected={selectedStrategy === "hierarchy"}
                    onClick={() => handleStrategyChange("hierarchy")}
                  />
                  <StrategyCard
                    title="Accessibility Focused"
                    description="Prioritize special needs"
                    isSelected={selectedStrategy === "accessibility"}
                    onClick={() => handleStrategyChange("accessibility")}
                  />
                </div>
              </div>
              
              <div className="flex items-center mb-4">
                <CustomSettingToggle
                  label="Prioritize keeping families together"
                  checked={settings.keepFamiliesTogether}
                  onChange={(value) => handleCustomSettingChange(null, 'keepFamiliesTogether', value)}
                />
              </div>
              
              {/* Bottom action buttons for Config tab */}
              <div className="flex justify-between mt-6">
                <button
                  onClick={() => setShowCustomSettings(true)}
                  className="px-4 py-2 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-medium rounded-lg border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors flex items-center"
                >
                  <Edit size={16} className="mr-2" />
                  Custom Settings
                </button>
                
                <button
                  onClick={handleAssignAndSwitchTab}
                  className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors flex items-center"
                >
                  <PlusCircle size={18} className="mr-2" />
                  Auto-Assign Guests
                </button>
              </div>
            </div>
          )}
          
          {activeTab === "config" && showCustomSettings && (
            <div>
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3 text-neutral-800 dark:text-white">Custom Configuration Settings</h3>
                <p className="text-neutral-500 dark:text-neutral-400 mb-6">Fine-tune your seating arrangement preferences</p>
                
                <div className="space-y-6">
                  {/* Seating Priorities Section */}
                  <div>
                    <h4 className="font-medium text-neutral-700 dark:text-neutral-300 mb-4">Seating Priorities</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Left Column - Main Priority Weights */}
                      <div className="space-y-3">
                        <CustomSettingSlider 
                          label="Family Group"
                          value={settings.priorityWeights.familyGroup || 0}
                          min={0}
                          max={10}
                          labelLeft="Not Important"
                          labelRight="Very Important"
                          onChange={(value) => handleCustomSettingChange('priorityWeights', 'familyGroup', value)}
                        />
                        
                        <CustomSettingSlider 
                          label="Hierarchy (VIP Status)"
                          value={settings.priorityWeights.hierarchy || 0}
                          min={0}
                          max={10}
                          labelLeft="Not Important"
                          labelRight="Very Important"
                          onChange={(value) => handleCustomSettingChange('priorityWeights', 'hierarchy', value)}
                        />
                        
                        <CustomSettingSlider 
                          label="Side (Bride/Groom)"
                          value={settings.priorityWeights.side || 0}
                          min={0}
                          max={10}
                          labelLeft="Mix Freely"
                          labelRight="Keep Separate"
                          onChange={(value) => handleCustomSettingChange('priorityWeights', 'side', value)}
                        />
                      </div>
                      
                      {/* Right Column - Special Needs & Preferences */}
                      <div className="space-y-3">
                        <CustomSettingSlider 
                          label="Disability Accommodation"
                          value={settings.priorityWeights.disability || 0}
                          min={0}
                          max={10}
                          labelLeft="Optional"
                          labelRight="Mandatory"
                          onChange={(value) => handleCustomSettingChange('priorityWeights', 'disability', value)}
                        />
                        
                        <CustomSettingSlider 
                          label="Priority Seating"
                          value={settings.priorityWeights.prioritySeating || 0}
                          min={0}
                          max={10}
                          labelLeft="Ignore"
                          labelRight="Respect"
                          onChange={(value) => handleCustomSettingChange('priorityWeights', 'prioritySeating', value)}
                        />
                        
                        <CustomSettingSlider 
                          label="RSVP Status"
                          value={settings.priorityWeights.rsvpStatus || 0}
                          min={0}
                          max={10}
                          labelLeft="Equal"
                          labelRight="Confirmed First"
                          onChange={(value) => handleCustomSettingChange('priorityWeights', 'rsvpStatus', value)}
                        />
                      </div>
                    </div>
                  </div>
                  
                  {/* Preference Matching Section */}
                  <div>
                    <h4 className="font-medium text-neutral-700 dark:text-neutral-300 mb-4">Preference Matching</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <CustomSettingSlider 
                        label="Food Choice"
                        value={settings.priorityWeights.foodChoice || 0}
                        min={0}
                        max={10}
                        labelLeft="Ignore"
                        labelRight="Group"
                        onChange={(value) => handleCustomSettingChange('priorityWeights', 'foodChoice', value)}
                      />
                      
                      <CustomSettingSlider 
                        label="Attire"
                        value={settings.priorityWeights.attire || 0}
                        min={0}
                        max={10}
                        labelLeft="Ignore"
                        labelRight="Match"
                        onChange={(value) => handleCustomSettingChange('priorityWeights', 'attire', value)}
                      />
                      
                      <CustomSettingSlider 
                        label="Table Preference" 
                        value={settings.priorityWeights.tablePreference || 0}
                        min={0}
                        max={10}
                        labelLeft="Ignore"
                        labelRight="Honor"
                        onChange={(value) => handleCustomSettingChange('priorityWeights', 'tablePreference', value)}
                      />
                    </div>
                  </div>
                  
                  {/* Advanced Options Section */}
                  <div>
                    <div 
                      className="flex items-center justify-between cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-800 p-2 rounded-lg transition-colors mb-2"
                      onClick={() => setShowAdvancedOptions(!showAdvancedOptions)}
                    >
                      <h4 className="font-medium text-neutral-700 dark:text-neutral-300">Advanced Options</h4>
                      {showAdvancedOptions ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </div>
                    
                    {showAdvancedOptions && (
                      <div className="space-y-3 mt-3 pl-2">
                        <CustomSettingToggle
                          label="Strict hierarchy separation (don't mix VIPs with general guests)"
                          checked={settings.strictHierarchySeparation}
                          onChange={(value) => handleCustomSettingChange(null, 'strictHierarchySeparation', value)}
                        />
                        
                        <CustomSettingToggle
                          label="Allow splitting families when necessary"
                          checked={settings.allowSplitFamilies}
                          onChange={(value) => handleCustomSettingChange(null, 'allowSplitFamilies', value)}
                        />
                        
                        <CustomSettingToggle
                          label="Balance table sizes (distribute guests evenly)"
                          checked={settings.balanceTables}
                          onChange={(value) => handleCustomSettingChange(null, 'balanceTables', value)}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Bottom action buttons for Custom Config */}
              <div className="flex justify-between mt-6">
                <button
                  onClick={() => setShowCustomSettings(false)}
                  className="px-4 py-2 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-medium rounded-lg border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors flex items-center"
                >
                  Back to Strategies
                </button>
                
                <button
                  onClick={handleAssignAndSwitchTab}
                  className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors flex items-center"
                >
                  <PlusCircle size={18} className="mr-2" />
                  Auto-Assign Guests
                </button>
              </div>
            </div>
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
            <ValidationView 
              validation={validation}
            />
          )}
        </div>
      </div>

      {/* Statistics */}
      {assignmentComplete && (
        <div className="bg-neutral-50 dark:bg-neutral-800 rounded-lg p-6 border border-neutral-200 dark:border-neutral-700">
          <h3 className="text-lg font-semibold mb-4 text-neutral-800 dark:text-white flex items-center">
            <svg className="w-5 h-5 mr-2 text-primary-600 dark:text-primary-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 3a1 1 0 000 2h10a1 1 0 100-2H3zm0 4a1 1 0 000 2h6a1 1 0 100-2H3zm0 4a1 1 0 100 2h4a1 1 0 100-2H3z" clipRule="evenodd" />
            </svg>
            Seating Statistics
          </h3>
          <StatisticsPanel seatingContext={seatingContext} />
        </div>
      )}

      {/* Reset button - only shown when assignment is complete */}
      {assignmentComplete && (
        <div className="flex justify-end mt-4">
          <button
            onClick={handleResetAndSwitchTab}
            className="px-4 py-2 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-medium rounded-lg border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors flex items-center"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Reset Assignments
          </button>
        </div>
      )}
    </div>
  );
}

function TabButton({ label, tabId, activeTab, onClick, badge = null, icon = null }) {
  return (
    <button
      onClick={onClick}
      className={`py-2.5 px-4 rounded-t-lg text-sm font-medium flex items-center transition-colors ${
        activeTab === tabId 
          ? 'bg-primary-600 text-white border-b-2 border-primary-600' 
          : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200 border-b-2 border-transparent'
      }`}
    >
      {icon && <span className="mr-2">{icon}</span>}
      {label}
      {badge !== null && (
        <span className={`ml-2 bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300 px-2 py-0.5 rounded-full text-xs`}>
          {badge}
        </span>
      )}
    </button>
  );
}

function StrategyCard({ title, description, isSelected, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`text-left p-4 rounded-lg transition-colors border ${
        isSelected
          ? 'bg-primary-50 dark:bg-primary-900/30 border-primary-200 dark:border-primary-600'
          : 'bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-700'
      }`}
    >
      <h4 className={`font-medium mb-1 ${isSelected ? 'text-primary-600 dark:text-primary-400' : 'text-neutral-700 dark:text-neutral-200'}`}>{title}</h4>
      <p className="text-sm text-neutral-500 dark:text-neutral-400">{description}</p>
    </button>
  );
}

function CustomSettingSlider({ label, value, onChange, min = 0, max = 100, labelLeft = null, labelRight = null }) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <label className="text-sm text-neutral-600 dark:text-neutral-400">{label}</label>
        <span className="text-sm font-medium text-primary-600 dark:text-primary-400">{value}</span>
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
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${checked ? 'bg-primary-600' : 'bg-neutral-300 dark:bg-neutral-600'}`}
      >
        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
      </button>
      <label className="ml-3 text-sm text-neutral-600 dark:text-neutral-400">{label}</label>
    </div>
  );
}

export default Seating;