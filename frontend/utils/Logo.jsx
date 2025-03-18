import React from 'react';

/**
 * Oporify Logo Component
 * A reusable component for the Oporify logo with a contained triangle frame
 * 
 * @param {Object} props - Component props
 * @param {string} props.className - Additional CSS classes to apply to the SVG
 * @param {string} props.size - Size of the logo (sm, md, lg) or custom class for exact sizing
 * @param {string} props.bgColor - Background color of the logo
 * @param {string} props.fgColor - Foreground color for the "O" and triangle
 * @param {string} props.triangleStrokeColor - Color of the stroke around triangle (default: same as bgColor)
 * @returns {JSX.Element} SVG Logo
 */
const Logo = ({ 
  className = '', 
  size = 'md', 
  bgColor = '#000000', 
  fgColor = '#FFFFFF',
  triangleStrokeColor = null
}) => {
  // Determine size class based on the size prop
  const sizeClass = size === 'sm' ? 'h-6 w-6' : 
                   size === 'md' ? 'h-8 w-8' : 
                   size === 'lg' ? 'h-12 w-12' : size;
  
  // Set triangle stroke color - use provided color or default to background color if not specified
  const strokeColor = triangleStrokeColor || bgColor;
  
  // Determine stroke width based on size to keep it proportional
  const getStrokeWidth = () => {
    if (size === 'sm') return 0.75;
    if (size === 'md') return 1.25;
    if (size === 'lg') return 1.75;
    return 1.5; // Default
  };

  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 200 200" 
      className={`${sizeClass} ${className}`}
    >
      {/* Rounded square background */}
      <rect x="20" y="20" width="160" height="160" rx="30" ry="30" fill={bgColor} />
      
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
            fill={fgColor} />
      
      {/* Triangle with stroke fully contained in the square */}
      <path d="M152 22
               L178 22
               L178 48
               Z" 
            fill={fgColor}
            stroke={strokeColor}
            strokeWidth={getStrokeWidth()}
            strokeLinejoin="round" />
    </svg>
  );
};

export default Logo;