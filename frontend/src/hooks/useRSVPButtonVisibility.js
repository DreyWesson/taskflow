import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

export const useRSVPButtonVisibility = (rsvpButtonRef, scrollToRSVP, setShowRSVPForm) => {
  const [showColoredRSVP, setShowColoredRSVP] = useState(true);
  const lastVisibilityState = useRef(false);
  const scrollTimeoutRef = useRef(null);
  const resizeTimeoutRef = useRef(null);
  
  // Function to get the main RSVP button
  const getMainRSVPButton = useCallback(() => {
    return rsvpButtonRef?.current || 
      document.querySelector('button.bg-red-500') || 
      document.querySelector('button.bg-red-400') ||
      document.querySelector('[data-prefers-reduced-motion="no-gentle-pulse"]');
  }, [rsvpButtonRef]);
  
  // Function to check if the main RSVP button is in view
  const checkRSVPButtonVisibility = useCallback(() => {
    const mainRSVPButton = getMainRSVPButton();
    
    if (mainRSVPButton) {
      const rect = mainRSVPButton.getBoundingClientRect();
      
      // Consider it visible only if a significant portion is visible
      // At least 30% of the button should be in view
      const visibleHeight = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
      const isVisible = visibleHeight > (rect.height * 0.3) && rect.top < window.innerHeight - 100;
      
      // Only update state if visibility has changed
      if (lastVisibilityState.current !== isVisible) {
        lastVisibilityState.current = isVisible;
        setShowColoredRSVP(!isVisible);
      }
    } else {
      // If we can't find the button, default to colored (active)
      setShowColoredRSVP(true);
    }
  }, [getMainRSVPButton]);
  
  // Scroll handler with throttling
  const handleScroll = useCallback(() => {
    if (!scrollTimeoutRef.current) {
      scrollTimeoutRef.current = setTimeout(() => {
        checkRSVPButtonVisibility();
        scrollTimeoutRef.current = null;
      }, 100);
    }
  }, [checkRSVPButtonVisibility]);
  
  // Resize handler with throttling
  const handleResize = useCallback(() => {
    if (!resizeTimeoutRef.current) {
      resizeTimeoutRef.current = setTimeout(() => {
        checkRSVPButtonVisibility();
        resizeTimeoutRef.current = null;
      }, 100);
    }
  }, [checkRSVPButtonVisibility]);
  
  // Set up observers and listeners for checking button visibility
  useEffect(() => {
    // Initial state is colored (so the button starts red)
    setShowColoredRSVP(true);
    
    // 1. Set up multiple delayed checks after initial render
    const timers = [
      setTimeout(() => checkRSVPButtonVisibility(), 300),
      setTimeout(() => checkRSVPButtonVisibility(), 600),
      setTimeout(() => checkRSVPButtonVisibility(), 1000),
      setTimeout(() => checkRSVPButtonVisibility(), 1500)
    ];
    
    // 2. Set up intersection observer if supported
    let observer;
    const mainRSVPButton = getMainRSVPButton();
    
    if (mainRSVPButton && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => {
        const entry = entries[0];
        setShowColoredRSVP(!entry.isIntersecting);
      }, {
        threshold: 0.3, // Consider visible when 30% in view
        rootMargin: '-100px 0px' // Add a bottom margin to account for bottom nav
      });
      
      observer.observe(mainRSVPButton);
    }
    
    // 3. Fallback scroll listener with throttling
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // 4. Handle window resize
    window.addEventListener('resize', handleResize, { passive: true });
    
    // 5. Check periodically as final fallback
    const intervalId = setInterval(checkRSVPButtonVisibility, 1000);
    
    // Clean up all listeners, observers, and timers
    return () => {
      timers.forEach(timer => clearTimeout(timer));
      if (observer) observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      clearInterval(intervalId);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      if (resizeTimeoutRef.current) clearTimeout(resizeTimeoutRef.current);
    };
  }, [checkRSVPButtonVisibility, getMainRSVPButton, handleResize, handleScroll]);
  const navigate = useNavigate();

  const handleRSVPClick = useCallback(() => {
      // navigate("/rsvp")
      setShowRSVPForm(() => true);
  }, []);

  // Memoize style objects
  const navBarStyles = useMemo(() => ({ 
    boxShadow: '0 5px 15px rgba(0, 0, 0, 0.15)', 
    width: '260px',
  }), []);
  
  const rsvpButtonStyles = useMemo(() => ({ 
    backgroundColor: showColoredRSVP ? '#ef4444' : '#f3f4f6',
    color: showColoredRSVP ? 'white' : '#9ca3af',
    boxShadow: showColoredRSVP 
      ? '0 6px 16px rgba(239, 68, 68, 0.25)' 
      : '0 6px 16px rgba(0, 0, 0, 0.1)',
    width: '4.5rem',
    height: '4.5rem',
    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
  }), [showColoredRSVP]);

  // Return values, handlers, and styles needed by the component
  return {
    showColoredRSVP,
    handleRSVPClick,
    navBarStyles,
    rsvpButtonStyles
  };
};