import { useState, useCallback } from 'react';

/**
 * Custom hook for event dashboard state and logic
 * @returns {Object} States and functions for event dashboard
 */
export const useEventDashboard = () => {
  // Navigation state
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  
  // Current event state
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

  // Guest data for the Guest Management page
  const guests = [
    {
      id: 1,
      name: "Oluwafemi Adeyemi",
      code: "3B2",
      group: "Family",
      table: "Family Table",
      status: "Checked In",
      time: "2:34 PM"
    },
    {
      id: 2,
      name: "Yewande Adeyemi",
      code: "3B3",
      group: "Family",
      table: "Family Table",
      status: "Checked In",
      time: "2:34 PM"
    },
    {
      id: 3,
      name: "Dami Adeyemi",
      code: "3B4",
      group: "Family",
      table: "Family Table",
      status: "Checked In",
      time: "2:34 PM"
    },
    {
      id: 4,
      name: "Emeka Okafor",
      code: "4C1",
      group: "Friends",
      table: "Friends Table",
      status: "Pending",
      time: ""
    },
    {
      id: 5,
      name: "Funke Akindele",
      code: "1A2",
      group: "VIP",
      table: "VIP Table",
      status: "Checked In",
      time: "1:45 PM"
    }
  ];

  // Key metrics data
  const keyMetrics = [
    {
      name: "Confirmation Rate",
      value: "74%",
      change: "+12%",
      isPositive: true
    },
    {
      name: "Avg. Check-in Time",
      value: "3.2s",
      change: "-0.8s",
      isPositive: true
    },
    {
      name: "Attendance Rate",
      value: "85%",
      change: "+5%",
      isPositive: true
    },
    {
      name: "Guest Satisfaction",
      value: "4.8",
      change: "+0.3",
      isPositive: true
    }
  ];

  // Event selection handler
  const selectEvent = useCallback((eventId) => {
    const selectedEvent = [...upcomingEvents, ...pastEvents].find(event => event.id === eventId);
    if (selectedEvent) {
      setCurrentEvent({
        ...selectedEvent,
        totalGuests: 250, // Default values for example
        confirmedGuests: 185,
        checkedInGuests: selectedEvent.checkedIn || 0,
        pendingCheckins: 185 - (selectedEvent.checkedIn || 0)
      });
    }
  }, [upcomingEvents, pastEvents]);

  // Tab navigation handler
  const navigateToTab = useCallback((tab) => {
    setActiveTab(tab);
  }, []);

  // Toggle sidebar collapsed state
  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed(prev => !prev);
  }, []);

  // Guest check-in handler
  const checkInGuest = useCallback((guestId) => {
    // Update guest status to checked in
    const updatedGuests = guests.map(guest => {
      if (guest.id === guestId && guest.status === 'Pending') {
        // Get current time for check-in timestamp
        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        const formattedHours = hours % 12 || 12;
        const formattedTime = `${formattedHours}:${minutes.toString().padStart(2, '0')} ${ampm}`;
        
        return {
          ...guest,
          status: 'Checked In',
          time: formattedTime
        };
      }
      return guest;
    });
    
    // Update current event stats
    if (updatedGuests.some(g => g.id === guestId && g.status === 'Checked In')) {
      setCurrentEvent(prev => ({
        ...prev,
        checkedInGuests: prev.checkedInGuests + 1,
        pendingCheckins: prev.pendingCheckins - 1
      }));
    }
    
    return updatedGuests;
  }, [guests]);

  // Add new guest handler
  const addGuest = useCallback((newGuest) => {
    const updatedGuests = [...guests, {
      id: guests.length + 1,
      ...newGuest,
      status: 'Pending',
      time: ''
    }];
    
    // Update current event stats
    setCurrentEvent(prev => ({
      ...prev,
      totalGuests: prev.totalGuests + 1,
      confirmedGuests: prev.confirmedGuests + 1,
      pendingCheckins: prev.pendingCheckins + 1
    }));
    
    return updatedGuests;
  }, [guests]);

  // Update table assignment handler
  const assignGuestToTable = useCallback((guestId, tableId) => {
    const table = tables.find(t => t.id === tableId);
    if (!table) return guests;
    
    // Update guest's table assignment
    const updatedGuests = guests.map(guest => {
      if (guest.id === guestId) {
        return {
          ...guest,
          table: table.name
        };
      }
      return guest;
    });
    
    return updatedGuests;
  }, [guests, tables]);

  return {
    // State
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
    
    // Actions
    setActiveTab,
    setSidebarCollapsed,
    setCurrentEvent,
    navigateToTab,
    toggleSidebar,
    selectEvent,
    checkInGuest,
    addGuest,
    assignGuestToTable
  };
};

export default useEventDashboard;