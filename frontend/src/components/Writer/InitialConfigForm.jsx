import React, { useState } from "react";
import { useWeddingAI } from "../contexts/WeddingAIContext";

/**
 * Initial configuration form to collect basic wedding details
 * for AI-generated content
 */
const InitialConfigForm = ({ onComplete }) => {
  const { weddingData, updateWeddingData, updateSection, generateInitialContent, isGenerating } = useWeddingAI();
  
  const [step, setStep] = useState(1);
  const [formErrors, setFormErrors] = useState({});

  // Validate current step
  const validateStep = () => {
    const errors = {};
    
    if (step === 1) {
      if (!weddingData.couple.partner1) errors.partner1 = "Required";
      if (!weddingData.couple.partner2) errors.partner2 = "Required";
    } else if (step === 2) {
      if (!weddingData.ceremony.date) errors.date = "Required";
      if (!weddingData.ceremony.venue) errors.venue = "Required";
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle next step
  const handleNext = () => {
    if (validateStep()) {
      setStep(step + 1);
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (validateStep()) {
      try {
        await generateInitialContent();
        if (onComplete) onComplete();
      } catch (error) {
        console.error("Error generating content:", error);
      }
    }
  };

  // Update couple information
  const handleCoupleChange = (field, value) => {
    updateWeddingData('couple', field, value);
  };

  // Update ceremony information
  const handleCeremonyChange = (field, value) => {
    updateWeddingData('ceremony', field, value);
  };

  // Update reception information
  const handleReceptionChange = (field, value) => {
    updateWeddingData('reception', field, value);
  };

  // Handle reception same as ceremony toggle
  const handleSameVenueChange = (e) => {
    const sameAsVenue = e.target.checked;
    updateWeddingData('reception', 'sameAsVenue', sameAsVenue);
    
    if (sameAsVenue) {
      updateWeddingData('reception', 'venue', weddingData.ceremony.venue);
      updateWeddingData('reception', 'address', weddingData.ceremony.address);
    }
  };

  // Update style preferences
  const handlePreferenceChange = (field, value) => {
    updateWeddingData('preferences', field, value);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Create Your Wedding Invitation
      </h2>
      
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          {[1, 2, 3].map((stepNumber) => (
            <div
              key={stepNumber}
              className={`w-10 h-10 rounded-full flex items-center justify-center ${
                step === stepNumber
                  ? "bg-red-500 text-white"
                  : step > stepNumber
                  ? "bg-green-500 text-white"
                  : "bg-gray-200 text-gray-600"
              }`}
            >
              {step > stepNumber ? "✓" : stepNumber}
            </div>
          ))}
        </div>
        <div className="h-2 bg-gray-200 rounded-full">
          <div
            className="h-2 bg-red-500 rounded-full transition-all duration-300"
            style={{ width: `${((step - 1) / 2) * 100}%` }}
          ></div>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Step 1: Couple Information */}
        {step === 1 && (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold mb-4">About the Couple</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-1">
                  Partner 1 Name *
                </label>
                <input
                  type="text"
                  value={weddingData.couple.partner1}
                  onChange={(e) => handleCoupleChange("partner1", e.target.value)}
                  className={`w-full p-2 border rounded-md ${
                    formErrors.partner1 ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {formErrors.partner1 && (
                  <p className="text-red-500 text-sm mt-1">{formErrors.partner1}</p>
                )}
              </div>
              
              <div>
                <label className="block text-gray-700 mb-1">
                  Partner 2 Name *
                </label>
                <input
                  type="text"
                  value={weddingData.couple.partner2}
                  onChange={(e) => handleCoupleChange("partner2", e.target.value)}
                  className={`w-full p-2 border rounded-md ${
                    formErrors.partner2 ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {formErrors.partner2 && (
                  <p className="text-red-500 text-sm mt-1">{formErrors.partner2}</p>
                )}
              </div>
            </div>
            
            <div>
              <label className="block text-gray-700 mb-1">
                How did you meet?
              </label>
              <textarea
                value={weddingData.couple.howTheyMet}
                onChange={(e) => handleCoupleChange("howTheyMet", e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
                placeholder="Share your story (helps with AI-generated content)"
                rows="3"
              ></textarea>
            </div>
            
            <div>
              <label className="block text-gray-700 mb-1">
                Your proposal story
              </label>
              <textarea
                value={weddingData.couple.proposalStory}
                onChange={(e) => handleCoupleChange("proposalStory", e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
                placeholder="How was the proposal? (optional but enriches AI content)"
                rows="3"
              ></textarea>
            </div>
            
            <div className="pt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="bg-red-500 hover:bg-red-600 text-white py-2 px-6 rounded-md font-medium"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Event Details */}
        {step === 2 && (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold mb-4">Event Details</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-1">
                  Wedding Date *
                </label>
                <input
                  type="date"
                  value={weddingData.ceremony.date}
                  onChange={(e) => handleCeremonyChange("date", e.target.value)}
                  className={`w-full p-2 border rounded-md ${
                    formErrors.date ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {formErrors.date && (
                  <p className="text-red-500 text-sm mt-1">{formErrors.date}</p>
                )}
              </div>
              
              <div>
                <label className="block text-gray-700 mb-1">
                  Ceremony Time
                </label>
                <input
                  type="time"
                  value={weddingData.ceremony.time}
                  onChange={(e) => handleCeremonyChange("time", e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-gray-700 mb-1">
                Ceremony Venue *
              </label>
              <input
                type="text"
                value={weddingData.ceremony.venue}
                onChange={(e) => handleCeremonyChange("venue", e.target.value)}
                className={`w-full p-2 border rounded-md ${
                  formErrors.venue ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="e.g., St. Paul's Cathedral"
              />
              {formErrors.venue && (
                <p className="text-red-500 text-sm mt-1">{formErrors.venue}</p>
              )}
            </div>
            
            <div>
              <label className="block text-gray-700 mb-1">
                Venue Address
              </label>
              <input
                type="text"
                value={weddingData.ceremony.address}
                onChange={(e) => handleCeremonyChange("address", e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
                placeholder="e.g., 123 Church Road, Lagos"
              />
            </div>
            
            <div className="pt-2">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={weddingData.reception.sameAsVenue}
                  onChange={handleSameVenueChange}
                  className="mr-2"
                />
                <span className="text-gray-700">Reception at the same venue</span>
              </label>
            </div>
            
            {!weddingData.reception.sameAsVenue && (
              <div className="space-y-4 pt-2">
                <div>
                  <label className="block text-gray-700 mb-1">
                    Reception Venue
                  </label>
                  <input
                    type="text"
                    value={weddingData.reception.venue}
                    onChange={(e) => handleReceptionChange("venue", e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md"
                    placeholder="e.g., Radisson Blu Hotel"
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 mb-1">
                    Reception Address
                  </label>
                  <input
                    type="text"
                    value={weddingData.reception.address}
                    onChange={(e) => handleReceptionChange("address", e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md"
                    placeholder="e.g., Victoria Island, Lagos"
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 mb-1">
                    Reception Time
                  </label>
                  <input
                    type="time"
                    value={weddingData.reception.time}
                    onChange={(e) => handleReceptionChange("time", e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                </div>
              </div>
            )}
            
            <div className="pt-4 flex justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="border border-gray-300 hover:bg-gray-100 text-gray-700 py-2 px-6 rounded-md font-medium"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="bg-red-500 hover:bg-red-600 text-white py-2 px-6 rounded-md font-medium"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Style Preferences */}
        {step === 3 && (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold mb-4">Style Preferences</h3>
            
            <div>
              <label className="block text-gray-700 mb-1">Theme</label>
              <select
                value={weddingData.preferences.theme}
                onChange={(e) => handlePreferenceChange("theme", e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="elegant">Elegant</option>
                <option value="rustic">Rustic</option>
                <option value="modern">Modern</option>
                <option value="bohemian">Bohemian</option>
                <option value="traditional">Traditional</option>
                <option value="minimalist">Minimalist</option>
                <option value="vintage">Vintage</option>
                <option value="romantic">Romantic</option>
              </select>
            </div>
            
            <div>
              <label className="block text-gray-700 mb-1">Style</label>
              <select
                value={weddingData.preferences.style}
                onChange={(e) => handlePreferenceChange("style", e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="traditional">Traditional</option>
                <option value="contemporary">Contemporary</option>
                <option value="casual">Casual</option>
                <option value="formal">Formal</option>
                <option value="whimsical">Whimsical</option>
                <option value="classic">Classic</option>
              </select>
            </div>
            
            <div>
              <label className="block text-gray-700 mb-1">Tone</label>
              <select
                value={weddingData.preferences.tone}
                onChange={(e) => handlePreferenceChange("tone", e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="formal">Formal</option>
                <option value="semi-formal">Semi-formal</option>
                <option value="casual">Casual</option>
                <option value="playful">Playful</option>
                <option value="romantic">Romantic</option>
                <option value="poetic">Poetic</option>
              </select>
            </div>
            
            <div>
              <label className="block text-gray-700 mb-1">Color Scheme</label>
              <select
                value={weddingData.preferences.colorScheme}
                onChange={(e) => handlePreferenceChange("colorScheme", e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="classic">Classic (Black & White)</option>
                <option value="pastel">Pastel</option>
                <option value="earthy">Earthy</option>
                <option value="jewel">Jewel Tones</option>
                <option value="monochromatic">Monochromatic</option>
                <option value="metallic">Metallic</option>
                <option value="bold">Bold & Bright</option>
              </select>
            </div>
            
            <div className="pt-6 flex justify-between">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="border border-gray-300 hover:bg-gray-100 text-gray-700 py-2 px-6 rounded-md font-medium"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={isGenerating}
                className={`bg-red-500 hover:bg-red-600 text-white py-2 px-6 rounded-md font-medium relative ${
                  isGenerating ? "opacity-80 cursor-not-allowed" : ""
                }`}
              >
                {isGenerating ? "Generating..." : "Create My Invitation"}
                {isGenerating && (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  </span>
                )}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default InitialConfigForm;