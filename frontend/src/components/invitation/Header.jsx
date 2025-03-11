import React from "react";

const Header = ({ isMobile, headerOpacity }) => {
  return (
    <div
      className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center z-0"
      style={{
        opacity: headerOpacity,
        transform: "translate3d(0,0,0)",
        transition: "opacity 0.3s ease-out",
        willChange: "opacity",
      }}
    >
      <h1
        className={`font-serif text-white ${
          isMobile ? "text-5xl" : "text-7xl"
        } mb-8 text-center px-4`}
      >
        Deborah & 'Damilare
      </h1>
      <div className="bg-neutral-700 rounded-full px-6 py-2">
        <h2 className="text-white text-lg font-medium">APRIL 26</h2>
      </div>
    </div>
  );
};

export default Header;