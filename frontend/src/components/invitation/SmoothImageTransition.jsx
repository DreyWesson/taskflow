import React, { useState, useEffect, useRef } from 'react';

// A reusable component for smooth image transitions that can be used in your WeddingInvitation component
const SmoothImageTransition = ({ images, transitionDuration = 1500, displayDuration = 7000 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState(1);
  const [transitioning, setTransitioning] = useState(false);
  const [preloaded, setPreloaded] = useState(false);
  
  const timerRef = useRef(null);
  
  // Preload all images to avoid flicker during transitions
  useEffect(() => {
    const preloadImages = async () => {
      try {
        const imagePromises = images.map(src => {
          return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = resolve;
            img.onerror = reject;
            img.src = src;
          });
        });
        
        await Promise.all(imagePromises);
        setPreloaded(true);
      } catch (error) {
        console.error('Error preloading images:', error);
        // Still set preloaded to continue even if some images fail
        setPreloaded(true);
      }
    };
    
    if (images.length > 0) {
      preloadImages();
    }
  }, [images]);
  
  // Set up the image rotation cycle
  useEffect(() => {
    if (!preloaded || images.length <= 1) return;
    
    const rotate = () => {
      // Start transition
      setTransitioning(true);
      
      // After transition completes
      timerRef.current = setTimeout(() => {
        // Update indices
        setCurrentIndex(nextIndex);
        setNextIndex((nextIndex + 1) % images.length);
        setTransitioning(false);
        
        // Queue up the next transition
        timerRef.current = setTimeout(rotate, displayDuration);
      }, transitionDuration);
    };
    
    // Start the rotation
    timerRef.current = setTimeout(rotate, displayDuration);
    
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [preloaded, images, currentIndex, nextIndex, transitionDuration, displayDuration]);
  
  if (!preloaded || images.length === 0) {
    return (
      <div className="absolute inset-0 bg-gray-900" />
    );
  }
  
  return (
    <>
      {/* Current image (always visible) */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 transition-opacity ease-in-out"
        style={{
          backgroundImage: `url(${images[currentIndex]})`,
          opacity: transitioning ? 0 : 1,
          transitionDuration: `${transitionDuration}ms`,
          transitionProperty: 'opacity',
        }}
      />
      
      {/* Next image (fades in during transition) */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 transition-opacity ease-in-out"
        style={{
          backgroundImage: `url(${images[nextIndex]})`,
          opacity: transitioning ? 1 : 0,
          transitionDuration: `${transitionDuration}ms`,
          transitionProperty: 'opacity',
        }}
      />
    </>
  );
};

export default SmoothImageTransition;