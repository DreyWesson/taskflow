import React from "react";
import OurStorySection from "./OurStorySection";
import RSVPCallToAction from "./RSVPCallToAction";
import EventInfoSection from "./EventInfoSection";
import VenuesSection from "./VenuesSection";
import WeddingAttireCard from "./WeddingAttireCard";

const ContentOverlay = ({
  contentRef,
  rsvpButtonRef,
  eventInfoRef,
  isMobile,
  isDragging,
  overlayPosition,
  handleViewOptions
}) => {
  return (
    <div
      ref={contentRef}
      className="absolute left-0 w-full bg-transparent overflow-y-auto z-10 no-scrollbar"
      style={{
        height: "100%",
        top: `${overlayPosition}vh`,
        WebkitOverflowScrolling: "touch",
        transform: "translate3d(0,0,0)",
        willChange: "top",
        transition: isDragging
          ? "none"
          : "top 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {/* Drag handle - more prominent for better usability */}
      <div className="w-full flex justify-center pt-2 pb-4">
        <div className="w-16 h-1.5 bg-gray-300 rounded-full opacity-80 hover:opacity-100 transition-opacity"></div>
      </div>

      {/* Main Content Container */}
      <div className="bg-white rounded-t-3xl text-black min-h-screen pb-24 shadow-2xl">
        {/* Content Container with Responsive Padding and Max Width */}
        <div className={`${isMobile ? "p-6" : "p-8 max-w-3xl mx-auto"}`}>
          {/* Our Story Section */}
          <OurStorySection isMobile={isMobile} />

          {/* RSVP Call-to-Action */}
          <RSVPCallToAction rsvpButtonRef={rsvpButtonRef} />

          {/* Event Information Section */}
          <EventInfoSection isMobile={isMobile} eventInfoRef={eventInfoRef} />

          {/* Venues Section */}
          <VenuesSection isMobile={isMobile} />

          {/* Wedding Attire Card */}
          <WeddingAttireCard onViewOptions={handleViewOptions} />
        </div>
      </div>
    </div>
  );
};

export default ContentOverlay;