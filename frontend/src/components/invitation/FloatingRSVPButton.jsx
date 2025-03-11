import React from "react";

const FloatingRSVPButton = ({ showFloatingRSVP, scrollToRSVP }) => {
  return (
    <div
      className="fixed bottom-6 left-1/2 z-30"
      style={{
        opacity: showFloatingRSVP ? 1 : 0,
        transform: `translate3d(-50%, ${
          showFloatingRSVP ? "0" : "20px"
        }, 0)`,
        pointerEvents: showFloatingRSVP ? "auto" : "none",
        transition:
          "opacity 0.25s ease-out, transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
        willChange: "opacity, transform",
      }}
    >
      <button
        className="bg-red-500 hover:bg-red-600 text-white rounded-full w-16 h-16 flex items-center justify-center spring-transition"
        style={{
          boxShadow:
            "0 10px 25px -5px rgba(0, 0, 0, 0.3), 0 8px 10px -6px rgba(0, 0, 0, 0.2)",
        }}
        onClick={scrollToRSVP}
      >
        <span className="font-bold text-sm">RSVP</span>
      </button>
    </div>
  );
};

export default FloatingRSVPButton;