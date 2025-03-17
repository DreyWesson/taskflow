import React from "react";

function UtilizationRing({ utilization }) {
  const circleSize = 120;
  const strokeWidth = 10;
  const radius = (circleSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (utilization / 100) * circumference;

  return (
    <div className="relative" style={{ width: circleSize, height: circleSize }}>
      <svg className="w-full h-full transform -rotate-90">
        <circle 
          cx={circleSize/2} 
          cy={circleSize/2} 
          r={radius}
          fill="transparent"
          stroke="#e5e7eb"
          strokeWidth={strokeWidth}
        />
        <circle 
          cx={circleSize/2} 
          cy={circleSize/2} 
          r={radius}
          fill="transparent"
          stroke="#22c55e"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-gray-800">{utilization}%</span>
        <span className="text-sm text-gray-500">Utilization</span>
      </div>
    </div>
  );
}

export default UtilizationRing;