import React, { useCallback } from "react";
import useWeddingInvitation from "../../hooks/useWeddingInvitation";
import CustomStyles from "../owambe/CustomStyles";
import { Header, DesktopNavigation, FloatingRSVPButton, ContentOverlay } from "../invitation";

const WeddingInvitation = () => {
  const {
    contentRef,
    rsvpButtonRef,
    eventInfoRef,
    isMobile,
    isDragging,
    scrollPosition,
    headerOpacity,
    overlayPosition,
    showFloatingRSVP,
    scrollToSection,
    scrollToRSVP,
  } = useWeddingInvitation();

  // Handle opening attire options modal
  const handleViewOptions = useCallback(() => {
    console.log("Opening attire selection modal");
  }, []);

  return (
    <div 
      className="flex flex-col h-screen w-full bg-black overflow-hidden relative mx-auto" 
      style={{ maxWidth: isMobile ? '100%' : '800px' }}
    >
      <style>{CustomStyles}</style>

      <Header isMobile={isMobile} headerOpacity={headerOpacity} />

      {/* Desktop Navigation - Only shown on larger screens */}
      {!isMobile && (
        <DesktopNavigation 
          scrollPosition={scrollPosition} 
          scrollToSection={scrollToSection}
          scrollToRSVP={scrollToRSVP}
        />
      )}

      {/* Mobile Floating RSVP Button */}
      {isMobile && (
        <FloatingRSVPButton 
          showFloatingRSVP={showFloatingRSVP}
          scrollToRSVP={scrollToRSVP}
        />
      )}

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