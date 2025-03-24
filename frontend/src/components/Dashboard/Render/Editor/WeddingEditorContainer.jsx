import React, { useState, useEffect } from "react";
import EventEditorIN from "./EventEditor"; // Desktop editor
import MobileWeddingEditor from "./MobileWeddingEditor"; // Mobile editor
import TabletWeddingEditor from "./TabletWeddingEditor"; // Tablet editor

const WeddingEditorContainer = () => {
  // State to track device type
  const [deviceType, setDeviceType] = useState("desktop");
  
  // Function to determine device type based on screen width
  const determineDeviceType = () => {
    const width = window.innerWidth;
    if (width < 768) {
      return "mobile";
    } else if (width >= 768 && width < 1200) {
      return "tablet";
    } else {
      return "desktop";
    }
  };

  // Set initial device type and add resize listener
  useEffect(() => {
    // Set initial device type
    setDeviceType(determineDeviceType());
    
    // Add resize event listener
    const handleResize = () => {
      setDeviceType(determineDeviceType());
    };
    
    window.addEventListener("resize", handleResize);
    
    // Clean up event listener
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Render appropriate editor based on device type
  return (
    <>
      {deviceType === "mobile" && <MobileWeddingEditor />}
      {deviceType === "tablet" && <TabletWeddingEditor />}
      {deviceType === "desktop" && <EventEditorIN />}
    </>
  );
};

export default WeddingEditorContainer;