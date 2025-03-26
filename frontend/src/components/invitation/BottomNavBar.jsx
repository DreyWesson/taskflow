import React from 'react';
import { useRSVPButtonVisibility } from '../../hooks/useRSVPButtonVisibility';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';

const BottomNavBar = React.memo(({ scrollToRSVP, rsvpButtonRef, setShowRSVPForm }) => {
  const {
    showColoredRSVP,
    handleRSVPClick,
    navBarStyles,
    rsvpButtonStyles
  } = useRSVPButtonVisibility(rsvpButtonRef, scrollToRSVP, setShowRSVPForm);
  
  const { theme } = useTheme();

  // Dynamic button styles that work with any theme
  const dynamicButtonStyles = {
    ...rsvpButtonStyles,
    backgroundColor: showColoredRSVP 
      ? `var(--color-primary-500)` 
      : 'var(--color-neutral-100)',
    color: showColoredRSVP 
      ? 'white' 
      : 'var(--color-neutral-500)',
  };

  return (
    <div className="fixed bottom-5 left-1/2 transform -translate-x-1/2 z-50 bottom-navbar-container">
      {/* Navigation Bar */}
      <div
        className="relative flex items-center justify-between bg-white dark:bg-neutral-50 rounded-xl px-6 py-2.5 shadow-lg"
        style={navBarStyles}
      >
        {/* Home Icon */}
        <button
          className="flex items-center justify-center w-12 h-12 rounded-full text-gray-500 hover:text-primary-500 p-2"
          aria-label="Home"
        >
          <svg className="w-7 h-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        </button>
        {/* Spacer for RSVP button */}
        <div className="w-14"></div>
        {/* Gallery Icon */}
        <button
          className="flex items-center justify-center w-12 h-12 rounded-full text-gray-500 hover:text-primary-500 p-2"
          aria-label="Gallery"
        >
          <svg className="w-7 h-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </button>
      </div>
      {/* Dynamic RSVP Button */}
      {/* <button
        onClick={handleRSVPClick}
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
          flex items-center justify-center rounded-full 
          shadow-lg border-4 
          border-white dark:border-neutral-800/30 
          focus:outline-none"
        style={dynamicButtonStyles}
        aria-label="RSVP"
      >
        <span className="font-bold text-base">RSVP</span>
      </button> */}
      <button
  onClick={handleRSVPClick}
  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
    flex items-center justify-center rounded-full 
    shadow-lg border-4 
    border-primary-100 dark:border-primary-800/30 
    focus:outline-none"
  style={dynamicButtonStyles}
  aria-label="RSVP"
>
  <span className="font-bold text-base">RSVP</span>
</button>
    </div>
  );
});

export default BottomNavBar;