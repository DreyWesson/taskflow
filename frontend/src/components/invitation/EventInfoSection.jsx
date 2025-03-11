import React, { memo, useMemo } from "react";

const EventInfoSection = memo(({ isMobile, eventInfoRef }) => {
  // Memoize the heading class to prevent string concatenation on every render
  const headingClass = useMemo(() => 
    `font-bold ${isMobile ? "text-3xl mb-4" : "text-4xl mb-6"}`
  , [isMobile]);
  
  return (
    <section className="mb-8" ref={eventInfoRef} id="event-info">
      <h2 className={headingClass}>
        Event Information
      </h2>
      <div className="bg-white rounded-lg shadow-md p-4 flex items-center mb-4 hover:shadow-lg transition-shadow">
        <div className="bg-gray-100 rounded-lg p-2 mr-4 flex-shrink-0">
          <span className="block text-center text-sm text-red-500 font-bold">
            APR
          </span>
          <span className="block text-center font-bold">26</span>
        </div>
        <div>
          <h3 className="text-2xl font-bold mb-1">
            Saturday, April 26, 2025
          </h3>
          <p className="text-gray-600 text-xl">
            Traditional Ceremony • 2:00 PM
          </p>
        </div>
      </div>
    </section>
  );
});

// Add display name for better debugging
EventInfoSection.displayName = 'EventInfoSection';

export default EventInfoSection;