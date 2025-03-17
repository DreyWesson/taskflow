import React from "react";

function SideDistribution({ brideCount, groomCount, totalGuests }) {
  const groomPercentage = (groomCount / totalGuests) * 100;
  const bridePercentage = (brideCount / totalGuests) * 100;

  return (
    <div>
      <div className="text-sm text-gray-500 mb-3">Guest Distribution</div>
      <div className="flex items-center mb-2">
        <div className="w-full h-3 rounded-full overflow-hidden flex">
          <div 
            className="bg-blue-500 h-3"
            style={{ width: `${groomPercentage}%` }}
          ></div>
          <div 
            className="bg-pink-500 h-3"
            style={{ width: `${bridePercentage}%` }}
          ></div>
        </div>
      </div>
      <div className="flex justify-between">
        <span className="flex items-center">
          <span className="w-3 h-3 rounded-full bg-blue-500 mr-2"></span>
          <span className="text-sm font-medium">{groomCount} Groom Side</span>
        </span>
        <span className="flex items-center">
          <span className="text-sm font-medium">{brideCount} Bride Side</span>
          <span className="w-3 h-3 rounded-full bg-pink-500 ml-2"></span>
        </span>
      </div>
    </div>
  );
}

export default SideDistribution;