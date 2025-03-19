// // src/contexts/ThemeContext.jsx
// import React, { createContext, useContext, useState, useEffect } from 'react';

// // Available themes
// const THEMES = {
//   DEFAULT: 'default',
//   BLUE: 'blue',
//   PURPLE: 'purple',
//   GREEN: 'green',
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
//     return window.matchMedia('(prefers-color-scheme: dark)').matches;
//   });
  
//   // Apply theme class and save to localStorage when theme changes
//   useEffect(() => {
//     // Remove all theme classes
//     document.documentElement.classList.remove('theme-blue', 'theme-purple', 'theme-green');
//     console.log("THEME: ", theme);
    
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
  
//   // Context value
//   const value = {
//     theme,
//     isDarkMode,
//     toggleDarkMode,
//     setColorTheme,
//     availableThemes: THEMES,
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
    return false; // window.matchMedia('(prefers-color-scheme: dark)').matches;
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
    availableThemes: THEMES,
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