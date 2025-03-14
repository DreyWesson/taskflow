import React, { useState, useEffect } from 'react';

const CheckinSuccess = () => {
  const [isDesktop, setIsDesktop] = useState(false);
  const [countdown, setCountdown] = useState(5);
  
  // Sample guest data (in a real app, this would be passed via props/context)
  const guest = {
    name: "John & Jane Smith",
    table: "Table 4",
    guests: 2,
    code: "SMITH01",
    notes: "Bride's family",
    specialRequests: ["Vegetarian meal", "High chair needed"]
  };
  
  // Event information
  const eventName = "Deborah & 'Damilare";
  const eventType = "Traditional Ceremony";
  const venue = "St. Paul's Cathedral";
  const isOfflineMode = true;
  
  // Detect device type
  useEffect(() => {
    const checkDeviceType = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    
    checkDeviceType();
    window.addEventListener('resize', checkDeviceType);
    return () => window.removeEventListener('resize', checkDeviceType);
  }, []);
  
  // Countdown timer
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);
  
  // Navigation handlers
  const handleBackToScanner = () => {
    console.log("Navigate back to scanner");
    // In a real app, use router navigation here
  };
  
  const handleNewCheckin = () => {
    console.log("Start new check-in");
    // In a real app, use router navigation here
  };
  
  const handleViewGuests = () => {
    console.log("View guest list");
    // In a real app, use router navigation here
  };

  // Current time for timestamp
  const currentTime = new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit'
  });
  
  const currentDate = new Date().toLocaleDateString([], {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  // Success Header Component
  const SuccessHeader = () => (
    <div className="text-center">
      <div className="w-20 h-20 bg-green-100 rounded-full mx-auto flex items-center justify-center mb-4">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6L9 17l-5-5"></path>
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-gray-800 mb-1">Check-in Complete</h2>
      <p className="text-gray-600">Guest successfully checked in</p>
    </div>
  );

  // Guest Info Card Component
  const GuestInfoCard = ({ guest }) => (
    <div className="bg-white rounded-lg shadow-sm p-5">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">{guest.name}</h3>
      
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-sm text-gray-500">Table Assignment</p>
          <p className="font-medium">{guest.table}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Number of Guests</p>
          <p className="font-medium">{guest.guests} {guest.guests === 1 ? 'Person' : 'People'}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Guest Code</p>
          <p className="font-medium">{guest.code}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Check-in Time</p>
          <p className="font-medium">{currentTime}</p>
        </div>
      </div>
      
      {(guest.notes || guest.specialRequests?.length > 0) && (
        <div className="mt-4">
          {guest.notes && (
            <div className="mb-3">
              <p className="text-sm text-gray-500 mb-1">Notes</p>
              <p className="p-2 bg-gray-50 rounded">{guest.notes}</p>
            </div>
          )}
          
          {guest.specialRequests?.length > 0 && (
            <div>
              <p className="text-sm text-gray-500 mb-1">Special Requests</p>
              <ul className="p-2 bg-gray-50 rounded">
                {guest.specialRequests.map((request, index) => (
                  <li key={index} className="flex items-start mb-1 last:mb-0">
                    <span className="text-green-500 mr-2">•</span>
                    {request}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
      
      <div className="mt-5 text-center">
        <p className="text-sm text-gray-500">
          Redirecting to scanner in {countdown} seconds
        </p>
      </div>
    </div>
  );

  // Action Buttons Component
  const ActionButtons = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
      <button 
        onClick={handleBackToScanner}
        className="px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg flex items-center justify-center transition-colors"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
        <span className="font-medium">Back to Scanner</span>
      </button>
      
      <button 
        onClick={handleNewCheckin}
        className="px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg flex items-center justify-center transition-colors"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 8v8M8 12h8"/>
        </svg>
        <span className="font-medium">New Check-in</span>
      </button>
      
      <button 
        onClick={handleViewGuests}
        className="px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg flex items-center justify-center transition-colors"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
        <span className="font-medium">View Guest List</span>
      </button>
    </div>
  );

  // Check-in Confirmation Card Component
  const CheckinConfirmationCard = () => (
    <div className="bg-green-50 rounded-lg p-4 flex items-center shadow-sm">
      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6L9 17l-5-5"></path>
        </svg>
      </div>
      <div>
        <h4 className="font-medium text-green-800">Check-in Recorded</h4>
        <p className="text-sm text-green-700">{currentDate} at {currentTime}</p>
      </div>
    </div>
  );

  // Event Info Component
  const EventInfoCard = () => (
    <div className="bg-white rounded-lg shadow-sm p-4">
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

  // Mobile Layout
  const MobileLayout = () => (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <header className="bg-white p-3 shadow-sm">
        <h1 className="text-lg font-bold text-gray-800 text-center">Check-in Success</h1>
      </header>
      
      <div className="flex-1 p-4 space-y-4">
        <SuccessHeader />
        <GuestInfoCard guest={guest} />
        <ActionButtons />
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

  // Desktop Layout
  const DesktopLayout = () => (
    <div className="min-h-screen bg-gray-100 flex">
      <div className="max-w-4xl mx-auto w-full px-8 py-10">
        <div className="flex justify-between items-start mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Check-in Success</h1>
          <EventInfoCard />
        </div>
        
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <SuccessHeader />
              <div className="mt-8">
                <GuestInfoCard guest={guest} />
              </div>
            </div>
          </div>
          
          <div className="col-span-1 space-y-6">
            <CheckinConfirmationCard />
            
            <div className="bg-white rounded-lg shadow-sm p-4 space-y-4">
              <h3 className="font-semibold text-gray-700">Actions</h3>
              
              <div className="grid grid-cols-1 gap-3">
                <button 
                  onClick={handleBackToScanner}
                  className="px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg flex items-center justify-center transition-colors"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                    <path d="M19 12H5M12 19l-7-7 7-7"/>
                  </svg>
                  <span className="font-medium">Back to Scanner</span>
                </button>
                
                <button 
                  onClick={handleNewCheckin}
                  className="px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg flex items-center justify-center transition-colors"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 8v8M8 12h8"/>
                  </svg>
                  <span className="font-medium">New Check-in</span>
                </button>
                
                <button 
                  onClick={handleViewGuests}
                  className="px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg flex items-center justify-center transition-colors"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                  <span className="font-medium">View Guest List</span>
                </button>
              </div>
              
              <p className="text-sm text-center text-gray-500 pt-2 border-t">
                Redirecting to scanner in {countdown} seconds
              </p>
            </div>
          </div>
        </div>
        
        {/* Offline Mode Status */}
        {isOfflineMode && (
          <div className="bg-green-50 p-2 flex items-center justify-center mt-6 rounded">
            <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center mr-2">
              <span className="text-white text-xs">✓</span>
            </div>
            <span className="text-green-600 text-xs">Offline Mode Active</span>
          </div>
        )}
      </div>
    </div>
  );

  return isDesktop ? <DesktopLayout /> : <MobileLayout />;
};

export default CheckinSuccess;