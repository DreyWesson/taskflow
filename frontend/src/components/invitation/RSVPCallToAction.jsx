import React, { memo } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from '../../contexts/ThemeContext';

const RSVPCallToAction = memo(({ rsvpButtonRef }) => {
  const navigate = useNavigate();
  const { theme } = useTheme();

  const handleBtnClicked = () => {
    navigate("/rsvp");
  }

  return (
    <div className="mb-8" role="region" aria-labelledby="rsvp-heading">
      <h3 id="rsvp-heading" className="sr-only">RSVP Information</h3>
      <button
        ref={rsvpButtonRef}
        className={`w-full bg-primary-500 hover:bg-primary-600 focus:bg-primary-600 text-white font-bold py-4 px-4 rounded-lg transition duration-200 shadow-md hover:shadow-lg focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2 transform hover:scale-[1.01] focus:scale-[1.01] active:scale-[0.99]`}
        aria-describedby="rsvp-deadline"
        data-prefers-reduced-motion="no-gentle-pulse"
        id="rsvp-button"
        onClick={handleBtnClicked}
      >
        RSVP NOW
      </button>
      <p id="rsvp-deadline" className="text-center text-gray-700 text-sm mt-2">
        Please respond by March 26, 2025
      </p>
    </div>
  );
});

// Add display name for better debugging
RSVPCallToAction.displayName = 'RSVPCallToAction';
export default RSVPCallToAction;