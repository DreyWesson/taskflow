// import React, { memo } from 'react';

// export const GiftIcon = memo(() => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
//     <path fillRule="evenodd" d="M5 5a3 3 0 015-2.236A3 3 0 0114.83 6H16a2 2 0 110 4h-5V9a1 1 0 10-2 0v1H4a2 2 0 110-4h1.17C5.06 5.687 5 5.35 5 5zm4 1V5a1 1 0 10-1 1h1zm3 0a1 1 0 10-1-1v1h1z" clipRule="evenodd" />
//     <path d="M9 11H3v5a2 2 0 002 2h4v-7zM11 18h4a2 2 0 002-2v-5h-6v7z" />
//   </svg>
// ));

// export const HotelIcon = memo(() => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
//     <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
//   </svg>
// ));

// export const TransportIcon = memo(() => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
//     <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
//     <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H11a1 1 0 001-1v-1h3.05a2.5 2.5 0 014.9 0H19a1 1 0 001-1v-6a1 1 0 00-.293-.707l-2-2A1 1 0 0017 4H3z" />
//   </svg>
// ));

// export const ArrowIcon = memo(() => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
//     <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
//   </svg>
// ));

import React, { memo } from 'react';
import { useTheme } from '../../contexts/ThemeContext';

export const GiftIcon = memo(() => {
  const { isDarkMode } = useTheme();
  
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      className="h-5 w-5 text-primary-600 dark:text-primary-400 transition-colors duration-300" 
      viewBox="0 0 20 20" 
      fill="currentColor"
    >
      <path 
        fillRule="evenodd" 
        d="M5 5a3 3 0 015-2.236A3 3 0 0114.83 6H16a2 2 0 110 4h-5V9a1 1 0 10-2 0v1H4a2 2 0 110-4h1.17C5.06 5.687 5 5.35 5 5zm4 1V5a1 1 0 10-1 1h1zm3 0a1 1 0 10-1-1v1h1z" 
        clipRule="evenodd" 
      />
      <path d="M9 11H3v5a2 2 0 002 2h4v-7zM11 18h4a2 2 0 002-2v-5h-6v7z" />
    </svg>
  );
});

export const HotelIcon = memo(() => {
  const { isDarkMode } = useTheme();
  
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      className="h-5 w-5 text-primary-600 dark:text-primary-400 transition-colors duration-300" 
      viewBox="0 0 20 20" 
      fill="currentColor"
    >
      <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
    </svg>
  );
});

export const TransportIcon = memo(() => {
  const { isDarkMode } = useTheme();
  
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      className="h-5 w-5 text-primary-600 dark:text-primary-400 transition-colors duration-300" 
      viewBox="0 0 20 20" 
      fill="currentColor"
    >
      <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
      <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H11a1 1 0 001-1v-1h3.05a2.5 2.5 0 014.9 0H19a1 1 0 001-1v-6a1 1 0 00-.293-.707l-2-2A1 1 0 0017 4H3z" />
    </svg>
  );
});

export const ArrowIcon = memo(() => {
  // No specific color changes needed since it uses currentColor
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      className="h-5 w-5 ml-1" 
      viewBox="0 0 20 20" 
      fill="currentColor"
    >
      <path 
        fillRule="evenodd" 
        d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" 
        clipRule="evenodd" 
      />
    </svg>
  );
});

// Adding display names for debugging purposes
GiftIcon.displayName = 'GiftIcon';
HotelIcon.displayName = 'HotelIcon';
TransportIcon.displayName = 'TransportIcon';
ArrowIcon.displayName = 'ArrowIcon';

// Additional themed icons you might find useful
export const LocationIcon = memo(() => {
  const { isDarkMode } = useTheme();
  
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      className="h-5 w-5 text-primary-600 dark:text-primary-400 transition-colors duration-300" 
      viewBox="0 0 20 20" 
      fill="currentColor"
    >
      <path 
        fillRule="evenodd" 
        d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" 
        clipRule="evenodd" 
      />
    </svg>
  );
});

export const CalendarIcon = memo(() => {
  const { isDarkMode } = useTheme();
  
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      className="h-5 w-5 text-primary-600 dark:text-primary-400 transition-colors duration-300" 
      viewBox="0 0 20 20" 
      fill="currentColor"
    >
      <path 
        fillRule="evenodd" 
        d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" 
        clipRule="evenodd" 
      />
    </svg>
  );
});

LocationIcon.displayName = 'LocationIcon';
CalendarIcon.displayName = 'CalendarIcon';
