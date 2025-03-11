import React, { useState } from 'react';
import WeddingInvitation from './components/invitation/WeddingInvitation';
import AIWeddingGenerator from './AIWeddingGenerator';
import './styles/global.css';

const App = () => {
  const [showAIGenerator, setShowAIGenerator] = useState(false);
  const [weddingData, setWeddingData] = useState(null);
  
  // This function would be called from AIWeddingGenerator when content is finalized
  const handleContentGenerated = (data) => {
    setWeddingData(data);
    setShowAIGenerator(false);
  };
  
  return (
    <div className="min-h-screen bg-black">
      {!showAIGenerator ? (
        <div>
          {/* Main wedding invitation component */}
          <WeddingInvitation weddingData={weddingData} />
          
          {/* AI Generator Button - Only show if no data has been generated yet */}
          {!weddingData && (
            <div className="fixed bottom-6 right-6 z-50">
              <button
                onClick={() => setShowAIGenerator(true)}
                className="bg-red-500 hover:bg-red-600 text-white rounded-full w-16 h-16 flex items-center justify-center shadow-lg transition-colors"
                aria-label="Generate content with AI"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                </svg>
              </button>
              
              <div className="absolute bottom-20 right-0 bg-white p-3 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-sm text-gray-700 whitespace-nowrap">Generate with AI</p>
              </div>
            </div>
          )}
          
          {/* Edit button - Only show if data has been generated */}
          {weddingData && (
            <div className="fixed bottom-6 right-6 z-50">
              <button
                onClick={() => setShowAIGenerator(true)}
                className="bg-blue-500 hover:bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center shadow-lg transition-colors"
                aria-label="Edit AI-generated content"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
            </div>
          )}
        </div>
      ) : (
        /* AI Content Generator */
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black bg-opacity-80">
          {/* Close button */}
          <button
            onClick={() => setShowAIGenerator(false)}
            className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg"
            aria-label="Close generator"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          
          <AIWeddingGenerator onContentGenerated={handleContentGenerated} />
        </div>
      )}
    </div>
  );
};

export default App;