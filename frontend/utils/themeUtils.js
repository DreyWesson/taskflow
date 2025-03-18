import { THEMES } from "../src/styles/tokens";

/**
 * Applies a theme to the document by setting CSS variables
 * @param {string} themeName - The name of the theme to apply
 */
export const applyTheme = (themeName) => {
  if (!THEMES[themeName]) {
    console.warn(`Theme "${themeName}" not found, using default`);
    themeName = 'default';
  }
  
  const theme = THEMES[themeName];
  const root = document.documentElement;
  
  // Apply each color in the theme
  Object.entries(theme).forEach(([colorType, shades]) => {
    Object.entries(shades).forEach(([shade, value]) => {
      root.style.setProperty(`--color-${colorType}-${shade}`, value);
    });
  });
  
  // Store the current theme name
  localStorage.setItem('app-theme-name', themeName);
};

/**
 * Toggles between light and dark mode
 * @param {string} currentMode - Current mode ('light' or 'dark')
 * @returns {string} New mode
 */
export const toggleDarkMode = (currentMode) => {
  const newMode = currentMode === 'light' ? 'dark' : 'light';
  const root = document.documentElement;
  
  root.classList.remove(currentMode);
  root.classList.add(newMode);
  localStorage.setItem('app-theme-mode', newMode);
  
  return newMode;
};

/**
 * Initializes theme from localStorage or defaults
 */
export const initializeTheme = () => {
  if (typeof window === 'undefined') return;
  
  // Load saved theme or use default
  const savedThemeName = localStorage.getItem('app-theme-name') || 'default';
  applyTheme(savedThemeName);
  
  // Load saved mode or use system preference
  const savedMode = localStorage.getItem('app-theme-mode');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialMode = savedMode || (prefersDark ? 'dark' : 'light');
  
  const root = document.documentElement;
  root.classList.add(initialMode);
  localStorage.setItem('app-theme-mode', initialMode);
  
  return {
    themeName: savedThemeName,
    mode: initialMode
  };
};