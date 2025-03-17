import React from "react";
import TableGuest from "./TableGuest";

function TableCard({ tableName, table, getTableColor, getGuestSideColor }) {
  // Handle cases where table.guests might be undefined
  const guests = table.guests || [];
  const filledSeats = table.capacity - (table.availableSeats || 0);
  const filledPercentage = (filledSeats / table.capacity) * 100;

  // Determine progress bar color based on table type
  let progressColor = "bg-gray-300";
  if (tableName.includes("VIP")) {
    progressColor = "bg-red-200";
  } else if (tableName.includes("Accessibility")) {
    progressColor = "bg-blue-200";
  } else if (tableName.includes("Standard")) {
    progressColor = "bg-green-200";
  }

  return (
    <div
      className={`border-l-4 ${getTableColor(
        tableName
      )} p-4 bg-white rounded shadow`}
    >
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-medium">{tableName}</h3>
        <div className="flex">
          <button className="px-3 py-1 text-sm bg-gray-100 rounded-l border hover:bg-gray-200">
            VIEW
          </button>
          <button className="px-3 py-1 text-sm bg-gray-100 rounded-r border-t border-r border-b hover:bg-gray-200">
            EDIT
          </button>
        </div>
      </div>

      <div className="text-sm text-gray-600 mb-1">
        {filledSeats} seats filled • {table.availableSeats || 0}{" "}
        available
      </div>

      <div className="w-full bg-gray-100 rounded-full h-1.5 mb-3">
        <div
          className={`${progressColor} h-1.5 rounded-full`}
          style={{ width: `${filledPercentage}%` }}
        ></div>
      </div>

      {guests.length > 0 ? (
        <div className="mt-3">
          <h4 className="font-medium text-sm mb-1">
            Assigned Guests:
          </h4>
          <ul className="text-sm text-gray-700 space-y-1">
            {guests.map((guest, idx) => (
              <TableGuest 
                key={idx}
                guest={guest}
                getGuestSideColor={getGuestSideColor}
              />
            ))}
          </ul>
        </div>
      ) : (
        <div className="mt-3 text-sm text-gray-500">
          No guests assigned to this table yet.
        </div>
      )}
    </div>
  );
}

export default TableCard;