// // import React, { useState } from 'react';
// // import { Outlet, NavLink, useLocation } from 'react-router-dom';
// // import { 
// //   Calendar, 
// //   Users, 
// //   LayoutGrid, 
// //   Star, 
// //   Settings, 
// //   Menu, 
// //   Search, 
// //   ChevronsLeft, 
// //   ChevronsRight, 
// //   Loader, 
// //   BarChart2, 
// //   Pencil 
// // } from 'lucide-react';
// // import useEventDashboard from '../../../hooks/useEventDashboard';

// // const EventManagementLayout = () => {
// //   const {
// //     sidebarCollapsed = false,
// //     setSidebarCollapsed = () => {}
// //   } = useEventDashboard() || {};
  
// //   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
// //   const location = useLocation();
// //   const currentPath = location.pathname.split('/')[2] || ''; // Get the part after '/owambe/'
  
// //   // Function to get the title based on current path
// //   const getTitle = () => {
// //     switch(currentPath) {
// //       case '': return 'Dashboard';
// //       case 'editor': return 'Editor';
// //       case 'guests': return 'Guest Management';
// //       case 'seating': return 'Seating Management';
// //       case 'attire': 
// //       case 'aso-ebi': return 'Aso-ebi Management';
// //       case 'vips': return 'VIP Management';
// //       case 'analytics': return 'Analytics';
// //       case 'settings': return 'Settings';
// //       default: return 'Dashboard';
// //     }
// //   };
  
// //   const toggleSidebar = () => {
// //     setSidebarCollapsed(!sidebarCollapsed);
// //   };
  
// //   const toggleMobileMenu = () => {
// //     setMobileMenuOpen(!mobileMenuOpen);
// //   };
  
// //   // Custom render for navigation links
// //   const getNavLinkClass = ({ isActive }) => {
// //     if (isActive) {
// //       return 'flex items-center py-3 px-4 w-full bg-primary-50 dark:bg-neutral-200 text-primary-700 dark:text-primary-300 border-r-4 border-primary-700 dark:border-primary-500';
// //     }
    
// //     // Default non-active style
// //     return 'flex items-center py-3 px-4 w-full text-neutral-900 dark:text-white';
// //   };
  
// //   return (
// //     <div className="flex h-screen bg-neutral-100 dark:bg-neutral-900">
// //       {/* Sidebar - desktop */}
// //       <div 
// //         className={`hidden md:block bg-white dark:bg-neutral-50 shadow-md transition-all duration-300 ${
// //           sidebarCollapsed ? 'w-20' : 'w-64'
// //         }`}
// //       >
// //         <div className="p-4 flex items-center justify-between">
// //           {!sidebarCollapsed && <h1 className="text-xl font-bold text-primary-700 dark:text-primary-600">Owambe Pro</h1>}
// //           <button 
// //             onClick={toggleSidebar}
// //             className="p-1 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-200 text-neutral-700 dark:text-neutral-800"
// //           >
// //             {sidebarCollapsed ? <ChevronsRight size={20} /> : <ChevronsLeft size={20} />}
// //           </button>
// //         </div>
        
// //         <div className="mt-6">
// //           <ul>
// //             <li>
// //               <NavLink 
// //                 to="/owambe" 
// //                 end
// //                 className={(navData) => getNavLinkClass(navData)}
// //               >
// //                 <LayoutGrid size={20} className="flex-shrink-0" />
// //                 {!sidebarCollapsed && <span className="ml-3">Dashboard</span>}
// //               </NavLink>
// //             </li>
// //             <li>
// //               <NavLink 
// //                 to="/owambe/editor" 
// //                 className={(navData) => getNavLinkClass(navData)}
// //               >
// //                 <Pencil size={20} className="flex-shrink-0" />
// //                 {!sidebarCollapsed && <span className="ml-3">Editor</span>}
// //               </NavLink>
// //             </li>
// //             <li>
// //               <NavLink 
// //                 to="/owambe/guests" 
// //                 className={(navData) => getNavLinkClass(navData)}
// //               >
// //                 <Users size={20} className="flex-shrink-0" />
// //                 {!sidebarCollapsed && <span className="ml-3">Guests</span>}
// //               </NavLink>
// //             </li>
// //             <li>
// //               <NavLink 
// //                 to="/owambe/seating" 
// //                 className={(navData) => getNavLinkClass(navData)}
// //               >
// //                 <Calendar size={20} className="flex-shrink-0" />
// //                 {!sidebarCollapsed && <span className="ml-3">Seating</span>}
// //               </NavLink>
// //             </li>
// //             <li>
// //               <NavLink 
// //                 to="/owambe/attire" 
// //                 className={(navData) => getNavLinkClass(navData)}
// //               >
// //                 <Loader size={20} className="flex-shrink-0" />
// //                 {!sidebarCollapsed && <span className="ml-3">Aso-ebi</span>}
// //               </NavLink>
// //             </li>
// //             <li>
// //               <NavLink 
// //                 to="/owambe/vips" 
// //                 className={(navData) => getNavLinkClass(navData)}
// //               >
// //                 <Star size={20} className="flex-shrink-0" />
// //                 {!sidebarCollapsed && <span className="ml-3">VIPs</span>}
// //               </NavLink>
// //             </li>
// //             <li>
// //               <NavLink 
// //                 to="/owambe/analytics" 
// //                 className={(navData) => getNavLinkClass(navData)}
// //               >
// //                 <BarChart2 size={20} className="flex-shrink-0" />
// //                 {!sidebarCollapsed && <span className="ml-3">Analytics</span>}
// //               </NavLink>
// //             </li>
// //             <li>
// //               <NavLink 
// //                 to="/owambe/settings" 
// //                 className={(navData) => getNavLinkClass(navData)}
// //               >
// //                 <Settings size={20} className="flex-shrink-0" />
// //                 {!sidebarCollapsed && <span className="ml-3">Settings</span>}
// //               </NavLink>
// //             </li>
// //           </ul>
// //         </div>
// //       </div>
      
// //       {/* Mobile sidebar */}
// //       {mobileMenuOpen && (
// //         <div className="fixed inset-0 z-40 md:hidden">
// //           {/* Overlay */}
// //           <div 
// //             className="fixed inset-0 bg-black opacity-25"
// //             onClick={toggleMobileMenu}
// //           ></div>
          
// //           {/* Sidebar */}
// //           <div className="fixed inset-y-0 left-0 flex flex-col w-64 bg-white dark:bg-neutral-50">
// //             <div className="p-4 flex items-center justify-between">
// //               <h1 className="text-xl font-bold text-primary-700 dark:text-primary-600">Owambe Pro</h1>
// //               <button 
// //                 onClick={toggleMobileMenu}
// //                 className="p-1 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-200 text-neutral-700 dark:text-neutral-800"
// //               >
// //                 <ChevronsLeft size={20} />
// //               </button>
// //             </div>
            
// //             <div className="mt-6 flex-1 overflow-y-auto">
// //               <ul>
// //                 <li>
// //                   <NavLink 
// //                     to="/owambe" 
// //                     end
// //                     onClick={toggleMobileMenu}
// //                     className={(navData) => getNavLinkClass(navData, '')}
// //                   >
// //                     <LayoutGrid size={20} className="flex-shrink-0" />
// //                     <span className="ml-3">Dashboard</span>
// //                   </NavLink>
// //                 </li>
// //                 <li>
// //                   <NavLink 
// //                     to="/owambe/editor" 
// //                     onClick={toggleMobileMenu}
// //                     className={(navData) => getNavLinkClass(navData, 'editor')}
// //                   >
// //                     <Pencil size={20} className="flex-shrink-0" />
// //                     <span className="ml-3">Editor</span>
// //                   </NavLink>
// //                 </li>
// //                 <li>
// //                   <NavLink 
// //                     to="/owambe/guests" 
// //                     onClick={toggleMobileMenu}
// //                     className={(navData) => getNavLinkClass(navData, 'guests')}
// //                   >
// //                     <Users size={20} className="flex-shrink-0" />
// //                     <span className="ml-3">Guests</span>
// //                   </NavLink>
// //                 </li>
// //                 <li>
// //                   <NavLink 
// //                     to="/owambe/seating" 
// //                     onClick={toggleMobileMenu}
// //                     className={(navData) => getNavLinkClass(navData, 'seating')}
// //                   >
// //                     <Calendar size={20} className="flex-shrink-0" />
// //                     <span className="ml-3">Seating</span>
// //                   </NavLink>
// //                 </li>
// //                 <li>
// //                   <NavLink 
// //                     to="/owambe/attire" 
// //                     onClick={toggleMobileMenu}
// //                     className={(navData) => getNavLinkClass(navData, 'attire')}
// //                   >
// //                     <Loader size={20} className="flex-shrink-0" />
// //                     <span className="ml-3">Aso-ebi</span>
// //                   </NavLink>
// //                 </li>
// //                 <li>
// //                   <NavLink 
// //                     to="/owambe/vips" 
// //                     onClick={toggleMobileMenu}
// //                     className={(navData) => getNavLinkClass(navData, 'vips')}
// //                   >
// //                     <Star size={20} className="flex-shrink-0" />
// //                     <span className="ml-3">VIPs</span>
// //                   </NavLink>
// //                 </li>
// //                 <li>
// //                   <NavLink 
// //                     to="/owambe/analytics" 
// //                     onClick={toggleMobileMenu}
// //                     className={(navData) => getNavLinkClass(navData, 'analytics')}
// //                   >
// //                     <BarChart2 size={20} className="flex-shrink-0" />
// //                     <span className="ml-3">Analytics</span>
// //                   </NavLink>
// //                 </li>
// //                 <li>
// //                   <NavLink 
// //                     to="/owambe/settings" 
// //                     onClick={toggleMobileMenu}
// //                     className={(navData) => getNavLinkClass(navData, 'settings')}
// //                   >
// //                     <Settings size={20} className="flex-shrink-0" />
// //                     <span className="ml-3">Settings</span>
// //                   </NavLink>
// //                 </li>
// //               </ul>
// //             </div>
// //           </div>
// //         </div>
// //       )}
      
// //       {/* Main content */}
// //       <div className="flex-1 overflow-hidden flex flex-col">
// //         {/* Header */}
// //         <header className="bg-white dark:bg-neutral-50 shadow">
// //           <div className="flex justify-between items-center px-4 md:px-6 py-4">
// //             <div className="flex items-center">
// //               <button 
// //                 onClick={toggleMobileMenu}
// //                 className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-200 text-neutral-700 dark:text-neutral-800 mr-2 md:hidden"
// //               >
// //                 <Menu size={20} />
// //               </button>
// //               <h2 className="text-xl font-bold text-neutral-900 dark:text-neutral-900">{getTitle()}</h2>
// //             </div>
// //             <div className="flex items-center space-x-4">
// //               <button className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-200 text-neutral-700 dark:text-neutral-800">
// //                 <Search size={20} />
// //               </button>
// //               <div className="w-8 h-8 bg-neutral-200 dark:bg-neutral-300 rounded-full"></div>
// //             </div>
// //           </div>
// //         </header>
        
// //         {/* Page content */}
// //         <main className="flex-1 overflow-y-auto bg-neutral-100 dark:bg-neutral-100">
// //           <div className="p-4 md:p-6 pb-16 md:pb-6">
// //             <Outlet />
// //           </div>
// //         </main>
        
// //         {/* Mobile bottom navigation */}
// //         <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-neutral-50 border-t border-neutral-100 dark:border-neutral-200 flex justify-around py-2 z-10 md:hidden">
// //           <NavLink to="/owambe" end className={({ isActive }) => 
// //             `flex flex-col items-center ${isActive ? 'text-primary-700 dark:text-primary-300' : 'text-neutral-700 dark:text-neutral-800'}`
// //           }>
// //             <LayoutGrid size={20} />
// //             <span className="text-xs mt-1">Dashboard</span>
// //           </NavLink>
// //           <NavLink to="/owambe/guests" className={({ isActive }) => 
// //             `flex flex-col items-center ${isActive ? 'text-primary-700 dark:text-primary-300' : 'text-neutral-700 dark:text-neutral-800'}`
// //           }>
// //             <Users size={20} />
// //             <span className="text-xs mt-1">Guests</span>
// //           </NavLink>
// //           <NavLink to="/owambe/vips" className={({ isActive }) => 
// //             `flex flex-col items-center ${isActive ? 'text-primary-700 dark:text-primary-300' : 'text-neutral-700 dark:text-neutral-800'}`
// //           }>
// //             <Star size={20} />
// //             <span className="text-xs mt-1">VIPs</span>
// //           </NavLink>
// //           <NavLink to="/owambe/settings" className={({ isActive }) => 
// //             `flex flex-col items-center ${isActive ? 'text-primary-700 dark:text-primary-300' : 'text-neutral-700 dark:text-neutral-800'}`
// //           }>
// //             <Settings size={20} />
// //             <span className="text-xs mt-1">Settings</span>
// //           </NavLink>
// //         </nav>
// //       </div>
// //     </div>
// //   );
// // };

// // export default EventManagementLayout;
// import React, { useState, useEffect } from 'react';
// import { Outlet, NavLink, useLocation } from 'react-router-dom';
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
//   Pencil 
// } from 'lucide-react';
// import { motion, AnimatePresence } from 'framer-motion';
// import useEventDashboard from '../../../hooks/useEventDashboard';

// const EventManagementLayout = () => {
//   const {
//     sidebarCollapsed = false,
//     setSidebarCollapsed = () => {}
//   } = useEventDashboard() || {};
  
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [isLoaded, setIsLoaded] = useState(false);
  
//   const location = useLocation();
//   const currentPath = location.pathname.split('/')[2] || ''; // Get the part after '/owambe/'
  
//   // Set loaded state after initial render to prevent initial animation flicker
//   useEffect(() => {
//     const timer = setTimeout(() => setIsLoaded(true), 50);
//     return () => clearTimeout(timer);
//   }, []);
  
//   // Function to get the title based on current path
//   const getTitle = () => {
//     switch(currentPath) {
//       case '': return 'Dashboard';
//       case 'editor': return 'Editor';
//       case 'guests': return 'Guest Management';
//       case 'seating': return 'Seating Management';
//       case 'attire': 
//       case 'aso-ebi': return 'Aso-ebi Management';
//       case 'vips': return 'VIP Management';
//       case 'analytics': return 'Analytics';
//       case 'settings': return 'Settings';
//       default: return 'Dashboard';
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
//       return 'flex items-center py-3 px-4 w-full bg-primary-50 dark:bg-neutral-200 text-primary-700 dark:text-primary-300 border-r-4 border-primary-700 dark:border-primary-500';
//     }
    
//     // Default non-active style
//     return 'flex items-center py-3 px-4 w-full text-neutral-900 dark:text-white';
//   };

//   // Animation variants
//   const sidebarVariants = {
//     expanded: {
//       width: '16rem', // w-64
//       transition: {
//         duration: 0.3,
//         ease: [0.3, 0.0, 0.2, 1] // Matching the CSS cubic-bezier
//       }
//     },
//     collapsed: {
//       width: '5rem', // w-20
//       transition: {
//         duration: 0.3,
//         ease: [0.3, 0.0, 0.2, 1]
//       }
//     }
//   };

//   const navItemVariants = {
//     initial: { opacity: 0, x: -10 },
//     animate: { 
//       opacity: 1, 
//       x: 0,
//       transition: { duration: 0.2 }
//     },
//     exit: { 
//       opacity: 0, 
//       x: -10,
//       transition: { duration: 0.2 }
//     }
//   };

//   const fadeInVariants = {
//     hidden: { opacity: 0 },
//     visible: { 
//       opacity: 1, 
//       transition: { duration: 0.3 }
//     }
//   };

//   const mobileSidebarVariants = {
//     hidden: { x: '-100%' },
//     visible: { 
//       x: 0,
//       transition: { 
//         type: 'tween', 
//         duration: 0.3, 
//         ease: [0.3, 0.0, 0.2, 1]
//       }
//     },
//     exit: { 
//       x: '-100%',
//       transition: { 
//         type: 'tween', 
//         duration: 0.3, 
//         ease: [0.3, 0.0, 0.2, 1]
//       }
//     }
//   };

//   const overlayVariants = {
//     hidden: { opacity: 0 },
//     visible: { 
//       opacity: 0.25,
//       transition: { duration: 0.3 }
//     },
//     exit: { 
//       opacity: 0,
//       transition: { duration: 0.3 }
//     }
//   };
  
//   return (
//     <div className="flex h-screen bg-neutral-100 dark:bg-neutral-900">
//       {/* Sidebar - desktop */}
//       <motion.div 
//         className={`hidden md:block bg-white dark:bg-neutral-50 shadow-md`}
//         initial={false}
//         animate={sidebarCollapsed ? 'collapsed' : 'expanded'}
//         variants={sidebarVariants}
//       >
//         <div className="p-4 flex items-center justify-between">
//           <AnimatePresence mode="wait">
//             {!sidebarCollapsed && (
//               <motion.h1 
//                 key="sidebar-title"
//                 initial="initial"
//                 animate="animate"
//                 exit="exit"
//                 variants={navItemVariants}
//                 className="text-xl font-bold text-primary-700 dark:text-primary-600"
//               >
//                 Owambe Pro
//               </motion.h1>
//             )}
//           </AnimatePresence>
//           <motion.button 
//             onClick={toggleSidebar}
//             className="p-1 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-200 text-neutral-700 dark:text-neutral-800"
//             whileHover={{ scale: 1.1 }}
//             whileTap={{ scale: 0.95 }}
//           >
//             {sidebarCollapsed ? <ChevronsRight size={20} /> : <ChevronsLeft size={20} />}
//           </motion.button>
//         </div>
        
//         <div className="mt-6">
//           <ul>
//             <li>
//               <NavLink 
//                 to="/owambe" 
//                 end
//                 className={(navData) => getNavLinkClass(navData)}
//               >
//                 <LayoutGrid size={20} className="flex-shrink-0" />
//                 <AnimatePresence mode="wait">
//                   {!sidebarCollapsed && (
//                     <motion.span 
//                       className="ml-3"
//                       initial="initial"
//                       animate="animate"
//                       exit="exit"
//                       variants={navItemVariants}
//                     >
//                       Dashboard
//                     </motion.span>
//                   )}
//                 </AnimatePresence>
//               </NavLink>
//             </li>
//             <li>
//               <NavLink 
//                 to="/owambe/editor" 
//                 className={(navData) => getNavLinkClass(navData)}
//               >
//                 <Pencil size={20} className="flex-shrink-0" />
//                 <AnimatePresence mode="wait">
//                   {!sidebarCollapsed && (
//                     <motion.span 
//                       className="ml-3"
//                       initial="initial"
//                       animate="animate"
//                       exit="exit"
//                       variants={navItemVariants}
//                     >
//                       Editor
//                     </motion.span>
//                   )}
//                 </AnimatePresence>
//               </NavLink>
//             </li>
//             <li>
//               <NavLink 
//                 to="/owambe/guests" 
//                 className={(navData) => getNavLinkClass(navData)}
//               >
//                 <Users size={20} className="flex-shrink-0" />
//                 <AnimatePresence mode="wait">
//                   {!sidebarCollapsed && (
//                     <motion.span 
//                       className="ml-3"
//                       initial="initial"
//                       animate="animate"
//                       exit="exit"
//                       variants={navItemVariants}
//                     >
//                       Guests
//                     </motion.span>
//                   )}
//                 </AnimatePresence>
//               </NavLink>
//             </li>
//             <li>
//               <NavLink 
//                 to="/owambe/seating" 
//                 className={(navData) => getNavLinkClass(navData)}
//               >
//                 <Calendar size={20} className="flex-shrink-0" />
//                 <AnimatePresence mode="wait">
//                   {!sidebarCollapsed && (
//                     <motion.span 
//                       className="ml-3"
//                       initial="initial"
//                       animate="animate"
//                       exit="exit"
//                       variants={navItemVariants}
//                     >
//                       Seating
//                     </motion.span>
//                   )}
//                 </AnimatePresence>
//               </NavLink>
//             </li>
//             <li>
//               <NavLink 
//                 to="/owambe/attire" 
//                 className={(navData) => getNavLinkClass(navData)}
//               >
//                 <Loader size={20} className="flex-shrink-0" />
//                 <AnimatePresence mode="wait">
//                   {!sidebarCollapsed && (
//                     <motion.span 
//                       className="ml-3"
//                       initial="initial"
//                       animate="animate"
//                       exit="exit"
//                       variants={navItemVariants}
//                     >
//                       Aso-ebi
//                     </motion.span>
//                   )}
//                 </AnimatePresence>
//               </NavLink>
//             </li>
//             <li>
//               <NavLink 
//                 to="/owambe/vips" 
//                 className={(navData) => getNavLinkClass(navData)}
//               >
//                 <Star size={20} className="flex-shrink-0" />
//                 <AnimatePresence mode="wait">
//                   {!sidebarCollapsed && (
//                     <motion.span 
//                       className="ml-3"
//                       initial="initial"
//                       animate="animate"
//                       exit="exit"
//                       variants={navItemVariants}
//                     >
//                       VIPs
//                     </motion.span>
//                   )}
//                 </AnimatePresence>
//               </NavLink>
//             </li>
//             <li>
//               <NavLink 
//                 to="/owambe/analytics" 
//                 className={(navData) => getNavLinkClass(navData)}
//               >
//                 <BarChart2 size={20} className="flex-shrink-0" />
//                 <AnimatePresence mode="wait">
//                   {!sidebarCollapsed && (
//                     <motion.span 
//                       className="ml-3"
//                       initial="initial"
//                       animate="animate"
//                       exit="exit"
//                       variants={navItemVariants}
//                     >
//                       Analytics
//                     </motion.span>
//                   )}
//                 </AnimatePresence>
//               </NavLink>
//             </li>
//             <li>
//               <NavLink 
//                 to="/owambe/settings" 
//                 className={(navData) => getNavLinkClass(navData)}
//               >
//                 <Settings size={20} className="flex-shrink-0" />
//                 <AnimatePresence mode="wait">
//                   {!sidebarCollapsed && (
//                     <motion.span 
//                       className="ml-3"
//                       initial="initial"
//                       animate="animate"
//                       exit="exit"
//                       variants={navItemVariants}
//                     >
//                       Settings
//                     </motion.span>
//                   )}
//                 </AnimatePresence>
//               </NavLink>
//             </li>
//           </ul>
//         </div>
//       </motion.div>
      
//       {/* Mobile sidebar */}
//       <AnimatePresence>
//         {mobileMenuOpen && (
//           <div className="fixed inset-0 z-40 md:hidden">
//             {/* Overlay */}
//             <motion.div 
//               className="fixed inset-0 bg-black"
//               initial="hidden"
//               animate="visible"
//               exit="exit"
//               variants={overlayVariants}
//               onClick={toggleMobileMenu}
//             ></motion.div>
            
//             {/* Sidebar */}
//             <motion.div 
//               className="fixed inset-y-0 left-0 flex flex-col w-64 bg-white dark:bg-neutral-50"
//               initial="hidden"
//               animate="visible"
//               exit="exit"
//               variants={mobileSidebarVariants}
//             >
//               <div className="p-4 flex items-center justify-between">
//                 <motion.h1 
//                   className="text-xl font-bold text-primary-700 dark:text-primary-600"
//                   initial={{ opacity: 0, x: -10 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{ delay: 0.1 }}
//                 >
//                   Owambe Pro
//                 </motion.h1>
//                 <motion.button 
//                   onClick={toggleMobileMenu}
//                   className="p-1 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-200 text-neutral-700 dark:text-neutral-800"
//                   whileHover={{ scale: 1.1 }}
//                   whileTap={{ scale: 0.95 }}
//                 >
//                   <ChevronsLeft size={20} />
//                 </motion.button>
//               </div>
              
//               <div className="mt-6 flex-1 overflow-y-auto">
//                 <motion.ul
//                   initial="hidden"
//                   animate="visible"
//                   variants={{
//                     hidden: {},
//                     visible: {
//                       transition: {
//                         staggerChildren: 0.05
//                       }
//                     }
//                   }}
//                 >
//                   <motion.li variants={fadeInVariants}>
//                     <NavLink 
//                       to="/owambe" 
//                       end
//                       onClick={toggleMobileMenu}
//                       className={(navData) => getNavLinkClass(navData)}
//                     >
//                       <LayoutGrid size={20} className="flex-shrink-0" />
//                       <span className="ml-3">Dashboard</span>
//                     </NavLink>
//                   </motion.li>
//                   <motion.li variants={fadeInVariants}>
//                     <NavLink 
//                       to="/owambe/editor" 
//                       onClick={toggleMobileMenu}
//                       className={(navData) => getNavLinkClass(navData)}
//                     >
//                       <Pencil size={20} className="flex-shrink-0" />
//                       <span className="ml-3">Editor</span>
//                     </NavLink>
//                   </motion.li>
//                   <motion.li variants={fadeInVariants}>
//                     <NavLink 
//                       to="/owambe/guests" 
//                       onClick={toggleMobileMenu}
//                       className={(navData) => getNavLinkClass(navData)}
//                     >
//                       <Users size={20} className="flex-shrink-0" />
//                       <span className="ml-3">Guests</span>
//                     </NavLink>
//                   </motion.li>
//                   <motion.li variants={fadeInVariants}>
//                     <NavLink 
//                       to="/owambe/seating" 
//                       onClick={toggleMobileMenu}
//                       className={(navData) => getNavLinkClass(navData)}
//                     >
//                       <Calendar size={20} className="flex-shrink-0" />
//                       <span className="ml-3">Seating</span>
//                     </NavLink>
//                   </motion.li>
//                   <motion.li variants={fadeInVariants}>
//                     <NavLink 
//                       to="/owambe/attire" 
//                       onClick={toggleMobileMenu}
//                       className={(navData) => getNavLinkClass(navData)}
//                     >
//                       <Loader size={20} className="flex-shrink-0" />
//                       <span className="ml-3">Aso-ebi</span>
//                     </NavLink>
//                   </motion.li>
//                   <motion.li variants={fadeInVariants}>
//                     <NavLink 
//                       to="/owambe/vips" 
//                       onClick={toggleMobileMenu}
//                       className={(navData) => getNavLinkClass(navData)}
//                     >
//                       <Star size={20} className="flex-shrink-0" />
//                       <span className="ml-3">VIPs</span>
//                     </NavLink>
//                   </motion.li>
//                   <motion.li variants={fadeInVariants}>
//                     <NavLink 
//                       to="/owambe/analytics" 
//                       onClick={toggleMobileMenu}
//                       className={(navData) => getNavLinkClass(navData)}
//                     >
//                       <BarChart2 size={20} className="flex-shrink-0" />
//                       <span className="ml-3">Analytics</span>
//                     </NavLink>
//                   </motion.li>
//                   <motion.li variants={fadeInVariants}>
//                     <NavLink 
//                       to="/owambe/settings" 
//                       onClick={toggleMobileMenu}
//                       className={(navData) => getNavLinkClass(navData)}
//                     >
//                       <Settings size={20} className="flex-shrink-0" />
//                       <span className="ml-3">Settings</span>
//                     </NavLink>
//                   </motion.li>
//                 </motion.ul>
//               </div>
//             </motion.div>
//           </div>
//         )}
//       </AnimatePresence>
      
//       {/* Main content */}
//       <div className="flex-1 overflow-hidden flex flex-col">
//         {/* Header */}
//         <motion.header 
//           className="bg-white dark:bg-neutral-50 shadow"
//           initial={isLoaded ? { opacity: 0, y: -20 } : false}
//           animate={isLoaded ? { opacity: 1, y: 0 } : false}
//           transition={{ duration: 0.3 }}
//         >
//           <div className="flex justify-between items-center px-4 md:px-6 py-4">
//             <div className="flex items-center">
//               <motion.button 
//                 onClick={toggleMobileMenu}
//                 className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-200 text-neutral-700 dark:text-neutral-800 mr-2 md:hidden"
//                 whileHover={{ scale: 1.1 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 <Menu size={20} />
//               </motion.button>
//               <motion.h2 
//                 className="text-xl font-bold text-neutral-900 dark:text-neutral-900"
//                 initial={isLoaded ? { opacity: 0 } : false}
//                 animate={isLoaded ? { opacity: 1 } : false}
//                 transition={{ duration: 0.3, delay: 0.1 }}
//                 key={currentPath} // Re-animate when path changes
//               >
//                 {getTitle()}
//               </motion.h2>
//             </div>
//             <div className="flex items-center space-x-4">
//               <motion.button 
//                 className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-200 text-neutral-700 dark:text-neutral-800"
//                 whileHover={{ scale: 1.1 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 <Search size={20} />
//               </motion.button>
//               <motion.div 
//                 className="w-8 h-8 bg-neutral-200 dark:bg-neutral-300 rounded-full"
//                 whileHover={{ scale: 1.05 }}
//               ></motion.div>
//             </div>
//           </div>
//         </motion.header>
        
//         {/* Page content */}
//         <main className="flex-1 overflow-y-auto bg-neutral-100 dark:bg-neutral-100">
//           <motion.div 
//             className="p-4 md:p-6 pb-16 md:pb-6"
//             initial={isLoaded ? { opacity: 0 } : false}
//             animate={isLoaded ? { opacity: 1 } : false}
//             transition={{ duration: 0.4 }}
//           >
//             <AnimatePresence mode="wait">
//               <motion.div
//                 key={location.pathname}
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 exit={{ opacity: 0 }}
//                 transition={{ duration: 0.2 }}
//               >
//                 <Outlet />
//               </motion.div>
//             </AnimatePresence>
//           </motion.div>
//         </main>
        
//         {/* Mobile bottom navigation */}
//         <motion.nav 
//           className="fixed bottom-0 left-0 right-0 bg-white dark:bg-neutral-50 border-t border-neutral-100 dark:border-neutral-200 flex justify-around py-2 z-10 md:hidden"
//           initial={isLoaded ? { opacity: 0, y: 20 } : false}
//           animate={isLoaded ? { opacity: 1, y: 0 } : false}
//           transition={{ duration: 0.3 }}
//         >
//           <NavLink to="/owambe" end className={({ isActive }) => 
//             `flex flex-col items-center ${isActive ? 'text-primary-700 dark:text-primary-300' : 'text-neutral-700 dark:text-neutral-800'}`
//           }>
//             <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
//               <LayoutGrid size={20} />
//               <span className="text-xs mt-1">Dashboard</span>
//             </motion.div>
//           </NavLink>
//           <NavLink to="/owambe/guests" className={({ isActive }) => 
//             `flex flex-col items-center ${isActive ? 'text-primary-700 dark:text-primary-300' : 'text-neutral-700 dark:text-neutral-800'}`
//           }>
//             <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
//               <Users size={20} />
//               <span className="text-xs mt-1">Guests</span>
//             </motion.div>
//           </NavLink>
//           <NavLink to="/owambe/vips" className={({ isActive }) => 
//             `flex flex-col items-center ${isActive ? 'text-primary-700 dark:text-primary-300' : 'text-neutral-700 dark:text-neutral-800'}`
//           }>
//             <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
//               <Star size={20} />
//               <span className="text-xs mt-1">VIPs</span>
//             </motion.div>
//           </NavLink>
//           <NavLink to="/owambe/settings" className={({ isActive }) => 
//             `flex flex-col items-center ${isActive ? 'text-primary-700 dark:text-primary-300' : 'text-neutral-700 dark:text-neutral-800'}`
//           }>
//             <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
//               <Settings size={20} />
//               <span className="text-xs mt-1">Settings</span>
//             </motion.div>
//           </NavLink>
//         </motion.nav>
//       </div>
//     </div>
//   );
// };

// export default EventManagementLayout;
import React, { useState, useEffect } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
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
  Pencil 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useEventDashboard from '../../../hooks/useEventDashboard';

const EventManagementLayout = () => {
  const {
    sidebarCollapsed = false,
    setSidebarCollapsed = () => {}
  } = useEventDashboard() || {};
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  
  const location = useLocation();
  const currentPath = location.pathname.split('/')[2] || ''; // Get the part after '/owambe/'
  
  // Set loaded state after initial render to prevent initial animation flicker
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 50);
    return () => clearTimeout(timer);
  }, []);
  
  // Function to get the title based on current path
  const getTitle = () => {
    switch(currentPath) {
      case '': return 'Dashboard';
      case 'editor': return 'Editor';
      case 'guests': return 'Guest Management';
      case 'seating': return 'Seating Management';
      case 'attire': 
      case 'aso-ebi': return 'Aso-ebi Management';
      case 'vips': return 'VIP Management';
      case 'analytics': return 'Analytics';
      case 'settings': return 'Settings';
      default: return 'Dashboard';
    }
  };
  
  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };
  
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };
  
  // Custom render for navigation links
  const getNavLinkClass = ({ isActive }) => {
    if (isActive) {
      return 'flex items-center py-3 px-4 w-full bg-primary-50 dark:bg-neutral-200 text-primary-700 dark:text-primary-300 border-r-4 border-primary-700 dark:border-primary-500';
    }
    
    // Default non-active style
    return 'flex items-center py-3 px-4 w-full text-neutral-900 dark:text-white';
  };

  // Animation variants - optimized for smoothness
  const sidebarVariants = {
    expanded: {
      width: '16rem', // w-64
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30
      }
    },
    collapsed: {
      width: '5rem', // w-20
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30
      }
    }
  };

  const navItemVariants = {
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { 
        type: "spring", 
        stiffness: 500, 
        damping: 25,
        duration: 0.2
      } 
    },
    hidden: { 
      opacity: 0, 
      x: -10,
      transition: { 
        duration: 0.1
      } 
    }
  };

  const mobileSidebarVariants = {
    hidden: { 
      x: '-100%',
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 40
      }
    },
    visible: { 
      x: 0,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 40
      }
    }
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 0.25 }
  };

  const pageTransitionVariants = {
    initial: { opacity: 0 },
    enter: { 
      opacity: 1,
      transition: { 
        duration: 0.3,
        ease: "easeInOut"
      } 
    },
    exit: { 
      opacity: 0,
      transition: { 
        duration: 0.2,
        ease: "easeInOut"
      } 
    }
  };
  
  return (
    <div className="flex h-screen bg-neutral-100 dark:bg-neutral-900">
      {/* Sidebar - desktop */}
      <motion.div 
        layout
        className="hidden md:block bg-white dark:bg-neutral-50 shadow-md overflow-hidden z-20"
        initial={false}
        animate={sidebarCollapsed ? 'collapsed' : 'expanded'}
        variants={sidebarVariants}
      >
        <div className="p-4 flex items-center justify-between">
          <AnimatePresence mode="wait">
            {!sidebarCollapsed && (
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
            onClick={toggleSidebar}
            className="flex-shrink-0 p-1 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-200 text-neutral-700 dark:text-neutral-800"
            whileTap={{ scale: 0.9 }}
          >
            {sidebarCollapsed ? <ChevronsRight size={20} /> : <ChevronsLeft size={20} />}
          </motion.button>
        </div>
        
        <motion.ul className="mt-6 relative">
          <li>
            <NavLink 
              to="/owambe" 
              end
              className={(navData) => getNavLinkClass(navData)}
            >
              <LayoutGrid size={20} className="flex-shrink-0" />
              {!sidebarCollapsed && (
                <motion.span 
                  variants={navItemVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  className="ml-3 truncate"
                >
                  Dashboard
                </motion.span>
              )}
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/owambe/editor" 
              className={(navData) => getNavLinkClass(navData)}
            >
              <Pencil size={20} className="flex-shrink-0" />
              {!sidebarCollapsed && (
                <motion.span 
                  variants={navItemVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  className="ml-3 truncate"
                >
                  Editor
                </motion.span>
              )}
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/owambe/guests" 
              className={(navData) => getNavLinkClass(navData)}
            >
              <Users size={20} className="flex-shrink-0" />
              {!sidebarCollapsed && (
                <motion.span 
                  variants={navItemVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  className="ml-3 truncate"
                >
                  Guests
                </motion.span>
              )}
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/owambe/seating" 
              className={(navData) => getNavLinkClass(navData)}
            >
              <Calendar size={20} className="flex-shrink-0" />
              {!sidebarCollapsed && (
                <motion.span 
                  variants={navItemVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  className="ml-3 truncate"
                >
                  Seating
                </motion.span>
              )}
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/owambe/attire" 
              className={(navData) => getNavLinkClass(navData)}
            >
              <Loader size={20} className="flex-shrink-0" />
              {!sidebarCollapsed && (
                <motion.span 
                  variants={navItemVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  className="ml-3 truncate"
                >
                  Aso-ebi
                </motion.span>
              )}
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/owambe/vips" 
              className={(navData) => getNavLinkClass(navData)}
            >
              <Star size={20} className="flex-shrink-0" />
              {!sidebarCollapsed && (
                <motion.span 
                  variants={navItemVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  className="ml-3 truncate"
                >
                  VIPs
                </motion.span>
              )}
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/owambe/analytics" 
              className={(navData) => getNavLinkClass(navData)}
            >
              <BarChart2 size={20} className="flex-shrink-0" />
              {!sidebarCollapsed && (
                <motion.span 
                  variants={navItemVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  className="ml-3 truncate"
                >
                  Analytics
                </motion.span>
              )}
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/owambe/settings" 
              className={(navData) => getNavLinkClass(navData)}
            >
              <Settings size={20} className="flex-shrink-0" />
              {!sidebarCollapsed && (
                <motion.span 
                  variants={navItemVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  className="ml-3 truncate"
                >
                  Settings
                </motion.span>
              )}
            </NavLink>
          </li>
        </motion.ul>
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
              <div className="p-4 flex items-center justify-between">
                <motion.h1 
                  className="text-xl font-bold text-primary-700 dark:text-primary-600"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  Owambe Pro
                </motion.h1>
                <motion.button 
                  onClick={toggleMobileMenu}
                  className="p-1 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-200 text-neutral-700 dark:text-neutral-800"
                  whileTap={{ scale: 0.9 }}
                >
                  <ChevronsLeft size={20} />
                </motion.button>
              </div>
              
              <div className="mt-6 flex-1 overflow-y-auto">
                <ul>
                  {[
                    { path: "/owambe", icon: <LayoutGrid size={20} />, label: "Dashboard", end: true },
                    { path: "/owambe/editor", icon: <Pencil size={20} />, label: "Editor" },
                    { path: "/owambe/guests", icon: <Users size={20} />, label: "Guests" },
                    { path: "/owambe/seating", icon: <Calendar size={20} />, label: "Seating" },
                    { path: "/owambe/attire", icon: <Loader size={20} />, label: "Aso-ebi" },
                    { path: "/owambe/vips", icon: <Star size={20} />, label: "VIPs" },
                    { path: "/owambe/analytics", icon: <BarChart2 size={20} />, label: "Analytics" },
                    { path: "/owambe/settings", icon: <Settings size={20} />, label: "Settings" }
                  ].map((item, index) => (
                    <motion.li 
                      key={item.path}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ 
                        delay: 0.1 + index * 0.03,
                        type: "spring",
                        stiffness: 300,
                        damping: 30
                      }}
                    >
                      <NavLink 
                        to={item.path} 
                        end={item.end}
                        onClick={toggleMobileMenu}
                        className={(navData) => getNavLinkClass(navData)}
                      >
                        <span className="flex-shrink-0">{item.icon}</span>
                        <span className="ml-3">{item.label}</span>
                      </NavLink>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      
      {/* Main content */}
      <motion.div 
        className="flex-1 overflow-hidden flex flex-col"
        layout
        transition={{
          layout: { type: "spring", stiffness: 300, damping: 30 }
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
                    damping: 30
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
            { path: "/owambe", icon: <LayoutGrid size={20} />, label: "Dashboard", end: true },
            { path: "/owambe/guests", icon: <Users size={20} />, label: "Guests" },
            { path: "/owambe/vips", icon: <Star size={20} />, label: "VIPs" },
            { path: "/owambe/settings", icon: <Settings size={20} />, label: "Settings" }
          ].map((item) => (
            <NavLink 
              key={item.path}
              to={item.path} 
              end={item.end}
              className={({ isActive }) => 
                `flex flex-col items-center ${isActive ? 'text-primary-700 dark:text-primary-300' : 'text-neutral-700 dark:text-neutral-800'}`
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