import { useEffect, useState, useRef, useCallback } from "react";

const useWeddingInvitation = () => {
  // States
  const [isMobile, setIsMobile] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [overlayHeight, setOverlayHeight] = useState(70); // Default value
  const [showFloatingRSVP, setShowFloatingRSVP] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartY, setDragStartY] = useState(0);
  const [initialTouchY, setInitialTouchY] = useState(0);

  // Refs
  const contentRef = useRef(null);
  const rsvpButtonRef = useRef(null);
  const eventInfoRef = useRef(null);
  const lastScrollY = useRef(0);
  const animationFrameId = useRef(null);
  const resizeTimeoutRef = useRef(null);

  // Calculate overlay position based on scroll
  const calculateOverlayPosition = useCallback(() => {
    const maxScrollHeight = 300; // Point at which overlay reaches top
    const scrollRatio = Math.min(1, scrollPosition / maxScrollHeight);
    // Use quadratic easing for smoother deceleration
    const transformedRatio = 1 - (1 - scrollRatio) * (1 - scrollRatio);

    return Math.max(0, (1 - transformedRatio) * overlayHeight);
  }, [scrollPosition, overlayHeight]);

  // Calculate the initial overlay height
  const calculateInitialHeight = useCallback(() => {
    if (rsvpButtonRef.current && eventInfoRef.current) {
      const rsvpRect = rsvpButtonRef.current.getBoundingClientRect();
      const eventInfoRect = eventInfoRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      // Calculate overlay height to show RSVP button with padding
      const extraPadding = isMobile ? 80 : 100;
      const overlayHeight = rsvpRect.bottom - eventInfoRect.top + extraPadding;
      const overlayPercentage = (overlayHeight / viewportHeight) * 100;

      // Add bounds to ensure good initial visibility
      const minHeight = isMobile ? 60 : 65;
      const maxHeight = isMobile ? 80 : 75;
      const boundedPercentage = Math.min(
        Math.max(overlayPercentage, minHeight),
        maxHeight
      );

      setOverlayHeight(100 - boundedPercentage);
    }
  }, [isMobile]);

  // Debounced window resize handler
  const handleResize = useCallback(() => {
    clearTimeout(resizeTimeoutRef.current);
    resizeTimeoutRef.current = setTimeout(() => {
      setIsMobile(window.innerWidth < 768);
      calculateInitialHeight();
    }, 200);
  }, [calculateInitialHeight]);

  // Optimized scroll handler using requestAnimationFrame
  const handleScroll = useCallback(() => {
    if (contentRef.current) {
      const currentScrollY = contentRef.current.scrollTop;

      // Only update if scroll changed significantly (reduces re-renders)
      if (Math.abs(currentScrollY - lastScrollY.current) > 5) {
        setScrollPosition(currentScrollY);
        lastScrollY.current = currentScrollY;

        // Check RSVP button visibility for floating button display
        if (rsvpButtonRef.current) {
          const rsvpRect = rsvpButtonRef.current.getBoundingClientRect();
          const isVisible =
            rsvpRect.top < window.innerHeight && rsvpRect.bottom > 0;
          setShowFloatingRSVP(!isVisible);
        }
      }

      animationFrameId.current = requestAnimationFrame(handleScroll);
    }
  }, []);

  // Touch handlers for improved mobile interaction
  const handleTouchStart = useCallback((e) => {
    if (contentRef.current) {
      setIsDragging(true);
      setDragStartY(contentRef.current.scrollTop);
      setInitialTouchY(e.touches[0].clientY);
    }
  }, []);

  const handleTouchMove = useCallback(
    (e) => {
      if (isDragging && contentRef.current) {
        const touchDelta = initialTouchY - e.touches[0].clientY;
        const newScrollTop = dragStartY + touchDelta;

        // Apply scrolling directly for more responsive feel
        contentRef.current.scrollTop = newScrollTop;
      }
    },
    [isDragging, initialTouchY, dragStartY]
  );

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Scroll to specific section
  const scrollToSection = useCallback((sectionId, offset = 100) => {
    if (contentRef.current) {
      const element = document.getElementById(sectionId);
      if (element) {
        const position = element.offsetTop - offset;
        contentRef.current.scrollTo({
          top: position,
          behavior: "smooth",
        });
      }
    }
  }, []);

  // Scroll to RSVP section
  const scrollToRSVP = useCallback(() => {
    if (rsvpButtonRef.current && contentRef.current) {
      const offset = isMobile ? 100 : 120;
      const rsvpPosition = rsvpButtonRef.current.offsetTop - offset;

      contentRef.current.scrollTo({
        top: rsvpPosition,
        behavior: "smooth",
      });
    }
  }, [isMobile]);

  // Setup event listeners and calculations
  useEffect(() => {
    // Initial setup
    setIsMobile(window.innerWidth < 768);
    calculateInitialHeight();

    // Start scroll tracking with RAF for smoother performance
    animationFrameId.current = requestAnimationFrame(handleScroll);

    // Add event listeners
    window.addEventListener("resize", handleResize);

    const currentContentRef = contentRef.current;
    if (currentContentRef) {
      currentContentRef.addEventListener("touchstart", handleTouchStart, {
        passive: true,
      });
      currentContentRef.addEventListener("touchmove", handleTouchMove, {
        passive: true,
      });
      currentContentRef.addEventListener("touchend", handleTouchEnd);
      currentContentRef.addEventListener("touchcancel", handleTouchEnd);
    }

    // Cleanup function
    return () => {
      window.removeEventListener("resize", handleResize);

      if (currentContentRef) {
        currentContentRef.removeEventListener("touchstart", handleTouchStart);
        currentContentRef.removeEventListener("touchmove", handleTouchMove);
        currentContentRef.removeEventListener("touchend", handleTouchEnd);
        currentContentRef.removeEventListener("touchcancel", handleTouchEnd);
      }

      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }

      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }
    };
  }, [
    handleResize,
    handleScroll,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
    calculateInitialHeight,
  ]);

  // Re-calculate initial height when device type changes
  useEffect(() => {
    calculateInitialHeight();
  }, [isMobile, calculateInitialHeight]);

  // Calculate header opacity based on scroll position
  const headerOpacity = Math.max(0, 1 - scrollPosition / 150);

  // Get current overlay position
  const overlayPosition = calculateOverlayPosition();

  return {
    // Refs
    contentRef,
    rsvpButtonRef,
    eventInfoRef,
    
    // State values
    isMobile,
    isDragging,
    scrollPosition,
    headerOpacity,
    overlayPosition,
    showFloatingRSVP,
    
    // Actions
    scrollToSection,
    scrollToRSVP,
  };
};

export default useWeddingInvitation;