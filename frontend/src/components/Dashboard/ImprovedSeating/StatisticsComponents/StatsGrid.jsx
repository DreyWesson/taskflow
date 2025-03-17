import React from "react";
import StatCard from "./StatCard";

function StatsGrid({ totalGuests, availableSeats, totalTables, totalCapacity }) {
  return (
    <div className="flex flex-col justify-between">
      <div className="grid grid-cols-2 gap-6">
        <StatCard label="Total Guests" value={totalGuests} />
        <StatCard label="Available" value={availableSeats} />
        <StatCard label="Total Tables" value={totalTables} />
        <StatCard label="Capacity" value={totalCapacity} />
      </div>
    </div>
  );
}

export default StatsGrid;