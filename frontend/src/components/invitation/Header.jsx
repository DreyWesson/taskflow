import React, { memo, useMemo } from "react";
import { useTheme } from '../../contexts/ThemeContext';

const Header = memo(({ isMobile, headerOpacity }) => {
  const { theme } = useTheme();

  // Memoize the style object to prevent recreation on every render
  const containerStyle = useMemo(() => ({
    opacity: headerOpacity,
    transform: "translate3d(0,0,0)",
    transition: "opacity 0.3s ease-out",
    willChange: "opacity",
  }), [headerOpacity]);

  // Memoize the heading class string to prevent concatenation on every render
  const headingClass = useMemo(() =>
    `font-serif text-neutral-100 dark:text-neutral-200 ${isMobile ? "text-5xl" : "text-7xl"} mb-8 text-center px-4`
  , [isMobile]);

  return (
    <div
      className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center z-0"
      style={containerStyle}
    >
      <h1 className={headingClass}>
        Deborah & 'Damilare
      </h1>
      <div className="bg-neutral-700 dark:bg-primary-800 rounded-full px-6 py-2">
        <h2 className="text-white dark:text-neutral-100 text-lg font-medium">APRIL 26</h2>
      </div>
    </div>
  );
});

// Add display name for better debugging
Header.displayName = 'Header';
export default Header;

// import React, { memo, useMemo } from "react";
// import { useTheme } from '../../contexts/ThemeContext';

// const Header = memo(({ isMobile, headerOpacity }) => {
//   const { theme } = useTheme();

//   // Memoize the style object to prevent recreation on every render
//   const containerStyle = useMemo(() => ({
//     opacity: headerOpacity,
//     transform: "translate3d(0,0,0)",
//     transition: "opacity 0.3s ease-out",
//     willChange: "opacity",
//   }), [headerOpacity]);

//   // Memoize the heading class string to prevent concatenation on every render
//   const headingClass = useMemo(() =>
//     `font-serif text-neutral-100 dark:text-neutral-200 ${isMobile ? "text-5xl" : "text-7xl"} mb-8 text-center px-4`
//   , [isMobile]);

//   return (
//     <div
//       className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center z-0"
//       style={containerStyle}
//     >
//       <h1 className={headingClass}>
//         Deborah & 'Damilare
//       </h1>
//       <div className="bg-white dark:bg-neutral-800 rounded-full px-6 py-2">
//         <h2 className="text-white dark:text-neutral-100 text-lg font-medium">APRIL 26</h2>
//       </div>
//     </div>
//   );
// });

// // Add display name for better debugging
// Header.displayName = 'Header';
// export default Header;