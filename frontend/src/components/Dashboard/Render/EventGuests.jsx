// import useEventDashboard from "../../../hooks/useEventDashboard";
// import React from 'react';
// import { Calendar, ChevronRight, Users, LayoutGrid, Star, Settings, Menu, X, PlusCircle, Search, ChevronsLeft, ChevronsRight, UserCheck, Loader, MapPin, BarChart2 } from 'lucide-react';

// const EventGuests = () => {
//     const {
//         activeTab,
//         sidebarCollapsed,
//         currentEvent,
//         upcomingEvents,
//         pastEvents,
//         tables,
//         vips,
//         asoEbi,
//         guests,
//         keyMetrics,
//         navigateToTab,
//         toggleSidebar,
//         selectEvent,
//         checkInGuest,
//         addGuest,
//         assignGuestToTable
//       } = useEventDashboard();
//   return (
//     <div className="bg-white rounded-lg shadow p-6">
//       <div className="flex justify-between items-center mb-6">
//         <h2 className="text-2xl font-bold">Guest Management</h2>
//         <button className="flex items-center text-red-500 hover:text-red-600">
//           <PlusCircle size={20} />
//           <span className="ml-2">Add Guest</span>
//         </button>
//       </div>

//       <div className="flex items-center justify-between mb-6">
//         <div className="flex space-x-4">
//           <button className="px-4 py-2 bg-red-500 text-white rounded-full text-sm">
//             All Guests
//           </button>
//           <button className="px-4 py-2 text-gray-700 rounded-full text-sm">
//             Checked In
//           </button>
//           <button className="px-4 py-2 text-gray-700 rounded-full text-sm">
//             Pending
//           </button>
//         </div>
//         <div className="relative">
//           <input
//             type="text"
//             placeholder="Search guests..."
//             className="pl-10 pr-4 py-2 border rounded-lg"
//           />
//           <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
//             <Search size={16} />
//           </div>
//         </div>
//       </div>

//       <div className="overflow-x-auto">
//         <table className="min-w-full bg-white">
//           <thead className="bg-gray-50 text-gray-600 text-sm">
//             <tr>
//               <th className="py-3 px-4 text-left">Name</th>
//               <th className="py-3 px-4 text-left">Guest Code</th>
//               <th className="py-3 px-4 text-left">Group</th>
//               <th className="py-3 px-4 text-left">Table</th>
//               <th className="py-3 px-4 text-left">Status</th>
//               <th className="py-3 px-4 text-left">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="text-gray-700">
//             {guests.map((guest) => (
//               <tr key={guest.id} className="border-t">
//                 <td className="py-3 px-4">{guest.name}</td>
//                 <td className="py-3 px-4">{guest.code}</td>
//                 <td className="py-3 px-4">{guest.group}</td>
//                 <td className="py-3 px-4">{guest.table}</td>
//                 <td className="py-3 px-4">
//                   <span
//                     className={`inline-block px-2 py-1 rounded-full text-xs ${
//                       guest.status === "Checked In"
//                         ? "bg-green-100 text-green-800"
//                         : "bg-yellow-100 text-yellow-800"
//                     }`}
//                   >
//                     {guest.status}
//                   </span>
//                 </td>
//                 <td className="py-3 px-4">
//                   <div className="flex space-x-2">
//                     <button className="p-1 text-blue-500 hover:text-blue-600">
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         width="18"
//                         height="18"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       >
//                         <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
//                         <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
//                       </svg>
//                     </button>
//                     <button className="p-1 text-red-500 hover:text-red-600">
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         width="18"
//                         height="18"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       >
//                         <polyline points="3 6 5 6 21 6"></polyline>
//                         <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
//                       </svg>
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       <div className="flex justify-between items-center mt-6">
//         <div className="text-gray-600">Showing 1-5 of 250 guests</div>
//         <div className="flex space-x-2">
//           <button className="border rounded px-3 py-1">Previous</button>
//           <button className="border rounded px-3 py-1 bg-red-500 text-white">
//             1
//           </button>
//           <button className="border rounded px-3 py-1">2</button>
//           <button className="border rounded px-3 py-1">3</button>
//           <button className="border rounded px-3 py-1">Next</button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EventGuests;

import React from 'react';
import { PlusCircle, Search } from 'lucide-react';
import useEventDashboard from "../../../hooks/useEventDashboard";

const EventGuests = () => {
  const {
    activeTab,
    sidebarCollapsed,
    currentEvent,
    upcomingEvents,
    pastEvents,
    tables,
    vips,
    asoEbi,
    guests,
    keyMetrics,
    navigateToTab,
    toggleSidebar,
    selectEvent,
    checkInGuest,
    addGuest,
    assignGuestToTable
  } = useEventDashboard();

  return (
    <div className="bg-white dark:bg-neutral-50 rounded-lg shadow border border-neutral-200 dark:border-neutral-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-neutral-800 dark:text-neutral-700">Guest Management</h2>
        <button className="flex items-center text-secondary-600 hover:text-secondary-500 transition-colors duration-normal">
          <PlusCircle size={20} />
          <span className="ml-2">Add Guest</span>
        </button>
      </div>

      <div className="flex items-center justify-between mb-6">
        <div className="flex space-x-4">
          <button className="px-4 py-2 bg-primary-600 text-white rounded-full text-sm hover:bg-primary-700 transition-colors duration-normal">
            All Guests
          </button>
          <button className="px-4 py-2 text-neutral-700 dark:text-neutral-600 rounded-full text-sm hover:bg-neutral-100 dark:hover:bg-neutral-200 transition-colors duration-normal">
            Checked In
          </button>
          <button className="px-4 py-2 text-neutral-700 dark:text-neutral-600 rounded-full text-sm hover:bg-neutral-100 dark:hover:bg-neutral-200 transition-colors duration-normal">
            Pending
          </button>
        </div>
        <div className="relative">
          <input
            type="text"
            placeholder="Search guests..."
            className="pl-10 pr-4 py-2 border rounded-lg border-neutral-300 dark:border-neutral-300 focus:border-primary-800 dark:focus:border-primary-400 focus:outline-none bg-transparent text-neutral-700 dark:text-neutral-600 placeholder-neutral-400 dark:placeholder-neutral-500 transition-colors duration-normal"
          />
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 dark:text-neutral-500">
            <Search size={16} />
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-neutral-100 dark:bg-neutral-200 text-neutral-600 dark:text-neutral-600 text-sm">
            <tr>
              <th className="py-3 px-4 text-left">Name</th>
              <th className="py-3 px-4 text-left">Guest Code</th>
              <th className="py-3 px-4 text-left">Group</th>
              <th className="py-3 px-4 text-left">Table</th>
              <th className="py-3 px-4 text-left">Status</th>
              <th className="py-3 px-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody className="text-neutral-700 dark:text-neutral-600">
            {guests.map((guest) => (
              <tr key={guest.id} className="border-t border-neutral-200 dark:border-neutral-300">
                <td className="py-3 px-4">{guest.name}</td>
                <td className="py-3 px-4">{guest.code}</td>
                <td className="py-3 px-4">{guest.group}</td>
                <td className="py-3 px-4">{guest.table}</td>
                <td className="py-3 px-4">
                  <span
                    className={`inline-block px-2 py-1 rounded-full text-xs ${
                      guest.status === "Checked In"
                        ? "bg-success-light text-success-dark"
                        : "bg-warning-light text-warning-dark"
                    }`}
                  >
                    {guest.status}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex space-x-2">
                    <button className="p-1 text-info hover:text-info-dark transition-colors duration-normal">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                      </svg>
                    </button>
                    <button className="p-1 text-error hover:text-error-dark transition-colors duration-normal">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-between items-center mt-6">
        <div className="text-neutral-600 dark:text-neutral-500">Showing 1-5 of 250 guests</div>
        <div className="flex space-x-2">
          <button className="border border-neutral-300 dark:border-neutral-300 rounded px-3 py-1 text-neutral-700 dark:text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-200 transition-colors duration-normal">Previous</button>
          <button className="border border-primary-600 rounded px-3 py-1 bg-primary-600 text-white hover:bg-primary-700 transition-colors duration-normal">
            1
          </button>
          <button className="border border-neutral-300 dark:border-neutral-300 rounded px-3 py-1 text-neutral-700 dark:text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-200 transition-colors duration-normal">2</button>
          <button className="border border-neutral-300 dark:border-neutral-300 rounded px-3 py-1 text-neutral-700 dark:text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-200 transition-colors duration-normal">3</button>
          <button className="border border-neutral-300 dark:border-neutral-300 rounded px-3 py-1 text-neutral-700 dark:text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-200 transition-colors duration-normal">Next</button>
        </div>
      </div>
    </div>
  );
};

export default EventGuests;