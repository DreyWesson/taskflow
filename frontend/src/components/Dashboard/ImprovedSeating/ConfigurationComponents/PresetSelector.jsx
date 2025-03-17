import React from "react";

function PresetSelector({ currentPreset, applyPreset, resetSettings }) {
  return (
    <div className="mb-4">
      <h4 className="font-medium mb-2">Preset Configurations</h4>
      <div className="flex flex-wrap gap-2">
        <PresetButton
          label="Balanced"
          isActive={currentPreset === "balanced"}
          onClick={() => applyPreset("balanced")}
        />
        <PresetButton
          label="Family Focused"
          isActive={currentPreset === "familyFocused"}
          onClick={() => applyPreset("familyFocused")}
        />
        <PresetButton
          label="Hierarchy Focused"
          isActive={currentPreset === "hierarchyFocused"}
          onClick={() => applyPreset("hierarchyFocused")}
        />
        <PresetButton
          label="Accessibility Focused"
          isActive={currentPreset === "accessibilityFocused"}
          onClick={() => applyPreset("accessibilityFocused")}
        />
        <button
          onClick={resetSettings}
          className="px-3 py-1 text-sm bg-white border rounded hover:bg-gray-50 ml-auto"
        >
          Custom Settings
        </button>
      </div>
    </div>
  );
}

function PresetButton({ label, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1 text-sm rounded border ${
        isActive
          ? "bg-gray-100 border-gray-300 font-medium"
          : "bg-white hover:bg-gray-50"
      }`}
    >
      {label}
    </button>
  );
}

export default PresetSelector;