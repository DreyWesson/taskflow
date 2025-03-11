import React, { useState } from "react";
import { WeddingAIProvider } from "../contexts/WeddingAIContext";
import InitialConfigForm from "./InitialConfigForm";
import ContentPreview from "./ContentPreview";

/**
 * Main component that integrates the AI wedding content generation workflow
 */
const AIWeddingGenerator = ({ onContentGenerated }) => {
  const [step, setStep] = useState("config"); // config, preview, apply
  
  // Handle completion of initial configuration
  const handleConfigComplete = () => {
    setStep("preview");
  };
  
  // Handle completion of content preview
  const handlePreviewComplete = () => {
    setStep("apply");
  };
  
  // Apply the AI-generated content to the wedding invitation
  const handleApplyContent = () => {
    // Logic to apply the content to your existing wedding invitation components
    console.log("Applying content to invitation");
    
    // Get the content from context and pass it up to parent component
    // This would typically come from useWeddingAI() hook
    const generatedContent = {
      story: "Our story content...",
      welcome: "Welcome message...",
      // Other content sections
    };
    
    if (onContentGenerated) {
      onContentGenerated(generatedContent);
    }
  };
  
  // Reset the process and start over
  const handleReset = () => {
    setStep("config");
  };
  
  return (
    <WeddingAIProvider>
      <div className="min-h-screen bg-gray-100 py-8 px-4">
        {/* Process steps indicator */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="flex justify-between items-center">
            <div className="flex flex-col items-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${
                step === "config" ? "bg-red-500" : (step === "preview" || step === "apply") ? "bg-green-500" : "bg-gray-300"
              }`}>
                1
              </div>
              <span className="mt-2 text-sm font-medium">Basic Info</span>
            </div>
            
            <div className="flex-1 h-1 mx-2 bg-gray-200">
              <div className={`h-1 bg-green-500 transition-all ${
                (step === "preview" || step === "apply") ? "w-full" : "w-0"
              }`}></div>
            </div>
            
            <div className="flex flex-col items-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${
                step === "preview" ? "bg-red-500" : step === "apply" ? "bg-green-500" : "bg-gray-300"
              }`}>
                2
              </div>
              <span className="mt-2 text-sm font-medium">Review Content</span>
            </div>
            
            <div className="flex-1 h-1 mx-2 bg-gray-200">
              <div className={`h-1 bg-green-500 transition-all ${
                step === "apply" ? "w-full" : "w-0"
              }`}></div>
            </div>
            
            <div className="flex flex-col items-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${
                step === "apply" ? "bg-red-500" : "bg-gray-300"
              }`}>
                3
              </div>
              <span className="mt-2 text-sm font-medium">Apply & Customize</span>
            </div>
          </div>
        </div>
        
        {/* Current step content */}
        <div className="max-w-4xl mx-auto">
          {step === "config" && (
            <InitialConfigForm onComplete={handleConfigComplete} />
          )}
          
          {step === "preview" && (
            <div>
              <ContentPreview />
              <div className="mt-6 text-center">
                <button
                  onClick={handlePreviewComplete}
                  className="px-6 py-3 bg-red-500 text-white rounded-md hover:bg-red-600 font-medium"
                >
                  I'm Happy with the Content
                </button>
                <p className="mt-2 text-sm text-gray-600">
                  You can always come back and edit content later
                </p>
              </div>
            </div>
          )}
          
          {step === "apply" && (
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold mb-4 text-center">Apply AI-Generated Content</h2>
              
              <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6 text-green-700">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-green-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm">
                      Your content has been successfully generated! You can now apply it to your wedding invitation.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Content Sections Generated:</h3>
                
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <svg className="h-5 w-5 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Welcome Message
                  </li>
                  <li className="flex items-center">
                    <svg className="h-5 w-5 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Our Story
                  </li>
                  <li className="flex items-center">
                    <svg className="h-5 w-5 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Ceremony Details
                  </li>
                  <li className="flex items-center">
                    <svg className="h-5 w-5 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Reception Information
                  </li>
                  <li className="flex items-center">
                    <svg className="h-5 w-5 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    RSVP Instructions
                  </li>
                  <li className="flex items-center">
                    <svg className="h-5 w-5 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Attire Suggestions
                  </li>
                </ul>
              </div>
              
              <div className="text-center space-y-4">
                <button
                  onClick={handleApplyContent}
                  className="w-full sm:w-auto px-6 py-3 bg-red-500 text-white rounded-md hover:bg-red-600 font-medium"
                >
                  Apply Content to My Invitation
                </button>
                
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <button
                    onClick={() => setStep("preview")}
                    className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-100"
                  >
                    Go Back to Edit
                  </button>
                  
                  <button
                    onClick={handleReset}
                    className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-100"
                  >
                    Start Over
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </WeddingAIProvider>
  );
};

export default AIWeddingGenerator;