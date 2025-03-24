// import React, { useState, useEffect, useRef, createContext } from "react";
// import BackgroundCarousel from "../../invitation/BackgroundCarousel";
// import Header from "../../invitation/Header";
// import DesktopNavigation from "../../invitation/DesktopNavigation";
// import BottomNavBar from "../../invitation/BottomNavBar";
// import ContentOverlay from "../../invitation/ContentOverlay";
// import "./editorStyles.css"; // You may need to create this file for additional CSS

// // Create a context to share wedding invitation settings
// export const WeddingSettingsContext = createContext(null);

// // Custom styled BottomNavBar with proper centering
// const CenteredBottomNavBar = (props) => {
//   return (
//     <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-[90%]">
//       <BottomNavBar {...props} />
//     </div>
//   );
// };

// const EventEditorIN = () => {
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
//     backgroundImages: ["/api/placeholder/800/1200", "/api/placeholder/800/1200", "/api/placeholder/800/1200"],
//     storyParagraph1:
//       "Deborah and 'Damilare's journey began three years ago when they met at a mutual friend's birthday celebration. What started as a casual conversation blossomed into a beautiful relationship built on love, trust, and shared values.",
//     storyParagraph2:
//       "After two wonderful years together, 'Damilare proposed during a surprise getaway to Zanzibar. Now, they invite you to join them as they begin their forever journey together.",
//   };

//   const handleSaveChanges = () => {
//     // Here you would implement saving the form values
//     // This could be to localStorage, a database, or via an API
//     console.log('Saving changes:', formValues);
    
//     // Show a success message
//     alert('Changes saved successfully!');
//   };

//   // State for form values
//   const [formValues, setFormValues] = useState(defaultValues);

//   // State for preview
//   const [previewMode, setPreviewMode] = useState("mobile");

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
//   };

//   // Handle background image changes
//   const handleBackgroundImageChange = (index, value) => {
//     setFormValues(prev => {
//       const newBackgroundImages = [...prev.backgroundImages];
//       newBackgroundImages[index] = value;
//       return {
//         ...prev,
//         backgroundImages: newBackgroundImages
//       };
//     });
//   };

//   // Reset to defaults
//   const handleReset = () => {
//     setFormValues(defaultValues);
//   };

//   // Get device frame dimensions based on mode
//   const getDeviceFrame = () => {
//     switch (previewMode) {
//       case "mobile":
//         return {
//           width: "375px",
//           height: "812px",
//           contentWidth: "100%",
//           contentHeight: "100%",
//           scale: 1,
//           deviceFrame: true
//         };
//       case "tablet":
//         return {
//           width: "768px",
//           height: "1024px",
//           contentWidth: "100%",
//           contentHeight: "100%",
//           scale: 1,
//           deviceFrame: true
//         };
//       case "desktop":
//         return {
//           width: "100%",
//           height: "100%",
//           contentWidth: "100%",
//           contentHeight: "100%",
//           scale: 1,
//           deviceFrame: false
//         };
//       default:
//         return {
//           width: "375px",
//           height: "812px",
//           contentWidth: "100%",
//           contentHeight: "100%",
//           scale: 1,
//           deviceFrame: true
//         };
//     }
//   };

//   const deviceDimensions = getDeviceFrame();

//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* Editor Panel */}
//       <div className="w-1/2 p-4 overflow-y-auto border-r border-gray-300">
//         <div className="bg-white rounded-lg shadow-md p-6 mb-8">
//           <h2 className="text-2xl font-bold mb-6">Wedding Invitation Editor</h2>

//           <div className="mb-8">
//             <h3 className="text-lg font-semibold mb-4 border-b pb-2">
//               Overlay Behavior
//             </h3>

//             <div className="grid grid-cols-2 gap-4 mb-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Start Position (vh)
//                 </label>
//                 <input
//                   type="number"
//                   name="overlayStartPosition"
//                   value={formValues.overlayStartPosition}
//                   onChange={handleChange}
//                   className="w-full p-2 border rounded"
//                   min="0"
//                   max="100"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Min Position (vh)
//                 </label>
//                 <input
//                   type="number"
//                   name="overlayMinPosition"
//                   value={formValues.overlayMinPosition}
//                   onChange={handleChange}
//                   className="w-full p-2 border rounded"
//                   min="0"
//                   max="100"
//                 />
//               </div>
//             </div>

//             <div className="grid grid-cols-2 gap-4 mb-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Max Scroll Height (px)
//                 </label>
//                 <input
//                   type="number"
//                   name="maxScrollHeight"
//                   value={formValues.maxScrollHeight}
//                   onChange={handleChange}
//                   className="w-full p-2 border rounded"
//                   min="1"
//                   max="1000"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Transition Duration (s)
//                 </label>
//                 <input
//                   type="number"
//                   name="transitionDuration"
//                   value={formValues.transitionDuration}
//                   onChange={handleChange}
//                   className="w-full p-2 border rounded"
//                   min="0"
//                   max="2"
//                   step="0.01"
//                 />
//               </div>
//             </div>

//             <div className="flex items-center mb-4">
//               <input
//                 type="checkbox"
//                 id="useEasing"
//                 name="useEasing"
//                 checked={formValues.useEasing}
//                 onChange={handleChange}
//                 className="h-4 w-4 text-blue-600 rounded"
//               />
//               <label
//                 htmlFor="useEasing"
//                 className="ml-2 text-sm font-medium text-gray-700"
//               >
//                 Use Easing Effect
//               </label>
//             </div>
//           </div>

//           <div className="mb-8">
//             <h3 className="text-lg font-semibold mb-4 border-b pb-2">
//               Content
//             </h3>

//             <div className="mb-4">
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Bride's Name
//               </label>
//               <input
//                 type="text"
//                 name="brideName"
//                 value={formValues.brideName}
//                 onChange={handleChange}
//                 className="w-full p-2 border rounded"
//               />
//             </div>

//             <div className="mb-4">
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Groom's Name
//               </label>
//               <input
//                 type="text"
//                 name="groomName"
//                 value={formValues.groomName}
//                 onChange={handleChange}
//                 className="w-full p-2 border rounded"
//               />
//             </div>

//             <div className="grid grid-cols-2 gap-4 mb-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Ceremony Date
//                 </label>
//                 <input
//                   type="text"
//                   name="ceremonyDate"
//                   value={formValues.ceremonyDate}
//                   onChange={handleChange}
//                   className="w-full p-2 border rounded"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Ceremony Time
//                 </label>
//                 <input
//                   type="text"
//                   name="ceremonyTime"
//                   value={formValues.ceremonyTime}
//                   onChange={handleChange}
//                   className="w-full p-2 border rounded"
//                 />
//               </div>
//             </div>

//             <div className="mb-4">
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Venue Name
//               </label>
//               <input
//                 type="text"
//                 name="venueName"
//                 value={formValues.venueName}
//                 onChange={handleChange}
//                 className="w-full p-2 border rounded"
//               />
//             </div>

//             <div className="mb-4">
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Venue Address
//               </label>
//               <input
//                 type="text"
//                 name="venueAddress"
//                 value={formValues.venueAddress}
//                 onChange={handleChange}
//                 className="w-full p-2 border rounded"
//               />
//             </div>

//             <div className="mb-4">
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Background Images
//               </label>
//               <div className="space-y-2">
//                 {formValues.backgroundImages.map((image, index) => (
//                   <input
//                     key={index}
//                     type="text"
//                     value={image}
//                     onChange={(e) => handleBackgroundImageChange(index, e.target.value)}
//                     className="w-full p-2 border rounded mb-2"
//                     placeholder={`Background Image ${index + 1}`}
//                   />
//                 ))}
//               </div>
//             </div>

//             <div className="mb-4">
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Story (First Paragraph)
//               </label>
//               <textarea
//                 name="storyParagraph1"
//                 value={formValues.storyParagraph1}
//                 onChange={handleChange}
//                 className="w-full p-2 border rounded"
//                 rows="3"
//               />
//             </div>

//             <div className="mb-4">
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Story (Second Paragraph)
//               </label>
//               <textarea
//                 name="storyParagraph2"
//                 value={formValues.storyParagraph2}
//                 onChange={handleChange}
//                 className="w-full p-2 border rounded"
//                 rows="3"
//               />
//             </div>
//           </div>

//           <div className="flex justify-between items-center border-t pt-6 mt-6">
//             {/* Preview Mode Controls - Left Side */}
//             <div>
//               <h4 className="text-sm font-medium text-gray-700 mb-2">Preview Mode</h4>
//               <div className="flex space-x-2">
//                 <button
//                   className={`px-3 py-1 text-sm rounded ${previewMode === 'mobile' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
//                   onClick={() => setPreviewMode('mobile')}
//                 >
//                   Mobile
//                 </button>
//                 <button
//                   className={`px-3 py-1 text-sm rounded ${previewMode === 'tablet' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
//                   onClick={() => setPreviewMode('tablet')}
//                 >
//                   Tablet
//                 </button>
//                 <button
//                   className={`px-3 py-1 text-sm rounded ${previewMode === 'desktop' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
//                   onClick={() => setPreviewMode('desktop')}
//                 >
//                   Desktop
//                 </button>
//               </div>
//             </div>

//             {/* Action Buttons - Right Side */}
//             <div className="flex space-x-3">
//               <button
//                 onClick={handleReset}
//                 className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400 transition-colors"
//               >
//                 Reset to Default
//               </button>
//               <button
//                 onClick={handleSaveChanges}
//                 className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors"
//               >
//                 Save Changes
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Preview Panel */}
//       <div className="w-1/2 bg-gray-800 flex flex-col">
//         {/* Preview Header */}
//         <div className="bg-blue-600 text-white p-3 flex items-center justify-between">
//           <h2 className="text-lg font-bold">Live Preview</h2>
//           <div className="text-xs flex items-center space-x-3">
//             <span>{previewMode.charAt(0).toUpperCase() + previewMode.slice(1)} View</span>
//             <span className="px-2 py-1 bg-blue-700 rounded">Scroll to see overlay animation</span>
//           </div>
//         </div>

//         {/* Centered Preview Container with conditional Device Frame */}
//         <div className="flex-1 flex items-center justify-center p-4 bg-gray-900">
//           {deviceDimensions.deviceFrame ? (
//             // Mobile/Tablet with Device Frame
//             <div 
//               className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-gray-700" 
//               style={{ 
//                 width: deviceDimensions.width,
//                 height: deviceDimensions.height,
//                 maxHeight: "90vh"
//               }}
//             >
//               {/* Device Frame Elements */}
//               <div className="absolute top-0 z-30 w-full flex justify-center">
//                 <div className="w-32 h-6 bg-gray-700 rounded-b-xl"></div>
//               </div>

//               {/* Wedding Invitation Container - perfectly fits inside the device frame */}
//               <div className="absolute inset-0 overflow-hidden">
//                 <div className="device-frame-container">
//                   <WeddingInvitationWrapper 
//                     settings={{
//                       couple: {
//                         bride: formValues.brideName,
//                         groom: formValues.groomName
//                       },
//                       ceremony: {
//                         date: formValues.ceremonyDate,
//                         time: formValues.ceremonyTime,
//                         venue: formValues.venueName,
//                         address: formValues.venueAddress
//                       },
//                       overlay: {
//                         startPosition: formValues.overlayStartPosition,
//                         minPosition: formValues.overlayMinPosition,
//                         maxScrollHeight: formValues.maxScrollHeight,
//                         transitionDuration: formValues.transitionDuration,
//                         useEasing: formValues.useEasing
//                       },
//                       content: {
//                         storyParagraph1: formValues.storyParagraph1,
//                         storyParagraph2: formValues.storyParagraph2
//                       },
//                       display: {
//                         backgroundImages: formValues.backgroundImages,
//                         isMobile: previewMode === "mobile" || previewMode === "tablet",
//                         isPreview: true // Flag to indicate this is in the preview
//                       }
//                     }}
//                   />
//                 </div>
//               </div>
//             </div>
//           ) : (
//             // Desktop without device frame
//             <div 
//               className="relative overflow-hidden shadow-xl w-full h-full" 
//               style={{ 
//                 maxWidth: "1200px",
//                 maxHeight: "90vh"
//               }}
//             >
//               {/* Desktop preview - No scaling, full width */}
//               <WeddingInvitationWrapper 
//                 settings={{
//                   couple: {
//                     bride: formValues.brideName,
//                     groom: formValues.groomName
//                   },
//                   ceremony: {
//                     date: formValues.ceremonyDate,
//                     time: formValues.ceremonyTime,
//                     venue: formValues.venueName,
//                     address: formValues.venueAddress
//                   },
//                   overlay: {
//                     startPosition: formValues.overlayStartPosition,
//                     minPosition: formValues.overlayMinPosition,
//                     maxScrollHeight: formValues.maxScrollHeight,
//                     transitionDuration: formValues.transitionDuration,
//                     useEasing: formValues.useEasing
//                   },
//                   content: {
//                     storyParagraph1: formValues.storyParagraph1,
//                     storyParagraph2: formValues.storyParagraph2
//                   },
//                   display: {
//                     backgroundImages: formValues.backgroundImages,
//                     isMobile: false, // Always false for desktop
//                     isPreview: true // Flag to indicate this is in the preview
//                   }
//                 }}
//               />
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// // This is a wrapper component that adapts form values to your application components
// const WeddingInvitationWrapper = ({ settings }) => {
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

//   return (
//     <WeddingSettingsContext.Provider value={weddingSettings}>
//       <div className="flex flex-col h-full w-full overflow-hidden relative mx-auto">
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
//     </WeddingSettingsContext.Provider>
//   );
// };

// export default EventEditorIN;
import React, { useState, useEffect, useRef, createContext } from "react";
import BackgroundCarousel from "../../invitation/BackgroundCarousel";
import Header from "../../invitation/Header";
import DesktopNavigation from "../../invitation/DesktopNavigation";
import BottomNavBar from "../../invitation/BottomNavBar";
import ContentOverlay from "../../invitation/ContentOverlay";
import "./editorStyles.css";

// Create a context to share wedding invitation settings
export const WeddingSettingsContext = createContext(null);

// Custom styled BottomNavBar with proper centering
const CenteredBottomNavBar = (props) => {
  return (
    <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-[90%]">
      <BottomNavBar {...props} />
    </div>
  );
};

const EventEditorIN = () => {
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
    backgroundImages: ["/api/placeholder/800/1200", "/api/placeholder/800/1200", "/api/placeholder/800/1200"],
    storyParagraph1:
      "Deborah and 'Damilare's journey began three years ago when they met at a mutual friend's birthday celebration. What started as a casual conversation blossomed into a beautiful relationship built on love, trust, and shared values.",
    storyParagraph2:
      "After two wonderful years together, 'Damilare proposed during a surprise getaway to Zanzibar. Now, they invite you to join them as they begin their forever journey together.",
    themeColor: "default" // Default theme color
  };

  const handleSaveChanges = () => {
    // Here you would implement saving the form values
    console.log('Saving changes:', formValues);
    
    // Show a success message
    alert('Changes saved successfully!');
  };

  // State for form values
  const [formValues, setFormValues] = useState(defaultValues);

  // State for preview
  const [previewMode, setPreviewMode] = useState("mobile");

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
  };

  // Handle background image changes
  const handleBackgroundImageChange = (index, value) => {
    setFormValues(prev => {
      const newBackgroundImages = [...prev.backgroundImages];
      newBackgroundImages[index] = value;
      return {
        ...prev,
        backgroundImages: newBackgroundImages
      };
    });
  };

  // Reset to defaults
  const handleReset = () => {
    setFormValues(defaultValues);
  };

  // Handle theme change
  const handleThemeChange = (theme) => {
    setFormValues(prev => ({
      ...prev,
      themeColor: theme
    }));
  };

  // Get device frame dimensions based on mode
  const getDeviceFrame = () => {
    switch (previewMode) {
      case "mobile":
        return {
          width: "375px",
          height: "812px",
          contentWidth: "100%",
          contentHeight: "100%",
          scale: 1,
          deviceFrame: true
        };
      case "tablet":
        return {
          width: "768px",
          height: "1024px",
          contentWidth: "100%",
          contentHeight: "100%",
          scale: 1,
          deviceFrame: true
        };
      case "desktop":
        return {
          width: "100%",
          height: "100%",
          contentWidth: "100%",
          contentHeight: "100%",
          scale: 1,
          deviceFrame: false
        };
      default:
        return {
          width: "375px",
          height: "812px",
          contentWidth: "100%",
          contentHeight: "100%",
          scale: 1,
          deviceFrame: true
        };
    }
  };

  const deviceDimensions = getDeviceFrame();
  
  // Generate theme class based on selected theme
  const getThemeClass = () => {
    switch (formValues.themeColor) {
      case "blue": return "theme-blue";
      case "purple": return "theme-purple";
      case "green": return "theme-green";
      case "red": return "theme-red";
      default: return "";
    }
  };

  return (
    <div className={`flex h-screen bg-neutral-100 dark:bg-neutral-50 ${getThemeClass()}`}>
      {/* Editor Panel */}
      <div className="w-1/2 p-4 overflow-y-auto border-r border-neutral-200 dark:border-neutral-200">
        <div className="bg-white dark:bg-neutral-50 rounded-lg shadow-md p-6 mb-8 border border-neutral-100 dark:border-neutral-200">
          <h2 className="text-2xl font-bold mb-6 text-neutral-800 dark:text-neutral-700">Wedding Invitation Editor</h2>

          <div className="mb-8">
            <h3 className="text-lg font-semibold mb-4 border-b pb-2 text-neutral-700 dark:text-neutral-700">
              Theme Settings
            </h3>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
                Color Theme
              </label>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleThemeChange("default")}
                  className={`w-8 h-8 rounded-full border-2 ${formValues.themeColor === "default" ? "border-primary-600 ring-2 ring-primary-300" : "border-neutral-300"} bg-neutral-700`}
                  aria-label="Default theme"
                ></button>
                <button
                  onClick={() => handleThemeChange("blue")}
                  className={`w-8 h-8 rounded-full border-2 ${formValues.themeColor === "blue" ? "border-primary-600 ring-2 ring-primary-300" : "border-neutral-300"} bg-blue-600`}
                  aria-label="Blue theme"
                ></button>
                <button
                  onClick={() => handleThemeChange("purple")}
                  className={`w-8 h-8 rounded-full border-2 ${formValues.themeColor === "purple" ? "border-primary-600 ring-2 ring-primary-300" : "border-neutral-300"} bg-purple-600`}
                  aria-label="Purple theme"
                ></button>
                <button
                  onClick={() => handleThemeChange("green")}
                  className={`w-8 h-8 rounded-full border-2 ${formValues.themeColor === "green" ? "border-primary-600 ring-2 ring-primary-300" : "border-neutral-300"} bg-green-600`}
                  aria-label="Green theme"
                ></button>
                <button
                  onClick={() => handleThemeChange("red")}
                  className={`w-8 h-8 rounded-full border-2 ${formValues.themeColor === "red" ? "border-primary-600 ring-2 ring-primary-300" : "border-neutral-300"} bg-red-600`}
                  aria-label="Red theme"
                ></button>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold mb-4 border-b pb-2 text-neutral-700 dark:text-neutral-700">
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

          <div className="mb-8">
            <h3 className="text-lg font-semibold mb-4 border-b pb-2 text-neutral-700 dark:text-neutral-700">
              Content
            </h3>

            <div className="mb-4">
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

            <div className="mb-4">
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
                    onChange={(e) => handleBackgroundImageChange(index, e.target.value)}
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

          <div className="flex justify-between items-center border-t border-neutral-200 dark:border-neutral-200 pt-6 mt-6">
            {/* Preview Mode Controls - Left Side */}
            <div>
              <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-2">Preview Mode</h4>
              <div className="flex space-x-2">
                <button
                  className={`px-3 py-1 text-sm rounded ${previewMode === 'mobile' ? 'bg-primary-600 dark:bg-primary-500 text-white' : 'bg-neutral-200 dark:bg-neutral-200 text-neutral-700 dark:text-neutral-600'}`}
                  onClick={() => setPreviewMode('mobile')}
                >
                  Mobile
                </button>
                <button
                  className={`px-3 py-1 text-sm rounded ${previewMode === 'tablet' ? 'bg-primary-600 dark:bg-primary-500 text-white' : 'bg-neutral-200 dark:bg-neutral-200 text-neutral-700 dark:text-neutral-600'}`}
                  onClick={() => setPreviewMode('tablet')}
                >
                  Tablet
                </button>
                <button
                  className={`px-3 py-1 text-sm rounded ${previewMode === 'desktop' ? 'bg-primary-600 dark:bg-primary-500 text-white' : 'bg-neutral-200 dark:bg-neutral-200 text-neutral-700 dark:text-neutral-600'}`}
                  onClick={() => setPreviewMode('desktop')}
                >
                  Desktop
                </button>
              </div>
            </div>

            {/* Action Buttons - Right Side */}
            <div className="flex space-x-3">
              <button
                onClick={handleReset}
                className="bg-neutral-300 dark:bg-neutral-200 text-neutral-800 dark:text-neutral-700 px-4 py-2 rounded hover:bg-neutral-400 dark:hover:bg-neutral-300 transition-colors"
              >
                Reset to Default
              </button>
              <button
                onClick={handleSaveChanges}
                className="bg-primary-800 dark:bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-900 dark:hover:bg-primary-500 transition-colors"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Panel */}
      <div className="w-1/2 bg-neutral-800 dark:bg-neutral-50 flex flex-col">
        {/* Preview Header */}
        <div className="bg-primary-600 dark:bg-primary-500 text-white p-3 flex items-center justify-between">
          <h2 className="text-lg font-bold">Live Preview</h2>
          <div className="text-xs flex items-center space-x-3">
            <span>{previewMode.charAt(0).toUpperCase() + previewMode.slice(1)} View</span>
            <span className="px-2 py-1 bg-primary-700 dark:bg-primary-600 rounded">Scroll to see overlay animation</span>
          </div>
        </div>

        {/* Centered Preview Container with conditional Device Frame */}
        <div className="flex-1 flex items-center justify-center p-4 bg-neutral-900 dark:bg-neutral-100">
          {deviceDimensions.deviceFrame ? (
            // Mobile/Tablet with Device Frame
            <div 
              className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-neutral-700 dark:border-neutral-300" 
              style={{ 
                width: deviceDimensions.width,
                height: deviceDimensions.height,
                maxHeight: "90vh"
              }}
            >
              {/* Device Frame Elements */}
              <div className="absolute top-0 z-30 w-full flex justify-center">
                <div className="w-32 h-6 bg-neutral-700 dark:bg-neutral-300 rounded-b-xl"></div>
              </div>

              {/* Wedding Invitation Container - perfectly fits inside the device frame */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="device-frame-container">
                  <WeddingInvitationWrapper 
                    settings={{
                      couple: {
                        bride: formValues.brideName,
                        groom: formValues.groomName
                      },
                      ceremony: {
                        date: formValues.ceremonyDate,
                        time: formValues.ceremonyTime,
                        venue: formValues.venueName,
                        address: formValues.venueAddress
                      },
                      overlay: {
                        startPosition: formValues.overlayStartPosition,
                        minPosition: formValues.overlayMinPosition,
                        maxScrollHeight: formValues.maxScrollHeight,
                        transitionDuration: formValues.transitionDuration,
                        useEasing: formValues.useEasing
                      },
                      content: {
                        storyParagraph1: formValues.storyParagraph1,
                        storyParagraph2: formValues.storyParagraph2
                      },
                      display: {
                        backgroundImages: formValues.backgroundImages,
                        isMobile: previewMode === "mobile" || previewMode === "tablet",
                        isPreview: true,
                        themeColor: formValues.themeColor
                      }
                    }}
                  />
                </div>
              </div>
            </div>
          ) : (
            // Desktop without device frame
            <div 
              className="relative overflow-hidden shadow-xl w-full h-full" 
              style={{ 
                maxWidth: "1200px",
                maxHeight: "90vh"
              }}
            >
              {/* Desktop preview - No scaling, full width */}
              <WeddingInvitationWrapper 
                settings={{
                  couple: {
                    bride: formValues.brideName,
                    groom: formValues.groomName
                  },
                  ceremony: {
                    date: formValues.ceremonyDate,
                    time: formValues.ceremonyTime,
                    venue: formValues.venueName,
                    address: formValues.venueAddress
                  },
                  overlay: {
                    startPosition: formValues.overlayStartPosition,
                    minPosition: formValues.overlayMinPosition,
                    maxScrollHeight: formValues.maxScrollHeight,
                    transitionDuration: formValues.transitionDuration,
                    useEasing: formValues.useEasing
                  },
                  content: {
                    storyParagraph1: formValues.storyParagraph1,
                    storyParagraph2: formValues.storyParagraph2
                  },
                  display: {
                    backgroundImages: formValues.backgroundImages,
                    isMobile: false,
                    isPreview: true,
                    themeColor: formValues.themeColor
                  }
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// This is a wrapper component that adapts form values to your application components
const WeddingInvitationWrapper = ({ settings }) => {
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

  return (
    <WeddingSettingsContext.Provider value={weddingSettings}>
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
    </WeddingSettingsContext.Provider>
  );
};

export default EventEditorIN;