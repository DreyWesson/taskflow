// import React from "react";

// const DesktopNavigation = ({ scrollPosition, scrollToSection, scrollToRSVP }) => {
//   return (
//     <div
//       className="fixed top-0 left-0 w-full bg-black bg-opacity-70 backdrop-blur-sm z-30 transition-opacity duration-300"
//       style={{
//         opacity: Math.min(1, scrollPosition / 100),
//         transform: `translateY(${scrollPosition < 10 ? "-100%" : "0"})`,
//         transition: "transform 0.3s ease-out, opacity 0.3s ease-out",
//       }}
//     >
//       <div className="max-w-4xl mx-auto flex items-center justify-between px-8 py-4">
//         <div className="text-white text-xl font-serif">
//           Deborah & 'Damilare
//         </div>
//         <div className="flex space-x-8">
//           <a
//             href="#story"
//             className="text-white hover:text-red-300 transition-colors"
//             onClick={(e) => {
//               e.preventDefault();
//               scrollToSection("story");
//             }}
//           >
//             Our Story
//           </a>
//           <a
//             href="#event-info"
//             className="text-white hover:text-red-300 transition-colors"
//             onClick={(e) => {
//               e.preventDefault();
//               scrollToSection("event-info");
//             }}
//           >
//             Event
//           </a>
//           <a
//             href="#venues"
//             className="text-white hover:text-red-300 transition-colors"
//             onClick={(e) => {
//               e.preventDefault();
//               scrollToSection("venues");
//             }}
//           >
//             Venues
//           </a>
//           <button
//             className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full shadow-md transition-colors"
//             onClick={scrollToRSVP}
//           >
//             RSVP
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DesktopNavigation;

import React from "react";

const DesktopNavigation = ({ scrollPosition = 0, scrollToSection, scrollToRSVP }) => {
  // Make sure opacity is always a valid number
  const opacity = Math.min(1, Math.max(0, (scrollPosition || 0) / 100));
  
  return (
    <div
      className="fixed top-0 left-0 w-full bg-black bg-opacity-70 backdrop-blur-sm z-30 transition-opacity duration-300"
      style={{
        opacity: opacity,
        transform: `translateY(${scrollPosition < 10 ? "-100%" : "0"})`,
        transition: "transform 0.3s ease-out, opacity 0.3s ease-out",
      }}
    >
      <div className="max-w-4xl mx-auto flex items-center justify-between px-8 py-4">
        <div className="text-white text-xl font-serif">
          Deborah & 'Damilare
        </div>
        <div className="flex space-x-8">
          <a
            href="#story"
            className="text-white hover:text-red-300 transition-colors"
            onClick={(e) => {
              e.preventDefault();
              if (scrollToSection) scrollToSection("story");
            }}
          >
            Our Story
          </a>
          <a
            href="#event-info"
            className="text-white hover:text-red-300 transition-colors"
            onClick={(e) => {
              e.preventDefault();
              if (scrollToSection) scrollToSection("event-info");
            }}
          >
            Event
          </a>
          <a
            href="#venues"
            className="text-white hover:text-red-300 transition-colors"
            onClick={(e) => {
              e.preventDefault();
              if (scrollToSection) scrollToSection("venues");
            }}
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
};

export default DesktopNavigation;