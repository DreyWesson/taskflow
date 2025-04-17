import React, { createContext, useState, useContext } from 'react';
import aiSuggestionService from '../services/aiSuggestionService';

// Create context
const WeddingAIContext = createContext();

/**
 * Provider component for Wedding AI suggestions and content
 */
export const WeddingAIProvider = ({ children }) => {
  // State for wedding data
  const [weddingData, setWeddingData] = useState({
    couple: {
      partner1: '',
      partner2: '',
      howTheyMet: '',
      relationshipLength: '',
      proposalStory: ''
    },
    ceremony: {
      date: '',
      time: '',
      venue: '',
      address: ''
    },
    reception: {
      sameAsVenue: true,
      venue: '',
      address: '',
      time: ''
    },
    preferences: {
      theme: 'elegant',
      style: 'traditional',
      tone: 'formal',
      colorScheme: 'classic'
    },
    generatedContent: {
      welcome: '',
      story: '',
      ceremonyDetails: '',
      receptionDetails: '',
      rsvpInstructions: '',
      attireSuggestions: ''
    },
    designSuggestions: {
      colorPalette: [],
      themeOptions: []
    }
  });

  // Loading state
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Update specific field in the wedding data
   */
  const updateWeddingData = (section, field, value) => {
    setWeddingData(prevData => ({
      ...prevData,
      [section]: {
        ...prevData[section],
        [field]: value
      }
    }));
  };

  /**
   * Update multiple fields at once
   */
  const updateSection = (section, data) => {
    setWeddingData(prevData => ({
      ...prevData,
      [section]: {
        ...prevData[section],
        ...data
      }
    }));
  };

  /**
   * Generate initial content based on basic information
   */
  const generateInitialContent = async () => {
    setIsGenerating(true);
    setError(null);
    
    try {
      // Extract basic info needed for generation
      const basicInfo = {
        partner1: weddingData.couple.partner1,
        partner2: weddingData.couple.partner2,
        date: weddingData.ceremony.date,
        ceremonyTime: weddingData.ceremony.time,
        ceremonyVenue: weddingData.ceremony.venue,
        receptionVenue: weddingData.reception.sameAsVenue 
          ? weddingData.ceremony.venue 
          : weddingData.reception.venue
      };
      
      // Generate content using AI service
      const generatedContent = await aiSuggestionService.generateWeddingContent(
        basicInfo,
        weddingData.preferences
      );
      
      // Update state with generated content
      updateSection('generatedContent', generatedContent);
      
      return generatedContent;
    } catch (err) {
      setError('Failed to generate content. Please try again.');
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  /**
   * Generate "Our Story" section based on couple details
   */
  const generateStorySection = async () => {
    setIsGenerating(true);
    setError(null);
    
    try {
      const storyContent = await aiSuggestionService.generateStory(weddingData.couple);
      
      updateWeddingData('generatedContent', 'story', storyContent);
      return storyContent;
    } catch (err) {
      setError('Failed to generate your story. Please try again.');
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  /**
   * Get theme and color suggestions
   */
  const getThemeAndColorSuggestions = async () => {
    setIsGenerating(true);
    setError(null);
    
    try {
      const weddingDetails = {
        date: weddingData.ceremony.date,
        venue: weddingData.ceremony.venue,
        stylePreferences: [
          weddingData.preferences.theme,
          weddingData.preferences.style,
          weddingData.preferences.tone
        ]
      };
      
      const suggestions = await aiSuggestionService.suggestThemeAndColors(weddingDetails);
      
      updateSection('designSuggestions', {
        themeOptions: suggestions.themes,
        colorPalette: suggestions.colorSchemes
      });
      
      return suggestions;
    } catch (err) {
      setError('Failed to generate design suggestions. Please try again.');
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  /**
   * Refine specific content section with AI
   */
  const refineContentSection = async (section, instruction) => {
    setIsGenerating(true);
    setError(null);
    
    try {
      const currentContent = weddingData.generatedContent[section];
      const refinedContent = await aiSuggestionService.refineContent(currentContent, instruction);
      
      updateWeddingData('generatedContent', section, refinedContent);
      return refinedContent;
    } catch (err) {
      setError(`Failed to refine ${section}. Please try again.`);
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  // Context value
  const value = {
    weddingData,
    updateWeddingData,
    updateSection,
    isGenerating,
    error,
    generateInitialContent,
    generateStorySection,
    getThemeAndColorSuggestions,
    refineContentSection
  };

  return (
    <WeddingAIContext.Provider value={value}>
      {children}
    </WeddingAIContext.Provider>
  );
};

// Custom hook for using the wedding AI context
export const useWeddingAI = () => {
  const context = useContext(WeddingAIContext);
  if (!context) {
    throw new Error('useWeddingAI must be used within a WeddingAIProvider');
  }
  return context;
};

export default WeddingAIContext;