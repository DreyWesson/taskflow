import React, { useState } from "react";
import { useWeddingAI } from "../contexts/WeddingAIContext";

/**
 * Content Preview component to display and refine AI-generated wedding content
 */
const ContentPreview = () => {
  const { 
    weddingData, 
    isGenerating, 
    error, 
    refineContentSection,
    generateStorySection
  } = useWeddingAI();

  const [activeSection, setActiveSection] = useState("welcome");
  const [refinementInstructions, setRefinementInstructions] = useState("");
  const [showInstructionInput, setShowInstructionInput] = useState(false);
  
  const content = weddingData.generatedContent;
  
  // Handle section selection
  const handleSectionSelect = (section) => {
    setActiveSection(section);
    setShowInstructionInput(false);
    setRefinementInstructions("");
  };
  
  // Handle refinement of current section
  const handleRefinement = async () => {
    if (!refinementInstructions.trim()) return;
    
    await refineContentSection(activeSection, refinementInstructions);
    setRefinementInstructions("");
    setShowInstructionInput(false);
  };
  
  // Generate a new story section
  const handleRegenerateStory = async () => {
    await generateStorySection();
  };
  
  // Get title for current section
  const getSectionTitle = (section) => {
    const titles = {
      welcome: "Welcome Message",
      story: "Our Story",
      ceremonyDetails: "Ceremony Details",
      receptionDetails: "Reception Information",
      rsvpInstructions: "RSVP Instructions",
      attireSuggestions: "Attire Suggestions"
    };
    
    return titles[section] || section;
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="bg-red-500 text-white py-4 px-6">
        <h2 className="text-2xl font-bold">AI-Generated Content Preview</h2>
        <p className="opacity-90">
          Review, edit, and refine the content for your wedding invitation
        </p>
      </div>
      
      {error && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4">
          <p>{error}</p>
        </div>
      )}
      
      <div className="flex flex-col md:flex-row">
        {/* Sidebar for section selection */}
        <div className="md:w-1/4 bg-gray-50 border-r">
          <nav className="p-4">
            <ul>
              {Object.keys(content).map((section) => (
                <li key={section} className="mb-1">
                  <button
                    onClick={() => handleSectionSelect(section)}
                    className={`w-full text-left px-4 py-2 rounded-md ${
                      activeSection === section
                        ? "bg-red-100 text-red-700 font-medium"
                        : "hover:bg-gray-200"
                    }`}
                  >
                    {getSectionTitle(section)}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        
        {/* Main content area */}
        <div className="md:w-3/4 p-6">
          <div className="mb-4 flex justify-between items-center">
            <h3 className="text-xl font-bold">{getSectionTitle(activeSection)}</h3>
            
            <div className="flex space-x-2">
              {activeSection === "story" && (
                <button
                  onClick={handleRegenerateStory}
                  disabled={isGenerating}
                  className={`text-sm px-3 py-1 border border-gray-300 rounded-md ${
                    isGenerating ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-100"
                  }`}
                >
                  Regenerate Story
                </button>
              )}
              
              <button
                onClick={() => setShowInstructionInput(!showInstructionInput)}
                className="text-sm px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600"
              >
                {showInstructionInput ? "Cancel" : "Refine This"}
              </button>
            </div>
          </div>
          
          {/* Content display */}
          <div className="bg-white border rounded-md p-4 mb-4">
            {isGenerating ? (
              <div className="flex items-center justify-center py-8">
                <svg className="animate-spin h-8 w-8 text-red-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </div>
            ) : content[activeSection] ? (
              <div className="prose max-w-none">
                {content[activeSection].split('\n').map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 italic">
                No content generated yet for this section.
              </p>
            )}
          </div>
          
          {/* Refinement instructions input */}
          {showInstructionInput && (
            <div className="bg-gray-50 border rounded-md p-4">
              <label className="block text-gray-700 mb-2 font-medium">
                How would you like to refine this section?
              </label>
              <textarea
                value={refinementInstructions}
                onChange={(e) => setRefinementInstructions(e.target.value)}
                placeholder="e.g., Make it more formal, Add more details about our relationship, Make it shorter..."
                className="w-full p-2 border border-gray-300 rounded-md mb-3"
                rows="3"
              ></textarea>
              <div className="flex justify-end">
                <button
                  onClick={handleRefinement}
                  disabled={!refinementInstructions.trim() || isGenerating}
                  className={`px-4 py-2 bg-red-500 text-white rounded-md ${
                    !refinementInstructions.trim() || isGenerating
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:bg-red-600"
                  }`}
                >
                  {isGenerating ? "Processing..." : "Apply Changes"}
                </button>
              </div>
            </div>
          )}
          
          {/* Usage tips */}
          <div className="mt-6 bg-blue-50 border-l-4 border-blue-500 p-4 text-sm text-blue-700">
            <h4 className="font-bold mb-1">AI Content Tips:</h4>
            <ul className="list-disc list-inside">
              <li>Use the "Refine This" button to give specific instructions for changes</li>
              <li>Try instructions like "make it more romantic" or "include more details about the venue"</li>
              <li>You can regenerate your story completely if you're not satisfied</li>
              <li>All content will be applied to your invitation when finished</li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="bg-gray-100 px-6 py-4 flex justify-between items-center">
        <button
          className="px-4 py-2 border border-gray-300 bg-white rounded-md hover:bg-gray-50"
        >
          Back to Settings
        </button>
        
        <button
          className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
        >
          Save and Continue
        </button>
      </div>
    </div>
  );
};

export default ContentPreview;