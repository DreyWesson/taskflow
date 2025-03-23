import React, { useEffect } from 'react';

const ScannerView = ({ children, videoRef, isActive, facingMode, size }) => {
  const isMobile = size === 'small';
  
  // Initialize camera when active
  useEffect(() => {
    if (isActive && videoRef.current) {
      const setupCamera = async () => {
        try {
          const constraints = {
            video: {
              facingMode: facingMode,
              width: { ideal: 1280 },
              height: { ideal: 720 }
            },
            audio: false
          };
          
          const stream = await navigator.mediaDevices.getUserMedia(constraints);
          
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } catch (err) {
          console.error('Error accessing camera:', err);
        }
      };
      
      setupCamera();
    }
    
    // Cleanup function
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const tracks = videoRef.current.srcObject.getTracks();
        tracks.forEach(track => track.stop());
      }
    };
  }, [isActive, facingMode]);
  
  return (
    <div className={`${isMobile ? 'm-3' : 'mx-4 mt-4 mb-2'} flex-1 bg-white dark:bg-neutral-300 rounded-lg shadow-sm overflow-hidden`}>
      <h3 className={`${isMobile ? 'p-3 text-base' : 'p-4 text-lg'} font-semibold text-center text-gray-800 ${!isMobile && 'border-black'}`}>Scan QR Code</h3>
      
      <div className={`relative ${isMobile ? 'mx-3 mb-4' : 'mx-4 mb-2'} bg-gray-100 dark:bg-neutral-300 rounded-lg overflow-hidden shadow-inner`} 
           style={{ height: isMobile ? '300px' : '360px' }}>
        {isActive ? (
          <video 
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay 
            playsInline
            muted
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-50 dark:bg-neutral-100">
            <svg width={isMobile ? '36' : '64'} height={isMobile ? '36' : '64'} viewBox="0 0 24 24" fill="none" stroke="#aaaaaa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mb-3">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
              <circle cx="12" cy="13" r="4"></circle>
            </svg>
            <span className={`text-gray-700 ${isMobile ? 'text-sm' : 'text-lg'}`}>Camera inactive</span>
            <span className={`text-gray-400 ${isMobile ? 'text-xs' : 'text-sm'} mt-1`}>Press "Start Scanning" below</span>
          </div>
        )}
        
        {isActive && (
          <>
            {/* Scanner Corner Markers */}
            <div className="absolute top-0 left-0 w-14 h-14 pointer-events-none">
              <div className="absolute top-0 left-0 w-14 border-t-2 border-red-500 h-0"></div>
              <div className="absolute top-0 left-0 w-0 border-l-2 border-red-500 h-14"></div>
            </div>
            
            <div className="absolute top-0 right-0 w-14 h-14 pointer-events-none">
              <div className="absolute top-0 right-0 w-14 border-t-2 border-red-500 h-0"></div>
              <div className="absolute top-0 right-0 w-0 border-r-2 border-red-500 h-14"></div>
            </div>
            
            <div className="absolute bottom-0 left-0 w-14 h-14 pointer-events-none">
              <div className="absolute bottom-0 left-0 w-14 border-b-2 border-red-500 h-0"></div>
              <div className="absolute bottom-0 left-0 w-0 border-l-2 border-red-500 h-14"></div>
            </div>
            
            <div className="absolute bottom-0 right-0 w-14 h-14 pointer-events-none">
              <div className="absolute bottom-0 right-0 w-14 border-b-2 border-red-500 h-0"></div>
              <div className="absolute bottom-0 right-0 w-0 border-r-2 border-red-500 h-14"></div>
            </div>
            
            {/* Scanning Animation */}
            <div 
              className="absolute left-6 right-6 h-1 bg-red-500"
              style={{
                animation: 'scanMove 2.5s infinite ease-in-out',
                top: '50%',
                boxShadow: '0 0 8px rgba(239, 68, 68, 0.7)',
                borderRadius: '2px'
              }}
            />
            
            {/* Camera Controls (passed as children) */}
            {children}
          </>
        )}
      </div>
    </div>
  );
};

export default ScannerView;