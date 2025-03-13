// import React, { useState, useEffect } from 'react';
// import { 
//   Calendar, 
//   ChevronRight, 
//   Users, 
//   LayoutGrid, 
//   Star, 
//   Settings, 
//   Menu, 
//   X, 
//   PlusCircle, 
//   Search, 
//   ChevronsLeft, 
//   ChevronsRight, 
//   UserCheck, 
//   Loader, 
//   MapPin, 
//   BarChart2,
//   Camera,
//   Check,
//   Clock,
//   ChevronDown,
//   Mail,
//   Phone,
//   Download,
//   Clipboard,
//   ChevronLeft,
//   GraduationCap,
//   BookOpen
// } from 'lucide-react';

// const EventManagementApp = () => {
//   const [activeTab, setActiveTab] = useState('dashboard');
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [viewMode, setViewMode] = useState('desktop');
//   const [scannerActive, setScannerActive] = useState(false);
//   const [offlineMode, setOfflineMode] = useState(false);
  
//   // Current event state
//   const [currentEvent, setCurrentEvent] = useState({
//     name: "Deborah & 'Damilare",
//     date: "April 26, 2025",
//     daysToGo: 32,
//     totalGuests: 250,
//     confirmedGuests: 185,
//     checkedInGuests: 148,
//     pendingCheckins: 37
//   });

//   // Upcoming events data
//   const upcomingEvents = [
//     {
//       id: 1,
//       name: "Deborah & 'Damilare",
//       date: "April 26, 2025",
//       daysToGo: 32,
//       checkedIn: 148,
//       color: 'bg-red-500'
//     },
//     {
//       id: 2,
//       name: "Oando Corporate",
//       date: "May 15, 2025",
//       daysToGo: 51,
//       checkedIn: 0,
//       color: 'bg-green-500'
//     },
//     {
//       id: 3,
//       name: "UNN Graduation",
//       date: "July 10, 2025",
//       daysToGo: 107,
//       checkedIn: 0,
//       color: 'bg-blue-500'
//     }
//   ];

//   // Past events data
//   const pastEvents = [
//     {
//       id: 4,
//       name: "Adebayo Wedding",
//       date: "Feb 28, 2025",
//       checkinRate: "95%"
//     },
//     {
//       id: 5,
//       name: "Ibrahim Corporate Gala",
//       date: "Mar 15, 2025",
//       checkinRate: "98%"
//     }
//   ];

//   // Tables data
//   const tables = [
//     {
//       id: 1,
//       name: "VIP Table",
//       totalSeats: 10,
//       assignedSeats: 10,
//       fillRate: "100%",
//       colorClass: "bg-green-500"
//     },
//     {
//       id: 2,
//       name: "Family Table",
//       totalSeats: 10,
//       assignedSeats: 10,
//       fillRate: "100%",
//       colorClass: "bg-green-500"
//     },
//     {
//       id: 3,
//       name: "Friends Table",
//       totalSeats: 10,
//       assignedSeats: 8,
//       fillRate: "80%",
//       colorClass: "bg-yellow-500"
//     },
//     {
//       id: 4,
//       name: "Colleagues Table",
//       totalSeats: 10,
//       assignedSeats: 5,
//       fillRate: "50%",
//       colorClass: "bg-red-500"
//     }
//   ];

//   // VIPs data
//   const vips = [
//     {
//       id: 1,
//       name: "Chief Adebayo",
//       status: "Checked in at 2:34 PM",
//       category: "diamond"
//     },
//     {
//       id: 2,
//       name: "Hon. Minister Ibrahim",
//       status: "Checked in at 2:45 PM",
//       category: "diamond"
//     },
//     {
//       id: 3,
//       name: "Dr. Adekunle",
//       status: "Expected at 3:00 PM",
//       category: "gold"
//     },
//     {
//       id: 4,
//       name: "Chief Mrs. Okafor",
//       status: "Expected at 3:15 PM",
//       category: "gold"
//     }
//   ];

//   // Aso-ebi data
//   const asoEbi = [
//     {
//       id: 1,
//       name: "Royal Purple Aso-oke",
//       type: "For Women",
//       price: "₦15,000 per pack",
//       totalOrders: 105,
//       collected: 90,
//       color: "bg-purple-900"
//     },
//     {
//       id: 2,
//       name: "Navy Blue George",
//       type: "For Men",
//       price: "₦12,000 per pack",
//       totalOrders: 51,
//       collected: 37,
//       color: "bg-blue-900"
//     }
//   ];

//   // Guest data for the Guest Management page
//   const guests = [
//     {
//       id: 1,
//       name: "Oluwafemi Adeyemi",
//       code: "3B2",
//       group: "Family",
//       table: "Family Table",
//       status: "Checked In",
//       time: "2:34 PM"
//     },
//     {
//       id: 2,
//       name: "Yewande Adeyemi",
//       code: "3B3",
//       group: "Family",
//       table: "Family Table",
//       status: "Checked In",
//       time: "2:34 PM"
//     },
//     {
//       id: 3,
//       name: "Dami Adeyemi",
//       code: "3B4",
//       group: "Family",
//       table: "Family Table",
//       status: "Checked In",
//       time: "2:34 PM"
//     },
//     {
//       id: 4,
//       name: "Emeka Okafor",
//       code: "4C1",
//       group: "Friends",
//       table: "Friends Table",
//       status: "Pending",
//       time: ""
//     },
//     {
//       id: 5,
//       name: "Funke Akindele",
//       code: "1A2",
//       group: "VIP",
//       table: "VIP Table",
//       status: "Checked In",
//       time: "1:45 PM"
//     }
//   ];

//   // Event venues data
//   const venues = [
//     {
//       id: 1,
//       name: "St. Paul's Cathedral",
//       address: "123 Church Road, Lagos",
//       time: "2:00 PM",
//       type: "Ceremony"
//     },
//     {
//       id: 2,
//       name: "Radisson Blu Hotel",
//       address: "Victoria Island, Lagos",
//       time: "4:00 PM",
//       type: "Reception"
//     }
//   ];

//   // Analytics data
//   const keyMetrics = [
//     {
//       name: "Confirmation Rate",
//       value: "74%",
//       change: "+12%",
//       isPositive: true
//     },
//     {
//       name: "Avg. Check-in Time",
//       value: "3.2s",
//       change: "-0.8s",
//       isPositive: true
//     },
//     {
//       name: "Attendance Rate",
//       value: "85%",
//       change: "+5%",
//       isPositive: true
//     },
//     {
//       name: "Guest Satisfaction",
//       value: "4.8",
//       change: "+0.3",
//       isPositive: true
//     }
//   ];

//   // Check screen size on mount and resize
//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth < 768) {
//         setViewMode('mobile');
//         setSidebarCollapsed(true);
//       } else {
//         setViewMode('desktop');
//       }
//     };
    
//     handleResize(); // Run once on mount
//     window.addEventListener('resize', handleResize);
    
//     return () => {
//       window.removeEventListener('resize', handleResize);
//     };
//   }, []);

//   // Render Dashboard
//   const renderDashboard = () => {
//     return (
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         <div className="bg-white rounded-lg shadow p-6 col-span-1 lg:col-span-2">
//           <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
//             <div className="flex items-center space-x-4 mb-4 sm:mb-0">
//               <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center text-lg font-bold">
//                 LOGO
//               </div>
//               <div>
//                 <h3 className="text-xl font-bold">{currentEvent.name}</h3>
//                 <p className="text-gray-600">{currentEvent.date}</p>
//                 <p className="text-gray-600">{currentEvent.daysToGo} days until the wedding</p>
//               </div>
//             </div>
//             <button className="text-red-500 hover:text-red-600 font-medium">
//               Change Event
//             </button>
//           </div>
          
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-6">
//             <div className="bg-gray-50 p-4 rounded-lg">
//               <p className="text-gray-600 text-sm mb-1">Total Guests</p>
//               <div className="flex items-baseline">
//                 <span className="text-3xl font-bold">{currentEvent.totalGuests}</span>
//                 <span className="text-gray-500 ml-2 text-sm">people</span>
//               </div>
//             </div>
            
//             <div className="bg-gray-50 p-4 rounded-lg">
//               <p className="text-gray-600 text-sm mb-1">RSVP Responses</p>
//               <div className="flex items-baseline">
//                 <span className="text-3xl font-bold">{currentEvent.confirmedGuests}</span>
//                 <span className="text-gray-500 ml-2 text-sm">confirmed</span>
//               </div>
//             </div>
            
//             <div className="bg-gray-50 p-4 rounded-lg">
//               <p className="text-gray-600 text-sm mb-1">Checked In</p>
//               <div className="flex items-baseline">
//                 <span className="text-3xl font-bold text-green-600">{currentEvent.checkedInGuests}</span>
//                 <span className="text-gray-500 ml-2 text-sm">people</span>
//               </div>
//             </div>
            
//             <div className="bg-gray-50 p-4 rounded-lg">
//               <p className="text-gray-600 text-sm mb-1">Pending Check-ins</p>
//               <div className="flex items-baseline">
//                 <span className="text-3xl font-bold text-orange-500">{currentEvent.pendingCheckins}</span>
//                 <span className="text-gray-500 ml-2 text-sm">to go</span>
//               </div>
//             </div>
//           </div>
          
//           <div className="mt-6">
//             <h4 className="font-medium mb-2">Check-in Progress</h4>
//             <div className="w-full bg-gray-200 rounded-full h-4">
//               <div 
//                 className="bg-green-500 h-4 rounded-full" 
//                 style={{ width: '80%' }}
//               ></div>
//             </div>
//             <p className="text-sm text-gray-600 mt-1">80% of confirmed guests have checked in</p>
//           </div>
          
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
//             <button 
//               className="flex items-center justify-center bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition"
//               onClick={() => {
//                 setActiveTab('check-in');
//                 setScannerActive(true);
//               }}
//             >
//               <Search size={20} className="mr-2 text-gray-600" />
//               <span>Scan QR Code</span>
//             </button>
//             <button 
//               className="flex items-center justify-center bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition"
//               onClick={() => setActiveTab('check-in')}
//             >
//               <UserCheck size={20} className="mr-2 text-gray-600" />
//               <span>Manual Check-in</span>
//             </button>
//           </div>
//         </div>
        
//         <div className="bg-white rounded-lg shadow p-6">
//           <div className="flex justify-between items-center mb-4">
//             <h3 className="text-lg font-bold">Upcoming Events</h3>
//             <button 
//               className="text-blue-600 hover:text-blue-700 text-sm font-medium"
//               onClick={() => setActiveTab('event-manager')}
//             >
//               View All
//             </button>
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
        
//         <div className="bg-white rounded-lg shadow p-6">
//           <div className="flex justify-between items-center mb-4">
//             <h3 className="text-lg font-bold">Seating Management</h3>
//             <button className="text-red-500 hover:text-red-600">
//               <PlusCircle size={20} />
//             </button>
//           </div>
          
//           <div className="flex flex-wrap space-x-0 space-y-2 sm:space-y-0 sm:space-x-4 mb-6">
//             <button className="px-4 py-2 bg-red-500 text-white rounded-full text-sm">Tables</button>
//             <button className="px-4 py-2 text-gray-700 rounded-full text-sm">Floor Plan</button>
//             <button className="px-4 py-2 text-gray-700 rounded-full text-sm">Groups</button>
//           </div>
          
//           <div className="grid grid-cols-3 gap-4 mb-6">
//             <div className="text-center">
//               <p className="text-xs text-gray-500">TOTAL TABLES</p>
//               <p className="font-bold text-2xl">25</p>
//             </div>
//             <div className="text-center">
//               <p className="text-xs text-gray-500">TOTAL SEATS</p>
//               <p className="font-bold text-2xl">250</p>
//             </div>
//             <div className="text-center">
//               <p className="text-xs text-gray-500">ASSIGNED</p>
//               <p className="font-bold text-2xl">185</p>
//             </div>
//           </div>
          
//           <div className="border rounded p-2 mb-4">
//             <input 
//               type="text" 
//               placeholder="Filter tables..." 
//               className="w-full p-2 bg-transparent outline-none"
//             />
//           </div>
          
//           <div className="space-y-4">
//             {tables.map(table => (
//               <div key={table.id} className="border rounded-lg overflow-hidden">
//                 <div className="flex justify-between items-center p-4">
//                   <div>
//                     <div className="flex items-center space-x-2">
//                       <div className={`w-1 h-12 ${table.colorClass} rounded-full`}></div>
//                       <div className="ml-2">
//                         <h4 className="font-medium">{table.name}</h4>
//                         <p className="text-sm text-gray-600">
//                           {table.totalSeats} seats • {table.assignedSeats} assigned
//                         </p>
//                         <p className="text-sm text-gray-600">{table.fillRate} filled</p>
//                       </div>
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
//     );
//   };

//   // Analytics Page
//   const renderAnalytics = () => {
//     return (
//       <div className="bg-white rounded-lg shadow p-6">
//         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
//           <h2 className="text-xl md:text-2xl font-bold mb-4 sm:mb-0">Analytics</h2>
//           <div className="border rounded-md overflow-hidden w-full sm:w-auto">
//             <select className="border-none bg-transparent p-2 outline-none w-full">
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
//             <p className="text-gray-400 text-center px-4">Line chart showing RSVPs and check-ins over time</p>
//           </div>
          
//           <div className="flex justify-center space-x-4 sm:space-x-8 mt-4 flex-wrap">
//             <div className="flex items-center">
//               <span className="h-3 w-3 rounded-full bg-red-500 mr-2"></span>
//               <span className="text-sm text-gray-600">RSVPs</span>
//             </div>
//             <div className="flex items-center mt-2 sm:mt-0">
//               <span className="h-3 w-3 rounded-full bg-green-500 mr-2"></span>
//               <span className="text-sm text-gray-600">Check-ins</span>
//             </div>
//           </div>
//         </div>
        
//         <div className="mb-8">
//           <h3 className="font-medium mb-4">Key Metrics</h3>
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//             {keyMetrics.map((metric, index) => (
//               <div key={index} className="border rounded-lg p-4">
//                 <h4 className="text-gray-600 text-sm">{metric.name}</h4>
//                 <div className="flex items-baseline mt-1">
//                   <span className="text-2xl md:text-3xl font-bold">{metric.value}</span>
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

//   // Settings Page
//   const renderSettings = () => {
//     return (
//       <div className="bg-white rounded-lg shadow p-6">
//         <h2 className="text-xl md:text-2xl font-bold mb-6">Settings</h2>
        
//         <div className="space-y-8">
//           <div>
//             <h3 className="text-lg font-medium mb-4">Account Settings</h3>
//             <div className="border rounded-lg p-4 md:p-6">
//               <div className="flex flex-col md:flex-row md:items-center mb-6">
//                 <div className="w-16 h-16 bg-gray-200 rounded-full mb-4 md:mb-0"></div>
//                 <div className="md:ml-4 mb-4 md:mb-0">
//                   <h4 className="font-bold">Admin User</h4>
//                   <p className="text-gray-600">admin@owambepro.com</p>
//                 </div>
//                 <button className="md:ml-auto px-4 py-2 border rounded-lg hover:bg-gray-50">
//                   Change Photo
//                 </button>
//               </div>
              
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div>
//                   <label className="block text-gray-700 mb-2">Full Name</label>
//                   <input 
//                     type="text" 
//                     className="w-full border rounded-lg p-2" 
//                     defaultValue="Admin User"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-gray-700 mb-2">Email Address</label>
//                   <input 
//                     type="email" 
//                     className="w-full border rounded-lg p-2" 
//                     defaultValue="admin@owambepro.com"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-gray-700 mb-2">Phone Number</label>
//                   <input 
//                     type="tel" 
//                     className="w-full border rounded-lg p-2" 
//                     defaultValue="+234 800 123 4567"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-gray-700 mb-2">Language</label>
//                   <select className="w-full border rounded-lg p-2">
//                     <option>English</option>
//                     <option>Yoruba</option>
//                     <option>Igbo</option>
//                     <option>Hausa</option>
//                   </select>
//                 </div>
//               </div>
              
//               <div className="mt-6 flex justify-end">
//                 <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">
//                   Save Changes
//                 </button>
//               </div>
//             </div>
//           </div>
          
//           <div>
//             <h3 className="text-lg font-medium mb-4">Event Settings</h3>
//             <div className="border rounded-lg p-4 md:p-6">
//               <div className="flex flex-col md:flex-row md:items-center mb-6">
//                 <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center text-lg font-bold mb-4 md:mb-0">
//                   LOGO
//                 </div>
//                 <div className="md:ml-4 mb-4 md:mb-0">
//                   <h4 className="font-bold">Owambe Pro Events</h4>
//                   <p className="text-gray-600">Premium Event Management</p>
//                 </div>
//                 <button className="md:ml-auto px-4 py-2 border rounded-lg hover:bg-gray-50">
//                   Change Logo
//                 </button>
//               </div>
              
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div>
//                   <label className="block text-gray-700 mb-2">Default Event Type</label>
//                   <select className="w-full border rounded-lg p-2">
//                     <option>Wedding</option>
//                     <option>Corporate Event</option>
//                     <option>Birthday</option>
//                     <option>Other</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-gray-700 mb-2">Default Time Zone</label>
//                   <select className="w-full border rounded-lg p-2">
//                     <option>Africa/Lagos (GMT+1)</option>
//                     <option>Africa/Accra (GMT+0)</option>
//                     <option>Europe/London (GMT+0)</option>
//                     <option>America/New_York (GMT-5)</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-gray-700 mb-2">Default Currency</label>
//                   <select className="w-full border rounded-lg p-2">
//                     <option>Nigerian Naira (₦)</option>
//                     <option>US Dollar ($)</option>
//                     <option>Euro (€)</option>
//                     <option>British Pound (£)</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-gray-700 mb-2">Email Notifications</label>
//                   <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 mt-2">
//                     <label className="flex items-center">
//                       <input type="checkbox" className="mr-2" defaultChecked />
//                       <span>Guest RSVPs</span>
//                     </label>
//                     <label className="flex items-center">
//                       <input type="checkbox" className="mr-2" defaultChecked />
//                       <span>Check-ins</span>
//                     </label>
//                   </div>
//                 </div>
//               </div>
              
//               <div className="mt-6 flex justify-end">
//                 <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">
//                   Save Changes
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   };
  
//   // Event Manager Page (from Image 9)
//   const renderEventManager = () => {
//     return (
//       <div className="bg-white rounded-lg shadow p-6">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-xl md:text-2xl font-bold">Event Manager</h2>
//           <button className="text-red-500 hover:text-red-600">
//             <PlusCircle size={20} />
//           </button>
//         </div>
        
//         <div className="mb-6">
//           <h3 className="text-lg font-bold mb-4">Upcoming Events</h3>
//           <div className="space-y-4">
//             {upcomingEvents.map(event => (
//               <div key={event.id} className="border rounded-lg overflow-hidden">
//                 <div className="flex flex-col sm:flex-row justify-between">
//                   <div className="flex p-4">
//                     <div className={`${event.color} w-1 sm:w-1 h-full rounded-full mr-4`}></div>
//                     <div className="flex-1">
//                       <div className="flex items-start">
//                         <div className="bg-gray-100 w-10 h-10 rounded-lg flex items-center justify-center mr-3">
//                           {event.id === 1 ? <Calendar size={20} /> : 
//                            event.id === 2 ? <BookOpen size={20} /> : 
//                            <GraduationCap size={20} />}
//                         </div>
//                         <div>
//                           <h4 className="font-bold">{event.name}</h4>
//                           <p className="text-gray-600 text-sm">{event.date}</p>
//                           <p className="text-gray-500 text-sm">{event.daysToGo} days to go</p>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="p-4 flex items-center justify-center bg-gray-50">
//                     <div className="text-center">
//                       <div className="font-bold text-2xl">{event.checkedIn}</div>
//                       <div className="text-xs text-gray-500">checked in</div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
        
//         <div className="mb-6">
//           <h3 className="text-lg font-bold mb-4">Past Events</h3>
//           <div className="space-y-4">
//             {pastEvents.map(event => (
//               <div key={event.id} className="border rounded-lg p-4 flex justify-between items-center">
//                 <div className="flex items-center">
//                   <div className="bg-gray-200 w-10 h-10 rounded-lg mr-4 flex items-center justify-center">
//                     <Calendar size={20} />
//                   </div>
//                   <div>
//                     <h4 className="font-bold">{event.name}</h4>
//                     <p className="text-gray-600 text-sm">{event.date}</p>
//                   </div>
//                 </div>
//                 <button className="px-3 py-1 border rounded text-sm">VIEW</button>
//               </div>
//             ))}
//           </div>
//         </div>
        
//         <button className="w-full mt-4 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition">
//           CREATE NEW EVENT
//         </button>
//       </div>
//     );
//   };
  
//   // Group Check-in Screen (from Image 8)
//   const renderGroupCheckin = () => {
//     return (
//       <div className="max-w-lg mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
//         <div className="bg-black text-white p-6 text-center">
//           <h2 className="text-2xl font-bold mb-2">Deborah & 'Damilare</h2>
//           <div className="inline-block bg-gray-800 px-4 py-1 rounded-full text-sm">APRIL 26</div>
//         </div>
        
//         <div className="p-6">
//           <h3 className="text-xl font-bold mb-6 text-center">Group Check-in</h3>
          
//           <div className="mb-6">
//             <h4 className="text-sm font-medium text-gray-500 mb-2">Primary Guest</h4>
//             <div className="flex items-center p-4 border rounded-lg">
//               <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mr-4">
//                 <span className="font-medium">OA</span>
//               </div>
//               <div>
//                 <h5 className="font-medium">Oluwafemi Adeyemi</h5>
//                 <p className="text-sm text-gray-600">Guest Code: 3B2</p>
//                 <p className="text-sm text-gray-600">Group Size: 3</p>
//               </div>
//             </div>
//           </div>
          
//           <div className="mb-6">
//             <div className="flex justify-between items-center mb-2">
//               <h4 className="text-sm font-medium text-gray-500">Additional Guests</h4>
//               <button className="text-red-500 text-sm">Add</button>
//             </div>
            
//             <div className="space-y-3">
//               <div className="flex items-center justify-between p-4 border rounded-lg">
//                 <div className="flex items-center">
//                   <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mr-4">
//                     <span className="font-medium">YA</span>
//                   </div>
//                   <div>
//                     <h5 className="font-medium">Yewande Adeyemi</h5>
//                     <p className="text-sm text-gray-600">Spouse</p>
//                   </div>
//                 </div>
//                 <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-600">
//                   <Check size={14} />
//                 </div>
//               </div>
              
//               <div className="flex items-center justify-between p-4 border rounded-lg">
//                 <div className="flex items-center">
//                   <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mr-4">
//                     <span className="font-medium">DA</span>
//                   </div>
//                   <div>
//                     <h5 className="font-medium">Dami Adeyemi</h5>
//                     <p className="text-sm text-gray-600">Child</p>
//                   </div>
//                 </div>
//                 <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-600">
//                   <Check size={14} />
//                 </div>
//               </div>
              
//               <div className="flex items-center justify-between p-4 border rounded-lg">
//                 <div className="flex items-center">
//                   <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mr-4">
//                     <span className="font-medium">+</span>
//                   </div>
//                   <div>
//                     <h5 className="font-medium">Add Unregistered Guest</h5>
//                     <p className="text-sm text-gray-600">Not on guest list</p>
//                   </div>
//                 </div>
//                 <div className="w-6 h-6 border border-red-500 rounded-full"></div>
//               </div>
//             </div>
//           </div>
          
//           <div className="mb-6">
//             <h4 className="text-sm font-medium text-gray-500 mb-2">Seating</h4>
//             <div className="flex items-center justify-between p-4 border rounded-lg">
//               <div className="flex items-center">
//                 <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mr-4">
//                   <span className="font-medium">7</span>
//                 </div>
//                 <div>
//                   <h5 className="font-medium">Family Table</h5>
//                   <p className="text-sm text-gray-600">Seats 3-5</p>
//                 </div>
//               </div>
//               <button className="text-sm text-blue-600">MAP</button>
//             </div>
//           </div>
          
//           <button className="w-full py-4 bg-green-500 text-white rounded-lg font-medium">
//             CHECK IN GROUP (3)
//           </button>
//         </div>
//       </div>
//     );
//   };

//   // Check-in Mode (from Image 5)
//   const renderCheckInMode = () => {
//     return (
//       <div className="max-w-lg mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
//         <div className="p-6">
//           <h2 className="text-xl font-bold mb-6 text-center">Check-in Mode</h2>
          
//           <div className="border rounded-lg p-4 mb-6">
//             <div className="flex items-center mb-4">
//               <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center text-lg font-bold mr-4">
//                 LOGO
//               </div>
//               <div>
//                 <h3 className="text-xl font-bold">Deborah & 'Damilare</h3>
//                 <p className="text-gray-600">Traditional Ceremony</p>
//                 <p className="text-gray-600">St. Paul's Cathedral</p>
//               </div>
//             </div>
            
//             <div className="flex justify-between items-center">
//               <div className="text-center">
//                 <div className="flex items-center justify-center">
//                   <Check size={16} className="text-green-500 mr-1" />
//                   <p className="text-gray-600 text-sm">Checked In</p>
//                 </div>
//                 <p className="text-2xl font-bold">148</p>
//               </div>
              
//               <div className="text-center">
//                 <div className="flex items-center justify-center">
//                   <Users size={16} className="text-gray-500 mr-1" />
//                   <p className="text-gray-600 text-sm">Expected</p>
//                 </div>
//                 <p className="text-2xl font-bold">185</p>
//               </div>
              
//               <div className="text-center">
//                 <div className="flex items-center justify-center">
//                   <BarChart2 size={16} className="text-gray-500 mr-1" />
//                   <p
//   const renderSeating = () => {
//     return (
//       <div className="bg-white rounded-lg shadow p-6">
//         <div className="flex justify-between items-center mb-4">
//           <h3 className="text-xl md:text-2xl font-bold">Seating Management</h3>
//           <button className="text-red-500 hover:text-red-600">
//             <PlusCircle size={20} />
//           </button>
//         </div>
        
//         <div className="flex flex-wrap space-x-0 space-y-2 sm:space-y-0 sm:space-x-4 mb-6">
//           <button className="px-4 py-2 bg-red-500 text-white rounded-full text-sm">Tables</button>
//           <button className="px-4 py-2 text-gray-700 rounded-full text-sm">Floor Plan</button>
//           <button className="px-4 py-2 text-gray-700 rounded-full text-sm">Groups</button>
//         </div>
        
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
//           <div className="text-center">
//             <p className="text-xs text-gray-500">TOTAL TABLES</p>
//             <p className="font-bold text-2xl">25</p>
//           </div>
//           <div className="text-center">
//             <p className="text-xs text-gray-500">TOTAL SEATS</p>
//             <p className="font-bold text-2xl">250</p>
//           </div>
//           <div className="text-center">
//             <p className="text-xs text-gray-500">ASSIGNED</p>
//             <p className="font-bold text-2xl">185</p>
//           </div>
//         </div>
        
//         <div className="border rounded p-2 mb-4">
//           <input 
//             type="text" 
//             placeholder="Filter tables..." 
//             className="w-full p-2 bg-transparent outline-none"
//           />
//         </div>
        
//         <div className="space-y-4">
//           {tables.map(table => (
//             <div key={table.id} className="border rounded-lg overflow-hidden">
//               <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4">
//                 <div className="mb-3 sm:mb-0">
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
//                 </div>
//                 <div className="flex space-x-2 w-full sm:w-auto justify-end">
//                   <button className="px-3 py-1 border rounded text-sm">VIEW</button>
//                   <button className="px-3 py-1 border rounded text-sm">EDIT</button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
        
//         <button className="w-full mt-6 bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 transition">
//           AUTO-ASSIGN REMAINING GUESTS
//         </button>
//       </div>
//     );
//   };

//   // Render Aso-Ebi Management
//   const renderAsoEbi = () => {
//     return (
//       <div className="bg-white rounded-lg shadow p-6">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-xl md:text-2xl font-bold">Aso-ebi Management</h2>
//           <button className="text-red-500 hover:text-red-600">
//             <PlusCircle size={20} />
//           </button>
//         </div>
        
//         <div className="grid grid-cols-3 gap-4 mb-6">
//           <div className="text-center">
//             <p className="text-xs text-gray-500">TOTAL ORDERS</p>
//             <div className="flex items-center justify-center">
//               <span className="font-bold text-xl md:text-2xl">156</span>
//               <span className="ml-2 text-green-500">✓</span>
//             </div>
//           </div>
//           <div className="text-center">
//             <p className="text-xs text-gray-500">COLLECTED</p>
//             <p className="font-bold text-xl md:text-2xl">127</p>
//           </div>
//           <div className="text-center">
//             <p className="text-xs text-gray-500">PENDING</p>
//             <p className="font-bold text-xl md:text-2xl">29</p>
//           </div>
//         </div>
        
//         <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
//           <div className="bg-green-500 h-2 rounded-full" style={{ width: '81%' }}></div>
//         </div>
//         <p className="text-sm text-gray-600 mb-8">81% of aso-ebi orders collected</p>
        
//         <h3 className="text-lg font-bold mb-4">Fabric Types</h3>
//         <div className="space-y-4 mb-8">
//           {asoEbi.map(item => (
//             <div key={item.id} className="border rounded-lg p-4">
//               <div className="flex items-center">
//                 <div className={`w-12 h-12 ${item.color} rounded mr-4`}></div>
//                 <div>
//                   <h4 className="font-bold">{item.name}</h4>
//                   <p className="text-sm text-gray-600">{item.type} • {item.price}</p>
//                   <p className="text-sm text-gray-600">{item.totalOrders} orders • {item.collected} collected</p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
        
//         <h3 className="text-lg font-bold mb-4">Collection Schedule</h3>
//         <div className="space-y-4 mb-8">
//           <div className="border rounded-lg p-4 flex justify-between items-center">
//             <div className="flex items-center">
//               <div className="bg-gray-200 w-8 h-8 rounded-full mr-4 flex items-center justify-center">
//                 <MapPin size={16} />
//               </div>
//               <div>
//                 <h4 className="font-bold">Lagos Collection</h4>
//                 <p className="text-gray-600 text-sm">April 5, 9:00 AM - 5:00 PM</p>
//               </div>
//             </div>
//             <button className="px-3 py-1 border rounded text-sm">EDIT</button>
//           </div>
//           <div className="border rounded-lg p-4 flex justify-between items-center">
//             <div className="flex items-center">
//               <div className="bg-gray-200 w-8 h-8 rounded-full mr-4 flex items-center justify-center">
//                 <MapPin size={16} />
//               </div>
//               <div>
//                 <h4 className="font-bold">Abuja Collection</h4>
//                 <p className="text-gray-600 text-sm">April 12, 10:00 AM - 4:00 PM</p>
//               </div>
//             </div>
//             <button className="px-3 py-1 border rounded text-sm">EDIT</button>
//           </div>
//         </div>
        
//         <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
//           <button className="flex-1 bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 transition">
//             TRACK ORDERS
//           </button>
//           <button className="flex-1 border border-gray-300 py-3 rounded-lg hover:bg-gray-50 transition">
//             SEND REMINDERS
//           </button>
//         </div>
//       </div>
//     );
//   };

//   // Render VIPs Management
//   const renderVIPs = () => {
//     return (
//       <div className="bg-white rounded-lg shadow p-6">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-xl md:text-2xl font-bold">VIP Management</h2>
//           <button className="text-red-500 hover:text-red-600">
//             <PlusCircle size={20} />
//           </button>
//         </div>
        
//         <h3 className="text-lg font-bold mb-4">VIP Categories</h3>
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
//           <div className="text-center p-4 bg-yellow-100 rounded-lg">
//             <div className="text-yellow-500 font-bold mb-1">Diamond</div>
//             <div className="text-2xl font-bold">4</div>
//             <div className="text-sm text-gray-600">Guests</div>
//           </div>
//           <div className="text-center p-4 bg-gray-100 rounded-lg">
//             <div className="text-gray-500 font-bold mb-1">Platinum</div>
//             <div className="text-2xl font-bold">6</div>
//             <div className="text-sm text-gray-600">Guests</div>
//           </div>
//           <div className="text-center p-4 bg-yellow-50 rounded-lg">
//             <div className="text-yellow-600 font-bold mb-1">Gold</div>
//             <div className="text-2xl font-bold">4</div>
//             <div className="text-sm text-gray-600">Guests</div>
//           </div>
//         </div>
        
//         <h3 className="text-lg font-bold mb-4">VIP Arrivals</h3>
//         <div className="flex flex-col md:flex-row justify-between items-center p-4 bg-gray-50 rounded-lg mb-4">
//           <div className="flex items-center mb-4 md:mb-0">
//             <div className="text-yellow-500 mr-2">
//               <Star size={20} fill="currentColor" />
//             </div>
//             <div>
//               <p className="text-sm text-gray-500">Total VIPs</p>
//               <p className="text-2xl font-bold">14</p>
//             </div>
//           </div>
//           <div className="mb-4 md:mb-0">
//             <p className="text-sm text-gray-500">Arrived</p>
//             <p className="text-2xl font-bold">8</p>
//           </div>
//           <div>
//             <p className="text-sm text-gray-500">Pending</p>
//             <p className="text-2xl font-bold">6</p>
//           </div>
//         </div>
        
//         <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
//           <div className="bg-green-500 h-2 rounded-full" style={{ width: '57%' }}></div>
//         </div>
//         <p className="text-sm text-gray-600 mb-6">57% of VIPs have arrived</p>
        
//         <h3 className="text-lg font-bold mb-4">Expected Arrivals</h3>
//         <div className="space-y-4">
//           {vips.map(vip => (
//             <div key={vip.id} className="border rounded-lg overflow-hidden">
//               <div className="flex items-center p-4">
//                 <div className={`w-1 h-12 ${vip.category === 'diamond' ? 'bg-yellow-500' : 'bg-yellow-600'} rounded-full mr-4`}></div>
//                 <div className="flex-1">
//                   <h4 className="font-bold">{vip.name}</h4>
//                   <p className={`text-sm ${vip.status.includes('Checked') ? 'text-green-600' : 'text-yellow-600'}`}>
//                     {vip.status}
//                   </p>
//                 </div>
//                 <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-500">
//                   <Star size={16} fill="currentColor" />
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     );
//   };

//   // Guest Management Page
//   const renderGuests = () => {
//     return (
//       <div className="bg-white rounded-lg shadow p-6">
//         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
//           <h2 className="text-xl md:text-2xl font-bold mb-4 sm:mb-0">Guest Management</h2>
//           <button className="flex items-center text-red-500 hover:text-red-600">
//             <PlusCircle size={20} />
//             <span className="ml-2">Add Guest</span>
//           </button>
//         </div>
        
//         <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 space-y-4 sm:space-y-0">
//           <div className="flex flex-wrap space-x-0 space-y-2 sm:space-y-0 sm:space-x-4">
//             <button className="px-4 py-2 bg-red-500 text-white rounded-full text-sm">All Guests</button>
//             <button className="px-4 py-2 text-gray-700 rounded-full text-sm">Checked In</button>
//             <button className="px-4 py-2 text-gray-700 rounded-full text-sm">Pending</button>
//           </div>
//           <div className="relative w-full sm:w-auto">
//             <input 
//               type="text" 
//               placeholder="Search guests..." 
//               className="pl-10 pr-4 py-2 border rounded-lg w-full"
//             />
//             <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
//               <Search size={16} />
//             </div>
//           </div>
//         </div>
        
//         <div className="overflow-x-auto">
//           <table className="min-w-full bg-white">
//             <thead className="bg-gray-50 text-gray-600 text-sm">
//               <tr>
//                 <th className="py-3 px-4 text-left">Name</th>
//                 <th className="py-3 px-4 text-left">Guest Code</th>
//                 <th className="py-3 px-4 text-left">Group</th>
//                 <th className="py-3 px-4 text-left">Table</th>
//                 <th className="py-3 px-4 text-left">Status</th>
//                 <th className="py-3 px-4 text-left">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="text-gray-700">
//               {guests.map((guest) => (
//                 <tr key={guest.id} className="border-t">
//                   <td className="py-3 px-4">{guest.name}</td>
//                   <td className="py-3 px-4">{guest.code}</td>
//                   <td className="py-3 px-4">{guest.group}</td>
//                   <td className="py-3 px-4">{guest.table}</td>
//                   <td className="py-3 px-4">
//                     <span className={`inline-block px-2 py-1 rounded-full text-xs ${
//                       guest.status === 'Checked In' 
//                         ? 'bg-green-100 text-green-800' 
//                         : 'bg-yellow-100 text-yellow-800'
//                     }`}>
//                       {guest.status}
//                     </span>
//                   </td>
//                   <td className="py-3 px-4">
//                     <div className="flex space-x-2">
//                       <button className="p-1 text-blue-500 hover:text-blue-600">
//                         <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                           <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
//                           <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
//                         </svg>
//                       </button>
//                       <button className="p-1 text-red-500 hover:text-red-600">
//                         <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                           <polyline points="3 6 5 6 21 6"></polyline>
//                           <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
//                         </svg>
//                       </button>
//                     </div>
//                   </td>
//                 </tr>