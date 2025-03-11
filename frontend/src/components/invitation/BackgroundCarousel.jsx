import React, { memo } from 'react';
import { useBackgroundCarousel } from '../../hooks/useBackgroundCarousel';

const BackgroundCarousel = memo(({ images, displayTime, transitionTime }) => {
  const { 
    activeImage, 
    nextImage, 
    isTransitioning, 
    fadeOpacity 
  } = useBackgroundCarousel(images, displayTime, transitionTime);

  return (
    <>
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{
          backgroundImage: `url(${activeImage})`,
          transition: `opacity ${transitionTime/1000}s ease-in-out`,
        }}
      />
      
      {isTransitioning && (
        <div 
          className="absolute inset-0 bg-cover bg-center z-1"
          style={{
            backgroundImage: `url(${nextImage})`,
            opacity: fadeOpacity,
            transition: `opacity ${transitionTime/2000}s ease-in-out`,
          }}
        />
      )}
    </>
  );
});

// Add display name for debugging
BackgroundCarousel.displayName = 'BackgroundCarousel';

export default BackgroundCarousel;