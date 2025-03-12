import useEventDashboard from "../../../hooks/useEventDashboard";
import React from 'react';
import { Calendar, ChevronRight, Users, LayoutGrid, Star, Settings, Menu, X, PlusCircle, Search, ChevronsLeft, ChevronsRight, UserCheck, Loader, MapPin, BarChart2 } from 'lucide-react';

const EventVIPs = () => {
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

  export default EventVIPs