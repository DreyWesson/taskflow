import React, { memo, useMemo } from "react";

const OurStorySection = memo(({ isMobile }) => {
  // Memoize the heading class to prevent string concatenation on every render
  const headingClass = useMemo(() => 
    `font-bold ${isMobile ? "text-3xl mb-4" : "text-4xl mb-6"}`
  , [isMobile]);
  
  return (
    <section className="mb-8" id="story">
      <h2 className={headingClass}>
        Our Story
      </h2>
      <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
        <p className="text-gray-700 mb-4">
          Deborah and 'Damilare's journey began three years ago when
          they met at a mutual friend's birthday celebration. What
          started as a casual conversation blossomed into a beautiful
          relationship built on love, trust, and shared values.
        </p>
        <p className="text-gray-700 mb-4">
          After two wonderful years together, 'Damilare proposed during
          a surprise getaway to Zanzibar. Now, they invite you to join
          them as they begin their forever journey together.
        </p>
      </div>
    </section>
  );
});

// Add display name for better debugging
OurStorySection.displayName = 'OurStorySection';

export default OurStorySection;