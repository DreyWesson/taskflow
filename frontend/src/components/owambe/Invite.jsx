// import React, { useEffect, useState, useRef, useCallback } from "react";
// import WeddingAttireCard from "../invitation/WeddingAttireCard";

// const customStyles = `
//   @keyframes fadeIn {
//     from { opacity: 0; transform: translate3d(-50%, 20px, 0); }
//     to { opacity: 1; transform: translate3d(-50%, 0, 0); }
//   }
  
//   .animate-fadeIn {
//     animation: fadeIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
//     will-change: transform, opacity;
//   }
  
//   /* Spring-like transition with hardware acceleration */
//   .spring-transition {
//     transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
//     transform: translate3d(0,0,0);
//     will-change: transform, box-shadow;
//   }

//   /* Optimized gentle pulse animation */
//   @keyframes gentle-pulse {
//     0% { transform: scale3d(1, 1, 1); }
//     50% { transform: scale3d(1.03, 1.03, 1); }
//     100% { transform: scale3d(1, 1, 1); }
//   }
  
//   .gentle-pulse {
//     animation: gentle-pulse 3s cubic-bezier(0.445, 0.05, 0.55, 0.95) infinite;
//     will-change: transform;
//   }
// `;

// const WeddingInvitation = () => {
//   const [isMobile, setIsMobile] = useState(false);
//   const [scrollPosition, setScrollPosition] = useState(0);
//   const [overlayHeight, setOverlayHeight] = useState(70); // Default value
//   const [showFloatingRSVP, setShowFloatingRSVP] = useState(false);
//   const [isDragging, setIsDragging] = useState(false);
//   const [dragStartY, setDragStartY] = useState(0);
//   const [initialTouchY, setInitialTouchY] = useState(0);

//   // Refs
//   const contentRef = useRef(null);
//   const rsvpButtonRef = useRef(null);
//   const eventInfoRef = useRef(null);
//   const lastScrollY = useRef(0);
//   const animationFrameId = useRef(null);
//   const resizeTimeoutRef = useRef(null);

//   // Update the calculateOverlayPosition function:
//   const calculateOverlayPosition = useCallback(() => {
//     const maxScrollHeight = 300; // Point at which overlay reaches top
//     const scrollRatio = Math.min(1, scrollPosition / maxScrollHeight);
//     // Use quadratic easing for smoother deceleration
//     const transformedRatio = 1 - (1 - scrollRatio) * (1 - scrollRatio);

//     return Math.max(0, (1 - transformedRatio) * overlayHeight);
//   }, [scrollPosition, overlayHeight]);

//   // Debounced window resize handler
//   const handleResize = useCallback(() => {
//     clearTimeout(resizeTimeoutRef.current);
//     resizeTimeoutRef.current = setTimeout(() => {
//       setIsMobile(window.innerWidth < 768);
//       calculateInitialHeight();
//     }, 200);
//   }, []);

//   const handleViewOptions = () => {
//     // This would open your attire selection modal
//     console.log("Opening attire selection modal");
//   };

//   // Calculate the initial overlay height
//   const calculateInitialHeight = useCallback(() => {
//     if (rsvpButtonRef.current && eventInfoRef.current) {
//       const rsvpRect = rsvpButtonRef.current.getBoundingClientRect();
//       const eventInfoRect = eventInfoRef.current.getBoundingClientRect();
//       const viewportHeight = window.innerHeight;

//       // Calculate overlay height to show RSVP button with padding
//       const extraPadding = isMobile ? 80 : 100;
//       const overlayHeight = rsvpRect.bottom - eventInfoRect.top + extraPadding;
//       const overlayPercentage = (overlayHeight / viewportHeight) * 100;

//       // Add bounds to ensure good initial visibility
//       const minHeight = isMobile ? 60 : 65;
//       const maxHeight = isMobile ? 80 : 75;
//       const boundedPercentage = Math.min(
//         Math.max(overlayPercentage, minHeight),
//         maxHeight
//       );

//       setOverlayHeight(100 - boundedPercentage);
//     }
//   }, [isMobile]);

//   // Optimized scroll handler using requestAnimationFrame
//   const handleScroll = useCallback(() => {
//     if (contentRef.current) {
//       const currentScrollY = contentRef.current.scrollTop;

//       // Only update if scroll changed significantly (reduces re-renders)
//       if (Math.abs(currentScrollY - lastScrollY.current) > 5) {
//         // Increase threshold to 5px
//         setScrollPosition(currentScrollY);
//         lastScrollY.current = currentScrollY;

//         // Check RSVP button visibility for floating button display
//         if (rsvpButtonRef.current) {
//           const rsvpRect = rsvpButtonRef.current.getBoundingClientRect();
//           const isVisible =
//             rsvpRect.top < window.innerHeight && rsvpRect.bottom > 0;
//           setShowFloatingRSVP(!isVisible);
//         }
//       }

//       animationFrameId.current = requestAnimationFrame(handleScroll);
//     }
//   }, []);

//   // Touch handlers for improved mobile interaction
//   const handleTouchStart = useCallback((e) => {
//     if (contentRef.current) {
//       setIsDragging(true);
//       setDragStartY(contentRef.current.scrollTop);
//       setInitialTouchY(e.touches[0].clientY);
//     }
//   }, []);

//   const handleTouchMove = useCallback(
//     (e) => {
//       if (isDragging && contentRef.current) {
//         const touchDelta = initialTouchY - e.touches[0].clientY;
//         const newScrollTop = dragStartY + touchDelta;

//         // Apply scrolling directly for more responsive feel
//         contentRef.current.scrollTop = newScrollTop;
//       }
//     },
//     [isDragging, initialTouchY, dragStartY]
//   );

//   const handleTouchEnd = useCallback(() => {
//     setIsDragging(false);
//   }, []);

//   // Scroll to RSVP section
//   const scrollToRSVP = useCallback(() => {
//     if (rsvpButtonRef.current && contentRef.current) {
//       const offset = isMobile ? 100 : 120;
//       const rsvpPosition = rsvpButtonRef.current.offsetTop - offset;

//       contentRef.current.scrollTo({
//         top: rsvpPosition,
//         behavior: "smooth",
//       });
//     }
//   }, [isMobile]);

//   // Setup event listeners and calculations
//   useEffect(() => {
//     // Initial setup
//     setIsMobile(window.innerWidth < 768);
//     calculateInitialHeight();

//     // Start scroll tracking with RAF for smoother performance
//     animationFrameId.current = requestAnimationFrame(handleScroll);

//     // Add event listeners
//     window.addEventListener("resize", handleResize);

//     const currentContentRef = contentRef.current;
//     if (currentContentRef) {
//       currentContentRef.addEventListener("touchstart", handleTouchStart, {
//         passive: true,
//       });
//       currentContentRef.addEventListener("touchmove", handleTouchMove, {
//         passive: true,
//       });
//       currentContentRef.addEventListener("touchend", handleTouchEnd);
//       currentContentRef.addEventListener("touchcancel", handleTouchEnd);
//     }

//     // Cleanup function
//     return () => {
//       window.removeEventListener("resize", handleResize);

//       if (currentContentRef) {
//         currentContentRef.removeEventListener("touchstart", handleTouchStart);
//         currentContentRef.removeEventListener("touchmove", handleTouchMove);
//         currentContentRef.removeEventListener("touchend", handleTouchEnd);
//         currentContentRef.removeEventListener("touchcancel", handleTouchEnd);
//       }

//       if (animationFrameId.current) {
//         cancelAnimationFrame(animationFrameId.current);
//       }

//       if (resizeTimeoutRef.current) {
//         clearTimeout(resizeTimeoutRef.current);
//       }
//     };
//   }, [
//     handleResize,
//     handleScroll,
//     handleTouchStart,
//     handleTouchMove,
//     handleTouchEnd,
//     calculateInitialHeight,
//   ]);

//   // Re-calculate initial height when device type changes
//   useEffect(() => {
//     calculateInitialHeight();
//   }, [isMobile, calculateInitialHeight]);

//   // Calculate header opacity based on scroll position
//   const headerOpacity = Math.max(0, 1 - scrollPosition / 150);

//   // Get current overlay position
//   const overlayPosition = calculateOverlayPosition();

//   return (
//     <div className="flex flex-col h-screen w-full bg-black overflow-hidden relative mx-auto" 
//      style={{ maxWidth: isMobile ? '100%' : '800px' }}>
//       {/* Custom styles */}
//       <style>{customStyles}</style>

//       {/* Desktop Navigation */}
//       {!isMobile && (
//         <div
//           className="fixed top-0 left-0 w-full bg-black bg-opacity-70 backdrop-blur-sm z-30 transition-opacity duration-300"
//           style={{
//             opacity: Math.min(1, scrollPosition / 100),
//             transform: `translateY(${scrollPosition < 10 ? "-100%" : "0"})`,
//             transition: "transform 0.3s ease-out, opacity 0.3s ease-out",
//           }}
//         >
//           <div className="max-w-4xl mx-auto flex items-center justify-between px-8 py-4">
//             <div className="text-white text-xl font-serif">
//               Deborah & 'Damilare
//             </div>
//             <div className="flex space-x-8">
//               <a
//                 href="#story"
//                 className="text-white hover:text-red-300 transition-colors"
//                 onClick={(e) => {
//                   e.preventDefault();
//                   const storyElement = document.getElementById("story");
//                   if (storyElement && contentRef.current) {
//                     const position = storyElement.offsetTop - 100;
//                     contentRef.current.scrollTo({
//                       top: position,
//                       behavior: "smooth",
//                     });
//                   }
//                 }}
//               >
//                 Our Story
//               </a>
//               <a
//                 href="#event-info"
//                 className="text-white hover:text-red-300 transition-colors"
//                 onClick={(e) => {
//                   e.preventDefault();
//                   if (eventInfoRef.current && contentRef.current) {
//                     const position = eventInfoRef.current.offsetTop - 100;
//                     contentRef.current.scrollTo({
//                       top: position,
//                       behavior: "smooth",
//                     });
//                   }
//                 }}
//               >
//                 Event
//               </a>
//               <a
//                 href="#venues"
//                 className="text-white hover:text-red-300 transition-colors"
//                 onClick={(e) => {
//                   e.preventDefault();
//                   const venuesElement = document.getElementById("venues");
//                   if (venuesElement && contentRef.current) {
//                     const position = venuesElement.offsetTop - 100;
//                     contentRef.current.scrollTo({
//                       top: position,
//                       behavior: "smooth",
//                     });
//                   }
//                 }}
//               >
//                 Venues
//               </a>
//               <button
//                 className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full shadow-md transition-colors"
//                 onClick={scrollToRSVP}
//               >
//                 RSVP
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {isMobile && (
//         <div
//           className="fixed bottom-6 left-1/2 z-30"
//           style={{
//             opacity: showFloatingRSVP ? 1 : 0,
//             transform: `translate3d(-50%, ${
//               showFloatingRSVP ? "0" : "20px"
//             }, 0)`,
//             pointerEvents: showFloatingRSVP ? "auto" : "none",
//             transition:
//               "opacity 0.25s ease-out, transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
//             willChange: "opacity, transform",
//           }}
//         >
//           <button
//             className="bg-red-500 hover:bg-red-600 text-white rounded-full w-16 h-16 flex items-center justify-center spring-transition"
//             style={{
//               boxShadow:
//                 "0 10px 25px -5px rgba(0, 0, 0, 0.3), 0 8px 10px -6px rgba(0, 0, 0, 0.2)",
//             }}
//             onClick={scrollToRSVP}
//           >
//             <span className="font-bold text-sm">RSVP</span>
//           </button>
//         </div>
//       )}

//       <div
//         className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center z-0"
//         style={{
//           opacity: headerOpacity,
//           transform: "translate3d(0,0,0)", // Add this line
//           transition: "opacity 0.3s ease-out",
//           willChange: "opacity",
//         }}
//       >
//         <h1
//           className={`font-serif text-white ${
//             isMobile ? "text-5xl" : "text-7xl"
//           } mb-8 text-center px-4`}
//         >
//           Deborah & 'Damilare
//         </h1>
//         <div className="bg-neutral-700 rounded-full px-6 py-2">
//           <h2 className="text-white text-lg font-medium">APRIL 26</h2>
//         </div>
//       </div>

//       {/* Scrollable Content Overlay */}

//       <div
//         ref={contentRef}
//         className="absolute left-0 w-full bg-transparent overflow-y-auto z-10 no-scrollbar"
//         style={{
//           height: "100%",
//           top: `${overlayPosition}vh`,
//           WebkitOverflowScrolling: "touch",
//           transform: "translate3d(0,0,0)", // Add this line
//           willChange: "top", // Add this line
//           transition: isDragging
//             ? "none"
//             : "top 0.3s cubic-bezier(0.16, 1, 0.3, 1)", // Smoother easing
//         }}
//       >
//         {/* Drag handle - more prominent for better usability */}
//         <div className="w-full flex justify-center pt-2 pb-4">
//           <div className="w-16 h-1.5 bg-gray-300 rounded-full opacity-80 hover:opacity-100 transition-opacity"></div>
//         </div>

//         {/* Main Content Container */}
//         <div className="bg-white rounded-t-3xl text-black min-h-screen pb-24 shadow-2xl">
//           {/* Content Container with Responsive Padding and Max Width */}
//           <div className={`${isMobile ? "p-6" : "p-8 max-w-3xl mx-auto"}`}>
//             {/* Our Story Section - Moved to the beginning */}
//             <section className="mb-8" id="story">
//               <h2
//                 className={`font-bold ${
//                   isMobile ? "text-3xl mb-4" : "text-4xl mb-6"
//                 }`}
//               >
//                 Our Story
//               </h2>
//               <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
//                 <p className="text-gray-700 mb-4">
//                   Deborah and 'Damilare's journey began three years ago when
//                   they met at a mutual friend's birthday celebration. What
//                   started as a casual conversation blossomed into a beautiful
//                   relationship built on love, trust, and shared values.
//                 </p>
//                 <p className="text-gray-700 mb-4">
//                   After two wonderful years together, 'Damilare proposed during
//                   a surprise getaway to Zanzibar. Now, they invite you to join
//                   them as they begin their forever journey together.
//                 </p>
//               </div>
//             </section>

//             {/* RSVP Call-to-Action - Positioned strategically after the story */}
//             <div className="mb-8">
//               <button
//                 ref={rsvpButtonRef}
//                 className="w-full bg-red-400 hover:bg-red-500 text-white font-bold py-4 px-4 rounded-lg transition duration-200 shadow-md hover:shadow-lg transform hover:scale-[1.01] active:scale-[0.99] gentle-pulse"
//               >
//                 RSVP NOW
//               </button>
//               <p className="text-center text-gray-500 text-sm mt-2">
//                 Please respond by March 26, 2025
//               </p>
//             </div>

//             {/* Event Information Section */}
//             <section className="mb-8" ref={eventInfoRef} id="event-info">
//               <h2
//                 className={`font-bold ${
//                   isMobile ? "text-3xl mb-4" : "text-4xl mb-6"
//                 }`}
//               >
//                 Event Information
//               </h2>
//               <div className="bg-white rounded-lg shadow-md p-4 flex items-center mb-4 hover:shadow-lg transition-shadow">
//                 <div className="bg-gray-100 rounded-lg p-2 mr-4 flex-shrink-0">
//                   <span className="block text-center text-sm text-red-500 font-bold">
//                     APR
//                   </span>
//                   <span className="block text-center font-bold">26</span>
//                 </div>
//                 <div>
//                   <h3 className="text-2xl font-bold mb-1">
//                     Saturday, April 26, 2025
//                   </h3>
//                   <p className="text-gray-600 text-xl">
//                     Traditional Ceremony • 2:00 PM
//                   </p>
//                 </div>
//               </div>
//             </section>

//             {/* Venues Section */}
//             <section className="mb-8" id="venues">
//               <h2
//                 className={`font-bold ${
//                   isMobile ? "text-3xl mb-4" : "text-4xl mb-6"
//                 }`}
//               >
//                 Venues
//               </h2>

//               {/* Ceremony Venue */}
//               <div className="bg-white rounded-lg shadow-md p-4 flex mb-4 hover:shadow-lg transition-shadow">
//                 <div className="bg-gray-100 rounded-full p-3 mr-4 flex items-center justify-center flex-shrink-0">
//                   <svg
//                     className="w-6 h-6 text-gray-400"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     xmlns="http://www.w3.org/2000/svg"
//                   >
//                     <path
//                       d="M12 3L4 9V21H20V9L12 3Z"
//                       stroke="currentColor"
//                       strokeWidth="2"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                     />
//                   </svg>
//                 </div>
//                 <div className="flex-grow">
//                   <h3 className="text-2xl font-bold">St. Paul's Cathedral</h3>
//                   <p className="text-gray-600 mb-1">123 Church Road, Lagos</p>
//                   <p className="text-gray-600 mb-3">Ceremony • 2:00 PM</p>
//                   <div className={`flex ${isMobile ? "justify-end" : ""}`}>
//                     <button className="border border-red-400 text-red-400 hover:bg-red-400 hover:text-white px-6 py-2 rounded-full transition duration-200 transform hover:scale-[1.02] active:scale-[0.98]">
//                       DIRECTIONS
//                     </button>
//                   </div>
//                 </div>
//               </div>

//               {/* Reception Venue */}
//               <div className="bg-white rounded-lg shadow-md p-4 flex hover:shadow-lg transition-shadow">
//                 <div className="bg-gray-100 rounded-full p-3 mr-4 flex items-center justify-center flex-shrink-0">
//                   <svg
//                     className="w-6 h-6 text-yellow-500"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     xmlns="http://www.w3.org/2000/svg"
//                   >
//                     <path
//                       d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z"
//                       stroke="currentColor"
//                       strokeWidth="2"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                     />
//                     <path
//                       d="M19.4 15C19.2669 15.3016 19.2272 15.6362 19.286 15.9606C19.3448 16.285 19.4995 16.5843 19.73 16.82L19.79 16.88C19.976 17.0657 20.1235 17.2863 20.2241 17.5291C20.3248 17.7719 20.3766 18.0322 20.3766 18.295C20.3766 18.5578 20.3248 18.8181 20.2241 19.0609C20.1235 19.3037 19.976 19.5243 19.79 19.71C19.6043 19.896 19.3837 20.0435 19.1409 20.1441C18.8981 20.2448 18.6378 20.2966 18.375 20.2966C18.1122 20.2966 17.8519 20.2448 17.6091 20.1441C17.3663 20.0435 17.1457 19.896 16.96 19.71L16.9 19.65C16.6643 19.4195 16.365 19.2648 16.0406 19.206C15.7162 19.1472 15.3816 19.1869 15.08 19.32C14.7842 19.4468 14.532 19.6572 14.3543 19.9255C14.1766 20.1938 14.0813 20.5082 14.08 20.83V21C14.08 21.5304 13.8693 22.0391 13.4942 22.4142C13.1191 22.7893 12.6104 23 12.08 23C11.5496 23 11.0409 22.7893 10.6658 22.4142C10.2907 22.0391 10.08 21.5304 10.08 21V20.91C10.0723 20.579 9.96512 20.258 9.77251 19.9887C9.5799 19.7194 9.31074 19.5143 9 19.4C8.69838 19.2669 8.36381 19.2272 8.03941 19.286C7.71502 19.3448 7.41568 19.4995 7.18 19.73L7.12 19.79C6.93425 19.976 6.71368 20.1235 6.47088 20.2241C6.22808 20.3248 5.96783 20.3766 5.705 20.3766C5.44217 20.3766 5.18192 20.3248 4.93912 20.2241C4.69632 20.1235 4.47575 19.976 4.29 19.79C4.10405 19.6043 3.95653 19.3837 3.85588 19.1409C3.75523 18.8981 3.70343 18.6378 3.70343 18.375C3.70343 18.1122 3.75523 17.8519 3.85588 17.6091C3.95653 17.3663 4.10405 17.1457 4.29 16.96L4.35 16.9C4.58054 16.6643 4.73519 16.365 4.794 16.0406C4.85282 15.7162 4.81312 15.3816 4.68 15.08C4.55324 14.7842 4.34276 14.532 4.07447 14.3543C3.80618 14.1766 3.49179 14.0813 3.17 14.08H3C2.46957 14.08 1.96086 13.8693 1.58579 13.4942C1.21071 13.1191 1 12.6104 1 12.08C1 11.5496 1.21071 11.0409 1.58579 10.6658C1.96086 10.2907 2.46957 10.08 3 10.08H3.09C3.42099 10.0723 3.742 9.96512 4.0113 9.77251C4.28059 9.5799 4.48572 9.31074 4.6 9C4.73312 8.69838 4.77282 8.36381 4.714 8.03941C4.65519 7.71502 4.50054 7.41568 4.27 7.18L4.21 7.12C4.02405 6.93425 3.87653 6.71368 3.77588 6.47088C3.67523 6.22808 3.62343 5.96783 3.62343 5.705C3.62343 5.44217 3.67523 5.18192 3.77588 4.93912C3.87653 4.69632 4.02405 4.47575 4.21 4.29C4.39575 4.10405 4.61632 3.95653 4.85912 3.85588C5.10192 3.75523 5.36217 3.70343 5.625 3.70343C5.88783 3.70343 6.14808 3.75523 6.39088 3.85588C6.63368 3.95653 6.85425 4.10405 7.04 4.29L7.1 4.35C7.33568 4.58054 7.63502 4.73519 7.95941 4.794C8.28381 4.85282 8.61838 4.81312 8.92 4.68H9C9.29577 4.55324 9.54802 4.34276 9.72569 4.07447C9.90337 3.80618 9.99872 3.49179 10 3.17V3C10 2.46957 10.2107 1.96086 10.5858 1.58579C10.9609 1.21071 11.4696 1 12 1C12.5304 1 13.0391 1.21071 13.4142 1.58579C13.7893 1.96086 14 2.46957 14 3V3.09C14.0013 3.41179 14.0966 3.72618 14.2743 3.99447C14.452 4.26276 14.7042 4.47324 15 4.6C15.3016 4.73312 15.6362 4.77282 15.9606 4.714C16.285 4.65519 16.5843 4.50054 16.82 4.27L16.88 4.21C17.0657 4.02405 17.2863 3.87653 17.5291 3.77588C17.7719 3.67523 18.0322 3.62343 18.295 3.62343C18.5578 3.62343 18.8181 3.67523 19.0609 3.77588C19.3037 3.87653 19.5243 4.02405 19.71 4.21C19.896 4.39575 20.0435 4.61632 20.1441 4.85912C20.2448 5.10192 20.2966 5.36217 20.2966 5.625C20.2966 5.88783 20.2448 6.14808 20.1441 6.39088C20.0435 6.63368 19.896 6.85425 19.71 7.04L19.65 7.1C19.4195 7.33568 19.2648 7.63502 19.206 7.95941C19.1472 8.28381 19.1869 8.61838 19.32 8.92V9C19.4468 9.29577 19.6572 9.54802 19.9255 9.72569C20.1938 9.90337 20.5082 9.99872 20.83 10H21C21.5304 10 22.0391 10.2107 22.4142 10.5858C22.7893 10.9609 23 11.4696 23 12C23 12.5304 22.7893 13.0391 22.4142 13.4142C22.0391 13.7893 21.5304 14 21 14H20.91C20.5882 14.0013 20.2738 14.0966 20.0055 14.2743C19.7372 14.452 19.5268 14.7042 19.4 15Z"
//                       stroke="currentColor"
//                       strokeWidth="2"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                     />
//                   </svg>
//                 </div>
//                 <div className="flex-grow">
//                   <h3 className="text-2xl font-bold">Radisson Blu Hotel</h3>
//                   <p className="text-gray-600 mb-1">Victoria Island, Lagos</p>
//                   <p className="text-gray-600 mb-3">Reception • 4:00 PM</p>
//                   <div className={`flex ${isMobile ? "justify-end" : ""}`}>
//                     <button className="border border-red-400 text-red-400 hover:bg-red-400 hover:text-white px-6 py-2 rounded-full transition duration-200 transform hover:scale-[1.02] active:scale-[0.98]">
//                       DIRECTIONS
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </section>

//             {/* Wedding Attire Card - After venues section */}
//             <WeddingAttireCard onViewOptions={handleViewOptions} />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default WeddingInvitation;
