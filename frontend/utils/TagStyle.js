import { useTheme } from "../src/contexts/ThemeContext";

export const useTagStyles = () => {
    const { isDarkMode, theme } = useTheme();
    
    // This function returns appropriate tag styles based on the type
    const getTagStyles = (type) => {
      switch (type) {
        case 'success':
          return {
            base: "bg-success-light dark:bg-success-dark/40 border border-success",
            text: "text-success-dark dark:text-white font-medium"
          };
        case 'warning':
          return {
            base: "bg-warning-light dark:bg-warning-dark/40 border border-warning",
            text: "text-warning-dark dark:text-white font-medium"
          };
        case 'info':
          return {
            base: "bg-info-light dark:bg-info-dark/40 border border-info",
            text: "text-info-dark dark:text-white font-medium"
          };
        case 'error':
          return {
            base: "bg-error-light dark:bg-error-dark/40 border border-error",
            text: "text-error-dark dark:text-white font-medium"
          };
        default:
          return {
            base: "bg-neutral-100 dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-500",
            text: "text-neutral-800 dark:text-white font-medium"
          };
      }
    };
  
    // You can now easily use this in your components
    return { getTagStyles };
  };