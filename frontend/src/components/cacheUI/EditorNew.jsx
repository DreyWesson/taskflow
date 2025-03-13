import React, { useState, useEffect, useRef } from "react";

const EventEditor = () => {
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
    backgroundImage: "/api/placeholder/800/1200",
    storyParagraph1:
      "Deborah and 'Damilare's journey began three years ago when they met at a mutual friend's birthday celebration. What started as a casual conversation blossomed into a beautiful relationship built on love, trust, and shared values.",
    storyParagraph2:
      "After two wonderful years together, 'Damilare proposed during a surprise getaway to Zanzibar. Now, they invite you to join them as they begin their forever journey together.",
  };

  const handleSaveChanges = () => {
    // Here you would implement saving the form values
    // This could be to localStorage, a database, or via an API
    console.log('Saving changes:', formValues);
    // Example: localStorage.setItem('invitationSettings', JSON.stringify(formValues));
    
    // Show a success message
    alert('Changes saved successfully!');
  };

  // State for form values
  const [formValues, setFormValues] = useState(defaultValues);

  // State for preview
  const [scrollPosition, setScrollPosition] = useState(0);
  const [overlayPosition, setOverlayPosition] = useState(
    defaultValues.overlayStartPosition
  );
  const [previewMode, setPreviewMode] = useState("desktop");

  // Refs
  const previewRef = useRef(null);

  // Calculate overlay position based on scroll
  useEffect(() => {
    const scrollRatio = Math.min(
      1,
      scrollPosition / formValues.maxScrollHeight
    );

    let positionRatio = scrollRatio;
    if (formValues.useEasing) {
      // Cubic easing for smoother movement
      positionRatio =
        scrollRatio < 0.5
          ? 4 * scrollRatio * scrollRatio * scrollRatio
          : 1 - Math.pow(-2 * scrollRatio + 2, 3) / 2;
    }

    const newPosition =
      formValues.overlayStartPosition -
      positionRatio *
        (formValues.overlayStartPosition - formValues.overlayMinPosition);

    setOverlayPosition(newPosition);
  }, [scrollPosition, formValues]);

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

  // Handle preview scroll
  const handlePreviewScroll = (e) => {
    setScrollPosition(e.target.scrollTop);
  };

  // Reset to defaults
  const handleReset = () => {
    setFormValues(defaultValues);
    setScrollPosition(0);
    if (previewRef.current) {
      previewRef.current.scrollTop = 0;
    }
  };

  // Determine preview container width based on mode
  const getPreviewWidth = () => {
    switch (previewMode) {
      case "mobile":
        return "375px";
      case "tablet":
        return "768px";
      default:
        return "50%";
    }
  };

  // Overlay style based on current position
  const overlayStyle = {
    top: `${overlayPosition}vh`,
    transition: `top ${formValues.transitionDuration}s linear`,
    height: "100%",
    position: "absolute",
    left: 0,
    width: "100%",
    backgroundColor: "transparent",
    overflowY: "auto",
    transform: "translate3d(0,0,0)",
    willChange: "top",
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Editor Panel */}
      <div className="w-1/2 p-4 overflow-y-auto border-r border-gray-300">
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold mb-6">Wedding Invitation Editor</h2>

          <div className="mb-8">
            <h3 className="text-lg font-semibold mb-4 border-b pb-2">
              Overlay Behavior
            </h3>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Start Position (vh)
                </label>
                <input
                  type="number"
                  name="overlayStartPosition"
                  value={formValues.overlayStartPosition}
                  onChange={handleChange}
                  className="w-full p-2 border rounded"
                  min="0"
                  max="100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Min Position (vh)
                </label>
                <input
                  type="number"
                  name="overlayMinPosition"
                  value={formValues.overlayMinPosition}
                  onChange={handleChange}
                  className="w-full p-2 border rounded"
                  min="0"
                  max="100"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Max Scroll Height (px)
                </label>
                <input
                  type="number"
                  name="maxScrollHeight"
                  value={formValues.maxScrollHeight}
                  onChange={handleChange}
                  className="w-full p-2 border rounded"
                  min="1"
                  max="1000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Transition Duration (s)
                </label>
                <input
                  type="number"
                  name="transitionDuration"
                  value={formValues.transitionDuration}
                  onChange={handleChange}
                  className="w-full p-2 border rounded"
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
                className="h-4 w-4 text-blue-600 rounded"
              />
              <label
                htmlFor="useEasing"
                className="ml-2 text-sm font-medium text-gray-700"
              >
                Use Easing Effect
              </label>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold mb-4 border-b pb-2">
              Content
            </h3>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Bride's Name
              </label>
              <input
                type="text"
                name="brideName"
                value={formValues.brideName}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Groom's Name
              </label>
              <input
                type="text"
                name="groomName"
                value={formValues.groomName}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Ceremony Date
                </label>
                <input
                  type="text"
                  name="ceremonyDate"
                  value={formValues.ceremonyDate}
                  onChange={handleChange}
                  className="w-full p-2 border rounded"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Ceremony Time
                </label>
                <input
                  type="text"
                  name="ceremonyTime"
                  value={formValues.ceremonyTime}
                  onChange={handleChange}
                  className="w-full p-2 border rounded"
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Venue Name
              </label>
              <input
                type="text"
                name="venueName"
                value={formValues.venueName}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Venue Address
              </label>
              <input
                type="text"
                name="venueAddress"
                value={formValues.venueAddress}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Background Image URL
              </label>
              <input
                type="text"
                name="backgroundImage"
                value={formValues.backgroundImage}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Story (First Paragraph)
              </label>
              <textarea
                name="storyParagraph1"
                value={formValues.storyParagraph1}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                rows="3"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Story (Second Paragraph)
              </label>
              <textarea
                name="storyParagraph2"
                value={formValues.storyParagraph2}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                rows="3"
              />
            </div>
          </div>

          {/* <div className="flex justify-between">
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Preview Mode</h4>
              <div className="flex space-x-2">
                <button
                  className={`px-3 py-1 text-sm rounded ${previewMode === 'mobile' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
                  onClick={() => setPreviewMode('mobile')}
                >
                  Mobile
                </button>
                <button
                  className={`px-3 py-1 text-sm rounded ${previewMode === 'tablet' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
                  onClick={() => setPreviewMode('tablet')}
                >
                  Tablet
                </button>
                <button
                  className={`px-3 py-1 text-sm rounded ${previewMode === 'desktop' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
                  onClick={() => setPreviewMode('desktop')}
                >
                  Desktop
                </button>
              </div>
            </div>
            <button
              onClick={handleReset}
              className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400"
            >
              Reset
            </button>
          </div> */}
          <div className="flex justify-between items-center border-t pt-6 mt-6">
            {/* Preview Mode Controls - Left Side */}
            <div className="flex justify-between">
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Preview Mode</h4>
              <div className="flex space-x-2">
                <button
                  className={`px-3 py-1 text-sm rounded ${previewMode === 'mobile' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
                  onClick={() => setPreviewMode('mobile')}
                >
                  Mobile
                </button>
                <button
                  className={`px-3 py-1 text-sm rounded ${previewMode === 'tablet' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
                  onClick={() => setPreviewMode('tablet')}
                >
                  Tablet
                </button>
                <button
                  className={`px-3 py-1 text-sm rounded ${previewMode === 'desktop' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
                  onClick={() => setPreviewMode('desktop')}
                >
                  Desktop
                </button>
              </div>
            </div>
          </div>

            {/* Action Buttons - Right Side */}
            <div className="flex space-x-3">
              <button
                onClick={handleReset}
                className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400 transition-colors"
              >
                Reset to Default
              </button>
              <button
                onClick={handleSaveChanges}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Panel */}
      <div
        style={{ width: getPreviewWidth() }}
        className="relative h-full overflow-hidden bg-gray-800"
      >
        {/* Preview Header */}
        <div className="bg-blue-600 text-white p-3 flex items-center justify-between">
          <h2 className="text-lg font-bold">Live Preview</h2>
          <div className="text-xs">
            Scroll: {scrollPosition}px | Overlay Position:{" "}
            {overlayPosition.toFixed(1)}vh
          </div>
        </div>

        {/* Preview Container */}
        <div
          className="relative h-full"
          style={{ height: "calc(100% - 48px)" }}
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${formValues.backgroundImage})` }}
          >
            {/* Header Content */}
            <div className="absolute top-1/4 left-0 w-full text-center text-white">
              <h1 className="text-4xl font-bold mb-2">
                {formValues.brideName} & <br />
                {formValues.groomName}
              </h1>
              <div className="inline-block bg-black bg-opacity-50 px-6 py-2 rounded-full">
                {formValues.ceremonyDate.split(" ")[0].toUpperCase()}{" "}
                {formValues.ceremonyDate.split(" ")[1]}
              </div>
            </div>
          </div>

          {/* Content Overlay */}
          <div
            ref={previewRef}
            className="overflow-y-auto"
            style={overlayStyle}
            onScroll={handlePreviewScroll}
          >
            {/* Drag Handle */}
            <div className="w-full flex justify-center pt-2 pb-4">
              <div className="w-16 h-1.5 bg-gray-300 rounded-full opacity-80"></div>
            </div>

            {/* Content */}
            <div className="bg-white rounded-t-3xl min-h-screen pb-24 shadow-2xl">
              <div className="p-6">
                <section className="mb-8">
                  <h2 className="text-2xl font-bold mb-4">Our Story</h2>
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <p className="text-gray-700 mb-4">
                      {formValues.storyParagraph1}
                    </p>
                    <p className="text-gray-700">
                      {formValues.storyParagraph2}
                    </p>
                  </div>
                </section>

                <section className="mb-8">
                  <button className="w-full bg-red-500 text-white font-bold py-4 rounded-lg">
                    RSVP NOW
                  </button>
                  <p className="text-center text-sm mt-2 text-gray-600">
                    Please respond by March 26, 2025
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold mb-4">Event Information</h2>
                  <div className="bg-white rounded-lg shadow-md p-4 flex mb-4">
                    <div className="bg-gray-100 rounded-lg p-2 mr-4 flex-shrink-0">
                      <span className="block text-center text-sm text-red-500 font-bold">
                        APR
                      </span>
                      <span className="block text-center font-bold">26</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-1">
                        Saturday, {formValues.ceremonyDate}
                      </h3>
                      <p className="text-gray-600">
                        Traditional Ceremony • {formValues.ceremonyTime}
                      </p>
                    </div>
                  </div>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold mb-4">Venues</h2>
                  <div className="bg-white rounded-lg shadow-md p-4 flex mb-4">
                    <div className="bg-gray-100 rounded-full p-3 mr-4 flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-6 h-6 text-gray-400"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 3L4 9V21H20V9L12 3Z"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">
                        {formValues.venueName}
                      </h3>
                      <p className="text-gray-600 mb-1">
                        {formValues.venueAddress}
                      </p>
                      <p className="text-gray-600 mb-4">
                        Ceremony • {formValues.ceremonyTime}
                      </p>
                      <button className="border border-gray-400 text-gray-600 hover:bg-gray-100 px-6 py-2 rounded-md">
                        DIRECTIONS
                      </button>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>

          {/* Navigation Bar */}
          <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 z-20">
            <div className="relative flex items-center justify-between bg-white rounded-xl px-6 py-2.5 shadow-lg">
              <button className="flex items-center justify-center w-12 h-12 rounded-full text-gray-500 p-2">
                <svg
                  className="w-7 h-7"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                  />
                </svg>
              </button>
              <div className="w-14"></div>
              <button className="flex items-center justify-center w-12 h-12 rounded-full text-gray-500 p-2">
                <svg
                  className="w-7 h-7"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </button>
              <button className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full bg-red-500 text-white shadow-lg border-4 border-white w-14 h-14">
                <span className="font-bold">RSVP</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventEditor;







// import React, { useState, useEffect, useRef, createContext } from "react";
// import BackgroundCarousel from "../../invitation/BackgroundCarousel";
// import Header from "../../invitation/Header";
// import DesktopNavigation from "../../invitation/DesktopNavigation";
// import BottomNavBar from "../../invitation/BottomNavBar";
// import ContentOverlay from "../../invitation/ContentOverlay";

// // Create a context to share wedding invitation settings
// export const WeddingSettingsContext = createContext(null);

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
//           scale: 0.85,
//           deviceFrame: true
//         };
//       case "tablet":
//         return {
//           width: "768px",
//           height: "1024px",
//           scale: 0.6,
//           deviceFrame: true
//         };
//       case "desktop":
//         return {
//           width: "100%",
//           height: "100%",
//           scale: 1,
//           deviceFrame: false
//         };
//       default:
//         return {
//           width: "375px",
//           height: "812px",
//           scale: 0.85,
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

//       {/* Preview Panel - Now uses your actual components */}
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
//         <div className="flex-1 flex items-center justify-center p-8 bg-gray-900">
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

//               {/* Overlay for forcing the correct size and containing the components */}
//               <div className="absolute inset-0 overflow-hidden">
//                 {/* Scale container for mobile/tablet */}
//                 <div className="absolute inset-0" style={{ 
//                   transform: `scale(${deviceDimensions.scale})`, 
//                   transformOrigin: "top center" 
//                 }}>
//                   {/* Use your application components with the form values */}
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
//                         isMobile: previewMode === "mobile" || previewMode === "tablet"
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
//                     isMobile: false // Always false for desktop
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
        
//         {isMobile && (
//           <BottomNavBar 
//             scrollToRSVP={scrollToRSVP} 
//             rsvpButtonRef={rsvpButtonRef} 
//           />
//         )}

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