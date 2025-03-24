import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Save, RotateCcw, Maximize2, Minimize2, CheckCircle } from 'lucide-react';

const TabletWeddingEditor = () => {
  const [formValues, setFormValues] = useState({
    // Default values
    brideName: "Deborah",
    groomName: "'Damilare",
    ceremonyDate: "April 26, 2025",
    ceremonyTime: "2:00 PM",
    venueName: "St. Paul's Cathedral",
    venueAddress: "123 Church Road, Lagos",
    overlayStartPosition: 70,
    overlayMinPosition: 15,
    maxScrollHeight: 300,
    transitionDuration: 0.05,
    useEasing: true,
    themeColor: "default",
    backgroundImages: ["/api/placeholder/800/1200", "/api/placeholder/800/1200", "/api/placeholder/800/1200"],
    storyParagraph1: "Deborah and 'Damilare's journey began three years ago...",
    storyParagraph2: "After two wonderful years together..."
  });
  
  const [previewMode, setPreviewMode] = useState("tablet");
  const [orientation, setOrientation] = useState("portrait");
  const [expandedPreview, setExpandedPreview] = useState(false);
  const [activeSection, setActiveSection] = useState("theme");
  
  // Track sections that have been modified
  const [modifiedSections, setModifiedSections] = useState({
    theme: false,
    overlay: false,
    content: false
  });
  
  // Main layout configuration based on orientation and preview state
  const getLayoutConfig = () => {
    if (expandedPreview) {
      return {
        editorWidth: "0%",
        previewWidth: "100%",
        previewHeight: "100%",
        editorHeight: "0%"
      };
    }
    
    if (orientation === "landscape") {
      return {
        editorWidth: "40%",
        previewWidth: "60%",
        previewHeight: "100%",
        editorHeight: "100%"
      };
    } else {
      return {
        editorWidth: "100%",
        previewWidth: "100%",
        previewHeight: "40%",
        editorHeight: "60%"
      };
    }
  };
  
  const layoutConfig = getLayoutConfig();
  
  // Update orientation based on window size
  useEffect(() => {
    const handleResize = () => {
      setOrientation(window.innerWidth > window.innerHeight ? "landscape" : "portrait");
    };
    
    // Set initial orientation
    handleResize();
    
    // Add event listener
    window.addEventListener('resize', handleResize);
    
    // Cleanup
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    // Update form values
    setFormValues(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : type === "number" ? parseFloat(value) : value,
    }));
    
    // Mark section as modified
    const section = getSectionForField(name);
    if (section) {
      setModifiedSections(prev => ({
        ...prev,
        [section]: true
      }));
    }
  };
  
  // Helper function to determine which section a field belongs to
  const getSectionForField = (fieldName) => {
    const themeFields = ["themeColor"];
    const overlayFields = ["overlayStartPosition", "overlayMinPosition", "maxScrollHeight", "transitionDuration", "useEasing"];
    const contentFields = ["brideName", "groomName", "ceremonyDate", "ceremonyTime", "venueName", "venueAddress", "storyParagraph1", "storyParagraph2"];
    
    if (themeFields.includes(fieldName)) return "theme";
    if (overlayFields.includes(fieldName)) return "overlay";
    if (contentFields.includes(fieldName)) return "content";
    return null;
  };
  
  const togglePreviewExpand = () => {
    setExpandedPreview(!expandedPreview);
  };
  
  const handleSave = () => {
    // Save implementation
    alert("Changes saved!");
  };
  
  const handleReset = () => {
    // Reset implementation
    if (confirm("Reset all changes?")) {
      // Reset logic here
    }
  };
  
  // Render navigation tabs
  const renderTabs = () => {
    const tabs = [
      { id: "theme", label: "Theme" },
      { id: "overlay", label: "Overlay" },
      { id: "content", label: "Content" }
    ];
    
    return (
      <div className="flex border-b border-neutral-200 bg-white">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`px-4 py-3 text-sm font-medium relative ${
              activeSection === tab.id 
                ? "text-primary-600 border-b-2 border-primary-600" 
                : "text-neutral-600 hover:text-neutral-800"
            }`}
            onClick={() => setActiveSection(tab.id)}
          >
            {tab.label}
            {modifiedSections[tab.id] && (
              <span className="absolute -top-1 -right-1">
                <CheckCircle className="w-3 h-3 text-green-500" />
              </span>
            )}
          </button>
        ))}
      </div>
    );
  };
  
  // Render theme settings form
  const renderThemeSettings = () => {
    if (activeSection !== "theme") return null;
    
    return (
      <div className="p-4">
        <div className="mb-4">
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-600 mb-1">
            Color Theme
          </label>
          <div className="flex space-x-2">
            <button
              className={`w-8 h-8 rounded-full border-2 ${formValues.themeColor === "default" ? "border-primary-600 ring-2 ring-primary-300" : "border-neutral-300"} bg-neutral-700`}
              aria-label="Default theme"
            ></button>
            <button
              className={`w-8 h-8 rounded-full border-2 ${formValues.themeColor === "blue" ? "border-primary-600 ring-2 ring-primary-300" : "border-neutral-300"} bg-blue-600`}
              aria-label="Blue theme"
            ></button>
            <button
              className={`w-8 h-8 rounded-full border-2 ${formValues.themeColor === "purple" ? "border-primary-600 ring-2 ring-primary-300" : "border-neutral-300"} bg-purple-600`}
              aria-label="Purple theme"
            ></button>
            <button
              className={`w-8 h-8 rounded-full border-2 ${formValues.themeColor === "green" ? "border-primary-600 ring-2 ring-primary-300" : "border-neutral-300"} bg-green-600`}
              aria-label="Green theme"
            ></button>
            <button
              className={`w-8 h-8 rounded-full border-2 ${formValues.themeColor === "red" ? "border-primary-600 ring-2 ring-primary-300" : "border-neutral-300"} bg-red-600`}
              aria-label="Red theme"
            ></button>
          </div>
        </div>
      </div>
    );
  };
  
  // Render overlay settings form
  const renderOverlaySettings = () => {
    if (activeSection !== "overlay") return null;
    
    return (
      <div className="p-4">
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
    );
  };
  
  // Render content settings form
  const renderContentSettings = () => {
    if (activeSection !== "content") return null;
    
    return (
      <div className="p-4">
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
      </div>
    );
  };
  
  const renderPreview = () => {
    return (
      <div className="flex flex-col h-full">
        <div className="bg-primary-600 text-white p-2 flex items-center justify-between">
          <h2 className="text-sm font-bold">Live Preview</h2>
          <div className="flex items-center space-x-2">
            <div className="flex bg-primary-700 rounded overflow-hidden">
              <button
                className={`px-2 py-1 text-xs ${previewMode === 'mobile' ? 'bg-primary-500' : 'bg-transparent'}`}
                onClick={() => setPreviewMode('mobile')}
              >
                Mobile
              </button>
              <button
                className={`px-2 py-1 text-xs ${previewMode === 'tablet' ? 'bg-primary-500' : 'bg-transparent'}`}
                onClick={() => setPreviewMode('tablet')}
              >
                Tablet
              </button>
            </div>
            <button
              onClick={togglePreviewExpand}
              className="text-white p-1 rounded hover:bg-primary-700"
            >
              {expandedPreview ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            </button>
          </div>
        </div>
        
        {/* Preview Content */}
        <div className="flex-1 bg-neutral-800 flex items-center justify-center p-2">
          <div className="bg-neutral-900 rounded-2xl overflow-hidden shadow-xl border-8 border-neutral-700 max-h-full w-auto">
            <div className="absolute top-0 z-30 w-full flex justify-center">
              <div className="w-24 h-4 bg-neutral-700 rounded-b-xl"></div>
            </div>
            
            {/* This would be your actual preview component */}
            <div className="h-full w-full min-h-64 flex items-center justify-center text-white text-center">
              <div className="p-8">
                <h1 className="text-3xl font-serif mb-2">
                  {formValues.brideName} & {formValues.groomName}
                </h1>
                <div className="bg-purple-600 text-white inline-block px-4 py-1 rounded-full mt-4">
                  {formValues.ceremonyDate}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  return (
    <div className="flex flex-col h-screen bg-neutral-100">
      {/* Main header with app title and action buttons */}
      <div className="bg-white border-b border-neutral-200 px-4 py-2 flex items-center justify-between">
        <h1 className="text-lg font-semibold text-neutral-800">Wedding Invitation Editor</h1>
        
        <div className="flex space-x-3">
          <button
            onClick={handleReset}
            className="bg-neutral-200 text-neutral-800 px-3 py-1 text-sm rounded hover:bg-neutral-300 transition-colors flex items-center"
          >
            <RotateCcw className="w-3 h-3 mr-1" />
            Reset
          </button>
          <button
            onClick={handleSave}
            className="bg-primary-600 text-white px-3 py-1 text-sm rounded hover:bg-primary-700 transition-colors flex items-center"
          >
            <Save className="w-3 h-3 mr-1" />
            Save
          </button>
        </div>
      </div>
      
      {/* Adaptive Layout Container */}
      <div 
        className={`flex flex-1 ${orientation === 'portrait' ? 'flex-col' : 'flex-row'} overflow-hidden`}
      >
        {/* Editor Section */}
        {!expandedPreview && (
          <div 
            className={`bg-white border-r border-neutral-200 overflow-hidden flex flex-col`}
            style={{
              width: layoutConfig.editorWidth,
              height: layoutConfig.editorHeight
            }}
          >
            {/* Tabs Navigation */}
            {renderTabs()}
            
            {/* Active Section Content - Scrollable Area */}
            <div className="flex-1 overflow-y-auto">
              {renderThemeSettings()}
              {renderOverlaySettings()}
              {renderContentSettings()}
            </div>
          </div>
        )}
        
        {/* Preview Section */}
        <div 
          className="overflow-hidden"
          style={{
            width: layoutConfig.previewWidth,
            height: layoutConfig.previewHeight
          }}
        >
          {renderPreview()}
        </div>
      </div>
    </div>
  );
};

export default TabletWeddingEditor;