import { useEffect, useState, useRef, useCallback } from "react";

const useWeddingInvitation = () => {
  // States
  const [isMobile, setIsMobile] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [overlayHeight, setOverlayHeight] = useState(70); // Default value
  const [isDragging, setIsDragging] = useState(false);

  // Refs
  const contentRef = useRef(null);
  const rsvpButtonRef = useRef(null);
  const eventInfoRef = useRef(null);
  const animationFrameId = useRef(null);
  const resizeTimeoutRef = useRef(null);
  
  // Store the last scroll position to check for significant changes
  const lastScrollY = useRef(0);
  const lastCalculatedPositionRef = useRef(null);

  // Calculate overlay position using more efficient linear calculation
  const calculateOverlayPosition = useCallback(() => {
    // Skip recalculation if scroll position hasn't changed significantly
    if (lastCalculatedPositionRef.current !== null && 
        Math.abs(scrollPosition - lastScrollY.current) < 5) {
      return lastCalculatedPositionRef.current;
    }
    
    // Update last scroll position
    lastScrollY.current = scrollPosition;
    
    const maxScrollHeight = 300; // Point at which overlay reaches top
    const scrollRatio = Math.min(1, scrollPosition / maxScrollHeight);
    
    // Linear calculation is more efficient than quadratic
    const extraOffset = 30;
    const newOverlayPosition = Math.max(0, (1 - scrollRatio) * (overlayHeight + extraOffset));
    
    // Cache the calculation result
    lastCalculatedPositionRef.current = newOverlayPosition;
    
    return newOverlayPosition;
  }, [scrollPosition, overlayHeight]);

  // Calculate the initial overlay height - optimized to run less frequently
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

  // Debounced window resize handler - increased timeout for less frequent recalculation
  const handleResize = useCallback(() => {
    clearTimeout(resizeTimeoutRef.current);
    resizeTimeoutRef.current = setTimeout(() => {
      setIsMobile(window.innerWidth < 768);
      calculateInitialHeight();
    }, 250); // Longer timeout for better performance
  }, [calculateInitialHeight]);

  // Optimized scroll handler using requestAnimationFrame with throttling
  const handleScroll = useCallback(() => {
    if (contentRef.current && !animationFrameId.current) {
      animationFrameId.current = requestAnimationFrame(() => {
        const currentScrollY = contentRef.current.scrollTop;

        // Only update if scroll changed significantly (reduces re-renders)
        if (Math.abs(currentScrollY - lastScrollY.current) > 10) {
          setScrollPosition(currentScrollY);
          lastScrollY.current = currentScrollY;
        }

        animationFrameId.current = null;
      });
    }
  }, []);

  // Scroll to RSVP section - with better animation performance
  const scrollToRSVP = useCallback(() => {
    if (rsvpButtonRef.current && contentRef.current) {
      const offset = isMobile ? 100 : 120;
      const rsvpPosition = rsvpButtonRef.current.offsetTop - offset;

      // Use native scroll with smooth behavior option
      contentRef.current.scrollTo({
        top: rsvpPosition,
        behavior: "smooth",
      });
    }
  }, [isMobile]);

  // Setup event listeners and calculations - using passive event listeners
  useEffect(() => {
    // Initial setup
    setIsMobile(window.innerWidth < 768);
    calculateInitialHeight();
    
    // Passive event listeners improve scroll performance
    window.addEventListener("resize", handleResize, { passive: true });

    const currentContentRef = contentRef.current;
    if (currentContentRef) {
      currentContentRef.addEventListener("scroll", handleScroll, {
        passive: true,
      });
    }

    // Cleanup function
    return () => {
      window.removeEventListener("resize", handleResize);

      if (currentContentRef) {
        currentContentRef.removeEventListener("scroll", handleScroll);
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
    calculateInitialHeight,
  ]);

  // Re-calculate initial height when device type changes - with debounce
  useEffect(() => {
    clearTimeout(resizeTimeoutRef.current);
    resizeTimeoutRef.current = setTimeout(() => {
      calculateInitialHeight();
    }, 100);
    
    return () => {
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }
    };
  }, [isMobile, calculateInitialHeight]);

  // Calculate header opacity based on scroll position with less frequent updates
  const headerOpacity = Math.max(0, 1 - scrollPosition / 150);

  // Get current overlay position - memoized to reduce calculations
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
    
    // Actions
    scrollToRSVP,
  };
};

export default useWeddingInvitation;