import React, { createContext, useContext, useState, useEffect } from "react";

const THEMES = {
  DEFAULT: "default",
  BLUE: "blue",
  PURPLE: "purple",
  GREEN: "green",
  RED: "red",
};

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || THEMES.DEFAULT;
  });

  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    if (saved !== null) {
      return JSON.parse(saved);
    }
    return false;
  });

  useEffect(() => {
    document.documentElement.classList.remove(
      "theme-blue",
      "theme-purple",
      "theme-green",
      "theme-red"
    );
    if (theme !== THEMES.DEFAULT) {
      document.documentElement.classList.add(`theme-${theme}`);
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    isDarkMode
      ? document.documentElement.classList.add("dark")
      : document.documentElement.classList.remove("dark");

    localStorage.setItem("darkMode", JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  const setColorTheme = (newTheme) => {
    if (Object.values(THEMES).includes(newTheme)) {
      setTheme(newTheme);
    } else {
      console.error(
        `Theme "${newTheme}" not found. Available themes: ${Object.values(
          THEMES
        ).join(", ")}`
      );
    }
  };

  const value = {
    theme,
    isDarkMode,
    toggleDarkMode,
    setColorTheme,
    availableThemes: THEMES,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
