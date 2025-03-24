import React, { useState, useEffect, useRef, createContext } from "react";
import BackgroundCarousel from "../../../invitation/BackgroundCarousel";
import Header from "../../../invitation/Header";
import DesktopNavigation from "../../../invitation/DesktopNavigation";
import BottomNavBar from "../../../invitation/BottomNavBar";
import ContentOverlay from "../../../invitation/ContentOverlay";
import "./editorStyles.css";

// Use the same WeddingInvitationWrapper component from your original code
export const WeddingInvitationWrapper = ({ settings }) => {
  // State for core wedding invitation behavior
  const [isMobile, setIsMobile] = useState(settings.display.isMobile);
  const [isDragging, setIsDragging] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [headerOpacity, setHeaderOpacity] = useState(1);
  const [overlayPosition, setOverlayPosition] = useState(
    settings.overlay.startPosition
  );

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
      positionRatio *
        (settings.overlay.startPosition - settings.overlay.minPosition);

    setOverlayPosition(newPosition);
  };

  // Scroll to RSVP section function
  const scrollToRSVP = () => {
    if (rsvpButtonRef.current && contentRef.current) {
      const offset = isMobile ? 100 : 120;
      const rsvpPosition = rsvpButtonRef.current.offsetTop - offset;

      contentRef.current.scrollTo({
        top: rsvpPosition,
        behavior: "smooth",
      });
    }
  };

  // Set up scroll listener
  useEffect(() => {
    if (!contentRef.current) return;

    const currentRef = contentRef.current;
    currentRef.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      currentRef.removeEventListener("scroll", handleScroll);
    };
  }, [settings]); // Added settings to dependency array

  // Navigation handler function (simplified version)
  const scrollToSection = (ref) => {
    if (ref && ref.current && contentRef.current) {
      const offset = 80;
      const elementPosition = ref.current.offsetTop - offset;

      contentRef.current.scrollTo({
        top: elementPosition,
        behavior: "smooth",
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
      eventInfoRef,
    },
    functions: {
      scrollToRSVP,
      scrollToSection,
      handleViewOptions,
    },
  };

  // Create our context for sharing wedding invitation settings
  const WeddingSettingsContext = createContext(null);

  return (
    <WeddingSettingsContext.Provider value={weddingSettings}>
      <div
        className={`flex flex-col h-full w-full overflow-hidden relative mx-auto ${
          settings.display.themeColor !== "default"
            ? `theme-${settings.display.themeColor}`
            : ""
        }`}
      >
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

        {/* Custom styled BottomNavBar with proper centering */}
        {isMobile && settings.display.isPreview ? (
          <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-[90%]">
            <BottomNavBar
              scrollToRSVP={scrollToRSVP}
              rsvpButtonRef={rsvpButtonRef}
            />
          </div>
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

const MobileEventEditor = () => {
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

  // State for preview
  const [previewMode, setPreviewMode] = useState("mobile");

  // State to track which tab is active (edit or preview)
  const [activeTab, setActiveTab] = useState("edit");

  // State to track which settings section is expanded
  const [expandedSection, setExpandedSection] = useState("theme");

  // State to track which sections have been modified
  const [modifiedSections, setModifiedSections] = useState({
    theme: false,
    overlay: false,
    content: false,
  });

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
    if (name.includes("theme")) {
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
    if (confirm("Reset all changes to default values?")) {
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

  // Toggle section expansion
  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? "" : section);
  };

  // Switch to preview tab
  //   const showPreview = () => {
  //     setActiveTab("preview");
  //   };

  //   // Switch back to edit tab
  //   const backToEdit = () => {
  //     setActiveTab("edit");
  //   };
  // Switch to preview tab
  const showPreview = () => {
    setActiveTab("preview");
    // Initialize header visibility when entering preview mode
    setIsPreviewHeaderVisible(true);
  };

  // Switch back to edit tab
  const backToEdit = () => {
    setActiveTab("edit");
    // Clean up any timeouts when leaving preview mode
    if (previewScrollTimeoutRef.current) {
      clearTimeout(previewScrollTimeoutRef.current);
    }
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

  // State to control preview header visibility
  const [isPreviewHeaderVisible, setIsPreviewHeaderVisible] = useState(true);
  const previewScrollTimeoutRef = useRef(null);
  const lastScrollTimeRef = useRef(0);
  const previewContentRef = useRef(null);

  // Handle preview scrolling to show/hide header
  const handlePreviewScroll = () => {
    // Always show header initially when user scrolls
    setIsPreviewHeaderVisible(true);
    lastScrollTimeRef.current = Date.now();

    // Clear any existing timeout
    if (previewScrollTimeoutRef.current) {
      clearTimeout(previewScrollTimeoutRef.current);
    }

    // Set timeout to hide header after scrolling stops
    previewScrollTimeoutRef.current = setTimeout(() => {
      // Only hide the header if it's been at least 1.5 seconds since last scroll
      if (Date.now() - lastScrollTimeRef.current >= 1500) {
        setIsPreviewHeaderVisible(false);
      }
    }, 1500);
  };

  // Set up and clean up scroll listener for preview mode
  useEffect(() => {
    if (activeTab === "preview" && previewContentRef.current) {
      previewContentRef.current.addEventListener(
        "scroll",
        handlePreviewScroll,
        { passive: true }
      );

      // Show header by default when entering preview mode
      setIsPreviewHeaderVisible(true);

      return () => {
        if (previewContentRef.current) {
          previewContentRef.current.removeEventListener(
            "scroll",
            handlePreviewScroll
          );
        }
        if (previewScrollTimeoutRef.current) {
          clearTimeout(previewScrollTimeoutRef.current);
        }
      };
    }
  }, [activeTab]);

  return (
    <div
      className={`flex flex-col h-screen bg-neutral-100 dark:bg-neutral-50 ${getThemeClass()}`}
    >
      {/* Header - always visible, changes based on active tab */}
      {/* <div className="bg-white dark:bg-neutral-50 border-b border-neutral-200 dark:border-neutral-200 p-3 flex items-center justify-between"> */}
      {activeTab === "edit" || isPreviewHeaderVisible ? (
        <div
          className={`bg-white dark:bg-neutral-50 border-b border-neutral-200 dark:border-neutral-200 p-3 flex items-center justify-between ${
            activeTab === "preview"
              ? "fixed top-0 left-0 right-0 z-50 transition-transform duration-300"
              : ""
          }`}
        >
          {activeTab === "preview" ? (
            <>
              <button
                onClick={backToEdit}
                className="flex items-center text-neutral-600 dark:text-neutral-500"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-1"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Edit</span>
              </button>
              <h2 className="text-lg font-semibold text-neutral-800 dark:text-neutral-700">
                Preview
              </h2>
              <div></div> {/* Empty div for flex spacing */}
            </>
          ) : (
            <>
              <h2 className="text-lg font-semibold text-neutral-800 dark:text-neutral-700">
                Wedding Invitation Editor
              </h2>
              <button
                onClick={showPreview}
                className="text-primary-600 dark:text-primary-500 flex items-center"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-1"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                  <path
                    fillRule="evenodd"
                    d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Preview</span>
              </button>
            </>
          )}
        </div>
      ) : null}

      {/* Main content area */}
      <div className="flex-1 overflow-hidden">
        {activeTab === "edit" ? (
          /* Edit Mode */
          <div className="h-full overflow-y-auto pb-16">
            <div className="p-4">
              {/* Theme Settings Section */}
              <div className="mb-4 bg-white dark:bg-neutral-50 rounded-lg shadow-sm border border-neutral-200 dark:border-neutral-200 overflow-hidden">
                <div
                  className="flex justify-between items-center p-4 cursor-pointer"
                  onClick={() => toggleSection("theme")}
                >
                  <div className="flex items-center">
                    <h3 className="text-base font-semibold text-neutral-800 dark:text-neutral-700">
                      Theme Settings
                    </h3>
                    {modifiedSections.theme && (
                      <span className="ml-2 w-2 h-2 bg-green-500 rounded-full"></span>
                    )}
                  </div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={`h-5 w-5 text-neutral-500 transition-transform ${
                      expandedSection === "theme" ? "transform rotate-180" : ""
                    }`}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>

                {expandedSection === "theme" && (
                  <div className="p-4 border-t border-neutral-200 dark:border-neutral-200">
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
                        Color Theme
                      </label>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleThemeChange("default")}
                          className={`w-8 h-8 rounded-full border-2 ${
                            formValues.themeColor === "default"
                              ? "border-primary-600 ring-2 ring-primary-300"
                              : "border-neutral-300"
                          } bg-neutral-700`}
                          aria-label="Default theme"
                        ></button>
                        <button
                          onClick={() => handleThemeChange("blue")}
                          className={`w-8 h-8 rounded-full border-2 ${
                            formValues.themeColor === "blue"
                              ? "border-primary-600 ring-2 ring-primary-300"
                              : "border-neutral-300"
                          } bg-blue-600`}
                          aria-label="Blue theme"
                        ></button>
                        <button
                          onClick={() => handleThemeChange("purple")}
                          className={`w-8 h-8 rounded-full border-2 ${
                            formValues.themeColor === "purple"
                              ? "border-primary-600 ring-2 ring-primary-300"
                              : "border-neutral-300"
                          } bg-purple-600`}
                          aria-label="Purple theme"
                        ></button>
                        <button
                          onClick={() => handleThemeChange("green")}
                          className={`w-8 h-8 rounded-full border-2 ${
                            formValues.themeColor === "green"
                              ? "border-primary-600 ring-2 ring-primary-300"
                              : "border-neutral-300"
                          } bg-green-600`}
                          aria-label="Green theme"
                        ></button>
                        <button
                          onClick={() => handleThemeChange("red")}
                          className={`w-8 h-8 rounded-full border-2 ${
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
              </div>

              {/* Overlay Settings Section */}
              <div className="mb-4 bg-white dark:bg-neutral-50 rounded-lg shadow-sm border border-neutral-200 dark:border-neutral-200 overflow-hidden">
                <div
                  className="flex justify-between items-center p-4 cursor-pointer"
                  onClick={() => toggleSection("overlay")}
                >
                  <div className="flex items-center">
                    <h3 className="text-base font-semibold text-neutral-800 dark:text-neutral-700">
                      Overlay Behavior
                    </h3>
                    {modifiedSections.overlay && (
                      <span className="ml-2 w-2 h-2 bg-green-500 rounded-full"></span>
                    )}
                  </div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={`h-5 w-5 text-neutral-500 transition-transform ${
                      expandedSection === "overlay"
                        ? "transform rotate-180"
                        : ""
                    }`}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>

                {expandedSection === "overlay" && (
                  <div className="p-4 border-t border-neutral-200 dark:border-neutral-200">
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
              </div>

              {/* Content Settings Section */}
              <div className="mb-4 bg-white dark:bg-neutral-50 rounded-lg shadow-sm border border-neutral-200 dark:border-neutral-200 overflow-hidden">
                <div
                  className="flex justify-between items-center p-4 cursor-pointer"
                  onClick={() => toggleSection("content")}
                >
                  <div className="flex items-center">
                    <h3 className="text-base font-semibold text-neutral-800 dark:text-neutral-700">
                      Content
                    </h3>
                    {modifiedSections.content && (
                      <span className="ml-2 w-2 h-2 bg-green-500 rounded-full"></span>
                    )}
                  </div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={`h-5 w-5 text-neutral-500 transition-transform ${
                      expandedSection === "content"
                        ? "transform rotate-180"
                        : ""
                    }`}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>

                {expandedSection === "content" && (
                  <div className="p-4 border-t border-neutral-200 dark:border-neutral-200">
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
            </div>
          </div>
        ) : (
          /* Preview Mode */
          <div className="h-full">
            {/* Preview Header */}
            <div className="bg-primary-600 dark:bg-primary-500 text-white p-2 flex items-center justify-between">
              <h3 className="text-sm font-semibold">Live Preview</h3>
              <span className="text-xs px-2 py-1 bg-primary-700 dark:bg-primary-600 rounded">
                Scroll to see overlay animation
              </span>
            </div>

            {/* Preview Container */}
            <div className="flex-1 h-[calc(100%-2.5rem)] bg-neutral-900 dark:bg-neutral-100 flex items-center justify-center p-2">
              <div
                className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-neutral-700 dark:border-neutral-300"
                style={{
                  width: "100%",
                  height: "100%",
                  maxWidth: "414px",
                  maxHeight: "90vh",
                }}
              >
                {/* Device Frame Elements */}
                <div className="absolute top-0 z-30 w-full flex justify-center">
                  <div className="w-32 h-6 bg-neutral-700 dark:bg-neutral-300 rounded-b-xl"></div>
                </div>

                {/* Wedding Invitation Container */}
                <div className="absolute inset-0 overflow-hidden">
                  <div className="device-frame-container">
                    <WeddingInvitationWrapper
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
                          isMobile: true,
                          isPreview: true,
                          themeColor: formValues.themeColor,
                        },
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Fixed bottom action bar - only visible in edit mode */}
      {activeTab === "edit" && (
        <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-neutral-50 border-t border-neutral-200 dark:border-neutral-200 p-4 flex justify-between">
          <button
            onClick={handleReset}
            className="bg-neutral-300 dark:bg-neutral-200 text-neutral-800 dark:text-neutral-700 px-4 py-2 rounded hover:bg-neutral-400 dark:hover:bg-neutral-300 transition-colors text-sm"
          >
            Reset
          </button>
          <button
            onClick={handleSaveChanges}
            className="bg-primary-800 dark:bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-900 dark:hover:bg-primary-500 transition-colors text-sm"
          >
            Save Changes
          </button>
        </div>
      )}
    </div>
  );
};

// Use the same WeddingInvitationWrapper component from your original code

export default MobileEventEditor;
