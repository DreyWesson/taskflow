import React from "react";

function StatCard({ label, value }) {
  return (
    <div className="bg-gray-50 rounded-lg p-4">
      <div className="text-sm text-gray-500 mb-1">{label}</div>
      <div className="text-3xl font-semibold text-gray-800">{value}</div>
    </div>
  );
}

export default StatCard;