// import React, { useState, useEffect } from "react";
// import { Outlet, NavLink, useLocation } from "react-router-dom";
// import {
//   Calendar,
//   Users,
//   LayoutGrid,
//   Star,
//   Settings,
//   Menu,
//   Search,
//   ChevronsLeft,
//   ChevronsRight,
//   Loader,
//   BarChart2,
//   Pencil,
//   Orbit,
//   RockingChair,
//   Shirt,
//   Armchair,
//   Moon,
//   Sun,
//   Palette,
//   ChevronDown
// } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import useEventDashboard from "../../../hooks/useEventDashboard";
// import { useTheme } from "../../../contexts/ThemeContext";

// // Theme Switcher Component
// const ThemeSwitcher = ({ position = "bottom-right", className = "" }) => {
//   const {
//     isDarkMode,
//     toggleDarkMode,
//     theme,
//     setColorTheme,
//     availableThemes
//   } = useTheme();
  
//   const [isOpen, setIsOpen] = useState(false);
//   const dropdownRef = React.useRef(null);

//   const positionClasses = {
//     "top-right": "top-4 right-4",
//     "top-left": "top-4 left-4",
//     "bottom-right": "bottom-20 md:bottom-4 right-4", // Adjusted for mobile nav
//     "bottom-left": "bottom-20 md:bottom-4 left-4", // Adjusted for mobile nav
//   };

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setIsOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, []);

//   const themeOptions = [
//     { id: availableThemes.DEFAULT, name: "Default", color: "#6b7280" }, // Default gray
//     { id: availableThemes.BLUE, name: "Blue", color: "#2563eb" },      // Blue
//     { id: availableThemes.PURPLE, name: "Purple", color: "#9333ea" },  // Purple
//     { id: availableThemes.GREEN, name: "Green", color: "#16a34a" },    // Green
//     { id: availableThemes.RED, name: "Red", color: "#dc2626" },        // Red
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
//               className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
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
//                         ${theme === option.id ? "bg-neutral-100 dark:bg-neutral-700" : ""}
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

// const EventManagementLayout = () => {
//   const { sidebarCollapsed = false, setSidebarCollapsed = () => {} } =
//     useEventDashboard() || {};

//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [isLoaded, setIsLoaded] = useState(false);

//   const location = useLocation();
//   const currentPath = location.pathname.split("/")[2] || ""; // Get the part after '/owambe/'

//   // Set loaded state after initial render to prevent initial animation flicker
//   useEffect(() => {
//     const timer = setTimeout(() => setIsLoaded(true), 50);
//     return () => clearTimeout(timer);
//   }, []);

//   // Function to get the title based on current path
//   const getTitle = () => {
//     switch (currentPath) {
//       case "":
//         return "Dashboard";
//       case "editor":
//         return "Editor";
//       case "guests":
//         return "Guest Management";
//       case "seating":
//         return "Seating Management";
//       case "attire":
//       case "aso-ebi":
//         return "Aso-ebi Management";
//       case "vips":
//         return "VIP Management";
//       case "analytics":
//         return "Analytics";
//       case "settings":
//         return "Settings";
//       default:
//         return "Dashboard";
//     }
//   };

//   const toggleSidebar = () => {
//     setSidebarCollapsed(!sidebarCollapsed);
//   };

//   const toggleMobileMenu = () => {
//     setMobileMenuOpen(!mobileMenuOpen);
//   };

//   // Custom render for navigation links
//   const getNavLinkClass = ({ isActive }) => {
//     if (isActive) {
//       return "flex items-center py-3 px-4 w-full bg-primary-50 dark:bg-neutral-200 text-primary-700 dark:text-primary-300 border-r-4 border-primary-700 dark:border-primary-500";
//     }

//     // Default non-active style
//     return "flex items-center py-3 px-4 w-full text-neutral-900 dark:text-white";
//   };

//   // Animation variants - optimized for smoothness
//   const sidebarVariants = {
//     expanded: {
//       width: "16rem", // w-64
//       transition: {
//         type: "spring",
//         stiffness: 300,
//         damping: 30,
//       },
//     },
//     collapsed: {
//       width: "5rem", // w-20
//       transition: {
//         type: "spring",
//         stiffness: 300,
//         damping: 30,
//       },
//     },
//   };

//   const navItemVariants = {
//     visible: {
//       opacity: 1,
//       x: 0,
//       transition: {
//         type: "spring",
//         stiffness: 500,
//         damping: 25,
//         duration: 0.2,
//       },
//     },
//     hidden: {
//       opacity: 0,
//       x: -10,
//       transition: {
//         duration: 0.1,
//       },
//     },
//   };

//   const mobileSidebarVariants = {
//     hidden: {
//       x: "-100%",
//       transition: {
//         type: "spring",
//         stiffness: 400,
//         damping: 40,
//       },
//     },
//     visible: {
//       x: 0,
//       transition: {
//         type: "spring",
//         stiffness: 400,
//         damping: 40,
//       },
//     },
//   };

//   const overlayVariants = {
//     hidden: { opacity: 0 },
//     visible: { opacity: 0.25 },
//   };

//   const pageTransitionVariants = {
//     initial: { opacity: 0 },
//     enter: {
//       opacity: 1,
//       transition: {
//         duration: 0.3,
//         ease: "easeInOut",
//       },
//     },
//     exit: {
//       opacity: 0,
//       transition: {
//         duration: 0.2,
//         ease: "easeInOut",
//       },
//     },
//   };

//   return (
//     <div className="flex h-screen bg-neutral-100 dark:bg-neutral-900">
//       {/* Sidebar - desktop */}
//       <motion.div
//         layout
//         className="hidden md:block bg-white dark:bg-neutral-50 shadow-md overflow-hidden z-20"
//         initial={false}
//         animate={sidebarCollapsed ? "collapsed" : "expanded"}
//         variants={sidebarVariants}
//       >
//         <div className="p-4 flex items-center justify-between">
//           <AnimatePresence mode="wait">
//             {!sidebarCollapsed && (
//               <motion.h1
//                 key="sidebar-title"
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 exit={{ opacity: 0 }}
//                 transition={{ duration: 0.2 }}
//                 className="text-xl font-bold text-primary-700 dark:text-primary-600 truncate"
//               >
//                 Owambe Pro
//               </motion.h1>
//             )}
//           </AnimatePresence>
//           <motion.button
//             onClick={toggleSidebar}
//             className="flex-shrink-0 p-1 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-200 text-neutral-700 dark:text-neutral-800"
//             whileTap={{ scale: 0.9 }}
//           >
//             {sidebarCollapsed ? (
//               <ChevronsRight size={20} />
//             ) : (
//               <ChevronsLeft size={20} />
//             )}
//           </motion.button>
//         </div>

//         <motion.ul className="mt-6 relative">
//           <li>
//             <NavLink
//               to="/owambe"
//               end
//               className={(navData) => getNavLinkClass(navData)}
//             >
//               <LayoutGrid size={20} className="flex-shrink-0" />
//               {!sidebarCollapsed && (
//                 <motion.span
//                   variants={navItemVariants}
//                   initial="hidden"
//                   animate="visible"
//                   exit="hidden"
//                   className="ml-3 truncate"
//                 >
//                   Dashboard
//                 </motion.span>
//               )}
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/owambe/editor"
//               className={(navData) => getNavLinkClass(navData)}
//             >
//               <Pencil size={20} className="flex-shrink-0" />
//               {!sidebarCollapsed && (
//                 <motion.span
//                   variants={navItemVariants}
//                   initial="hidden"
//                   animate="visible"
//                   exit="hidden"
//                   className="ml-3 truncate"
//                 >
//                   Editor
//                 </motion.span>
//               )}
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/owambe/guests"
//               className={(navData) => getNavLinkClass(navData)}
//             >
//               <Users size={20} className="flex-shrink-0" />
//               {!sidebarCollapsed && (
//                 <motion.span
//                   variants={navItemVariants}
//                   initial="hidden"
//                   animate="visible"
//                   exit="hidden"
//                   className="ml-3 truncate"
//                 >
//                   Guests
//                 </motion.span>
//               )}
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/owambe/seating"
//               className={(navData) => getNavLinkClass(navData)}
//             >
//               <Armchair size={20} className="flex-shrink-0" />
//               {!sidebarCollapsed && (
//                 <motion.span
//                   variants={navItemVariants}
//                   initial="hidden"
//                   animate="visible"
//                   exit="hidden"
//                   className="ml-3 truncate"
//                 >
//                   Seating
//                 </motion.span>
//               )}
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/owambe/floor-plan"
//               className={(navData) => getNavLinkClass(navData)}
//             >
//               <Orbit size={20} className="flex-shrink-0" />
//               {!sidebarCollapsed && (
//                 <motion.span
//                   variants={navItemVariants}
//                   initial="hidden"
//                   animate="visible"
//                   exit="hidden"
//                   className="ml-3 truncate"
//                 >
//                   Floor Plan
//                 </motion.span>
//               )}
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/owambe/attire"
//               className={(navData) => getNavLinkClass(navData)}
//             >
//               <Shirt size={20} className="flex-shrink-0" />
//               {!sidebarCollapsed && (
//                 <motion.span
//                   variants={navItemVariants}
//                   initial="hidden"
//                   animate="visible"
//                   exit="hidden"
//                   className="ml-3 truncate"
//                 >
//                   Aso-ebi
//                 </motion.span>
//               )}
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/owambe/vips"
//               className={(navData) => getNavLinkClass(navData)}
//             >
//               <Star size={20} className="flex-shrink-0" />
//               {!sidebarCollapsed && (
//                 <motion.span
//                   variants={navItemVariants}
//                   initial="hidden"
//                   animate="visible"
//                   exit="hidden"
//                   className="ml-3 truncate"
//                 >
//                   VIPs
//                 </motion.span>
//               )}
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/owambe/analytics"
//               className={(navData) => getNavLinkClass(navData)}
//             >
//               <BarChart2 size={20} className="flex-shrink-0" />
//               {!sidebarCollapsed && (
//                 <motion.span
//                   variants={navItemVariants}
//                   initial="hidden"
//                   animate="visible"
//                   exit="hidden"
//                   className="ml-3 truncate"
//                 >
//                   Analytics
//                 </motion.span>
//               )}
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/owambe/settings"
//               className={(navData) => getNavLinkClass(navData)}
//             >
//               <Settings size={20} className="flex-shrink-0" />
//               {!sidebarCollapsed && (
//                 <motion.span
//                   variants={navItemVariants}
//                   initial="hidden"
//                   animate="visible"
//                   exit="hidden"
//                   className="ml-3 truncate"
//                 >
//                   Settings
//                 </motion.span>
//               )}
//             </NavLink>
//           </li>
//         </motion.ul>
//       </motion.div>

//       {/* Mobile sidebar */}
//       <AnimatePresence>
//         {mobileMenuOpen && (
//           <>
//             {/* Overlay */}
//             <motion.div
//               className="fixed inset-0 bg-black z-30"
//               initial="hidden"
//               animate="visible"
//               exit="hidden"
//               variants={overlayVariants}
//               onClick={toggleMobileMenu}
//             ></motion.div>

//             {/* Sidebar */}
//             <motion.div
//               className="fixed inset-y-0 left-0 flex flex-col w-64 bg-white dark:bg-neutral-50 z-40"
//               initial="hidden"
//               animate="visible"
//               exit="hidden"
//               variants={mobileSidebarVariants}
//             >
//               <div className="p-4 flex items-center justify-between">
//                 <motion.h1
//                   className="text-xl font-bold text-primary-700 dark:text-primary-600"
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   transition={{ delay: 0.1 }}
//                 >
//                   Owambe Pro
//                 </motion.h1>
//                 <motion.button
//                   onClick={toggleMobileMenu}
//                   className="p-1 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-200 text-neutral-700 dark:text-neutral-800"
//                   whileTap={{ scale: 0.9 }}
//                 >
//                   <ChevronsLeft size={20} />
//                 </motion.button>
//               </div>

//               <div className="mt-6 flex-1 overflow-y-auto">
//                 <ul>
//                   {[
//                     {
//                       path: "/owambe",
//                       icon: <LayoutGrid size={20} />,
//                       label: "Dashboard",
//                       end: true,
//                     },
//                     {
//                       path: "/owambe/editor",
//                       icon: <Pencil size={20} />,
//                       label: "Editor",
//                     },
//                     {
//                       path: "/owambe/guests",
//                       icon: <Users size={20} />,
//                       label: "Guests",
//                     },
//                     {
//                       path: "/owambe/seating",
//                       icon: <RockingChair size={20} />,
//                       label: "Seating",
//                     },
//                     {
//                       path: "/owambe/floor-plan",
//                       icon: <Orbit size={20} />,
//                       label: "Floor Plan",
//                     },
//                     {
//                       path: "/owambe/attire",
//                       icon: <Shirt size={20} />,
//                       label: "Attires",
//                     },
//                     {
//                       path: "/owambe/vips",
//                       icon: <Star size={20} />,
//                       label: "VIPs",
//                     },
//                     {
//                       path: "/owambe/analytics",
//                       icon: <BarChart2 size={20} />,
//                       label: "Analytics",
//                     },
//                     {
//                       path: "/owambe/settings",
//                       icon: <Settings size={20} />,
//                       label: "Settings",
//                     },
//                   ].map((item, index) => (
//                     <motion.li
//                       key={item.path}
//                       initial={{ opacity: 0, x: -20 }}
//                       animate={{ opacity: 1, x: 0 }}
//                       transition={{
//                         delay: 0.1 + index * 0.03,
//                         type: "spring",
//                         stiffness: 300,
//                         damping: 30,
//                       }}
//                     >
//                       <NavLink
//                         to={item.path}
//                         end={item.end}
//                         onClick={toggleMobileMenu}
//                         className={(navData) => getNavLinkClass(navData)}
//                       >
//                         <span className="flex-shrink-0">{item.icon}</span>
//                         <span className="ml-3">{item.label}</span>
//                       </NavLink>
//                     </motion.li>
//                   ))}
//                 </ul>
//               </div>
//             </motion.div>
//           </>
//         )}
//       </AnimatePresence>

//       {/* Main content */}
//       <motion.div
//         className="flex-1 overflow-hidden flex flex-col"
//         layout
//         transition={{
//           layout: { type: "spring", stiffness: 300, damping: 30 },
//         }}
//       >
//         {/* Header */}
//         <header className="bg-white dark:bg-neutral-50 shadow z-10">
//           <div className="flex justify-between items-center px-4 md:px-6 py-4">
//             <div className="flex items-center">
//               <motion.button
//                 onClick={toggleMobileMenu}
//                 className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-200 text-neutral-700 dark:text-neutral-800 mr-2 md:hidden"
//                 whileTap={{ scale: 0.9 }}
//               >
//                 <Menu size={20} />
//               </motion.button>
//               <AnimatePresence mode="wait">
//                 <motion.h2
//                   key={getTitle()}
//                   initial={{ opacity: 0, y: -10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: 10 }}
//                   transition={{
//                     type: "spring",
//                     stiffness: 500,
//                     damping: 30,
//                   }}
//                   className="text-xl font-bold text-neutral-900 dark:text-neutral-900"
//                 >
//                   {getTitle()}
//                 </motion.h2>
//               </AnimatePresence>
//             </div>
//             <div className="flex items-center space-x-4">
//               <motion.button
//                 className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-200 text-neutral-700 dark:text-neutral-800"
//                 whileTap={{ scale: 0.9 }}
//               >
//                 <Search size={20} />
//               </motion.button>
//               <motion.div
//                 className="w-8 h-8 bg-neutral-200 dark:bg-neutral-300 rounded-full cursor-pointer"
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//               ></motion.div>
//             </div>
//           </div>
//         </header>

//         {/* Page content */}
//         <main className="flex-1 overflow-y-auto bg-neutral-100 dark:bg-neutral-100 relative">
//           <AnimatePresence mode="wait">
//             <motion.div
//               key={location.pathname}
//               className="p-4 md:p-6 pb-16 md:pb-6"
//               variants={pageTransitionVariants}
//               initial="initial"
//               animate="enter"
//               exit="exit"
//             >
//               <Outlet />
//             </motion.div>
//           </AnimatePresence>
//         </main>

//         {/* Mobile bottom navigation */}
//         <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-neutral-50 border-t border-neutral-100 dark:border-neutral-200 flex justify-around py-2 z-10 md:hidden">
//           {[
//             {
//               path: "/owambe",
//               icon: <LayoutGrid size={20} />,
//               label: "Dashboard",
//               end: true,
//             },
//             {
//               path: "/owambe/guests",
//               icon: <Users size={20} />,
//               label: "Guests",
//             },
//             { path: "/owambe/vips", icon: <Star size={20} />, label: "VIPs" },
//             {
//               path: "/owambe/settings",
//               icon: <Settings size={20} />,
//               label: "Settings",
//             },
//           ].map((item) => (
//             <NavLink
//               key={item.path}
//               to={item.path}
//               end={item.end}
//               className={({ isActive }) =>
//                 `flex flex-col items-center ${
//                   isActive
//                     ? "text-primary-700 dark:text-primary-300"
//                     : "text-neutral-700 dark:text-neutral-800"
//                 }`
//               }
//             >
//               <motion.div
//                 className="flex flex-col items-center"
//                 whileHover={{ y: -2 }}
//                 whileTap={{ scale: 0.9 }}
//               >
//                 {item.icon}
//                 <span className="text-xs mt-1">{item.label}</span>
//               </motion.div>
//             </NavLink>
//           ))}
//         </nav>
//       </motion.div>

//       {/* Theme Switcher Component - Positioned higher on mobile */}
//       <ThemeSwitcher position="bottom-right" />
//     </div>
//   );
// };

// export default EventManagementLayout;

import React, { useState, useEffect, useRef } from "react";
import { Outlet, NavLink, useLocation } from "react-router-dom";
import {
  Calendar,
  Users,
  LayoutGrid,
  Star,
  Settings,
  Menu,
  Search,
  ChevronsLeft,
  ChevronsRight,
  Loader,
  BarChart2,
  Pencil,
  Orbit,
  RockingChair,
  Shirt,
  Armchair,
  Moon,
  Sun,
  Palette,
  ChevronDown,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import useEventDashboard from "../../../hooks/useEventDashboard";
import { useTheme } from "../../../contexts/ThemeContext";

const EventManagementLayout = () => {
  const { sidebarCollapsed = false, setSidebarCollapsed = () => {} } =
    useEventDashboard() || {};

  const {
    isDarkMode,
    toggleDarkMode,
    theme,
    setColorTheme,
    availableThemes
  } = useTheme();
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  
  const location = useLocation();
  const currentPath = location.pathname.split("/")[2] || ""; // Get the part after '/owambe/'
  const themeMenuRef = useRef(null);

  // Set loaded state after initial render to prevent initial animation flicker
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 50);
    return () => clearTimeout(timer);
  }, []);

  // Close theme menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(event.target)) {
        setThemeMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [themeMenuRef]);

  // Function to get the title based on current path
  const getTitle = () => {
    switch (currentPath) {
      case "":
        return "Dashboard";
      case "editor":
        return "Editor";
      case "guests":
        return "Guest Management";
      case "seating":
        return "Seating Management";
      case "attire":
      case "aso-ebi":
        return "Aso-ebi Management";
      case "vips":
        return "VIP Management";
      case "analytics":
        return "Analytics";
      case "settings":
        return "Settings";
      default:
        return "Dashboard";
    }
  };

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const toggleThemeMenu = () => {
    setThemeMenuOpen(!themeMenuOpen);
  };

  // Theme options
  const themeOptions = [
    { id: availableThemes.DEFAULT, name: "Default", color: "#6b7280" }, // Default gray
    { id: availableThemes.BLUE, name: "Blue", color: "#2563eb" },      // Blue
    { id: availableThemes.PURPLE, name: "Purple", color: "#9333ea" },  // Purple
    { id: availableThemes.GREEN, name: "Green", color: "#16a34a" },    // Green
    { id: availableThemes.RED, name: "Red", color: "#dc2626" },        // Red
  ];

  // Function to safely change theme
  const handleThemeChange = (newTheme) => {
    console.log("Changing theme to:", newTheme);
    // Use setTimeout to ensure the state change happens after the current render cycle
    setTimeout(() => {
      setColorTheme(newTheme);
    }, 0);
    setThemeMenuOpen(false);
  };

  // Custom render for navigation links
  const getNavLinkClass = ({ isActive }) => {
    if (isActive) {
      return "flex items-center py-3 px-4 w-full bg-primary-50 dark:bg-neutral-200 text-primary-700 dark:text-primary-300 border-r-4 border-primary-700 dark:border-primary-500";
    }

    // Default non-active style
    return "flex items-center py-3 px-4 w-full text-neutral-900 dark:text-white";
  };

  // Animation variants - optimized for smoothness
  const sidebarVariants = {
    expanded: {
      width: "16rem", // w-64
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
      },
    },
    collapsed: {
      width: "5rem", // w-20
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
      },
    },
  };

  const navItemVariants = {
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 500,
        damping: 25,
        duration: 0.2,
      },
    },
    hidden: {
      opacity: 0,
      x: -10,
      transition: {
        duration: 0.1,
      },
    },
  };

  const mobileSidebarVariants = {
    hidden: {
      x: "-100%",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 40,
      },
    },
    visible: {
      x: 0,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 40,
      },
    },
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 0.25 },
  };

  const pageTransitionVariants = {
    initial: { opacity: 0 },
    enter: {
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
    exit: {
      opacity: 0,
      transition: {
        duration: 0.2,
        ease: "easeInOut",
      },
    },
  };

  // Theme controls component to maintain consistency
  const ThemeControls = ({ isMobile = false, collapsed = false }) => (
    <div className="mt-auto px-4 mb-6" ref={themeMenuRef}>
      <div className="relative">
        {/* Theme selection dropdown - visible only when sidebar is expanded */}
        {(!collapsed || isMobile) && (
          <div className="mb-2">
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={`flex items-center justify-between w-full p-2 rounded-lg text-sm
                ${
                  themeMenuOpen
                    ? "bg-primary-50 dark:bg-neutral-200 text-primary-700 dark:text-primary-300"
                    : "hover:bg-neutral-100 dark:hover:bg-neutral-200 text-neutral-700 dark:text-neutral-800"
                }`}
              onClick={toggleThemeMenu}
            >
              <div className="flex items-center">
                <Palette size={18} className="mr-2" />
                <span>Theme</span>
              </div>
              <ChevronDown
                size={16}
                className={`transition-transform ${
                  themeMenuOpen ? "rotate-180" : ""
                }`}
              />
            </motion.button>

            <AnimatePresence>
              {themeMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0, y: -10, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="mt-1 py-1 bg-white dark:bg-neutral-800 rounded-md shadow-md"
                >
                  {themeOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => handleThemeChange(option.id)}
                      className={`
                        flex items-center w-full px-3 py-2 text-sm
                        ${theme === option.id ? "bg-neutral-100 dark:bg-neutral-700" : ""}
                        hover:bg-neutral-100 dark:hover:bg-neutral-200 transition-colors
                        text-neutral-700 dark:text-neutral-900
                      `}
                    >
                      <span
                        className="inline-block w-3 h-3 mr-2 rounded-full"
                        style={{ backgroundColor: option.color }}
                      />
                      <span>{option.name}</span>
                      {theme === option.id && (
                        <span className="ml-auto text-primary-600 dark:text-primary-400">✓</span>
                      )}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Dark mode toggle - always visible */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={toggleDarkMode}
          className={`flex items-center py-2 px-3 rounded-lg transition-colors w-full
            ${
              collapsed && !isMobile
                ? "justify-center"
                : "justify-between"
            }
            hover:bg-neutral-100 dark:hover:bg-neutral-200
            text-neutral-700 dark:text-neutral-800
          `}
          aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
        >
          {isDarkMode ? (
            <>
              <Sun size={18} className="flex-shrink-0" />
              {(!collapsed || isMobile) && (
                <motion.span
                  initial={isMobile ? null : { opacity: 0 }}
                  animate={isMobile ? null : { opacity: 1 }}
                  exit={isMobile ? null : { opacity: 0 }}
                  className="text-sm ml-2 flex-grow text-left"
                >
                  Light Mode
                </motion.span>
              )}
            </>
          ) : (
            <>
              <Moon size={18} className="flex-shrink-0" />
              {(!collapsed || isMobile) && (
                <motion.span
                  initial={isMobile ? null : { opacity: 0 }}
                  animate={isMobile ? null : { opacity: 1 }}
                  exit={isMobile ? null : { opacity: 0 }}
                  className="text-sm ml-2 flex-grow text-left"
                >
                  Dark Mode
                </motion.span>
              )}
            </>
          )}
        </motion.button>
      </div>
    </div>
  );

  // Common sidebar content to reuse in desktop and mobile
  const SidebarContent = ({ isMobile = false }) => (
    <>
      <div className="p-4 flex items-center justify-between">
        <AnimatePresence mode="wait">
          {(!sidebarCollapsed || isMobile) && (
            <motion.h1
              key="sidebar-title"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="text-xl font-bold text-primary-700 dark:text-primary-600 truncate"
            >
              Owambe Pro
            </motion.h1>
          )}
        </AnimatePresence>
        <motion.button
          onClick={isMobile ? toggleMobileMenu : toggleSidebar}
          className="flex-shrink-0 p-1 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-200 text-neutral-700 dark:text-neutral-800"
          whileTap={{ scale: 0.9 }}
        >
          {sidebarCollapsed && !isMobile ? (
            <ChevronsRight size={20} />
          ) : (
            <ChevronsLeft size={20} />
          )}
        </motion.button>
      </div>

      <ul className="mt-6 flex-1">
        {[
          {
            path: "/owambe",
            icon: <LayoutGrid size={20} />,
            label: "Dashboard",
            end: true,
          },
          {
            path: "/owambe/editor",
            icon: <Pencil size={20} />,
            label: "Editor",
          },
          {
            path: "/owambe/guests",
            icon: <Users size={20} />,
            label: "Guests",
          },
          {
            path: "/owambe/seating",
            icon: isMobile ? <RockingChair size={20} /> : <Armchair size={20} />,
            label: "Seating",
          },
          {
            path: "/owambe/floor-plan",
            icon: <Orbit size={20} />,
            label: "Floor Plan",
          },
          {
            path: "/owambe/attire",
            icon: <Shirt size={20} />,
            label: isMobile ? "Attires" : "Aso-ebi",
          },
          {
            path: "/owambe/vips",
            icon: <Star size={20} />,
            label: "VIPs",
          },
          {
            path: "/owambe/analytics",
            icon: <BarChart2 size={20} />,
            label: "Analytics",
          },
          {
            path: "/owambe/settings",
            icon: <Settings size={20} />,
            label: "Settings",
          },
        ].map((item, index) => (
          <motion.li
            key={item.path}
            initial={isMobile ? { opacity: 0, x: -20 } : false}
            animate={isMobile ? { opacity: 1, x: 0 } : undefined}
            transition={
              isMobile
                ? {
                    delay: 0.1 + index * 0.03,
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }
                : undefined
            }
          >
            <NavLink
              to={item.path}
              end={item.end}
              onClick={isMobile ? toggleMobileMenu : undefined}
              className={(navData) => getNavLinkClass(navData)}
            >
              <span className="flex-shrink-0">{item.icon}</span>
              {(!sidebarCollapsed || isMobile) && (
                <motion.span
                  variants={isMobile ? null : navItemVariants}
                  initial={isMobile ? null : "hidden"}
                  animate={isMobile ? null : "visible"}
                  exit={isMobile ? null : "hidden"}
                  className="ml-3 truncate"
                >
                  {item.label}
                </motion.span>
              )}
            </NavLink>
          </motion.li>
        ))}
      </ul>

      {/* Theme controls */}
      <ThemeControls isMobile={isMobile} collapsed={sidebarCollapsed} />
    </>
  );

  return (
    <div className="flex h-screen bg-neutral-100 dark:bg-neutral-900">
      {/* Sidebar - desktop */}
      <motion.div
        layout
        className="hidden md:flex md:flex-col bg-white dark:bg-neutral-50 shadow-md overflow-hidden z-20"
        initial={false}
        animate={sidebarCollapsed ? "collapsed" : "expanded"}
        variants={sidebarVariants}
      >
        <SidebarContent />
      </motion.div>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Overlay */}
            <motion.div
              className="fixed inset-0 bg-black z-30"
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={overlayVariants}
              onClick={toggleMobileMenu}
            ></motion.div>

            {/* Sidebar */}
            <motion.div
              className="fixed inset-y-0 left-0 flex flex-col w-64 bg-white dark:bg-neutral-50 z-40"
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={mobileSidebarVariants}
            >
              <SidebarContent isMobile={true} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main content */}
      <motion.div
        className="flex-1 overflow-hidden flex flex-col"
        layout
        transition={{
          layout: { type: "spring", stiffness: 300, damping: 30 },
        }}
      >
        {/* Header */}
        <header className="bg-white dark:bg-neutral-50 shadow z-10">
          <div className="flex justify-between items-center px-4 md:px-6 py-4">
            <div className="flex items-center">
              <motion.button
                onClick={toggleMobileMenu}
                className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-200 text-neutral-700 dark:text-neutral-800 mr-2 md:hidden"
                whileTap={{ scale: 0.9 }}
              >
                <Menu size={20} />
              </motion.button>
              <AnimatePresence mode="wait">
                <motion.h2
                  key={getTitle()}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{
                    type: "spring",
                    stiffness: 500,
                    damping: 30,
                  }}
                  className="text-xl font-bold text-neutral-900 dark:text-neutral-900"
                >
                  {getTitle()}
                </motion.h2>
              </AnimatePresence>
            </div>
            <div className="flex items-center space-x-4">
              <motion.button
                className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-200 text-neutral-700 dark:text-neutral-800"
                whileTap={{ scale: 0.9 }}
              >
                <Search size={20} />
              </motion.button>
              <motion.div
                className="w-8 h-8 bg-neutral-200 dark:bg-neutral-300 rounded-full cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              ></motion.div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto bg-neutral-100 dark:bg-neutral-100 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              className="p-4 md:p-6 pb-16 md:pb-6"
              variants={pageTransitionVariants}
              initial="initial"
              animate="enter"
              exit="exit"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Mobile bottom navigation */}
        <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-neutral-50 border-t border-neutral-100 dark:border-neutral-200 flex justify-around py-2 z-10 md:hidden">
          {[
            {
              path: "/owambe",
              icon: <LayoutGrid size={20} />,
              label: "Dashboard",
              end: true,
            },
            {
              path: "/owambe/guests",
              icon: <Users size={20} />,
              label: "Guests",
            },
            { path: "/owambe/vips", icon: <Star size={20} />, label: "VIPs" },
            {
              path: "/owambe/settings",
              icon: <Settings size={20} />,
              label: "Settings",
            },
          ].map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `flex flex-col items-center ${
                  isActive
                    ? "text-primary-700 dark:text-primary-300"
                    : "text-neutral-700 dark:text-neutral-800"
                }`
              }
            >
              <motion.div
                className="flex flex-col items-center"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.9 }}
              >
                {item.icon}
                <span className="text-xs mt-1">{item.label}</span>
              </motion.div>
            </NavLink>
          ))}
        </nav>
      </motion.div>
    </div>
  );
};

export default EventManagementLayout;