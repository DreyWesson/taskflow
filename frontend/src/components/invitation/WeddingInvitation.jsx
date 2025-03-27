import React, { useMemo, memo, useRef, useState, useEffect } from "react";
import CustomStyles from "../owambe/CustomStyles";
import Header from "./Header";
import DesktopNavigation from "./DesktopNavigation";
import ContentOverlay from "./ContentOverlay";
import BottomNavBar from "./BottomNavBar";
import BackgroundCarousel from "./BackgroundCarousel";
import { useNavigationHandler } from "../../hooks/useNavigationHandler";

import {RSVPForm} from "./rsvp/index";

// Import the CSS styles
import "./weddingInvitation.css";
import "./overlay.css";
import Modal from "../core/EditModals/Modal";

const WeddingInvitation = () => {
  // State
  const [isMobile, setIsMobile] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [headerOpacity, setHeaderOpacity] = useState(1);
  const [showRSVPForm, setShowRSVPForm] = useState(false);

  // Refs
  const contentRef = useRef(null);
  const rsvpButtonRef = useRef(null);
  const eventInfoRef = useRef(null);
  
  // Check mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    // Check initially
    checkMobile();
    
    // Add resize listener
    window.addEventListener('resize', checkMobile);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);
  
  // Monitor scroll position for header opacity
  useEffect(() => {
    if (!contentRef.current) return;
    
    const handleScroll = () => {
      const scrollPos = contentRef.current.scrollTop;
      setScrollPosition(scrollPos);
      
      // Only calculate header opacity if scroll-driven animations aren't supported
      if (!('animation-timeline' in document.body.style)) {
        const opacity = Math.max(0, 1 - scrollPos / 150);
        setHeaderOpacity(opacity);
      }
    };
    
    const currentRef = contentRef.current;
    currentRef.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      currentRef.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Use navigation handler hook for navigation-related business logic
  const { scrollToSection, handleViewOptions } = useNavigationHandler(contentRef);

  // Scroll to RSVP section function
  const scrollToRSVP = () => {
    if (rsvpButtonRef.current && contentRef.current) {
      const offset = isMobile ? 100 : 120;
      const rsvpPosition = rsvpButtonRef.current.offsetTop - offset;
      
      contentRef.current.scrollTo({
        top: rsvpPosition,
        behavior: 'smooth'
      });
    }
  };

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
        setShowRSVPForm={setShowRSVPForm}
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

      {/* Background with image carousel */}
      <BackgroundCarousel 
        images={backgroundImages} 
        displayTime={6000} 
        transitionTime={1500} 
      />

      {/* Header with couple names and date */}
      <Header 
        isMobile={isMobile} 
        headerOpacity={headerOpacity} 
      />

      {/* Navigation - conditionally rendered based on device type */}
      {desktopNav}
      {mobileNav}

      {/* Content Overlay - with CSS-driven positioning */}
      <ContentOverlay
        contentRef={contentRef}
        rsvpButtonRef={rsvpButtonRef}
        eventInfoRef={eventInfoRef}
        isMobile={isMobile}
        isDragging={isDragging}
        handleViewOptions={handleViewOptions}
        className="bg-white dark:bg-neutral-50 text-neutral-800 dark:text-neutral-200"
      />
      <Modal 
        isOpen={showRSVPForm} 
        onClose={() => setShowRSVPForm(false)}
        title="RSVP - Deborah & Damilare"
        noPadding
        size={isMobile ? "full" : "md"}
      >
        <RSVPForm onClose={() => setShowRSVPForm(false)} />
      </Modal>
    </div>
  );
};

export default memo(WeddingInvitation);