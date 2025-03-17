import React from "react";

function PrioritySlider({ 
  label, 
  value, 
  onChange, 
  min = 0, 
  max = 15, 
  leftLabel = "Low", 
  rightLabel = "High" 
}) {
  return (
    <div>
      <label className="flex justify-between">
        <span className="block text-sm">{label}</span>
        <span className="text-sm font-medium">{value}</span>
      </label>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="w-full"
      />
      <div className="flex justify-between text-xs text-gray-500">
        <span>{leftLabel}</span>
        <span>{rightLabel}</span>
      </div>
    </div>
  );
}

export default PrioritySlider;