// // // import React, { useMemo, memo, lazy, Suspense } from "react";
// // // import OurStorySection from "./OurStorySection";
// // // import RSVPCallToAction from "./RSVPCallToAction";
// // // import EventInfoSection from "./EventInfoSection";

// // // // Components loaded lazily
// // // const VenuesSection = lazy(() => import('./VenuesSection'));
// // // const WeddingAttireCard = lazy(() => import('./WeddingAttireCard'));

// // // // Loading placeholder
// // // const SectionSkeleton = memo(() => (
// // //   <div className="animate-pulse mb-8">
// // //     <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
// // //     <div className="h-32 bg-gray-100 rounded-lg shadow-sm"></div>
// // //   </div>
// // // ));

// // // SectionSkeleton.displayName = 'SectionSkeleton';

// // // const ContentOverlay = memo(({
// // //   contentRef,
// // //   rsvpButtonRef,
// // //   eventInfoRef,
// // //   isMobile,
// // //   isDragging,
// // //   overlayPosition,
// // //   handleViewOptions
// // // }) => {
// // //   const overlayStyle = useMemo(() => ({
// // //     height: "100%",
// // //     top: `${overlayPosition}vh`,
// // //     WebkitOverflowScrolling: "touch",
// // //     transform: "translate3d(0,0,0)",
// // //     willChange: "top",
// // //     transition: isDragging ? "none" : "top 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
// // //   }), [overlayPosition, isDragging]);

// // //   const containerClasses = useMemo(() =>
// // //     isMobile ? "p-6" : "p-8 max-w-3xl mx-auto"
// // //   , [isMobile]);

// // //   return (
// // //     <div
// // //       ref={contentRef}
// // //       className="absolute left-0 w-full bg-transparent overflow-y-auto z-10 no-scrollbar"
// // //       style={overlayStyle}
// // //     >
// // //       {/* Drag handle */}
// // //       <div className="w-full flex justify-center pt-2 pb-4">
// // //         <div className="w-16 h-1.5 bg-gray-300 rounded-full opacity-80 hover:opacity-100 transition-opacity"></div>
// // //       </div>

// // //       {/* Content container */}
// // //       <div className="bg-white rounded-t-3xl text-black min-h-screen pb-24 shadow-2xl">
// // //         <div className={containerClasses}>
// // //           {/* Critical content - loaded immediately */}
// // //           <OurStorySection isMobile={isMobile} />
// // //           <RSVPCallToAction rsvpButtonRef={rsvpButtonRef} />
// // //           <EventInfoSection isMobile={isMobile} eventInfoRef={eventInfoRef} />

// // //           {/* Non-critical content - loaded lazily */}
// // //           <Suspense fallback={<SectionSkeleton />}>
// // //             <VenuesSection isMobile={isMobile} />
// // //           </Suspense>

// // //           <Suspense fallback={<SectionSkeleton />}>
// // //             <WeddingAttireCard onViewOptions={handleViewOptions} />
// // //           </Suspense>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // });

// // // ContentOverlay.displayName = 'ContentOverlay';

// // // export default ContentOverlay;

// // import React, { useState, useEffect, useRef, memo, lazy, Suspense } from "react";
// // import OurStorySection from "./OurStorySection";
// // import RSVPCallToAction from "./RSVPCallToAction";
// // import EventInfoSection from "./EventInfoSection";
// // import EventInformationAccordion from "./NewEventSection";

// // // Components loaded lazily
// // const VenuesSection = lazy(() => import('./VenuesSection'));
// // const WeddingAttireCard = lazy(() => import('./WeddingAttireCard'));

// // // Loading placeholder
// // const SectionSkeleton = memo(() => (
// //   <div className="animate-pulse mb-8">
// //     <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
// //     <div className="h-32 bg-gray-100 rounded-lg shadow-sm"></div>
// //   </div>
// // ));

// // SectionSkeleton.displayName = 'SectionSkeleton';

// // const ContentOverlay = memo(({
// //   contentRef,
// //   rsvpButtonRef,
// //   eventInfoRef,
// //   isMobile,
// //   isDragging,
// //   handleViewOptions
// // }) => {
// //   // State for tracking scroll position and overlay position
// //   const [scrollPosition, setScrollPosition] = useState(0);
// //   const [overlayPosition, setOverlayPosition] = useState(isMobile ? 70 : 65);

// //   // For drag handling
// //   const dragStartRef = useRef({ y: 0, overlayPos: 0 });
// //   const [isDraggingHandle, setIsDraggingHandle] = useState(false);

// //   // Calculate overlay position based on scroll
// //   useEffect(() => {
// //     if (!contentRef.current) return;

// //     const handleScroll = () => {
// //       // Don't respond to scroll events during dragging
// //       if (isDraggingHandle) return;

// //       const scrollPos = contentRef.current.scrollTop;
// //       setScrollPosition(scrollPos);

// //       // Calculate overlay position based on scroll
// //       const maxScrollHeight = 300; // Point at which overlay reaches top
// //       const scrollRatio = Math.min(1, scrollPos / maxScrollHeight);

// //       // Use quadratic easing for smooth deceleration
// //       const transformedRatio = 1 - (1 - scrollRatio) * (1 - scrollRatio);

// //       // Calculate new position with min/max bounds
// //       const minOverlayPosition = isMobile ? 15 : 20;
// //       const maxOverlayPosition = isMobile ? 70 : 65;
// //       const position = maxOverlayPosition - transformedRatio * (maxOverlayPosition - minOverlayPosition);

// //       setOverlayPosition(position);
// //     };

// //     const currentRef = contentRef.current;
// //     currentRef.addEventListener('scroll', handleScroll, { passive: true });

// //     return () => {
// //       if (currentRef) {
// //         currentRef.removeEventListener('scroll', handleScroll);
// //       }
// //     };
// //   }, [contentRef, isMobile, isDraggingHandle]);

// //   // Update on device type change
// //   useEffect(() => {
// //     if (!isDraggingHandle) {
// //       setOverlayPosition(isMobile ? 70 : 65);
// //     }
// //   }, [isMobile, isDraggingHandle]);

// //   // Handle manual dragging of the overlay
// //   const handleDragStart = (e) => {
// //     setIsDraggingHandle(true);
// //     const clientY = e.clientY || e.touches?.[0]?.clientY || 0;

// //     dragStartRef.current = {
// //       y: clientY,
// //       overlayPos: overlayPosition
// //     };

// //     // Add dragging class to body
// //     document.body.classList.add('dragging-overlay');
// //   };

// //   const handleDragMove = (e) => {
// //     if (!isDraggingHandle) return;

// //     const clientY = e.clientY || e.touches?.[0]?.clientY || 0;
// //     const deltaY = clientY - dragStartRef.current.y;

// //     // Convert to vh units
// //     const viewportHeight = window.innerHeight;
// //     const deltaVh = (deltaY / viewportHeight) * 100;

// //     // Update overlay position with constraints
// //     const minOverlayPosition = isMobile ? 15 : 20;
// //     const maxOverlayPosition = isMobile ? 70 : 65;

// //     setOverlayPosition(Math.max(
// //       minOverlayPosition,
// //       Math.min(maxOverlayPosition, dragStartRef.current.overlayPos + deltaVh)
// //     ));
// //   };

// //   const handleDragEnd = () => {
// //     if (!isDraggingHandle) return;

// //     setIsDraggingHandle(false);
// //     document.body.classList.remove('dragging-overlay');

// //     // Snap to expanded or collapsed if close to boundaries
// //     const minOverlayPosition = isMobile ? 15 : 20;
// //     const maxOverlayPosition = isMobile ? 70 : 65;
// //     const midPoint = (minOverlayPosition + maxOverlayPosition) / 2;

// //     if (overlayPosition < midPoint - 5) {
// //       // Snap to expanded if in upper range
// //       setOverlayPosition(minOverlayPosition);
// //       // Scroll to top when snapping to expanded
// //       if (contentRef.current) {
// //         contentRef.current.scrollTop = 0;
// //       }
// //     } else if (overlayPosition > midPoint + 5) {
// //       // Snap to collapsed if in lower range
// //       setOverlayPosition(maxOverlayPosition);
// //     }
// //     // Otherwise keep current position for partial expansion
// //   };

// //   // Add window event listeners for drag
// //   useEffect(() => {
// //     window.addEventListener('mousemove', handleDragMove);
// //     window.addEventListener('mouseup', handleDragEnd);
// //     window.addEventListener('touchmove', handleDragMove);
// //     window.addEventListener('touchend', handleDragEnd);

// //     return () => {
// //       window.removeEventListener('mousemove', handleDragMove);
// //       window.removeEventListener('mouseup', handleDragEnd);
// //       window.removeEventListener('touchmove', handleDragMove);
// //       window.removeEventListener('touchend', handleDragEnd);
// //     };
// //   }, [isDraggingHandle]);

// //   // Container padding classes
// //   const containerClasses = `${isMobile ? "px-5 py-6" : "px-7 py-8 max-w-3xl mx-auto"}`;

// //   // Dynamic overlay style based on current position
// //   const overlayStyle = {
// //     top: `${overlayPosition}vh`,
// //     transition: (isDragging || isDraggingHandle) ? 'none' : 'top 0.1s ease-out',
// //     height: '100%',
// //     WebkitOverflowScrolling: 'touch',
// //     transform: 'translate3d(0,0,0)',
// //     willChange: 'top'
// //   };

// //   return (
// //     <div
// //       ref={contentRef}
// //       className="absolute left-0 w-full bg-transparent overflow-y-auto z-10 no-scrollbar pb-24"
// //       style={overlayStyle}
// //     >
// //       {/* Drag handle */}
// //       <div
// //         className="w-full flex justify-center pt-2 pb-4 cursor-grab touch-none select-none"
// //         onMouseDown={handleDragStart}
// //         onTouchStart={handleDragStart}
// //       >
// //         <div className="w-16 h-1.5 bg-gray-300 rounded-full opacity-80 hover:opacity-100 transition-opacity"></div>
// //       </div>

// //       {/* Content container */}
// //       <div className="bg-white rounded-t-3xl text-black min-h-screen pb-24 shadow-2xl">
// //         <div className={containerClasses}>
// //           {/* Critical content - loaded immediately */}
// //           <OurStorySection isMobile={isMobile} />
// //           <RSVPCallToAction rsvpButtonRef={rsvpButtonRef} />
// //           {/* <EventInfoSection isMobile={isMobile} eventInfoRef={eventInfoRef} />

// //           <Suspense fallback={<SectionSkeleton />}>
// //             <VenuesSection isMobile={isMobile} />
// //           </Suspense> */}
// //           <EventInformationAccordion isMobile={isMobile} />

// //           <Suspense fallback={<SectionSkeleton />}>
// //             <WeddingAttireCard onViewOptions={handleViewOptions} />
// //           </Suspense>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // });

// // ContentOverlay.displayName = 'ContentOverlay';

// // export default ContentOverlay;

// import React, { useState, useEffect, useRef, memo, lazy, Suspense } from "react";
// import OurStorySection from "./OurStorySection";
// import RSVPCallToAction from "./RSVPCallToAction";
// import EventInformationAccordion from "./NewEventSection";
// import "./overlay.css";

// // Components loaded lazily
// const WeddingAttireCard = lazy(() => import('./WeddingAttireCard'));

// // Loading placeholder
// const SectionSkeleton = memo(() => (
//   <div className="animate-pulse mb-8">
//     <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
//     <div className="h-32 bg-gray-100 rounded-lg shadow-sm"></div>
//   </div>
// ));

// SectionSkeleton.displayName = 'SectionSkeleton';

// const ContentOverlay = memo(({
//   contentRef,
//   rsvpButtonRef,
//   eventInfoRef,
//   isMobile,
//   isDragging,
//   handleViewOptions
// }) => {
//   // State for tracking scroll position and overlay position
//   const [scrollPosition, setScrollPosition] = useState(0);
//   const [overlayPosition, setOverlayPosition] = useState(isMobile ? 70 : 65);

//   // For optimized scroll handling
//   const scrollAnimationFrame = useRef(null);

//   // For drag handling
//   const dragStartRef = useRef({ y: 0, overlayPos: 0 });
//   const [isDraggingHandle, setIsDraggingHandle] = useState(false);

//   // Calculate overlay position based on scroll - using requestAnimationFrame for performance
//   useEffect(() => {
//     if (!contentRef.current) return;

//     const handleScroll = () => {
//       // Don't update during frames if we're already scheduled
//       if (scrollAnimationFrame.current) return;

//       // Schedule position update on next animation frame
//       scrollAnimationFrame.current = requestAnimationFrame(() => {
//         // Skip calculations during dragging
//         if (isDraggingHandle) {
//           scrollAnimationFrame.current = null;
//           return;
//         }

//         const scrollPos = contentRef.current?.scrollTop || 0;
//         setScrollPosition(scrollPos);

//         // Use CSS variables for smooth animation instead of JS calculations
//         // This approach moves calculations to the compositor thread
//         const maxScrollHeight = 300; // Point at which overlay reaches top
//         const scrollRatio = Math.min(1, scrollPos / maxScrollHeight);

//         // Use simpler linear calculation for better performance
//         const minOverlayPosition = isMobile ? 15 : 20;
//         const maxOverlayPosition = isMobile ? 70 : 65;
//         const position = maxOverlayPosition - scrollRatio * (maxOverlayPosition - minOverlayPosition);

//         setOverlayPosition(position);
//         scrollAnimationFrame.current = null;
//       });
//     };

//     const currentRef = contentRef.current;
//     currentRef.addEventListener('scroll', handleScroll, { passive: true });

//     return () => {
//       if (currentRef) {
//         currentRef.removeEventListener('scroll', handleScroll);
//       }

//       // Cancel any pending animation frame
//       if (scrollAnimationFrame.current) {
//         cancelAnimationFrame(scrollAnimationFrame.current);
//       }
//     };
//   }, [contentRef, isMobile, isDraggingHandle]);

//   // Update on device type change
//   useEffect(() => {
//     if (!isDraggingHandle) {
//       setOverlayPosition(isMobile ? 70 : 65);
//     }
//   }, [isMobile, isDraggingHandle]);

//   // Handle manual dragging of the overlay - simplified for better performance
//   const handleDragStart = (e) => {
//     e.preventDefault(); // Prevent text selection during drag
//     setIsDraggingHandle(true);
//     const clientY = e.clientY || (e.touches && e.touches[0] ? e.touches[0].clientY : 0);

//     dragStartRef.current = {
//       y: clientY,
//       overlayPos: overlayPosition
//     };

//     // Add dragging class to body
//     document.body.classList.add('dragging-overlay');
//   };

//   const handleDragMove = (e) => {
//     if (!isDraggingHandle) return;

//     // Use requestAnimationFrame to limit updates
//     if (scrollAnimationFrame.current) return;

//     scrollAnimationFrame.current = requestAnimationFrame(() => {
//       const clientY = e.clientY || (e.touches && e.touches[0] ? e.touches[0].clientY : 0);
//       const deltaY = clientY - dragStartRef.current.y;

//       // Convert to vh units
//       const viewportHeight = window.innerHeight;
//       const deltaVh = (deltaY / viewportHeight) * 100;

//       // Update overlay position with constraints
//       const minOverlayPosition = isMobile ? 15 : 20;
//       const maxOverlayPosition = isMobile ? 70 : 65;

//       setOverlayPosition(Math.max(
//         minOverlayPosition,
//         Math.min(maxOverlayPosition, dragStartRef.current.overlayPos + deltaVh)
//       ));

//       scrollAnimationFrame.current = null;
//     });
//   };

//   const handleDragEnd = () => {
//     if (!isDraggingHandle) return;

//     setIsDraggingHandle(false);
//     document.body.classList.remove('dragging-overlay');

//     // Snap to expanded or collapsed if close to boundaries
//     const minOverlayPosition = isMobile ? 15 : 20;
//     const maxOverlayPosition = isMobile ? 70 : 65;
//     const midPoint = (minOverlayPosition + maxOverlayPosition) / 2;

//     if (overlayPosition < midPoint - 5) {
//       // Snap to expanded if in upper range
//       setOverlayPosition(minOverlayPosition);
//       // Scroll to top when snapping to expanded
//       if (contentRef.current) {
//         contentRef.current.scrollTop = 0;
//       }
//     } else if (overlayPosition > midPoint + 5) {
//       // Snap to collapsed if in lower range
//       setOverlayPosition(maxOverlayPosition);
//     }
//     // Otherwise keep current position for partial expansion
//   };

//   // Add window event listeners for drag
//   useEffect(() => {
//     window.addEventListener('mousemove', handleDragMove, { passive: false });
//     window.addEventListener('mouseup', handleDragEnd);
//     window.addEventListener('touchmove', handleDragMove, { passive: false });
//     window.addEventListener('touchend', handleDragEnd);

//     return () => {
//       window.removeEventListener('mousemove', handleDragMove);
//       window.removeEventListener('mouseup', handleDragEnd);
//       window.removeEventListener('touchmove', handleDragMove);
//       window.removeEventListener('touchend', handleDragEnd);

//       // Cancel any pending animation frame
//       if (scrollAnimationFrame.current) {
//         cancelAnimationFrame(scrollAnimationFrame.current);
//       }
//     };
//   }, [isDraggingHandle]);

//   // Container padding classes
//   const containerClasses = `${isMobile ? "px-5 py-6" : "px-7 py-8 max-w-3xl mx-auto"}`;

//   // Dynamic overlay style based on current position - simplified and hardware accelerated
//   const overlayStyle = {
//     top: `${overlayPosition}vh`,
//     transition: (isDragging || isDraggingHandle) ? 'none' : 'top 0.05s linear',
//     height: '100%',
//     WebkitOverflowScrolling: 'touch',
//     transform: 'translate3d(0,0,0)', // Force GPU acceleration
//     willChange: 'top'
//   };

//   return (
//     <div
//       ref={contentRef}
//       className="absolute left-0 w-full bg-transparent overflow-y-auto z-10 no-scrollbar pb-24 overscroll-none"
//       style={overlayStyle}
//     >
//       {/* Drag handle - with better touch area for mobile */}
//       <div
//         className="w-full flex justify-center pt-2 pb-6 cursor-grab touch-none select-none"
//         onMouseDown={handleDragStart}
//         onTouchStart={handleDragStart}
//       >
//         <div className="w-16 h-1.5 mt-1 bg-gray-300 rounded-full opacity-80 hover:opacity-100 transition-opacity"></div>
//       </div>

//       {/* Content container */}
//       <div className="bg-white rounded-t-3xl text-black min-h-screen pb-24 shadow-2xl transform translate-z-0">
//         <div className={containerClasses}>
//           {/* Critical content - loaded immediately */}
//           <OurStorySection isMobile={isMobile} />
//           <RSVPCallToAction rsvpButtonRef={rsvpButtonRef} />
//           <EventInformationAccordion isMobile={isMobile} />

//           <Suspense fallback={<SectionSkeleton />}>
//             <WeddingAttireCard onViewOptions={handleViewOptions} />
//           </Suspense>
//         </div>
//       </div>
//     </div>
//   );
// });

// ContentOverlay.displayName = 'ContentOverlay';

// export default ContentOverlay;

import React, {
  useState,
  useEffect,
  useRef,
  memo,
  lazy,
  Suspense,
} from "react";
import OurStorySection from "./OurStorySection";
import RSVPCallToAction from "./RSVPCallToAction";
import EventInformationAccordion from "./NewEventSection";
// import GuestSuggestionsCard from "./EventSuggestions";
import VenueSuggestionsCard from "./VenueSuggestionsCard";
import { eventSeedData } from "../../../utils/seedData";
import GuestSuggestions from "../GuestSuggestions/index";

// Components loaded lazily
const WeddingAttireCard = lazy(() => import("./WeddingAttireCard"));

// Loading placeholder
const SectionSkeleton = memo(() => (
  <div className="animate-pulse mb-8">
    <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
    <div className="h-32 bg-gray-100 rounded-lg shadow-sm"></div>
  </div>
));

SectionSkeleton.displayName = "SectionSkeleton";

const ContentOverlay = memo(
  ({
    contentRef,
    rsvpButtonRef,
    eventInfoRef,
    isMobile,
    isDragging,
    handleViewOptions,
  }) => {
    // For drag handling
    const dragStartRef = useRef({ y: 0, top: 0 });
    const [isDraggingHandle, setIsDraggingHandle] = useState(false);
    const overlayRef = useRef(null);

    // Use CSS custom properties for smooth animation
    useEffect(() => {
      if (!overlayRef.current) return;

      // Set initial position based on device
      const initialTop = isMobile ? "70vh" : "65vh";
      overlayRef.current.style.setProperty("--overlay-top", initialTop);

      // Add a class to control CSS transitions
      overlayRef.current.classList.add("overlay-transition");
    }, [isMobile]);

    // Handle scroll position watching with Intersection Observer instead of scroll events
    useEffect(() => {
      if (!contentRef.current || !overlayRef.current) return;

      const scrollEl = contentRef.current;
      let lastScrollTop = 0;

      const handleScroll = () => {
        // Disable transitions during scroll to prevent jumpiness
        if (isDraggingHandle) return;

        // Get current scroll position
        const scrollTop = scrollEl.scrollTop;

        // Calculate position for the overlay
        const maxScrollHeight = 300; // Point at which overlay reaches top
        const scrollRatio = Math.min(1, scrollTop / maxScrollHeight);

        // Calculate new position
        const minTop = isMobile ? 15 : 20;
        const maxTop = isMobile ? 70 : 65;
        const newTop = maxTop - scrollRatio * (maxTop - minTop);

        // Apply the new position directly to the DOM, bypassing React's state
        // This is more performant for animations
        if (overlayRef.current) {
          // Only update if significant change to improve performance
          if (Math.abs(scrollTop - lastScrollTop) > 5) {
            // Disable transitions during scroll for smoother performance
            overlayRef.current.classList.remove("overlay-transition");
            overlayRef.current.style.setProperty(
              "--overlay-top",
              `${newTop}vh`
            );
            lastScrollTop = scrollTop;
          }
        }
      };

      // Add passive scroll listener
      scrollEl.addEventListener("scroll", handleScroll, { passive: true });

      return () => {
        scrollEl.removeEventListener("scroll", handleScroll);
      };
    }, [contentRef, isMobile, isDraggingHandle]);

    // Handle manual dragging of the overlay
    const handleDragStart = (e) => {
      e.preventDefault(); // Prevent text selection

      if (!overlayRef.current) return;

      // Disable transitions during drag
      overlayRef.current.classList.remove("overlay-transition");

      setIsDraggingHandle(true);

      // Get current overlay position from computed style
      const computedStyle = window.getComputedStyle(overlayRef.current);
      const topString = computedStyle.top;
      const currentTop = (parseFloat(topString) / window.innerHeight) * 100;

      dragStartRef.current = {
        y: e.clientY || (e.touches && e.touches[0] ? e.touches[0].clientY : 0),
        top: currentTop,
      };

      document.body.classList.add("dragging-overlay");
    };

    const handleDragMove = (e) => {
      if (!isDraggingHandle || !overlayRef.current) return;

      const clientY =
        e.clientY || (e.touches && e.touches[0] ? e.touches[0].clientY : 0);
      const deltaY = clientY - dragStartRef.current.y;

      // Convert to vh units
      const viewportHeight = window.innerHeight;
      const deltaVh = (deltaY / viewportHeight) * 100;

      // Calculate new position with constraints
      const minTop = isMobile ? 15 : 20;
      const maxTop = isMobile ? 70 : 65;

      const newTop = Math.max(
        minTop,
        Math.min(maxTop, dragStartRef.current.top + deltaVh)
      );

      // Apply directly to style property
      overlayRef.current.style.setProperty("--overlay-top", `${newTop}vh`);
    };

    const handleDragEnd = () => {
      if (!isDraggingHandle || !overlayRef.current) return;

      setIsDraggingHandle(false);
      document.body.classList.remove("dragging-overlay");

      // Re-enable transitions
      overlayRef.current.classList.add("overlay-transition");

      // Get current position
      const computedStyle = window.getComputedStyle(overlayRef.current);
      const topString = computedStyle.top;
      const currentTop = (parseFloat(topString) / window.innerHeight) * 100;

      // Snap to expanded or collapsed if close to boundaries
      const minTop = isMobile ? 15 : 20;
      const maxTop = isMobile ? 70 : 65;
      const midPoint = (minTop + maxTop) / 2;

      let newTop;

      if (currentTop < midPoint - 5) {
        // Snap to expanded
        newTop = minTop;

        // Scroll to top when snapping to expanded
        if (contentRef.current) {
          contentRef.current.scrollTop = 0;
        }
      } else if (currentTop > midPoint + 5) {
        // Snap to collapsed
        newTop = maxTop;
      } else {
        // Keep current position
        newTop = currentTop;
      }

      // Apply final position
      overlayRef.current.style.setProperty("--overlay-top", `${newTop}vh`);
    };

    // Add window event listeners for drag
    useEffect(() => {
      const handleMove = (e) => handleDragMove(e);
      const handleEnd = () => handleDragEnd();

      if (isDraggingHandle) {
        window.addEventListener("mousemove", handleMove, { passive: false });
        window.addEventListener("mouseup", handleEnd);
        window.addEventListener("touchmove", handleMove, { passive: false });
        window.addEventListener("touchend", handleEnd);
      }

      return () => {
        window.removeEventListener("mousemove", handleMove);
        window.removeEventListener("mouseup", handleEnd);
        window.removeEventListener("touchmove", handleMove);
        window.removeEventListener("touchend", handleEnd);
      };
    }, [isDraggingHandle]);

    // Container padding classes
    const containerClasses = `${
      isMobile ? "px-5 py-6" : "px-7 py-8 max-w-3xl mx-auto"
    }`;
    const handleViewMoreSuggestions = (category) => {
      navigate(`/${category}`);
    };
    const handleViewGiftIdeas = () => {
      navigate("/registry");
    };

    const handleViewHotels = () => {
      navigate("/accommodations");
    };

    const handleViewTransport = () => {
      navigate("/transportation");
    };

    const handleViewLocalAttractions = () => {
      navigate("/attractions");
    };
    return (
      <div
        ref={(el) => {
          overlayRef.current = el;
          if (contentRef) contentRef.current = el;
        }}
        className="content-overlay absolute left-0 w-full bg-transparent overflow-y-auto z-10 no-scrollbar pb-24 overscroll-none"
        style={{
          top: "var(--overlay-top, 65vh)",
          height: "100%",
          WebkitOverflowScrolling: "touch",
          transform: "translate3d(0,0,0)", // Force GPU acceleration
        }}
      >
        {/* Drag handle */}
        <div
          className="drag-handle w-full flex justify-center pt-2 pb-6 cursor-grab select-none"
          onMouseDown={handleDragStart}
          onTouchStart={handleDragStart}
          style={{ touchAction: "none" }}
        >
          <div className="w-16 h-1.5 mt-1 bg-gray-300 rounded-full opacity-80 hover:opacity-100 transition-opacity"></div>
        </div>

        {/* Content container */}
        <div className="bg-white rounded-t-3xl text-black min-h-screen pb-24 shadow-2xl transform translate-z-0">
          <div className={containerClasses}>
            {/* Critical content - loaded immediately */}
            <OurStorySection isMobile={isMobile} />
            <RSVPCallToAction rsvpButtonRef={rsvpButtonRef} />
            <EventInformationAccordion isMobile={isMobile} />

            <Suspense fallback={<SectionSkeleton />}>
              <WeddingAttireCard onViewOptions={handleViewOptions} />
            </Suspense>
            <GuestSuggestions
              onViewGiftIdeas={handleViewGiftIdeas}
              onViewHotels={handleViewHotels}
              onViewTransport={handleViewTransport}
              onViewLocalAttractions={handleViewLocalAttractions}
            />
            {/* <GuestSuggestionsCard
              onViewGiftIdeas={() => navigate("/registry")}
              onViewHotels={() => navigate("/accommodations")}
              onViewTransport={() => navigate("/transportation")}
              onViewLocalAttractions={() => navigate("/attractions")}
            /> */}
            {/* <VenueSuggestionsCard
              eventData={eventSeedData}
              onViewMore={handleViewMoreSuggestions}
            /> */}
          </div>
        </div>
      </div>
    );
  }
);

ContentOverlay.displayName = "ContentOverlay";

export default ContentOverlay;
