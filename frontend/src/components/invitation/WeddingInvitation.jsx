import React, { useCallback, useState, useEffect } from "react";
import CustomStyles from "../owambe/CustomStyles";
import Header from "./Header";
import DesktopNavigation from "./DesktopNavigation";
import ContentOverlay from "./ContentOverlay";
import BottomNavBar from "./BottomNavBar";
import useWeddingInvitation from "../../hooks/useWeddingInvitation";

const WeddingInvitation = () => {
  // Use our custom hook for all the state and business logic
  const {
    contentRef,
    rsvpButtonRef,
    eventInfoRef,
    isMobile,
    isDragging,
    scrollPosition,
    headerOpacity,
    overlayPosition,
    scrollToRSVP,
  } = useWeddingInvitation();

  // Background image array (Replace with your actual image paths)
  const backgroundImages = [
    "/assets/blake-carpenter-ujEVPnfBDTY-unsplash.jpg",
    "/assets/bave-pictures-n7U66eO_BTI-unsplash.jpg",
    "/assets/toa-heftiba-wyHS87kKh5o-unsplash.jpg",
  ];

  // State for background image index
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Cycle through images if more than one is provided
  useEffect(() => {
    if (backgroundImages.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
      }, 5000); // Change image every 5 seconds

      return () => clearInterval(interval); // Cleanup on unmount
    }
  }, [backgroundImages.length]);

  // Function to scroll to a specific section
  const scrollToSection = useCallback(
    (sectionId) => {
      if (contentRef.current) {
        const element = document.getElementById(sectionId);
        if (element) {
          const position = element.offsetTop - 100;
          contentRef.current.scrollTo({
            top: position,
            behavior: "smooth",
          });
        }
      }
    },
    [contentRef]
  );

  // Handle opening attire options modal
  const handleViewOptions = useCallback(() => {
    console.log("Opening attire selection modal");
  }, []);

  return (
    <div
      className="flex flex-col h-screen w-full overflow-hidden relative mx-auto transition-all duration-500"
      style={{
        maxWidth: isMobile ? "100%" : "800px",
        backgroundImage: `url(${backgroundImages[currentImageIndex]})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        transition: "background-image 1s ease-in-out",
      }}
    >
      {/* Custom styles */}
      <style>{CustomStyles}</style>

      {/* Header with couple names and date */}
      <Header isMobile={isMobile} headerOpacity={headerOpacity} />

      {/* Desktop Navigation - Only shown on larger screens */}
      {!isMobile && (
        <DesktopNavigation
          scrollPosition={scrollPosition}
          scrollToSection={scrollToSection}
          scrollToRSVP={scrollToRSVP}
        />
      )}

      {/* Mobile Navigation Bar */}
      {isMobile && <BottomNavBar scrollToRSVP={scrollToRSVP} />}

      {/* Content Overlay */}
      <ContentOverlay
        contentRef={contentRef}
        rsvpButtonRef={rsvpButtonRef}
        eventInfoRef={eventInfoRef}
        isMobile={isMobile}
        isDragging={isDragging}
        overlayPosition={overlayPosition}
        handleViewOptions={handleViewOptions}
      />
    </div>
  );
};

export default WeddingInvitation;
