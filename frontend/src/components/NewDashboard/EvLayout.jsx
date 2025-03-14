// EventManagementLayout.jsx
import React from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { 
  Calendar, 
  Users, 
  LayoutGrid, 
  Star, 
  Settings, 
  Menu, 
  Search, 
  ChevronsLeft, 
  ChevronsRight, 
  Loader, 
  BarChart2, 
  Pencil 
} from 'lucide-react';
import useEventDashboard from '../../../hooks/useEventDashboard';

const EventManagementLayout = () => {
  const {
    sidebarCollapsed,
    setSidebarCollapsed
  } = useEventDashboard();
  
  const location = useLocation();
  const currentPath = location.pathname.split('/')[2] || ''; // Get the part after '/owambe/'
  
  // Function to get the title based on current path
  const getTitle = () => {
    switch(currentPath) {
      case '': return 'Dashboard';
      case 'editor': return 'Editor';
      case 'guests': return 'Guest Management';
      case 'seating': return 'Seating Management';
      case 'aso-ebi': return 'Aso-ebi Management';
      case 'vips': return 'VIP Management';
      case 'analytics': return 'Analytics';
      case 'settings': return 'Settings';
      default: return 'Dashboard';
    }
  };
  
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar - Hidden on mobile, visible on larger screens */}
      <div className={`bg-white shadow-md transition-all hidden md:block ${sidebarCollapsed ? 'w-20' : 'w-64'}`}>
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
                to="/owambe" 
                end // This ensures the link is only active when the path exactly matches
                className={({ isActive }) => `flex items-center py-3 px-4 w-full ${isActive ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
              >
                <LayoutGrid size={20} className="flex-shrink-0" />
                {!sidebarCollapsed && <span className="ml-3">Dashboard</span>}
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/owambe/editor" 
                className={({ isActive }) => `flex items-center py-3 px-4 w-full ${isActive ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
              >
                <Pencil size={20} className="flex-shrink-0" />
                {!sidebarCollapsed && <span className="ml-3">Editor</span>}
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/owambe/guests" 
                className={({ isActive }) => `flex items-center py-3 px-4 w-full ${isActive ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
              >
                <Users size={20} className="flex-shrink-0" />
                {!sidebarCollapsed && <span className="ml-3">Guests</span>}
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/owambe/seating" 
                className={({ isActive }) => `flex items-center py-3 px-4 w-full ${isActive ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
              >
                <Calendar size={20} className="flex-shrink-0" />
                {!sidebarCollapsed && <span className="ml-3">Seating</span>}
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/owambe/attire" 
                className={({ isActive }) => `flex items-center py-3 px-4 w-full ${isActive ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
              >
                <Loader size={20} className="flex-shrink-0" />
                {!sidebarCollapsed && <span className="ml-3">Aso-ebi</span>}
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/owambe/vips" 
                className={({ isActive }) => `flex items-center py-3 px-4 w-full ${isActive ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
              >
                <Star size={20} className="flex-shrink-0" />
                {!sidebarCollapsed && <span className="ml-3">VIPs</span>}
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/owambe/analytics" 
                className={({ isActive }) => `flex items-center py-3 px-4 w-full ${isActive ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
              >
                <BarChart2 size={20} className="flex-shrink-0" />
                {!sidebarCollapsed && <span className="ml-3">Analytics</span>}
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/owambe/settings" 
                className={({ isActive }) => `flex items-center py-3 px-4 w-full ${isActive ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
              >
                <Settings size={20} className="flex-shrink-0" />
                {!sidebarCollapsed && <span className="ml-3">Settings</span>}
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
      
      {/* Main content area */}
      <div className={`flex-1 overflow-y-auto ${sidebarCollapsed ? 'md:ml-20' : 'md:ml-64'}`}>
        {/* Header */}
        <header className="bg-white shadow sticky top-0 z-10">
          <div className="flex justify-between items-center px-4 lg:px-6 py-4">
            <div className="flex items-center">
              {/* Mobile menu button - only visible on mobile */}
              <button className="p-2 rounded-full hover:bg-gray-100 mr-2 md:hidden">
                <Menu size={20} />
              </button>
              <h2 className="text-xl font-bold">{getTitle()}</h2>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 rounded-full hover:bg-gray-100">
                <Search size={20} />
              </button>
              <button className="p-2 rounded-full hover:bg-gray-100 md:hidden">
                <Menu size={20} />
              </button>
              <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
            </div>
          </div>
        </header>
        
        {/* Main content - This is where the Outlet renders child routes */}
        <main className="p-4 lg:p-6">
          <Outlet />
        </main>
        
        {/* Mobile bottom navigation - only visible on small screens */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around py-2 md:hidden">
          <NavLink to="/owambe" end className={({ isActive }) => 
            `flex flex-col items-center ${isActive ? 'text-red-500' : 'text-gray-500'}`
          }>
            <LayoutGrid size={20} />
            <span className="text-xs mt-1">Dashboard</span>
          </NavLink>
          <NavLink to="/owambe/guests" className={({ isActive }) => 
            `flex flex-col items-center ${isActive ? 'text-red-500' : 'text-gray-500'}`
          }>
            <Users size={20} />
            <span className="text-xs mt-1">Guests</span>
          </NavLink>
          <NavLink to="/owambe/vips" className={({ isActive }) => 
            `flex flex-col items-center ${isActive ? 'text-red-500' : 'text-gray-500'}`
          }>
            <Star size={20} />
            <span className="text-xs mt-1">VIPs</span>
          </NavLink>
          <NavLink to="/owambe/settings" className={({ isActive }) => 
            `flex flex-col items-center ${isActive ? 'text-red-500' : 'text-gray-500'}`
          }>
            <Settings size={20} />
            <span className="text-xs mt-1">Settings</span>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default EventManagementLayout;