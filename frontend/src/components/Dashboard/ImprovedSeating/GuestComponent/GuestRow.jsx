// import React from "react";

// function GuestRow({ guest, assignedTable, getGuestSideColor }) {
//   return (
//     <tr className={guest.isMainGuest ? "" : "bg-gray-50"}>
//       <td className="px-6 py-4 whitespace-nowrap">
//         <div className="flex items-center">
//           <div
//             className={`flex-shrink-0 h-2 w-2 rounded-full ${getGuestSideColor(
//               guest.side
//             )}`}
//           ></div>
//           <div className="ml-4">
//             <div className="text-sm font-medium text-gray-900">
//               {guest.isMainGuest ? guest.name : `↳ ${guest.name}`}
//             </div>
//             <div className="text-xs text-gray-500">
//               {guest.hierarchy}
//             </div>
//           </div>
//         </div>
//       </td>
//       <td className="px-6 py-4 whitespace-nowrap">
//         <span className="text-sm text-gray-900">{guest.side}</span>
//       </td>
//       <td className="px-6 py-4 whitespace-nowrap">
//         <span
//           className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
//             guest.rsvpStatus === "Confirmed"
//               ? "bg-green-100 text-green-800"
//               : "bg-yellow-100 text-yellow-800"
//           }`}
//         >
//           {guest.rsvpStatus}
//         </span>
//       </td>
//       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//         {assignedTable}
//       </td>
//     </tr>
//   );
// }

// export default GuestRow;
import React from "react";

function GuestRow({ guest, assignedTable, getGuestSideColor }) {
  return (
    <tr className={guest.isMainGuest ? "" : "bg-gray-50"}>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center">
          <div
            className={`flex-shrink-0 h-2 w-2 rounded-full ${getGuestSideColor(
              guest.side
            )}`}
          ></div>
          <div className="ml-4">
            <div className="text-sm font-medium text-gray-900">
              {guest.isMainGuest ? guest.name : `↳ ${guest.name}`}
              {guest.isVip && (
                <span className="ml-2 px-2 py-0.5 bg-purple-100 text-purple-800 rounded-full text-xs">
                  VIP
                </span>
              )}
              {guest.hasAccessibilityNeeds && (
                <span className="ml-2 px-2 py-0.5 bg-blue-100 text-blue-800 rounded-full text-xs">
                  Accessibility
                </span>
              )}
            </div>
            <div className="text-xs text-gray-500">
              {guest.hierarchy}
            </div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className="text-sm text-gray-900">{guest.side}</span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span
          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
            guest.rsvpStatus === "Confirmed"
              ? "bg-green-100 text-green-800"
              : guest.rsvpStatus === "Declined"
              ? "bg-red-100 text-red-800" 
              : "bg-yellow-100 text-yellow-800"
          }`}
        >
          {guest.rsvpStatus || "Pending"}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {assignedTable === "Unassigned" ? (
          <span className="text-yellow-500">Unassigned</span>
        ) : (
          assignedTable
        )}
      </td>
    </tr>
  );
}

export default GuestRow;