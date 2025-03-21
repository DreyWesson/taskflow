// import React, { useState } from 'react';

// // Memoized SVG components for icons
// const GiftIcon = React.memo(() => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
//     <path fillRule="evenodd" d="M5 5a3 3 0 015-2.236A3 3 0 0114.83 6H16a2 2 0 110 4h-5V9a1 1 0 10-2 0v1H4a2 2 0 110-4h1.17C5.06 5.687 5 5.35 5 5zm4 1V5a1 1 0 10-1 1h1zm3 0a1 1 0 10-1-1v1h1z" clipRule="evenodd" />
//     <path d="M9 11H3v5a2 2 0 002 2h4v-7zM11 18h4a2 2 0 002-2v-5h-6v7z" />
//   </svg>
// ));

// const HotelIcon = React.memo(() => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
//     <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
//   </svg>
// ));

// const TransportIcon = React.memo(() => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
//     <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
//     <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H11a1 1 0 001-1v-1h3.05a2.5 2.5 0 014.9 0H19a1 1 0 001-1v-6a1 1 0 00-.293-.707l-2-2A1 1 0 0017 4H3z" />
//   </svg>
// ));

// const FoodIcon = React.memo(() => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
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
// TransportIcon.displayName = 'TransportIcon';
// FoodIcon.displayName = 'FoodIcon';
// ArrowIcon.displayName = 'ArrowIcon';

// const GuestSuggestionsCard = ({ onViewGiftIdeas, onViewHotels, onViewTransport, onViewLocalAttractions }) => {
//   const [activeTab, setActiveTab] = useState('hotels');

//   return (
//     <section className="mb-8" id="guest-suggestions">
//       <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
//         <div className="p-4 sm:p-6">
//           <h3 className="text-xl font-bold text-gray-800 mb-4">Guest Information</h3>
          
//           {/* Tabs navigation */}
//           <div className="flex overflow-x-auto mb-6 py-2 scrollbar-hide">
//             <div className="flex bg-gray-100 rounded-full p-1">
//               <button 
//                 className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${activeTab === 'hotels' ? 'bg-red-400 text-white shadow-md' : 'text-gray-700'}`}
//                 onClick={() => setActiveTab('hotels')}
//               >
//                 Hotels
//               </button>
//               <button 
//                 className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${activeTab === 'gifts' ? 'bg-red-400 text-white shadow-md' : 'text-gray-700'}`}
//                 onClick={() => setActiveTab('gifts')}
//               >
//                 Gift Ideas
//               </button>
//               <button 
//                 className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${activeTab === 'transport' ? 'bg-red-400 text-white shadow-md' : 'text-gray-700'}`}
//                 onClick={() => setActiveTab('transport')}
//               >
//                 Transport
//               </button>
//               <button 
//                 className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${activeTab === 'attractions' ? 'bg-red-400 text-white shadow-md' : 'text-gray-700'}`}
//                 onClick={() => setActiveTab('attractions')}
//               >
//                 Local Attractions
//               </button>
//             </div>
//           </div>
          
//           {/* Content based on active tab */}
//           <div className="space-y-4">
//             {activeTab === 'hotels' && (
//               <div>
//                 <p className="text-sm sm:text-base text-gray-700 mb-4">
//                   We've arranged special rates at these hotels near our venues. Be sure to mention the "Deborah & Damilare Wedding" when booking.
//                 </p>
                
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                   <div className="border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow">
//                     <h4 className="font-bold text-gray-900">Radisson Blu Hotel</h4>
//                     <p className="text-sm text-gray-600">Victoria Island, Lagos</p>
//                     <p className="text-sm text-gray-600 mb-2">₦85,000 per night</p>
//                     <div className="flex justify-between items-center">
//                       <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">5 min to venue</span>
//                       <button className="text-sm text-red-400 hover:text-red-500 font-medium">Book Now</button>
//                     </div>
//                   </div>
                  
//                   <div className="border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow">
//                     <h4 className="font-bold text-gray-900">Eko Hotel & Suites</h4>
//                     <p className="text-sm text-gray-600">Victoria Island, Lagos</p>
//                     <p className="text-sm text-gray-600 mb-2">₦95,000 per night</p>
//                     <div className="flex justify-between items-center">
//                       <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">10 min to venue</span>
//                       <button className="text-sm text-red-400 hover:text-red-500 font-medium">Book Now</button>
//                     </div>
//                   </div>
                  
//                   <div className="border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow">
//                     <h4 className="font-bold text-gray-900">Lagos Continental Hotel</h4>
//                     <p className="text-sm text-gray-600">Victoria Island, Lagos</p>
//                     <p className="text-sm text-gray-600 mb-2">₦75,000 per night</p>
//                     <div className="flex justify-between items-center">
//                       <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">15 min to venue</span>
//                       <button className="text-sm text-red-400 hover:text-red-500 font-medium">Book Now</button>
//                     </div>
//                   </div>
                  
//                   <div className="border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow">
//                     <h4 className="font-bold text-gray-900">Four Points by Sheraton</h4>
//                     <p className="text-sm text-gray-600">Victoria Island, Lagos</p>
//                     <p className="text-sm text-gray-600 mb-2">₦70,000 per night</p>
//                     <div className="flex justify-between items-center">
//                       <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">15 min to venue</span>
//                       <button className="text-sm text-red-400 hover:text-red-500 font-medium">Book Now</button>
//                     </div>
//                   </div>
//                 </div>
                
//                 <button 
//                   className="w-full mt-4 text-red-400 font-medium flex items-center justify-center"
//                   onClick={onViewHotels}
//                 >
//                   View More Hotels 
//                   <ArrowIcon />
//                 </button>
//               </div>
//             )}
            
//             {activeTab === 'gifts' && (
//               <div>
//                 <p className="text-sm sm:text-base text-gray-700 mb-4">
//                   Your presence at our wedding is the greatest gift, but if you'd like to honor us with a present, we've created a registry with some suggestions.
//                 </p>
                
//                 <div className="bg-gray-50 rounded-lg p-4 mb-4">
//                   <h4 className="font-bold text-gray-900 mb-2">Registry Information</h4>
//                   <p className="text-sm text-gray-700 mb-3">We've registered at the following stores:</p>
//                   <div className="space-y-2">
//                     <div className="flex items-center">
//                       <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center mr-3">
//                         <span className="text-red-500 font-bold">1</span>
//                       </div>
//                       <div>
//                         <h5 className="font-medium">Shoprite Nigeria</h5>
//                         <p className="text-xs text-gray-600">Home goods and appliances</p>
//                       </div>
//                     </div>
                    
//                     <div className="flex items-center">
//                       <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center mr-3">
//                         <span className="text-red-500 font-bold">2</span>
//                       </div>
//                       <div>
//                         <h5 className="font-medium">SPAR Nigeria</h5>
//                         <p className="text-xs text-gray-600">Home décor and kitchenware</p>
//                       </div>
//                     </div>
                    
//                     <div className="flex items-center">
//                       <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center mr-3">
//                         <span className="text-red-500 font-bold">3</span>
//                       </div>
//                       <div>
//                         <h5 className="font-medium">Cash Fund</h5>
//                         <p className="text-xs text-gray-600">Contribute to our honeymoon</p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
                
//                 <button 
//                   className="w-full bg-red-400 hover:bg-red-500 text-white font-bold py-3 px-4 rounded-lg transition duration-200"
//                   onClick={onViewGiftIdeas}
//                 >
//                   View Our Registry
//                 </button>
//               </div>
//             )}
            
//             {activeTab === 'transport' && (
//               <div>
//                 <p className="text-sm sm:text-base text-gray-700 mb-4">
//                   Getting around Lagos can be challenging for visitors. Here are some transportation options and tips for navigating the city during our wedding weekend.
//                 </p>
                
//                 <div className="space-y-4">
//                   <div className="flex items-start bg-gray-50 p-3 rounded-lg">
//                     <div className="bg-red-100 rounded-full p-2 mr-3 flex-shrink-0">
//                       <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
//                         <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
//                         <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H11a1 1 0 001-1v-1h3.05a2.5 2.5 0 014.9 0H19a1 1 0 001-1v-6a1 1 0 00-.293-.707l-2-2A1 1 0 0017 4H3z" />
//                       </svg>
//                     </div>
//                     <div>
//                       <h4 className="font-bold text-gray-900">Ride-Sharing Services</h4>
//                       <p className="text-sm text-gray-600">Uber and Bolt are widely available and reliable for getting around Lagos.</p>
//                     </div>
//                   </div>
                  
//                   <div className="flex items-start bg-gray-50 p-3 rounded-lg">
//                     <div className="bg-red-100 rounded-full p-2 mr-3 flex-shrink-0">
//                       <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
//                         <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
//                       </svg>
//                     </div>
//                     <div>
//                       <h4 className="font-bold text-gray-900">Airport Transfers</h4>
//                       <p className="text-sm text-gray-600">We've arranged hotel shuttles from Murtala Muhammed International Airport. Contact us for details.</p>
//                     </div>
//                   </div>
                  
//                   <div className="flex items-start bg-gray-50 p-3 rounded-lg">
//                     <div className="bg-red-100 rounded-full p-2 mr-3 flex-shrink-0">
//                       <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
//                         <path d="M13 7H7v6h6V7z" />
//                         <path fillRule="evenodd" d="M7 2a1 1 0 012 0v1h2V2a1 1 0 112 0v1h2a2 2 0 012 2v2h1a1 1 0 110 2h-1v2h1a1 1 0 110 2h-1v2a2 2 0 01-2 2h-2v1a1 1 0 11-2 0v-1H9v1a1 1 0 11-2 0v-1H5a2 2 0 01-2-2v-2H2a1 1 0 110-2h1V9H2a1 1 0 010-2h1V5a2 2 0 012-2h2V2zM5 5h10v10H5V5z" clipRule="evenodd" />
//                       </svg>
//                     </div>
//                     <div>
//                       <h4 className="font-bold text-gray-900">Wedding Day Shuttle</h4>
//                       <p className="text-sm text-gray-600">Complimentary shuttle service will run between recommended hotels and venues on the wedding day.</p>
//                     </div>
//                   </div>
//                 </div>
                
//                 <button 
//                   className="w-full mt-4 text-red-400 font-medium flex items-center justify-center"
//                   onClick={onViewTransport}
//                 >
//                   View Transportation Details
//                   <ArrowIcon />
//                 </button>
//               </div>
//             )}
            
//             {activeTab === 'attractions' && (
//               <div>
//                 <p className="text-sm sm:text-base text-gray-700 mb-4">
//                   Make the most of your trip to Lagos! Here are some local attractions and activities to enjoy before or after our wedding.
//                 </p>
                
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
//                   <div className="rounded-lg overflow-hidden border border-gray-200">
//                     <div className="h-32 bg-gray-200">
//                       <img src="/api/placeholder/400/300" alt="Lekki Conservation Centre" className="w-full h-full object-cover" />
//                     </div>
//                     <div className="p-3">
//                       <h4 className="font-bold text-gray-900">Lekki Conservation Centre</h4>
//                       <p className="text-xs text-gray-600 mb-1">Nature reserve with Africa's longest canopy walkway</p>
//                       <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">30 min from hotels</span>
//                     </div>
//                   </div>
                  
//                   <div className="rounded-lg overflow-hidden border border-gray-200">
//                     <div className="h-32 bg-gray-200">
//                       <img src="/api/placeholder/400/300" alt="Nike Art Gallery" className="w-full h-full object-cover" />
//                     </div>
//                     <div className="p-3">
//                       <h4 className="font-bold text-gray-900">Nike Art Gallery</h4>
//                       <p className="text-xs text-gray-600 mb-1">Five-story gallery showcasing Nigerian art</p>
//                       <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">20 min from hotels</span>
//                     </div>
//                   </div>
                  
//                   <div className="rounded-lg overflow-hidden border border-gray-200">
//                     <div className="h-32 bg-gray-200">
//                       <img src="/api/placeholder/400/300" alt="Tarkwa Bay Beach" className="w-full h-full object-cover" />
//                     </div>
//                     <div className="p-3">
//                       <h4 className="font-bold text-gray-900">Tarkwa Bay Beach</h4>
//                       <p className="text-xs text-gray-600 mb-1">Sheltered beach accessible by boat</p>
//                       <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">40 min boat ride</span>
//                     </div>
//                   </div>
                  
//                   <div className="rounded-lg overflow-hidden border border-gray-200">
//                     <div className="h-32 bg-gray-200">
//                       <img src="/api/placeholder/400/300" alt="Terra Kulture" className="w-full h-full object-cover" />
//                     </div>
//                     <div className="p-3">
//                       <h4 className="font-bold text-gray-900">Terra Kulture</h4>
//                       <p className="text-xs text-gray-600 mb-1">Cultural center with art, theater, and dining</p>
//                       <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">15 min from hotels</span>
//                     </div>
//                   </div>
//                 </div>
                
//                 <button 
//                   className="w-full mt-2 text-red-400 font-medium flex items-center justify-center"
//                   onClick={onViewLocalAttractions}
//                 >
//                   View More Attractions
//                   <ArrowIcon />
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
// GuestSuggestionsCard.displayName = 'GuestSuggestionsCard';

// export default GuestSuggestionsCard;