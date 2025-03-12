// import React, { useState } from 'react';
// import { Calendar, ChevronRight, Users, LayoutGrid, Star, Settings, Menu, X, PlusCircle, Search, ChevronsLeft, ChevronsRight, UserCheck, Loader, MapPin, BarChart2 } from 'lucide-react';
// import { renderDashboard } from './Render/Dashboard';
// import useEventDashboard from '../../hooks/useEventDashboard';
// import { renderGuests } from './Render/Guests';
// import { renderSeating } from './Render/Seats';
// import { renderVIPs } from './Render/VIPs';
// import { renderAnalytics } from './Render/Analytics';
// import { renderSettings } from './Render/Settings';
// import renderEditor from './Render/Editor';

// const EventManagementDesktop = () => {
//   const {
//     activeTab,
//     sidebarCollapsed,
//    setActiveTab
//   } = useEventDashboard();

//   const renderContent = () => {
//     switch (activeTab) {
//       case 'dashboard':
//         return renderDashboard();
//       case 'editor':
//         return renderEditor();
//       case 'guests':
//         return renderGuests();
//       case 'seating':
//         return renderSeating();
//       case 'aso-ebi':
//         return renderAsoEbi();
//       case 'vips':
//         return renderVIPs();
//       case 'analytics':
//         return renderAnalytics();
//       case 'settings':
//         return renderSettings();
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
//                 onClick={() => setActiveTab('editor')} 
//                 className={`flex items-center py-3 px-4 w-full ${activeTab === 'guests' ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
//               >
//                 <Users size={20} className="flex-shrink-0" />
//                 {!sidebarCollapsed && <span className="ml-3">Editor</span>}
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
//                 <BarChart2 size={20} className="flex-shrink-0" />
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

import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { Calendar, Users, LayoutGrid, Star, Settings, Menu, Search, ChevronsLeft, ChevronsRight, Loader, BarChart2 } from 'lucide-react';
import useEventDashboard from '../../hooks/useEventDashboard';

const EventManagementDesktop = () => {
  const {
    sidebarCollapsed,
    setSidebarCollapsed
  } = useEventDashboard();
  
  const navigate = useNavigate();
  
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
              <NavLink 
                to="/dashboard" 
                className={({ isActive }) => `flex items-center py-3 px-4 w-full ${isActive ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
              >
                <LayoutGrid size={20} className="flex-shrink-0" />
                {!sidebarCollapsed && <span className="ml-3">Dashboard</span>}
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/editor" 
                className={({ isActive }) => `flex items-center py-3 px-4 w-full ${isActive ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
              >
                <Users size={20} className="flex-shrink-0" />
                {!sidebarCollapsed && <span className="ml-3">Editor</span>}
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/guests" 
                className={({ isActive }) => `flex items-center py-3 px-4 w-full ${isActive ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
              >
                <Users size={20} className="flex-shrink-0" />
                {!sidebarCollapsed && <span className="ml-3">Guests</span>}
              </NavLink>
            </li>
            {/* More navigation links */}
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
                {window.location.pathname.includes('/dashboard') && 'Dashboard'}
                {window.location.pathname.includes('/guests') && 'Guest Management'}
                {window.location.pathname.includes('/seating') && 'Seating Management'}
                {window.location.pathname.includes('/aso-ebi') && 'Aso-ebi Management'}
                {window.location.pathname.includes('/vips') && 'VIP Management'}
                {window.location.pathname.includes('/analytics') && 'Analytics'}
                {window.location.pathname.includes('/settings') && 'Settings'}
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
        
        {/* Main content - This is where the Outlet renders child routes */}
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default EventManagementDesktop;