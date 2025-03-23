// import useEventDashboard from "../../../hooks/useEventDashboard";
// import React from 'react';
// import { Calendar, ChevronRight, Users, LayoutGrid, Star, Settings, Menu, X, PlusCircle, Search, ChevronsLeft, ChevronsRight, UserCheck, Loader, MapPin, BarChart2 } from 'lucide-react';

// const EventAnalytics = () => {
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
//     return (
//       <div className="bg-white rounded-lg shadow p-6">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-2xl font-bold">Analytics</h2>
//           <div className="border rounded-md overflow-hidden">
//             <select className="border-none bg-transparent p-2 outline-none">
//               <option>Past 30 days</option>
//               <option>Past 3 months</option>
//               <option>Past 6 months</option>
//               <option>All time</option>
//             </select>
//           </div>
//         </div>

//         <div className="mb-8">
//           <h3 className="font-medium mb-4">Event Performance</h3>
//           <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
//             <p className="text-gray-400">Line chart showing RSVPs and check-ins over time</p>
//           </div>

//           <div className="flex justify-center space-x-8 mt-4">
//             <div className="flex items-center">
//               <span className="h-3 w-3 rounded-full bg-red-500 mr-2"></span>
//               <span className="text-sm text-gray-600">RSVPs</span>
//             </div>
//             <div className="flex items-center">
//               <span className="h-3 w-3 rounded-full bg-green-500 mr-2"></span>
//               <span className="text-sm text-gray-600">Check-ins</span>
//             </div>
//           </div>
//         </div>

//         <div className="mb-8">
//           <h3 className="font-medium mb-4">Key Metrics</h3>
//           <div className="grid grid-cols-2 gap-4">
//             {keyMetrics.map((metric, index) => (
//               <div key={index} className="border rounded-lg p-4">
//                 <h4 className="text-gray-600 text-sm">{metric.name}</h4>
//                 <div className="flex items-baseline mt-1">
//                   <span className="text-3xl font-bold">{metric.value}</span>
//                   <span className={`ml-2 text-sm ${metric.isPositive ? 'text-green-500' : 'text-red-500'}`}>
//                     {metric.change}
//                   </span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         <div>
//           <h3 className="font-medium mb-4">Your Top Events</h3>
//           <div className="space-y-4">
//             <div className="border rounded-lg p-4 flex justify-between items-center">
//               <div className="flex items-center">
//                 <div className="bg-gray-200 w-10 h-10 rounded-lg mr-4 flex items-center justify-center">
//                   <Calendar size={20} />
//                 </div>
//                 <div>
//                   <h4 className="font-bold">Ibrahim Corporate Gala</h4>
//                   <p className="text-gray-600 text-sm">Mar 15 • 98% check-in rate</p>
//                 </div>
//               </div>
//             </div>
//             <div className="border rounded-lg p-4 flex justify-between items-center">
//               <div className="flex items-center">
//                 <div className="bg-gray-200 w-10 h-10 rounded-lg mr-4 flex items-center justify-center">
//                   <Calendar size={20} />
//                 </div>
//                 <div>
//                   <h4 className="font-bold">Adebayo Wedding</h4>
//                   <p className="text-gray-600 text-sm">Feb 28 • 95% check-in rate</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   };
// export default EventAnalytics;
import useEventDashboard from "../../../hooks/useEventDashboard";
import React from "react";
import {
  Calendar,
  ChevronRight,
  Users,
  LayoutGrid,
  Star,
  Settings,
  Menu,
  X,
  PlusCircle,
  Search,
  ChevronsLeft,
  ChevronsRight,
  UserCheck,
  Loader,
  MapPin,
  BarChart2,
} from "lucide-react";

const EventAnalytics = () => {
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
    assignGuestToTable,
  } = useEventDashboard();
  return (
    <div className="bg-white dark:bg-black dark:border dark:border-neutral-800 rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">
          Analytics
        </h2>
        {/* <div className="border dark:border-neutral-300 rounded-md overflow-hidden">
            <select className="border-none bg-transparent dark:text-white p-2 outline-none">
              <option>Past 30 days</option>
              <option>Past 3 months</option>
              <option>Past 6 months</option>
              <option>All time</option>
            </select>
          </div> */}
        <div className="border dark:border-neutral-300 rounded-md overflow-hidden">
          <select className="border-none bg-transparent dark:text-white p-2 outline-none focus:ring-2 focus:ring-primary-600 dark:focus:ring-primary-500">
            <option>Past 30 days</option>
            <option>Past 3 months</option>
            <option>Past 6 months</option>
            <option>All time</option>
          </select>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="font-medium mb-4 text-neutral-800 dark:text-neutral-200">
          Event Performance
        </h3>
        <div className="h-64 bg-neutral-50 dark:bg-neutral-800 rounded-lg flex items-center justify-center">
          <p className="text-neutral-400 dark:text-neutral-500">
            Line chart showing RSVPs and check-ins over time
          </p>
        </div>

        <div className="flex justify-center space-x-8 mt-4">
          <div className="flex items-center">
            <span className="h-3 w-3 rounded-full bg-primary-600 dark:bg-primary-500 mr-2"></span>
            <span className="text-sm text-neutral-600 dark:text-neutral-400">
              RSVPs
            </span>
          </div>
          <div className="flex items-center">
            <span className="h-3 w-3 rounded-full bg-success dark:bg-success-light mr-2"></span>
            <span className="text-sm text-neutral-600 dark:text-neutral-400">
              Check-ins
            </span>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="font-medium mb-4 text-neutral-800 dark:text-neutral-200">
          Key Metrics
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {keyMetrics.map((metric, index) => (
            <div
              key={index}
              className="border dark:border-neutral-400 rounded-lg p-4 dark:bg-neutral-100"
            >
              <h4 className="text-neutral-600 dark:text-neutral-400 text-sm">
                {metric.name}
              </h4>
              <div className="flex items-baseline mt-1">
                <span className="text-3xl font-bold text-neutral-900 dark:text-white">
                  {metric.value}
                </span>
                <span
                  className={`ml-2 text-sm ${
                    metric.isPositive
                      ? "text-success dark:text-success-light"
                      : "text-error dark:text-error-light"
                  }`}
                >
                  {metric.change}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-medium mb-4 text-neutral-800 dark:text-neutral-200">
          Your Top Events
        </h3>
        <div className="space-y-4">
          <div className="border dark:border-neutral-400 rounded-lg p-4 flex justify-between items-center dark:bg-neutral-100">
            <div className="flex items-center">
              <div className="bg-neutral-200 dark:bg-neutral-700 w-10 h-10 rounded-lg mr-4 flex items-center justify-center text-neutral-700 dark:text-neutral-300">
                <Calendar size={20} />
              </div>
              <div>
                <h4 className="font-bold text-neutral-900 dark:text-white">
                  Ibrahim Corporate Gala
                </h4>
                <p className="text-neutral-600 text-sm">
                  Mar 15 • 98% check-in rate
                </p>
              </div>
            </div>
          </div>
          <div className="border dark:border-neutral-400 rounded-lg p-4 flex justify-between items-center dark:bg-neutral-100">
            <div className="flex items-center">
              <div className="bg-neutral-200 dark:bg-neutral-700 w-10 h-10 rounded-lg mr-4 flex items-center justify-center text-neutral-700 dark:text-neutral-300">
                <Calendar size={20} />
              </div>
              <div>
                <h4 className="font-bold text-neutral-900 dark:text-white">
                  Adebayo Wedding
                </h4>
                <p className="text-neutral-600 text-sm">
                  Feb 28 • 95% check-in rate
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default EventAnalytics;
