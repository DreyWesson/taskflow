import React from "react";

const RSVPCallToAction = ({ rsvpButtonRef }) => {
  return (
    <div className="mb-8" role="region" aria-labelledby="rsvp-heading">
      <h3 id="rsvp-heading" className="sr-only">RSVP Information</h3>
      <button
        ref={rsvpButtonRef}
        className="w-full bg-red-400 hover:bg-red-500 focus:bg-red-500 text-white font-bold py-4 px-4 rounded-lg transition duration-200 shadow-md hover:shadow-lg focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2 transform hover:scale-[1.01] focus:scale-[1.01] active:scale-[0.99]"
        aria-describedby="rsvp-deadline"
        data-prefers-reduced-motion="no-gentle-pulse"
      >
        RSVP NOW
      </button>
      <p id="rsvp-deadline" className="text-center text-gray-700 text-sm mt-2">
        Please respond by March 26, 2025
      </p>
    </div>
  );
};

const motionStyling = `
  @media (prefers-reduced-motion: no-preference) {
    [data-prefers-reduced-motion="no-gentle-pulse"] {
      animation: gentle-pulse 3s cubic-bezier(0.445, 0.05, 0.55, 0.95) infinite;
    }
  }
`;

export default RSVPCallToAction;