import React from "react";
import GuestRow from "./GuestRow";

const getFlattenedGuests = () => {
  return []
}

function GuestListView({ seatingContext }) {
  const { 
    findGuestTableAssignment, 
    getGuestSideColor 
  } = seatingContext;

  // Use the flattened guests from our hook
  const flattenedGuests = getFlattenedGuests();

  return (
    <div className="bg-white rounded shadow overflow-hidden">
      <div className="p-4 border-b">
        <h3 className="text-lg font-medium">Guest List</h3>
        <p className="text-sm text-gray-500">
          All guests and their current table assignments
        </p>
      </div>
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Name
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Side
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Status
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Table
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {flattenedGuests.map((guest, idx) => (
            <GuestRow
              key={idx}
              guest={guest}
              assignedTable={findGuestTableAssignment(guest.name)}
              getGuestSideColor={getGuestSideColor}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default GuestListView;