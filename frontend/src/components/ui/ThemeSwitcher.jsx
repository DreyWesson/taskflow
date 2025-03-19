// import React, { useState, useRef, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Moon, Sun, Palette, ChevronDown } from 'lucide-react';
// import { useTheme } from '../../contexts/ThemeContext';

// const ThemeSwitcher = ({ position = 'bottom-right', className = '' }) => {
//   const { 
//     isDarkMode, 
//     toggleDarkMode, 
//     theme, 
//     setColorTheme, 
//     availableThemes,
//     getPrimaryColor 
//   } = useTheme();
  
//   const [isOpen, setIsOpen] = useState(false);
//   const dropdownRef = useRef(null);

//   // Position classes
//   const positionClasses = {
//     'top-right': 'top-4 right-4',
//     'top-left': 'top-4 left-4',
//     'bottom-right': 'bottom-4 right-4',
//     'bottom-left': 'bottom-4 left-4',
//   };

//   // Handle click outside to close dropdown
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setIsOpen(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, []);

//   // Theme options with colors
//   const themeOptions = [
//     { id: availableThemes.DEFAULT, name: 'Default', color: '#6b7280' }, // Default gray
//     { id: availableThemes.BLUE, name: 'Blue', color: '#2563eb' },      // Blue
//     { id: availableThemes.PURPLE, name: 'Purple', color: '#9333ea' },  // Purple
//     { id: availableThemes.GREEN, name: 'Green', color: '#16a34a' },    // Green
//     { id: availableThemes.RED, name: 'Red', color: '#dc2626' },        // Red
//   ];

//   return (
//     <div 
//       className={`fixed z-40 ${positionClasses[position]} ${className}`}
//       ref={dropdownRef}
//     >
//       <div className="flex flex-col items-end">
//         {/* Toggle Dark Mode Button */}
//         <motion.button
//           whileHover={{ scale: 1.05 }}
//           whileTap={{ scale: 0.95 }}
//           onClick={toggleDarkMode}
//           className="p-2 bg-white dark:bg-neutral-800 rounded-full shadow-md mb-2 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
//           aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
//         >
//           {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
//         </motion.button>

//         {/* Theme Selector */}
//         <div className="relative">
//           <motion.button
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             onClick={() => setIsOpen(!isOpen)}
//             className="flex items-center gap-2 p-2 bg-white dark:bg-neutral-800 rounded-full shadow-md text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
//             aria-expanded={isOpen}
//             aria-haspopup="true"
//           >
//             <Palette size={20} />
//             <ChevronDown 
//               size={16} 
//               className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} 
//             />
//           </motion.button>

//           <AnimatePresence>
//             {isOpen && (
//               <motion.div
//                 initial={{ opacity: 0, y: 10, scale: 0.95 }}
//                 animate={{ opacity: 1, y: 0, scale: 1 }}
//                 exit={{ opacity: 0, y: 10, scale: 0.95 }}
//                 transition={{ duration: 0.2 }}
//                 className="absolute bottom-full mb-2 right-0 w-48 p-2 bg-white dark:bg-neutral-800 rounded-md shadow-lg"
//               >
//                 <div className="py-1 text-sm text-neutral-700 dark:text-neutral-200">
//                   <h3 className="px-3 py-2 font-medium text-neutral-500 dark:text-neutral-400">
//                     Select Theme
//                   </h3>
                  
//                   {themeOptions.map((option) => (
//                     <button
//                       key={option.id}
//                       onClick={() => {
//                         setColorTheme(option.id);
//                         setIsOpen(false);
//                       }}
//                       className={`
//                         flex items-center w-full px-3 py-2 rounded-md
//                         ${theme === option.id ? 'bg-neutral-100 dark:bg-neutral-700' : ''}
//                         hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors
//                       `}
//                     >
//                       <span 
//                         className="inline-block w-4 h-4 mr-2 rounded-full" 
//                         style={{ backgroundColor: option.color }}
//                       />
//                       <span>{option.name}</span>
//                       {theme === option.id && (
//                         <span className="ml-auto text-primary-600 dark:text-primary-400">✓</span>
//                       )}
//                     </button>
//                   ))}
//                 </div>
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ThemeSwitcher;
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Palette, ChevronDown } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

const ThemeSwitcher = ({ position = 'bottom-right', className = '' }) => {
  const { 
    isDarkMode, 
    toggleDarkMode, 
    theme, 
    setColorTheme, 
    availableThemes 
  } = useTheme();
  
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Position classes
  const positionClasses = {
    'top-right': 'top-4 right-4',
    'top-left': 'top-4 left-4',
    'bottom-right': 'bottom-4 right-4',
    'bottom-left': 'bottom-4 left-4',
  };

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Theme options with colors
  const themeOptions = [
    { id: availableThemes.DEFAULT, name: 'Default', color: '#6b7280' }, // Default gray
    { id: availableThemes.BLUE, name: 'Blue', color: '#2563eb' },      // Blue
    { id: availableThemes.PURPLE, name: 'Purple', color: '#9333ea' },  // Purple
    { id: availableThemes.GREEN, name: 'Green', color: '#16a34a' },    // Green
    { id: availableThemes.RED, name: 'Red', color: '#dc2626' },        // Red
  ];

  return (
    <div 
      className={`fixed z-40 ${positionClasses[position]} ${className}`}
      ref={dropdownRef}
    >
      <div className="flex flex-col items-end">
        {/* Toggle Dark Mode Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleDarkMode}
          className="p-2 bg-white dark:bg-neutral-800 rounded-full shadow-md mb-2 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
          aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </motion.button>

        {/* Theme Selector */}
        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 p-2 bg-white dark:bg-neutral-800 rounded-full shadow-md text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
            aria-expanded={isOpen}
            aria-haspopup="true"
          >
            <Palette size={20} />
            <ChevronDown 
              size={16} 
              className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} 
            />
          </motion.button>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute bottom-full mb-2 right-0 w-48 p-2 bg-white dark:bg-neutral-800 rounded-md shadow-lg"
              >
                <div className="py-1 text-sm text-neutral-700 dark:text-neutral-200">
                  <h3 className="px-3 py-2 font-medium text-neutral-500 dark:text-neutral-400">
                    Select Theme
                  </h3>
                  
                  {themeOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => {
                        setColorTheme(option.id);
                        setIsOpen(false);
                      }}
                      className={`
                        flex items-center w-full px-3 py-2 rounded-md
                        ${theme === option.id ? 'bg-neutral-100 dark:bg-neutral-700' : ''}
                        hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors
                      `}
                    >
                      <span 
                        className="inline-block w-4 h-4 mr-2 rounded-full" 
                        style={{ backgroundColor: option.color }}
                      />
                      <span>{option.name}</span>
                      {theme === option.id && (
                        <span className="ml-auto text-primary-600 dark:text-primary-400">✓</span>
                      )}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default ThemeSwitcher;