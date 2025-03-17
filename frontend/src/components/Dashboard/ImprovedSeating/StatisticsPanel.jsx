import React from "react";
import UtilizationRing from "./StatisticsComponents/UtilizationRing";
import StatsGrid from "./StatisticsComponents/StatsGrid";
import SideDistribution from "./StatisticsComponents/SideDistribution";

function StatisticsPanel({ seatingContext }) {
  const { calculateStatistics, tables } = seatingContext;
  const stats = calculateStatistics();
  
  return (
    <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-100 max-w-xl">
      <h3 className="text-xl text-gray-800 font-medium mb-6">Assignment Statistics</h3>
      
      <div className="grid grid-cols-2 gap-8 mb-8">
        {/* Left column - Utilization ring */}
        <div className="flex items-center justify-center">
          <UtilizationRing utilization={stats.utilization} />
        </div>
        
        {/* Right column - Stats */}
        <StatsGrid 
          totalGuests={stats.totalGuests}
          availableSeats={stats.availableSeats}
          totalTables={Object.keys(tables).length}
          totalCapacity={stats.totalCapacity}
        />
      </div>
      
      {/* Side distribution */}
      <SideDistribution 
        brideCount={stats.brideCount}
        groomCount={stats.groomCount}
        totalGuests={stats.totalGuests}
      />
    </div>
  );
}

export default StatisticsPanel;