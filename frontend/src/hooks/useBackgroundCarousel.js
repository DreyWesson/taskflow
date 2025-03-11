import { useState, useEffect, useRef } from 'react';

export const useBackgroundCarousel = (images, displayTime = 6000, transitionTime = 1500) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [nextImageIndex, setNextImageIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [fadeOpacity, setFadeOpacity] = useState(0);
  const transitionTimeoutRef = useRef(null);
  const fadeIntervalRef = useRef(null);

  // Enhanced smooth transition between images
  useEffect(() => {
    if (images.length <= 1) return;

    const startTransition = () => {
      setIsTransitioning(true);
      
      // Create a smooth fade-in animation using intervals
      let opacity = 0;
      setFadeOpacity(opacity);
      
      // Clear any existing intervals
      if (fadeIntervalRef.current) {
        clearInterval(fadeIntervalRef.current);
      }
      
      // Use a small interval to create a smoother fade effect
      const fadeStep = 1 / (transitionTime / 20); // Calculate step for smooth transition
      fadeIntervalRef.current = setInterval(() => {
        opacity += fadeStep; // Increment by small amounts for smoothness
        setFadeOpacity(opacity);
        
        if (opacity >= 1) {
          clearInterval(fadeIntervalRef.current);
          
          // Update active image and finish transition
          setActiveImageIndex(nextImageIndex);
          setIsTransitioning(false);
          setFadeOpacity(0);
          
          // Set up next image index
          setNextImageIndex((nextImageIndex + 1) % images.length);
        }
      }, 20); // Small interval for smooth animation (50 steps per second)
    };

    // Start the carousel cycle
    const startCarousel = () => {
      transitionTimeoutRef.current = setTimeout(() => {
        startTransition();
        // Schedule the next cycle after this transition completes
        transitionTimeoutRef.current = setTimeout(startCarousel, transitionTime);
      }, displayTime);
    };

    // Initial cycle start
    startCarousel();

    // Cleanup all timeouts and intervals on unmount
    return () => {
      if (transitionTimeoutRef.current) {
        clearTimeout(transitionTimeoutRef.current);
      }
      if (fadeIntervalRef.current) {
        clearInterval(fadeIntervalRef.current);
      }
    };
  }, [images.length, nextImageIndex, displayTime, transitionTime]);

  return {
    activeImageIndex,
    nextImageIndex,
    isTransitioning,
    fadeOpacity,
    activeImage: images[activeImageIndex],
    nextImage: images[nextImageIndex]
  };
};