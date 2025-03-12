import useEventDashboard from "../../../hooks/useEventDashboard";
import React from 'react';
import { Calendar, ChevronRight, Users, LayoutGrid, Star, Settings, Menu, X, PlusCircle, Search, ChevronsLeft, ChevronsRight, UserCheck, Loader, MapPin, BarChart2 } from 'lucide-react';

const EventSeating = () => {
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
                <div className="flex space-x-2">
                  <button className="px-3 py-1 border rounded text-sm">VIEW</button>
                  <button className="px-3 py-1 border rounded text-sm">EDIT</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <button className="w-full mt-6 bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 transition">
          AUTO-ASSIGN REMAINING GUESTS
        </button>
      </div>
    );
  };
  export default EventSeating