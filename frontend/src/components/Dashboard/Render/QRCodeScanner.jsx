// // // import React, { useState, useEffect, useRef } from 'react';

// // // const QRCodeScanner = () => {
// // //   const [cameraActive, setCameraActive] = useState(false);
// // //   const [flashOn, setFlashOn] = useState(false);
// // //   const [scanning, setScanning] = useState(false);
// // //   const [permission, setPermission] = useState(false);
// // //   const videoRef = useRef(null);
  
// // //   const eventName = "Deborah & 'Damilare";
// // //   const eventType = "Traditional Ceremony";
// // //   const venue = "St. Paul's Cathedral";
// // //   const checkedInCount = 148;
// // //   const expectedCount = 185;
// // //   const isOfflineMode = true;
// // //   const progress = Math.round((checkedInCount / expectedCount) * 100);
  
// // //   // State to track camera facing mode
// // //   const [facingMode, setFacingMode] = useState('environment'); // Default to back camera
// // //   const [isMobile, setIsMobile] = useState(false);
  
// // //   // Detect if device is mobile
// // //   useEffect(() => {
// // //     const checkMobile = () => {
// // //       const userAgent = navigator.userAgent || navigator.vendor || window.opera;
// // //       const mobileRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
// // //       setIsMobile(mobileRegex.test(userAgent));
// // //     };
    
// // //     checkMobile();
// // //   }, []);
  
// // //   // Initialize camera access
// // //   useEffect(() => {
// // //     // Function to request and set up camera
// // //     const setupCamera = async () => {
// // //       try {
// // //         // Get list of available devices
// // //         const devices = await navigator.mediaDevices.enumerateDevices();
// // //         const videoDevices = devices.filter(device => device.kind === 'videoinput');
        
// // //         let constraints = {
// // //           video: {
// // //             width: { ideal: 1280 },
// // //             height: { ideal: 720 }
// // //           },
// // //           audio: false
// // //         };
        
// // //         // Determine best camera to use
// // //         if (isMobile) {
// // //           // On mobile, prefer rear camera
// // //           constraints.video.facingMode = facingMode; // 'environment' for back camera
// // //         } else {
// // //           // On desktop/laptop, typically just use the available camera (usually front)
// // //           if (videoDevices.length > 0) {
// // //             // If multiple cameras, try to select the most appropriate
// // //             // Desktop often has only one camera, so this will use that
// // //             constraints.video.deviceId = videoDevices[0].deviceId;
// // //           }
// // //         }
        
// // //         // Get user media with appropriate constraints
// // //         const stream = await navigator.mediaDevices.getUserMedia(constraints);
        
// // //         if (videoRef.current) {
// // //           videoRef.current.srcObject = stream;
// // //           setPermission(true);
// // //         }
// // //       } catch (err) {
// // //         console.error('Error accessing camera:', err);
// // //         setPermission(false);
        
// // //         // If failed with environment camera, try user camera as fallback
// // //         if (facingMode === 'environment') {
// // //           setFacingMode('user');
// // //           // Don't automatically retry here - let user press the button again
// // //         }
// // //       }
// // //     };
    
// // //     // Call setup function when component mounts
// // //     if (cameraActive) {
// // //       setupCamera();
// // //     }
    
// // //     // Cleanup function to stop camera when component unmounts
// // //     return () => {
// // //       if (videoRef.current && videoRef.current.srcObject) {
// // //         const tracks = videoRef.current.srcObject.getTracks();
// // //         tracks.forEach(track => track.stop());
// // //       }
// // //     };
// // //   }, [cameraActive, facingMode, isMobile]);
  
// // //   const startCamera = () => {
// // //     setCameraActive(true);
// // //     setScanning(true);
// // //   };
  
// // //   const stopCamera = () => {
// // //     setCameraActive(false);
// // //     setScanning(false);
    
// // //     if (videoRef.current && videoRef.current.srcObject) {
// // //       const tracks = videoRef.current.srcObject.getTracks();
// // //       tracks.forEach(track => track.stop());
// // //     }
// // //   };
  
// // //   const toggleFlash = () => {
// // //     if (videoRef.current && videoRef.current.srcObject) {
// // //       const tracks = videoRef.current.srcObject.getVideoTracks();
// // //       if (tracks.length > 0) {
// // //         const track = tracks[0];
        
// // //         // Try to toggle torch mode if available
// // //         try {
// // //           const capabilities = track.getCapabilities();
// // //           if (capabilities.torch) {
// // //             track.applyConstraints({
// // //               advanced: [{ torch: !flashOn }]
// // //             });
// // //             setFlashOn(!flashOn);
// // //           } else {
// // //             console.log('Torch not supported on this device');
// // //           }
// // //         } catch (err) {
// // //           console.error('Error toggling flash:', err);
// // //         }
// // //       }
// // //     }
// // //   };
  
// // //   const handleManualEntry = () => {
// // //     console.log("Manual entry requested");
// // //     // Here you would implement navigation to manual entry screen
// // //   };
  
// // //   return (
// // //     <div className="flex flex-col min-h-screen bg-gray-100">
// // //       {/* Header */}
// // //       <header className="bg-white p-3 shadow-sm">
// // //         <h1 className="text-lg font-bold text-gray-800">Check-in Mode</h1>
// // //       </header>
      
// // //       {/* Event Information Card */}
// // //       <div className="m-3 bg-white rounded-lg shadow-sm overflow-hidden">
// // //         <div className="p-3 flex items-center">
// // //           <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center mr-3">
// // //             <span className="text-gray-400 text-xs">LOGO</span>
// // //           </div>
// // //           <div>
// // //             <h2 className="text-base font-bold text-gray-800">{eventName}</h2>
// // //             <p className="text-xs text-gray-600">{eventType}</p>
// // //             <p className="text-xs text-gray-600">{venue}</p>
// // //           </div>
// // //         </div>
// // //       </div>
      
// // //       {/* Stats Card */}
// // //       <div className="mx-4 bg-white rounded-lg shadow-sm">
// // //         <div className="p-3 grid grid-cols-3 gap-2">
// // //           <div className="flex flex-col items-center">
// // //             <p className="text-xs text-gray-500">Checked In</p>
// // //             <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center my-1">
// // //               <span className="text-gray-700 text-sm">✓</span>
// // //             </div>
// // //             <p className="text-lg font-bold">{checkedInCount}</p>
// // //           </div>
          
// // //           <div className="flex flex-col items-center">
// // //             <p className="text-xs text-gray-500">Expected</p>
// // //             <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center my-1">
// // //               <span className="text-gray-700 text-sm">👥</span>
// // //             </div>
// // //             <p className="text-lg font-bold">{expectedCount}</p>
// // //           </div>
          
// // //           <div className="flex flex-col items-center">
// // //             <p className="text-xs text-gray-500">Progress</p>
// // //             <div className="w-8 h-8 flex items-center justify-center my-1">
// // //               <div className="w-8 h-8 relative">
// // //                 <svg viewBox="0 0 36 36" className="w-8 h-8">
// // //                   <path
// // //                     d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
// // //                     fill="none"
// // //                     stroke="#eee"
// // //                     strokeWidth="3"
// // //                   />
// // //                   <path
// // //                     d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
// // //                     fill="none"
// // //                     stroke="#4CAF50"
// // //                     strokeWidth="3"
// // //                     strokeDasharray={`${progress}, 100`}
// // //                   />
// // //                 </svg>
// // //               </div>
// // //             </div>
// // //             <p className="text-lg font-bold">{progress}%</p>
// // //           </div>
// // //         </div>
// // //       </div>
      
// // //       {/* QR Scanner Card */}
// // //       <div className="m-4 flex-1 bg-white rounded-lg shadow-sm overflow-hidden">
// // //         <h3 className="p-3 text-base font-semibold text-center text-gray-800">Scan QR Code</h3>
        
// // //         <div className="relative mx-4 mb-4 bg-gray-100 rounded-lg overflow-hidden shadow-inner" style={{ height: '340px' }}>
// // //           {/* Camera View */}
// // //           {cameraActive ? (
// // //             <video 
// // //               ref={videoRef}
// // //               className="absolute inset-0 w-full h-full object-cover"
// // //               autoPlay 
// // //               playsInline
// // //               muted
// // //             />
// // //           ) : (
// // //             <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-50">
// // //               <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#aaaaaa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mb-3">
// // //                 <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
// // //                 <circle cx="12" cy="13" r="4"></circle>
// // //               </svg>
// // //               <span className="text-gray-400 text-lg">Camera inactive</span>
// // //               <span className="text-gray-400 text-sm mt-1">Press "Start Scanning" below</span>
// // //             </div>
// // //           )}
          
// // //           {/* Scanner Corner Markers - Only show when active */}
// // //           {cameraActive && (
// // //             <>
// // //               {/* Top Left */}
// // //               <div className="absolute top-0 left-0 w-14 h-14 pointer-events-none">
// // //                 <div className="absolute top-0 left-0 w-14 border-t-2 border-red-500 h-0"></div>
// // //                 <div className="absolute top-0 left-0 w-0 border-l-2 border-red-500 h-14"></div>
// // //               </div>
              
// // //               {/* Top Right */}
// // //               <div className="absolute top-0 right-0 w-14 h-14 pointer-events-none">
// // //                 <div className="absolute top-0 right-0 w-14 border-t-2 border-red-500 h-0"></div>
// // //                 <div className="absolute top-0 right-0 w-0 border-r-2 border-red-500 h-14"></div>
// // //               </div>
              
// // //               {/* Bottom Left */}
// // //               <div className="absolute bottom-0 left-0 w-14 h-14 pointer-events-none">
// // //                 <div className="absolute bottom-0 left-0 w-14 border-b-2 border-red-500 h-0"></div>
// // //                 <div className="absolute bottom-0 left-0 w-0 border-l-2 border-red-500 h-14"></div>
// // //               </div>
              
// // //               {/* Bottom Right */}
// // //               <div className="absolute bottom-0 right-0 w-14 h-14 pointer-events-none">
// // //                 <div className="absolute bottom-0 right-0 w-14 border-b-2 border-red-500 h-0"></div>
// // //                 <div className="absolute bottom-0 right-0 w-0 border-r-2 border-red-500 h-14"></div>
// // //               </div>
// // //             </>
// // //           )}
          
// // //           {/* Scanning Animation - Only show when scanning */}
// // //           {cameraActive && (
// // //             <div 
// // //               className="absolute left-6 right-6 h-1 bg-red-500"
// // //               style={{
// // //                 animation: 'scanMove 2.5s infinite ease-in-out',
// // //                 top: '50%',
// // //                 boxShadow: '0 0 8px rgba(239, 68, 68, 0.7)',
// // //                 borderRadius: '2px'
// // //               }}
// // //             />
// // //           )}
          
// // //           {/* Camera Controls - Only show when camera is active */}
// // //           {cameraActive && (
// // //             <div className="absolute bottom-5 left-0 right-0 flex justify-center space-x-6">
// // //               {/* Camera Flip Button */}
// // //               <button 
// // //                 className="w-14 h-14 rounded-full bg-white bg-opacity-90 shadow-lg flex items-center justify-center transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-red-400"
// // //                 onClick={() => setFacingMode(facingMode === 'environment' ? 'user' : 'environment')}
// // //               >
// // //                 <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
// // //                   <path d="M9 9a3 3 0 1 0 6 0 3 3 0 1 0 -6 0"/>
// // //                   <path d="M9 19h6"/>
// // //                   <path d="M11.5 3a17 17 0 0 0 0 18"/>
// // //                   <path d="M12.5 3a17 17 0 0 1 0 18"/>
// // //                 </svg>
// // //               </button>
              
// // //           {/* Flash Toggle Button */}
// // //               <button 
// // //                 className={`w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-red-400 ${
// // //                   flashOn 
// // //                     ? 'bg-yellow-400 text-white' 
// // //                     : 'bg-white bg-opacity-90 text-gray-700'
// // //                 }`}
// // //                 onClick={toggleFlash}
// // //               >
// // //                 <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
// // //                   <path d="M9 2L5 10H12L9 22L20 10H13L17 2L9 2"></path>
// // //                 </svg>
// // //               </button>
// // //             </div>
// // //           )}
// // //         </div>
        
// // //         {/* Scan Button */}
// // //         {!cameraActive ? (
// // //           <button 
// // //             className="mx-4 mb-4 w-auto px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow-md flex items-center justify-center transition-all duration-300 transform hover:scale-[1.02]"
// // //             onClick={startCamera}
// // //           >
// // //             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
// // //               <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
// // //               <circle cx="12" cy="13" r="4"></circle>
// // //             </svg>
// // //             <span className="font-medium text-sm tracking-wide">START SCANNING</span>
// // //           </button>
// // //         ) : (
// // //           <button 
// // //             className="mx-4 mb-4 w-auto px-4 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg shadow-md flex items-center justify-center transition-all duration-300 transform hover:scale-[1.02]"
// // //             onClick={stopCamera}
// // //           >
// // //             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
// // //               <rect x="2" y="2" width="20" height="20" rx="5"></rect>
// // //               <line x1="8" y1="8" x2="16" y2="16"></line>
// // //               <line x1="8" y1="16" x2="16" y2="8"></line>
// // //             </svg>
// // //             <span className="font-medium text-sm tracking-wide">STOP SCANNING</span>
// // //           </button>
// // //         )}
// // //       </div>
      
// // //       {/* Manual Entry Button */}
// // //       <div className="mx-4 mb-4 bg-white rounded-lg shadow-sm overflow-hidden">
// // //         <button 
// // //           className="w-full p-3 flex items-center hover:bg-gray-50 transition-colors duration-200"
// // //           onClick={handleManualEntry}
// // //         >
// // //           <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mr-3 shadow-sm">
// // //             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
// // //               <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3Z"></path>
// // //             </svg>
// // //           </div>
// // //           <span className="text-gray-800 text-sm">Enter Guest Code Manually</span>
// // //         </button>
// // //       </div>
      
// // //       {/* Offline Mode Status */}
// // //       {isOfflineMode && (
// // //         <div className="bg-green-50 p-2 flex items-center justify-center mt-auto">
// // //           <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center mr-2">
// // //             <span className="text-white text-xs">✓</span>
// // //           </div>
// // //           <span className="text-green-600 text-xs">Offline Mode Active</span>
// // //         </div>
// // //       )}
      
// // //       <style>{`
// // //         @keyframes scanMove {
// // //           0%, 100% { top: 20px; }
// // //           50% { top: calc(100% - 20px); }
// // //         }
// // //       `}</style>
// // //     </div>
// // //   );
// // // };

// // // export default QRCodeScanner;
// // import React, { useState, useEffect, useRef } from 'react';

// // const QRCodeScanner = () => {
// //   const [cameraActive, setCameraActive] = useState(false);
// //   const [flashOn, setFlashOn] = useState(false);
// //   const [scanning, setScanning] = useState(false);
// //   const [permission, setPermission] = useState(false);
// //   const videoRef = useRef(null);
  
// //   const eventName = "Deborah & 'Damilare";
// //   const eventType = "Traditional Ceremony";
// //   const venue = "St. Paul's Cathedral";
// //   const checkedInCount = 148;
// //   const expectedCount = 185;
// //   const isOfflineMode = true;
// //   const progress = Math.round((checkedInCount / expectedCount) * 100);
  
// //   // State to track camera facing mode
// //   const [facingMode, setFacingMode] = useState('environment'); // Default to back camera
// //   const [isMobile, setIsMobile] = useState(false);
  
// //   // Detect if device is mobile
// //   useEffect(() => {
// //     const checkMobile = () => {
// //       const userAgent = navigator.userAgent || navigator.vendor || window.opera;
// //       const mobileRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
// //       setIsMobile(mobileRegex.test(userAgent));
// //     };
    
// //     checkMobile();
// //   }, []);
  
// //   // Initialize camera access
// //   useEffect(() => {
// //     // Function to request and set up camera
// //     const setupCamera = async () => {
// //       try {
// //         // Get list of available devices
// //         const devices = await navigator.mediaDevices.enumerateDevices();
// //         const videoDevices = devices.filter(device => device.kind === 'videoinput');
        
// //         let constraints = {
// //           video: {
// //             width: { ideal: 1280 },
// //             height: { ideal: 720 }
// //           },
// //           audio: false
// //         };
        
// //         // Determine best camera to use
// //         if (isMobile) {
// //           // On mobile, prefer rear camera
// //           constraints.video.facingMode = facingMode; // 'environment' for back camera
// //         } else {
// //           // On desktop/laptop, typically just use the available camera (usually front)
// //           if (videoDevices.length > 0) {
// //             // If multiple cameras, try to select the most appropriate
// //             // Desktop often has only one camera, so this will use that
// //             constraints.video.deviceId = videoDevices[0].deviceId;
// //           }
// //         }
        
// //         // Get user media with appropriate constraints
// //         const stream = await navigator.mediaDevices.getUserMedia(constraints);
        
// //         if (videoRef.current) {
// //           videoRef.current.srcObject = stream;
// //           setPermission(true);
// //         }
// //       } catch (err) {
// //         console.error('Error accessing camera:', err);
// //         setPermission(false);
        
// //         // If failed with environment camera, try user camera as fallback
// //         if (facingMode === 'environment') {
// //           setFacingMode('user');
// //           // Don't automatically retry here - let user press the button again
// //         }
// //       }
// //     };
    
// //     // Call setup function when component mounts
// //     if (cameraActive) {
// //       setupCamera();
// //     }
    
// //     // Cleanup function to stop camera when component unmounts
// //     return () => {
// //       if (videoRef.current && videoRef.current.srcObject) {
// //         const tracks = videoRef.current.srcObject.getTracks();
// //         tracks.forEach(track => track.stop());
// //       }
// //     };
// //   }, [cameraActive, facingMode, isMobile]);
  
// //   const startCamera = () => {
// //     setCameraActive(true);
// //     setScanning(true);
// //   };
  
// //   const stopCamera = () => {
// //     setCameraActive(false);
// //     setScanning(false);
    
// //     if (videoRef.current && videoRef.current.srcObject) {
// //       const tracks = videoRef.current.srcObject.getTracks();
// //       tracks.forEach(track => track.stop());
// //     }
// //   };
  
// //   const toggleFlash = () => {
// //     if (videoRef.current && videoRef.current.srcObject) {
// //       const tracks = videoRef.current.srcObject.getVideoTracks();
// //       if (tracks.length > 0) {
// //         const track = tracks[0];
        
// //         // Try to toggle torch mode if available
// //         try {
// //           const capabilities = track.getCapabilities();
// //           if (capabilities.torch) {
// //             track.applyConstraints({
// //               advanced: [{ torch: !flashOn }]
// //             });
// //             setFlashOn(!flashOn);
// //           } else {
// //             console.log('Torch not supported on this device');
// //           }
// //         } catch (err) {
// //           console.error('Error toggling flash:', err);
// //         }
// //       }
// //     }
// //   };
  
// //   const handleManualEntry = () => {
// //     console.log("Manual entry requested");
// //     // Here you would implement navigation to manual entry screen
// //   };
  
// //   return (
// //     <div className="flex flex-col min-h-screen bg-gray-100">
// //       {/* Header */}
// //       <header className="bg-white p-3 shadow-sm">
// //         <h1 className="text-lg font-bold text-gray-800">Check-in Mode</h1>
// //       </header>
      
// //       {/* Event Information Card */}
// //       <div className="m-3 bg-white rounded-lg shadow-sm overflow-hidden">
// //         <div className="p-3 flex items-center">
// //           <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center mr-3">
// //             <span className="text-gray-400 text-xs">LOGO</span>
// //           </div>
// //           <div>
// //             <h2 className="text-base font-bold text-gray-800">{eventName}</h2>
// //             <p className="text-xs text-gray-600">{eventType}</p>
// //             <p className="text-xs text-gray-600">{venue}</p>
// //           </div>
// //         </div>
// //       </div>
      
// //       {/* Stats Card */}
// //       <div className="mx-4 bg-white rounded-lg shadow-sm">
// //         <div className="p-3 grid grid-cols-3 gap-2">
// //           <div className="flex flex-col items-center">
// //             <p className="text-xs text-gray-500">Checked In</p>
// //             <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center my-1">
// //               <span className="text-gray-700 text-sm">✓</span>
// //             </div>
// //             <p className="text-lg font-bold">{checkedInCount}</p>
// //           </div>
          
// //           <div className="flex flex-col items-center">
// //             <p className="text-xs text-gray-500">Expected</p>
// //             <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center my-1">
// //               <span className="text-gray-700 text-sm">👥</span>
// //             </div>
// //             <p className="text-lg font-bold">{expectedCount}</p>
// //           </div>
          
// //           <div className="flex flex-col items-center">
// //             <p className="text-xs text-gray-500">Progress</p>
// //             <div className="w-8 h-8 flex items-center justify-center my-1">
// //               <div className="w-8 h-8 relative">
// //                 <svg viewBox="0 0 36 36" className="w-8 h-8">
// //                   <path
// //                     d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
// //                     fill="none"
// //                     stroke="#eee"
// //                     strokeWidth="3"
// //                   />
// //                   <path
// //                     d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
// //                     fill="none"
// //                     stroke="#4CAF50"
// //                     strokeWidth="3"
// //                     strokeDasharray={`${progress}, 100`}
// //                   />
// //                 </svg>
// //               </div>
// //             </div>
// //             <p className="text-lg font-bold">{progress}%</p>
// //           </div>
// //         </div>
// //       </div>
      
// //       {/* QR Scanner Card */}
// //       <div className="m-4 flex-1 bg-white rounded-lg shadow-sm overflow-hidden">
// //         <h3 className="p-3 text-base font-semibold text-center text-gray-800">Scan QR Code</h3>
        
// //         <div className="relative mx-4 mb-4 bg-gray-100 rounded-lg overflow-hidden shadow-inner" style={{ height: '340px' }}>
// //           {/* Camera View */}
// //           {cameraActive ? (
// //             <video 
// //               ref={videoRef}
// //               className="absolute inset-0 w-full h-full object-cover"
// //               autoPlay 
// //               playsInline
// //               muted
// //             />
// //           ) : (
// //             <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-50">
// //               <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#aaaaaa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mb-3">
// //                 <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
// //                 <circle cx="12" cy="13" r="4"></circle>
// //               </svg>
// //               <span className="text-gray-400 text-lg">Camera inactive</span>
// //               <span className="text-gray-400 text-sm mt-1">Press "Start Scanning" below</span>
// //             </div>
// //           )}
          
// //           {/* Scanner Corner Markers - Only show when active */}
// //           {cameraActive && (
// //             <>
// //               {/* Top Left */}
// //               <div className="absolute top-0 left-0 w-14 h-14 pointer-events-none">
// //                 <div className="absolute top-0 left-0 w-14 border-t-2 border-red-500 h-0"></div>
// //                 <div className="absolute top-0 left-0 w-0 border-l-2 border-red-500 h-14"></div>
// //               </div>
              
// //               {/* Top Right */}
// //               <div className="absolute top-0 right-0 w-14 h-14 pointer-events-none">
// //                 <div className="absolute top-0 right-0 w-14 border-t-2 border-red-500 h-0"></div>
// //                 <div className="absolute top-0 right-0 w-0 border-r-2 border-red-500 h-14"></div>
// //               </div>
              
// //               {/* Bottom Left */}
// //               <div className="absolute bottom-0 left-0 w-14 h-14 pointer-events-none">
// //                 <div className="absolute bottom-0 left-0 w-14 border-b-2 border-red-500 h-0"></div>
// //                 <div className="absolute bottom-0 left-0 w-0 border-l-2 border-red-500 h-14"></div>
// //               </div>
              
// //               {/* Bottom Right */}
// //               <div className="absolute bottom-0 right-0 w-14 h-14 pointer-events-none">
// //                 <div className="absolute bottom-0 right-0 w-14 border-b-2 border-red-500 h-0"></div>
// //                 <div className="absolute bottom-0 right-0 w-0 border-r-2 border-red-500 h-14"></div>
// //               </div>
// //             </>
// //           )}
          
// //           {/* Scanning Animation - Only show when scanning */}
// //           {cameraActive && (
// //             <div 
// //               className="absolute left-6 right-6 h-1 bg-red-500"
// //               style={{
// //                 animation: 'scanMove 2.5s infinite ease-in-out',
// //                 top: '50%',
// //                 boxShadow: '0 0 8px rgba(239, 68, 68, 0.7)',
// //                 borderRadius: '2px'
// //               }}
// //             />
// //           )}
          
// //           {/* Camera Controls - Only show when camera is active */}
// //           {cameraActive && (
// //             <div className="absolute bottom-5 left-0 right-0 flex justify-center space-x-6">
// //               {/* Camera Flip Button */}
// //               <button 
// //                 className="w-14 h-14 rounded-full bg-white bg-opacity-90 shadow-lg flex items-center justify-center transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-red-400"
// //                 onClick={() => setFacingMode(facingMode === 'environment' ? 'user' : 'environment')}
// //               >
// //                 <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
// //                   <path d="M9 9a3 3 0 1 0 6 0 3 3 0 1 0 -6 0"/>
// //                   <path d="M9 19h6"/>
// //                   <path d="M11.5 3a17 17 0 0 0 0 18"/>
// //                   <path d="M12.5 3a17 17 0 0 1 0 18"/>
// //                 </svg>
// //               </button>
              
// //           {/* Flash Toggle Button */}
// //               <button 
// //                 className={`w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-red-400 ${
// //                   flashOn 
// //                     ? 'bg-yellow-400 text-white' 
// //                     : 'bg-white bg-opacity-90 text-gray-700'
// //                 }`}
// //                 onClick={toggleFlash}
// //               >
// //                 <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
// //                   <path d="M9 2L5 10H12L9 22L20 10H13L17 2L9 2"></path>
// //                 </svg>
// //               </button>
// //             </div>
// //           )}
// //         </div>
        
// //         {/* Scan Button */}
// //         <div className="flex justify-center mx-4 mb-4">
// //           {!cameraActive ? (
// //             <button 
// //               className="px-5 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow-md flex items-center justify-center transition-all duration-300 transform hover:scale-[1.02]"
// //               onClick={startCamera}
// //             >
// //               <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
// //                 <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
// //                 <circle cx="12" cy="13" r="4"></circle>
// //               </svg>
// //               <span className="font-medium text-sm tracking-wide">START SCANNING</span>
// //             </button>
// //           ) : (
// //             <button 
// //               className="px-5 py-3 bg-gray-400 hover:bg-gray-500 text-white rounded-lg shadow-md flex items-center justify-center transition-all duration-300 transform hover:scale-[1.02]"
// //               onClick={stopCamera}
// //             >
// //               <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
// //                 <rect x="2" y="2" width="20" height="20" rx="5"></rect>
// //                 <line x1="8" y1="8" x2="16" y2="16"></line>
// //                 <line x1="8" y1="16" x2="16" y2="8"></line>
// //               </svg>
// //               <span className="font-medium text-sm tracking-wide">STOP SCANNING</span>
// //             </button>
// //           )}
// //         </div>
// //       </div>
      
// //       {/* Manual Entry Button */}
// //       <div className="mx-4 mb-4 bg-white rounded-lg shadow-sm overflow-hidden">
// //         <button 
// //           className="w-full p-3 flex items-center hover:bg-gray-50 transition-colors duration-200"
// //           onClick={handleManualEntry}
// //         >
// //           <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mr-3 shadow-sm">
// //             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
// //               <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3Z"></path>
// //             </svg>
// //           </div>
// //           <span className="text-gray-800 text-sm">Enter Guest Code Manually</span>
// //         </button>
// //       </div>
      
// //       {/* Offline Mode Status */}
// //       {isOfflineMode && (
// //         <div className="bg-green-50 p-2 flex items-center justify-center mt-auto">
// //           <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center mr-2">
// //             <span className="text-white text-xs">✓</span>
// //           </div>
// //           <span className="text-green-600 text-xs">Offline Mode Active</span>
// //         </div>
// //       )}
      
// //       <style>{`
// //         @keyframes scanMove {
// //           0%, 100% { top: 20px; }
// //           50% { top: calc(100% - 20px); }
// //         }
// //       `}</style>
// //     </div>
// //   );
// // };

// // export default QRCodeScanner;

// import React, { useState, useEffect, useRef } from 'react';
// import { Camera, RefreshCw, Zap, X, Edit } from 'lucide-react';

// const QRCodeScanner = () => {
//   const [cameraActive, setCameraActive] = useState(false);
//   const [flashOn, setFlashOn] = useState(false);
//   const [scanning, setScanning] = useState(false);
//   const [permission, setPermission] = useState(false);
//   const [viewMode, setViewMode] = useState('scanner'); // 'scanner' or 'list'
//   const videoRef = useRef(null);
  
//   const eventName = "Deborah & 'Damilare";
//   const eventType = "Traditional Ceremony";
//   const venue = "St. Paul's Cathedral";
//   const checkedInCount = 148;
//   const expectedCount = 185;
//   const isOfflineMode = true;
//   const progress = Math.round((checkedInCount / expectedCount) * 100);
  
//   // Guest list data
//   const guestList = [
//     { name: "John & Jane Smith", table: "Table 4", status: "Checked In" },
//     { name: "David Johnson", table: "Table 2", status: "Checked In" },
//     { name: "Sarah Williams", table: "Table 1", status: "Expected" },
//     { name: "Michael Brown", table: "Table 3", status: "Expected" }
//   ];
  
//   // State to track camera facing mode
//   const [facingMode, setFacingMode] = useState('environment'); // Default to back camera
//   const [isMobile, setIsMobile] = useState(false);
//   const [isDesktop, setIsDesktop] = useState(false);
  
//   // Detect device type
//   useEffect(() => {
//     const checkDeviceType = () => {
//       const userAgent = navigator.userAgent || navigator.vendor || window.opera;
//       const mobileRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
//       const isMobileDevice = mobileRegex.test(userAgent);
//       setIsMobile(isMobileDevice);
      
//       // Check if desktop based on window width
//       setIsDesktop(window.innerWidth >= 1024);
//     };
    
//     checkDeviceType();
    
//     // Update on resize
//     const handleResize = () => {
//       setIsDesktop(window.innerWidth >= 1024);
//     };
    
//     window.addEventListener('resize', handleResize);
//     return () => window.removeEventListener('resize', handleResize);
//   }, []);
  
//   // Initialize camera access
//   useEffect(() => {
//     const setupCamera = async () => {
//       try {
//         const devices = await navigator.mediaDevices.enumerateDevices();
//         const videoDevices = devices.filter(device => device.kind === 'videoinput');
        
//         let constraints = {
//           video: {
//             width: { ideal: 1280 },
//             height: { ideal: 720 }
//           },
//           audio: false
//         };
        
//         if (isMobile) {
//           constraints.video.facingMode = facingMode;
//         } else {
//           if (videoDevices.length > 0) {
//             constraints.video.deviceId = videoDevices[0].deviceId;
//           }
//         }
        
//         const stream = await navigator.mediaDevices.getUserMedia(constraints);
        
//         if (videoRef.current) {
//           videoRef.current.srcObject = stream;
//           setPermission(true);
//         }
//       } catch (err) {
//         console.error('Error accessing camera:', err);
//         setPermission(false);
        
//         if (facingMode === 'environment') {
//           setFacingMode('user');
//         }
//       }
//     };
    
//     if (cameraActive) {
//       setupCamera();
//     }
    
//     return () => {
//       if (videoRef.current && videoRef.current.srcObject) {
//         const tracks = videoRef.current.srcObject.getTracks();
//         tracks.forEach(track => track.stop());
//       }
//     };
//   }, [cameraActive, facingMode, isMobile]);
  
//   const startCamera = () => {
//     setCameraActive(true);
//     setScanning(true);
//   };
  
//   const stopCamera = () => {
//     setCameraActive(false);
//     setScanning(false);
    
//     if (videoRef.current && videoRef.current.srcObject) {
//       const tracks = videoRef.current.srcObject.getTracks();
//       tracks.forEach(track => track.stop());
//     }
//   };
  
//   const toggleFlash = () => {
//     if (videoRef.current && videoRef.current.srcObject) {
//       const tracks = videoRef.current.srcObject.getVideoTracks();
//       if (tracks.length > 0) {
//         const track = tracks[0];
        
//         try {
//           const capabilities = track.getCapabilities();
//           if (capabilities.torch) {
//             track.applyConstraints({
//               advanced: [{ torch: !flashOn }]
//             });
//             setFlashOn(!flashOn);
//           } else {
//             console.log('Torch not supported on this device');
//           }
//         } catch (err) {
//           console.error('Error toggling flash:', err);
//         }
//       }
//     }
//   };
  
//   const handleManualEntry = () => {
//     console.log("Manual entry requested");
//   };
  
//   const toggleViewMode = () => {
//     setViewMode(viewMode === 'scanner' ? 'list' : 'scanner');
//   };
  
//   return (
//     <div className="flex flex-col min-h-screen bg-gray-100">
//       {/* Header */}
//       <header className="bg-white p-3 shadow-sm">
//         <h1 className="text-lg font-bold text-gray-800">Check-in Mode</h1>
//       </header>
      
//       {/* Main content - Responsive layout */}
//       <div className={`flex flex-col lg:flex-row flex-1 ${isDesktop ? 'p-4' : 'p-0'}`}>
//         {/* Left side - Scanner (on mobile: full width, on desktop: left side) */}
//         <div className={`${isDesktop ? 'w-1/2 pr-2' : 'w-full'} flex flex-col`}>
//           {/* Event Information Card */}
//           <div className={`${isDesktop ? '' : 'm-3'} bg-white rounded-lg shadow-sm overflow-hidden`}>
//             <div className="p-3 flex items-center">
//               <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center mr-3">
//                 <span className="text-gray-400 text-xs">LOGO</span>
//               </div>
//               <div>
//                 <h2 className="text-base font-bold text-gray-800">{eventName}</h2>
//                 <p className="text-xs text-gray-600">{eventType}</p>
//                 <p className="text-xs text-gray-600">{venue}</p>
//               </div>
//             </div>
//           </div>
          
//           {/* Stats Card */}
//           <div className={`${isDesktop ? 'mt-4' : 'mx-4 my-3'} bg-white rounded-lg shadow-sm`}>
//             <div className="p-3 grid grid-cols-3 gap-2">
//               <div className="flex flex-col items-center">
//                 <p className="text-xs text-gray-500">Checked In</p>
//                 <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center my-1">
//                   <span className="text-gray-700 text-sm">✓</span>
//                 </div>
//                 <p className="text-lg font-bold">{checkedInCount}</p>
//               </div>
              
//               <div className="flex flex-col items-center">
//                 <p className="text-xs text-gray-500">Expected</p>
//                 <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center my-1">
//                   <span className="text-gray-700 text-sm">👥</span>
//                 </div>
//                 <p className="text-lg font-bold">{expectedCount}</p>
//               </div>
              
//               <div className="flex flex-col items-center">
//                 <p className="text-xs text-gray-500">Progress</p>
//                 <div className="w-8 h-8 flex items-center justify-center my-1">
//                   <div className="w-8 h-8 relative">
//                     <svg viewBox="0 0 36 36" className="w-8 h-8">
//                       <path
//                         d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
//                         fill="none"
//                         stroke="#eee"
//                         strokeWidth="3"
//                       />
//                       <path
//                         d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
//                         fill="none"
//                         stroke="#4CAF50"
//                         strokeWidth="3"
//                         strokeDasharray={`${progress}, 100`}
//                       />
//                     </svg>
//                   </div>
//                 </div>
//                 <p className="text-lg font-bold">{progress}%</p>
//               </div>
//             </div>
//           </div>
          
//           {/* QR Scanner Card */}
//           <div className={`${isDesktop ? 'mt-4 flex-1' : 'm-4 flex-1'} bg-white rounded-lg shadow-sm overflow-hidden`}>
//             <h3 className="p-3 text-base font-semibold text-center text-gray-800">Scan QR Code</h3>
            
//             <div className="relative mx-4 mb-4 bg-gray-100 rounded-lg overflow-hidden shadow-inner" style={{ height: isDesktop ? '400px' : '340px' }}>
//               {/* Camera View */}
//               {cameraActive ? (
//                 <video 
//                   ref={videoRef}
//                   className="absolute inset-0 w-full h-full object-cover"
//                   autoPlay 
//                   playsInline
//                   muted
//                 />
//               ) : (
//                 <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-50">
//                   <Camera size={48} className="mb-3 text-gray-400" />
//                   <span className="text-gray-400 text-lg">Camera inactive</span>
//                   <span className="text-gray-400 text-sm mt-1">Press "Start Scanning" below</span>
//                 </div>
//               )}
              
//               {/* Scanner Corner Markers */}
//               {cameraActive && (
//                 <>
//                   {/* Top Left */}
//                   <div className="absolute top-0 left-0 w-14 h-14 pointer-events-none">
//                     <div className="absolute top-0 left-0 w-14 border-t-2 border-red-500 h-0"></div>
//                     <div className="absolute top-0 left-0 w-0 border-l-2 border-red-500 h-14"></div>
//                   </div>
                  
//                   {/* Top Right */}
//                   <div className="absolute top-0 right-0 w-14 h-14 pointer-events-none">
//                     <div className="absolute top-0 right-0 w-14 border-t-2 border-red-500 h-0"></div>
//                     <div className="absolute top-0 right-0 w-0 border-r-2 border-red-500 h-14"></div>
//                   </div>
                  
//                   {/* Bottom Left */}
//                   <div className="absolute bottom-0 left-0 w-14 h-14 pointer-events-none">
//                     <div className="absolute bottom-0 left-0 w-14 border-b-2 border-red-500 h-0"></div>
//                     <div className="absolute bottom-0 left-0 w-0 border-l-2 border-red-500 h-14"></div>
//                   </div>
                  
//                   {/* Bottom Right */}
//                   <div className="absolute bottom-0 right-0 w-14 h-14 pointer-events-none">
//                     <div className="absolute bottom-0 right-0 w-14 border-b-2 border-red-500 h-0"></div>
//                     <div className="absolute bottom-0 right-0 w-0 border-r-2 border-red-500 h-14"></div>
//                   </div>
//                 </>
//               )}
              
//               {/* Scanning Animation */}
//               {cameraActive && (
//                 <div 
//                   className="absolute left-6 right-6 h-1 bg-red-500"
//                   style={{
//                     animation: 'scanMove 2.5s infinite ease-in-out',
//                     top: '50%',
//                     boxShadow: '0 0 8px rgba(239, 68, 68, 0.7)',
//                     borderRadius: '2px'
//                   }}
//                 />
//               )}
              
//               {/* Camera Controls */}
//               {cameraActive && (
//                 <div className="absolute bottom-5 left-0 right-0 flex justify-center space-x-6">
//                   {/* Camera Flip Button */}
//                   <button 
//                     className="w-14 h-14 rounded-full bg-white bg-opacity-90 shadow-lg flex items-center justify-center transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-red-400"
//                     onClick={() => setFacingMode(facingMode === 'environment' ? 'user' : 'environment')}
//                   >
//                     <RefreshCw size={26} className="text-gray-800" />
//                   </button>
                  
//                   {/* Flash Toggle Button */}
//                   <button 
//                     className={`w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-red-400 ${
//                       flashOn 
//                         ? 'bg-yellow-400 text-white' 
//                         : 'bg-white bg-opacity-90 text-gray-700'
//                     }`}
//                     onClick={toggleFlash}
//                   >
//                     <Zap size={26} />
//                   </button>
//                 </div>
//               )}
//             </div>
            
//             {/* Scan Button */}
//             <div className="flex justify-center mx-4 mb-4">
//               {!cameraActive ? (
//                 <button 
//                   className="px-5 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow-md flex items-center justify-center transition-all duration-300 transform hover:scale-105"
//                   onClick={startCamera}
//                 >
//                   <Camera size={18} className="mr-2" />
//                   <span className="font-medium text-sm tracking-wide">START SCANNING</span>
//                 </button>
//               ) : (
//                 <button 
//                   className="px-5 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-lg shadow-md flex items-center justify-center transition-all duration-300 transform hover:scale-105"
//                   onClick={stopCamera}
//                 >
//                   <X size={18} className="mr-2" />
//                   <span className="font-medium text-sm tracking-wide">STOP SCANNING</span>
//                 </button>
//               )}
//             </div>
//           </div>
          
//           {/* Manual Entry Button */}
//           <div className={`${isDesktop ? 'mt-4' : 'mx-4 mb-4'} bg-white rounded-lg shadow-sm overflow-hidden`}>
//             <button 
//               className="w-full p-3 flex items-center hover:bg-gray-50 transition-colors duration-200"
//               onClick={handleManualEntry}
//             >
//               <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mr-3 shadow-sm">
//                 <Edit size={18} className="text-gray-600" />
//               </div>
//               <span className="text-gray-800 text-sm">Enter Guest Code Manually</span>
//             </button>
//           </div>
          
//           {/* Mobile-only Offline Mode Status */}
//           {isOfflineMode && !isDesktop && (
//             <div className="bg-green-50 p-2 flex items-center justify-center mt-auto">
//               <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center mr-2">
//                 <span className="text-white text-xs">✓</span>
//               </div>
//               <span className="text-green-600 text-xs">Offline Mode Active</span>
//             </div>
//           )}
//         </div>
        
//         {/* Right side - Guest List (only visible on desktop) */}
//         {isDesktop && (
//           <div className="w-1/2 pl-2 flex flex-col">
//             <div className="bg-white rounded-lg shadow-sm overflow-hidden flex-1">
//               <h3 className="p-3 text-base font-semibold border-b text-gray-800">Guest List</h3>
//               <div className="overflow-y-auto" style={{ maxHeight: 'calc(100vh - 220px)' }}>
//                 <table className="w-full">
//                   <thead className="bg-gray-50">
//                     <tr>
//                       <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Guest Name</th>
//                       <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Table</th>
//                       <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Status</th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y divide-gray-200">
//                     {guestList.map((guest, index) => (
//                       <tr key={index} className="hover:bg-gray-50">
//                         <td className="px-4 py-3 text-sm text-gray-800">{guest.name}</td>
//                         <td className="px-4 py-3 text-sm text-gray-800">{guest.table}</td>
//                         <td className="px-4 py-3 text-sm">
//                           <span className={`px-2 py-1 rounded-full text-xs ${guest.status === 'Checked In' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
//                             {guest.status}
//                           </span>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
            
//             {/* Desktop-only Offline Mode Status */}
//             {isOfflineMode && (
//               <div className="bg-green-50 p-2 flex items-center justify-center mt-4 rounded-lg">
//                 <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center mr-2">
//                   <span className="text-white text-xs">✓</span>
//                 </div>
//                 <span className="text-green-600 text-xs">Offline Mode Active</span>
//               </div>
//             )}
//           </div>
//         )}
//       </div>
      
//       <style jsx>{`
//         @keyframes scanMove {
//           0%, 100% { top: 20px; }
//           50% { top: calc(100% - 20px); }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default QRCodeScanner;


import React, { useState, useEffect, useRef } from 'react';

// Camera control component
const CameraView = ({ cameraActive, videoRef, facingMode, setFacingMode, flashOn, toggleFlash }) => {
  return (
    <div className="relative flex-1 bg-gray-100 rounded-lg overflow-hidden shadow-inner" style={{ height: '340px' }}>
      {/* Camera View */}
      {cameraActive ? (
        <video 
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay 
          playsInline
          muted
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-50">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#aaaaaa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mb-3">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
            <circle cx="12" cy="13" r="4"></circle>
          </svg>
          <span className="text-gray-400 text-lg">Camera inactive</span>
          <span className="text-gray-400 text-sm mt-1">Press "Start Scanning" below</span>
        </div>
      )}
      
      {/* Scanner Corner Markers */}
      {cameraActive && (
        <>
          {/* Top Left */}
          <div className="absolute top-0 left-0 w-14 h-14 pointer-events-none">
            <div className="absolute top-0 left-0 w-14 border-t-2 border-red-500 h-0"></div>
            <div className="absolute top-0 left-0 w-0 border-l-2 border-red-500 h-14"></div>
          </div>
          
          {/* Top Right */}
          <div className="absolute top-0 right-0 w-14 h-14 pointer-events-none">
            <div className="absolute top-0 right-0 w-14 border-t-2 border-red-500 h-0"></div>
            <div className="absolute top-0 right-0 w-0 border-r-2 border-red-500 h-14"></div>
          </div>
          
          {/* Bottom Left */}
          <div className="absolute bottom-0 left-0 w-14 h-14 pointer-events-none">
            <div className="absolute bottom-0 left-0 w-14 border-b-2 border-red-500 h-0"></div>
            <div className="absolute bottom-0 left-0 w-0 border-l-2 border-red-500 h-14"></div>
          </div>
          
          {/* Bottom Right */}
          <div className="absolute bottom-0 right-0 w-14 h-14 pointer-events-none">
            <div className="absolute bottom-0 right-0 w-14 border-b-2 border-red-500 h-0"></div>
            <div className="absolute bottom-0 right-0 w-0 border-r-2 border-red-500 h-14"></div>
          </div>
        </>
      )}
      
      {/* Scanning Animation */}
      {cameraActive && (
        <div 
          className="absolute left-6 right-6 h-1 bg-red-500"
          style={{
            animation: 'scanMove 2.5s infinite ease-in-out',
            top: '50%',
            boxShadow: '0 0 8px rgba(239, 68, 68, 0.7)',
            borderRadius: '2px'
          }}
        />
      )}
      
      {/* Camera Controls */}
      {cameraActive && (
        <div className="absolute bottom-5 left-0 right-0 flex justify-center space-x-6">
          {/* Camera Flip Button */}
          <button 
            className="w-14 h-14 rounded-full bg-white bg-opacity-90 shadow-lg flex items-center justify-center"
            onClick={() => setFacingMode(facingMode === 'environment' ? 'user' : 'environment')}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 9a3 3 0 1 0 6 0 3 3 0 1 0 -6 0"/>
              <path d="M9 19h6"/>
              <path d="M11.5 3a17 17 0 0 0 0 18"/>
              <path d="M12.5 3a17 17 0 0 1 0 18"/>
            </svg>
          </button>
          
          {/* Flash Toggle Button */}
          <button 
            className={`w-14 h-14 rounded-full shadow-lg flex items-center justify-center ${
              flashOn 
                ? 'bg-yellow-400 text-white' 
                : 'bg-white bg-opacity-90 text-gray-700'
            }`}
            onClick={toggleFlash}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 2L5 10H12L9 22L20 10H13L17 2L9 2"></path>
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};

// Event Information Card component
const EventInfoCard = ({ eventName, eventType, venue }) => {
  return (
    <div className="p-3 flex items-center">
      <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center mr-3">
        <span className="text-gray-400 text-xs">LOGO</span>
      </div>
      <div>
        <h2 className="text-base font-bold text-gray-800">{eventName}</h2>
        <p className="text-xs text-gray-600">{eventType}</p>
        <p className="text-xs text-gray-600">{venue}</p>
      </div>
    </div>
  );
};

// Statistics card component
const StatsCard = ({ checkedInCount, expectedCount, progress }) => {
  return (
    <div className="p-3 grid grid-cols-3 gap-2">
      <div className="flex flex-col items-center">
        <p className="text-xs text-gray-500">Checked In</p>
        <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center my-1">
          <span className="text-gray-700 text-sm">✓</span>
        </div>
        <p className="text-lg font-bold">{checkedInCount}</p>
      </div>
      
      <div className="flex flex-col items-center">
        <p className="text-xs text-gray-500">Expected</p>
        <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center my-1">
          <span className="text-gray-700 text-sm">👥</span>
        </div>
        <p className="text-lg font-bold">{expectedCount}</p>
      </div>
      
      <div className="flex flex-col items-center">
        <p className="text-xs text-gray-500">Progress</p>
        <div className="w-8 h-8 flex items-center justify-center my-1">
          <div className="w-8 h-8 relative">
            <svg viewBox="0 0 36 36" className="w-8 h-8">
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#eee"
                strokeWidth="3"
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#4CAF50"
                strokeWidth="3"
                strokeDasharray={`${progress}, 100`}
              />
            </svg>
          </div>
        </div>
        <p className="text-lg font-bold">{progress}%</p>
      </div>
    </div>
  );
};

// Scan button component
const ScanButton = ({ cameraActive, startCamera, stopCamera }) => {
  return (
    <div className="flex justify-center mx-3 mb-3">
      {!cameraActive ? (
        <button 
          className="w-full px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg flex items-center justify-center"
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
          className="w-full px-4 py-3 bg-gray-400 hover:bg-gray-500 text-white rounded-lg flex items-center justify-center"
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
  );
};

// Manual Entry Button component
const ManualEntryButton = ({ handleManualEntry }) => {
  return (
    <button 
      className="w-full p-3 flex items-center hover:bg-gray-50 transition-colors duration-200"
      onClick={handleManualEntry}
    >
      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mr-3 shadow-sm">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3Z"></path>
        </svg>
      </div>
      <span className="text-gray-800 text-sm">Enter Guest Code Manually</span>
    </button>
  );
};

// Guest List Table component
const GuestListTable = ({ guestList }) => {
  return (
    <table className="w-full">
      <thead className="bg-gray-50">
        <tr>
          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Guest Name</th>
          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Table</th>
          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Status</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-200">
        {guestList.map((guest, index) => (
          <tr key={index}>
            <td className="px-4 py-3 text-sm text-gray-800">{guest.name}</td>
            <td className="px-4 py-3 text-sm text-gray-800">{guest.table}</td>
            <td className="px-4 py-3">
              <span className={`px-2 py-1 rounded-full text-xs ${guest.status === 'Checked In' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                {guest.status}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

// Offline Status component
const OfflineStatus = () => {
  return (
    <div className="bg-green-50 p-2 flex items-center justify-center">
      <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center mr-2">
        <span className="text-white text-xs">✓</span>
      </div>
      <span className="text-green-600 text-xs">Offline Mode Active</span>
    </div>
  );
};

// Mobile Layout component
const MobileLayout = ({ 
  eventName, eventType, venue, 
  checkedInCount, expectedCount, progress, 
  cameraActive, videoRef, facingMode, setFacingMode, flashOn, toggleFlash,
  startCamera, stopCamera, handleManualEntry, isOfflineMode
}) => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white p-3 shadow-sm">
        <h1 className="text-lg font-bold text-gray-800">Check-in Mode</h1>
      </header>
      
      {/* Event Information Card */}
      <div className="m-3 bg-white rounded-lg shadow-sm overflow-hidden">
        <EventInfoCard 
          eventName={eventName} 
          eventType={eventType} 
          venue={venue} 
        />
      </div>
      
      {/* Stats Card */}
      <div className="mx-3 bg-white rounded-lg shadow-sm">
        <StatsCard 
          checkedInCount={checkedInCount} 
          expectedCount={expectedCount} 
          progress={progress} 
        />
      </div>
      
      {/* QR Scanner Card */}
      <div className="m-3 flex-1 bg-white rounded-lg shadow-sm overflow-hidden">
        <h3 className="p-3 text-base font-semibold text-center text-gray-800">Scan QR Code</h3>
        
        <CameraView 
          cameraActive={cameraActive}
          videoRef={videoRef}
          facingMode={facingMode}
          setFacingMode={setFacingMode}
          flashOn={flashOn}
          toggleFlash={toggleFlash}
        />
        
        <ScanButton 
          cameraActive={cameraActive}
          startCamera={startCamera}
          stopCamera={stopCamera}
        />
      </div>
      
      {/* Manual Entry Button */}
      <div className="mx-3 mb-3 bg-white rounded-lg shadow-sm overflow-hidden">
        <ManualEntryButton handleManualEntry={handleManualEntry} />
      </div>
      
      {/* Offline Mode Status */}
      {isOfflineMode && (
        <div className="mt-auto">
          <OfflineStatus />
        </div>
      )}
      
      <style jsx>{`
        @keyframes scanMove {
          0%, 100% { top: 20px; }
          50% { top: calc(100% - 20px); }
        }
      `}</style>
    </div>
  );
};

// Desktop Layout component
const DesktopLayout = ({ 
  eventName, eventType, venue, 
  checkedInCount, expectedCount, progress, 
  cameraActive, videoRef, facingMode, setFacingMode, flashOn, toggleFlash,
  startCamera, stopCamera, handleManualEntry, isOfflineMode, guestList
}) => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Left Column - Scanner */}
      <div className="w-1/2 p-4 flex flex-col">
        {/* Scanner Section */}
        <div className="bg-white rounded-lg shadow-sm p-4 flex-1 flex flex-col">
          <h3 className="text-base font-semibold text-center text-gray-800 mb-4">Scan QR Code</h3>
          
          <div className="flex-1">
            <CameraView 
              cameraActive={cameraActive}
              videoRef={videoRef}
              facingMode={facingMode}
              setFacingMode={setFacingMode}
              flashOn={flashOn}
              toggleFlash={toggleFlash}
            />
          </div>
          
          <div className="mt-4">
            <ScanButton 
              cameraActive={cameraActive}
              startCamera={startCamera}
              stopCamera={stopCamera}
            />
          </div>
          
          {/* Manual Entry Button */}
          <div className="mt-4 bg-white border border-gray-200 rounded-lg">
            <ManualEntryButton handleManualEntry={handleManualEntry} />
          </div>
        </div>
      </div>
      
      {/* Right Column */}
      <div className="w-1/2 p-4 flex flex-col space-y-4">
        {/* Event Info Card */}
        <div className="bg-white rounded-lg shadow-sm">
          <EventInfoCard 
            eventName={eventName} 
            eventType={eventType} 
            venue={venue} 
          />
        </div>
        
        {/* Stats Card */}
        <div className="bg-white rounded-lg shadow-sm">
          <StatsCard 
            checkedInCount={checkedInCount} 
            expectedCount={expectedCount} 
            progress={progress} 
          />
        </div>
        
        {/* Guest List */}
        <div className="bg-white rounded-lg shadow-sm flex-1 flex flex-col">
          <h3 className="p-4 text-base font-semibold text-gray-800 border-b">Guest List</h3>
          
          <div className="overflow-auto flex-1">
            <GuestListTable guestList={guestList} />
          </div>
        </div>
        
        {/* Offline Mode Status */}
        {isOfflineMode && (
          <div>
            <OfflineStatus />
          </div>
        )}
      </div>
      
      <style jsx>{`
        @keyframes scanMove {
          0%, 100% { top: 20px; }
          50% { top: calc(100% - 20px); }
        }
      `}</style>
    </div>
  );
};

// Main component
const QRCodeScanner = () => {
  const [cameraActive, setCameraActive] = useState(false);
  const [flashOn, setFlashOn] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [permission, setPermission] = useState(false);
  const videoRef = useRef(null);
  
  const eventName = "Deborah & 'Damilare";
  const eventType = "Traditional Ceremony";
  const venue = "St. Paul's Cathedral";
  const checkedInCount = 148;
  const expectedCount = 185;
  const isOfflineMode = true;
  const progress = Math.round((checkedInCount / expectedCount) * 100);
  
  // Guest list data
  const guestList = [
    { name: "John & Jane Smith", table: "Table 4", status: "Checked In" },
    { name: "David Johnson", table: "Table 2", status: "Checked In" },
    { name: "Sarah Williams", table: "Table 1", status: "Expected" },
    { name: "Michael Brown", table: "Table 3", status: "Expected" }
  ];
  
  // State to track camera facing mode
  const [facingMode, setFacingMode] = useState('environment'); // Default to back camera
  const [isMobile, setIsMobile] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  
  // Detect device type
  useEffect(() => {
    const checkDeviceType = () => {
      const userAgent = navigator.userAgent || navigator.vendor || window.opera;
      const mobileRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
      const isMobileDevice = mobileRegex.test(userAgent);
      setIsMobile(isMobileDevice);
      
      // Check if desktop based on window width
      setIsDesktop(window.innerWidth >= 1024);
    };
    
    checkDeviceType();
    
    // Update on resize
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  // Initialize camera access
  useEffect(() => {
    const setupCamera = async () => {
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const videoDevices = devices.filter(device => device.kind === 'videoinput');
        
        let constraints = {
          video: {
            width: { ideal: 1280 },
            height: { ideal: 720 }
          },
          audio: false
        };
        
        if (isMobile) {
          constraints.video.facingMode = facingMode;
        } else {
          if (videoDevices.length > 0) {
            constraints.video.deviceId = videoDevices[0].deviceId;
          }
        }
        
        const stream = await navigator.mediaDevices.getUserMedia(constraints);
        
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setPermission(true);
        }
      } catch (err) {
        console.error('Error accessing camera:', err);
        setPermission(false);
        
        if (facingMode === 'environment') {
          setFacingMode('user');
        }
      }
    };
    
    if (cameraActive) {
      setupCamera();
    }
    
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const tracks = videoRef.current.srcObject.getTracks();
        tracks.forEach(track => track.stop());
      }
    };
  }, [cameraActive, facingMode, isMobile]);
  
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
  
  const handleManualEntry = () => {
    console.log("Manual entry requested");
  };

  return isDesktop ? (
    <DesktopLayout 
      eventName={eventName}
      eventType={eventType}
      venue={venue}
      checkedInCount={checkedInCount}
      expectedCount={expectedCount}
      progress={progress}
      cameraActive={cameraActive}
      videoRef={videoRef}
      facingMode={facingMode}
      setFacingMode={setFacingMode}
      flashOn={flashOn}
      toggleFlash={toggleFlash}
      startCamera={startCamera}
      stopCamera={stopCamera}
      handleManualEntry={handleManualEntry}
      isOfflineMode={isOfflineMode}
      guestList={guestList}
    />
  ) : (
    <MobileLayout 
      eventName={eventName}
      eventType={eventType}
      venue={venue}
      checkedInCount={checkedInCount}
      expectedCount={expectedCount}
      progress={progress}
      cameraActive={cameraActive}
      videoRef={videoRef}
      facingMode={facingMode}
      setFacingMode={setFacingMode}
      flashOn={flashOn}
      toggleFlash={toggleFlash}
      startCamera={startCamera}
      stopCamera={stopCamera}
      handleManualEntry={handleManualEntry}
      isOfflineMode={isOfflineMode}
    />
  );
};

export default QRCodeScanner;