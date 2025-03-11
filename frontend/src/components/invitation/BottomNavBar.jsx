// import React, { useState, useEffect, useRef } from 'react';

// const BottomNavBar = ({ scrollToRSVP }) => {
//   const [showColoredRSVP, setShowColoredRSVP] = useState(false);
//   const lastVisibilityState = useRef(false);
//   const checkCountRef = useRef(0);
  
//   // Function to check if the main RSVP button is in view
//   const checkRSVPButtonVisibility = () => {
//     // Find the main RSVP button in the DOM - try multiple possible selectors
//     const mainRSVPButton = document.querySelector('button.bg-red-400') || 
//                            document.querySelector('button.bg-red-500') ||
//                            document.querySelector('button.w-full') ||
//                            document.getElementById('rsvp-button');
    
//     if (mainRSVPButton) {
//       const rect = mainRSVPButton.getBoundingClientRect();
//       const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
      
//       // Only update state if visibility has changed
//       if (lastVisibilityState.current !== isVisible) {
//         lastVisibilityState.current = isVisible;
//         setShowColoredRSVP(!isVisible);
//       }
      
//       checkCountRef.current++;
//     } else {
//       // If we can't find the button after several attempts, default to colored (active)
//       checkCountRef.current++;
//       if (checkCountRef.current > 5) {
//         setShowColoredRSVP(true);
//       }
//     }
//   };

//   // Set up scroll listener for checking button visibility
//   useEffect(() => {
//     // Initial check
//     setTimeout(checkRSVPButtonVisibility, 300); // Delay initial check to ensure DOM is ready
    
//     // Add scroll event listener with throttling
//     let scrollTimeout;
//     const handleScroll = () => {
//       if (!scrollTimeout) {
//         scrollTimeout = setTimeout(() => {
//           checkRSVPButtonVisibility();
//           scrollTimeout = null;
//         }, 100); // Throttle to every 100ms
//       }
//     };
    
//     window.addEventListener('scroll', handleScroll, { passive: true });
    
//     // Set up periodic checks as fallback
//     const intervalId = setInterval(checkRSVPButtonVisibility, 500);
    
//     return () => {
//       window.removeEventListener('scroll', handleScroll);
//       clearInterval(intervalId);
//       if (scrollTimeout) {
//         clearTimeout(scrollTimeout);
//       }
//     };
//   }, []);
  
//   // Function to handle RSVP button click
//   const handleRSVPClick = () => {
//     if (scrollToRSVP) {
//       scrollToRSVP();
//     }
//   };

//   return (
//     <div className="fixed bottom-5 left-1/2 transform -translate-x-1/2 z-50">
//       {/* Navigation Bar */}
//       <div className="relative flex items-center justify-between bg-white rounded-xl px-5 py-2.5 shadow-lg" 
//            style={{ 
//              boxShadow: '0 5px 15px rgba(0, 0, 0, 0.15)', 
//              width: '220px',
//            }}>
           
//         {/* Home Icon */}
//         <button 
//           className="flex items-center justify-center w-12 h-12 rounded-full text-gray-500 hover:text-red-500 p-2"
//           aria-label="Home"
//         >
//           <svg className="w-7 h-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
//           </svg>
//         </button>
        
//         {/* Spacer for RSVP button */}
//         <div className="w-12"></div>
        
//         {/* Gallery Icon */}
//         <button 
//           className="flex items-center justify-center w-12 h-12 rounded-full text-gray-500 hover:text-red-500 p-2"
//           aria-label="Gallery"
//         >
//           <svg className="w-7 h-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
//           </svg>
//         </button>
//       </div>
      
//       {/* Dynamic RSVP Button */}
//       <button 
//         onClick={handleRSVPClick}
//         className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
//                    flex items-center justify-center rounded-full
//                    shadow-lg border-4 border-white focus:outline-none"
//         style={{ 
//           backgroundColor: showColoredRSVP ? '#ef4444' : '#e5e7eb',
//           color: showColoredRSVP ? 'white' : '#6b7280',
//           boxShadow: showColoredRSVP 
//             ? '0 6px 16px rgba(239, 68, 68, 0.25)' 
//             : '0 6px 16px rgba(0, 0, 0, 0.15)',
//           width: '4.5rem',
//           height: '4.5rem',
//           transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
//         }}
//         aria-label="RSVP"
//       >
//         <span className="font-bold text-base">RSVP</span>
//       </button>
//     </div>
//   );
// };

// export default BottomNavBar;

import React, { useState, useEffect, useRef } from 'react';

/**
 * A navigation bar with a dynamic RSVP button that changes color
 * based on the visibility of the main RSVP button in the content.
 */
const BottomNavBar = ({ scrollToRSVP }) => {
  const [showColoredRSVP, setShowColoredRSVP] = useState(false);
  const lastVisibilityState = useRef(false);
  const checkCountRef = useRef(0);
  
  // Function to check if the main RSVP button is in view
  const checkRSVPButtonVisibility = () => {
    // Find the main RSVP button in the DOM - try multiple possible selectors
    const mainRSVPButton = document.querySelector('button.bg-red-400') || 
                           document.querySelector('button.bg-red-500') ||
                           document.querySelector('button.w-full') ||
                           document.getElementById('rsvp-button');
    
    if (mainRSVPButton) {
      const rect = mainRSVPButton.getBoundingClientRect();
      const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
      
      // Only update state if visibility has changed
      if (lastVisibilityState.current !== isVisible) {
        lastVisibilityState.current = isVisible;
        setShowColoredRSVP(!isVisible);
      }
      
      checkCountRef.current++;
    } else {
      // If we can't find the button after several attempts, default to colored (active)
      checkCountRef.current++;
      if (checkCountRef.current > 5) {
        setShowColoredRSVP(true);
      }
    }
  };

  // Set up scroll listener for checking button visibility
  useEffect(() => {
    // Initial check
    setTimeout(checkRSVPButtonVisibility, 300); // Delay initial check to ensure DOM is ready
    
    // Add scroll event listener with throttling
    let scrollTimeout;
    const handleScroll = () => {
      if (!scrollTimeout) {
        scrollTimeout = setTimeout(() => {
          checkRSVPButtonVisibility();
          scrollTimeout = null;
        }, 100); // Throttle to every 100ms
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Set up periodic checks as fallback
    const intervalId = setInterval(checkRSVPButtonVisibility, 500);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(intervalId);
      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }
    };
  }, []);
  
  // Function to handle RSVP button click
  const handleRSVPClick = () => {
    if (scrollToRSVP) {
      scrollToRSVP();
    }
  };

  return (
    <div className="fixed bottom-5 left-1/2 transform -translate-x-1/2 z-50">
      {/* Navigation Bar */}
      <div className="relative flex items-center justify-between bg-white rounded-xl px-6 py-2.5 shadow-lg" 
           style={{ 
             boxShadow: '0 5px 15px rgba(0, 0, 0, 0.15)', 
             width: '260px',
           }}>
           
        {/* Home Icon */}
        <button 
          className="flex items-center justify-center w-12 h-12 rounded-full text-gray-500 hover:text-red-500 p-2"
          aria-label="Home"
        >
          <svg className="w-7 h-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        </button>
        
        {/* Spacer for RSVP button */}
        <div className="w-14"></div>
        
        {/* Gallery Icon */}
        <button 
          className="flex items-center justify-center w-12 h-12 rounded-full text-gray-500 hover:text-red-500 p-2"
          aria-label="Gallery"
        >
          <svg className="w-7 h-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </button>
      </div>
      
      {/* Dynamic RSVP Button */}
      <button 
        onClick={handleRSVPClick}
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                   flex items-center justify-center rounded-full
                   shadow-lg border-4 border-white focus:outline-none"
        style={{ 
          backgroundColor: showColoredRSVP ? '#ef4444' : '#f3f4f6',
          color: showColoredRSVP ? 'white' : '#9ca3af',
          boxShadow: showColoredRSVP 
            ? '0 6px 16px rgba(239, 68, 68, 0.25)' 
            : '0 6px 16px rgba(0, 0, 0, 0.1)',
          width: '4.5rem',
          height: '4.5rem',
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
        aria-label="RSVP"
      >
        <span className="font-bold text-base">RSVP</span>
      </button>
    </div>
  );
};

export default BottomNavBar;