import useEventDashboard from "../../../hooks/useEventDashboard";
import React from 'react';
import { Calendar, ChevronRight, Users, LayoutGrid, Star, Settings, Menu, X, PlusCircle, Search, ChevronsLeft, ChevronsRight, UserCheck, Loader, MapPin, BarChart2 } from 'lucide-react';

const EventAttire = () => {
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

  export default EventAttire