// import React from 'react';
// import { ArrowIcon } from './icons.jsx';

// const AttractionCard = ({ image, name, description, distance }) => (
//   <div className="rounded-lg overflow-hidden border border-gray-200">
//     <div className="h-32 bg-gray-200">
//       <img src={image} alt={name} className="w-full h-full object-cover" />
//     </div>
//     <div className="p-3">
//       <h4 className="font-bold text-gray-900">{name}</h4>
//       <p className="text-xs text-gray-600 mb-1">{description}</p>
//       <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">{distance}</span>
//     </div>
//   </div>
// );

// const AttractionsTab = ({ onViewLocalAttractions }) => {
//   const attractions = [
//     {
//       image: '/api/placeholder/400/300',
//       name: 'Lekki Conservation Centre',
//       description: 'Nature reserve with Africa\'s longest canopy walkway',
//       distance: '30 min from St. Paul\'s Cathedral'
//     },
//     {
//       image: '/api/placeholder/400/300',
//       name: 'Nike Art Gallery',
//       description: 'Five-story gallery showcasing Nigerian art',
//       distance: '20 min from Radisson Blu'
//     },
//     {
//       image: '/api/placeholder/400/300',
//       name: 'Tarkwa Bay Beach',
//       description: 'Sheltered beach accessible by boat',
//       distance: '40 min from Beachfront Restaurant'
//     },
//     {
//       image: '/api/placeholder/400/300',
//       name: 'Terra Kulture',
//       description: 'Cultural center with art, theater, and dining',
//       distance: '15 min from Radisson Blu'
//     }
//   ];

//   return (
//     <div>
//       <p className="text-sm sm:text-base text-gray-700 mb-4">
//         Make the most of your trip to Lagos! Here are some local attractions and activities to enjoy before or after our wedding.
//       </p>
      
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
//         {attractions.map((attraction, index) => (
//           <AttractionCard
//             key={index}
//             image={attraction.image}
//             name={attraction.name}
//             description={attraction.description}
//             distance={attraction.distance}
//           />
//         ))}
//       </div>
      
//       <button 
//         className="w-full mt-2 text-red-400 font-medium flex items-center justify-center"
//         onClick={onViewLocalAttractions}
//       >
//         View More Attractions
//         <ArrowIcon />
//       </button>
//     </div>
//   );
// };

// export default AttractionsTab;


import React, { useState, useEffect } from 'react';
import { ArrowIcon } from './icons.jsx';

// Helper function to format attraction name for use in image URLs
const formatImageQuery = (name) => {
  return encodeURIComponent(name + ' Lagos Nigeria');
};

// Get image URL based on attraction name - using Unsplash source as example
const getImageUrl = (name) => {
  // Replace spaces with plus signs for the query
  const query = formatImageQuery(name);
  
  // Create a deterministic image using Unsplash Source
  // This will return the same image for the same attraction name
  return `https://source.unsplash.com/featured/?${query}/400x300`;
  
  /* Alternative APIs you could use:
   * 1. Unsplash API (requires API key): https://api.unsplash.com/photos/random?query=${query}
   * 2. Pexels API (requires API key): https://api.pexels.com/v1/search?query=${query}
   * 3. Flickr API (requires API key): https://www.flickr.com/services/rest/?method=flickr.photos.search&text=${query}
   */
};

const AttractionCard = ({ name, description, distance }) => {
  const [imageUrl, setImageUrl] = useState('/api/placeholder/400/300');
  const [isLoading, setIsLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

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
    <div className="rounded-lg overflow-hidden border border-gray-200 hover:shadow-md transition-shadow">
      <div className="h-32 bg-gray-100 relative">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-gray-300 border-t-red-400 rounded-full animate-spin"></div>
          </div>
        )}
        
        <img 
          src={imageError ? '/api/placeholder/400/300' : imageUrl} 
          alt={name} 
          className={`w-full h-full object-cover ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}
        />
      </div>
      <div className="p-3">
        <h4 className="font-bold text-gray-900">{name}</h4>
        <p className="text-xs text-gray-600 mb-1">{description}</p>
        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">{distance}</span>
      </div>
    </div>
  );
};

const AttractionsTab = ({ onViewLocalAttractions }) => {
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
      <p className="text-sm sm:text-base text-gray-700 mb-4">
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
        className="w-full mt-2 text-red-400 font-medium flex items-center justify-center"
        onClick={onViewLocalAttractions}
      >
        View More Attractions
        <ArrowIcon />
      </button>
    </div>
  );
};

export default AttractionsTab;