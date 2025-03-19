// import React, { createContext, useContext, useState, useEffect } from 'react';

// // Available themes
// const THEMES = {
//   DEFAULT: 'default',
//   BLUE: 'blue',
//   PURPLE: 'purple',
//   GREEN: 'green',
//   RED: 'red',
// };

// // Theme color mapping - direct representation of CSS variables
// const THEME_COLORS = {
//   default: {
//     light: {
//       light: '#9ca3af', // primary-400
//       main: '#1f2937',  // primary-800
//       dark: '#111827'   // primary-900
//     },
//     dark: {
//       light: '#6b7280', // primary-500
//       main: '#4b5563',  // primary-600
//       dark: '#374151'   // primary-700
//     }
//   },
//   blue: {
//     light: {
//       light: '#60a5fa', // primary-400
//       main: '#1e40af',  // primary-800
//       dark: '#1e3a8a'   // primary-900
//     },
//     dark: {
//       light: '#3b82f6', // primary-500
//       main: '#2563eb',  // primary-600
//       dark: '#1d4ed8'   // primary-700
//     }
//   },
//   purple: {
//     light: {
//       light: '#c084fc', // primary-400
//       main: '#6b21a8',  // primary-800
//       dark: '#581c87'   // primary-900
//     },
//     dark: {
//       light: '#a855f7', // primary-500
//       main: '#9333ea',  // primary-600
//       dark: '#7e22ce'   // primary-700
//     }
//   },
//   green: {
//     light: {
//       light: '#4ade80', // primary-400
//       main: '#166534',  // primary-800
//       dark: '#14532d'   // primary-900
//     },
//     dark: {
//       light: '#22c55e', // primary-500
//       main: '#16a34a',  // primary-600
//       dark: '#15803d'   // primary-700
//     }
//   },
//   red: {
//     light: {
//       light: '#f87171', // primary-400
//       main: '#991b1b',  // primary-800
//       dark: '#7f1d1d'   // primary-900
//     },
//     dark: {
//       light: '#ef4444', // primary-500
//       main: '#dc2626',  // primary-600
//       dark: '#b91c1c'   // primary-700
//     }
//   }
// };

// // Create theme context
// const ThemeContext = createContext();

// export function ThemeProvider({ children }) {
//   // Get saved theme from localStorage or use default
//   const [theme, setTheme] = useState(() => {
//     return localStorage.getItem('theme') || THEMES.DEFAULT;
//   });

//   // Get saved dark mode preference from localStorage or system preference
//   const [isDarkMode, setIsDarkMode] = useState(() => {
//     const saved = localStorage.getItem('darkMode');
//     if (saved !== null) {
//       return JSON.parse(saved);
//     }
//     return false;
//   });

//   // Apply theme class and save to localStorage when theme changes
//   useEffect(() => {
//     // Remove all theme classes
//     document.documentElement.classList.remove('theme-blue', 'theme-purple', 'theme-green', 'theme-red');
//     // Add theme class if not default
//     if (theme !== THEMES.DEFAULT) {
//       document.documentElement.classList.add(`theme-${theme}`);
//     }
//     // Save to localStorage
//     localStorage.setItem('theme', theme);
//   }, [theme]);

//   // Apply dark mode class and save to localStorage when dark mode changes
//   useEffect(() => {
//     if (isDarkMode) {
//       document.documentElement.classList.add('dark');
//     } else {
//       document.documentElement.classList.remove('dark');
//     }
//     // Save to localStorage
//     localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
//   }, [isDarkMode]);

//   // Toggle dark mode
//   const toggleDarkMode = () => {
//     setIsDarkMode(prev => !prev);
//   };

//   // Set specific theme
//   const setColorTheme = (newTheme) => {
//     if (Object.values(THEMES).includes(newTheme)) {
//       setTheme(newTheme);
//     } else {
//       console.error(`Theme "${newTheme}" not found. Available themes: ${Object.values(THEMES).join(', ')}`);
//     }
//   };

//   // Get primary color based on theme and mode
//   const getPrimaryColor = (variant = 'main') => {
//     const mode = isDarkMode ? 'dark' : 'light';
//     return THEME_COLORS[theme][mode][variant] || THEME_COLORS[theme][mode].main;
//   };

//   // Get button background color
//   const getButtonBgColor = () => {
//     return getPrimaryColor('main');
//   };

//   // Get button hover background color
//   const getButtonHoverBgColor = () => {
//     return isDarkMode ? getPrimaryColor('light') : getPrimaryColor('dark');
//   };

//   // Get icon background color
//   const getIconBackgroundColor = () => {
//     return getPrimaryColor('main');
//   };

//   // Context value
//   const value = {
//     theme,
//     isDarkMode,
//     toggleDarkMode,
//     setColorTheme,
//     availableThemes: THEMES,
//     getPrimaryColor,
//     getButtonBgColor,
//     getButtonHoverBgColor,
//     getIconBackgroundColor
//   };

//   return (
//     <ThemeContext.Provider value={value}>
//       {children}
//     </ThemeContext.Provider>
//   );
// }

// // Hook for using theme
// export function useTheme() {
//   const context = useContext(ThemeContext);
//   if (context === undefined) {
//     throw new Error('useTheme must be used within a ThemeProvider');
//   }
//   return context;
// }

import React, { createContext, useContext, useState, useEffect } from 'react';

// Available themes
const THEMES = {
  DEFAULT: 'default',
  BLUE: 'blue',
  PURPLE: 'purple',
  GREEN: 'green',
  RED: 'red',
};

// Create theme context
const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  // Get saved theme from localStorage or use default
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || THEMES.DEFAULT;
  });

  // Get saved dark mode preference from localStorage or system preference
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved !== null) {
      return JSON.parse(saved);
    }
    return false;
  });

  // Apply theme class and save to localStorage when theme changes
  useEffect(() => {
    // Remove all theme classes
    document.documentElement.classList.remove('theme-blue', 'theme-purple', 'theme-green', 'theme-red');
    // Add theme class if not default
    if (theme !== THEMES.DEFAULT) {
      document.documentElement.classList.add(`theme-${theme}`);
    }
    // Save to localStorage
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Apply dark mode class and save to localStorage when dark mode changes
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    // Save to localStorage
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  // Toggle dark mode
  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  // Set specific theme
  const setColorTheme = (newTheme) => {
    if (Object.values(THEMES).includes(newTheme)) {
      setTheme(newTheme);
    } else {
      console.error(`Theme "${newTheme}" not found. Available themes: ${Object.values(THEMES).join(', ')}`);
    }
  };

  // Context value
  const value = {
    theme,
    isDarkMode,
    toggleDarkMode,
    setColorTheme,
    availableThemes: THEMES
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

// Hook for using theme
export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}