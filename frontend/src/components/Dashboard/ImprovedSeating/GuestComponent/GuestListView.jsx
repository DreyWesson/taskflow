// import React from "react";
// import GuestRow from "./GuestRow";

// const getFlattenedGuests = () => {
//   return []
// }

// function GuestListView({ seatingContext }) {
//   const { 
//     findGuestTableAssignment, 
//     getGuestSideColor 
//   } = seatingContext;

//   // Use the flattened guests from our hook
//   const flattenedGuests = getFlattenedGuests();

//   return (
//     <div className="bg-white rounded shadow overflow-hidden">
//       <div className="p-4 border-b">
//         <h3 className="text-lg font-medium">Guest List</h3>
//         <p className="text-sm text-gray-500">
//           All guests and their current table assignments
//         </p>
//       </div>
//       <table className="min-w-full divide-y divide-gray-200">
//         <thead className="bg-gray-50">
//           <tr>
//             <th
//               scope="col"
//               className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//             >
//               Name
//             </th>
//             <th
//               scope="col"
//               className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//             >
//               Side
//             </th>
//             <th
//               scope="col"
//               className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//             >
//               Status
//             </th>
//             <th
//               scope="col"
//               className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//             >
//               Table
//             </th>
//           </tr>
//         </thead>
//         <tbody className="bg-white divide-y divide-gray-200">
//           {flattenedGuests.map((guest, idx) => (
//             <GuestRow
//               key={idx}
//               guest={guest}
//               assignedTable={findGuestTableAssignment(guest.name)}
//               getGuestSideColor={getGuestSideColor}
//             />
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default GuestListView;
import React, { useMemo } from "react";
import GuestRow from "./GuestRow";

function GuestListView({ seatingContext, searchTerm = "" }) {
  const {
    guests,
    allGuests,
    findGuestTableAssignment,
    getGuestSideColor,
    getGuestById
  } = seatingContext;

  // Create flattened guests list with proper formatting
  const flattenedGuests = useMemo(() => {
    // If allGuests is populated, use that as the source
    const sourceGuests = allGuests && allGuests.length > 0 ? allGuests : guests;
    
    if (!sourceGuests || sourceGuests.length === 0) {
      return [];
    }

    // Create a new array to hold all flattened guests
    const result = [];

    // First pass: add main guests and mark them
    sourceGuests.forEach(guest => {
      // Skip if this is already processed as a plus one
      if (guest.isPlusOne) return;

      // Add the main guest with proper marking
      result.push({
        ...guest,
        isMainGuest: true,
        hierarchy: guest.relationshipToCouple || "Guest"
      });

      // Add plus ones if they exist
      if (guest.additionalGuests && guest.additionalGuests.length > 0) {
        guest.additionalGuests.forEach(plusOne => {
          result.push({
            ...plusOne,
            isMainGuest: false,
            side: plusOne.side || guest.side,
            hierarchy: plusOne.relationshipToCouple || "Guest of " + guest.name,
            isPlusOne: true,
            rsvpStatus: plusOne.rsvpStatus || guest.rsvpStatus || "Pending"
          });
        });
      }
    });

    // If there's a search term, filter the results
    if (searchTerm && searchTerm.trim() !== "") {
      const searchLower = searchTerm.toLowerCase();
      return result.filter(guest => 
        guest.name.toLowerCase().includes(searchLower) ||
        guest.side?.toLowerCase().includes(searchLower) ||
        guest.hierarchy?.toLowerCase().includes(searchLower) ||
        findGuestTableAssignment(guest.id)?.toLowerCase().includes(searchLower)
      );
    }

    return result;
  }, [allGuests, guests, searchTerm, findGuestTableAssignment]);

  return (
    <div className="bg-white rounded shadow overflow-hidden">
      <div className="p-4 border-b">
        <h3 className="text-lg font-medium">Guest List</h3>
        <p className="text-sm text-gray-500">
          All guests and their current table assignments
        </p>
      </div>
      
      {flattenedGuests.length === 0 ? (
        <div className="p-6 text-center text-gray-500">
          No guests found {searchTerm ? "matching your search" : ""}
        </div>
      ) : (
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
                key={guest.id || idx}
                guest={guest}
                assignedTable={findGuestTableAssignment(guest.id)}
                getGuestSideColor={getGuestSideColor}
              />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default GuestListView;