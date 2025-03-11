import React, { useMemo, memo, lazy, Suspense } from "react";
import OurStorySection from "./OurStorySection";
import RSVPCallToAction from "./RSVPCallToAction";
import EventInfoSection from "./EventInfoSection";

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
  overlayPosition,
  handleViewOptions
}) => {
  const overlayStyle = useMemo(() => ({
    height: "100%",
    top: `${overlayPosition}vh`,
    WebkitOverflowScrolling: "touch",
    transform: "translate3d(0,0,0)",
    willChange: "top",
    transition: isDragging ? "none" : "top 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
  }), [overlayPosition, isDragging]);

  const containerClasses = useMemo(() => 
    isMobile ? "p-6" : "p-8 max-w-3xl mx-auto"
  , [isMobile]);

  return (
    <div
      ref={contentRef}
      className="absolute left-0 w-full bg-transparent overflow-y-auto z-10 no-scrollbar"
      style={overlayStyle}
    >
      {/* Drag handle */}
      <div className="w-full flex justify-center pt-2 pb-4">
        <div className="w-16 h-1.5 bg-gray-300 rounded-full opacity-80 hover:opacity-100 transition-opacity"></div>
      </div>

      {/* Content container */}
      <div className="bg-white rounded-t-3xl text-black min-h-screen pb-24 shadow-2xl">
        <div className={containerClasses}>
          {/* Critical content - loaded immediately */}
          <OurStorySection isMobile={isMobile} />
          <RSVPCallToAction rsvpButtonRef={rsvpButtonRef} />
          <EventInfoSection isMobile={isMobile} eventInfoRef={eventInfoRef} />
          
          {/* Non-critical content - loaded lazily */}
          <Suspense fallback={<SectionSkeleton />}>
            <VenuesSection isMobile={isMobile} />
          </Suspense>
          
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