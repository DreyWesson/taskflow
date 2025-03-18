// src/components/ui/Logo.jsx
import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';

const Logo = ({ 
  size = 'md', 
  bgColor, 
  fgColor,
  className = '',
  onClick,
  ...props 
}) => {
  const { isDarkMode } = useTheme();
  
  // Determine sizes based on the provided size prop
  const sizeMap = {
    sm: { height: '24px', width: '24px' },
    md: { height: '32px', width: '32px' },
    lg: { height: '48px', width: '48px' },
    xl: { height: '64px', width: '64px' },
  };
  
  // Dynamic size
  const dimensions = sizeMap[size] || sizeMap.md;
  
  // Use provided colors or theme-based defaults
  const background = bgColor || (isDarkMode ? '#27272a' : '#000000');
  const foreground = fgColor || (isDarkMode ? '#d4d4d8' : '#FFFFFF');
  
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 200 200" 
      style={{ ...dimensions }}
      className={className}
      onClick={onClick}
      {...props}
    >
      {/* Rounded square background */}
      <rect x="20" y="20" width="160" height="160" rx="30" ry="30" fill={background} />
      
      {/* Letter "O" stylized as a modern tech element */}
      <path d="M100 45
               C75 45, 55 65, 55 100
               C55 135, 75 155, 100 155
               C125 155, 145 135, 145 100
               C145 65, 125 45, 100 45
               Z
               M100 65
               C115 65, 125 80, 125 100
               C125 120, 115 135, 100 135
               C85 135, 75 120, 75 100
               C75 80, 85 65, 100 65
               Z" 
            fill={foreground} />
      
      {/* Inverted triangle corner accent */}
      <path d="M150 50
               L165 50
               L165 65
               Z" 
            fill={foreground} />
    </svg>
  );
};

export default Logo;