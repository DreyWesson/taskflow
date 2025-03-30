// import React from "react";

// function TableGuest({ guest, getGuestSideColor }) {
//   return (
//     <li className="flex items-center gap-2">
//       <span
//         className={`w-2 h-2 rounded-full ${getGuestSideColor(
//           guest.side
//         )}`}
//       ></span>
//       <span>{guest.name}</span>
//       <span className="text-xs text-gray-500">
//         ({guest.hierarchy || "Guest"})
//       </span>
//       {guest.hasDisability && (
//         <span className="text-xs bg-blue-50 text-blue-600 px-1 rounded">
//           Accessibility
//         </span>
//       )}
//     </li>
//   );
// }

// export default TableGuest;

import React from "react";

function TableGuest({ guestId, getGuestSideColor, seatingContext }) {
  // Use the seating context to get the full guest information by ID
  const guest = seatingContext.getGuestById(guestId);
  
  // Determine relationship for display
  const relationshipDisplay = guest.relationshipToCouple || 
                             (guest.isPlusOne ? "Plus One" : "Guest");
  
  return (
    <li className="flex items-center gap-2">
      <span
        className={`w-2 h-2 rounded-full ${getGuestSideColor(
          guest.side
        )}`}
      ></span>
      <span>{guest.name}</span>
      <span className="text-xs text-gray-500">
        ({relationshipDisplay})
      </span>
      {(guest.hasAccessibilityNeeds || guest.accessibility) && (
        <span className="text-xs bg-blue-50 text-blue-600 px-1 rounded">
          Accessibility
        </span>
      )}
    </li>
  );
}

export default TableGuest;