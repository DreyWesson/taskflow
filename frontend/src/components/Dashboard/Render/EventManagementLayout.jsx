
import React, { useState } from 'react';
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
    sidebarCollapsed = false,
    setSidebarCollapsed = () => {}
  } = useEventDashboard() || {};
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const location = useLocation();
  const currentPath = location.pathname.split('/')[2] || ''; // Get the part after '/owambe/'
  
  // Function to get the title based on current path
  const getTitle = () => {
    switch(currentPath) {
      case '': return 'Dashboard';
      case 'editor': return 'Editor';
      case 'guests': return 'Guest Management';
      case 'seating': return 'Seating Management';
      case 'attire': 
      case 'aso-ebi': return 'Aso-ebi Management';
      case 'vips': return 'VIP Management';
      case 'analytics': return 'Analytics';
      case 'settings': return 'Settings';
      default: return 'Dashboard';
    }
  };
  
  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };
  
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };
  
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar - desktop */}
      <div 
        className={`hidden md:block bg-white shadow-md transition-all duration-300 ${
          sidebarCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div className="p-4 flex items-center justify-between">
          {!sidebarCollapsed && <h1 className="text-xl font-bold text-red-600">Owambe Pro</h1>}
          <button 
            onClick={toggleSidebar}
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
                end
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
      
      {/* Mobile sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          {/* Overlay */}
          <div 
            className="fixed inset-0 bg-black opacity-25"
            onClick={toggleMobileMenu}
          ></div>
          
          {/* Sidebar */}
          <div className="fixed inset-y-0 left-0 flex flex-col w-64 bg-white">
            <div className="p-4 flex items-center justify-between">
              <h1 className="text-xl font-bold text-red-600">Owambe Pro</h1>
              <button 
                onClick={toggleMobileMenu}
                className="p-1 rounded-full hover:bg-gray-100"
              >
                <ChevronsLeft size={20} />
              </button>
            </div>
            
            <div className="mt-6 flex-1 overflow-y-auto">
              <ul>
                <li>
                  <NavLink 
                    to="/owambe" 
                    end
                    onClick={toggleMobileMenu}
                    className={({ isActive }) => `flex items-center py-3 px-4 w-full ${isActive ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
                  >
                    <LayoutGrid size={20} className="flex-shrink-0" />
                    <span className="ml-3">Dashboard</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink 
                    to="/owambe/editor" 
                    onClick={toggleMobileMenu}
                    className={({ isActive }) => `flex items-center py-3 px-4 w-full ${isActive ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
                  >
                    <Pencil size={20} className="flex-shrink-0" />
                    <span className="ml-3">Editor</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink 
                    to="/owambe/guests" 
                    onClick={toggleMobileMenu}
                    className={({ isActive }) => `flex items-center py-3 px-4 w-full ${isActive ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
                  >
                    <Users size={20} className="flex-shrink-0" />
                    <span className="ml-3">Guests</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink 
                    to="/owambe/seating" 
                    onClick={toggleMobileMenu}
                    className={({ isActive }) => `flex items-center py-3 px-4 w-full ${isActive ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
                  >
                    <Calendar size={20} className="flex-shrink-0" />
                    <span className="ml-3">Seating</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink 
                    to="/owambe/attire" 
                    onClick={toggleMobileMenu}
                    className={({ isActive }) => `flex items-center py-3 px-4 w-full ${isActive ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
                  >
                    <Loader size={20} className="flex-shrink-0" />
                    <span className="ml-3">Aso-ebi</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink 
                    to="/owambe/vips" 
                    onClick={toggleMobileMenu}
                    className={({ isActive }) => `flex items-center py-3 px-4 w-full ${isActive ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
                  >
                    <Star size={20} className="flex-shrink-0" />
                    <span className="ml-3">VIPs</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink 
                    to="/owambe/analytics" 
                    onClick={toggleMobileMenu}
                    className={({ isActive }) => `flex items-center py-3 px-4 w-full ${isActive ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
                  >
                    <BarChart2 size={20} className="flex-shrink-0" />
                    <span className="ml-3">Analytics</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink 
                    to="/owambe/settings" 
                    onClick={toggleMobileMenu}
                    className={({ isActive }) => `flex items-center py-3 px-4 w-full ${isActive ? 'bg-red-50 text-red-600 border-r-4 border-red-600' : 'text-gray-700'}`}
                  >
                    <Settings size={20} className="flex-shrink-0" />
                    <span className="ml-3">Settings</span>
                  </NavLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
      
      {/* Main content */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {/* Header */}
        <header className="bg-white shadow">
          <div className="flex justify-between items-center px-4 md:px-6 py-4">
            <div className="flex items-center">
              <button 
                onClick={toggleMobileMenu}
                className="p-2 rounded-full hover:bg-gray-100 mr-2 md:hidden"
              >
                <Menu size={20} />
              </button>
              <h2 className="text-xl font-bold">{getTitle()}</h2>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 rounded-full hover:bg-gray-100">
                <Search size={20} />
              </button>
              <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
            </div>
          </div>
        </header>
        
        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-4 md:p-6 pb-16 md:pb-6">
            <Outlet />
          </div>
        </main>
        
        {/* Mobile bottom navigation */}
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around py-2 z-10 md:hidden">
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
        </nav>
      </div>
    </div>
  );
};

export default EventManagementLayout;