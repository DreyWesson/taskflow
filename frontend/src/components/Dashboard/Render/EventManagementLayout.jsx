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
  
  // Custom render for navigation links
  const getNavLinkClass = ({ isActive }) => {
    if (isActive) {
      return 'flex items-center py-3 px-4 w-full bg-primary-50 dark:bg-neutral-200 text-primary-700 dark:text-primary-300 border-r-4 border-primary-700 dark:border-primary-500';
    }
    
    // Default non-active style
    return 'flex items-center py-3 px-4 w-full text-neutral-900 dark:text-white';
  };
  
  return (
    <div className="flex h-screen bg-neutral-100 dark:bg-neutral-900">
      {/* Sidebar - desktop */}
      <div 
        className={`hidden md:block bg-white dark:bg-neutral-50 shadow-md transition-all duration-300 ${
          sidebarCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div className="p-4 flex items-center justify-between">
          {!sidebarCollapsed && <h1 className="text-xl font-bold text-primary-700 dark:text-primary-600">Owambe Pro</h1>}
          <button 
            onClick={toggleSidebar}
            className="p-1 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-200 text-neutral-700 dark:text-neutral-800"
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
                className={(navData) => getNavLinkClass(navData)}
              >
                <LayoutGrid size={20} className="flex-shrink-0" />
                {!sidebarCollapsed && <span className="ml-3">Dashboard</span>}
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/owambe/editor" 
                className={(navData) => getNavLinkClass(navData)}
              >
                <Pencil size={20} className="flex-shrink-0" />
                {!sidebarCollapsed && <span className="ml-3">Editor</span>}
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/owambe/guests" 
                className={(navData) => getNavLinkClass(navData)}
              >
                <Users size={20} className="flex-shrink-0" />
                {!sidebarCollapsed && <span className="ml-3">Guests</span>}
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/owambe/seating" 
                className={(navData) => getNavLinkClass(navData)}
              >
                <Calendar size={20} className="flex-shrink-0" />
                {!sidebarCollapsed && <span className="ml-3">Seating</span>}
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/owambe/attire" 
                className={(navData) => getNavLinkClass(navData)}
              >
                <Loader size={20} className="flex-shrink-0" />
                {!sidebarCollapsed && <span className="ml-3">Aso-ebi</span>}
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/owambe/vips" 
                className={(navData) => getNavLinkClass(navData)}
              >
                <Star size={20} className="flex-shrink-0" />
                {!sidebarCollapsed && <span className="ml-3">VIPs</span>}
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/owambe/analytics" 
                className={(navData) => getNavLinkClass(navData)}
              >
                <BarChart2 size={20} className="flex-shrink-0" />
                {!sidebarCollapsed && <span className="ml-3">Analytics</span>}
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/owambe/settings" 
                className={(navData) => getNavLinkClass(navData)}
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
          <div className="fixed inset-y-0 left-0 flex flex-col w-64 bg-white dark:bg-neutral-50">
            <div className="p-4 flex items-center justify-between">
              <h1 className="text-xl font-bold text-primary-700 dark:text-primary-600">Owambe Pro</h1>
              <button 
                onClick={toggleMobileMenu}
                className="p-1 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-200 text-neutral-700 dark:text-neutral-800"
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
                    className={(navData) => getNavLinkClass(navData, '')}
                  >
                    <LayoutGrid size={20} className="flex-shrink-0" />
                    <span className="ml-3">Dashboard</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink 
                    to="/owambe/editor" 
                    onClick={toggleMobileMenu}
                    className={(navData) => getNavLinkClass(navData, 'editor')}
                  >
                    <Pencil size={20} className="flex-shrink-0" />
                    <span className="ml-3">Editor</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink 
                    to="/owambe/guests" 
                    onClick={toggleMobileMenu}
                    className={(navData) => getNavLinkClass(navData, 'guests')}
                  >
                    <Users size={20} className="flex-shrink-0" />
                    <span className="ml-3">Guests</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink 
                    to="/owambe/seating" 
                    onClick={toggleMobileMenu}
                    className={(navData) => getNavLinkClass(navData, 'seating')}
                  >
                    <Calendar size={20} className="flex-shrink-0" />
                    <span className="ml-3">Seating</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink 
                    to="/owambe/attire" 
                    onClick={toggleMobileMenu}
                    className={(navData) => getNavLinkClass(navData, 'attire')}
                  >
                    <Loader size={20} className="flex-shrink-0" />
                    <span className="ml-3">Aso-ebi</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink 
                    to="/owambe/vips" 
                    onClick={toggleMobileMenu}
                    className={(navData) => getNavLinkClass(navData, 'vips')}
                  >
                    <Star size={20} className="flex-shrink-0" />
                    <span className="ml-3">VIPs</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink 
                    to="/owambe/analytics" 
                    onClick={toggleMobileMenu}
                    className={(navData) => getNavLinkClass(navData, 'analytics')}
                  >
                    <BarChart2 size={20} className="flex-shrink-0" />
                    <span className="ml-3">Analytics</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink 
                    to="/owambe/settings" 
                    onClick={toggleMobileMenu}
                    className={(navData) => getNavLinkClass(navData, 'settings')}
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
        <header className="bg-white dark:bg-neutral-50 shadow">
          <div className="flex justify-between items-center px-4 md:px-6 py-4">
            <div className="flex items-center">
              <button 
                onClick={toggleMobileMenu}
                className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-200 text-neutral-700 dark:text-neutral-800 mr-2 md:hidden"
              >
                <Menu size={20} />
              </button>
              <h2 className="text-xl font-bold text-neutral-900 dark:text-neutral-900">{getTitle()}</h2>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-200 text-neutral-700 dark:text-neutral-800">
                <Search size={20} />
              </button>
              <div className="w-8 h-8 bg-neutral-200 dark:bg-neutral-300 rounded-full"></div>
            </div>
          </div>
        </header>
        
        {/* Page content */}
        <main className="flex-1 overflow-y-auto bg-neutral-100 dark:bg-neutral-900">
          <div className="p-4 md:p-6 pb-16 md:pb-6">
            <Outlet />
          </div>
        </main>
        
        {/* Mobile bottom navigation */}
        <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-neutral-50 border-t border-neutral-100 dark:border-neutral-200 flex justify-around py-2 z-10 md:hidden">
          <NavLink to="/owambe" end className={({ isActive }) => 
            `flex flex-col items-center ${isActive ? 'text-primary-700 dark:text-primary-300' : 'text-neutral-700 dark:text-neutral-800'}`
          }>
            <LayoutGrid size={20} />
            <span className="text-xs mt-1">Dashboard</span>
          </NavLink>
          <NavLink to="/owambe/guests" className={({ isActive }) => 
            `flex flex-col items-center ${isActive ? 'text-primary-700 dark:text-primary-300' : 'text-neutral-700 dark:text-neutral-800'}`
          }>
            <Users size={20} />
            <span className="text-xs mt-1">Guests</span>
          </NavLink>
          <NavLink to="/owambe/vips" className={({ isActive }) => 
            `flex flex-col items-center ${isActive ? 'text-primary-700 dark:text-primary-300' : 'text-neutral-700 dark:text-neutral-800'}`
          }>
            <Star size={20} />
            <span className="text-xs mt-1">VIPs</span>
          </NavLink>
          <NavLink to="/owambe/settings" className={({ isActive }) => 
            `flex flex-col items-center ${isActive ? 'text-primary-700 dark:text-primary-300' : 'text-neutral-700 dark:text-neutral-800'}`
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