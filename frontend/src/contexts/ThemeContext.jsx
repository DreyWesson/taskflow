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
    // Use system preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Apply theme class and save to localStorage when theme changes
  useEffect(() => {
    // First remove all theme classes
    document.documentElement.classList.remove(
      'theme-blue', 
      'theme-purple', 
      'theme-green', 
      'theme-red'
    );
    
    // Add theme class if not default
    if (theme !== THEMES.DEFAULT) {
      document.documentElement.classList.add(`theme-${theme}`);
      console.log(`Added theme class: theme-${theme}`);
    }
    
    // Save to localStorage
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Apply dark mode class and save to localStorage when dark mode changes
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      console.log('Added dark mode class');
    } else {
      document.documentElement.classList.remove('dark');
      console.log('Removed dark mode class');
    }
    
    // Save to localStorage
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  // Listen for system theme preference changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const handleChange = (e) => {
      // Only update if user hasn't manually set a preference
      if (localStorage.getItem('darkMode') === null) {
        setIsDarkMode(e.matches);
      }
    };
    
    // Add event listener
    mediaQuery.addEventListener('change', handleChange);
    
    // Clean up
    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  // Toggle dark mode
  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  // Set specific theme
  const setColorTheme = (newTheme) => {
    console.log("Setting theme to:", newTheme);
    console.log("HTML classes before:", document.documentElement.classList);
    
    if (Object.values(THEMES).includes(newTheme)) {
      setTheme(newTheme);
    } else {
      console.error(`Theme "${newTheme}" not found. Available themes: ${Object.values(THEMES).join(', ')}`);
    }
    
    // Log after the update
    setTimeout(() => {
      console.log("HTML classes after:", document.documentElement.classList);
    }, 100);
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