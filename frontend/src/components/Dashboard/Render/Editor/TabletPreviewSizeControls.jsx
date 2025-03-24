import React, { useState, useEffect, useRef } from "react";

// Preview size controls component that can be added to the tablet editor
const TabletPreviewSizeControls = ({ 
  scale, 
  setScale, 
  orientation, 
  setOrientation,
  className = "" 
}) => {
  // Handle scale adjustment
  const increaseScale = () => {
    setScale(prev => Math.min(prev + 0.1, 1.5));
  };

  const decreaseScale = () => {
    setScale(prev => Math.max(prev - 0.1, 0.5));
  };

  // Handle orientation change
  const toggleOrientation = () => {
    setOrientation(prev => prev === 'portrait' ? 'landscape' : 'portrait');
  };

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <div className="preview-scale-controls">
        <button
          onClick={decreaseScale}
          aria-label="Decrease preview size"
          title="Decrease size"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </button>
        
        <span>{Math.round(scale * 100)}%</span>
        
        <button
          onClick={increaseScale}
          aria-label="Increase preview size"
          title="Increase size"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </button>
      </div>
      
      <div className="orientation-toggle">
        <button
          onClick={toggleOrientation}
          className={orientation === 'portrait' ? 'active' : ''}
          aria-label="Portrait orientation"
          title="Portrait"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
          </svg>
        </button>
        
        <button
          onClick={toggleOrientation}
          className={orientation === 'landscape' ? 'active' : ''}
          aria-label="Landscape orientation"
          title="Landscape"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="5" width="20" height="14" rx="2" ry="2"></rect>
          </svg>
        </button>
      </div>
    </div>
  );
};

// Enhanced tablet preview container with size controls
const EnhancedTabletPreview = ({ children, themeColor = "default" }) => {
  const [scale, setScale] = useState(1);
  const [orientation, setOrientation] = useState('portrait');

  // Calculate dimensions based on orientation
  const getDimensions = () => {
    if (orientation === 'portrait') {
      return {
        width: '85%',
        height: '90%',
        maxWidth: '650px',
        maxHeight: '95vh'
      };
    } else {
      return {
        width: '90%',
        height: '75%',
        maxWidth: '95vh',
        maxHeight: '650px'
      };
    }
  };

  const dimensions = getDimensions();

  return (
    <div className={`tablet-preview-container preview-theme-${themeColor}`}>
      <div
        className="tablet-frame"
        style={{
          width: dimensions.width,
          height: dimensions.height,
          maxWidth: dimensions.maxWidth,
          maxHeight: dimensions.maxHeight,
          transform: `scale(${scale})`,
          transformOrigin: 'center'
        }}
      >
        <div className="tablet-frame-notch"></div>
        <div className="tablet-frame-home-button"></div>
        {children}
      </div>

      <TabletPreviewSizeControls
        scale={scale}
        setScale={setScale}
        orientation={orientation}
        setOrientation={setOrientation}
        className="absolute bottom-6 right-6 z-50"
      />
    </div>
  );
};

export { TabletPreviewSizeControls, EnhancedTabletPreview };
