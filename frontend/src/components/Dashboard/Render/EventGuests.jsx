// // // import useEventDashboard from "../../../hooks/useEventDashboard";
// // // import React from 'react';
// // // import { Calendar, ChevronRight, Users, LayoutGrid, Star, Settings, Menu, X, PlusCircle, Search, ChevronsLeft, ChevronsRight, UserCheck, Loader, MapPin, BarChart2 } from 'lucide-react';

// // // const EventGuests = () => {
// // //     const {
// // //         activeTab,
// // //         sidebarCollapsed,
// // //         currentEvent,
// // //         upcomingEvents,
// // //         pastEvents,
// // //         tables,
// // //         vips,
// // //         asoEbi,
// // //         guests,
// // //         keyMetrics,
// // //         navigateToTab,
// // //         toggleSidebar,
// // //         selectEvent,
// // //         checkInGuest,
// // //         addGuest,
// // //         assignGuestToTable
// // //       } = useEventDashboard();
// // //   return (
// // //     <div className="bg-white rounded-lg shadow p-6">
// // //       <div className="flex justify-between items-center mb-6">
// // //         <h2 className="text-2xl font-bold">Guest Management</h2>
// // //         <button className="flex items-center text-red-500 hover:text-red-600">
// // //           <PlusCircle size={20} />
// // //           <span className="ml-2">Add Guest</span>
// // //         </button>
// // //       </div>

// // //       <div className="flex items-center justify-between mb-6">
// // //         <div className="flex space-x-4">
// // //           <button className="px-4 py-2 bg-red-500 text-white rounded-full text-sm">
// // //             All Guests
// // //           </button>
// // //           <button className="px-4 py-2 text-gray-700 rounded-full text-sm">
// // //             Checked In
// // //           </button>
// // //           <button className="px-4 py-2 text-gray-700 rounded-full text-sm">
// // //             Pending
// // //           </button>
// // //         </div>
// // //         <div className="relative">
// // //           <input
// // //             type="text"
// // //             placeholder="Search guests..."
// // //             className="pl-10 pr-4 py-2 border rounded-lg"
// // //           />
// // //           <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
// // //             <Search size={16} />
// // //           </div>
// // //         </div>
// // //       </div>

// // //       <div className="overflow-x-auto">
// // //         <table className="min-w-full bg-white">
// // //           <thead className="bg-gray-50 text-gray-600 text-sm">
// // //             <tr>
// // //               <th className="py-3 px-4 text-left">Name</th>
// // //               <th className="py-3 px-4 text-left">Guest Code</th>
// // //               <th className="py-3 px-4 text-left">Group</th>
// // //               <th className="py-3 px-4 text-left">Table</th>
// // //               <th className="py-3 px-4 text-left">Status</th>
// // //               <th className="py-3 px-4 text-left">Actions</th>
// // //             </tr>
// // //           </thead>
// // //           <tbody className="text-gray-700">
// // //             {guests.map((guest) => (
// // //               <tr key={guest.id} className="border-t">
// // //                 <td className="py-3 px-4">{guest.name}</td>
// // //                 <td className="py-3 px-4">{guest.code}</td>
// // //                 <td className="py-3 px-4">{guest.group}</td>
// // //                 <td className="py-3 px-4">{guest.table}</td>
// // //                 <td className="py-3 px-4">
// // //                   <span
// // //                     className={`inline-block px-2 py-1 rounded-full text-xs ${
// // //                       guest.status === "Checked In"
// // //                         ? "bg-green-100 text-green-800"
// // //                         : "bg-yellow-100 text-yellow-800"
// // //                     }`}
// // //                   >
// // //                     {guest.status}
// // //                   </span>
// // //                 </td>
// // //                 <td className="py-3 px-4">
// // //                   <div className="flex space-x-2">
// // //                     <button className="p-1 text-blue-500 hover:text-blue-600">
// // //                       <svg
// // //                         xmlns="http://www.w3.org/2000/svg"
// // //                         width="18"
// // //                         height="18"
// // //                         viewBox="0 0 24 24"
// // //                         fill="none"
// // //                         stroke="currentColor"
// // //                         strokeWidth="2"
// // //                         strokeLinecap="round"
// // //                         strokeLinejoin="round"
// // //                       >
// // //                         <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
// // //                         <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
// // //                       </svg>
// // //                     </button>
// // //                     <button className="p-1 text-red-500 hover:text-red-600">
// // //                       <svg
// // //                         xmlns="http://www.w3.org/2000/svg"
// // //                         width="18"
// // //                         height="18"
// // //                         viewBox="0 0 24 24"
// // //                         fill="none"
// // //                         stroke="currentColor"
// // //                         strokeWidth="2"
// // //                         strokeLinecap="round"
// // //                         strokeLinejoin="round"
// // //                       >
// // //                         <polyline points="3 6 5 6 21 6"></polyline>
// // //                         <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
// // //                       </svg>
// // //                     </button>
// // //                   </div>
// // //                 </td>
// // //               </tr>
// // //             ))}
// // //           </tbody>
// // //         </table>
// // //       </div>

// // //       <div className="flex justify-between items-center mt-6">
// // //         <div className="text-gray-600">Showing 1-5 of 250 guests</div>
// // //         <div className="flex space-x-2">
// // //           <button className="border rounded px-3 py-1">Previous</button>
// // //           <button className="border rounded px-3 py-1 bg-red-500 text-white">
// // //             1
// // //           </button>
// // //           <button className="border rounded px-3 py-1">2</button>
// // //           <button className="border rounded px-3 py-1">3</button>
// // //           <button className="border rounded px-3 py-1">Next</button>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default EventGuests;

// // import React from 'react';
// // import { PlusCircle, Search } from 'lucide-react';
// // import useEventDashboard from "../../../hooks/useEventDashboard";

// // const EventGuests = () => {
// //   const {
// //     activeTab,
// //     sidebarCollapsed,
// //     currentEvent,
// //     upcomingEvents,
// //     pastEvents,
// //     tables,
// //     vips,
// //     asoEbi,
// //     guests,
// //     keyMetrics,
// //     navigateToTab,
// //     toggleSidebar,
// //     selectEvent,
// //     checkInGuest,
// //     addGuest,
// //     assignGuestToTable
// //   } = useEventDashboard();

// //   return (
// //     <div className="bg-white dark:bg-neutral-50 rounded-lg shadow border border-neutral-200 dark:border-neutral-200 p-6">
// //       <div className="flex justify-between items-center mb-6">
// //         <h2 className="text-2xl font-bold text-neutral-800 dark:text-neutral-700">Guest Management</h2>
// //         <button className="flex items-center text-secondary-600 hover:text-secondary-500 transition-colors duration-normal">
// //           <PlusCircle size={20} />
// //           <span className="ml-2">Add Guest</span>
// //         </button>
// //       </div>

// //       <div className="flex items-center justify-between mb-6">
// //         <div className="flex space-x-4">
// //           <button className="px-4 py-2 bg-primary-600 text-white rounded-full text-sm hover:bg-primary-700 transition-colors duration-normal">
// //             All Guests
// //           </button>
// //           <button className="px-4 py-2 text-neutral-700 dark:text-neutral-600 rounded-full text-sm hover:bg-neutral-100 dark:hover:bg-neutral-200 transition-colors duration-normal">
// //             Checked In
// //           </button>
// //           <button className="px-4 py-2 text-neutral-700 dark:text-neutral-600 rounded-full text-sm hover:bg-neutral-100 dark:hover:bg-neutral-200 transition-colors duration-normal">
// //             Pending
// //           </button>
// //         </div>
// //         <div className="relative">
// //           <input
// //             type="text"
// //             placeholder="Search guests..."
// //             className="pl-10 pr-4 py-2 border rounded-lg border-neutral-300 dark:border-neutral-300 focus:border-primary-800 dark:focus:border-primary-400 focus:outline-none bg-transparent text-neutral-700 dark:text-neutral-600 placeholder-neutral-400 dark:placeholder-neutral-500 transition-colors duration-normal"
// //           />
// //           <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 dark:text-neutral-500">
// //             <Search size={16} />
// //           </div>
// //         </div>
// //       </div>

// //       <div className="overflow-x-auto">
// //         <table className="min-w-full">
// //           <thead className="bg-neutral-100 dark:bg-neutral-200 text-neutral-600 dark:text-neutral-600 text-sm">
// //             <tr>
// //               <th className="py-3 px-4 text-left">Name</th>
// //               <th className="py-3 px-4 text-left">Guest Code</th>
// //               <th className="py-3 px-4 text-left">Group</th>
// //               <th className="py-3 px-4 text-left">Table</th>
// //               <th className="py-3 px-4 text-left">Status</th>
// //               <th className="py-3 px-4 text-left">Actions</th>
// //             </tr>
// //           </thead>
// //           <tbody className="text-neutral-700 dark:text-neutral-600">
// //             {guests.map((guest) => (
// //               <tr key={guest.id} className="border-t border-neutral-200 dark:border-neutral-300">
// //                 <td className="py-3 px-4">{guest.name}</td>
// //                 <td className="py-3 px-4">{guest.code}</td>
// //                 <td className="py-3 px-4">{guest.group}</td>
// //                 <td className="py-3 px-4">{guest.table}</td>
// //                 <td className="py-3 px-4">
// //                   <span
// //                     className={`inline-block px-2 py-1 rounded-full text-xs ${
// //                       guest.status === "Checked In"
// //                         ? "bg-success-light text-success-dark"
// //                         : "bg-warning-light text-warning-dark"
// //                     }`}
// //                   >
// //                     {guest.status}
// //                   </span>
// //                 </td>
// //                 <td className="py-3 px-4">
// //                   <div className="flex space-x-2">
// //                     <button className="p-1 text-info hover:text-info-dark transition-colors duration-normal">
// //                       <svg
// //                         xmlns="http://www.w3.org/2000/svg"
// //                         width="18"
// //                         height="18"
// //                         viewBox="0 0 24 24"
// //                         fill="none"
// //                         stroke="currentColor"
// //                         strokeWidth="2"
// //                         strokeLinecap="round"
// //                         strokeLinejoin="round"
// //                       >
// //                         <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
// //                         <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
// //                       </svg>
// //                     </button>
// //                     <button className="p-1 text-error hover:text-error-dark transition-colors duration-normal">
// //                       <svg
// //                         xmlns="http://www.w3.org/2000/svg"
// //                         width="18"
// //                         height="18"
// //                         viewBox="0 0 24 24"
// //                         fill="none"
// //                         stroke="currentColor"
// //                         strokeWidth="2"
// //                         strokeLinecap="round"
// //                         strokeLinejoin="round"
// //                       >
// //                         <polyline points="3 6 5 6 21 6"></polyline>
// //                         <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
// //                       </svg>
// //                     </button>
// //                   </div>
// //                 </td>
// //               </tr>
// //             ))}
// //           </tbody>
// //         </table>
// //       </div>

// //       <div className="flex justify-between items-center mt-6">
// //         <div className="text-neutral-600 dark:text-neutral-500">Showing 1-5 of 250 guests</div>
// //         <div className="flex space-x-2">
// //           <button className="border border-neutral-300 dark:border-neutral-300 rounded px-3 py-1 text-neutral-700 dark:text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-200 transition-colors duration-normal">Previous</button>
// //           <button className="border border-primary-600 rounded px-3 py-1 bg-primary-600 text-white hover:bg-primary-700 transition-colors duration-normal">
// //             1
// //           </button>
// //           <button className="border border-neutral-300 dark:border-neutral-300 rounded px-3 py-1 text-neutral-700 dark:text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-200 transition-colors duration-normal">2</button>
// //           <button className="border border-neutral-300 dark:border-neutral-300 rounded px-3 py-1 text-neutral-700 dark:text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-200 transition-colors duration-normal">3</button>
// //           <button className="border border-neutral-300 dark:border-neutral-300 rounded px-3 py-1 text-neutral-700 dark:text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-200 transition-colors duration-normal">Next</button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default EventGuests;
// import React, { useState } from 'react';
// import { PlusCircle, Search, ChevronDown, X, Check, ChevronLeft, ChevronRight, ArrowUpDown } from 'lucide-react';
// import useEventDashboard from "../../../hooks/useEventDashboard";

// const EventGuests = () => {
//   const {
//     activeTab,
//     sidebarCollapsed,
//     currentEvent,
//     upcomingEvents,
//     pastEvents,
//     tables,
//     vips,
//     asoEbi,
//     guests,
//     keyMetrics,
//     navigateToTab,
//     toggleSidebar,
//     selectEvent,
//     checkInGuest,
//     addGuest,
//     assignGuestToTable
//   } = useEventDashboard();

//   // State for managing guest status updates
//   const [guestStatusModal, setGuestStatusModal] = useState(false);
//   const [selectedGuest, setSelectedGuest] = useState(null);
//   const [selectedFilter, setSelectedFilter] = useState('All Guests');
//   const [currentPage, setCurrentPage] = useState(1);
//   const [searchTerm, setSearchTerm] = useState('');
  
//   // Guest status options
//   const statusOptions = ['Standard', 'Friend', 'Family', 'VIP', 'Special Guest'];
  
//   // Open guest status update modal
//   const openStatusModal = (guest) => {
//     setSelectedGuest(guest);
//     setGuestStatusModal(true);
//   };
  
//   // Close guest status update modal
//   const closeStatusModal = () => {
//     setGuestStatusModal(false);
//     setSelectedGuest(null);
//   };
  
//   // Update guest status
//   const updateGuestStatus = (newStatus) => {
//     // In a real app, you would update this in your database
//     console.log(`Updating ${selectedGuest.name}'s status from ${selectedGuest.group} to ${newStatus}`);
    
//     // For demo purposes, we'll just close the modal
//     closeStatusModal();
//   };
  
//   // Filter guests based on selected filter and search term
//   const filteredGuests = guests.filter(guest => {
//     const matchesFilter = selectedFilter === 'All Guests' || 
//                          (selectedFilter === 'Checked In' && guest.status === 'Checked In') ||
//                          (selectedFilter === 'Pending' && guest.status === 'Pending');
                         
//     const matchesSearch = searchTerm === '' || 
//                          guest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                          guest.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                          guest.group.toLowerCase().includes(searchTerm.toLowerCase());
                         
//     return matchesFilter && matchesSearch;
//   });
  
//   // Pagination logic
//   const guestsPerPage = 5;
//   const indexOfLastGuest = currentPage * guestsPerPage;
//   const indexOfFirstGuest = indexOfLastGuest - guestsPerPage;
//   const currentGuests = filteredGuests.slice(indexOfFirstGuest, indexOfLastGuest);
//   const totalPages = Math.ceil(filteredGuests.length / guestsPerPage);
  
//   // Change page
//   const paginate = (pageNumber) => {
//     if (pageNumber > 0 && pageNumber <= totalPages) {
//       setCurrentPage(pageNumber);
//     }
//   };

//   return (
//     <div className="bg-white dark:bg-neutral-50 rounded-lg shadow border border-neutral-200 dark:border-neutral-200 p-6 w-full max-w-full overflow-hidden">
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
//         <h2 className="text-xl md:text-2xl font-bold text-neutral-800 dark:text-neutral-700">Guest Management</h2>
//         <button className="flex items-center text-secondary-600 hover:text-secondary-500 transition-colors duration-normal">
//           <PlusCircle size={20} />
//           <span className="ml-2">Add Guest</span>
//         </button>
//       </div>

//       {/* Filters and Search */}
//       <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
//         <div className="flex flex-wrap gap-2">
//           <button 
//             onClick={() => setSelectedFilter('All Guests')}
//             className={`px-4 py-2 rounded-full text-sm transition-colors duration-normal ${
//               selectedFilter === 'All Guests' 
//                 ? 'bg-primary-600 text-white' 
//                 : 'bg-neutral-100 dark:bg-neutral-200 text-neutral-700 dark:text-neutral-600 hover:bg-neutral-200 dark:hover:bg-neutral-300'
//             }`}
//           >
//             All Guests
//           </button>
//           <button 
//             onClick={() => setSelectedFilter('Checked In')}
//             className={`px-4 py-2 rounded-full text-sm transition-colors duration-normal ${
//               selectedFilter === 'Checked In' 
//                 ? 'bg-primary-600 text-white' 
//                 : 'bg-neutral-100 dark:bg-neutral-200 text-neutral-700 dark:text-neutral-600 hover:bg-neutral-200 dark:hover:bg-neutral-300'
//             }`}
//           >
//             Checked In
//           </button>
//           <button 
//             onClick={() => setSelectedFilter('Pending')}
//             className={`px-4 py-2 rounded-full text-sm transition-colors duration-normal ${
//               selectedFilter === 'Pending' 
//                 ? 'bg-primary-600 text-white' 
//                 : 'bg-neutral-100 dark:bg-neutral-200 text-neutral-700 dark:text-neutral-600 hover:bg-neutral-200 dark:hover:bg-neutral-300'
//             }`}
//           >
//             Pending
//           </button>
//         </div>
//         <div className="relative w-full md:w-auto">
//           <input
//             type="text"
//             placeholder="Search guests..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="w-full md:w-64 pl-10 pr-4 py-2 border rounded-lg border-neutral-300 dark:border-neutral-300 focus:border-primary-800 dark:focus:border-primary-400 focus:outline-none bg-transparent text-neutral-700 dark:text-neutral-600 placeholder-neutral-400 dark:placeholder-neutral-500 transition-colors duration-normal"
//           />
//           <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 dark:text-neutral-500">
//             <Search size={16} />
//           </div>
//           {searchTerm && (
//             <button 
//               onClick={() => setSearchTerm('')}
//               className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:text-neutral-500 dark:hover:text-neutral-400"
//             >
//               <X size={16} />
//             </button>
//           )}
//         </div>
//       </div>

//       {/* Guest Table */}
//       <div className="overflow-x-auto -mx-6 px-6">
//         <div className="inline-block min-w-full">
//           <table className="min-w-full">
//             <thead className="bg-neutral-100 dark:bg-neutral-200 text-neutral-600 dark:text-neutral-600 text-sm">
//               <tr>
//                 <th className="py-3 px-4 text-left">Name</th>
//                 <th className="py-3 px-4 text-left hidden sm:table-cell">Guest Code</th>
//                 <th className="py-3 px-4 text-left">
//                   <div className="flex items-center">
//                     Group
//                     <ArrowUpDown size={14} className="ml-1 opacity-60" />
//                   </div>
//                 </th>
//                 <th className="py-3 px-4 text-left hidden md:table-cell">Table</th>
//                 <th className="py-3 px-4 text-left">Status</th>
//                 <th className="py-3 px-4 text-right">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="text-neutral-700 dark:text-neutral-600">
//               {currentGuests.length > 0 ? (
//                 currentGuests.map((guest) => (
//                   <tr key={guest.id} className="border-t border-neutral-200 dark:border-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-100 transition-colors duration-normal">
//                     <td className="py-3 px-4 font-medium">{guest.name}</td>
//                     <td className="py-3 px-4 hidden sm:table-cell">{guest.code}</td>
//                     <td className="py-3 px-4">
//                       <button 
//                         onClick={() => openStatusModal(guest)}
//                         className="inline-flex items-center text-neutral-700 dark:text-neutral-600 hover:text-primary-600 transition-colors"
//                       >
//                         {guest.group}
//                         <ChevronDown size={16} className="ml-1 opacity-70" />
//                       </button>
//                     </td>
//                     <td className="py-3 px-4 hidden md:table-cell">{guest.table}</td>
//                     <td className="py-3 px-4">
//                       <span
//                         className={`inline-block px-2 py-1 rounded-full text-xs ${
//                           guest.status === "Checked In"
//                             ? "bg-success-light text-success-dark"
//                             : "bg-warning-light text-warning-dark"
//                         }`}
//                       >
//                         {guest.status}
//                       </span>
//                     </td>
//                     <td className="py-3 px-4">
//                       <div className="flex justify-end space-x-2">
//                         <button className="p-1 text-info hover:text-info-dark transition-colors duration-normal">
//                           <svg
//                             xmlns="http://www.w3.org/2000/svg"
//                             width="18"
//                             height="18"
//                             viewBox="0 0 24 24"
//                             fill="none"
//                             stroke="currentColor"
//                             strokeWidth="2"
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                           >
//                             <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
//                             <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
//                           </svg>
//                         </button>
//                         <button 
//                           onClick={() => checkInGuest(guest.id)}
//                           className={`p-1 ${
//                             guest.status === "Checked In" 
//                               ? "text-neutral-400 cursor-not-allowed" 
//                               : "text-success hover:text-success-dark"
//                           } transition-colors duration-normal`}
//                         >
//                           <Check size={18} />
//                         </button>
//                         <button className="p-1 text-error hover:text-error-dark transition-colors duration-normal">
//                           <svg
//                             xmlns="http://www.w3.org/2000/svg"
//                             width="18"
//                             height="18"
//                             viewBox="0 0 24 24"
//                             fill="none"
//                             stroke="currentColor"
//                             strokeWidth="2"
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                           >
//                             <polyline points="3 6 5 6 21 6"></polyline>
//                             <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
//                           </svg>
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="6" className="py-8 text-center text-neutral-500 dark:text-neutral-400">
//                     No guests found matching your search criteria
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Pagination */}
//       <div className="flex flex-col sm:flex-row justify-between items-center mt-6 gap-4">
//         <div className="text-sm text-neutral-600 dark:text-neutral-500">
//           Showing {indexOfFirstGuest + 1}-{Math.min(indexOfLastGuest, filteredGuests.length)} of {filteredGuests.length} guests
//         </div>
//         <div className="flex items-center space-x-2">
//           <button 
//             onClick={() => paginate(currentPage - 1)}
//             disabled={currentPage === 1}
//             className={`border rounded-md p-2 ${
//               currentPage === 1 
//                 ? 'border-neutral-200 text-neutral-400 cursor-not-allowed' 
//                 : 'border-neutral-300 dark:border-neutral-300 text-neutral-700 dark:text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-200'
//             } transition-colors duration-normal`}
//           >
//             <ChevronLeft size={16} />
//           </button>
          
//           {/* Mobile page indicator */}
//           <div className="sm:hidden flex items-center">
//             <span className="text-neutral-600 dark:text-neutral-500">
//               Page {currentPage} of {totalPages}
//             </span>
//           </div>
          
//           {/* Desktop pagination buttons */}
//           <div className="hidden sm:flex items-center space-x-1">
//             {Array.from({ length: Math.min(totalPages, 5) }).map((_, index) => {
//               // Calculate the page number to display
//               let pageNumber;
//               if (totalPages <= 5) {
//                 pageNumber = index + 1;
//               } else if (currentPage <= 3) {
//                 pageNumber = index + 1;
//               } else if (currentPage >= totalPages - 2) {
//                 pageNumber = totalPages - 4 + index;
//               } else {
//                 pageNumber = currentPage - 2 + index;
//               }
              
//               return (
//                 <button
//                   key={index}
//                   onClick={() => paginate(pageNumber)}
//                   className={`w-8 h-8 flex items-center justify-center rounded-md ${
//                     currentPage === pageNumber
//                       ? 'bg-primary-600 text-white border border-primary-600'
//                       : 'border border-neutral-300 dark:border-neutral-300 text-neutral-700 dark:text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-200'
//                   } transition-colors duration-normal`}
//                 >
//                   {pageNumber}
//                 </button>
//               );
//             })}
//           </div>
          
//           <button 
//             onClick={() => paginate(currentPage + 1)}
//             disabled={currentPage === totalPages}
//             className={`border rounded-md p-2 ${
//               currentPage === totalPages
//                 ? 'border-neutral-200 text-neutral-400 cursor-not-allowed' 
//                 : 'border-neutral-300 dark:border-neutral-300 text-neutral-700 dark:text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-200'
//             } transition-colors duration-normal`}
//           >
//             <ChevronRight size={16} />
//           </button>
//         </div>
//       </div>

//       {/* Guest Status Modal */}
//       {guestStatusModal && selectedGuest && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
//           <div 
//             className="bg-white dark:bg-neutral-50 rounded-lg shadow-lg max-w-md w-full p-6 transform transition-all duration-normal"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center mb-4">
//               <h3 className="text-lg font-medium text-neutral-800 dark:text-neutral-700">
//                 Update Guest Status
//               </h3>
//               <button 
//                 onClick={closeStatusModal}
//                 className="text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-600 transition-colors"
//               >
//                 <X size={20} />
//               </button>
//             </div>
            
//             <p className="mb-4 text-neutral-600 dark:text-neutral-500">
//               Change <span className="font-medium text-neutral-800 dark:text-neutral-700">{selectedGuest.name}</span>'s status from <span className="font-medium text-neutral-800 dark:text-neutral-700">{selectedGuest.group}</span> to:
//             </p>
            
//             <div className="space-y-2 mb-6">
//               {statusOptions.map((status) => (
//                 <button
//                   key={status}
//                   onClick={() => updateGuestStatus(status)}
//                   className={`w-full text-left px-4 py-3 rounded-lg flex justify-between items-center transition-colors duration-normal ${
//                     selectedGuest.group === status
//                       ? 'bg-primary-50 dark:bg-primary-100 border border-primary-200 text-primary-800'
//                       : 'border border-neutral-200 dark:border-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-100'
//                   }`}
//                 >
//                   <span className={selectedGuest.group === status ? 'font-medium' : ''}>
//                     {status}
//                   </span>
//                   {selectedGuest.group === status && (
//                     <Check size={16} className="text-primary-600" />
//                   )}
//                 </button>
//               ))}
//             </div>
            
//             <div className="flex justify-end space-x-3">
//               <button
//                 onClick={closeStatusModal}
//                 className="px-4 py-2 border border-neutral-300 dark:border-neutral-300 rounded-lg text-neutral-700 dark:text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-200 transition-colors duration-normal"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default EventGuests;
import React, { useState } from 'react';
import { PlusCircle, Search, ChevronDown, X, Check, ChevronLeft, ChevronRight, ArrowUpDown } from 'lucide-react';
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

  // State for managing guest status updates
  const [guestStatusModal, setGuestStatusModal] = useState(false);
  const [selectedGuest, setSelectedGuest] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState('All Guests');
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Available guest groups - this would typically come from your API or config
  const availableGroups = [
    'Standard', 
    'Friend', 
    'Family', 
    'VIP', 
    'Special Guest', 
    'Close Family',
    'Colleague',
    'Business Associate',
    'Media',
    'Vendor'
  ];
  
  // Open guest status update modal
  const openStatusModal = (guest) => {
    setSelectedGuest(guest);
    setGuestStatusModal(true);
  };
  
  // Close guest status update modal
  const closeStatusModal = () => {
    setGuestStatusModal(false);
    setSelectedGuest(null);
  };
  
  // Update guest status
  const updateGuestStatus = (newStatus) => {
    // In a real app, you would update this in your database
    console.log(`Updating ${selectedGuest.name}'s status from ${selectedGuest.group} to ${newStatus}`);
    
    // For demo purposes, we'll just close the modal
    closeStatusModal();
  };
  
  // Filter guests based on selected filter and search term
  const filteredGuests = guests.filter(guest => {
    const matchesFilter = selectedFilter === 'All Guests' || 
                         (selectedFilter === 'Checked In' && guest.status === 'Checked In') ||
                         (selectedFilter === 'Pending' && guest.status === 'Pending');
                         
    const matchesSearch = searchTerm === '' || 
                         guest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         guest.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         guest.group.toLowerCase().includes(searchTerm.toLowerCase());
                         
    return matchesFilter && matchesSearch;
  });
  
  // Pagination logic
  const guestsPerPage = 5;
  const indexOfLastGuest = currentPage * guestsPerPage;
  const indexOfFirstGuest = indexOfLastGuest - guestsPerPage;
  const currentGuests = filteredGuests.slice(indexOfFirstGuest, indexOfLastGuest);
  const totalPages = Math.ceil(filteredGuests.length / guestsPerPage);
  
  // Change page
  const paginate = (pageNumber) => {
    if (pageNumber > 0 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  return (
    <div className="bg-white dark:bg-neutral-50 rounded-lg shadow border border-neutral-200 dark:border-neutral-200 p-6 w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h2 className="text-xl md:text-2xl font-bold text-neutral-800 dark:text-neutral-700">Guest Management</h2>
        <button className="flex items-center text-secondary-600 hover:text-secondary-500 transition-colors duration-normal">
          <PlusCircle size={20} />
          <span className="ml-2">Add Guest</span>
        </button>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
        <div className="flex flex-wrap gap-2">
          <button 
            onClick={() => setSelectedFilter('All Guests')}
            className={`px-4 py-2 rounded-full text-sm transition-colors duration-normal ${
              selectedFilter === 'All Guests' 
                ? 'bg-primary-600 text-white' 
                : 'bg-neutral-100 dark:bg-neutral-200 text-neutral-700 dark:text-neutral-600 hover:bg-neutral-200 dark:hover:bg-neutral-300'
            }`}
          >
            All Guests
          </button>
          <button 
            onClick={() => setSelectedFilter('Checked In')}
            className={`px-4 py-2 rounded-full text-sm transition-colors duration-normal ${
              selectedFilter === 'Checked In' 
                ? 'bg-primary-600 text-white' 
                : 'bg-neutral-100 dark:bg-neutral-200 text-neutral-700 dark:text-neutral-600 hover:bg-neutral-200 dark:hover:bg-neutral-300'
            }`}
          >
            Checked In
          </button>
          <button 
            onClick={() => setSelectedFilter('Pending')}
            className={`px-4 py-2 rounded-full text-sm transition-colors duration-normal ${
              selectedFilter === 'Pending' 
                ? 'bg-primary-600 text-white' 
                : 'bg-neutral-100 dark:bg-neutral-200 text-neutral-700 dark:text-neutral-600 hover:bg-neutral-200 dark:hover:bg-neutral-300'
            }`}
          >
            Pending
          </button>
        </div>
        <div className="relative w-full md:w-auto">
          <input
            type="text"
            placeholder="Search guests..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-64 pl-10 pr-4 py-2 border rounded-lg border-neutral-300 dark:border-neutral-300 focus:border-primary-800 dark:focus:border-primary-400 focus:outline-none bg-transparent text-neutral-700 dark:text-neutral-600 placeholder-neutral-400 dark:placeholder-neutral-500 transition-colors duration-normal"
          />
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 dark:text-neutral-500">
            <Search size={16} />
          </div>
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:text-neutral-500 dark:hover:text-neutral-400"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Guest Table - Now with horizontal scrolling container */}
      <div className="overflow-x-auto -mx-6">
        <div className="inline-block min-w-full px-6">
          <table className="min-w-full">
            <thead className="bg-neutral-100 dark:bg-neutral-200 text-neutral-600 dark:text-neutral-600 text-sm">
              <tr>
                <th className="py-3 px-4 text-left">Name</th>
                <th className="py-3 px-4 text-left">Guest Code</th>
                <th className="py-3 px-4 text-left">
                  <div className="flex items-center">
                    Group
                    <ArrowUpDown size={14} className="ml-1 opacity-60" />
                  </div>
                </th>
                <th className="py-3 px-4 text-left">Table</th>
                <th className="py-3 px-4 text-left">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-neutral-700 dark:text-neutral-600">
              {currentGuests.length > 0 ? (
                currentGuests.map((guest) => (
                  <tr key={guest.id} className="border-t border-neutral-200 dark:border-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-100 transition-colors duration-normal">
                    <td className="py-3 px-4 font-medium whitespace-nowrap">{guest.name}</td>
                    <td className="py-3 px-4 whitespace-nowrap">{guest.code}</td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <button 
                        onClick={() => openStatusModal(guest)}
                        className="inline-flex items-center text-neutral-700 dark:text-neutral-600 hover:text-primary-600 transition-colors"
                      >
                        {guest.group}
                        <ChevronDown size={16} className="ml-1 opacity-70" />
                      </button>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">{guest.table}</td>
                    <td className="py-3 px-4 whitespace-nowrap">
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
                    <td className="py-3 px-4 whitespace-nowrap">
                      <div className="flex justify-end space-x-2">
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
                        <button 
                          onClick={() => checkInGuest(guest.id)}
                          className={`p-1 ${
                            guest.status === "Checked In" 
                              ? "text-neutral-400 cursor-not-allowed" 
                              : "text-success hover:text-success-dark"
                          } transition-colors duration-normal`}
                        >
                          <Check size={18} />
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
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-neutral-500 dark:text-neutral-400">
                    No guests found matching your search criteria
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row justify-between items-center mt-6 gap-4">
        <div className="text-sm text-neutral-600 dark:text-neutral-500">
          Showing {indexOfFirstGuest + 1}-{Math.min(indexOfLastGuest, filteredGuests.length)} of {filteredGuests.length} guests
        </div>
        <div className="flex items-center space-x-2">
          <button 
            onClick={() => paginate(currentPage - 1)}
            disabled={currentPage === 1}
            className={`border rounded-md p-2 ${
              currentPage === 1 
                ? 'border-neutral-200 text-neutral-400 cursor-not-allowed' 
                : 'border-neutral-300 dark:border-neutral-300 text-neutral-700 dark:text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-200'
            } transition-colors duration-normal`}
          >
            <ChevronLeft size={16} />
          </button>
          
          {/* Mobile page indicator */}
          <div className="sm:hidden flex items-center">
            <span className="text-neutral-600 dark:text-neutral-500">
              Page {currentPage} of {totalPages}
            </span>
          </div>
          
          {/* Desktop pagination buttons */}
          <div className="hidden sm:flex items-center space-x-1">
            {Array.from({ length: Math.min(totalPages, 5) }).map((_, index) => {
              // Calculate the page number to display
              let pageNumber;
              if (totalPages <= 5) {
                pageNumber = index + 1;
              } else if (currentPage <= 3) {
                pageNumber = index + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNumber = totalPages - 4 + index;
              } else {
                pageNumber = currentPage - 2 + index;
              }
              
              return (
                <button
                  key={index}
                  onClick={() => paginate(pageNumber)}
                  className={`w-8 h-8 flex items-center justify-center rounded-md ${
                    currentPage === pageNumber
                      ? 'bg-primary-600 text-white border border-primary-600'
                      : 'border border-neutral-300 dark:border-neutral-300 text-neutral-700 dark:text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-200'
                  } transition-colors duration-normal`}
                >
                  {pageNumber}
                </button>
              );
            })}
          </div>
          
          <button 
            onClick={() => paginate(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`border rounded-md p-2 ${
              currentPage === totalPages
                ? 'border-neutral-200 text-neutral-400 cursor-not-allowed' 
                : 'border-neutral-300 dark:border-neutral-300 text-neutral-700 dark:text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-200'
            } transition-colors duration-normal`}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Guest Status Modal */}
      {guestStatusModal && selectedGuest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
          <div 
            className="bg-white dark:bg-neutral-50 rounded-lg shadow-lg max-w-md w-full p-6 transform transition-all duration-normal max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-neutral-800 dark:text-neutral-700">
                Update Guest Status
              </h3>
              <button 
                onClick={closeStatusModal}
                className="text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-600 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <p className="mb-4 text-neutral-600 dark:text-neutral-500">
              Change <span className="font-medium text-neutral-800 dark:text-neutral-700">{selectedGuest.name}</span>'s status from <span className="font-medium text-neutral-800 dark:text-neutral-700">{selectedGuest.group}</span> to:
            </p>
            
            <div className="space-y-2 mb-6 max-h-[40vh] overflow-y-auto pr-1">
              {availableGroups.map((status) => (
                <button
                  key={status}
                  onClick={() => updateGuestStatus(status)}
                  className={`w-full text-left px-4 py-3 rounded-lg flex justify-between items-center transition-colors duration-normal ${
                    selectedGuest.group === status
                      ? 'bg-primary-50 dark:bg-primary-100 border border-primary-200 text-primary-800'
                      : 'border border-neutral-200 dark:border-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-100'
                  }`}
                >
                  <span className={selectedGuest.group === status ? 'font-medium' : ''}>
                    {status}
                  </span>
                  {selectedGuest.group === status && (
                    <Check size={16} className="text-primary-600" />
                  )}
                </button>
              ))}
            </div>
            
            <div className="flex justify-end space-x-3">
              <button
                onClick={closeStatusModal}
                className="px-4 py-2 border border-neutral-300 dark:border-neutral-300 rounded-lg text-neutral-700 dark:text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-200 transition-colors duration-normal"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventGuests;