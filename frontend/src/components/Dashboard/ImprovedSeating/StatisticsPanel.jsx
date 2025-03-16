import React from 'react';

const StatisticsPanel = ({ tables, calculateStatistics }) => {
  const stats = calculateStatistics(tables);
  
  return (
    <div className="mt-4 border-t pt-4">
      <h3 className="font-medium mb-3">Assignment Statistics</h3>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-4">
        <div>
          <div className="text-sm text-gray-600">Total Guests</div>
          <div className="text-xl font-semibold">{stats.totalAssigned}</div>
        </div>
        <div>
          <div className="text-sm text-gray-600">Available Seats</div>
          <div className="text-xl font-semibold">{stats.availableSeats}</div>
        </div>
        <div>
          <div className="text-sm text-gray-600">Utilization</div>
          <div className="text-xl font-semibold">{stats.utilization}%</div>
        </div>
        <div>
          <div className="text-sm text-gray-600">Total Tables</div>
          <div className="text-xl font-semibold">{Object.keys(tables).length}</div>
        </div>
      </div>
      
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div>
          <div className="text-sm text-gray-600">Bride's Side</div>
          <div className="text-xl font-semibold">{stats.brideCount} guests</div>
        </div>
        <div>
          <div className="text-sm text-gray-600">Groom's Side</div>
          <div className="text-xl font-semibold">{stats.groomCount} guests</div>
        </div>
      </div>
    </div>
  );
};

export default StatisticsPanel;