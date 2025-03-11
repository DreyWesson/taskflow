import React, { useMemo, memo } from "react";
import CustomStyles from "../owambe/CustomStyles";
import Header from "./Header";
import DesktopNavigation from "./DesktopNavigation";
import ContentOverlay from "./ContentOverlay";
import BottomNavBar from "./BottomNavBar";
import useWeddingInvitation from "../../hooks/useWeddingInvitation";
import BackgroundCarousel from "./BackgroundCarousel";
import { useNavigationHandler } from "../../hooks/useNavigationHandler";

const WeddingInvitation = () => {
  // Use our custom hook for all the core wedding invitation state and business logic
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

  // Use navigation handler hook for navigation-related business logic
  const { scrollToSection, handleViewOptions } = useNavigationHandler(contentRef);

  // Memoize the background images to prevent recreation
  const backgroundImages = useMemo(() => [
    "/assets/blake-carpenter-ujEVPnfBDTY-unsplash.jpg",
    "/assets/toa-heftiba-wyHS87kKh5o-unsplash.jpg",
    "/assets/bave-pictures-n7U66eO_BTI-unsplash.jpg",
  ], []);

  // Memoize container style to prevent recreation on each render
  const containerStyle = useMemo(() => ({
    maxWidth: isMobile ? "100%" : "50%",
  }), [isMobile]);
  
  // Memoize desktop navigation to prevent unnecessary re-renders
  const desktopNav = useMemo(() => {
    if (isMobile) return null;
    
    return (
      <DesktopNavigation
        scrollPosition={scrollPosition}
        scrollToSection={scrollToSection}
        scrollToRSVP={scrollToRSVP}
      />
    );
  }, [isMobile, scrollPosition, scrollToSection, scrollToRSVP]);
  
  // Memoize mobile navigation to prevent unnecessary re-renders
  const mobileNav = useMemo(() => {
    if (!isMobile) return null;
    
    return (
      <BottomNavBar 
        scrollToRSVP={scrollToRSVP} 
        rsvpButtonRef={rsvpButtonRef} 
      />
    );
  }, [isMobile, scrollToRSVP, rsvpButtonRef]);

  return (
    <div
      className="flex flex-col h-screen w-full overflow-hidden relative mx-auto"
      style={containerStyle}
    >
      {/* Custom styles */}
      <style>{CustomStyles}</style>

      {/* Background with image carousel - business logic is in the custom hook */}
      <BackgroundCarousel 
        images={backgroundImages} 
        displayTime={6000} 
        transitionTime={1500} 
      />

      {/* Header with couple names and date */}
      <Header isMobile={isMobile} headerOpacity={headerOpacity} />

      {/* Navigation - conditionally rendered based on device type */}
      {desktopNav}
      {mobileNav}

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

export default memo(WeddingInvitation);