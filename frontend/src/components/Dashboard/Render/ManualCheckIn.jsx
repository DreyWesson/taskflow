import React, { useState, useEffect } from 'react';

const ManualCheckin = () => {
  // State for the search input and results
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredGuests, setFilteredGuests] = useState([]);
  const [selectedGuest, setSelectedGuest] = useState(null);
  const [isCheckinComplete, setIsCheckinComplete] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  
  // Event information (same as QR scanner page)
  const eventName = "Deborah & 'Damilare";
  const eventType = "Traditional Ceremony";
  const venue = "St. Paul's Cathedral";
  const isOfflineMode = true;
  
  // Mock guest list data
  const guestList = [
    { id: 1, name: "John & Jane Smith", table: "Table 4", status: "Checked In", code: "SMITH01", guests: 2, notes: "Bride's family" },
    { id: 2, name: "David Johnson", table: "Table 2", status: "Checked In", code: "JOHNSON01", guests: 1, notes: "Groom's friend" },
    { id: 3, name: "Sarah Williams", table: "Table 1", status: "Expected", code: "WILLIAMS01", guests: 3, notes: "Requested vegetarian meal" },
    { id: 4, name: "Michael Brown", table: "Table 3", status: "Expected", code: "BROWN01", guests: 2, notes: "Groom's colleague" },
    { id: 5, name: "Emily Davis", table: "Table 5", status: "Expected", code: "DAVIS01", guests: 1, notes: "" },
    { id: 6, name: "Robert Wilson", table: "Table 2", status: "Expected", code: "WILSON01", guests: 4, notes: "Family with children" },
    { id: 7, name: "Jennifer Taylor", table: "Table 6", status: "Expected", code: "TAYLOR01", guests: 2, notes: "Bride's friend" },
    { id: 8, name: "Thomas Anderson", table: "Table 4", status: "Expected", code: "ANDERSON01", guests: 1, notes: "" },
  ];

  // Detect device type
  useEffect(() => {
    const checkDeviceType = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    
    checkDeviceType();
    window.addEventListener('resize', checkDeviceType);
    return () => window.removeEventListener('resize', checkDeviceType);
  }, []);

  // Filter guests based on search term
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredGuests([]);
    } else {
      const lowercasedTerm = searchTerm.toLowerCase();
      const filtered = guestList.filter(guest => 
        guest.name.toLowerCase().includes(lowercasedTerm) || 
        guest.code.toLowerCase().includes(lowercasedTerm)
      );
      setFilteredGuests(filtered);
    }
  }, [searchTerm]);

  // Handle guest selection
  const handleGuestSelect = (guest) => {
    setSelectedGuest(guest);
    setSearchTerm('');
    setFilteredGuests([]);
  };

  // Handle completing the check-in
  const handleCheckin = () => {
    setIsCheckinComplete(true);
    // In a real app, you would update your database/state here
    
    // Reset after showing success message
    setTimeout(() => {
      setSelectedGuest(null);
      setIsCheckinComplete(false);
    }, 3000);
  };

  // Go back to QR scanner page
  const handleBack = () => {
    console.log("Navigate back to scanner page");
    // In a real app, you would use router navigation here
  };

  // Component for the header
  const Header = () => (
    <header className="bg-white p-3 shadow-sm">
      <div className="flex items-center">
        <button 
          onClick={handleBack}
          className="mr-3 p-1"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </button>
        <h1 className="text-lg font-bold text-gray-800">Manual Check-in</h1>
      </div>
    </header>
  );

  // Event Information Component
  const EventInfo = () => (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden p-3">
      <div className="flex items-center">
        <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center mr-3">
          <span className="text-gray-400 text-xs">LOGO</span>
        </div>
        <div>
          <h2 className="text-base font-bold text-gray-800">{eventName}</h2>
          <p className="text-xs text-gray-600">{eventType}</p>
          <p className="text-xs text-gray-600">{venue}</p>
        </div>
      </div>
    </div>
  );

  // Search component
  const SearchForm = () => (
    <div className="bg-white rounded-lg shadow-sm p-4">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </div>
        <input
          type="text"
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
          placeholder="Search by name or code..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      
      {filteredGuests.length > 0 && (
        <div className="mt-2 bg-white border border-gray-200 rounded-lg shadow-sm max-h-64 overflow-y-auto">
          {filteredGuests.map(guest => (
            <div 
              key={guest.id}
              className="p-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer flex justify-between items-center"
              onClick={() => handleGuestSelect(guest)}
            >
              <div>
                <p className="font-medium">{guest.name}</p>
                <p className="text-xs text-gray-500">Code: {guest.code}</p>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs ${guest.status === 'Checked In' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                {guest.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  // Guest details component
  const GuestDetails = ({ guest }) => (
    <div className="bg-white rounded-lg shadow-sm p-4">
      <h3 className="text-lg font-semibold mb-4">Guest Details</h3>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <p className="text-sm text-gray-500">Name</p>
          <p className="font-medium">{guest.name}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Code</p>
          <p className="font-medium">{guest.code}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Table</p>
          <p className="font-medium">{guest.table}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Number of Guests</p>
          <p className="font-medium">{guest.guests}</p>
        </div>
      </div>
      
      {guest.notes && (
        <div className="mb-6">
          <p className="text-sm text-gray-500">Notes</p>
          <p className="p-2 bg-gray-50 rounded mt-1">{guest.notes}</p>
        </div>
      )}
      
      <button
        className="w-full px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg flex items-center justify-center"
        onClick={handleCheckin}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
          <path d="M9 12l2 2 4-4"></path>
          <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
        <span className="font-medium">CONFIRM CHECK-IN</span>
      </button>
    </div>
  );

  // Success message component
  const SuccessMessage = ({ guest }) => (
    <div className="bg-green-50 rounded-lg shadow-sm p-6 text-center">
      <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6L9 17l-5-5"></path>
        </svg>
      </div>
      <h3 className="text-xl font-semibold text-green-800 mb-1">Check-in Complete</h3>
      <p className="text-green-700 mb-4">{guest.name} has been checked in successfully</p>
      <p className="text-sm text-green-600">Table: {guest.table} • {guest.guests} Guest{guest.guests !== 1 ? 's' : ''}</p>
    </div>
  );

  // Mobile layout
  const MobileLayout = () => (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <Header />
      
      <div className="p-3 space-y-3 flex-1">
        <EventInfo />
        
        {!selectedGuest ? (
          <SearchForm />
        ) : isCheckinComplete ? (
          <SuccessMessage guest={selectedGuest} />
        ) : (
          <GuestDetails guest={selectedGuest} />
        )}
      </div>
      
      {/* Offline Mode Status */}
      {isOfflineMode && (
        <div className="bg-green-50 p-2 flex items-center justify-center mt-auto">
          <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center mr-2">
            <span className="text-white text-xs">✓</span>
          </div>
          <span className="text-green-600 text-xs">Offline Mode Active</span>
        </div>
      )}
    </div>
  );

  // Desktop layout
  const DesktopLayout = () => (
    <div className="flex min-h-screen bg-gray-100">
      <div className="w-full max-w-screen-xl mx-auto p-4 flex gap-4">
        {/* Left Column */}
        <div className="w-1/2 flex flex-col space-y-4">
          <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex items-center mb-4">
              <button 
                onClick={handleBack}
                className="mr-3 p-1 hover:bg-gray-100 rounded"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 12H5M12 19l-7-7 7-7"/>
                </svg>
              </button>
              <h1 className="text-xl font-bold text-gray-800">Manual Check-in</h1>
            </div>
            
            <EventInfo />
          </div>
          
          <div className="flex-1">
            <SearchForm />
          </div>
        </div>
        
        {/* Right Column */}
        <div className="w-1/2 flex flex-col space-y-4">
          {selectedGuest ? (
            isCheckinComplete ? (
              <SuccessMessage guest={selectedGuest} />
            ) : (
              <GuestDetails guest={selectedGuest} />
            )
          ) : (
            <div className="bg-white rounded-lg shadow-sm p-8 flex-1 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-600 mb-2">No Guest Selected</h3>
              <p className="text-gray-500 max-w-sm">Search for a guest by name or code using the search box to view their details and complete the check-in.</p>
            </div>
          )}
          
          {/* Offline Mode Status */}
          {isOfflineMode && (
            <div className="bg-green-50 p-2 flex items-center justify-center">
              <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center mr-2">
                <span className="text-white text-xs">✓</span>
              </div>
              <span className="text-green-600 text-xs">Offline Mode Active</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return isDesktop ? <DesktopLayout /> : <MobileLayout />;
};

export default ManualCheckin;