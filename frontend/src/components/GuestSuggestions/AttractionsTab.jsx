import React, { useState, useEffect } from 'react';
import { ArrowIcon } from './icons.jsx';
import { useTheme } from '../../contexts/ThemeContext';
import { getDistanceTagClasses } from '../../../utils/tableUtils';

// Helper function to format attraction name for use in image URLs
const formatImageQuery = (name) => {
  return encodeURIComponent(name + ' Lagos Nigeria');
};

// Get image URL based on attraction name - using Unsplash source as example
const getImageUrl = (name) => {
  // Replace spaces with plus signs for the query
  const query = formatImageQuery(name);

  return `https://source.unsplash.com/featured/?${query}/400x300`;
};

const AttractionCard = ({ name, description, distance }) => {
  const { isDarkMode } = useTheme();
  const [imageUrl, setImageUrl] = useState('/api/placeholder/400/300');
  const [isLoading, setIsLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  
  // Get the appropriate tag classes based on distance
  const tagClasses = getDistanceTagClasses(distance);

  useEffect(() => {
    // Get dynamic image URL based on attraction name
    const url = getImageUrl(name);
    
    // Create a new image to pre-load
    const img = new Image();
    img.src = url;
    
    img.onload = () => {
      setImageUrl(url);
      setIsLoading(false);
    };
    
    img.onerror = () => {
      // Fallback to placeholder if image loading fails
      setImageError(true);
      setIsLoading(false);
    };
    
    return () => {
      // Clean up
      img.onload = null;
      img.onerror = null;
    };
  }, [name]);

  return (
    <div className="rounded-lg overflow-hidden border border-neutral-200 dark:border-neutral-300 hover:shadow-md transition-shadow bg-white dark:bg-neutral-100">
      <div className="h-32 bg-neutral-100 dark:bg-neutral-200 relative transition-colors duration-300">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-neutral-300 dark:border-neutral-400 border-t-primary-600 dark:border-t-primary-500 rounded-full animate-spin"></div>
          </div>
        )}
        
        <img 
          src={imageError ? '/api/placeholder/400/300' : imageUrl} 
          alt={name} 
          className={`w-full h-full object-cover ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}
        />
      </div>
      <div className="p-3">
        <h4 className="font-bold text-neutral-800 dark:text-neutral-600">{name}</h4>
        <p className="text-xs text-neutral-600 dark:text-neutral-500 mb-1">{description}</p>
        {/* Updated tag styling with consistent colors for both themes */}
        <span className={`text-xs px-2 py-1 rounded-full ${tagClasses} transition-colors duration-300`}>
          {distance}
        </span>
      </div>
    </div>
  );
};

const AttractionsTab = ({ onViewLocalAttractions }) => {
  const { isDarkMode } = useTheme();
  
  const attractions = [
    {
      name: 'Lekki Conservation Centre',
      description: 'Nature reserve with Africa\'s longest canopy walkway',
      distance: '30 min from St. Paul\'s Cathedral'
    },
    {
      name: 'Nike Art Gallery',
      description: 'Five-story gallery showcasing Nigerian art',
      distance: '20 min from Radisson Blu'
    },
    {
      name: 'Tarkwa Bay Beach',
      description: 'Sheltered beach accessible by boat',
      distance: '40 min from Beachfront Restaurant'
    },
    {
      name: 'Terra Kulture',
      description: 'Cultural center with art, theater, and dining',
      distance: '15 min from Radisson Blu'
    }
  ];

  return (
    <div>
      <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-500 mb-4 transition-colors duration-300">
        Make the most of your trip to Lagos! Here are some local attractions and activities to enjoy before or after our wedding.
      </p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        {attractions.map((attraction, index) => (
          <AttractionCard
            key={index}
            name={attraction.name}
            description={attraction.description}
            distance={attraction.distance}
          />
        ))}
      </div>
      
      <button 
        className="w-full mt-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium flex items-center justify-center transition-colors duration-300"
        onClick={onViewLocalAttractions}
      >
        View More Attractions
        <ArrowIcon />
      </button>
    </div>
  );
};

export default AttractionsTab;
