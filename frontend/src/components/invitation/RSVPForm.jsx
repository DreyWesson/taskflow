
// Option 2: Separate Google Form per Event (Recommended)
// Create a unique Google Form for each host/event:
// Pros:
// Full customization for each event
// Clean data separation between events
// Direct access control (can share specific forms with specific hosts)
// Better privacy and security
// More scalable as you grow
// Easier to troubleshoot issues
// Cons:
// More forms to manage
// Need to automate form creation for efficiency
// Requires good organizational system
// Implementation Strategy for Option 2
// If you go with separate forms (recommended), you could:
// Create a Form Template System:
// Build a few base templates for different event types
// Programmatically create copies using Google Apps Script
// Customize each copy with event-specific details
// Build a Management Dashboard:
// Track all forms and their associated events/hosts
// Provide hosts access to only their form responses
// Centralize some analytics for your business needs
// Automate Response Handling:
// Set up automated email notifications for new responses
// Create guest list exports in standard formats
// Offer analytics dashboards per event
// Technical Implementation
// For a scalable startup approach, I recommend:
// CopyHost 1 ---> Event A ---> Google Form A
//        \--> Event B ---> Google Form B
// Host 2 ---> Event C ---> Google Form C
//        \--> Event D ---> Google Form D
// This model allows you to:
// Scale better as you add hosts and events
// Keep data properly segregated
// Customize each form for the specific event
// Provide hosts with direct access to just their data
// Avoid hitting Google Forms limitations
// The key to making this manageable would be developing good internal tools to automate the form creation, customization, and management process.


import React, { useState } from "react";

export const RSVPForm = () => {
  const [loading, setLoading] = useState(true);

  // Handle iframe load event
  const handleIframeLoad = () => {
    setLoading(false);
  };
  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto bg-white rounded-lg overflow-hidden">
      {/* Header with couple's names */}
      <div className="relative w-full h-64 bg-gray-800">
        <img
          src="/assets/blake-carpenter-ujEVPnfBDTY-unsplash.jpg"
          alt="Couple"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
          <h1 className="text-4xl font-serif mb-1">Deborah &</h1>
          <h1 className="text-4xl font-serif">Damilare</h1>
          <p className="mt-4 tracking-widest">APRIL 26, 2025</p>
        </div>
      </div>

      {/* RSVP Section */}
      <div className="w-full p-6">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold mb-2">RSVP</h2>
          <p className="text-gray-600">Please respond by March 26, 2025</p>
        </div>

        {/* Google Form Container */}
        <div className="relative">
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
              <div className="flex flex-col items-center">
                <svg
                  className="animate-spin h-8 w-8 text-pink-400 mb-2"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                <span className="text-gray-600">Loading form...</span>
              </div>
            </div>
          )}

          {/* 
            IMPORTANT NOTES:
            1. Replace the src URL with your actual Google Form embed URL
            2. You should set up your Google Form first and get the embed link
            3. Make sure to add "?embedded=true" at the end of your form URL
            4. Adjust the height as needed based on your form length
          */}
          <iframe
            src="https://docs.google.com/forms/d/e/1FAIpQLSe6ObC1uweLSff1ctWIpvZ8ih47_L20qJzDXi1W2Ne7B_-fMQ/viewform?embedded=true"
            width="100%"
            height="1512"
            frameBorder="0"
            marginHeight="0"
            marginWidth="0"
            onLoad={handleIframeLoad}
          >
            Loading form…
          </iframe>
        </div>
      </div>
    </div>
  );
};
