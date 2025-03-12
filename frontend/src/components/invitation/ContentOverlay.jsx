// import React, { useMemo, memo, lazy, Suspense } from "react";
// import OurStorySection from "./OurStorySection";
// import RSVPCallToAction from "./RSVPCallToAction";
// import EventInfoSection from "./EventInfoSection";

// // Components loaded lazily
// const VenuesSection = lazy(() => import('./VenuesSection'));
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
//   overlayPosition,
//   handleViewOptions
// }) => {
//   const overlayStyle = useMemo(() => ({
//     height: "100%",
//     top: `${overlayPosition}vh`,
//     WebkitOverflowScrolling: "touch",
//     transform: "translate3d(0,0,0)",
//     willChange: "top",
//     transition: isDragging ? "none" : "top 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
//   }), [overlayPosition, isDragging]);

//   const containerClasses = useMemo(() => 
//     isMobile ? "p-6" : "p-8 max-w-3xl mx-auto"
//   , [isMobile]);

//   return (
//     <div
//       ref={contentRef}
//       className="absolute left-0 w-full bg-transparent overflow-y-auto z-10 no-scrollbar"
//       style={overlayStyle}
//     >
//       {/* Drag handle */}
//       <div className="w-full flex justify-center pt-2 pb-4">
//         <div className="w-16 h-1.5 bg-gray-300 rounded-full opacity-80 hover:opacity-100 transition-opacity"></div>
//       </div>

//       {/* Content container */}
//       <div className="bg-white rounded-t-3xl text-black min-h-screen pb-24 shadow-2xl">
//         <div className={containerClasses}>
//           {/* Critical content - loaded immediately */}
//           <OurStorySection isMobile={isMobile} />
//           <RSVPCallToAction rsvpButtonRef={rsvpButtonRef} />
//           <EventInfoSection isMobile={isMobile} eventInfoRef={eventInfoRef} />
          
//           {/* Non-critical content - loaded lazily */}
//           <Suspense fallback={<SectionSkeleton />}>
//             <VenuesSection isMobile={isMobile} />
//           </Suspense>
          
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

import React, { useState, useEffect, useRef, memo, lazy, Suspense } from "react";
import OurStorySection from "./OurStorySection";
import RSVPCallToAction from "./RSVPCallToAction";
import EventInfoSection from "./EventInfoSection";
import EventInformationAccordion from "./NewEventSection";

// Components loaded lazily
const VenuesSection = lazy(() => import('./VenuesSection'));
const WeddingAttireCard = lazy(() => import('./WeddingAttireCard'));

// Loading placeholder
const SectionSkeleton = memo(() => (
  <div className="animate-pulse mb-8">
    <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
    <div className="h-32 bg-gray-100 rounded-lg shadow-sm"></div>
  </div>
));

SectionSkeleton.displayName = 'SectionSkeleton';

const ContentOverlay = memo(({
  contentRef,
  rsvpButtonRef,
  eventInfoRef,
  isMobile,
  isDragging,
  handleViewOptions
}) => {
  // State for tracking scroll position and overlay position
  const [scrollPosition, setScrollPosition] = useState(0);
  const [overlayPosition, setOverlayPosition] = useState(isMobile ? 70 : 65);
  
  // For drag handling
  const dragStartRef = useRef({ y: 0, overlayPos: 0 });
  const [isDraggingHandle, setIsDraggingHandle] = useState(false);
  
  // Calculate overlay position based on scroll
  useEffect(() => {
    if (!contentRef.current) return;
    
    const handleScroll = () => {
      // Don't respond to scroll events during dragging
      if (isDraggingHandle) return;
      
      const scrollPos = contentRef.current.scrollTop;
      setScrollPosition(scrollPos);
      
      // Calculate overlay position based on scroll
      const maxScrollHeight = 300; // Point at which overlay reaches top
      const scrollRatio = Math.min(1, scrollPos / maxScrollHeight);
      
      // Use quadratic easing for smooth deceleration
      const transformedRatio = 1 - (1 - scrollRatio) * (1 - scrollRatio);
      
      // Calculate new position with min/max bounds
      const minOverlayPosition = isMobile ? 15 : 20;
      const maxOverlayPosition = isMobile ? 70 : 65;
      const position = maxOverlayPosition - transformedRatio * (maxOverlayPosition - minOverlayPosition);
      
      setOverlayPosition(position);
    };
    
    const currentRef = contentRef.current;
    currentRef.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      if (currentRef) {
        currentRef.removeEventListener('scroll', handleScroll);
      }
    };
  }, [contentRef, isMobile, isDraggingHandle]);
  
  // Update on device type change
  useEffect(() => {
    if (!isDraggingHandle) {
      setOverlayPosition(isMobile ? 70 : 65);
    }
  }, [isMobile, isDraggingHandle]);
  
  // Handle manual dragging of the overlay
  const handleDragStart = (e) => {
    setIsDraggingHandle(true);
    const clientY = e.clientY || e.touches?.[0]?.clientY || 0;
    
    dragStartRef.current = {
      y: clientY,
      overlayPos: overlayPosition
    };
    
    // Add dragging class to body
    document.body.classList.add('dragging-overlay');
  };
  
  const handleDragMove = (e) => {
    if (!isDraggingHandle) return;
    
    const clientY = e.clientY || e.touches?.[0]?.clientY || 0;
    const deltaY = clientY - dragStartRef.current.y;
    
    // Convert to vh units
    const viewportHeight = window.innerHeight;
    const deltaVh = (deltaY / viewportHeight) * 100;
    
    // Update overlay position with constraints
    const minOverlayPosition = isMobile ? 15 : 20;
    const maxOverlayPosition = isMobile ? 70 : 65;
    
    setOverlayPosition(Math.max(
      minOverlayPosition,
      Math.min(maxOverlayPosition, dragStartRef.current.overlayPos + deltaVh)
    ));
  };
  
  const handleDragEnd = () => {
    if (!isDraggingHandle) return;
    
    setIsDraggingHandle(false);
    document.body.classList.remove('dragging-overlay');
    
    // Snap to expanded or collapsed if close to boundaries
    const minOverlayPosition = isMobile ? 15 : 20;
    const maxOverlayPosition = isMobile ? 70 : 65;
    const midPoint = (minOverlayPosition + maxOverlayPosition) / 2;
    
    if (overlayPosition < midPoint - 5) {
      // Snap to expanded if in upper range
      setOverlayPosition(minOverlayPosition);
      // Scroll to top when snapping to expanded
      if (contentRef.current) {
        contentRef.current.scrollTop = 0;
      }
    } else if (overlayPosition > midPoint + 5) {
      // Snap to collapsed if in lower range
      setOverlayPosition(maxOverlayPosition);
    }
    // Otherwise keep current position for partial expansion
  };
  
  // Add window event listeners for drag
  useEffect(() => {
    window.addEventListener('mousemove', handleDragMove);
    window.addEventListener('mouseup', handleDragEnd);
    window.addEventListener('touchmove', handleDragMove);
    window.addEventListener('touchend', handleDragEnd);
    
    return () => {
      window.removeEventListener('mousemove', handleDragMove);
      window.removeEventListener('mouseup', handleDragEnd);
      window.removeEventListener('touchmove', handleDragMove);
      window.removeEventListener('touchend', handleDragEnd);
    };
  }, [isDraggingHandle]);

  // Container padding classes
  const containerClasses = `${isMobile ? "px-5 py-6" : "px-7 py-8 max-w-3xl mx-auto"}`;
  
  // Dynamic overlay style based on current position
  const overlayStyle = {
    top: `${overlayPosition}vh`,
    transition: (isDragging || isDraggingHandle) ? 'none' : 'top 0.1s ease-out',
    height: '100%',
    WebkitOverflowScrolling: 'touch',
    transform: 'translate3d(0,0,0)',
    willChange: 'top'
  };

  return (
    <div
      ref={contentRef}
      className="absolute left-0 w-full bg-transparent overflow-y-auto z-10 no-scrollbar pb-24"
      style={overlayStyle}
    >
      {/* Drag handle */}
      <div 
        className="w-full flex justify-center pt-2 pb-4 cursor-grab touch-none select-none"
        onMouseDown={handleDragStart}
        onTouchStart={handleDragStart}
      >
        <div className="w-16 h-1.5 bg-gray-300 rounded-full opacity-80 hover:opacity-100 transition-opacity"></div>
      </div>

      {/* Content container */}
      <div className="bg-white rounded-t-3xl text-black min-h-screen pb-24 shadow-2xl">
        <div className={containerClasses}>
          {/* Critical content - loaded immediately */}
          <OurStorySection isMobile={isMobile} />
          <RSVPCallToAction rsvpButtonRef={rsvpButtonRef} />
          {/* <EventInfoSection isMobile={isMobile} eventInfoRef={eventInfoRef} />
          
          <Suspense fallback={<SectionSkeleton />}>
            <VenuesSection isMobile={isMobile} />
          </Suspense> */}
          <EventInformationAccordion isMobile={isMobile} />
          
          <Suspense fallback={<SectionSkeleton />}>
            <WeddingAttireCard onViewOptions={handleViewOptions} />
          </Suspense>
        </div>
      </div>
    </div>
  );
});

ContentOverlay.displayName = 'ContentOverlay';

export default ContentOverlay;