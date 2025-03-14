import React, { useState, useEffect, useCallback } from 'react';

// Guest Model
const createGuest = (data = {}) => ({
  id: data.id || `guest-${Math.random().toString(36).substr(2, 9)}`,
  name: data.name || '',
  email: data.email || '',
  phone: data.phone || '',
  vipStatus: data.vipStatus || 'standard',
  guestType: data.guestType || 'individual',
  rsvpStatus: data.rsvpStatus || 'invited',
  preferredCompanions: data.preferredCompanions || [],
  avoidCompanions: data.avoidCompanions || [],
  dietaryRestrictions: data.dietaryRestrictions || [],
  specialNeeds: data.specialNeeds || []
});

// Table Model
const createTable = (data = {}) => ({
  id: data.id || `table-${Math.random().toString(36).substr(2, 9)}`,
  name: data.name || 'New Table',
  capacity: data.capacity || 10,
  assignedGuests: [],
  type: data.type || 'standard',
  colorClass: data.colorClass || 'bg-blue-200',
  location: data.location || 'Main Hall'
});

// Dummy Data
const dummyGuests = [
  {
    id: 'guest1',
    name: 'John Smith',
    email: 'john.smith@example.com',
    phone: '+1-555-123-4567',
    vipStatus: 'vip',
    guestType: 'individual',
    rsvpStatus: 'confirmed',
    preferredCompanions: ['guest2'],
    avoidCompanions: [],
    dietaryRestrictions: ['vegetarian'],
    specialNeeds: []
  },
  {
    id: 'guest2',
    name: 'Emily Johnson',
    email: 'emily.johnson@example.com',
    phone: '+1-555-987-6543',
    vipStatus: 'standard',
    guestType: 'individual',
    rsvpStatus: 'confirmed',
    preferredCompanions: ['guest1'],
    avoidCompanions: [],
    dietaryRestrictions: [],
    specialNeeds: []
  },
  {
    id: 'guest3',
    name: 'Michael Williams',
    email: 'michael.williams@example.com',
    phone: '+1-555-246-8135',
    vipStatus: 'vvip',
    guestType: 'couple',
    rsvpStatus: 'confirmed',
    preferredCompanions: ['guest4'],
    avoidCompanions: [],
    dietaryRestrictions: [],
    specialNeeds: ['wheelchair access']
  },
  {
    id: 'guest4',
    name: 'Sarah Williams',
    email: 'sarah.williams@example.com',
    phone: '+1-555-135-7924',
    vipStatus: 'vvip',
    guestType: 'couple',
    rsvpStatus: 'confirmed',
    preferredCompanions: ['guest3'],
    avoidCompanions: [],
    dietaryRestrictions: ['gluten-free'],
    specialNeeds: ['wheelchair access']
  },
  {
    id: 'guest5',
    name: 'David Brown',
    email: 'david.brown@example.com',
    phone: '+1-555-369-2580',
    vipStatus: 'standard',
    guestType: 'group',
    rsvpStatus: 'confirmed',
    preferredCompanions: ['guest6', 'guest7'],
    avoidCompanions: [],
    dietaryRestrictions: [],
    specialNeeds: []
  },
  {
    id: 'guest6',
    name: 'Jessica Brown',
    email: 'jessica.brown@example.com',
    phone: '+1-555-852-9630',
    vipStatus: 'standard',
    guestType: 'group',
    rsvpStatus: 'confirmed',
    preferredCompanions: ['guest5', 'guest7'],
    avoidCompanions: [],
    dietaryRestrictions: [],
    specialNeeds: []
  },
  {
    id: 'guest7',
    name: 'Robert Brown',
    email: 'robert.brown@example.com',
    phone: '+1-555-741-8520',
    vipStatus: 'standard',
    guestType: 'group',
    rsvpStatus: 'confirmed',
    preferredCompanions: ['guest5', 'guest6'],
    avoidCompanions: [],
    dietaryRestrictions: [],
    specialNeeds: []
  },
  {
    id: 'guest8',
    name: 'Lisa Martinez',
    email: 'lisa.martinez@example.com',
    phone: '+1-555-159-7530',
    vipStatus: 'standard',
    guestType: 'individual',
    rsvpStatus: 'confirmed',
    preferredCompanions: [],
    avoidCompanions: ['guest9'],
    dietaryRestrictions: ['vegan'],
    specialNeeds: []
  },
  {
    id: 'guest9',
    name: 'Carlos Martinez',
    email: 'carlos.martinez@example.com',
    phone: '+1-555-753-9514',
    vipStatus: 'standard',
    guestType: 'individual',
    rsvpStatus: 'confirmed',
    preferredCompanions: [],
    avoidCompanions: ['guest8'],
    dietaryRestrictions: [],
    specialNeeds: []
  },
  {
    id: 'guest10',
    name: 'Emma Wilson',
    email: 'emma.wilson@example.com',
    phone: '+1-555-258-3697',
    vipStatus: 'vip',
    guestType: 'individual',
    rsvpStatus: 'confirmed',
    preferredCompanions: [],
    avoidCompanions: [],
    dietaryRestrictions: [],
    specialNeeds: ['hearing impaired']
  }
];

const dummyTables = [
  {
    id: 'table1',
    name: 'VIP Table 1',
    capacity: 4,
    assignedGuests: [],
    type: 'vip',
    colorClass: 'bg-gold-200',
    location: 'Main Hall Front'
  },
  {
    id: 'table2',
    name: 'VIP Table 2',
    capacity: 4,
    assignedGuests: [],
    type: 'vip',
    colorClass: 'bg-red-200',
    location: 'Main Hall Front'
  },
  {
    id: 'table3',
    name: 'Accessibility Table',
    capacity: 4,
    assignedGuests: [],
    type: 'accessibility',
    colorClass: 'bg-blue-200',
    location: 'Accessible Area'
  },
  {
    id: 'table4',
    name: 'Standard Table 1',
    capacity: 6,
    assignedGuests: [],
    type: 'standard',
    colorClass: 'bg-green-200',
    location: 'Main Hall'
  },
  {
    id: 'table5',
    name: 'Standard Table 2',
    capacity: 6,
    assignedGuests: [],
    type: 'standard',
    colorClass: 'bg-purple-200',
    location: 'Main Hall'
  },
  {
    id: 'table6',
    name: 'Standard Table 3',
    capacity: 6,
    assignedGuests: [],
    type: 'standard',
    colorClass: 'bg-yellow-200',
    location: 'Main Hall'
  }
];

const EventSeating = () => {
  const [guests, setGuests] = useState([]);
  const [tables, setTables] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Initialize with dummy data
  useEffect(() => {
    setGuests(dummyGuests);
    setTables(dummyTables);
  }, []);

  // Smart Seating Assignment Algorithm
  const autoAssignSeats = useCallback(() => {
    // Create a copy of tables to modify
    const updatedTables = JSON.parse(JSON.stringify(tables));
    const unassignedGuests = [...guests];

    // Priority sorting function
    const prioritySort = (a, b) => {
      const vipPriority = {
        'vvip': 4,
        'vip': 3,
        'standard': 1
      };
      const groupPriority = {
        'couple': 2,
        'group': 2,
        'individual': 1
      };

      // First, sort by VIP status
      const vipDiff = vipPriority[b.vipStatus] - vipPriority[a.vipStatus];
      if (vipDiff !== 0) return vipDiff;

      // Then, sort by group type
      return groupPriority[b.guestType] - groupPriority[a.guestType];
    };

    // Sort guests by priority
    unassignedGuests.sort(prioritySort);

    // First, handle special needs and VIP guests
    const specialNeedsGuests = unassignedGuests.filter(
      guest => guest.specialNeeds.length > 0 || guest.vipStatus === 'vvip'
    );

    // Assign special needs guests to accessibility or VIP tables
    specialNeedsGuests.forEach(guest => {
      const specialTable = updatedTables.find(table => 
        (table.type === 'accessibility' || table.type === 'vip') && 
        table.assignedGuests.length < table.capacity
      );

      if (specialTable) {
        specialTable.assignedGuests.push(guest.id);
        const guestIndex = unassignedGuests.findIndex(g => g.id === guest.id);
        if (guestIndex !== -1) unassignedGuests.splice(guestIndex, 1);
      }
    });

    // Then handle guests with preferred companions
    const groupGuests = unassignedGuests.filter(
      guest => guest.preferredCompanions.length > 0
    );

    groupGuests.forEach(guest => {
      // Check if companions are already at a table
      const companionTable = updatedTables.find(table => 
        guest.preferredCompanions.some(companionId => 
          table.assignedGuests.includes(companionId)
        ) && table.assignedGuests.length < table.capacity
      );

      if (companionTable) {
        companionTable.assignedGuests.push(guest.id);
        const guestIndex = unassignedGuests.findIndex(g => g.id === guest.id);
        if (guestIndex !== -1) unassignedGuests.splice(guestIndex, 1);
      }
    });

    // Finally, assign remaining guests
    unassignedGuests.forEach(guest => {
      // Prioritize VIP or appropriate tables
      const suitableTable = updatedTables.find(table => 
        (guest.vipStatus === 'vip' ? table.type === 'vip' : true) &&
        table.assignedGuests.length < table.capacity &&
        // Avoid seating guests near those they want to avoid
        !table.assignedGuests.some(assignedGuestId => 
          guests.find(g => g.id === assignedGuestId)?.avoidCompanions.includes(guest.id)
        )
      );

      if (suitableTable) {
        suitableTable.assignedGuests.push(guest.id);
      }
    });

    // Update tables state
    setTables(updatedTables);
  }, [guests, tables]);

  // Filter tables based on search term
  const filteredTables = tables.filter(table => 
    table.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white rounded-lg shadow p-6">
      {/* Search Input */}
      <div className="border rounded p-2 mb-4 flex items-center">
        <input 
          type="text" 
          placeholder="Filter tables..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-transparent outline-none"
        />
      </div>
      
      {/* Tables List */}
      <div className="space-y-4">
        {filteredTables.map(table => (
          <div key={table.id} className="border rounded-lg overflow-hidden">
            <div className="flex justify-between items-center p-4">
              <div>
                <div className="flex items-center space-x-2">
                  <div className={`w-1 h-12 ${table.colorClass} rounded-full`}></div>
                  <div className="ml-2">
                    <h4 className="font-medium">{table.name}</h4>
                    <p className="text-sm text-gray-600">
                      {table.capacity} seats • {table.assignedGuests.length} assigned
                    </p>
                    <p className="text-sm text-gray-600">
                      {((table.assignedGuests.length / table.capacity) * 100).toFixed(0)}% filled
                    </p>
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
      
      {/* Auto-Assign Button */}
      <button 
        onClick={autoAssignSeats}
        className="w-full mt-6 bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 transition"
      >
        AUTO-ASSIGN REMAINING GUESTS
      </button>
    </div>
  );
};

export default EventSeating;