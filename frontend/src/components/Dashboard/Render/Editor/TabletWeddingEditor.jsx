// // // import React, { useState, useEffect } from 'react';
// // // import { ChevronLeft, ChevronRight, Save, RotateCcw, Maximize2, Minimize2, CheckCircle } from 'lucide-react';

// // // const TabletWeddingEditor = () => {
// // //   const [formValues, setFormValues] = useState({
// // //     // Default values
// // //     brideName: "Deborah",
// // //     groomName: "'Damilare",
// // //     ceremonyDate: "April 26, 2025",
// // //     ceremonyTime: "2:00 PM",
// // //     venueName: "St. Paul's Cathedral",
// // //     venueAddress: "123 Church Road, Lagos",
// // //     overlayStartPosition: 70,
// // //     overlayMinPosition: 15,
// // //     maxScrollHeight: 300,
// // //     transitionDuration: 0.05,
// // //     useEasing: true,
// // //     themeColor: "default",
// // //     backgroundImages: ["/api/placeholder/800/1200", "/api/placeholder/800/1200", "/api/placeholder/800/1200"],
// // //     storyParagraph1: "Deborah and 'Damilare's journey began three years ago...",
// // //     storyParagraph2: "After two wonderful years together..."
// // //   });
  
// // //   const [previewMode, setPreviewMode] = useState("tablet");
// // //   const [orientation, setOrientation] = useState("portrait");
// // //   const [expandedPreview, setExpandedPreview] = useState(false);
// // //   const [activeSection, setActiveSection] = useState("theme");
  
// // //   // Track sections that have been modified
// // //   const [modifiedSections, setModifiedSections] = useState({
// // //     theme: false,
// // //     overlay: false,
// // //     content: false
// // //   });
  
// // //   // Main layout configuration based on orientation and preview state
// // //   const getLayoutConfig = () => {
// // //     if (expandedPreview) {
// // //       return {
// // //         editorWidth: "0%",
// // //         previewWidth: "100%",
// // //         previewHeight: "100%",
// // //         editorHeight: "0%"
// // //       };
// // //     }
    
// // //     if (orientation === "landscape") {
// // //       return {
// // //         editorWidth: "40%",
// // //         previewWidth: "60%",
// // //         previewHeight: "100%",
// // //         editorHeight: "100%"
// // //       };
// // //     } else {
// // //       return {
// // //         editorWidth: "100%",
// // //         previewWidth: "100%",
// // //         previewHeight: "40%",
// // //         editorHeight: "60%"
// // //       };
// // //     }
// // //   };
  
// // //   const layoutConfig = getLayoutConfig();
  
// // //   // Update orientation based on window size
// // //   useEffect(() => {
// // //     const handleResize = () => {
// // //       setOrientation(window.innerWidth > window.innerHeight ? "landscape" : "portrait");
// // //     };
    
// // //     // Set initial orientation
// // //     handleResize();
    
// // //     // Add event listener
// // //     window.addEventListener('resize', handleResize);
    
// // //     // Cleanup
// // //     return () => window.removeEventListener('resize', handleResize);
// // //   }, []);
  
// // //   const handleChange = (e) => {
// // //     const { name, value, type, checked } = e.target;
    
// // //     // Update form values
// // //     setFormValues(prev => ({
// // //       ...prev,
// // //       [name]: type === "checkbox" ? checked : type === "number" ? parseFloat(value) : value,
// // //     }));
    
// // //     // Mark section as modified
// // //     const section = getSectionForField(name);
// // //     if (section) {
// // //       setModifiedSections(prev => ({
// // //         ...prev,
// // //         [section]: true
// // //       }));
// // //     }
// // //   };
  
// // //   // Helper function to determine which section a field belongs to
// // //   const getSectionForField = (fieldName) => {
// // //     const themeFields = ["themeColor"];
// // //     const overlayFields = ["overlayStartPosition", "overlayMinPosition", "maxScrollHeight", "transitionDuration", "useEasing"];
// // //     const contentFields = ["brideName", "groomName", "ceremonyDate", "ceremonyTime", "venueName", "venueAddress", "storyParagraph1", "storyParagraph2"];
    
// // //     if (themeFields.includes(fieldName)) return "theme";
// // //     if (overlayFields.includes(fieldName)) return "overlay";
// // //     if (contentFields.includes(fieldName)) return "content";
// // //     return null;
// // //   };
  
// // //   const togglePreviewExpand = () => {
// // //     setExpandedPreview(!expandedPreview);
// // //   };
  
// // //   const handleSave = () => {
// // //     // Save implementation
// // //     alert("Changes saved!");
// // //   };
  
// // //   const handleReset = () => {
// // //     // Reset implementation
// // //     if (confirm("Reset all changes?")) {
// // //       // Reset logic here
// // //     }
// // //   };
  
// // //   // Render navigation tabs
// // //   const renderTabs = () => {
// // //     const tabs = [
// // //       { id: "theme", label: "Theme" },
// // //       { id: "overlay", label: "Overlay" },
// // //       { id: "content", label: "Content" }
// // //     ];
    
// // //     return (
// // //       <div className="flex border-b border-neutral-200 bg-white">
// // //         {tabs.map(tab => (
// // //           <button
// // //             key={tab.id}
// // //             className={`px-4 py-3 text-sm font-medium relative ${
// // //               activeSection === tab.id 
// // //                 ? "text-primary-600 border-b-2 border-primary-600" 
// // //                 : "text-neutral-600 hover:text-neutral-800"
// // //             }`}
// // //             onClick={() => setActiveSection(tab.id)}
// // //           >
// // //             {tab.label}
// // //             {modifiedSections[tab.id] && (
// // //               <span className="absolute -top-1 -right-1">
// // //                 <CheckCircle className="w-3 h-3 text-green-500" />
// // //               </span>
// // //             )}
// // //           </button>
// // //         ))}
// // //       </div>
// // //     );
// // //   };
  
// // //   // Render theme settings form
// // //   const renderThemeSettings = () => {
// // //     if (activeSection !== "theme") return null;
    
// // //     return (
// // //       <div className="p-4">
// // //         <div className="mb-4">
// // //           <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
// // //             Color Theme
// // //           </label>
// // //           <div className="flex space-x-2">
// // //             <button
// // //               className={`w-8 h-8 rounded-full border-2 ${formValues.themeColor === "default" ? "border-primary-600 ring-2 ring-primary-300" : "border-neutral-300"} bg-neutral-700`}
// // //               aria-label="Default theme"
// // //             ></button>
// // //             <button
// // //               className={`w-8 h-8 rounded-full border-2 ${formValues.themeColor === "blue" ? "border-primary-600 ring-2 ring-primary-300" : "border-neutral-300"} bg-blue-600`}
// // //               aria-label="Blue theme"
// // //             ></button>
// // //             <button
// // //               className={`w-8 h-8 rounded-full border-2 ${formValues.themeColor === "purple" ? "border-primary-600 ring-2 ring-primary-300" : "border-neutral-300"} bg-purple-600`}
// // //               aria-label="Purple theme"
// // //             ></button>
// // //             <button
// // //               className={`w-8 h-8 rounded-full border-2 ${formValues.themeColor === "green" ? "border-primary-600 ring-2 ring-primary-300" : "border-neutral-300"} bg-green-600`}
// // //               aria-label="Green theme"
// // //             ></button>
// // //             <button
// // //               className={`w-8 h-8 rounded-full border-2 ${formValues.themeColor === "red" ? "border-primary-600 ring-2 ring-primary-300" : "border-neutral-300"} bg-red-600`}
// // //               aria-label="Red theme"
// // //             ></button>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     );
// // //   };
  
// // //   // Render overlay settings form
// // //   const renderOverlaySettings = () => {
// // //     if (activeSection !== "overlay") return null;
    
// // //     return (
// // //       <div className="p-4">
// // //         <div className="grid grid-cols-2 gap-4 mb-4">
// // //           <div>
// // //             <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
// // //               Start Position (vh)
// // //             </label>
// // //             <input
// // //               type="number"
// // //               name="overlayStartPosition"
// // //               value={formValues.overlayStartPosition}
// // //               onChange={handleChange}
// // //               className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
// // //               min="0"
// // //               max="100"
// // //             />
// // //           </div>

// // //           <div>
// // //             <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
// // //               Min Position (vh)
// // //             </label>
// // //             <input
// // //               type="number"
// // //               name="overlayMinPosition"
// // //               value={formValues.overlayMinPosition}
// // //               onChange={handleChange}
// // //               className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
// // //               min="0"
// // //               max="100"
// // //             />
// // //           </div>
// // //         </div>

// // //         <div className="grid grid-cols-2 gap-4 mb-4">
// // //           <div>
// // //             <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
// // //               Max Scroll Height (px)
// // //             </label>
// // //             <input
// // //               type="number"
// // //               name="maxScrollHeight"
// // //               value={formValues.maxScrollHeight}
// // //               onChange={handleChange}
// // //               className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
// // //               min="1"
// // //               max="1000"
// // //             />
// // //           </div>

// // //           <div>
// // //             <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
// // //               Transition Duration (s)
// // //             </label>
// // //             <input
// // //               type="number"
// // //               name="transitionDuration"
// // //               value={formValues.transitionDuration}
// // //               onChange={handleChange}
// // //               className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
// // //               min="0"
// // //               max="2"
// // //               step="0.01"
// // //             />
// // //           </div>
// // //         </div>

// // //         <div className="flex items-center mb-4">
// // //           <input
// // //             type="checkbox"
// // //             id="useEasing"
// // //             name="useEasing"
// // //             checked={formValues.useEasing}
// // //             onChange={handleChange}
// // //             className="h-4 w-4 text-primary-600 dark:text-primary-500 rounded"
// // //           />
// // //           <label
// // //             htmlFor="useEasing"
// // //             className="ml-2 text-sm font-medium text-neutral-700 dark:text-neutral-600"
// // //           >
// // //             Use Easing Effect
// // //           </label>
// // //         </div>
// // //       </div>
// // //     );
// // //   };
  
// // //   // Render content settings form
// // //   const renderContentSettings = () => {
// // //     if (activeSection !== "content") return null;
    
// // //     return (
// // //       <div className="p-4">
// // //         <div className="mb-4">
// // //           <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
// // //             Bride's Name
// // //           </label>
// // //           <input
// // //             type="text"
// // //             name="brideName"
// // //             value={formValues.brideName}
// // //             onChange={handleChange}
// // //             className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
// // //           />
// // //         </div>

// // //         <div className="mb-4">
// // //           <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
// // //             Groom's Name
// // //           </label>
// // //           <input
// // //             type="text"
// // //             name="groomName"
// // //             value={formValues.groomName}
// // //             onChange={handleChange}
// // //             className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
// // //           />
// // //         </div>

// // //         <div className="grid grid-cols-2 gap-4 mb-4">
// // //           <div>
// // //             <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
// // //               Ceremony Date
// // //             </label>
// // //             <input
// // //               type="text"
// // //               name="ceremonyDate"
// // //               value={formValues.ceremonyDate}
// // //               onChange={handleChange}
// // //               className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
// // //             />
// // //           </div>

// // //           <div>
// // //             <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
// // //               Ceremony Time
// // //             </label>
// // //             <input
// // //               type="text"
// // //               name="ceremonyTime"
// // //               value={formValues.ceremonyTime}
// // //               onChange={handleChange}
// // //               className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
// // //             />
// // //           </div>
// // //         </div>
        
// // //         <div className="mb-4">
// // //           <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
// // //             Venue Name
// // //           </label>
// // //           <input
// // //             type="text"
// // //             name="venueName"
// // //             value={formValues.venueName}
// // //             onChange={handleChange}
// // //             className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
// // //           />
// // //         </div>

// // //         <div className="mb-4">
// // //           <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
// // //             Venue Address
// // //           </label>
// // //           <input
// // //             type="text"
// // //             name="venueAddress"
// // //             value={formValues.venueAddress}
// // //             onChange={handleChange}
// // //             className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
// // //           />
// // //         </div>
// // //       </div>
// // //     );
// // //   };
  
// // //   const renderPreview = () => {
// // //     return (
// // //       <div className="flex flex-col h-full">
// // //         <div className="bg-primary-600 text-white p-2 flex items-center justify-between">
// // //           <h2 className="text-sm font-bold">Live Preview</h2>
// // //           <div className="flex items-center space-x-2">
// // //             <div className="flex bg-primary-700 rounded overflow-hidden">
// // //               <button
// // //                 className={`px-2 py-1 text-xs ${previewMode === 'mobile' ? 'bg-primary-500' : 'bg-transparent'}`}
// // //                 onClick={() => setPreviewMode('mobile')}
// // //               >
// // //                 Mobile
// // //               </button>
// // //               <button
// // //                 className={`px-2 py-1 text-xs ${previewMode === 'tablet' ? 'bg-primary-500' : 'bg-transparent'}`}
// // //                 onClick={() => setPreviewMode('tablet')}
// // //               >
// // //                 Tablet
// // //               </button>
// // //             </div>
// // //             <button
// // //               onClick={togglePreviewExpand}
// // //               className="text-white p-1 rounded hover:bg-primary-700"
// // //             >
// // //               {expandedPreview ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
// // //             </button>
// // //           </div>
// // //         </div>
        
// // //         {/* Preview Content */}
// // //         <div className="flex-1 bg-neutral-800 flex items-center justify-center p-2">
// // //           <div className="bg-neutral-900 rounded-2xl overflow-hidden shadow-xl border-8 border-neutral-700 max-h-full w-auto">
// // //             <div className="absolute top-0 z-30 w-full flex justify-center">
// // //               <div className="w-24 h-4 bg-neutral-700 rounded-b-xl"></div>
// // //             </div>
            
// // //             {/* This would be your actual preview component */}
// // //             <div className="h-full w-full min-h-64 flex items-center justify-center text-white text-center">
// // //               <div className="p-8">
// // //                 <h1 className="text-3xl font-serif mb-2">
// // //                   {formValues.brideName} & {formValues.groomName}
// // //                 </h1>
// // //                 <div className="bg-purple-600 text-white inline-block px-4 py-1 rounded-full mt-4">
// // //                   {formValues.ceremonyDate}
// // //                 </div>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     );
// // //   };
  
// // //   return (
// // //     <div className="flex flex-col h-screen bg-neutral-100">
// // //       {/* Main header with app title and action buttons */}
// // //       <div className="bg-white border-b border-neutral-200 px-4 py-2 flex items-center justify-between">
// // //         <h1 className="text-lg font-semibold text-neutral-800">Wedding Invitation Editor</h1>
        
// // //         <div className="flex space-x-3">
// // //           <button
// // //             onClick={handleReset}
// // //             className="bg-neutral-200 text-neutral-800 px-3 py-1 text-sm rounded hover:bg-neutral-300 transition-colors flex items-center"
// // //           >
// // //             <RotateCcw className="w-3 h-3 mr-1" />
// // //             Reset
// // //           </button>
// // //           <button
// // //             onClick={handleSave}
// // //             className="bg-primary-600 text-white px-3 py-1 text-sm rounded hover:bg-primary-700 transition-colors flex items-center"
// // //           >
// // //             <Save className="w-3 h-3 mr-1" />
// // //             Save
// // //           </button>
// // //         </div>
// // //       </div>
      
// // //       {/* Adaptive Layout Container */}
// // //       <div 
// // //         className={`flex flex-1 ${orientation === 'portrait' ? 'flex-col' : 'flex-row'} overflow-hidden`}
// // //       >
// // //         {/* Editor Section */}
// // //         {!expandedPreview && (
// // //           <div 
// // //             className={`bg-white border-r border-neutral-200 overflow-hidden flex flex-col`}
// // //             style={{
// // //               width: layoutConfig.editorWidth,
// // //               height: layoutConfig.editorHeight
// // //             }}
// // //           >
// // //             {/* Tabs Navigation */}
// // //             {renderTabs()}
            
// // //             {/* Active Section Content - Scrollable Area */}
// // //             <div className="flex-1 overflow-y-auto">
// // //               {renderThemeSettings()}
// // //               {renderOverlaySettings()}
// // //               {renderContentSettings()}
// // //             </div>
// // //           </div>
// // //         )}
        
// // //         {/* Preview Section */}
// // //         <div 
// // //           className="overflow-hidden"
// // //           style={{
// // //             width: layoutConfig.previewWidth,
// // //             height: layoutConfig.previewHeight
// // //           }}
// // //         >
// // //           {renderPreview()}
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// export default TabletWeddingEditor;
import React, { useState, useEffect, useRef, createContext } from "react";
import BackgroundCarousel from "../../../invitation/BackgroundCarousel";
import Header from "../../../invitation/Header";
import DesktopNavigation from "../../../invitation/DesktopNavigation";
import BottomNavBar from "../../../invitation/BottomNavBar";
import ContentOverlay from "../../../invitation/ContentOverlay";
import "./editorStyles.css";

// Use the WeddingSettingsContext from the parent component
import { WeddingSettingsContext } from "./EventEditor";
import { WeddingInvitationWrapper } from "./MobileWeddingEditor";

// // const TabletWeddingEditor = () => {
// //   // Default values
// //   const defaultValues = {
// //     overlayStartPosition: 70,
// //     overlayMinPosition: 15,
// //     maxScrollHeight: 300,
// //     transitionDuration: 0.05,
// //     useEasing: true,
// //     brideName: "Deborah",
// //     groomName: "'Damilare",
// //     ceremonyDate: "April 26, 2025",
// //     ceremonyTime: "2:00 PM",
// //     venueName: "St. Paul's Cathedral",
// //     venueAddress: "123 Church Road, Lagos",
// //     backgroundImages: [
// //       "/api/placeholder/800/1200",
// //       "/api/placeholder/800/1200",
// //       "/api/placeholder/800/1200",
// //     ],
// //     storyParagraph1:
// //       "Deborah and 'Damilare's journey began three years ago when they met at a mutual friend's birthday celebration. What started as a casual conversation blossomed into a beautiful relationship built on love, trust, and shared values.",
// //     storyParagraph2:
// //       "After two wonderful years together, 'Damilare proposed during a surprise getaway to Zanzibar. Now, they invite you to join them as they begin their forever journey together.",
// //     themeColor: "default", // Default theme color
// //   };

// //   // State for form values
// //   const [formValues, setFormValues] = useState(defaultValues);

// //   // State for active section
// //   const [activeSection, setActiveSection] = useState("theme");

// //   // State to track which sections have been modified
// //   const [modifiedSections, setModifiedSections] = useState({
// //     theme: false,
// //     overlay: false,
// //     content: false,
// //   });

// //   // State for split view mode
// //   const [splitView, setSplitView] = useState(true);

// //   // Handle form field changes
// //   const handleChange = (e) => {
// //     const { name, value, type, checked } = e.target;

// //     setFormValues((prev) => ({
// //       ...prev,
// //       [name]:
// //         type === "checkbox"
// //           ? checked
// //           : type === "number"
// //           ? parseFloat(value)
// //           : value,
// //     }));

// //     // Update modified sections
// //     if (name.includes("theme") || name === "themeColor") {
// //       setModifiedSections((prev) => ({ ...prev, theme: true }));
// //     } else if (
// //       name.includes("overlay") ||
// //       name === "maxScrollHeight" ||
// //       name === "transitionDuration" ||
// //       name === "useEasing"
// //     ) {
// //       setModifiedSections((prev) => ({ ...prev, overlay: true }));
// //     } else {
// //       setModifiedSections((prev) => ({ ...prev, content: true }));
// //     }
// //   };

// //   // Handle background image changes
// //   const handleBackgroundImageChange = (index, value) => {
// //     setFormValues((prev) => {
// //       const newBackgroundImages = [...prev.backgroundImages];
// //       newBackgroundImages[index] = value;
// //       return {
// //         ...prev,
// //         backgroundImages: newBackgroundImages,
// //       };
// //     });
// //     setModifiedSections((prev) => ({ ...prev, content: true }));
// //   };

// //   // Reset to defaults
// //   const handleReset = () => {
// //     if (window.confirm("Reset all changes to default values?")) {
// //       setFormValues(defaultValues);
// //       setModifiedSections({ theme: false, overlay: false, content: false });
// //     }
// //   };

// //   // Handle theme change
// //   const handleThemeChange = (theme) => {
// //     setFormValues((prev) => ({
// //       ...prev,
// //       themeColor: theme,
// //     }));
// //     setModifiedSections((prev) => ({ ...prev, theme: true }));
// //   };

// //   const handleSaveChanges = () => {
// //     // Here you would implement saving the form values
// //     console.log("Saving changes:", formValues);

// //     // Show a success message
// //     alert("Changes saved successfully!");
// //   };

// //   // Toggle split view mode
// //   const toggleSplitView = () => {
// //     setSplitView(!splitView);
// //   };

// //   // Generate theme class based on selected theme
// //   const getThemeClass = () => {
// //     switch (formValues.themeColor) {
// //       case "blue":
// //         return "theme-blue";
// //       case "purple":
// //         return "theme-purple";
// //       case "green":
// //         return "theme-green";
// //       case "red":
// //         return "theme-red";
// //       default:
// //         return "";
// //     }
// //   };

// //   // Custom styled BottomNavBar with proper centering for preview
// //   const CenteredBottomNavBar = (props) => {
// //     return (
// //       <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-[90%]">
// //         <BottomNavBar {...props} />
// //       </div>
// //     );
// //   };

// //   return (
// //     <div
// //       className={`flex flex-col h-screen bg-neutral-100 dark:bg-neutral-50 ${getThemeClass()}`}
// //     >
// //       {/* Top Header Bar */}
// //       <div className="bg-white dark:bg-neutral-50 border-b border-neutral-200 dark:border-neutral-200 p-3 flex items-center justify-between">
// //         <h2 className="text-lg font-semibold text-neutral-800 dark:text-neutral-700">
// //           Wedding Invitation Editor
// //         </h2>
        
// //         {/* Split View Toggle */}
// //         <div className="flex items-center">
// //           <button
// //             onClick={toggleSplitView}
// //             className={`flex items-center mr-4 ${
// //               splitView 
// //                 ? "text-primary-600 dark:text-primary-500" 
// //                 : "text-neutral-500 dark:text-neutral-400"
// //             }`}
// //           >
// //             <svg
// //               xmlns="http://www.w3.org/2000/svg"
// //               className="h-5 w-5 mr-1"
// //               viewBox="0 0 20 20"
// //               fill="currentColor"
// //             >
// //               <path
// //                 fillRule="evenodd"
// //                 d="M10 3a1 1 0 011 1v12a1 1 0 11-2 0V4a1 1 0 011-1z"
// //                 clipRule="evenodd"
// //               />
// //               <path
// //                 fillRule="evenodd"
// //                 d="M3 7a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 13a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
// //                 clipRule="evenodd"
// //               />
// //             </svg>
// //             <span className="hidden sm:inline">Split View</span>
// //           </button>
          
// //           <button
// //             onClick={handleSaveChanges}
// //             className="bg-primary-800 dark:bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-900 dark:hover:bg-primary-500 transition-colors text-sm"
// //           >
// //             Save Changes
// //           </button>
// //         </div>
// //       </div>

// //       {/* Main Content Area - Split or Full based on state */}
// //       <div className="flex-1 flex overflow-hidden">
// //         {/* Editor Panel - Takes full width in full editor mode, or left half in split view */}
// //         <div
// //           className={`${
// //             splitView ? "w-1/2 border-r border-neutral-200 dark:border-neutral-200" : "w-full"
// //           } flex flex-col overflow-hidden`}
// //         >
// //           {/* Tab Navigation */}
// //           <div className="bg-white dark:bg-neutral-50 border-b border-neutral-200 dark:border-neutral-200 flex px-2">
// //             <button
// //               onClick={() => setActiveSection("theme")}
// //               className={`flex items-center py-3 px-4 ${
// //                 activeSection === "theme"
// //                   ? "text-primary-600 dark:text-primary-500 border-b-2 border-primary-600 dark:border-primary-500"
// //                   : "text-neutral-600 dark:text-neutral-500"
// //               }`}
// //             >
// //               <span className="flex items-center">
// //                 Theme
// //                 {modifiedSections.theme && (
// //                   <span className="ml-2 w-2 h-2 bg-green-500 rounded-full"></span>
// //                 )}
// //               </span>
// //             </button>
            
// //             <button
// //               onClick={() => setActiveSection("overlay")}
// //               className={`flex items-center py-3 px-4 ${
// //                 activeSection === "overlay"
// //                   ? "text-primary-600 dark:text-primary-500 border-b-2 border-primary-600 dark:border-primary-500"
// //                   : "text-neutral-600 dark:text-neutral-500"
// //               }`}
// //             >
// //               <span className="flex items-center">
// //                 Overlay
// //                 {modifiedSections.overlay && (
// //                   <span className="ml-2 w-2 h-2 bg-green-500 rounded-full"></span>
// //                 )}
// //               </span>
// //             </button>
            
// //             <button
// //               onClick={() => setActiveSection("content")}
// //               className={`flex items-center py-3 px-4 ${
// //                 activeSection === "content"
// //                   ? "text-primary-600 dark:text-primary-500 border-b-2 border-primary-600 dark:border-primary-500"
// //                   : "text-neutral-600 dark:text-neutral-500"
// //               }`}
// //             >
// //               <span className="flex items-center">
// //                 Content
// //                 {modifiedSections.content && (
// //                   <span className="ml-2 w-2 h-2 bg-green-500 rounded-full"></span>
// //                 )}
// //               </span>
// //             </button>
// //           </div>

// //           {/* Form Content - Depends on active section */}
// //           <div className="flex-1 overflow-y-auto p-4">
// //             {/* Theme Settings Form */}
// //             {activeSection === "theme" && (
// //               <div className="bg-white dark:bg-neutral-50 rounded-lg shadow-sm border border-neutral-200 dark:border-neutral-200 p-4">
// //                 <h3 className="text-lg font-semibold mb-4 text-neutral-700 dark:text-neutral-700">
// //                   Theme Settings
// //                 </h3>
                
// //                 <div className="mb-4">
// //                   <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
// //                     Color Theme
// //                   </label>
// //                   <div className="flex space-x-3">
// //                     <button
// //                       onClick={() => handleThemeChange("default")}
// //                       className={`w-10 h-10 rounded-full border-2 ${
// //                         formValues.themeColor === "default"
// //                           ? "border-primary-600 ring-2 ring-primary-300"
// //                           : "border-neutral-300"
// //                       } bg-neutral-700`}
// //                       aria-label="Default theme"
// //                     ></button>
// //                     <button
// //                       onClick={() => handleThemeChange("blue")}
// //                       className={`w-10 h-10 rounded-full border-2 ${
// //                         formValues.themeColor === "blue"
// //                           ? "border-primary-600 ring-2 ring-primary-300"
// //                           : "border-neutral-300"
// //                       } bg-blue-600`}
// //                       aria-label="Blue theme"
// //                     ></button>
// //                     <button
// //                       onClick={() => handleThemeChange("purple")}
// //                       className={`w-10 h-10 rounded-full border-2 ${
// //                         formValues.themeColor === "purple"
// //                           ? "border-primary-600 ring-2 ring-primary-300"
// //                           : "border-neutral-300"
// //                       } bg-purple-600`}
// //                       aria-label="Purple theme"
// //                     ></button>
// //                     <button
// //                       onClick={() => handleThemeChange("green")}
// //                       className={`w-10 h-10 rounded-full border-2 ${
// //                         formValues.themeColor === "green"
// //                           ? "border-primary-600 ring-2 ring-primary-300"
// //                           : "border-neutral-300"
// //                       } bg-green-600`}
// //                       aria-label="Green theme"
// //                     ></button>
// //                     <button
// //                       onClick={() => handleThemeChange("red")}
// //                       className={`w-10 h-10 rounded-full border-2 ${
// //                         formValues.themeColor === "red"
// //                           ? "border-primary-600 ring-2 ring-primary-300"
// //                           : "border-neutral-300"
// //                       } bg-red-600`}
// //                       aria-label="Red theme"
// //                     ></button>
// //                   </div>
// //                 </div>
// //               </div>
// //             )}

// //             {/* Overlay Settings Form */}
// //             {activeSection === "overlay" && (
// //               <div className="bg-white dark:bg-neutral-50 rounded-lg shadow-sm border border-neutral-200 dark:border-neutral-200 p-4">
// //                 <h3 className="text-lg font-semibold mb-4 text-neutral-700 dark:text-neutral-700">
// //                   Overlay Behavior
// //                 </h3>

// //                 <div className="grid grid-cols-2 gap-4 mb-4">
// //                   <div>
// //                     <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
// //                       Start Position (vh)
// //                     </label>
// //                     <input
// //                       type="number"
// //                       name="overlayStartPosition"
// //                       value={formValues.overlayStartPosition}
// //                       onChange={handleChange}
// //                       className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
// //                       min="0"
// //                       max="100"
// //                     />
// //                   </div>

// //                   <div>
// //                     <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
// //                       Min Position (vh)
// //                     </label>
// //                     <input
// //                       type="number"
// //                       name="overlayMinPosition"
// //                       value={formValues.overlayMinPosition}
// //                       onChange={handleChange}
// //                       className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
// //                       min="0"
// //                       max="100"
// //                     />
// //                   </div>
// //                 </div>

// //                 <div className="grid grid-cols-2 gap-4 mb-4">
// //                   <div>
// //                     <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
// //                       Max Scroll Height (px)
// //                     </label>
// //                     <input
// //                       type="number"
// //                       name="maxScrollHeight"
// //                       value={formValues.maxScrollHeight}
// //                       onChange={handleChange}
// //                       className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
// //                       min="1"
// //                       max="1000"
// //                     />
// //                   </div>

// //                   <div>
// //                     <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
// //                       Transition Duration (s)
// //                     </label>
// //                     <input
// //                       type="number"
// //                       name="transitionDuration"
// //                       value={formValues.transitionDuration}
// //                       onChange={handleChange}
// //                       className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
// //                       min="0"
// //                       max="2"
// //                       step="0.01"
// //                     />
// //                   </div>
// //                 </div>

// //                 <div className="flex items-center mb-4">
// //                   <input
// //                     type="checkbox"
// //                     id="useEasing"
// //                     name="useEasing"
// //                     checked={formValues.useEasing}
// //                     onChange={handleChange}
// //                     className="h-4 w-4 text-primary-600 dark:text-primary-500 rounded"
// //                   />
// //                   <label
// //                     htmlFor="useEasing"
// //                     className="ml-2 text-sm font-medium text-neutral-700 dark:text-neutral-600"
// //                   >
// //                     Use Easing Effect
// //                   </label>
// //                 </div>
// //               </div>
// //             )}

// //             {/* Content Settings Form */}
// //             {activeSection === "content" && (
// //               <div className="bg-white dark:bg-neutral-50 rounded-lg shadow-sm border border-neutral-200 dark:border-neutral-200 p-4">
// //                 <h3 className="text-lg font-semibold mb-4 text-neutral-700 dark:text-neutral-700">
// //                   Content Settings
// //                 </h3>

// //                 <div className="grid grid-cols-2 gap-4 mb-4">
// //                   <div>
// //                     <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
// //                       Bride's Name
// //                     </label>
// //                     <input
// //                       type="text"
// //                       name="brideName"
// //                       value={formValues.brideName}
// //                       onChange={handleChange}
// //                       className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
// //                     />
// //                   </div>

// //                   <div>
// //                     <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
// //                       Groom's Name
// //                     </label>
// //                     <input
// //                       type="text"
// //                       name="groomName"
// //                       value={formValues.groomName}
// //                       onChange={handleChange}
// //                       className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
// //                     />
// //                   </div>
// //                 </div>

// //                 <div className="grid grid-cols-2 gap-4 mb-4">
// //                   <div>
// //                     <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
// //                       Ceremony Date
// //                     </label>
// //                     <input
// //                       type="text"
// //                       name="ceremonyDate"
// //                       value={formValues.ceremonyDate}
// //                       onChange={handleChange}
// //                       className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
// //                     />
// //                   </div>

// //                   <div>
// //                     <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
// //                       Ceremony Time
// //                     </label>
// //                     <input
// //                       type="text"
// //                       name="ceremonyTime"
// //                       value={formValues.ceremonyTime}
// //                       onChange={handleChange}
// //                       className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
// //                     />
// //                   </div>
// //                 </div>

// //                 <div className="mb-4">
// //                   <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
// //                     Venue Name
// //                   </label>
// //                   <input
// //                     type="text"
// //                     name="venueName"
// //                     value={formValues.venueName}
// //                     onChange={handleChange}
// //                     className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
// //                   />
// //                 </div>

// //                 <div className="mb-4">
// //                   <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
// //                     Venue Address
// //                   </label>
// //                   <input
// //                     type="text"
// //                     name="venueAddress"
// //                     value={formValues.venueAddress}
// //                     onChange={handleChange}
// //                     className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
// //                   />
// //                 </div>

// //                 <div className="mb-4">
// //                   <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
// //                     Background Images
// //                   </label>
// //                   <div className="space-y-2">
// //                     {formValues.backgroundImages.map((image, index) => (
// //                       <input
// //                         key={index}
// //                         type="text"
// //                         value={image}
// //                         onChange={(e) =>
// //                           handleBackgroundImageChange(index, e.target.value)
// //                         }
// //                         className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600 mb-2"
// //                         placeholder={`Background Image ${index + 1}`}
// //                       />
// //                     ))}
// //                   </div>
// //                 </div>

// //                 <div className="mb-4">
// //                   <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
// //                     Story (First Paragraph)
// //                   </label>
// //                   <textarea
// //                     name="storyParagraph1"
// //                     value={formValues.storyParagraph1}
// //                     onChange={handleChange}
// //                     className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
// //                     rows="3"
// //                   />
// //                 </div>

// //                 <div className="mb-4">
// //                   <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
// //                     Story (Second Paragraph)
// //                   </label>
// //                   <textarea
// //                     name="storyParagraph2"
// //                     value={formValues.storyParagraph2}
// //                     onChange={handleChange}
// //                     className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
// //                     rows="3"
// //                   />
// //                 </div>
// //               </div>
// //             )}
// //           </div>

// //           {/* Bottom Action Bar - only visible when not in split view */}
// //           {!splitView && (
// //             <div className="bg-white dark:bg-neutral-50 border-t border-neutral-200 dark:border-neutral-200 p-3 flex justify-between">
// //               <button
// //                 onClick={handleReset}
// //                 className="bg-neutral-300 dark:bg-neutral-200 text-neutral-800 dark:text-neutral-700 px-4 py-2 rounded hover:bg-neutral-400 dark:hover:bg-neutral-300 transition-colors"
// //               >
// //                 Reset to Default
// //               </button>
              
// //               <div className="flex space-x-3">
// //                 <button
// //                   onClick={toggleSplitView}
// //                   className="border border-primary-600 dark:border-primary-500 text-primary-600 dark:text-primary-500 px-4 py-2 rounded hover:bg-primary-50 dark:hover:bg-primary-900 transition-colors"
// //                 >
// //                   Show Preview
// //                 </button>
// //                 <button
// //                   onClick={handleSaveChanges}
// //                   className="bg-primary-800 dark:bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-900 dark:hover:bg-primary-500 transition-colors"
// //                 >
// //                   Save Changes
// //                 </button>
// //               </div>
// //             </div>
// //           )}
// //         </div>

// //         {/* Preview Panel - Only visible in split view mode */}
// //         {splitView && (
// //           <div className="w-1/2 bg-neutral-800 dark:bg-neutral-50 flex flex-col">
// //             {/* Preview Header */}
// //             <div className="bg-primary-600 dark:bg-primary-500 text-white p-3 flex items-center justify-between">
// //               <h2 className="text-base font-bold">Live Preview</h2>
// //               <div className="text-xs flex items-center space-x-2">
// //                 <span className="px-2 py-1 bg-primary-700 dark:bg-primary-600 rounded">
// //                   Tablet View
// //                 </span>
// //               </div>
// //             </div>

// //             {/* Centered Preview Container with Device Frame */}
// //             <div className="flex-1 flex items-center justify-center p-4 bg-neutral-900 dark:bg-neutral-100">
// //               <div
// //                 className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-neutral-700 dark:border-neutral-300"
// //                 style={{
// //                   width: "768px",
// //                   height: "1024px",
// //                   maxHeight: "80vh",
// //                   transform: "scale(0.75)",
// //                   transformOrigin: "center"
// //                 }}
// //               >
// //                 {/* Device Frame Elements */}
// //                 <div className="absolute top-0 z-30 w-full flex justify-center">
// //                   <div className="w-32 h-6 bg-neutral-700 dark:bg-neutral-300 rounded-b-xl"></div>
// //                 </div>

// //                 {/* Wedding Invitation Container */}
// //                 <div className="absolute inset-0 overflow-hidden">
// //                   <WeddingInvitationWrapper
// //                     settings={{
// //                       couple: {
// //                         bride: formValues.brideName,
// //                         groom: formValues.groomName,
// //                       },
// //                       ceremony: {
// //                         date: formValues.ceremonyDate,
// //                         time: formValues.ceremonyTime,
// //                         venue: formValues.venueName,
// //                         address: formValues.venueAddress,
// //                       },
// //                       overlay: {
// //                         startPosition: formValues.overlayStartPosition,
// //                         minPosition: formValues.overlayMinPosition,
// //                         maxScrollHeight: formValues.maxScrollHeight,
// //                         transitionDuration: formValues.transitionDuration,
// //                         useEasing: formValues.useEasing,
// //                       },
// //                       content: {
// //                         storyParagraph1: formValues.storyParagraph1,
// //                         storyParagraph2: formValues.storyParagraph2,
// //                       },
// //                       display: {
// //                         backgroundImages: formValues.backgroundImages,
// //                         isMobile: true, // Use mobile layout for tablets
// //                         isPreview: true,
// //                         themeColor: formValues.themeColor,
// //                       },
// //                     }}
// //                   />
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // // WeddingInvitationWrapper component is already defined in your parent component,
// // // so we're using it from there via the imported WeddingSettingsContext

// // export default TabletWeddingEditor;

// // import React, { useState, useEffect, useRef, createContext } from "react";
// // import BackgroundCarousel from "../../invitation/BackgroundCarousel";
// // import Header from "../../invitation/Header";
// // import DesktopNavigation from "../../invitation/DesktopNavigation";
// // import BottomNavBar from "../../invitation/BottomNavBar";
// // import ContentOverlay from "../../invitation/ContentOverlay";
// // import "./editorStyles.css";

// // Create a context to share wedding invitation settings
// export const TabletWeddingSettingsContext = createContext(null);

// const TabletWeddingEditor = () => {
//   // Default values
//   const defaultValues = {
//     overlayStartPosition: 70,
//     overlayMinPosition: 15,
//     maxScrollHeight: 300,
//     transitionDuration: 0.05,
//     useEasing: true,
//     brideName: "Deborah",
//     groomName: "'Damilare",
//     ceremonyDate: "April 26, 2025",
//     ceremonyTime: "2:00 PM",
//     venueName: "St. Paul's Cathedral",
//     venueAddress: "123 Church Road, Lagos",
//     backgroundImages: [
//       "/api/placeholder/800/1200",
//       "/api/placeholder/800/1200",
//       "/api/placeholder/800/1200",
//     ],
//     storyParagraph1:
//       "Deborah and 'Damilare's journey began three years ago when they met at a mutual friend's birthday celebration. What started as a casual conversation blossomed into a beautiful relationship built on love, trust, and shared values.",
//     storyParagraph2:
//       "After two wonderful years together, 'Damilare proposed during a surprise getaway to Zanzibar. Now, they invite you to join them as they begin their forever journey together.",
//     themeColor: "default", // Default theme color
//   };

//   // State for form values
//   const [formValues, setFormValues] = useState(defaultValues);

//   // State for active section
//   const [activeSection, setActiveSection] = useState("theme");

//   // State to track which sections have been modified
//   const [modifiedSections, setModifiedSections] = useState({
//     theme: false,
//     overlay: false,
//     content: false,
//   });

//   // State for split view mode
//   const [splitView, setSplitView] = useState(true);

//   // Handle form field changes
//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;

//     setFormValues((prev) => ({
//       ...prev,
//       [name]:
//         type === "checkbox"
//           ? checked
//           : type === "number"
//           ? parseFloat(value)
//           : value,
//     }));

//     // Update modified sections
//     if (name.includes("theme") || name === "themeColor") {
//       setModifiedSections((prev) => ({ ...prev, theme: true }));
//     } else if (
//       name.includes("overlay") ||
//       name === "maxScrollHeight" ||
//       name === "transitionDuration" ||
//       name === "useEasing"
//     ) {
//       setModifiedSections((prev) => ({ ...prev, overlay: true }));
//     } else {
//       setModifiedSections((prev) => ({ ...prev, content: true }));
//     }
//   };

//   // Handle background image changes
//   const handleBackgroundImageChange = (index, value) => {
//     setFormValues((prev) => {
//       const newBackgroundImages = [...prev.backgroundImages];
//       newBackgroundImages[index] = value;
//       return {
//         ...prev,
//         backgroundImages: newBackgroundImages,
//       };
//     });
//     setModifiedSections((prev) => ({ ...prev, content: true }));
//   };

//   // Reset to defaults
//   const handleReset = () => {
//     if (window.confirm("Reset all changes to default values?")) {
//       setFormValues(defaultValues);
//       setModifiedSections({ theme: false, overlay: false, content: false });
//     }
//   };

//   // Handle theme change
//   const handleThemeChange = (theme) => {
//     setFormValues((prev) => ({
//       ...prev,
//       themeColor: theme,
//     }));
//     setModifiedSections((prev) => ({ ...prev, theme: true }));
//   };

//   const handleSaveChanges = () => {
//     // Here you would implement saving the form values
//     console.log("Saving changes:", formValues);

//     // Show a success message
//     alert("Changes saved successfully!");
//   };

//   // Toggle split view mode
//   const toggleSplitView = () => {
//     setSplitView(!splitView);
//   };

//   // Generate theme class based on selected theme
//   const getThemeClass = () => {
//     switch (formValues.themeColor) {
//       case "blue":
//         return "theme-blue";
//       case "purple":
//         return "theme-purple";
//       case "green":
//         return "theme-green";
//       case "red":
//         return "theme-red";
//       default:
//         return "";
//     }
//   };

//   // Note: We're using the CenteredBottomNavBar from the TabletWeddingInvitationWrapper

//   return (
//     <div
//       className={`flex flex-col h-screen bg-neutral-100 dark:bg-neutral-50 ${getThemeClass()}`}
//     >
//       {/* Top Header Bar */}
//       <div className="bg-white dark:bg-neutral-50 border-b border-neutral-200 dark:border-neutral-200 p-3 flex items-center justify-between">
//         <h2 className="text-lg font-semibold text-neutral-800 dark:text-neutral-700">
//           Wedding Invitation Editor
//         </h2>
        
//         {/* Split View Toggle */}
//         <div className="flex items-center">
//           <button
//             onClick={toggleSplitView}
//             className={`flex items-center mr-4 ${
//               splitView 
//                 ? "text-primary-600 dark:text-primary-500" 
//                 : "text-neutral-500 dark:text-neutral-400"
//             }`}
//           >
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="h-5 w-5 mr-1"
//               viewBox="0 0 20 20"
//               fill="currentColor"
//             >
//               <path
//                 fillRule="evenodd"
//                 d="M10 3a1 1 0 011 1v12a1 1 0 11-2 0V4a1 1 0 011-1z"
//                 clipRule="evenodd"
//               />
//               <path
//                 fillRule="evenodd"
//                 d="M3 7a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 13a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
//                 clipRule="evenodd"
//               />
//             </svg>
//             <span className="hidden sm:inline">Split View</span>
//           </button>
          
//           <button
//             onClick={handleSaveChanges}
//             className="bg-primary-800 dark:bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-900 dark:hover:bg-primary-500 transition-colors text-sm"
//           >
//             Save Changes
//           </button>
//         </div>
//       </div>

//       {/* Main Content Area - Split or Full based on state */}
//       <div className="flex-1 flex overflow-hidden">
//         {/* Editor Panel - Takes full width in full editor mode, or left half in split view */}
//         <div
//           className={`${
//             splitView ? "w-1/2 border-r border-neutral-200 dark:border-neutral-200" : "w-full"
//           } flex flex-col overflow-hidden`}
//         >
//           {/* Tab Navigation */}
//           <div className="bg-white dark:bg-neutral-50 border-b border-neutral-200 dark:border-neutral-200 flex px-2">
//             <button
//               onClick={() => setActiveSection("theme")}
//               className={`flex items-center py-3 px-4 ${
//                 activeSection === "theme"
//                   ? "text-primary-600 dark:text-primary-500 border-b-2 border-primary-600 dark:border-primary-500"
//                   : "text-neutral-600 dark:text-neutral-500"
//               }`}
//             >
//               <span className="flex items-center">
//                 Theme
//                 {modifiedSections.theme && (
//                   <span className="ml-2 w-2 h-2 bg-green-500 rounded-full"></span>
//                 )}
//               </span>
//             </button>
            
//             <button
//               onClick={() => setActiveSection("overlay")}
//               className={`flex items-center py-3 px-4 ${
//                 activeSection === "overlay"
//                   ? "text-primary-600 dark:text-primary-500 border-b-2 border-primary-600 dark:border-primary-500"
//                   : "text-neutral-600 dark:text-neutral-500"
//               }`}
//             >
//               <span className="flex items-center">
//                 Overlay
//                 {modifiedSections.overlay && (
//                   <span className="ml-2 w-2 h-2 bg-green-500 rounded-full"></span>
//                 )}
//               </span>
//             </button>
            
//             <button
//               onClick={() => setActiveSection("content")}
//               className={`flex items-center py-3 px-4 ${
//                 activeSection === "content"
//                   ? "text-primary-600 dark:text-primary-500 border-b-2 border-primary-600 dark:border-primary-500"
//                   : "text-neutral-600 dark:text-neutral-500"
//               }`}
//             >
//               <span className="flex items-center">
//                 Content
//                 {modifiedSections.content && (
//                   <span className="ml-2 w-2 h-2 bg-green-500 rounded-full"></span>
//                 )}
//               </span>
//             </button>
//           </div>

//           {/* Form Content - Depends on active section */}
//           <div className="flex-1 overflow-y-auto p-4">
//             {/* Theme Settings Form */}
//             {activeSection === "theme" && (
//               <div className="bg-white dark:bg-neutral-50 rounded-lg shadow-sm border border-neutral-200 dark:border-neutral-200 p-4">
//                 <h3 className="text-lg font-semibold mb-4 text-neutral-700 dark:text-neutral-700">
//                   Theme Settings
//                 </h3>
                
//                 <div className="mb-4">
//                   <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
//                     Color Theme
//                   </label>
//                   <div className="flex space-x-3">
//                     <button
//                       onClick={() => handleThemeChange("default")}
//                       className={`w-10 h-10 rounded-full border-2 ${
//                         formValues.themeColor === "default"
//                           ? "border-primary-600 ring-2 ring-primary-300"
//                           : "border-neutral-300"
//                       } bg-neutral-700`}
//                       aria-label="Default theme"
//                     ></button>
//                     <button
//                       onClick={() => handleThemeChange("blue")}
//                       className={`w-10 h-10 rounded-full border-2 ${
//                         formValues.themeColor === "blue"
//                           ? "border-primary-600 ring-2 ring-primary-300"
//                           : "border-neutral-300"
//                       } bg-blue-600`}
//                       aria-label="Blue theme"
//                     ></button>
//                     <button
//                       onClick={() => handleThemeChange("purple")}
//                       className={`w-10 h-10 rounded-full border-2 ${
//                         formValues.themeColor === "purple"
//                           ? "border-primary-600 ring-2 ring-primary-300"
//                           : "border-neutral-300"
//                       } bg-purple-600`}
//                       aria-label="Purple theme"
//                     ></button>
//                     <button
//                       onClick={() => handleThemeChange("green")}
//                       className={`w-10 h-10 rounded-full border-2 ${
//                         formValues.themeColor === "green"
//                           ? "border-primary-600 ring-2 ring-primary-300"
//                           : "border-neutral-300"
//                       } bg-green-600`}
//                       aria-label="Green theme"
//                     ></button>
//                     <button
//                       onClick={() => handleThemeChange("red")}
//                       className={`w-10 h-10 rounded-full border-2 ${
//                         formValues.themeColor === "red"
//                           ? "border-primary-600 ring-2 ring-primary-300"
//                           : "border-neutral-300"
//                       } bg-red-600`}
//                       aria-label="Red theme"
//                     ></button>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Overlay Settings Form */}
//             {activeSection === "overlay" && (
//               <div className="bg-white dark:bg-neutral-50 rounded-lg shadow-sm border border-neutral-200 dark:border-neutral-200 p-4">
//                 <h3 className="text-lg font-semibold mb-4 text-neutral-700 dark:text-neutral-700">
//                   Overlay Behavior
//                 </h3>

//                 <div className="grid grid-cols-2 gap-4 mb-4">
//                   <div>
//                     <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
//                       Start Position (vh)
//                     </label>
//                     <input
//                       type="number"
//                       name="overlayStartPosition"
//                       value={formValues.overlayStartPosition}
//                       onChange={handleChange}
//                       className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
//                       min="0"
//                       max="100"
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
//                       Min Position (vh)
//                     </label>
//                     <input
//                       type="number"
//                       name="overlayMinPosition"
//                       value={formValues.overlayMinPosition}
//                       onChange={handleChange}
//                       className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
//                       min="0"
//                       max="100"
//                     />
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-2 gap-4 mb-4">
//                   <div>
//                     <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
//                       Max Scroll Height (px)
//                     </label>
//                     <input
//                       type="number"
//                       name="maxScrollHeight"
//                       value={formValues.maxScrollHeight}
//                       onChange={handleChange}
//                       className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
//                       min="1"
//                       max="1000"
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
//                       Transition Duration (s)
//                     </label>
//                     <input
//                       type="number"
//                       name="transitionDuration"
//                       value={formValues.transitionDuration}
//                       onChange={handleChange}
//                       className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
//                       min="0"
//                       max="2"
//                       step="0.01"
//                     />
//                   </div>
//                 </div>

//                 <div className="flex items-center mb-4">
//                   <input
//                     type="checkbox"
//                     id="useEasing"
//                     name="useEasing"
//                     checked={formValues.useEasing}
//                     onChange={handleChange}
//                     className="h-4 w-4 text-primary-600 dark:text-primary-500 rounded"
//                   />
//                   <label
//                     htmlFor="useEasing"
//                     className="ml-2 text-sm font-medium text-neutral-700 dark:text-neutral-600"
//                   >
//                     Use Easing Effect
//                   </label>
//                 </div>
//               </div>
//             )}

//             {/* Content Settings Form */}
//             {activeSection === "content" && (
//               <div className="bg-white dark:bg-neutral-50 rounded-lg shadow-sm border border-neutral-200 dark:border-neutral-200 p-4">
//                 <h3 className="text-lg font-semibold mb-4 text-neutral-700 dark:text-neutral-700">
//                   Content Settings
//                 </h3>

//                 <div className="grid grid-cols-2 gap-4 mb-4">
//                   <div>
//                     <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
//                       Bride's Name
//                     </label>
//                     <input
//                       type="text"
//                       name="brideName"
//                       value={formValues.brideName}
//                       onChange={handleChange}
//                       className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
//                       Groom's Name
//                     </label>
//                     <input
//                       type="text"
//                       name="groomName"
//                       value={formValues.groomName}
//                       onChange={handleChange}
//                       className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
//                     />
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-2 gap-4 mb-4">
//                   <div>
//                     <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
//                       Ceremony Date
//                     </label>
//                     <input
//                       type="text"
//                       name="ceremonyDate"
//                       value={formValues.ceremonyDate}
//                       onChange={handleChange}
//                       className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
//                       Ceremony Time
//                     </label>
//                     <input
//                       type="text"
//                       name="ceremonyTime"
//                       value={formValues.ceremonyTime}
//                       onChange={handleChange}
//                       className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
//                     />
//                   </div>
//                 </div>

//                 <div className="mb-4">
//                   <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
//                     Venue Name
//                   </label>
//                   <input
//                     type="text"
//                     name="venueName"
//                     value={formValues.venueName}
//                     onChange={handleChange}
//                     className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
//                   />
//                 </div>

//                 <div className="mb-4">
//                   <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
//                     Venue Address
//                   </label>
//                   <input
//                     type="text"
//                     name="venueAddress"
//                     value={formValues.venueAddress}
//                     onChange={handleChange}
//                     className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
//                   />
//                 </div>

//                 <div className="mb-4">
//                   <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
//                     Background Images
//                   </label>
//                   <div className="space-y-2">
//                     {formValues.backgroundImages.map((image, index) => (
//                       <input
//                         key={index}
//                         type="text"
//                         value={image}
//                         onChange={(e) =>
//                           handleBackgroundImageChange(index, e.target.value)
//                         }
//                         className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600 mb-2"
//                         placeholder={`Background Image ${index + 1}`}
//                       />
//                     ))}
//                   </div>
//                 </div>

//                 <div className="mb-4">
//                   <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
//                     Story (First Paragraph)
//                   </label>
//                   <textarea
//                     name="storyParagraph1"
//                     value={formValues.storyParagraph1}
//                     onChange={handleChange}
//                     className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
//                     rows="3"
//                   />
//                 </div>

//                 <div className="mb-4">
//                   <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
//                     Story (Second Paragraph)
//                   </label>
//                   <textarea
//                     name="storyParagraph2"
//                     value={formValues.storyParagraph2}
//                     onChange={handleChange}
//                     className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
//                     rows="3"
//                   />
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Bottom Action Bar - only visible when not in split view */}
//           {!splitView && (
//             <div className="bg-white dark:bg-neutral-50 border-t border-neutral-200 dark:border-neutral-200 p-3 flex justify-between">
//               <button
//                 onClick={handleReset}
//                 className="bg-neutral-300 dark:bg-neutral-200 text-neutral-800 dark:text-neutral-700 px-4 py-2 rounded hover:bg-neutral-400 dark:hover:bg-neutral-300 transition-colors"
//               >
//                 Reset to Default
//               </button>
              
//               <div className="flex space-x-3">
//                 <button
//                   onClick={toggleSplitView}
//                   className="border border-primary-600 dark:border-primary-500 text-primary-600 dark:text-primary-500 px-4 py-2 rounded hover:bg-primary-50 dark:hover:bg-primary-900 transition-colors"
//                 >
//                   Show Preview
//                 </button>
//                 <button
//                   onClick={handleSaveChanges}
//                   className="bg-primary-800 dark:bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-900 dark:hover:bg-primary-500 transition-colors"
//                 >
//                   Save Changes
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Preview Panel - Only visible in split view mode */}
//         {splitView && (
//           <div className="w-1/2 bg-neutral-800 dark:bg-neutral-50 flex flex-col">
//             {/* Preview Header */}
//             <div className="bg-primary-600 dark:bg-primary-500 text-white p-3 flex items-center justify-between">
//               <h2 className="text-base font-bold">Live Preview</h2>
//               <div className="text-xs flex items-center space-x-2">
//                 <span className="px-2 py-1 bg-primary-700 dark:bg-primary-600 rounded">
//                   Tablet View
//                 </span>
//               </div>
//             </div>

//             {/* Centered Preview Container with Device Frame */}
//             <div className="flex-1 flex items-center justify-center p-4 bg-neutral-900 dark:bg-neutral-100">
//               <div
//                 className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-neutral-700 dark:border-neutral-300"
//                 style={{
//                   width: "768px",
//                   height: "1024px",
//                   maxHeight: "80vh",
//                   transform: "scale(0.75)",
//                   transformOrigin: "center"
//                 }}
//               >
//                 {/* Device Frame Elements */}
//                 <div className="absolute top-0 z-30 w-full flex justify-center">
//                   <div className="w-32 h-6 bg-neutral-700 dark:bg-neutral-300 rounded-b-xl"></div>
//                 </div>

//                 {/* Wedding Invitation Container */}
//                 <div className="absolute inset-0 overflow-hidden">
//                   <TabletWeddingInvitationWrapper
//                     settings={{
//                       couple: {
//                         bride: formValues.brideName,
//                         groom: formValues.groomName,
//                       },
//                       ceremony: {
//                         date: formValues.ceremonyDate,
//                         time: formValues.ceremonyTime,
//                         venue: formValues.venueName,
//                         address: formValues.venueAddress,
//                       },
//                       overlay: {
//                         startPosition: formValues.overlayStartPosition,
//                         minPosition: formValues.overlayMinPosition,
//                         maxScrollHeight: formValues.maxScrollHeight,
//                         transitionDuration: formValues.transitionDuration,
//                         useEasing: formValues.useEasing,
//                       },
//                       content: {
//                         storyParagraph1: formValues.storyParagraph1,
//                         storyParagraph2: formValues.storyParagraph2,
//                       },
//                       display: {
//                         backgroundImages: formValues.backgroundImages,
//                         isMobile: true, // Use mobile layout for tablets
//                         isPreview: true,
//                         themeColor: formValues.themeColor,
//                       },
//                     }}
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// // Define a wrapper component for the wedding invitation within the TabletWeddingEditor
// const TabletWeddingInvitationWrapper = ({ settings }) => {
//   // State for core wedding invitation behavior
//   const [isMobile, setIsMobile] = useState(settings.display.isMobile);
//   const [isDragging, setIsDragging] = useState(false);
//   const [scrollPosition, setScrollPosition] = useState(0);
//   const [headerOpacity, setHeaderOpacity] = useState(1);
//   const [overlayPosition, setOverlayPosition] = useState(settings.overlay.startPosition);
  
//   // Update mobile state when settings change
//   useEffect(() => {
//     setIsMobile(settings.display.isMobile);
//   }, [settings.display.isMobile]);
  
//   // Update overlay position when settings change
//   useEffect(() => {
//     setOverlayPosition(settings.overlay.startPosition);
//   }, [settings.overlay.startPosition]);
  
//   // Refs
//   const contentRef = useRef(null);
//   const rsvpButtonRef = useRef(null);
//   const eventInfoRef = useRef(null);
  
//   // Handle scrolling and calculate overlay position
//   const handleScroll = () => {
//     if (!contentRef.current) return;
    
//     const newScrollPosition = contentRef.current.scrollTop;
//     setScrollPosition(newScrollPosition);
    
//     // Update header opacity based on scroll
//     const opacity = Math.max(0, 1 - newScrollPosition / 150);
//     setHeaderOpacity(opacity);
    
//     // Calculate new overlay position based on scroll
//     const scrollRatio = Math.min(
//       1,
//       newScrollPosition / settings.overlay.maxScrollHeight
//     );
    
//     // Apply easing if enabled
//     let positionRatio = scrollRatio;
//     if (settings.overlay.useEasing) {
//       positionRatio =
//         scrollRatio < 0.5
//           ? 4 * scrollRatio * scrollRatio * scrollRatio
//           : 1 - Math.pow(-2 * scrollRatio + 2, 3) / 2;
//     }
    
//     // Calculate new position
//     const newPosition =
//       settings.overlay.startPosition -
//       positionRatio * (settings.overlay.startPosition - settings.overlay.minPosition);
    
//     setOverlayPosition(newPosition);
//   };
  
//   // Scroll to RSVP section function
//   const scrollToRSVP = () => {
//     if (rsvpButtonRef.current && contentRef.current) {
//       const offset = isMobile ? 100 : 120;
//       const rsvpPosition = rsvpButtonRef.current.offsetTop - offset;
      
//       contentRef.current.scrollTo({
//         top: rsvpPosition,
//         behavior: 'smooth'
//       });
//     }
//   };
  
//   // Set up scroll listener
//   useEffect(() => {
//     if (!contentRef.current) return;
    
//     const currentRef = contentRef.current;
//     currentRef.addEventListener('scroll', handleScroll, { passive: true });
    
//     return () => {
//       currentRef.removeEventListener('scroll', handleScroll);
//     };
//   }, [settings]); // Added settings to dependency array
  
//   // Navigation handler function (simplified version)
//   const scrollToSection = (ref) => {
//     if (ref && ref.current && contentRef.current) {
//       const offset = 80;
//       const elementPosition = ref.current.offsetTop - offset;
      
//       contentRef.current.scrollTo({
//         top: elementPosition,
//         behavior: 'smooth'
//       });
//     }
//   };
  
//   const handleViewOptions = () => {
//     // This would typically show options menu - simplified for demo
//     console.log("View options clicked");
//   };

//   // Create a settings object that combines the form values with the component state
//   const weddingSettings = {
//     ...settings,
//     state: {
//       isMobile,
//       isDragging,
//       scrollPosition,
//       headerOpacity,
//       overlayPosition,
//     },
//     refs: {
//       contentRef,
//       rsvpButtonRef,
//       eventInfoRef
//     },
//     functions: {
//       scrollToRSVP,
//       scrollToSection,
//       handleViewOptions
//     }
//   };

//   // Custom styled BottomNavBar with proper centering
//   const CenteredBottomNavBar = (props) => {
//     return (
//       <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-[90%]">
//         <BottomNavBar {...props} />
//       </div>
//     );
//   };

//   return (
//     <TabletWeddingSettingsContext.Provider value={weddingSettings}>
//       <div className={`flex flex-col h-full w-full overflow-hidden relative mx-auto ${settings.display.themeColor !== 'default' ? `theme-${settings.display.themeColor}` : ''}`}>
//         {/* Background with image carousel */}
//         <BackgroundCarousel 
//           images={settings.display.backgroundImages} 
//           displayTime={6000} 
//           transitionTime={1500} 
//         />

//         {/* Header with couple names and date */}
//         <Header 
//           isMobile={isMobile} 
//           headerOpacity={headerOpacity}
//           brideName={settings.couple.bride}
//           groomName={settings.couple.groom}
//           ceremonyDate={settings.ceremony.date}
//         />

//         {/* Navigation - conditionally rendered based on device type */}
//         {!isMobile && (
//           <DesktopNavigation
//             scrollPosition={scrollPosition}
//             scrollToSection={scrollToSection}
//             scrollToRSVP={scrollToRSVP}
//           />
//         )}
        
//         {/* Use the custom wrapper for BottomNavBar in preview mode */}
//         {isMobile && settings.display.isPreview ? (
//           <CenteredBottomNavBar 
//             scrollToRSVP={scrollToRSVP} 
//             rsvpButtonRef={rsvpButtonRef} 
//           />
//         ) : isMobile ? (
//           <BottomNavBar 
//             scrollToRSVP={scrollToRSVP} 
//             rsvpButtonRef={rsvpButtonRef} 
//           />
//         ) : null}

//         {/* Content Overlay - actual component from your application */}
//         <ContentOverlay
//           contentRef={contentRef}
//           rsvpButtonRef={rsvpButtonRef}
//           eventInfoRef={eventInfoRef}
//           isMobile={isMobile}
//           isDragging={isDragging}
//           overlayPosition={overlayPosition}
//           handleViewOptions={handleViewOptions}
//           storyParagraph1={settings.content.storyParagraph1}
//           storyParagraph2={settings.content.storyParagraph2}
//           venueName={settings.ceremony.venue}
//           venueAddress={settings.ceremony.address}
//           ceremonyTime={settings.ceremony.time}
//           ceremonyDate={settings.ceremony.date}
//         />
//       </div>
//     </TabletWeddingSettingsContext.Provider>
//   );
// };

// export default TabletWeddingEditor;
// import React, { useState, useEffect, useRef, createContext } from "react";
// import BackgroundCarousel from "../../invitation/BackgroundCarousel";
// import Header from "../../invitation/Header";
// import DesktopNavigation from "../../invitation/DesktopNavigation";
// import BottomNavBar from "../../invitation/BottomNavBar";
// import ContentOverlay from "../../invitation/ContentOverlay";
// import "./editorStyles.css";

// Create a context to share wedding invitation settings
export const TabletWeddingSettingsContext = createContext(null);

const TabletWeddingEditor = () => {
  // Default values
  const defaultValues = {
    overlayStartPosition: 70,
    overlayMinPosition: 15,
    maxScrollHeight: 300,
    transitionDuration: 0.05,
    useEasing: true,
    brideName: "Deborah",
    groomName: "'Damilare",
    ceremonyDate: "April 26, 2025",
    ceremonyTime: "2:00 PM",
    venueName: "St. Paul's Cathedral",
    venueAddress: "123 Church Road, Lagos",
    backgroundImages: [
      "/api/placeholder/800/1200",
      "/api/placeholder/800/1200",
      "/api/placeholder/800/1200",
    ],
    storyParagraph1:
      "Deborah and 'Damilare's journey began three years ago when they met at a mutual friend's birthday celebration. What started as a casual conversation blossomed into a beautiful relationship built on love, trust, and shared values.",
    storyParagraph2:
      "After two wonderful years together, 'Damilare proposed during a surprise getaway to Zanzibar. Now, they invite you to join them as they begin their forever journey together.",
    themeColor: "default", // Default theme color
  };

  // State for form values
  const [formValues, setFormValues] = useState(defaultValues);

  // State for active section
  const [activeSection, setActiveSection] = useState("theme");

  // State to track which sections have been modified
  const [modifiedSections, setModifiedSections] = useState({
    theme: false,
    overlay: false,
    content: false,
  });

  // State for split view mode
  const [splitView, setSplitView] = useState(true);

  // Handle form field changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormValues((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : type === "number"
          ? parseFloat(value)
          : value,
    }));

    // Update modified sections
    if (name.includes("theme") || name === "themeColor") {
      setModifiedSections((prev) => ({ ...prev, theme: true }));
    } else if (
      name.includes("overlay") ||
      name === "maxScrollHeight" ||
      name === "transitionDuration" ||
      name === "useEasing"
    ) {
      setModifiedSections((prev) => ({ ...prev, overlay: true }));
    } else {
      setModifiedSections((prev) => ({ ...prev, content: true }));
    }
  };

  // Handle background image changes
  const handleBackgroundImageChange = (index, value) => {
    setFormValues((prev) => {
      const newBackgroundImages = [...prev.backgroundImages];
      newBackgroundImages[index] = value;
      return {
        ...prev,
        backgroundImages: newBackgroundImages,
      };
    });
    setModifiedSections((prev) => ({ ...prev, content: true }));
  };

  // Reset to defaults
  const handleReset = () => {
    if (window.confirm("Reset all changes to default values?")) {
      setFormValues(defaultValues);
      setModifiedSections({ theme: false, overlay: false, content: false });
    }
  };

  // Handle theme change
  const handleThemeChange = (theme) => {
    setFormValues((prev) => ({
      ...prev,
      themeColor: theme,
    }));
    setModifiedSections((prev) => ({ ...prev, theme: true }));
  };

  const handleSaveChanges = () => {
    // Here you would implement saving the form values
    console.log("Saving changes:", formValues);

    // Show a success message
    alert("Changes saved successfully!");
  };

  // Toggle split view mode
  const toggleSplitView = () => {
    setSplitView(!splitView);
  };

  // Generate theme class based on selected theme
  const getThemeClass = () => {
    switch (formValues.themeColor) {
      case "blue":
        return "theme-blue";
      case "purple":
        return "theme-purple";
      case "green":
        return "theme-green";
      case "red":
        return "theme-red";
      default:
        return "";
    }
  };

  // Note: We're using the CenteredBottomNavBar from the TabletWeddingInvitationWrapper

  return (
    <div
      className={`flex flex-col h-screen bg-neutral-100 dark:bg-neutral-50 ${getThemeClass()}`}
    >
      {/* Top Header Bar */}
      <div className="bg-white dark:bg-neutral-50 border-b border-neutral-200 dark:border-neutral-200 p-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-neutral-800 dark:text-neutral-700">
          Wedding Invitation Editor
        </h2>
        
        {/* Split View Toggle */}
        <div className="flex items-center">
          <button
            onClick={toggleSplitView}
            className={`flex items-center mr-4 ${
              splitView 
                ? "text-primary-600 dark:text-primary-500" 
                : "text-neutral-500 dark:text-neutral-400"
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 mr-1"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10 3a1 1 0 011 1v12a1 1 0 11-2 0V4a1 1 0 011-1z"
                clipRule="evenodd"
              />
              <path
                fillRule="evenodd"
                d="M3 7a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 13a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                clipRule="evenodd"
              />
            </svg>
            <span className="hidden sm:inline">Split View</span>
          </button>
          
          <button
            onClick={handleSaveChanges}
            className="bg-primary-800 dark:bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-900 dark:hover:bg-primary-500 transition-colors text-sm"
          >
            Save Changes
          </button>
        </div>
      </div>

      {/* Main Content Area - Split or Full based on state */}
      <div className="flex-1 flex overflow-hidden">
        {/* Editor Panel - Takes full width in full editor mode, or left half in split view */}
        <div
          className={`${
            splitView ? "w-1/2 border-r border-neutral-200 dark:border-neutral-200" : "w-full"
          } flex flex-col overflow-hidden`}
        >
          {/* Tab Navigation */}
          <div className="bg-white dark:bg-neutral-50 border-b border-neutral-200 dark:border-neutral-200 flex px-2">
            <button
              onClick={() => setActiveSection("theme")}
              className={`flex items-center py-3 px-4 ${
                activeSection === "theme"
                  ? "text-primary-600 dark:text-primary-500 border-b-2 border-primary-600 dark:border-primary-500"
                  : "text-neutral-600 dark:text-neutral-500"
              }`}
            >
              <span className="flex items-center">
                Theme
                {modifiedSections.theme && (
                  <span className="ml-2 w-2 h-2 bg-green-500 rounded-full"></span>
                )}
              </span>
            </button>
            
            <button
              onClick={() => setActiveSection("overlay")}
              className={`flex items-center py-3 px-4 ${
                activeSection === "overlay"
                  ? "text-primary-600 dark:text-primary-500 border-b-2 border-primary-600 dark:border-primary-500"
                  : "text-neutral-600 dark:text-neutral-500"
              }`}
            >
              <span className="flex items-center">
                Overlay
                {modifiedSections.overlay && (
                  <span className="ml-2 w-2 h-2 bg-green-500 rounded-full"></span>
                )}
              </span>
            </button>
            
            <button
              onClick={() => setActiveSection("content")}
              className={`flex items-center py-3 px-4 ${
                activeSection === "content"
                  ? "text-primary-600 dark:text-primary-500 border-b-2 border-primary-600 dark:border-primary-500"
                  : "text-neutral-600 dark:text-neutral-500"
              }`}
            >
              <span className="flex items-center">
                Content
                {modifiedSections.content && (
                  <span className="ml-2 w-2 h-2 bg-green-500 rounded-full"></span>
                )}
              </span>
            </button>
          </div>

          {/* Form Content - Depends on active section */}
          <div className="flex-1 overflow-y-auto p-4">
            {/* Theme Settings Form */}
            {activeSection === "theme" && (
              <div className="bg-white dark:bg-neutral-50 rounded-lg shadow-sm border border-neutral-200 dark:border-neutral-200 p-4">
                <h3 className="text-lg font-semibold mb-4 text-neutral-700 dark:text-neutral-700">
                  Theme Settings
                </h3>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
                    Color Theme
                  </label>
                  <div className="flex space-x-3">
                    <button
                      onClick={() => handleThemeChange("default")}
                      className={`w-10 h-10 rounded-full border-2 ${
                        formValues.themeColor === "default"
                          ? "border-primary-600 ring-2 ring-primary-300"
                          : "border-neutral-300"
                      } bg-neutral-700`}
                      aria-label="Default theme"
                    ></button>
                    <button
                      onClick={() => handleThemeChange("blue")}
                      className={`w-10 h-10 rounded-full border-2 ${
                        formValues.themeColor === "blue"
                          ? "border-primary-600 ring-2 ring-primary-300"
                          : "border-neutral-300"
                      } bg-blue-600`}
                      aria-label="Blue theme"
                    ></button>
                    <button
                      onClick={() => handleThemeChange("purple")}
                      className={`w-10 h-10 rounded-full border-2 ${
                        formValues.themeColor === "purple"
                          ? "border-primary-600 ring-2 ring-primary-300"
                          : "border-neutral-300"
                      } bg-purple-600`}
                      aria-label="Purple theme"
                    ></button>
                    <button
                      onClick={() => handleThemeChange("green")}
                      className={`w-10 h-10 rounded-full border-2 ${
                        formValues.themeColor === "green"
                          ? "border-primary-600 ring-2 ring-primary-300"
                          : "border-neutral-300"
                      } bg-green-600`}
                      aria-label="Green theme"
                    ></button>
                    <button
                      onClick={() => handleThemeChange("red")}
                      className={`w-10 h-10 rounded-full border-2 ${
                        formValues.themeColor === "red"
                          ? "border-primary-600 ring-2 ring-primary-300"
                          : "border-neutral-300"
                      } bg-red-600`}
                      aria-label="Red theme"
                    ></button>
                  </div>
                </div>
              </div>
            )}

            {/* Overlay Settings Form */}
            {activeSection === "overlay" && (
              <div className="bg-white dark:bg-neutral-50 rounded-lg shadow-sm border border-neutral-200 dark:border-neutral-200 p-4">
                <h3 className="text-lg font-semibold mb-4 text-neutral-700 dark:text-neutral-700">
                  Overlay Behavior
                </h3>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
                      Start Position (vh)
                    </label>
                    <input
                      type="number"
                      name="overlayStartPosition"
                      value={formValues.overlayStartPosition}
                      onChange={handleChange}
                      className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
                      min="0"
                      max="100"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
                      Min Position (vh)
                    </label>
                    <input
                      type="number"
                      name="overlayMinPosition"
                      value={formValues.overlayMinPosition}
                      onChange={handleChange}
                      className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
                      min="0"
                      max="100"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
                      Max Scroll Height (px)
                    </label>
                    <input
                      type="number"
                      name="maxScrollHeight"
                      value={formValues.maxScrollHeight}
                      onChange={handleChange}
                      className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
                      min="1"
                      max="1000"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
                      Transition Duration (s)
                    </label>
                    <input
                      type="number"
                      name="transitionDuration"
                      value={formValues.transitionDuration}
                      onChange={handleChange}
                      className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
                      min="0"
                      max="2"
                      step="0.01"
                    />
                  </div>
                </div>

                <div className="flex items-center mb-4">
                  <input
                    type="checkbox"
                    id="useEasing"
                    name="useEasing"
                    checked={formValues.useEasing}
                    onChange={handleChange}
                    className="h-4 w-4 text-primary-600 dark:text-primary-500 rounded"
                  />
                  <label
                    htmlFor="useEasing"
                    className="ml-2 text-sm font-medium text-neutral-700 dark:text-neutral-600"
                  >
                    Use Easing Effect
                  </label>
                </div>
              </div>
            )}

            {/* Content Settings Form */}
            {activeSection === "content" && (
              <div className="bg-white dark:bg-neutral-50 rounded-lg shadow-sm border border-neutral-200 dark:border-neutral-200 p-4">
                <h3 className="text-lg font-semibold mb-4 text-neutral-700 dark:text-neutral-700">
                  Content Settings
                </h3>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
                      Bride's Name
                    </label>
                    <input
                      type="text"
                      name="brideName"
                      value={formValues.brideName}
                      onChange={handleChange}
                      className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
                      Groom's Name
                    </label>
                    <input
                      type="text"
                      name="groomName"
                      value={formValues.groomName}
                      onChange={handleChange}
                      className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
                      Ceremony Date
                    </label>
                    <input
                      type="text"
                      name="ceremonyDate"
                      value={formValues.ceremonyDate}
                      onChange={handleChange}
                      className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
                      Ceremony Time
                    </label>
                    <input
                      type="text"
                      name="ceremonyTime"
                      value={formValues.ceremonyTime}
                      onChange={handleChange}
                      className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
                    Venue Name
                  </label>
                  <input
                    type="text"
                    name="venueName"
                    value={formValues.venueName}
                    onChange={handleChange}
                    className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
                    Venue Address
                  </label>
                  <input
                    type="text"
                    name="venueAddress"
                    value={formValues.venueAddress}
                    onChange={handleChange}
                    className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
                    Background Images
                  </label>
                  <div className="space-y-2">
                    {formValues.backgroundImages.map((image, index) => (
                      <input
                        key={index}
                        type="text"
                        value={image}
                        onChange={(e) =>
                          handleBackgroundImageChange(index, e.target.value)
                        }
                        className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600 mb-2"
                        placeholder={`Background Image ${index + 1}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
                    Story (First Paragraph)
                  </label>
                  <textarea
                    name="storyParagraph1"
                    value={formValues.storyParagraph1}
                    onChange={handleChange}
                    className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
                    rows="3"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
                    Story (Second Paragraph)
                  </label>
                  <textarea
                    name="storyParagraph2"
                    value={formValues.storyParagraph2}
                    onChange={handleChange}
                    className="w-full p-2 border border-neutral-300 dark:border-neutral-300 rounded bg-transparent dark:text-neutral-600"
                    rows="3"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Bottom Action Bar - only visible when not in split view */}
          {!splitView && (
            <div className="bg-white dark:bg-neutral-50 border-t border-neutral-200 dark:border-neutral-200 p-3 flex justify-between">
              <button
                onClick={handleReset}
                className="bg-neutral-300 dark:bg-neutral-200 text-neutral-800 dark:text-neutral-700 px-4 py-2 rounded hover:bg-neutral-400 dark:hover:bg-neutral-300 transition-colors"
              >
                Reset to Default
              </button>
              
              <div className="flex space-x-3">
                <button
                  onClick={toggleSplitView}
                  className="border border-primary-600 dark:border-primary-500 text-primary-600 dark:text-primary-500 px-4 py-2 rounded hover:bg-primary-50 dark:hover:bg-primary-900 transition-colors"
                >
                  Show Preview
                </button>
                <button
                  onClick={handleSaveChanges}
                  className="bg-primary-800 dark:bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-900 dark:hover:bg-primary-500 transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Preview Panel - Only visible in split view mode */}
        {splitView && (
          <div className="w-1/2 bg-neutral-800 dark:bg-neutral-50 flex flex-col">
            {/* Preview Header */}
            <div className="bg-primary-600 dark:bg-primary-500 text-white p-3 flex items-center justify-between">
              <h2 className="text-base font-bold">Live Preview</h2>
              <div className="text-xs flex items-center space-x-2">
                <span className="px-2 py-1 bg-primary-700 dark:bg-primary-600 rounded">
                  Tablet View
                </span>
              </div>
            </div>

            {/* Centered Preview Container with Device Frame */}
            <div className="flex-1 flex items-center justify-center p-4 bg-neutral-900 dark:bg-neutral-100">
              <div
                className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-neutral-700 dark:border-neutral-300"
                style={{
                  width: "85%", // Use percentage of container instead of fixed width
                  height: "90%", // Use percentage of container instead of fixed height
                  maxWidth: "650px", // Still set a max width to maintain aspect ratio
                  maxHeight: "95vh" // Ensure it fits within viewport
                }}
              >
                {/* Device Frame Elements */}
                <div className="absolute top-0 z-30 w-full flex justify-center">
                  <div className="w-32 h-6 bg-neutral-700 dark:bg-neutral-300 rounded-b-xl"></div>
                </div>

                {/* Wedding Invitation Container */}
                <div className="absolute inset-0 overflow-hidden">
                  <TabletWeddingInvitationWrapper
                    settings={{
                      couple: {
                        bride: formValues.brideName,
                        groom: formValues.groomName,
                      },
                      ceremony: {
                        date: formValues.ceremonyDate,
                        time: formValues.ceremonyTime,
                        venue: formValues.venueName,
                        address: formValues.venueAddress,
                      },
                      overlay: {
                        startPosition: formValues.overlayStartPosition,
                        minPosition: formValues.overlayMinPosition,
                        maxScrollHeight: formValues.maxScrollHeight,
                        transitionDuration: formValues.transitionDuration,
                        useEasing: formValues.useEasing,
                      },
                      content: {
                        storyParagraph1: formValues.storyParagraph1,
                        storyParagraph2: formValues.storyParagraph2,
                      },
                      display: {
                        backgroundImages: formValues.backgroundImages,
                        isMobile: true, // Use mobile layout for tablets
                        isPreview: true,
                        themeColor: formValues.themeColor,
                      },
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Define a wrapper component for the wedding invitation within the TabletWeddingEditor
const TabletWeddingInvitationWrapper = ({ settings }) => {
  // State for core wedding invitation behavior
  const [isMobile, setIsMobile] = useState(settings.display.isMobile);
  const [isDragging, setIsDragging] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [headerOpacity, setHeaderOpacity] = useState(1);
  const [overlayPosition, setOverlayPosition] = useState(settings.overlay.startPosition);
  
  // Update mobile state when settings change
  useEffect(() => {
    setIsMobile(settings.display.isMobile);
  }, [settings.display.isMobile]);
  
  // Update overlay position when settings change
  useEffect(() => {
    setOverlayPosition(settings.overlay.startPosition);
  }, [settings.overlay.startPosition]);
  
  // Refs
  const contentRef = useRef(null);
  const rsvpButtonRef = useRef(null);
  const eventInfoRef = useRef(null);
  
  // Handle scrolling and calculate overlay position
  const handleScroll = () => {
    if (!contentRef.current) return;
    
    const newScrollPosition = contentRef.current.scrollTop;
    setScrollPosition(newScrollPosition);
    
    // Update header opacity based on scroll
    const opacity = Math.max(0, 1 - newScrollPosition / 150);
    setHeaderOpacity(opacity);
    
    // Calculate new overlay position based on scroll
    const scrollRatio = Math.min(
      1,
      newScrollPosition / settings.overlay.maxScrollHeight
    );
    
    // Apply easing if enabled
    let positionRatio = scrollRatio;
    if (settings.overlay.useEasing) {
      positionRatio =
        scrollRatio < 0.5
          ? 4 * scrollRatio * scrollRatio * scrollRatio
          : 1 - Math.pow(-2 * scrollRatio + 2, 3) / 2;
    }
    
    // Calculate new position
    const newPosition =
      settings.overlay.startPosition -
      positionRatio * (settings.overlay.startPosition - settings.overlay.minPosition);
    
    setOverlayPosition(newPosition);
  };
  
  // Scroll to RSVP section function
  const scrollToRSVP = () => {
    if (rsvpButtonRef.current && contentRef.current) {
      const offset = isMobile ? 100 : 120;
      const rsvpPosition = rsvpButtonRef.current.offsetTop - offset;
      
      contentRef.current.scrollTo({
        top: rsvpPosition,
        behavior: 'smooth'
      });
    }
  };
  
  // Set up scroll listener
  useEffect(() => {
    if (!contentRef.current) return;
    
    const currentRef = contentRef.current;
    currentRef.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      currentRef.removeEventListener('scroll', handleScroll);
    };
  }, [settings]); // Added settings to dependency array
  
  // Navigation handler function (simplified version)
  const scrollToSection = (ref) => {
    if (ref && ref.current && contentRef.current) {
      const offset = 80;
      const elementPosition = ref.current.offsetTop - offset;
      
      contentRef.current.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };
  
  const handleViewOptions = () => {
    // This would typically show options menu - simplified for demo
    console.log("View options clicked");
  };

  // Create a settings object that combines the form values with the component state
  const weddingSettings = {
    ...settings,
    state: {
      isMobile,
      isDragging,
      scrollPosition,
      headerOpacity,
      overlayPosition,
    },
    refs: {
      contentRef,
      rsvpButtonRef,
      eventInfoRef
    },
    functions: {
      scrollToRSVP,
      scrollToSection,
      handleViewOptions
    }
  };

  // Custom styled BottomNavBar with proper centering
  const CenteredBottomNavBar = (props) => {
    return (
      <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-[90%]">
        <BottomNavBar {...props} />
      </div>
    );
  };

  return (
    <TabletWeddingSettingsContext.Provider value={weddingSettings}>
      <div className={`flex flex-col h-full w-full overflow-hidden relative mx-auto ${settings.display.themeColor !== 'default' ? `theme-${settings.display.themeColor}` : ''}`}>
        {/* Background with image carousel */}
        <BackgroundCarousel 
          images={settings.display.backgroundImages} 
          displayTime={6000} 
          transitionTime={1500} 
        />

        {/* Header with couple names and date */}
        <Header 
          isMobile={isMobile} 
          headerOpacity={headerOpacity}
          brideName={settings.couple.bride}
          groomName={settings.couple.groom}
          ceremonyDate={settings.ceremony.date}
        />

        {/* Navigation - conditionally rendered based on device type */}
        {!isMobile && (
          <DesktopNavigation
            scrollPosition={scrollPosition}
            scrollToSection={scrollToSection}
            scrollToRSVP={scrollToRSVP}
          />
        )}
        
        {/* Use the custom wrapper for BottomNavBar in preview mode */}
        {isMobile && settings.display.isPreview ? (
          <CenteredBottomNavBar 
            scrollToRSVP={scrollToRSVP} 
            rsvpButtonRef={rsvpButtonRef} 
          />
        ) : isMobile ? (
          <BottomNavBar 
            scrollToRSVP={scrollToRSVP} 
            rsvpButtonRef={rsvpButtonRef} 
          />
        ) : null}

        {/* Content Overlay - actual component from your application */}
        <ContentOverlay
          contentRef={contentRef}
          rsvpButtonRef={rsvpButtonRef}
          eventInfoRef={eventInfoRef}
          isMobile={isMobile}
          isDragging={isDragging}
          overlayPosition={overlayPosition}
          handleViewOptions={handleViewOptions}
          storyParagraph1={settings.content.storyParagraph1}
          storyParagraph2={settings.content.storyParagraph2}
          venueName={settings.ceremony.venue}
          venueAddress={settings.ceremony.address}
          ceremonyTime={settings.ceremony.time}
          ceremonyDate={settings.ceremony.date}
        />
      </div>
    </TabletWeddingSettingsContext.Provider>
  );
};

export default TabletWeddingEditor;