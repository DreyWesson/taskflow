import React, { memo, useMemo, useCallback } from "react";

const DesktopNavigation = memo(({ scrollPosition = 0, scrollToSection, scrollToRSVP }) => {
  const opacity = useMemo(() => 
    Math.min(1, Math.max(0, (scrollPosition || 0) / 100))
  , [scrollPosition]);
  
  const navStyle = useMemo(() => ({
    opacity: opacity,
    transform: `translateY(${scrollPosition < 10 ? "-100%" : "0"})`,
    transition: "transform 0.3s ease-out, opacity 0.3s ease-out",
  }), [opacity, scrollPosition]);

  const handleStoryClick = useCallback((e) => {
    e.preventDefault();
    if (scrollToSection) scrollToSection("story");
  }, [scrollToSection]);

  const handleEventInfoClick = useCallback((e) => {
    e.preventDefault();
    if (scrollToSection) scrollToSection("event-info");
  }, [scrollToSection]);

  const handleVenuesClick = useCallback((e) => {
    e.preventDefault();
    if (scrollToSection) scrollToSection("venues");
  }, [scrollToSection]);
  
  return (
    <div
      className="fixed top-0 left-0 w-full bg-black bg-opacity-70 backdrop-blur-sm z-30 transition-opacity duration-300"
      style={navStyle}
    >
      <div className="max-w-4xl mx-auto flex items-center justify-between px-8 py-4">
        <div className="text-white text-xl font-serif">
          Deborah & 'Damilare
        </div>
        <div className="flex space-x-8">
          <a
            href="#story"
            className="text-white hover:text-red-300 transition-colors"
            onClick={handleStoryClick}
          >
            Our Story
          </a>
          <a
            href="#event-info"
            className="text-white hover:text-red-300 transition-colors"
            onClick={handleEventInfoClick}
          >
            Event
          </a>
          <a
            href="#venues"
            className="text-white hover:text-red-300 transition-colors"
            onClick={handleVenuesClick}
          >
            Venues
          </a>
          <button
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full shadow-md transition-colors"
            onClick={scrollToRSVP}
          >
            RSVP
          </button>
        </div>
      </div>
    </div>
  );
});

DesktopNavigation.displayName = 'DesktopNavigation';

export default DesktopNavigation;