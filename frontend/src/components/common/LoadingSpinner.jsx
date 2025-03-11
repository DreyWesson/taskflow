import React, { memo } from 'react';
import './Spinner.css';

const LoadingSpinner = memo(({ message = "Loading your content..." }) => {
  return (
    <div className="loading-container">
      <div className="spinner-wrapper">
        <div className="outer-ring"></div>
        <div className="inner-ring"></div>
        <div className="center-dot"></div>
      </div>
      <p className="loading-text">{message}</p>
    </div>
  );
});

export default LoadingSpinner;