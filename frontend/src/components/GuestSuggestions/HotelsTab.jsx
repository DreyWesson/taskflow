// // import React from 'react';
// // import { ArrowIcon } from './icons.jsx';
// // import { useTheme } from '../../contexts/ThemeContext';
// // import { getDistanceTagClasses } from '../../../utils/tableUtils.js';

// // const HotelCard = ({ name, location, price, distance }) => {
// //   const { isDarkMode } = useTheme();
// //   const tagClass = getDistanceTagClasses(distance);
  
// //   return (
// //     <div className="border border-neutral-200 dark:border-neutral-300 rounded-lg p-3 hover:shadow-md transition-shadow bg-white dark:bg-neutral-100">
// //       <h4 className="font-bold text-neutral-800 dark:text-neutral-600">{name}</h4>
// //       <p className="text-sm text-neutral-600 dark:text-neutral-500">{location}</p>
// //       <p className="text-sm text-neutral-600 dark:text-neutral-500 mb-2">{price}</p>
// //       <div className="flex justify-between items-center">
// //         <span className={`text-xs px-2 py-1 rounded-full ${tagClass}`}>
// //           {distance}
// //         </span>
// //         <button className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium">
// //           Book Now
// //         </button>
// //       </div>
// //     </div>
// //   );
// // };

// // const HotelsTab = ({ onViewHotels }) => {
// //   const { isDarkMode } = useTheme();
  
// //   const hotels = [
// //     {
// //       name: 'Radisson Blu Hotel',
// //       location: 'Victoria Island, Lagos',
// //       price: '₦85,000 per night',
// //       distance: '5 min to venue'
// //     },
// //     {
// //       name: 'Eko Hotel & Suites',
// //       location: 'Victoria Island, Lagos',
// //       price: '₦95,000 per night',
// //       distance: '10 min to venue'
// //     },
// //     {
// //       name: 'Lagos Continental Hotel',
// //       location: 'Victoria Island, Lagos',
// //       price: '₦75,000 per night',
// //       distance: '15 min to venue'
// //     },
// //     {
// //       name: 'Four Points by Sheraton',
// //       location: 'Victoria Island, Lagos',
// //       price: '₦70,000 per night',
// //       distance: '15 min to venue'
// //     }
// //   ];
  
// //   return (
// //     <div>
// //       <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-500 mb-4 transition-colors duration-300">
// //         We've arranged special rates at these hotels near our venues. Be sure to mention the "Deborah & Damilare Wedding" when booking.
// //       </p>
      
// //       <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
// //         {hotels.map((hotel, index) => (
// //           <HotelCard
// //             key={index}
// //             name={hotel.name}
// //             location={hotel.location}
// //             price={hotel.price}
// //             distance={hotel.distance}
// //           />
// //         ))}
// //       </div>
      
// //       <button
// //         className="w-full mt-4 text-primary-600 dark:text-primary-400 font-medium flex items-center justify-center transition-colors duration-300"
// //         onClick={onViewHotels}
// //       >
// //         View More Hotels
// //         <ArrowIcon />
// //       </button>
// //     </div>
// //   );
// // };

// // export default HotelsTab;
// import React from 'react';
// import { ArrowIcon } from './icons.jsx';
// import { useTheme } from '../../contexts/ThemeContext';
// import { getDistanceTagClasses } from '../../../utils/tableUtils.js';


// const HotelCard = ({ name, location, price, distance, nearby }) => {
//   const { isDarkMode } = useTheme();
  
//   // Using the shared utility function
//   const tagClass = getDistanceTagClasses(distance);
  
//   return (
//     <div className="border border-neutral-200 dark:border-neutral-300 rounded-lg p-3 hover:shadow-md transition-shadow bg-white dark:bg-neutral-100">
//       <h4 className="font-bold text-neutral-800 dark:text-neutral-600">{name}</h4>
//       <p className="text-sm text-neutral-600 dark:text-neutral-500">{location}</p>
//       <p className="text-sm text-neutral-600 dark:text-neutral-500 mb-1">{price}</p>
//       {/* Add nearby venues info */}
//       <p className="text-sm text-success dark:text-success-light mb-2">{nearby}</p>
//       <div className="flex justify-between items-center">
//         <span className={`text-xs px-2 py-1 rounded-full ${tagClass}`}>
//           {distance}
//         </span>
//         <button className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium">
//           Book Now
//         </button>
//       </div>
//     </div>
//   );
// };

// const HotelsTab = ({ onViewHotels }) => {
//   const { isDarkMode } = useTheme();
  
//   const hotels = [
//     {
//       name: 'Radisson Blu Hotel',
//       location: 'Victoria Island, Lagos',
//       price: '₦85,000 per night',
//       nearby: 'Near: Beachfront Restaurant, Radisson Blu Hotel',
//       distance: '5 min to venue'
//     },
//     {
//       name: 'Eko Hotel & Suites',
//       location: 'Victoria Island, Lagos',
//       price: '₦95,000 per night',
//       nearby: 'Near: Beachfront Restaurant, Radisson Blu Hotel',
//       distance: '10 min to venue'
//     },
//     {
//       name: 'Lagos Continental Hotel',
//       location: 'Victoria Island, Lagos',
//       price: '₦75,000 per night',
//       nearby: 'Near: St. Paul\'s Cathedral',
//       distance: '15 min to venue'
//     },
//     {
//       name: 'Four Points by Sheraton',
//       location: 'Victoria Island, Lagos',
//       price: '₦70,000 per night',
//       nearby: 'Near: Multiple venues',
//       distance: '15 min to venue'
//     }
//   ];
  
//   return (
//     <div>
//       <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-500 mb-4 transition-colors duration-300">
//         We've arranged special rates at these hotels near our venues. Be sure to mention the "Deborah & Damilare Wedding" when booking.
//       </p>
      
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//         {hotels.map((hotel, index) => (
//           <HotelCard
//             key={index}
//             name={hotel.name}
//             location={hotel.location}
//             price={hotel.price}
//             nearby={hotel.nearby}
//             distance={hotel.distance}
//           />
//         ))}
//       </div>
      
//       <button
//         className="w-full mt-4 text-primary-600 dark:text-primary-400 font-medium flex items-center justify-center transition-colors duration-300"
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
import { getDistanceTagClasses } from '../../../utils/tableUtils.js';
// import { getDistanceTagClasses } from '../../utils/tagUtils';

const HotelCard = ({ name, location, price, distance, nearby }) => {
  const { isDarkMode } = useTheme();
  
  // Using the shared utility function
  const tagClass = getDistanceTagClasses(distance);
  
  return (
    <div className="border border-neutral-200 dark:border-neutral-300 rounded-lg p-3 hover:shadow-md transition-shadow bg-white dark:bg-neutral-100">
      <h4 className="font-bold text-neutral-800 dark:text-neutral-600">{name}</h4>
      <p className="text-sm text-neutral-600 dark:text-neutral-500">{location}</p>
      <p className="text-sm text-neutral-600 dark:text-neutral-500 mb-1">{price}</p>
      {/* Using neutral gray/white colors based on mode instead of green */}
      <p className="text-sm text-neutral-600 dark:text-neutral-500 mb-2">{nearby}</p>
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
      nearby: 'Near: Beachfront Restaurant, Radisson Blu Hotel',
      distance: '5 min to venue'
    },
    {
      name: 'Eko Hotel & Suites',
      location: 'Victoria Island, Lagos',
      price: '₦95,000 per night',
      nearby: 'Near: Beachfront Restaurant, Radisson Blu Hotel',
      distance: '10 min to venue'
    },
    {
      name: 'Lagos Continental Hotel',
      location: 'Victoria Island, Lagos',
      price: '₦75,000 per night',
      nearby: 'Near: St. Paul\'s Cathedral',
      distance: '15 min to venue'
    },
    {
      name: 'Four Points by Sheraton',
      location: 'Victoria Island, Lagos',
      price: '₦70,000 per night',
      nearby: 'Near: Multiple venues',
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
            nearby={hotel.nearby}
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