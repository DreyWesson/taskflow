
// import React from 'react';
// import { 
//   Calendar, 
//   Search, 
//   UserCheck, 
//   PlusCircle 
// } from 'lucide-react';
// import useEventDashboard from '../../../hooks/useEventDashboard';
// import { useNavigate } from 'react-router-dom';

// const EventDashboard = () => {
//   const navigate = useNavigate();
//   const getQRCodePage = () => {
//     navigate("/owambe/qrcode");
//   }
//   const getManualCheckIn = () => {
//     navigate("/owambe/manual-check")
//   }
//   const {
//     currentEvent = {
//       name: "Deborah & 'Damilare",
//       date: "April 26, 2025",
//       daysToGo: 32,
//       totalGuests: 250,
//       confirmedGuests: 185,
//       checkedInGuests: 148,
//       pendingCheckins: 37
//     },
//     upcomingEvents = [
//       {
//         id: 1,
//         name: "Deborah & 'Damilare",
//         date: "April 26, 2025",
//         daysToGo: 32,
//         color: "bg-red-500",
//         checkedIn: 148
//       },
//       {
//         id: 2,
//         name: "Oando Corporate",
//         date: "May 15, 2025",
//         daysToGo: 51,
//         color: "bg-green-500",
//         checkedIn: 0
//       },
//       {
//         id: 3,
//         name: "UNN Graduation",
//         date: "July 10, 2025",
//         daysToGo: 107,
//         color: "bg-blue-500",
//         checkedIn: 0
//       }
//     ],
//     pastEvents = [
//       {
//         id: 4,
//         name: "Adebayo Wedding",
//         date: "Feb 28, 2025"
//       },
//       {
//         id: 5,
//         name: "Ibrahim Corporate Gala",
//         date: "Mar 15, 2025"
//       }
//     ],
//     tables = [
//       {
//         id: 1,
//         name: "Table 1 - Family",
//         colorClass: "bg-red-500",
//         totalSeats: 10,
//         assignedSeats: 10,
//         fillRate: "100%"
//       },
//       {
//         id: 2,
//         name: "Table 2 - Friends",
//         colorClass: "bg-blue-500",
//         totalSeats: 10,
//         assignedSeats: 8,
//         fillRate: "80%"
//       },
//       {
//         id: 3,
//         name: "Table 3 - Colleagues",
//         colorClass: "bg-green-500",
//         totalSeats: 10,
//         assignedSeats: 7,
//         fillRate: "70%"
//       }
//     ]
//   } = useEventDashboard() || {};

//   return (
//     <div>
//       {/* Event Summary Card */}
//       <div className="bg-white rounded-lg shadow p-4 md:p-6 mb-6">
//         <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4 gap-4">
//           <div className="flex items-center space-x-4">
//             <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center text-lg font-bold">
//               LOGO
//             </div>
//             <div>
//               <h3 className="text-xl font-bold">{currentEvent.name}</h3>
//               <p className="text-gray-600">{currentEvent.date}</p>
//               <p className="text-gray-600">{currentEvent.daysToGo} days until the wedding</p>
//             </div>
//           </div>
//           <button className="text-red-500 hover:text-red-600 font-medium">
//             Change Event
//           </button>
//         </div>
        
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
//           <div className="bg-gray-50 p-4 rounded-lg">
//             <p className="text-gray-600 text-sm mb-1">Total Guests</p>
//             <div className="flex items-baseline">
//               <span className="text-2xl md:text-3xl font-bold">{currentEvent.totalGuests}</span>
//               <span className="text-gray-500 ml-2 text-sm">people</span>
//             </div>
//           </div>
          
//           <div className="bg-gray-50 p-4 rounded-lg">
//             <p className="text-gray-600 text-sm mb-1">RSVP Responses</p>
//             <div className="flex items-baseline">
//               <span className="text-2xl md:text-3xl font-bold">{currentEvent.confirmedGuests}</span>
//               <span className="text-gray-500 ml-2 text-sm">confirmed</span>
//             </div>
//           </div>
          
//           <div className="bg-gray-50 p-4 rounded-lg">
//             <p className="text-gray-600 text-sm mb-1">Checked In</p>
//             <div className="flex items-baseline">
//               <span className="text-2xl md:text-3xl font-bold text-green-600">{currentEvent.checkedInGuests}</span>
//               <span className="text-gray-500 ml-2 text-sm">people</span>
//             </div>
//           </div>
          
//           <div className="bg-gray-50 p-4 rounded-lg">
//             <p className="text-gray-600 text-sm mb-1">Pending Check-ins</p>
//             <div className="flex items-baseline">
//               <span className="text-2xl md:text-3xl font-bold text-orange-500">{currentEvent.pendingCheckins}</span>
//               <span className="text-gray-500 ml-2 text-sm">to go</span>
//             </div>
//           </div>
//         </div>
        
//         <div className="mt-6">
//           <h4 className="font-medium mb-2">Check-in Progress</h4>
//           <div className="w-full bg-gray-200 rounded-full h-4">
//             <div 
//               className="bg-green-500 h-4 rounded-full" 
//               style={{ width: '80%' }}
//             ></div>
//           </div>
//           <p className="text-sm text-gray-600 mt-1">80% of confirmed guests have checked in</p>
//         </div>
        
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
//           <button className="flex items-center justify-center bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition"
//             onClick={getQRCodePage}
//           >
//             <Search size={20} className="mr-2 text-gray-600" />
//             <span>Scan QR Code</span>
//           </button>
//           <button className="flex items-center justify-center bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition" onClick={getManualCheckIn}>
//             <UserCheck size={20} className="mr-2 text-gray-600" />
//             <span>Manual Check-in</span>
//           </button>
//         </div>
//       </div>
      
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Upcoming Events Section */}
//         <div className="bg-white rounded-lg shadow p-4 md:p-6">
//           <div className="flex justify-between items-center mb-4">
//             <h3 className="text-lg font-bold">Upcoming Events</h3>
//             <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
//           </div>
          
//           <div className="space-y-4">
//             {upcomingEvents.map(event => (
//               <div key={event.id} className="border rounded-lg p-4 flex justify-between items-center">
//                 <div className="flex items-center">
//                   <div className={`${event.color} w-1 h-16 rounded-full mr-4`}></div>
//                   <div>
//                     <h4 className="font-bold">{event.name}</h4>
//                     <p className="text-gray-600 text-sm">{event.date}</p>
//                     <p className="text-gray-500 text-sm">{event.daysToGo} days to go</p>
//                   </div>
//                 </div>
//                 <div className="text-center">
//                   <div className="font-bold text-2xl">{event.checkedIn}</div>
//                   <div className="text-xs text-gray-500">checked in</div>
//                 </div>
//               </div>
//             ))}
//           </div>
          
//           <div className="mt-8">
//             <h3 className="text-lg font-bold mb-4">Past Events</h3>
//             <div className="space-y-4">
//               {pastEvents.map(event => (
//                 <div key={event.id} className="border rounded-lg p-4 flex justify-between items-center">
//                   <div className="flex items-center">
//                     <div className="bg-gray-200 w-8 h-8 rounded-full mr-4 flex items-center justify-center">
//                       <Calendar size={16} />
//                     </div>
//                     <div>
//                       <h4 className="font-bold">{event.name}</h4>
//                       <p className="text-gray-600 text-sm">{event.date}</p>
//                     </div>
//                   </div>
//                   <button className="px-3 py-1 border rounded text-sm">VIEW</button>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
        
//         {/* Seating Management Section */}
//         <div className="bg-white rounded-lg shadow p-4 md:p-6">
//           <div className="flex justify-between items-center mb-4">
//             <h3 className="text-lg font-bold">Seating Management</h3>
//             <button className="text-red-500 hover:text-red-600">
//               <PlusCircle size={20} />
//             </button>
//           </div>
          
//           <div className="flex space-x-4 mb-6 overflow-x-auto pb-2">
//             <button className="px-4 py-2 bg-red-500 text-white rounded-full text-sm whitespace-nowrap">Tables</button>
//             <button className="px-4 py-2 text-gray-700 rounded-full text-sm whitespace-nowrap">Floor Plan</button>
//             <button className="px-4 py-2 text-gray-700 rounded-full text-sm whitespace-nowrap">Groups</button>
//           </div>
          
//           <div className="grid grid-cols-3 gap-4 mb-6">
//             <div className="text-center">
//               <p className="text-xs text-gray-500">TOTAL TABLES</p>
//               <p className="font-bold text-xl md:text-2xl">25</p>
//             </div>
//             <div className="text-center">
//               <p className="text-xs text-gray-500">TOTAL SEATS</p>
//               <p className="font-bold text-xl md:text-2xl">250</p>
//             </div>
//             <div className="text-center">
//               <p className="text-xs text-gray-500">ASSIGNED</p>
//               <p className="font-bold text-xl md:text-2xl">185</p>
//             </div>
//           </div>
          
//           <div className="border rounded p-2 mb-4">
//             <input 
//               type="text" 
//               placeholder="Filter tables..." 
//               className="w-full p-2 bg-transparent outline-none"
//             />
//           </div>
          
//           <div className="space-y-4 max-h-60 overflow-y-auto">
//             {tables.map(table => (
//               <div key={table.id} className="border rounded-lg overflow-hidden">
//                 <div className="flex justify-between items-center p-4">
//                   <div className="flex items-center space-x-2">
//                     <div className={`w-1 h-12 ${table.colorClass} rounded-full`}></div>
//                     <div className="ml-2">
//                       <h4 className="font-medium">{table.name}</h4>
//                       <p className="text-sm text-gray-600">
//                         {table.totalSeats} seats • {table.assignedSeats} assigned
//                       </p>
//                       <p className="text-sm text-gray-600">{table.fillRate} filled</p>
//                     </div>
//                   </div>
//                   <button className="px-3 py-1 border rounded text-sm">VIEW</button>
//                 </div>
//               </div>
//             ))}
//           </div>
          
//           <button className="w-full mt-6 bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 transition">
//             AUTO-ASSIGN REMAINING GUESTS
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EventDashboard;
import React from 'react';
import { 
  Calendar, 
  Search, 
  UserCheck, 
  PlusCircle 
} from 'lucide-react';
import useEventDashboard from '../../../hooks/useEventDashboard';
import { useNavigate } from 'react-router-dom';
import { useManualCheckIn } from '../../../hooks/useManualCheckIn';
import ManualEntryButton from '../Scanner/ManualEntryButton';
import { guestArray } from '../../../../utils/seedData';

const EventDashboard = () => {
  const navigate = useNavigate();
  const getQRCodePage = () => {
    navigate("/owambe/qrcode");
  }
  const getManualCheckIn = () => {
    navigate("/owambe/manual-check")
  }
  const {
    currentEvent = {
      name: "Deborah & 'Damilare",
      date: "April 26, 2025",
      daysToGo: 32,
      totalGuests: 250,
      confirmedGuests: 185,
      checkedInGuests: 148,
      pendingCheckins: 37
    },
    upcomingEvents = [
      {
        id: 1,
        name: "Deborah & 'Damilare",
        date: "April 26, 2025",
        daysToGo: 32,
        color: "bg-primary-600",
        checkedIn: 148
      },
      {
        id: 2,
        name: "Oando Corporate",
        date: "May 15, 2025",
        daysToGo: 51,
        color: "bg-primary-500",
        checkedIn: 0
      },
      {
        id: 3,
        name: "UNN Graduation",
        date: "July 10, 2025",
        daysToGo: 107,
        color: "bg-primary-400",
        checkedIn: 0
      }
    ],
    pastEvents = [
      {
        id: 4,
        name: "Adebayo Wedding",
        date: "Feb 28, 2025"
      },
      {
        id: 5,
        name: "Ibrahim Corporate Gala",
        date: "Mar 15, 2025"
      }
    ],
    tables = [
      {
        id: 1,
        name: "Table 1 - Family",
        colorClass: "bg-primary-600",
        totalSeats: 10,
        assignedSeats: 10,
        fillRate: "100%"
      },
      {
        id: 2,
        name: "Table 2 - Friends",
        colorClass: "bg-primary-500",
        totalSeats: 10,
        assignedSeats: 8,
        fillRate: "80%"
      },
      {
        id: 3,
        name: "Table 3 - Colleagues",
        colorClass: "bg-primary-400",
        totalSeats: 10,
        assignedSeats: 7,
        fillRate: "70%"
      }
    ]
  } = useEventDashboard() || {};
  const { openManualCheckIn } = useManualCheckIn();

  const handleManualEntry = () => {
    openManualCheckIn(guestArray, (updatedGuests) => {
      // Handle updated guests...
      // setGuests(updatedGuests);
    });
  };

  return (
    <div>
      {/* Event Summary Card */}
      <div className="bg-white dark:bg-neutral-50 rounded-lg shadow p-4 md:p-6 mb-6">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4 gap-4">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-neutral-200 dark:bg-neutral-300 rounded-lg flex items-center justify-center text-lg font-bold">
              LOGO
            </div>
            <div>
              <h3 className="text-xl font-bold text-neutral-800 dark:text-neutral-700">{currentEvent.name}</h3>
              <p className="text-neutral-600 dark:text-neutral-500">{currentEvent.date}</p>
              <p className="text-neutral-600 dark:text-neutral-500">{currentEvent.daysToGo} days until the wedding</p>
            </div>
          </div>
          <button className="text-primary-600 hover:text-primary-700 dark:text-primary-500 dark:hover:text-primary-400 font-medium">
            Change Event
          </button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="bg-neutral-100 dark:bg-neutral-200 p-4 rounded-lg">
            <p className="text-neutral-600 dark:text-neutral-500 text-sm mb-1">Total Guests</p>
            <div className="flex items-baseline">
              <span className="text-2xl md:text-3xl font-bold">{currentEvent.totalGuests}</span>
              <span className="text-neutral-500 dark:text-neutral-400 ml-2 text-sm">people</span>
            </div>
          </div>
          
          <div className="bg-neutral-100 dark:bg-neutral-200 p-4 rounded-lg">
            <p className="text-neutral-600 dark:text-neutral-500 text-sm mb-1">RSVP Responses</p>
            <div className="flex items-baseline">
              <span className="text-2xl md:text-3xl font-bold">{currentEvent.confirmedGuests}</span>
              <span className="text-neutral-500 dark:text-neutral-400 ml-2 text-sm">confirmed</span>
            </div>
          </div>
          
          <div className="bg-neutral-100 dark:bg-neutral-200 p-4 rounded-lg">
            <p className="text-neutral-600 dark:text-neutral-500 text-sm mb-1">Checked In</p>
            <div className="flex items-baseline">
              <span className="text-2xl md:text-3xl font-bold text-success dark:text-success-light">{currentEvent.checkedInGuests}</span>
              <span className="text-neutral-500 dark:text-neutral-400 ml-2 text-sm">people</span>
            </div>
          </div>
          
          <div className="bg-neutral-100 dark:bg-neutral-200 p-4 rounded-lg">
            <p className="text-neutral-600 dark:text-neutral-500 text-sm mb-1">Pending Check-ins</p>
            <div className="flex items-baseline">
              <span className="text-2xl md:text-3xl font-bold text-warning dark:text-warning-light">{currentEvent.pendingCheckins}</span>
              <span className="text-neutral-500 dark:text-neutral-400 ml-2 text-sm">to go</span>
            </div>
          </div>
        </div>
        
        <div className="mt-6">
          <h4 className="font-medium mb-2 text-neutral-800 dark:text-neutral-700">Check-in Progress</h4>
          <div className="w-full bg-neutral-200 dark:bg-neutral-300 rounded-full h-4">
            <div 
              className="bg-success dark:bg-success-light h-4 rounded-full" 
              style={{ width: '80%' }}
            ></div>
          </div>
          <p className="text-sm text-neutral-600 dark:text-neutral-500 mt-1">80% of confirmed guests have checked in</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
          <button className="flex items-center justify-center bg-neutral-100 dark:bg-neutral-200 p-4 rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-300 transition"
            onClick={getQRCodePage}
          >
            <Search size={20} className="mr-2 text-neutral-600 dark:text-neutral-500" />
            <span className="text-neutral-800 dark:text-neutral-700">Scan QR Code</span>
          </button>
          {/* <button className="flex items-center justify-center bg-neutral-100 dark:bg-neutral-200 p-4 rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-300 transition" onClick={getManualCheckIn}>
            <UserCheck size={20} className="mr-2 text-neutral-600 dark:text-neutral-500" />
            <span className="text-neutral-800 dark:text-neutral-700">Manual Check-in</span>
          </button> */}
          <ManualEntryButton onManualEntry={handleManualEntry} size="small" variant="simple"/>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Events Section */}
        <div className="bg-white dark:bg-neutral-50 rounded-lg shadow p-4 md:p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-neutral-800 dark:text-neutral-700">Upcoming Events</h3>
            <button className="text-primary-600 hover:text-primary-700 dark:text-primary-500 dark:hover:text-primary-400 text-sm font-medium">View All</button>
          </div>
          
          <div className="space-y-4">
            {upcomingEvents.map(event => (
              <div key={event.id} className="border dark:border-neutral-300 rounded-lg p-4 flex justify-between items-center">
                <div className="flex items-center">
                  <div className={`${event.color} w-1 h-16 rounded-full mr-4`}></div>
                  <div>
                    <h4 className="font-bold text-neutral-800 dark:text-neutral-700">{event.name}</h4>
                    <p className="text-neutral-600 dark:text-neutral-500 text-sm">{event.date}</p>
                    <p className="text-neutral-500 dark:text-neutral-400 text-sm">{event.daysToGo} days to go</p>
                  </div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-2xl text-neutral-800 dark:text-neutral-700">{event.checkedIn}</div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400">checked in</div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8">
            <h3 className="text-lg font-bold mb-4 text-neutral-800 dark:text-neutral-700">Past Events</h3>
            <div className="space-y-4">
              {pastEvents.map(event => (
                <div key={event.id} className="border dark:border-neutral-300 rounded-lg p-4 flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="bg-neutral-200 dark:bg-neutral-300 w-8 h-8 rounded-full mr-4 flex items-center justify-center">
                      <Calendar size={16} className="text-neutral-700 dark:text-neutral-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-neutral-800 dark:text-neutral-700">{event.name}</h4>
                      <p className="text-neutral-600 dark:text-neutral-500 text-sm">{event.date}</p>
                    </div>
                  </div>
                  <button className="px-3 py-1 border dark:border-neutral-300 rounded text-sm text-neutral-800 dark:text-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-200">VIEW</button>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Seating Management Section */}
        <div className="bg-white dark:bg-neutral-50 rounded-lg shadow p-4 md:p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-neutral-800 dark:text-neutral-700">Seating Management</h3>
            <button className="text-primary-600 hover:text-primary-700 dark:text-primary-500 dark:hover:text-primary-400">
              <PlusCircle size={20} />
            </button>
          </div>
          
          <div className="flex space-x-4 mb-6 overflow-x-auto pb-2">
            <button className="px-4 py-2 bg-primary-600 dark:bg-primary-500 text-white rounded-full text-sm whitespace-nowrap">Tables</button>
            <button className="px-4 py-2 text-neutral-700 dark:text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-200 rounded-full text-sm whitespace-nowrap">Floor Plan</button>
            <button className="px-4 py-2 text-neutral-700 dark:text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-200 rounded-full text-sm whitespace-nowrap">Groups</button>
          </div>
          
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center">
              <p className="text-xs text-neutral-500 dark:text-neutral-400">TOTAL TABLES</p>
              <p className="font-bold text-xl md:text-2xl text-neutral-800 dark:text-neutral-700">25</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-neutral-500 dark:text-neutral-400">TOTAL SEATS</p>
              <p className="font-bold text-xl md:text-2xl text-neutral-800 dark:text-neutral-700">250</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-neutral-500 dark:text-neutral-400">ASSIGNED</p>
              <p className="font-bold text-xl md:text-2xl text-neutral-800 dark:text-neutral-700">185</p>
            </div>
          </div>
          
          <div className="border dark:border-neutral-300 rounded p-2 mb-4">
            <input 
              type="text" 
              placeholder="Filter tables..." 
              className="w-full p-2 bg-transparent outline-none text-neutral-800 dark:text-neutral-700 focus:ring-2 focus:ring-primary-600 dark:focus:ring-primary-500"
            />
          </div>
          
          <div className="space-y-4 max-h-60 overflow-y-auto">
            {tables.map(table => (
              <div key={table.id} className="border dark:border-neutral-300 rounded-lg overflow-hidden">
                <div className="flex justify-between items-center p-4">
                  <div className="flex items-center space-x-2">
                    <div className={`w-1 h-12 ${table.colorClass} rounded-full`}></div>
                    <div className="ml-2">
                      <h4 className="font-medium text-neutral-800 dark:text-neutral-700">{table.name}</h4>
                      <p className="text-sm text-neutral-600 dark:text-neutral-500">
                        {table.totalSeats} seats • {table.assignedSeats} assigned
                      </p>
                      <p className="text-sm text-neutral-600 dark:text-neutral-500">{table.fillRate} filled</p>
                    </div>
                  </div>
                  <button className="px-3 py-1 border dark:border-neutral-300 rounded text-sm text-neutral-800 dark:text-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-200">VIEW</button>
                </div>
              </div>
            ))}
          </div>
          
          <button className="w-full mt-6 bg-primary-600 hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-400 text-white py-3 rounded-lg transition">
            AUTO-ASSIGN REMAINING GUESTS
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventDashboard;