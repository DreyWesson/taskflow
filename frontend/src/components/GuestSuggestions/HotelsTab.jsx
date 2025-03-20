// // 3. HotelsTab.js - Hotels content tab
// import React from 'react';
// import { ArrowIcon } from './icons.jsx';

// const HotelCard = ({ name, location, price, distance }) => (
//   <div className="border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow">
//     <h4 className="font-bold text-gray-900">{name}</h4>
//     <p className="text-sm text-gray-600">{location}</p>
//     <p className="text-sm text-gray-600 mb-2">{price}</p>
//     <div className="flex justify-between items-center">
//       <span className={`text-xs ${distance.includes('5') || distance.includes('10') ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'} px-2 py-1 rounded-full`}>
//         {distance}
//       </span>
//       <button className="text-sm text-red-400 hover:text-red-500 font-medium">Book Now</button>
//     </div>
//   </div>
// );

// const HotelsTab = ({ onViewHotels }) => {
//   const hotels = [
//     {
//       name: 'Radisson Blu Hotel',
//       location: 'Victoria Island, Lagos',
//       price: '₦85,000 per night',
//       distance: '5 min to venue'
//     },
//     {
//       name: 'Eko Hotel & Suites',
//       location: 'Victoria Island, Lagos',
//       price: '₦95,000 per night',
//       distance: '10 min to venue'
//     },
//     {
//       name: 'Lagos Continental Hotel',
//       location: 'Victoria Island, Lagos',
//       price: '₦75,000 per night',
//       distance: '15 min to venue'
//     },
//     {
//       name: 'Four Points by Sheraton',
//       location: 'Victoria Island, Lagos',
//       price: '₦70,000 per night',
//       distance: '15 min to venue'
//     }
//   ];

//   return (
//     <div>
//       <p className="text-sm sm:text-base text-gray-700 mb-4">
//         We've arranged special rates at these hotels near our venues. Be sure to mention the "Deborah & Damilare Wedding" when booking.
//       </p>
      
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//         {hotels.map((hotel, index) => (
//           <HotelCard
//             key={index}
//             name={hotel.name}
//             location={hotel.location}
//             price={hotel.price}
//             distance={hotel.distance}
//           />
//         ))}
//       </div>
      
//       <button 
//         className="w-full mt-4 text-red-400 font-medium flex items-center justify-center"
//         onClick={onViewHotels}
//       >
//         View More Hotels 
//         <ArrowIcon />
//       </button>
//     </div>
//   );
// };

// export default HotelsTab;
import React from 'react';
import { ArrowIcon } from './icons.jsx';
import { useTheme } from '../../contexts/ThemeContext';

// const HotelCard = ({ name, location, price, distance }) => {
//   const { isDarkMode } = useTheme();
  
//   const isNearby = distance.includes('5') || distance.includes('10');
  
//   return (
//     <div className="border border-neutral-200 dark:border-neutral-300 rounded-lg p-3 hover:shadow-md transition-shadow bg-white dark:bg-neutral-100">
//       <h4 className="font-bold text-neutral-800 dark:text-neutral-600">{name}</h4>
//       <p className="text-sm text-neutral-600 dark:text-neutral-500">{location}</p>
//       <p className="text-sm text-neutral-600 dark:text-neutral-500 mb-2">{price}</p>
//       <div className="flex justify-between items-center">
//         <span className={`text-xs ${
//           isNearby 
//             ? 'bg-success-light text-success-dark dark:bg-success-dark/20 dark:text-success-light' 
//             : 'bg-warning-light text-warning-dark dark:bg-warning-dark/20 dark:text-warning-light'
//         } px-2 py-1 rounded-full transition-colors duration-300`}>
//           {distance}
//         </span>
//         <button className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium transition-colors duration-300">
//           Book Now
//         </button>
//       </div>
//     </div>
//   );
// };

const HotelCard = ({ name, location, price, distance }) => {
  const { isDarkMode } = useTheme();
  
  const isNearby = distance.includes('5') || distance.includes('10');
  
  // Using Tailwind classes directly without programmatic generation
  const tagClass = isNearby 
    ? "bg-success-light dark:bg-success-dark text-success-dark dark:text-white border border-success font-medium" 
    : "bg-warning-light dark:bg-warning-dark text-warning-dark dark:text-white border border-warning font-medium";
  
  return (
    <div className="border border-neutral-200 dark:border-neutral-300 rounded-lg p-3 hover:shadow-md transition-shadow bg-white dark:bg-neutral-100">
      <h4 className="font-bold text-neutral-800 dark:text-neutral-600">{name}</h4>
      <p className="text-sm text-neutral-600 dark:text-neutral-500">{location}</p>
      <p className="text-sm text-neutral-600 dark:text-neutral-500 mb-2">{price}</p>
      <div className="flex justify-between items-center">
        <span className={`text-xs px-2 py-1 rounded-full ${tagClass}`}>
          {distance}
        </span>
        <button className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium">
          Book Now
        </button>
      </div>
    </div>
  );
};


const HotelsTab = ({ onViewHotels }) => {
  const { isDarkMode } = useTheme();
  
  const hotels = [
    {
      name: 'Radisson Blu Hotel',
      location: 'Victoria Island, Lagos',
      price: '₦85,000 per night',
      distance: '5 min to venue'
    },
    {
      name: 'Eko Hotel & Suites',
      location: 'Victoria Island, Lagos',
      price: '₦95,000 per night',
      distance: '10 min to venue'
    },
    {
      name: 'Lagos Continental Hotel',
      location: 'Victoria Island, Lagos',
      price: '₦75,000 per night',
      distance: '15 min to venue'
    },
    {
      name: 'Four Points by Sheraton',
      location: 'Victoria Island, Lagos',
      price: '₦70,000 per night',
      distance: '15 min to venue'
    }
  ];
  
  return (
    <div>
      <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-500 mb-4 transition-colors duration-300">
        We've arranged special rates at these hotels near our venues. Be sure to mention the "Deborah & Damilare Wedding" when booking.
      </p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {hotels.map((hotel, index) => (
          <HotelCard
            key={index}
            name={hotel.name}
            location={hotel.location}
            price={hotel.price}
            distance={hotel.distance}
          />
        ))}
      </div>
      
      <button
        className="w-full mt-4 text-primary-600 dark:text-primary-400 font-medium flex items-center justify-center transition-colors duration-300"
        onClick={onViewHotels}
      >
        View More Hotels
        <ArrowIcon />
      </button>
    </div>
  );
};

export default HotelsTab;