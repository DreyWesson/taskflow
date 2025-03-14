// // Main QR Code Scanner Component
// import React, { useState, useEffect, useRef } from 'react';
// import EventInfo from './components/EventInfo';
// import StatsCard from './components/StatsCard';
// import ScannerView from './components/ScannerView';
// import ManualEntryButton from './components/ManualEntryButton';
// import GuestList from './components/GuestList';
// import OfflineIndicator from './components/OfflineIndicator';
// import CameraControls from './components/CameraControls';

// const QRCodeScanner = () => {
//   const [cameraActive, setCameraActive] = useState(false);
//   const [flashOn, setFlashOn] = useState(false);
//   const [facingMode, setFacingMode] = useState('environment');
//   const [screenSize, setScreenSize] = useState('mobile');
//   const videoRef = useRef(null);
  
//   // Event data
//   const eventData = {
//     name: "Deborah & 'Damilare",
//     type: "Traditional Ceremony",
//     venue: "St. Paul's Cathedral",
//     checkedInCount: 148,
//     expectedCount: 185,
//     isOfflineMode: true
//   };
  
//   // Sample guest data
//   const guests = [
//     { id: 1, name: "John & Jane Smith", table: "Table 4", status: "checked-in" },
//     { id: 2, name: "David Johnson", table: "Table 2", status: "checked-in" },
//     { id: 3, name: "Sarah Williams", table: "Table 1", status: "expected" },
//     { id: 4, name: "Michael Brown", table: "Table 3", status: "expected" },
//     { id: 5, name: "Jennifer Davis", table: "Table 5", status: "expected" },
//     { id: 6, name: "Robert Wilson", table: "Table 2", status: "checked-in" },
//   ];
  
//   // Check screen size on component mount and resize
//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth >= 1024) {
//         setScreenSize('desktop');
//       } else if (window.innerWidth >= 768) {
//         setScreenSize('tablet');
//       } else {
//         setScreenSize('mobile');
//       }
//     };
    
//     // Initial check
//     handleResize();
    
//     // Add event listener
//     window.addEventListener('resize', handleResize);
    
//     // Cleanup
//     return () => window.removeEventListener('resize', handleResize);
//   }, []);
  
//   // Camera management methods
//   const startCamera = () => {
//     setCameraActive(true);
//   };
  
//   const stopCamera = () => {
//     setCameraActive(false);
//     if (videoRef.current && videoRef.current.srcObject) {
//       const tracks = videoRef.current.srcObject.getTracks();
//       tracks.forEach(track => track.stop());
//     }
//   };
  
//   const toggleFlash = () => {
//     setFlashOn(!flashOn);
//   };
  
//   const switchCamera = () => {
//     setFacingMode(facingMode === 'environment' ? 'user' : 'environment');
//   };
  
//   const handleManualEntry = () => {
//     console.log("Manual entry requested");
//   };
  
//   // Render a mobile layout
//   const renderMobileLayout = () => (
//     <div className="flex flex-col min-h-screen bg-gray-100">
//       <header className="bg-white p-3 shadow-sm">
//         <h1 className="text-lg font-bold text-gray-800">Check-in Mode</h1>
//       </header>
      
//       <EventInfo 
//         name={eventData.name}
//         type={eventData.type}
//         venue={eventData.venue}
//         size="small"
//       />
      
//       <StatsCard 
//         checkedIn={eventData.checkedInCount}
//         expected={eventData.expectedCount}
//         size="small"
//       />
      
//       <ScannerView
//         videoRef={videoRef}
//         isActive={cameraActive}
//         facingMode={facingMode}
//         size="small"
//       >
//         {cameraActive && (
//           <CameraControls
//             flashOn={flashOn}
//             toggleFlash={toggleFlash}
//             switchCamera={switchCamera}
//             size="small"
//           />
//         )}
//       </ScannerView>
      
//       <div className="flex justify-center mx-3 mb-4">
//         {!cameraActive ? (
//           <button 
//             className="px-5 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow-md flex items-center justify-center transition-all duration-300 transform hover:scale-[1.02]"
//             onClick={startCamera}
//           >
//             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
//               <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
//               <circle cx="12" cy="13" r="4"></circle>
//             </svg>
//             <span className="font-medium text-sm tracking-wide">START SCANNING</span>
//           </button>
//         ) : (
//           <button 
//             className="px-5 py-3 bg-gray-400 hover:bg-gray-500 text-white rounded-lg shadow-md flex items-center justify-center transition-all duration-300 transform hover:scale-[1.02]"
//             onClick={stopCamera}
//           >
//             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
//               <rect x="2" y="2" width="20" height="20" rx="5"></rect>
//               <line x1="8" y1="8" x2="16" y2="16"></line>
//               <line x1="8" y1="16" x2="16" y2="8"></line>
//             </svg>
//             <span className="font-medium text-sm tracking-wide">STOP SCANNING</span>
//           </button>
//         )}
//       </div>
      
//       <ManualEntryButton onManualEntry={handleManualEntry} size="small" />
      
//       {eventData.isOfflineMode && <OfflineIndicator size="small" />}
//     </div>
//   );
  
//   // Render a tablet/desktop layout
//   const renderDesktopLayout = () => (
//     <div className="flex flex-col min-h-screen bg-gray-100">
//       <header className="bg-white p-4 shadow-sm">
//         <div className="max-w-7xl mx-auto">
//           <h1 className="text-xl font-bold text-gray-800">Check-in Mode</h1>
//         </div>
//       </header>
      
//       <div className="max-w-7xl mx-auto my-4 flex-1">
//         <div className="grid grid-cols-12 gap-4">
//           {/* Left Column - Scanner */}
//           <div className="col-span-7">
//             <div className="bg-white rounded-lg shadow-sm overflow-hidden h-full flex flex-col">
//               <h3 className="p-4 text-lg font-semibold text-gray-800 border-b">Scan QR Code</h3>
              
//               <ScannerView
//                 videoRef={videoRef}
//                 isActive={cameraActive}
//                 facingMode={facingMode}
//                 size="large"
//               >
//                 {cameraActive && (
//                   <CameraControls
//                     flashOn={flashOn}
//                     toggleFlash={toggleFlash}
//                     switchCamera={switchCamera}
//                     size="large"
//                   />
//                 )}
//               </ScannerView>
              
//               <div className="flex justify-center mx-4 mt-2 mb-4">
//                 {!cameraActive ? (
//                   <button 
//                     className="px-8 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow-md flex items-center justify-center transition-all duration-300 transform hover:scale-[1.02]"
//                     onClick={startCamera}
//                   >
//                     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
//                       <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
//                       <circle cx="12" cy="13" r="4"></circle>
//                     </svg>
//                     <span className="font-medium">START SCANNING</span>
//                   </button>
//                 ) : (
//                   <button 
//                     className="px-8 py-3 bg-gray-400 hover:bg-gray-500 text-white rounded-lg shadow-md flex items-center justify-center transition-all duration-300 transform hover:scale-[1.02]"
//                     onClick={stopCamera}
//                   >
//                     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
//                       <rect x="2" y="2" width="20" height="20" rx="5"></rect>
//                       <line x1="8" y1="8" x2="16" y2="16"></line>
//                       <line x1="8" y1="16" x2="16" y2="8"></line>
//                     </svg>
//                     <span className="font-medium">STOP SCANNING</span>
//                   </button>
//                 )}
//               </div>
              
//               <ManualEntryButton onManualEntry={handleManualEntry} size="large" />
//             </div>
//           </div>
          
//           {/* Right Column - Event Details and Stats */}
//           <div className="col-span-5 flex flex-col space-y-4">
//             <EventInfo 
//               name={eventData.name}
//               type={eventData.type}
//               venue={eventData.venue}
//               size="large"
//             />
            
//             <StatsCard 
//               checkedIn={eventData.checkedInCount}
//               expected={eventData.expectedCount}
//               size="large"
//             />
            
//             <GuestList guests={guests} />
//           </div>
//         </div>
//       </div>
      
//       {eventData.isOfflineMode && <OfflineIndicator size="large" />}
//     </div>
//   );
  
//   // Render the appropriate layout based on screen size
//   return screenSize === 'mobile' ? renderMobileLayout() : renderDesktopLayout();
// };

// export default QRCodeScanner;
// QRCodeScanner.js - Adding QR code detection functionality
import React, { useState, useEffect, useRef, useCallback } from 'react';
import EventInfo from './EventInfo';
import StatsCard from './StatsCard';
import ScannerView from './ScannerView';
import ManualEntryButton from './ManualEntryButton';
import GuestList from './GuestList';
import OfflineIndicator from './OfflineIndicator';
import CameraControls from './CameraControls';

// If using jsQR for QR code detection (you would need to install this package)
import jsQR from 'jsqr';

const QRCodeScanner2 = () => {
  const [cameraActive, setCameraActive] = useState(false);
  const [flashOn, setFlashOn] = useState(false);
  const [facingMode, setFacingMode] = useState('environment');
  const [screenSize, setScreenSize] = useState('mobile');
  const [scannedCode, setScannedCode] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [checkedInGuest, setCheckedInGuest] = useState(null);
  
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  
  // Event data
  const eventData = {
    name: "Deborah & 'Damilare",
    type: "Traditional Ceremony",
    venue: "St. Paul's Cathedral",
    checkedInCount: 148,
    expectedCount: 185,
    isOfflineMode: true
  };
  
  // Sample guest data
  const [guests, setGuests] = useState([
    { id: 1, name: "John & Jane Smith", table: "Table 4", status: "checked-in", code: "GUEST001" },
    { id: 2, name: "David Johnson", table: "Table 2", status: "checked-in", code: "GUEST002" },
    { id: 3, name: "Sarah Williams", table: "Table 1", status: "expected", code: "GUEST003" },
    { id: 4, name: "Michael Brown", table: "Table 3", status: "expected", code: "GUEST004" },
    { id: 5, name: "Jennifer Davis", table: "Table 5", status: "expected", code: "GUEST005" },
    { id: 6, name: "Robert Wilson", table: "Table 2", status: "checked-in", code: "GUEST006" },
  ]);
  
  // Check screen size on component mount and resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setScreenSize('desktop');
      } else if (window.innerWidth >= 768) {
        setScreenSize('tablet');
      } else {
        setScreenSize('mobile');
      }
    };
    
    // Initial check
    handleResize();
    
    // Add event listener
    window.addEventListener('resize', handleResize);
    
    // Cleanup
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  // QR code scanning function
  const scanQRCode = useCallback(() => {
    if (!cameraActive || !videoRef.current || !canvasRef.current) return;
    
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    
    // Make sure video is playing
    if (video.readyState !== video.HAVE_ENOUGH_DATA) {
      requestAnimationFrame(scanQRCode);
      return;
    }
    
    // Set canvas dimensions to match video
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    // Draw video frame to canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    // Get image data for QR code detection
    const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
    
    try {
      // Attempt to detect QR code in the image
      const code = jsQR(imageData.data, imageData.width, imageData.height, {
        inversionAttempts: "dontInvert",
      });
      
      if (code) {
        // Found a QR code
        console.log("QR Code detected:", code.data);
        setScannedCode(code.data);
        
        // Look for matching guest
        const matchedGuest = guests.find(guest => guest.code === code.data);
        if (matchedGuest) {
          // Handle guest check-in
          if (matchedGuest.status !== 'checked-in') {
            const updatedGuests = guests.map(guest => 
              guest.id === matchedGuest.id 
                ? { ...guest, status: 'checked-in' } 
                : guest
            );
            setGuests(updatedGuests);
            setCheckedInGuest(matchedGuest);
            
            // Show success notification
            alert(`Successfully checked in: ${matchedGuest.name}`);
            
            // Stop scanning after successful detection
            stopCamera();
            return;
          } else {
            alert(`${matchedGuest.name} is already checked in.`);
            stopCamera();
            return;
          }
        } else {
          alert(`Unknown QR code detected: ${code.data}`);
        }
      }
    } catch (error) {
      console.error("QR scanning error:", error);
    }
    
    // Continue scanning if no code was found
    if (cameraActive) {
      requestAnimationFrame(scanQRCode);
    }
  }, [cameraActive, guests]);
  
  // Start scanning when camera becomes active
  useEffect(() => {
    if (cameraActive) {
      const scanInterval = requestAnimationFrame(scanQRCode);
      return () => cancelAnimationFrame(scanInterval);
    }
  }, [cameraActive, scanQRCode]);
  
  // Camera management methods
  const startCamera = () => {
    setCameraActive(true);
    setScanning(true);
  };
  
  const stopCamera = () => {
    setCameraActive(false);
    setScanning(false);
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
    }
  };
  
  const toggleFlash = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getVideoTracks();
      if (tracks.length > 0) {
        const track = tracks[0];
        
        try {
          const capabilities = track.getCapabilities();
          if (capabilities.torch) {
            track.applyConstraints({
              advanced: [{ torch: !flashOn }]
            });
            setFlashOn(!flashOn);
          } else {
            console.log('Torch not supported on this device');
          }
        } catch (err) {
          console.error('Error toggling flash:', err);
        }
      }
    }
  };
  
  const switchCamera = () => {
    // First stop the current camera
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
    }
    
    // Then switch facing mode and restart
    setFacingMode(facingMode === 'environment' ? 'user' : 'environment');
  };
  
  const handleManualEntry = () => {
    const guestCode = prompt('Enter guest code:');
    if (guestCode) {
      const matchedGuest = guests.find(guest => guest.code === guestCode);
      if (matchedGuest) {
        if (matchedGuest.status !== 'checked-in') {
          const updatedGuests = guests.map(guest => 
            guest.id === matchedGuest.id 
              ? { ...guest, status: 'checked-in' } 
              : guest
          );
          setGuests(updatedGuests);
          setCheckedInGuest(matchedGuest);
          alert(`Successfully checked in: ${matchedGuest.name}`);
        } else {
          alert(`${matchedGuest.name} is already checked in.`);
        }
      } else {
        alert(`No guest found with code: ${guestCode}`);
      }
    }
  };
  
  // Update check-in count
  const checkedInCount = guests.filter(guest => guest.status === 'checked-in').length;
  const eventDataWithUpdatedCounts = {
    ...eventData,
    checkedInCount
  };
  
  // Render a mobile layout
  const renderMobileLayout = () => (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <header className="bg-white p-3 shadow-sm">
        <h1 className="text-lg font-bold text-gray-800">Check-in Mode</h1>
      </header>
      
      <EventInfo 
        name={eventDataWithUpdatedCounts.name}
        type={eventDataWithUpdatedCounts.type}
        venue={eventDataWithUpdatedCounts.venue}
        size="small"
      />
      
      <StatsCard 
        checkedIn={checkedInCount}
        expected={eventDataWithUpdatedCounts.expectedCount}
        size="small"
      />
      
      <ScannerView
        videoRef={videoRef}
        isActive={cameraActive}
        facingMode={facingMode}
        size="small"
      >
        {cameraActive && (
          <CameraControls
            flashOn={flashOn}
            toggleFlash={toggleFlash}
            switchCamera={switchCamera}
            size="small"
          />
        )}
      </ScannerView>
      
      {/* Hidden canvas for QR code processing */}
      <canvas ref={canvasRef} style={{ display: 'none' }} />
      
      <div className="flex justify-center mx-3 mb-4">
        {!cameraActive ? (
          <button 
            className="px-5 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow-md flex items-center justify-center transition-all duration-300 transform hover:scale-[1.02]"
            onClick={startCamera}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
              <circle cx="12" cy="13" r="4"></circle>
            </svg>
            <span className="font-medium text-sm tracking-wide">START SCANNING</span>
          </button>
        ) : (
          <button 
            className="px-5 py-3 bg-gray-400 hover:bg-gray-500 text-white rounded-lg shadow-md flex items-center justify-center transition-all duration-300 transform hover:scale-[1.02]"
            onClick={stopCamera}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
              <rect x="2" y="2" width="20" height="20" rx="5"></rect>
              <line x1="8" y1="8" x2="16" y2="16"></line>
              <line x1="8" y1="16" x2="16" y2="8"></line>
            </svg>
            <span className="font-medium text-sm tracking-wide">STOP SCANNING</span>
          </button>
        )}
      </div>
      
      <ManualEntryButton onManualEntry={handleManualEntry} size="small" />
      
      {eventDataWithUpdatedCounts.isOfflineMode && <OfflineIndicator size="small" />}
    </div>
  );
  
  // Render a tablet/desktop layout
  const renderDesktopLayout = () => (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <header className="bg-white p-4 shadow-sm">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-xl font-bold text-gray-800">Check-in Mode</h1>
        </div>
      </header>
      
      <div className="max-w-7xl mx-auto my-4 flex-1">
        <div className="grid grid-cols-12 gap-4">
          {/* Left Column - Scanner */}
          <div className="col-span-7">
            <div className="bg-white rounded-lg shadow-sm overflow-hidden h-full flex flex-col">
              <h3 className="p-4 text-lg font-semibold text-gray-800 border-b">Scan QR Code</h3>
              
              <ScannerView
                videoRef={videoRef}
                isActive={cameraActive}
                facingMode={facingMode}
                size="large"
              >
                {cameraActive && (
                  <CameraControls
                    flashOn={flashOn}
                    toggleFlash={toggleFlash}
                    switchCamera={switchCamera}
                    size="large"
                  />
                )}
              </ScannerView>
              
              {/* Hidden canvas for QR code processing */}
              <canvas ref={canvasRef} style={{ display: 'none' }} />
              
              <div className="flex justify-center mx-4 mt-2 mb-4">
                {!cameraActive ? (
                  <button 
                    className="px-8 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow-md flex items-center justify-center transition-all duration-300 transform hover:scale-[1.02]"
                    onClick={startCamera}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                      <circle cx="12" cy="13" r="4"></circle>
                    </svg>
                    <span className="font-medium">START SCANNING</span>
                  </button>
                ) : (
                  <button 
                    className="px-8 py-3 bg-gray-400 hover:bg-gray-500 text-white rounded-lg shadow-md flex items-center justify-center transition-all duration-300 transform hover:scale-[1.02]"
                    onClick={stopCamera}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                      <rect x="2" y="2" width="20" height="20" rx="5"></rect>
                      <line x1="8" y1="8" x2="16" y2="16"></line>
                      <line x1="8" y1="16" x2="16" y2="8"></line>
                    </svg>
                    <span className="font-medium">STOP SCANNING</span>
                  </button>
                )}
              </div>
              
              <ManualEntryButton onManualEntry={handleManualEntry} size="large" />
            </div>
          </div>
          
          {/* Right Column - Event Details and Stats */}
          <div className="col-span-5 flex flex-col space-y-4">
            <EventInfo 
              name={eventDataWithUpdatedCounts.name}
              type={eventDataWithUpdatedCounts.type}
              venue={eventDataWithUpdatedCounts.venue}
              size="large"
            />
            
            <StatsCard 
              checkedIn={checkedInCount}
              expected={eventDataWithUpdatedCounts.expectedCount}
              size="large"
            />
            
            <GuestList guests={guests} />
          </div>
        </div>
      </div>
      
      {eventDataWithUpdatedCounts.isOfflineMode && <OfflineIndicator size="large" />}
      
      {/* Recently checked-in guest notification */}
      {checkedInGuest && (
        <div className="fixed bottom-20 right-4 bg-green-100 border-l-4 border-green-500 p-4 rounded shadow-lg max-w-sm">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-green-800">
                Guest Checked In!
              </p>
              <p className="text-sm text-green-700 mt-1">
                {checkedInGuest.name} - {checkedInGuest.table}
              </p>
            </div>
            <button 
              className="ml-auto -mx-1.5 -my-1.5 bg-green-50 text-green-500 rounded-lg p-1"
              onClick={() => setCheckedInGuest(null)}
            >
              <span className="sr-only">Dismiss</span>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
  
  // Render the appropriate layout based on screen size
  return screenSize === 'mobile' ? renderMobileLayout() : renderDesktopLayout();
};

export default QRCodeScanner2;