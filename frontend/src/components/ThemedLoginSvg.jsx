// src/components/ThemedLoginSvg.jsx
import React from 'react';
import { useTheme } from '../context/ThemeContext';

const ThemedLoginSvg = () => {
  const { theme, isDarkMode } = useTheme();
  
  // Define colors based on current theme and mode
  let primaryFill = '#1f2937'; // Default
  let primaryStroke = '#4b5563';
  let accentFill = '#14b8a6';
  let backgroundColor = '#f9fafb';
  
  // Blue theme colors
  if (theme === 'blue') {
    primaryFill = isDarkMode ? '#60a5fa' : '#1e40af';
    primaryStroke = isDarkMode ? '#93c5fd' : '#2563eb';
    accentFill = isDarkMode ? '#3b82f6' : '#93c5fd';
  } 
  // Purple theme colors
  else if (theme === 'purple') {
    primaryFill = isDarkMode ? '#c084fc' : '#6b21a8';
    primaryStroke = isDarkMode ? '#d8b4fe' : '#9333ea';
    accentFill = isDarkMode ? '#a855f7' : '#d8b4fe';
  } 
  // Green theme colors
  else if (theme === 'green') {
    primaryFill = isDarkMode ? '#4ade80' : '#166534';
    primaryStroke = isDarkMode ? '#86efac' : '#16a34a';
    accentFill = isDarkMode ? '#22c55e' : '#86efac';
  }
  // Default theme with dark mode
  else if (isDarkMode) {
    primaryFill = '#9ca3af';
    primaryStroke = '#d1d5db';
    accentFill = '#6b7280';
  }
  
  // Set background color for dark mode
  if (isDarkMode) {
    backgroundColor = '#18181b';
  }
  
  return (
    <svg 
      viewBox="0 0 800 600" 
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      {/* Background */}
      <rect width="800" height="600" fill={backgroundColor} />
      
      {/* Abstract shapes */}
      <circle cx="400" cy="300" r="150" fill={accentFill} opacity="0.1" />
      <path 
        d="M100,100 Q400,50 700,200 T500,400 T200,500 Z" 
        fill="none" 
        stroke={primaryStroke} 
        strokeWidth="2"
        opacity="0.7"
      />
      
      {/* Login illustration elements */}
      <rect x="300" y="200" width="200" height="200" rx="10" fill={primaryFill} opacity="0.8" />
      <circle cx="400" cy="250" r="30" fill={accentFill} />
      <rect x="350" y="300" width="100" height="15" rx="5" fill={backgroundColor} />
      <rect x="350" y="330" width="100" height="15" rx="5" fill={backgroundColor} />
      <rect x="350" y="370" width="100" height="15" rx="5" fill={accentFill} />
    </svg>
  );
};

export default ThemedLoginSvg;