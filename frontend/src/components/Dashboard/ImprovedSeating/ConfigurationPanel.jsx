// import React, { useState } from "react";
// import PresetSelector from "./ConfigurationComponents/PresetSelector";
// import PrioritySlider from "./ConfigurationComponents/PrioritySlider";
// import AdvancedOptions from "./ConfigurationComponents/AdvancedOptions";

// function ConfigurationPanel({ seatingContext, onAssign }) {
//   const [advancedVisible, setAdvancedVisible] = useState(false);
  
//   const { 
//     settings, 
//     currentPreset,
//     updateSetting, 
//     applyPreset, 
//     resetSettings,
//     loading
//   } = seatingContext;

//   return (
//     <div className="mb-6 p-4 bg-white rounded shadow">
//       <div className="mb-4 border-b pb-2">
//         <h3 className="text-lg font-medium">Seating Configuration</h3>
//         <p className="text-sm text-gray-500">
//           Configure settings before auto-assigning guests to tables
//         </p>
//       </div>

//       {/* Presets at the top for better visibility */}
//       <PresetSelector 
//         currentPreset={currentPreset}
//         applyPreset={applyPreset}
//         resetSettings={resetSettings}
//       />

//       <div className="mb-4">
//         <label className="flex items-center gap-2 cursor-pointer">
//           <input
//             type="checkbox"
//             checked={settings.keepFamiliesTogether}
//             onChange={(e) =>
//               updateSetting(null, "keepFamiliesTogether", e.target.checked)
//             }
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
//             <PrioritySlider
//               label="Family Group"
//               value={settings.priorityWeights.familyGroup || 0}
//               onChange={(value) => updateSetting("priorityWeights", "familyGroup", value)}
//               min={0}
//               max={15}
//               leftLabel="Not Important"
//               rightLabel="Very Important"
//             />

//             <PrioritySlider
//               label="Hierarchy (VIP Status)"
//               value={settings.priorityWeights.hierarchy}
//               onChange={(value) => updateSetting("priorityWeights", "hierarchy", value)}
//               min={0}
//               max={15}
//               leftLabel="Not Important"
//               rightLabel="Very Important"
//             />

//             <PrioritySlider
//               label="Side (Bride/Groom)"
//               value={settings.priorityWeights.side}
//               onChange={(value) => updateSetting("priorityWeights", "side", value)}
//               min={0}
//               max={15}
//               leftLabel="Mix Freely"
//               rightLabel="Keep Separate"
//             />
//           </div>
//         </div>

//         {/* Second column - Special Needs */}
//         <div>
//           <h4 className="font-medium mb-2">Special Needs & Preferences</h4>
//           <div className="space-y-4">
//             <PrioritySlider
//               label="Disability Accommodation"
//               value={settings.priorityWeights.disability}
//               onChange={(value) => updateSetting("priorityWeights", "disability", value)}
//               min={0}
//               max={15}
//               leftLabel="Optional"
//               rightLabel="Mandatory"
//             />

//             <PrioritySlider
//               label="Priority Seating"
//               value={settings.priorityWeights.prioritySeating}
//               onChange={(value) => updateSetting("priorityWeights", "prioritySeating", value)}
//               min={0}
//               max={15}
//               leftLabel="Ignore"
//               rightLabel="Respect"
//             />

//             <PrioritySlider
//               label="RSVP Status"
//               value={settings.priorityWeights.rsvpStatus}
//               onChange={(value) => updateSetting("priorityWeights", "rsvpStatus", value)}
//               min={0}
//               max={15}
//               leftLabel="Equal"
//               rightLabel="Confirmed First"
//             />
//           </div>
//         </div>
//       </div>

//       {/* Third row - Preference Matching */}
//       <div className="mt-6">
//         <h4 className="font-medium mb-2">Preference Matching</h4>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           <PrioritySlider
//             label="Food Choice"
//             value={settings.priorityWeights.foodChoice}
//             onChange={(value) => updateSetting("priorityWeights", "foodChoice", value)}
//             min={0}
//             max={10}
//             leftLabel="Ignore"
//             rightLabel="Group"
//           />

//           <PrioritySlider
//             label="Attire"
//             value={settings.priorityWeights.attire}
//             onChange={(value) => updateSetting("priorityWeights", "attire", value)}
//             min={0}
//             max={10}
//             leftLabel="Mix"
//             rightLabel="Match"
//           />

//           <PrioritySlider
//             label="Table Preference"
//             value={settings.priorityWeights.tablePreference || 0}
//             onChange={(value) => updateSetting("priorityWeights", "tablePreference", value)}
//             min={0}
//             max={10}
//             leftLabel="Ignore"
//             rightLabel="Honor"
//           />
//         </div>
//       </div>

//       {/* Advanced Options */}
//       <AdvancedOptions 
//         settings={settings}
//         updateSetting={updateSetting}
//         advancedVisible={advancedVisible}
//         setAdvancedVisible={setAdvancedVisible}
//       />

//       {/* Action button for this view */}
//       <div className="mt-6 flex justify-center">
//         <button
//           onClick={onAssign}
//           disabled={loading}
//           className="px-8 py-3 bg-red-600 text-white font-medium rounded hover:bg-red-700 transition-colors disabled:bg-red-400"
//         >
//           {loading
//             ? "Assigning Guests..."
//             : "Auto-Assign Guests with These Settings"}
//         </button>
//       </div>
//     </div>
//   );
// }

// export default ConfigurationPanel;

import React, { useState } from "react";
import PresetSelector from "./ConfigurationComponents/PresetSelector";
import PrioritySlider from "./ConfigurationComponents/PrioritySlider";
import AdvancedOptions from "./ConfigurationComponents/AdvancedOptions";

function ConfigurationPanel({ seatingContext, onAssign }) {
  const [advancedVisible, setAdvancedVisible] = useState(false);
  const [showCustomSettings, setShowCustomSettings] = useState(false);
  
  const { 
    settings, 
    currentPreset,
    updateSetting, 
    applyPreset, 
    resetSettings,
    loading
  } = seatingContext;

  // Handle showing custom settings
  const handleShowCustomSettings = () => {
    resetSettings();
    setShowCustomSettings(true);
  };

  return (
    <div className="mb-6 p-4 bg-white rounded shadow">
      <div className="mb-4 border-b pb-2">
        <h3 className="text-lg font-medium">Seating Configuration</h3>
        <p className="text-sm text-gray-500">
          Configure settings before auto-assigning guests to tables
        </p>
      </div>

      {/* Presets at the top for better visibility */}
      <PresetSelector 
        currentPreset={currentPreset}
        applyPreset={applyPreset}
        onCustomSettings={handleShowCustomSettings}
      />

      {/* Only show detailed settings if custom settings is clicked */}
      {showCustomSettings && (
        <>
          <div className="mb-4 mt-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.keepFamiliesTogether}
                onChange={(e) =>
                  updateSetting(null, "keepFamiliesTogether", e.target.checked)
                }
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
                <PrioritySlider
                  label="Family Group"
                  value={settings.priorityWeights.familyGroup || 0}
                  onChange={(value) => updateSetting("priorityWeights", "familyGroup", value)}
                  min={0}
                  max={15}
                  leftLabel="Not Important"
                  rightLabel="Very Important"
                />

                <PrioritySlider
                  label="Hierarchy (VIP Status)"
                  value={settings.priorityWeights.hierarchy}
                  onChange={(value) => updateSetting("priorityWeights", "hierarchy", value)}
                  min={0}
                  max={15}
                  leftLabel="Not Important"
                  rightLabel="Very Important"
                />

                <PrioritySlider
                  label="Side (Bride/Groom)"
                  value={settings.priorityWeights.side}
                  onChange={(value) => updateSetting("priorityWeights", "side", value)}
                  min={0}
                  max={15}
                  leftLabel="Mix Freely"
                  rightLabel="Keep Separate"
                />
              </div>
            </div>

            {/* Second column - Special Needs */}
            <div>
              <h4 className="font-medium mb-2">Special Needs & Preferences</h4>
              <div className="space-y-4">
                <PrioritySlider
                  label="Disability Accommodation"
                  value={settings.priorityWeights.disability}
                  onChange={(value) => updateSetting("priorityWeights", "disability", value)}
                  min={0}
                  max={15}
                  leftLabel="Optional"
                  rightLabel="Mandatory"
                />

                <PrioritySlider
                  label="Priority Seating"
                  value={settings.priorityWeights.prioritySeating}
                  onChange={(value) => updateSetting("priorityWeights", "prioritySeating", value)}
                  min={0}
                  max={15}
                  leftLabel="Ignore"
                  rightLabel="Respect"
                />

                <PrioritySlider
                  label="RSVP Status"
                  value={settings.priorityWeights.rsvpStatus}
                  onChange={(value) => updateSetting("priorityWeights", "rsvpStatus", value)}
                  min={0}
                  max={15}
                  leftLabel="Equal"
                  rightLabel="Confirmed First"
                />
              </div>
            </div>
          </div>

          {/* Third row - Preference Matching */}
          <div className="mt-6">
            <h4 className="font-medium mb-2">Preference Matching</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <PrioritySlider
                label="Food Choice"
                value={settings.priorityWeights.foodChoice}
                onChange={(value) => updateSetting("priorityWeights", "foodChoice", value)}
                min={0}
                max={10}
                leftLabel="Ignore"
                rightLabel="Group"
              />

              <PrioritySlider
                label="Attire"
                value={settings.priorityWeights.attire}
                onChange={(value) => updateSetting("priorityWeights", "attire", value)}
                min={0}
                max={10}
                leftLabel="Mix"
                rightLabel="Match"
              />

              <PrioritySlider
                label="Table Preference"
                value={settings.priorityWeights.tablePreference || 0}
                onChange={(value) => updateSetting("priorityWeights", "tablePreference", value)}
                min={0}
                max={10}
                leftLabel="Ignore"
                rightLabel="Honor"
              />
            </div>
          </div>

          {/* Advanced Options */}
          <AdvancedOptions 
            settings={settings}
            updateSetting={updateSetting}
            advancedVisible={advancedVisible}
            setAdvancedVisible={setAdvancedVisible}
          />
        </>
      )}

      {/* Action button for this view */}
      <div className="mt-6 flex justify-center">
        <button
          onClick={onAssign}
          disabled={loading}
          className="px-8 py-3 bg-red-600 text-white font-medium rounded hover:bg-red-700 transition-colors disabled:bg-red-400"
        >
          {loading
            ? "Assigning Guests..."
            : "Auto-Assign Guests with These Settings"}
        </button>
      </div>
    </div>
  );
}

export default ConfigurationPanel;