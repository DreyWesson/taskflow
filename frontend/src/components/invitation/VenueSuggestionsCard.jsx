// import React, { useState, useMemo } from 'react';
// import { useTheme } from '../../contexts/ThemeContext';

// // Memoized SVG components for icons with theme support
// const GiftIcon = React.memo(() => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary-500" viewBox="0 0 20 20" fill="currentColor">
//     <path fillRule="evenodd" d="M5 5a3 3 0 015-2.236A3 3 0 0114.83 6H16a2 2 0 110 4h-5V9a1 1 0 10-2 0v1H4a2 2 0 110-4h1.17C5.06 5.687 5 5.35 5 5zm4 1V5a1 1 0 10-1 1h1zm3 0a1 1 0 10-1-1v1h1z" clipRule="evenodd" />
//     <path d="M9 11H3v5a2 2 0 002 2h4v-7zM11 18h4a2 2 0 002-2v-5h-6v7z" />
//   </svg>
// ));

// const HotelIcon = React.memo(() => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary-500" viewBox="0 0 20 20" fill="currentColor">
//     <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
//   </svg>
// ));

// const FoodIcon = React.memo(() => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary-500" viewBox="0 0 20 20" fill="currentColor">
//     <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
//   </svg>
// ));

// const ArrowIcon = React.memo(() => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
//     <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
//   </svg>
// ));

// // Add display names for debugging
// GiftIcon.displayName = 'GiftIcon';
// HotelIcon.displayName = 'HotelIcon';
// FoodIcon.displayName = 'FoodIcon';
// ArrowIcon.displayName = 'ArrowIcon';

// const VenueSuggestionsCard = ({ eventData, onViewMore }) => {
//   const { isDarkMode } = useTheme();
  
//   // Get unique venue locations from event data
//   const locations = useMemo(() => {
//     const locationSet = new Set();
//     eventData.forEach(day => {
//       day.venues.forEach(venue => {
//         locationSet.add(venue.venueAddress.split(',')[1]?.trim() || 'Lagos');
//       });
//     });
//     return Array.from(locationSet);
//   }, [eventData]);

//   // Tabs are based on suggestion categories
//   const [activeTab, setActiveTab] = useState('hotels');

//   // Location-based suggestions for hotels
//   const hotelSuggestions = useMemo(() => {
//     // Mapping locations to nearby hotels
//     const locationHotels = {
//       'Victoria Island': [
//         {
//           name: 'Radisson Blu Hotel',
//           address: 'Victoria Island, Lagos',
//           price: '₦85,000 per night',
//           distance: '5 min to venue',
//           nearby: 'Near: Beachfront Restaurant, Radisson Blu Hotel'
//         },
//         {
//           name: 'Eko Hotel & Suites',
//           address: 'Victoria Island, Lagos',
//           price: '₦95,000 per night',
//           distance: '10 min to venue',
//           nearby: 'Near: Beachfront Restaurant, Radisson Blu Hotel'
//         },
//       ],
//       'Lagos': [
//         {
//           name: 'Lagos Continental Hotel',
//           address: 'Victoria Island, Lagos',
//           price: '₦75,000 per night',
//           distance: '15 min to venue',
//           nearby: 'Near: St. Paul\'s Cathedral'
//         },
//         {
//           name: 'Four Points by Sheraton',
//           address: 'Victoria Island, Lagos',
//           price: '₦70,000 per night',
//           distance: '15 min to venue',
//           nearby: 'Near: Multiple venues'
//         },
//       ]
//     };

//     // Collect all relevant hotels based on event locations
//     const relevantHotels = [];
//     locations.forEach(location => {
//       const matchingLocation = Object.keys(locationHotels).find(loc => 
//         location.includes(loc) || loc.includes(location)
//       );
      
//       if (matchingLocation) {
//         relevantHotels.push(...locationHotels[matchingLocation]);
//       }
//     });

//     return relevantHotels;
//   }, [locations]);

//   // Location-based restaurant suggestions
//   const restaurantSuggestions = useMemo(() => {
//     // Mapping locations to nearby restaurants
//     const locationRestaurants = {
//       'Victoria Island': [
//         {
//           name: 'Nok by Alara',
//           cuisine: 'Contemporary Nigerian',
//           address: 'Victoria Island, Lagos',
//           distance: '7 min from Radisson Blu'
//         },
//         {
//           name: 'Craft Gourmet',
//           cuisine: 'Mediterranean & International',
//           address: 'Victoria Island, Lagos',
//           distance: '10 min from Beachfront Restaurant'
//         },
//       ],
//       'Lagos': [
//         {
//           name: 'The Yellow Chilli',
//           cuisine: 'Nigerian & Continental',
//           address: 'Victoria Island, Lagos',
//           distance: '5 min from Lagos Continental Hotel'
//         },
//         {
//           name: 'Hard Rock Cafe',
//           cuisine: 'American',
//           address: 'Victoria Island, Lagos',
//           distance: '15 min from St. Paul\'s Cathedral'
//         },
//       ]
//     };

//     // Collect all relevant restaurants based on event locations
//     const relevantRestaurants = [];
//     locations.forEach(location => {
//       const matchingLocation = Object.keys(locationRestaurants).find(loc => 
//         location.includes(loc) || loc.includes(location)
//       );
      
//       if (matchingLocation) {
//         relevantRestaurants.push(...locationRestaurants[matchingLocation]);
//       }
//     });

//     return relevantRestaurants;
//   }, [locations]);

//   // Location-based attraction suggestions
//   const attractionSuggestions = useMemo(() => {
//     // Mapping locations to nearby attractions
//     const locationAttractions = {
//       'Victoria Island': [
//         {
//           name: 'Nike Art Gallery',
//           description: 'Five-story gallery showcasing Nigerian art',
//           address: 'Lekki, Lagos',
//           distance: '20 min from Victoria Island venues'
//         },
//         {
//           name: 'Lekki Conservation Centre',
//           description: 'Nature reserve with Africa\'s longest canopy walkway',
//           address: 'Lekki, Lagos',
//           distance: '30 min from Victoria Island venues'
//         },
//       ],
//       'Lagos': [
//         {
//           name: 'Tarkwa Bay Beach',
//           description: 'Sheltered beach accessible by boat',
//           address: 'Lagos Island, Lagos',
//           distance: '40 min boat ride from Victoria Island'
//         },
//         {
//           name: 'Terra Kulture',
//           description: 'Cultural center with art, theater, and dining',
//           address: 'Victoria Island, Lagos',
//           distance: '15 min from most venues'
//         },
//       ]
//     };

//     // Collect all relevant attractions based on event locations
//     const relevantAttractions = [];
//     locations.forEach(location => {
//       const matchingLocation = Object.keys(locationAttractions).find(loc => 
//         location.includes(loc) || loc.includes(location)
//       );
      
//       if (matchingLocation) {
//         relevantAttractions.push(...locationAttractions[matchingLocation]);
//       }
//     });

//     return relevantAttractions;
//   }, [locations]);

//   return (
//     <section className="mb-8" id="guest-suggestions">
//       <div className="bg-white dark:bg-neutral-50 rounded-lg shadow-md overflow-hidden border border-neutral-200 dark:border-neutral-300 transition-colors duration-300">
//         <div className="p-4 sm:p-6">
//           <h3 className="text-xl font-bold text-neutral-800 dark:text-neutral-600 mb-4">Guest Information</h3>
          
//           {/* Tabs navigation */}
//           <div className="flex overflow-x-auto mb-6 py-2 scrollbar-hide">
//             <div className="flex bg-neutral-100 dark:bg-neutral-200 rounded-full p-1">
//               <button 
//                 className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-300 ${
//                   activeTab === 'hotels' 
//                     ? 'bg-primary-600 dark:bg-primary-500 text-white shadow-md' 
//                     : 'text-neutral-700 dark:text-neutral-600'
//                 }`}
//                 onClick={() => setActiveTab('hotels')}
//               >
//                 Hotels
//               </button>
//               <button 
//                 className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-300 ${
//                   activeTab === 'restaurants' 
//                     ? 'bg-primary-600 dark:bg-primary-500 text-white shadow-md' 
//                     : 'text-neutral-700 dark:text-neutral-600'
//                 }`}
//                 onClick={() => setActiveTab('restaurants')}
//               >
//                 Restaurants
//               </button>
//               <button 
//                 className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-300 ${
//                   activeTab === 'attractions' 
//                     ? 'bg-primary-600 dark:bg-primary-500 text-white shadow-md' 
//                     : 'text-neutral-700 dark:text-neutral-600'
//                 }`}
//                 onClick={() => setActiveTab('attractions')}
//               >
//                 Attractions
//               </button>
//               <button 
//                 className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-300 ${
//                   activeTab === 'registry' 
//                     ? 'bg-primary-600 dark:bg-primary-500 text-white shadow-md' 
//                     : 'text-neutral-700 dark:text-neutral-600'
//                 }`}
//                 onClick={() => setActiveTab('registry')}
//               >
//                 Gift Registry
//               </button>
//             </div>
//           </div>
          
//           {/* Content based on active tab */}
//           <div className="space-y-4">
//             {activeTab === 'hotels' && (
//               <div>
//                 <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-500 mb-4">
//                   We've arranged special rates at these hotels near our venues. Be sure to mention the "Deborah & Damilare Wedding" when booking.
//                 </p>
                
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                   {hotelSuggestions.map((hotel, index) => (
//                     <div key={index} className="border border-neutral-200 dark:border-neutral-300 rounded-lg p-3 hover:shadow-md transition-shadow bg-white dark:bg-neutral-100">
//                       <h4 className="font-bold text-neutral-800 dark:text-neutral-600">{hotel.name}</h4>
//                       <p className="text-sm text-neutral-600 dark:text-neutral-500">{hotel.address}</p>
//                       <p className="text-sm text-neutral-600 dark:text-neutral-500 mb-1">{hotel.price}</p>
//                       <p className="text-sm text-success dark:text-success-light mb-2">{hotel.nearby}</p>
//                       <div className="flex justify-between items-center">
//                         <span className="text-xs bg-success-light text-success-dark dark:bg-success-dark/20 dark:text-success-light px-2 py-1 rounded-full">{hotel.distance}</span>
//                         <button className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium">Book Now</button>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
                
//                 <button 
//                   className="w-full mt-4 text-primary-600 dark:text-primary-400 font-medium flex items-center justify-center"
//                   onClick={() => onViewMore('hotels')}
//                 >
//                   View More Hotels 
//                   <ArrowIcon />
//                 </button>
//               </div>
//             )}
            
//             {activeTab === 'restaurants' && (
//               <div>
//                 <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-500 mb-4">
//                   Looking for dining options near our wedding venues? Here are some local restaurants we recommend for your stay in Lagos.
//                 </p>
                
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                   {restaurantSuggestions.map((restaurant, index) => (
//                     <div key={index} className="border border-neutral-200 dark:border-neutral-300 rounded-lg p-3 hover:shadow-md transition-shadow bg-white dark:bg-neutral-100">
//                       <h4 className="font-bold text-neutral-800 dark:text-neutral-600">{restaurant.name}</h4>
//                       <p className="text-sm text-neutral-600 dark:text-neutral-500">{restaurant.cuisine}</p>
//                       <p className="text-sm text-neutral-600 dark:text-neutral-500 mb-2">{restaurant.address}</p>
//                       <div className="flex justify-between items-center">
//                         <span className="text-xs bg-info-light text-info-dark dark:bg-info-dark/20 dark:text-info-light px-2 py-1 rounded-full">{restaurant.distance}</span>
//                         <button className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium">See Menu</button>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
                
//                 <button 
//                   className="w-full mt-4 text-primary-600 dark:text-primary-400 font-medium flex items-center justify-center"
//                   onClick={() => onViewMore('restaurants')}
//                 >
//                   View More Restaurants 
//                   <ArrowIcon />
//                 </button>
//               </div>
//             )}
            
//             {activeTab === 'attractions' && (
//               <div>
//                 <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-500 mb-4">
//                   Make the most of your trip to Lagos! Here are some local attractions near our wedding venues to enjoy before or after our celebration.
//                 </p>
                
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
//                   {attractionSuggestions.map((attraction, index) => (
//                     <div key={index} className="rounded-lg overflow-hidden border border-neutral-200 dark:border-neutral-300 bg-white dark:bg-neutral-100">
//                       <div className="h-32 bg-neutral-200 dark:bg-neutral-300">
//                         <img src="/api/placeholder/400/300" alt={attraction.name} className="w-full h-full object-cover" />
//                       </div>
//                       <div className="p-3">
//                         <h4 className="font-bold text-neutral-800 dark:text-neutral-600">{attraction.name}</h4>
//                         <p className="text-xs text-neutral-600 dark:text-neutral-500 mb-1">{attraction.description}</p>
//                         <span className="text-xs bg-info-light text-info-dark dark:bg-info-dark/20 dark:text-info-light px-2 py-1 rounded-full">{attraction.distance}</span>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
                
//                 <button 
//                   className="w-full mt-2 text-primary-600 dark:text-primary-400 font-medium flex items-center justify-center"
//                   onClick={() => onViewMore('attractions')}
//                 >
//                   View More Attractions
//                   <ArrowIcon />
//                 </button>
//               </div>
//             )}
            
//             {activeTab === 'registry' && (
//               <div>
//                 <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-500 mb-4">
//                   Your presence at our wedding is the greatest gift, but if you'd like to honor us with a present, we've created a registry with some suggestions.
//                 </p>
                
//                 <div className="bg-neutral-100 dark:bg-neutral-200 rounded-lg p-4 mb-4">
//                   <h4 className="font-bold text-neutral-800 dark:text-neutral-600 mb-2">Registry Information</h4>
//                   <p className="text-sm text-neutral-700 dark:text-neutral-500 mb-3">We've registered at the following stores:</p>
//                   <div className="space-y-2">
//                     <div className="flex items-center">
//                       <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mr-3">
//                         <span className="text-primary-600 dark:text-primary-400 font-bold">1</span>
//                       </div>
//                       <div>
//                         <h5 className="font-medium text-neutral-800 dark:text-neutral-500">Shoprite Nigeria</h5>
//                         <p className="text-xs text-neutral-600 dark:text-neutral-400">Home goods and appliances</p>
//                       </div>
//                     </div>
                    
//                     <div className="flex items-center">
//                       <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mr-3">
//                         <span className="text-primary-600 dark:text-primary-400 font-bold">2</span>
//                       </div>
//                       <div>
//                         <h5 className="font-medium text-neutral-800 dark:text-neutral-500">SPAR Nigeria</h5>
//                         <p className="text-xs text-neutral-600 dark:text-neutral-400">Home décor and kitchenware</p>
//                       </div>
//                     </div>
                    
//                     <div className="flex items-center">
//                       <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mr-3">
//                         <span className="text-primary-600 dark:text-primary-400 font-bold">3</span>
//                       </div>
//                       <div>
//                         <h5 className="font-medium text-neutral-800 dark:text-neutral-500">Cash Fund</h5>
//                         <p className="text-xs text-neutral-600 dark:text-neutral-400">Contribute to our honeymoon</p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
                
//                 <button 
//                   className="w-full bg-primary-600 hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-400 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
//                   onClick={() => onViewMore('registry')}
//                 >
//                   View Our Registry
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// // Add display name
// VenueSuggestionsCard.displayName = 'VenueSuggestionsCard';

// export default VenueSuggestionsCard;