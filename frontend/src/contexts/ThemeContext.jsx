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

  // Get primary color based on theme and mode
  const getPrimaryColor = (variant = 'main') => {
    if (isDarkMode) {
      // Dark mode colors for different themes
      switch (variant) {
        case 'light': {
          switch (theme) {
            case THEMES.BLUE: return '#3b82f6'; // Blue theme - primary-500
            case THEMES.PURPLE: return '#a855f7'; // Purple theme - primary-500
            case THEMES.GREEN: return '#22c55e'; // Green theme - primary-500
            case THEMES.RED: return '#ef4444'; // Red theme - primary-500
            default: return '#6b7280'; // Default theme - primary-500
          }
        }
        case 'main': {
          switch (theme) {
            case THEMES.BLUE: return '#2563eb'; // Blue theme - primary-600
            case THEMES.PURPLE: return '#9333ea'; // Purple theme - primary-600
            case THEMES.GREEN: return '#16a34a'; // Green theme - primary-600
            case THEMES.RED: return '#dc2626'; // Red theme - primary-600
            default: return '#4b5563'; // Default theme - primary-600
          }
        }
        case 'dark': {
          switch (theme) {
            case THEMES.BLUE: return '#1d4ed8'; // Blue theme - primary-700
            case THEMES.PURPLE: return '#7e22ce'; // Purple theme - primary-700
            case THEMES.GREEN: return '#15803d'; // Green theme - primary-700
            case THEMES.RED: return '#b91c1c'; // Red theme - primary-700
            default: return '#374151'; // Default theme - primary-700
          }
        }
        default: {
          switch (theme) {
            case THEMES.BLUE: return '#2563eb'; // Blue theme - primary-600
            case THEMES.PURPLE: return '#9333ea'; // Purple theme - primary-600
            case THEMES.GREEN: return '#16a34a'; // Green theme - primary-600
            case THEMES.RED: return '#dc2626'; // Red theme - primary-600
            default: return '#4b5563'; // Default theme - primary-600
          }
        }
      }
    } else {
      // Light mode colors for different themes
      switch (variant) {
        case 'light': {
          switch (theme) {
            case THEMES.BLUE: return '#60a5fa'; // Blue theme - primary-400
            case THEMES.PURPLE: return '#c084fc'; // Purple theme - primary-400
            case THEMES.GREEN: return '#4ade80'; // Green theme - primary-400
            case THEMES.RED: return '#f87171'; // Red theme - primary-400
            default: return '#9ca3af'; // Default theme - primary-400
          }
        }
        case 'main': {
          switch (theme) {
            case THEMES.BLUE: return '#1e40af'; // Blue theme - primary-800
            case THEMES.PURPLE: return '#6b21a8'; // Purple theme - primary-800
            case THEMES.GREEN: return '#166534'; // Green theme - primary-800
            case THEMES.RED: return '#991b1b'; // Red theme - primary-800
            default: return '#1f2937'; // Default theme - primary-800
          }
        }
        case 'dark': {
          switch (theme) {
            case THEMES.BLUE: return '#1e3a8a'; // Blue theme - primary-900
            case THEMES.PURPLE: return '#581c87'; // Purple theme - primary-900
            case THEMES.GREEN: return '#14532d'; // Green theme - primary-900
            case THEMES.RED: return '#7f1d1d'; // Red theme - primary-900
            default: return '#111827'; // Default theme - primary-900
          }
        }
        default: {
          switch (theme) {
            case THEMES.BLUE: return '#1e40af'; // Blue theme - primary-800
            case THEMES.PURPLE: return '#6b21a8'; // Purple theme - primary-800
            case THEMES.GREEN: return '#166534'; // Green theme - primary-800
            case THEMES.RED: return '#991b1b'; // Red theme - primary-800
            default: return '#1f2937'; // Default theme - primary-800
          }
        }
      }
    }
  };

  // Get button background color
  const getButtonBgColor = () => {
    return getPrimaryColor('main');
  };

  // Get button hover background color
  const getButtonHoverBgColor = () => {
    return isDarkMode ? getPrimaryColor('light') : getPrimaryColor('dark');
  };

  // Get icon background color
  const getIconBackgroundColor = () => {
    return getPrimaryColor('main');
  };

  // Context value
  const value = {
    theme,
    isDarkMode,
    toggleDarkMode,
    setColorTheme,
    availableThemes: THEMES,
    getPrimaryColor,
    getButtonBgColor,
    getButtonHoverBgColor,
    getIconBackgroundColor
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