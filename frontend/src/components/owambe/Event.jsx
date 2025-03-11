// import React, { useState } from 'react';
// import { Calendar, ChevronRight, Users, LayoutGrid, Star, Settings, Menu, X, PlusCircle, Search, ChevronsLeft, ChevronsRight, UserCheck, Loader, MapPin } from 'lucide-react';

// const EventManagementDesktop = () => {
//   const [activeTab, setActiveTab] = useState('dashboard');
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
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

//   const renderDashboard = () => {
//     return (
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         <div className="bg-white rounded-lg shadow p-6 col-span-2">
//           <div className="flex justify-between items-center mb-4">
//             <div className="flex items-center space-x-4">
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
          
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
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
          
//           <div className="grid grid-cols-2 gap-4 mt-6">
//             <button className="flex items-center justify-center bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition">
//               <Search size={20} className="mr-2 text-gray-600" />
//               <span>Scan QR Code</span>
//             </button>
//             <button className="flex items-center justify-center bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition">
//               <UserCheck size={20} className="mr-2 text-gray-600" />
//               <span>Manual Check-in</span>
//             </button>
//           </div>
//         </div>
        
//         <div className="bg-white rounded-lg shadow p-6">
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
        
//         <div className="bg-white rounded-lg shadow p-6">
//           <div className="flex justify-between items-center mb-4">
//             <h3 className="text-lg font-bold">Seating Management</h3>
//             <button className="text-red-500 hover:text-red-600">
//               <PlusCircle size={20} />
//             </button>
//           </div>
          
//           <div className="flex space-x-4 mb-6">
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

//   const renderAsoEbi = () => {
//     return (
//       <div className="bg-white rounded-lg shadow p-6">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-2xl font-bold">Aso-ebi Management</h2>
//           <button className="text-red-500 hover:text-red-600">
//             <PlusCircle size={20} />
//           </button>
//         </div>
        
//         <div className="grid grid-cols-3 gap-4 mb-6">
//           <div className="text-center">
//             <p className="text-xs text-gray-500">TOTAL ORDERS</p>
//             <div className="flex items-center justify-center">
//               <span className="font-bold text-2xl">156</span>
//               <span className="ml-2 text-green-500">✓</span>
//             </div>
//           </div>
//           <div className="text-center">
//             <p className="text-xs text-gray-500">COLLECTED</p>
//             <p className="font-bold text-2xl">127</p>
//           </div>
//           <div className="text-center">
//             <p className="text-xs text-gray-500">PENDING</p>
//             <p className="font-bold text-2xl">29</p>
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
        
//         <div className="flex space-x-4">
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

//   const renderVIPs = () => {
//     return (
//       <div className="bg-white rounded-lg shadow p-6">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-2xl font-bold">VIP Management</h2>
//           <button className="text-red-500 hover:text-red-600">
//             <PlusCircle size={20} />
//           </button>
//         </div>
        
//         <h3 className="text-lg font-bold mb-4">VIP Categories</h3>
//         <div className="grid grid-cols-3 gap-4 mb-8">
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
//         <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg mb-4">
//           <div className="flex items-center">
//             <div className="text-yellow-500 mr-2">
//               <Star size={20} fill="currentColor" />
//             </div>
//             <div>
//               <p className="text-sm text-gray-500">Total VIPs</p>
//               <p className="text-2xl font-bold">14</p>
//             </div>
//           </div>
//           <div>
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

//   // Render active tab content
//   const renderContent = () => {
//     switch (activeTab) {
//       case 'dashboard':
//         return renderDashboard();
//       case 'aso-ebi':
//         return renderAsoEbi();
//       case 'vips':
//         return renderVIPs();
//       default:
//         return renderDashboard();
//     }
//   };

//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* Sidebar */}
//       <div className={`bg-white shadow-md transition-all ${sidebarCollapsed ? 'w-20' : 'w-64'}`}>
//         <div className="p-4 flex items-center justify-between">
//           {!sidebarCollapsed && <h1 className="text-xl font-bold text-red-600">Owambe Pro</h1>}
//           <button 
//             onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
//             className="p-1 rounded-full hover:bg-gray-100"
//           >
//             {sidebarCollapsed ? <ChevronsRight size={20} /> : <ChevronsLeft size={20} />}
//           </button>
//         </div>
        
//         <div className="mt-6">
//           <ul>
//             <li>
//               <button 
//                 onClick={() => setActiveTab('dashboard')} 
//                 className={`flex items-center py-3 px-4 w-full ${activeTab === 'dashboard' ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
//               >
//                 <LayoutGrid size={20} className="flex-shrink-0" />
//                 {!sidebarCollapsed && <span className="ml-3">Dashboard</span>}
//               </button>
//             </li>
//             <li>
//               <button 
//                 onClick={() => setActiveTab('guests')} 
//                 className={`flex items-center py-3 px-4 w-full ${activeTab === 'guests' ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
//               >
//                 <Users size={20} className="flex-shrink-0" />
//                 {!sidebarCollapsed && <span className="ml-3">Guests</span>}
//               </button>
//             </li>
//             <li>
//               <button 
//                 onClick={() => setActiveTab('seating')} 
//                 className={`flex items-center py-3 px-4 w-full ${activeTab === 'seating' ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
//               >
//                 <Calendar size={20} className="flex-shrink-0" />
//                 {!sidebarCollapsed && <span className="ml-3">Seating</span>}
//               </button>
//             </li>
//             <li>
//               <button 
//                 onClick={() => setActiveTab('aso-ebi')} 
//                 className={`flex items-center py-3 px-4 w-full ${activeTab === 'aso-ebi' ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
//               >
//                 <Loader size={20} className="flex-shrink-0" />
//                 {!sidebarCollapsed && <span className="ml-3">Aso-ebi</span>}
//               </button>
//             </li>
//             <li>
//               <button 
//                 onClick={() => setActiveTab('vips')} 
//                 className={`flex items-center py-3 px-4 w-full ${activeTab === 'vips' ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
//               >
//                 <Star size={20} className="flex-shrink-0" />
//                 {!sidebarCollapsed && <span className="ml-3">VIPs</span>}
//               </button>
//             </li>
//             <li>
//               <button 
//                 onClick={() => setActiveTab('analytics')} 
//                 className={`flex items-center py-3 px-4 w-full ${activeTab === 'analytics' ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
//               >
//                 <LayoutGrid size={20} className="flex-shrink-0" />
//                 {!sidebarCollapsed && <span className="ml-3">Analytics</span>}
//               </button>
//             </li>
//             <li>
//               <button 
//                 onClick={() => setActiveTab('settings')} 
//                 className={`flex items-center py-3 px-4 w-full ${activeTab === 'settings' ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
//               >
//                 <Settings size={20} className="flex-shrink-0" />
//                 {!sidebarCollapsed && <span className="ml-3">Settings</span>}
//               </button>
//             </li>
//           </ul>
//         </div>
//       </div>
      
//       {/* Main content */}
//       <div className="flex-1 overflow-y-auto">
//         {/* Header */}
//         <header className="bg-white shadow">
//           <div className="flex justify-between items-center px-6 py-4">
//             <div className="flex items-center">
//               <h2 className="text-xl font-bold">
//                 {activeTab === 'dashboard' && 'Dashboard'}
//                 {activeTab === 'guests' && 'Guest Management'}
//                 {activeTab === 'seating' && 'Seating Management'}
//                 {activeTab === 'aso-ebi' && 'Aso-ebi Management'}
//                 {activeTab === 'vips' && 'VIP Management'}
//                 {activeTab === 'analytics' && 'Analytics'}
//                 {activeTab === 'settings' && 'Settings'}
//               </h2>
//             </div>
//             <div className="flex items-center space-x-4">
//               <button className="p-2 rounded-full hover:bg-gray-100">
//                 <Search size={20} />
//               </button>
//               <button className="p-2 rounded-full hover:bg-gray-100">
//                 <Menu size={20} />
//               </button>
//               <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
//             </div>
//           </div>
//         </header>
        
//         {/* Main content */}
//         <main className="p-6">
//           {renderContent()}
//         </main>
//       </div>
//     </div>
//   );
// };

// export default EventManagementDesktop;


import React, { useState } from 'react';
import { Calendar, ChevronRight, Users, LayoutGrid, Star, Settings, Menu, X, PlusCircle, Search, ChevronsLeft, ChevronsRight, UserCheck, Loader, MapPin } from 'lucide-react';

const EventManagementDesktop = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [currentEvent, setCurrentEvent] = useState({
    name: "Deborah & 'Damilare",
    date: "April 26, 2025",
    daysToGo: 32,
    totalGuests: 250,
    confirmedGuests: 185,
    checkedInGuests: 148,
    pendingCheckins: 37
  });

  // Upcoming events data
  const upcomingEvents = [
    {
      id: 1,
      name: "Deborah & 'Damilare",
      date: "April 26, 2025",
      daysToGo: 32,
      checkedIn: 148,
      color: 'bg-red-500'
    },
    {
      id: 2,
      name: "Oando Corporate",
      date: "May 15, 2025",
      daysToGo: 51,
      checkedIn: 0,
      color: 'bg-green-500'
    },
    {
      id: 3,
      name: "UNN Graduation",
      date: "July 10, 2025",
      daysToGo: 107,
      checkedIn: 0,
      color: 'bg-blue-500'
    }
  ];

  // Past events data
  const pastEvents = [
    {
      id: 4,
      name: "Adebayo Wedding",
      date: "Feb 28, 2025",
      checkinRate: "95%"
    },
    {
      id: 5,
      name: "Ibrahim Corporate Gala",
      date: "Mar 15, 2025",
      checkinRate: "98%"
    }
  ];

  // Tables data
  const tables = [
    {
      id: 1,
      name: "VIP Table",
      totalSeats: 10,
      assignedSeats: 10,
      fillRate: "100%",
      colorClass: "bg-green-500"
    },
    {
      id: 2,
      name: "Family Table",
      totalSeats: 10,
      assignedSeats: 10,
      fillRate: "100%",
      colorClass: "bg-green-500"
    },
    {
      id: 3,
      name: "Friends Table",
      totalSeats: 10,
      assignedSeats: 8,
      fillRate: "80%",
      colorClass: "bg-yellow-500"
    },
    {
      id: 4,
      name: "Colleagues Table",
      totalSeats: 10,
      assignedSeats: 5,
      fillRate: "50%",
      colorClass: "bg-red-500"
    }
  ];

  // VIPs data
  const vips = [
    {
      id: 1,
      name: "Chief Adebayo",
      status: "Checked in at 2:34 PM",
      category: "diamond"
    },
    {
      id: 2,
      name: "Hon. Minister Ibrahim",
      status: "Checked in at 2:45 PM",
      category: "diamond"
    },
    {
      id: 3,
      name: "Dr. Adekunle",
      status: "Expected at 3:00 PM",
      category: "gold"
    },
    {
      id: 4,
      name: "Chief Mrs. Okafor",
      status: "Expected at 3:15 PM",
      category: "gold"
    }
  ];

  // Aso-ebi data
  const asoEbi = [
    {
      id: 1,
      name: "Royal Purple Aso-oke",
      type: "For Women",
      price: "₦15,000 per pack",
      totalOrders: 105,
      collected: 90,
      color: "bg-purple-900"
    },
    {
      id: 2,
      name: "Navy Blue George",
      type: "For Men",
      price: "₦12,000 per pack",
      totalOrders: 51,
      collected: 37,
      color: "bg-blue-900"
    }
  ];

  const renderDashboard = () => {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6 col-span-2">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center text-lg font-bold">
                LOGO
              </div>
              <div>
                <h3 className="text-xl font-bold">{currentEvent.name}</h3>
                <p className="text-gray-600">{currentEvent.date}</p>
                <p className="text-gray-600">{currentEvent.daysToGo} days until the wedding</p>
              </div>
            </div>
            <button className="text-red-500 hover:text-red-600 font-medium">
              Change Event
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm mb-1">Total Guests</p>
              <div className="flex items-baseline">
                <span className="text-3xl font-bold">{currentEvent.totalGuests}</span>
                <span className="text-gray-500 ml-2 text-sm">people</span>
              </div>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm mb-1">RSVP Responses</p>
              <div className="flex items-baseline">
                <span className="text-3xl font-bold">{currentEvent.confirmedGuests}</span>
                <span className="text-gray-500 ml-2 text-sm">confirmed</span>
              </div>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm mb-1">Checked In</p>
              <div className="flex items-baseline">
                <span className="text-3xl font-bold text-green-600">{currentEvent.checkedInGuests}</span>
                <span className="text-gray-500 ml-2 text-sm">people</span>
              </div>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm mb-1">Pending Check-ins</p>
              <div className="flex items-baseline">
                <span className="text-3xl font-bold text-orange-500">{currentEvent.pendingCheckins}</span>
                <span className="text-gray-500 ml-2 text-sm">to go</span>
              </div>
            </div>
          </div>
          
          <div className="mt-6">
            <h4 className="font-medium mb-2">Check-in Progress</h4>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div 
                className="bg-green-500 h-4 rounded-full" 
                style={{ width: '80%' }}
              ></div>
            </div>
            <p className="text-sm text-gray-600 mt-1">80% of confirmed guests have checked in</p>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mt-6">
            <button className="flex items-center justify-center bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition">
              <Search size={20} className="mr-2 text-gray-600" />
              <span>Scan QR Code</span>
            </button>
            <button className="flex items-center justify-center bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition">
              <UserCheck size={20} className="mr-2 text-gray-600" />
              <span>Manual Check-in</span>
            </button>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold">Upcoming Events</h3>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
          </div>
          
          <div className="space-y-4">
            {upcomingEvents.map(event => (
              <div key={event.id} className="border rounded-lg p-4 flex justify-between items-center">
                <div className="flex items-center">
                  <div className={`${event.color} w-1 h-16 rounded-full mr-4`}></div>
                  <div>
                    <h4 className="font-bold">{event.name}</h4>
                    <p className="text-gray-600 text-sm">{event.date}</p>
                    <p className="text-gray-500 text-sm">{event.daysToGo} days to go</p>
                  </div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-2xl">{event.checkedIn}</div>
                  <div className="text-xs text-gray-500">checked in</div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8">
            <h3 className="text-lg font-bold mb-4">Past Events</h3>
            <div className="space-y-4">
              {pastEvents.map(event => (
                <div key={event.id} className="border rounded-lg p-4 flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="bg-gray-200 w-8 h-8 rounded-full mr-4 flex items-center justify-center">
                      <Calendar size={16} />
                    </div>
                    <div>
                      <h4 className="font-bold">{event.name}</h4>
                      <p className="text-gray-600 text-sm">{event.date}</p>
                    </div>
                  </div>
                  <button className="px-3 py-1 border rounded text-sm">VIEW</button>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold">Seating Management</h3>
            <button className="text-red-500 hover:text-red-600">
              <PlusCircle size={20} />
            </button>
          </div>
          
          <div className="flex space-x-4 mb-6">
            <button className="px-4 py-2 bg-red-500 text-white rounded-full text-sm">Tables</button>
            <button className="px-4 py-2 text-gray-700 rounded-full text-sm">Floor Plan</button>
            <button className="px-4 py-2 text-gray-700 rounded-full text-sm">Groups</button>
          </div>
          
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center">
              <p className="text-xs text-gray-500">TOTAL TABLES</p>
              <p className="font-bold text-2xl">25</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-500">TOTAL SEATS</p>
              <p className="font-bold text-2xl">250</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-500">ASSIGNED</p>
              <p className="font-bold text-2xl">185</p>
            </div>
          </div>
          
          <div className="border rounded p-2 mb-4">
            <input 
              type="text" 
              placeholder="Filter tables..." 
              className="w-full p-2 bg-transparent outline-none"
            />
          </div>
          
          <div className="space-y-4">
            {tables.map(table => (
              <div key={table.id} className="border rounded-lg overflow-hidden">
                <div className="flex justify-between items-center p-4">
                  <div>
                    <div className="flex items-center space-x-2">
                      <div className={`w-1 h-12 ${table.colorClass} rounded-full`}></div>
                      <div className="ml-2">
                        <h4 className="font-medium">{table.name}</h4>
                        <p className="text-sm text-gray-600">
                          {table.totalSeats} seats • {table.assignedSeats} assigned
                        </p>
                        <p className="text-sm text-gray-600">{table.fillRate} filled</p>
                      </div>
                    </div>
                  </div>
                  <button className="px-3 py-1 border rounded text-sm">VIEW</button>
                </div>
              </div>
            ))}
          </div>
          
          <button className="w-full mt-6 bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 transition">
            AUTO-ASSIGN REMAINING GUESTS
          </button>
        </div>
      </div>
    );
  };

  const renderAsoEbi = () => {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Aso-ebi Management</h2>
          <button className="text-red-500 hover:text-red-600">
            <PlusCircle size={20} />
          </button>
        </div>
        
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center">
            <p className="text-xs text-gray-500">TOTAL ORDERS</p>
            <div className="flex items-center justify-center">
              <span className="font-bold text-2xl">156</span>
              <span className="ml-2 text-green-500">✓</span>
            </div>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-500">COLLECTED</p>
            <p className="font-bold text-2xl">127</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-500">PENDING</p>
            <p className="font-bold text-2xl">29</p>
          </div>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
          <div className="bg-green-500 h-2 rounded-full" style={{ width: '81%' }}></div>
        </div>
        <p className="text-sm text-gray-600 mb-8">81% of aso-ebi orders collected</p>
        
        <h3 className="text-lg font-bold mb-4">Fabric Types</h3>
        <div className="space-y-4 mb-8">
          {asoEbi.map(item => (
            <div key={item.id} className="border rounded-lg p-4">
              <div className="flex items-center">
                <div className={`w-12 h-12 ${item.color} rounded mr-4`}></div>
                <div>
                  <h4 className="font-bold">{item.name}</h4>
                  <p className="text-sm text-gray-600">{item.type} • {item.price}</p>
                  <p className="text-sm text-gray-600">{item.totalOrders} orders • {item.collected} collected</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <h3 className="text-lg font-bold mb-4">Collection Schedule</h3>
        <div className="space-y-4 mb-8">
          <div className="border rounded-lg p-4 flex justify-between items-center">
            <div className="flex items-center">
              <div className="bg-gray-200 w-8 h-8 rounded-full mr-4 flex items-center justify-center">
                <MapPin size={16} />
              </div>
              <div>
                <h4 className="font-bold">Lagos Collection</h4>
                <p className="text-gray-600 text-sm">April 5, 9:00 AM - 5:00 PM</p>
              </div>
            </div>
            <button className="px-3 py-1 border rounded text-sm">EDIT</button>
          </div>
          <div className="border rounded-lg p-4 flex justify-between items-center">
            <div className="flex items-center">
              <div className="bg-gray-200 w-8 h-8 rounded-full mr-4 flex items-center justify-center">
                <MapPin size={16} />
              </div>
              <div>
                <h4 className="font-bold">Abuja Collection</h4>
                <p className="text-gray-600 text-sm">April 12, 10:00 AM - 4:00 PM</p>
              </div>
            </div>
            <button className="px-3 py-1 border rounded text-sm">EDIT</button>
          </div>
        </div>
        
        <div className="flex space-x-4">
          <button className="flex-1 bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 transition">
            TRACK ORDERS
          </button>
          <button className="flex-1 border border-gray-300 py-3 rounded-lg hover:bg-gray-50 transition">
            SEND REMINDERS
          </button>
        </div>
      </div>
    );
  };

  const renderVIPs = () => {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">VIP Management</h2>
          <button className="text-red-500 hover:text-red-600">
            <PlusCircle size={20} />
          </button>
        </div>
        
        <h3 className="text-lg font-bold mb-4">VIP Categories</h3>
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="text-center p-4 bg-yellow-100 rounded-lg">
            <div className="text-yellow-500 font-bold mb-1">Diamond</div>
            <div className="text-2xl font-bold">4</div>
            <div className="text-sm text-gray-600">Guests</div>
          </div>
          <div className="text-center p-4 bg-gray-100 rounded-lg">
            <div className="text-gray-500 font-bold mb-1">Platinum</div>
            <div className="text-2xl font-bold">6</div>
            <div className="text-sm text-gray-600">Guests</div>
          </div>
          <div className="text-center p-4 bg-yellow-50 rounded-lg">
            <div className="text-yellow-600 font-bold mb-1">Gold</div>
            <div className="text-2xl font-bold">4</div>
            <div className="text-sm text-gray-600">Guests</div>
          </div>
        </div>
        
        <h3 className="text-lg font-bold mb-4">VIP Arrivals</h3>
        <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg mb-4">
          <div className="flex items-center">
            <div className="text-yellow-500 mr-2">
              <Star size={20} fill="currentColor" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total VIPs</p>
              <p className="text-2xl font-bold">14</p>
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-500">Arrived</p>
            <p className="text-2xl font-bold">8</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Pending</p>
            <p className="text-2xl font-bold">6</p>
          </div>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
          <div className="bg-green-500 h-2 rounded-full" style={{ width: '57%' }}></div>
        </div>
        <p className="text-sm text-gray-600 mb-6">57% of VIPs have arrived</p>
        
        <h3 className="text-lg font-bold mb-4">Expected Arrivals</h3>
        <div className="space-y-4">
          {vips.map(vip => (
            <div key={vip.id} className="border rounded-lg overflow-hidden">
              <div className="flex items-center p-4">
                <div className={`w-1 h-12 ${vip.category === 'diamond' ? 'bg-yellow-500' : 'bg-yellow-600'} rounded-full mr-4`}></div>
                <div className="flex-1">
                  <h4 className="font-bold">{vip.name}</h4>
                  <p className={`text-sm ${vip.status.includes('Checked') ? 'text-green-600' : 'text-yellow-600'}`}>
                    {vip.status}
                  </p>
                </div>
                <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-500">
                  <Star size={16} fill="currentColor" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Render active tab content
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderDashboard();
      case 'aso-ebi':
        return renderAsoEbi();
      case 'vips':
        return renderVIPs();
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className={`bg-white shadow-md transition-all ${sidebarCollapsed ? 'w-20' : 'w-64'}`}>
        <div className="p-4 flex items-center justify-between">
          {!sidebarCollapsed && <h1 className="text-xl font-bold text-red-600">Owambe Pro</h1>}
          <button 
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-1 rounded-full hover:bg-gray-100"
          >
            {sidebarCollapsed ? <ChevronsRight size={20} /> : <ChevronsLeft size={20} />}
          </button>
        </div>
        
        <div className="mt-6">
          <ul>
            <li>
              <button 
                onClick={() => setActiveTab('dashboard')} 
                className={`flex items-center py-3 px-4 w-full ${activeTab === 'dashboard' ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
              >
                <LayoutGrid size={20} className="flex-shrink-0" />
                {!sidebarCollapsed && <span className="ml-3">Dashboard</span>}
              </button>
            </li>
            <li>
              <button 
                onClick={() => setActiveTab('guests')} 
                className={`flex items-center py-3 px-4 w-full ${activeTab === 'guests' ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
              >
                <Users size={20} className="flex-shrink-0" />
                {!sidebarCollapsed && <span className="ml-3">Guests</span>}
              </button>
            </li>
            <li>
              <button 
                onClick={() => setActiveTab('seating')} 
                className={`flex items-center py-3 px-4 w-full ${activeTab === 'seating' ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
              >
                <Calendar size={20} className="flex-shrink-0" />
                {!sidebarCollapsed && <span className="ml-3">Seating</span>}
              </button>
            </li>
            <li>
              <button 
                onClick={() => setActiveTab('aso-ebi')} 
                className={`flex items-center py-3 px-4 w-full ${activeTab === 'aso-ebi' ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
              >
                <Loader size={20} className="flex-shrink-0" />
                {!sidebarCollapsed && <span className="ml-3">Aso-ebi</span>}
              </button>
            </li>
            <li>
              <button 
                onClick={() => setActiveTab('vips')} 
                className={`flex items-center py-3 px-4 w-full ${activeTab === 'vips' ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
              >
                <Star size={20} className="flex-shrink-0" />
                {!sidebarCollapsed && <span className="ml-3">VIPs</span>}
              </button>
            </li>
            <li>
              <button 
                onClick={() => setActiveTab('analytics')} 
                className={`flex items-center py-3 px-4 w-full ${activeTab === 'analytics' ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
              >
                <LayoutGrid size={20} className="flex-shrink-0" />
                {!sidebarCollapsed && <span className="ml-3">Analytics</span>}
              </button>
            </li>
            <li>
              <button 
                onClick={() => setActiveTab('settings')} 
                className={`flex items-center py-3 px-4 w-full ${activeTab === 'settings' ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
              >
                <Settings size={20} className="flex-shrink-0" />
                {!sidebarCollapsed && <span className="ml-3">Settings</span>}
              </button>
            </li>
          </ul>
        </div>
      </div>
      
      {/* Main content */}
      <div className="flex-1 overflow-y-auto">
        {/* Header */}
        <header className="bg-white shadow">
          <div className="flex justify-between items-center px-6 py-4">
            <div className="flex items-center">
              <h2 className="text-xl font-bold">
                {activeTab === 'dashboard' && 'Dashboard'}
                {activeTab === 'guests' && 'Guest Management'}
                {activeTab === 'seating' && 'Seating Management'}
                {activeTab === 'aso-ebi' && 'Aso-ebi Management'}
                {activeTab === 'vips' && 'VIP Management'}
                {activeTab === 'analytics' && 'Analytics'}
                {activeTab === 'settings' && 'Settings'}
              </h2>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 rounded-full hover:bg-gray-100">
                <Search size={20} />
              </button>
              <button className="p-2 rounded-full hover:bg-gray-100">
                <Menu size={20} />
              </button>
              <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
            </div>
          </div>
        </header>
        
        {/* Main content */}
        <main className="p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default EventManagementDesktop;