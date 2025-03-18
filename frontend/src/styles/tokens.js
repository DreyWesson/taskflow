// src/styles/tokens.js
/**
 * Design Tokens for JavaScript use
 * These values should match the CSS variables in index.css
 */

export const COLORS = {
  primary: {
    50: 'rgb(240, 249, 255)',
    100: 'rgb(224, 242, 254)',
    200: 'rgb(186, 230, 253)',
    300: 'rgb(125, 211, 252)',
    400: 'rgb(56, 189, 248)',
    500: 'rgb(14, 165, 233)',
    600: 'rgb(2, 132, 199)',
    700: 'rgb(3, 105, 161)',
    800: 'rgb(7, 89, 133)',
    900: 'rgb(12, 74, 110)',
  },
  secondary: {
    50: 'rgb(248, 250, 252)',
    100: 'rgb(241, 245, 249)',
    200: 'rgb(226, 232, 240)',
    300: 'rgb(203, 213, 225)',
    400: 'rgb(148, 163, 184)',
    500: 'rgb(100, 116, 139)',
    600: 'rgb(71, 85, 105)',
    700: 'rgb(51, 65, 85)',
    800: 'rgb(30, 41, 59)',
    900: 'rgb(15, 23, 42)',
  },
  success: 'rgb(16, 185, 129)',
  warning: 'rgb(245, 158, 11)',
  error: 'rgb(239, 68, 68)',
  info: 'rgb(6, 182, 212)',
};

export const SPACING = {
  1: '0.25rem',
  2: '0.5rem',
  3: '0.75rem',
  4: '1rem',
  5: '1.25rem',
  6: '1.5rem',
  8: '2rem',
  10: '2.5rem',
  12: '3rem',
  16: '4rem',
  20: '5rem',
};

export const SHADOWS = {
  sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
};

export const FONTS = {
  sans: 'Inter, ui-sans-serif, system-ui, -apple-system, sans-serif',
  display: 'Montserrat, sans-serif',
  mono: 'JetBrains Mono, monospace',
};

export const RADII = {
  sm: '0.125rem',
  md: '0.375rem',
  lg: '0.5rem',
  xl: '0.75rem',
  '2xl': '1rem',
  full: '9999px',
};

export const TRANSITIONS = {
  fast: '150ms',
  normal: '250ms',
  slow: '350ms',
};

export const BREAKPOINTS = {
  xs: '320px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
};

// Theme presets (using RGB format to match CSS variables)
export const THEMES = {
  default: {
    primary: {
      500: '14, 165, 233', // Blue
    },
    accent: {
      500: '59, 130, 246',
    },
  },
  green: {
    primary: {
      500: '16, 185, 129', // Green
    },
    accent: {
      500: '5, 150, 105',
    },
  },
  purple: {
    primary: {
      500: '139, 92, 246', // Purple
    },
    accent: {
      500: '168, 85, 247',
    },
  },
  orange: {
    primary: {
      500: '249, 115, 22', // Orange
    },
    accent: {
      500: '234, 88, 12',
    },
  },
};