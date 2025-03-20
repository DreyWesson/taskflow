// import React from 'react';
// import { ArrowIcon } from './icons.jsx';

// const TransportOption = ({ icon, title, description }) => (
//   <div className="flex items-start bg-gray-50 p-3 rounded-lg">
//     <div className="bg-red-100 rounded-full p-2 mr-3 flex-shrink-0">
//       {icon}
//     </div>
//     <div>
//       <h4 className="font-bold text-gray-900">{title}</h4>
//       <p className="text-sm text-gray-600">{description}</p>
//     </div>
//   </div>
// );

// const TransportTab = ({ onViewTransport }) => {
//   const transportOptions = [
//     {
//       icon: (
//         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
//           <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
//           <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H11a1 1 0 001-1v-1h3.05a2.5 2.5 0 014.9 0H19a1 1 0 001-1v-6a1 1 0 00-.293-.707l-2-2A1 1 0 0017 4H3z" />
//         </svg>
//       ),
//       title: 'Ride-Sharing Services',
//       description: 'Uber and Bolt are widely available and reliable for getting around Lagos.'
//     },
//     {
//       icon: (
//         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
//           <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
//         </svg>
//       ),
//       title: 'Airport Transfers',
//       description: 'We\'ve arranged hotel shuttles from Murtala Muhammed International Airport. Contact us for details.'
//     },
//     {
//       icon: (
//         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
//           <path d="M13 7H7v6h6V7z" />
//           <path fillRule="evenodd" d="M7 2a1 1 0 012 0v1h2V2a1 1 0 112 0v1h2a2 2 0 012 2v2h1a1 1 0 110 2h-1v2h1a1 1 0 110 2h-1v2a2 2 0 01-2 2h-2v1a1 1 0 11-2 0v-1H9v1a1 1 0 11-2 0v-1H5a2 2 0 01-2-2v-2H2a1 1 0 110-2h1V9H2a1 1 0 010-2h1V5a2 2 0 012-2h2V2zM5 5h10v10H5V5z" clipRule="evenodd" />
//         </svg>
//       ),
//       title: 'Wedding Day Shuttle',
//       description: 'Complimentary shuttle service will run between recommended hotels and venues on the wedding day.'
//     }
//   ];

//   return (
//     <div>
//       <p className="text-sm sm:text-base text-gray-700 mb-4">
//         Getting around Lagos can be challenging for visitors. Here are some transportation options and tips for navigating the city during our wedding weekend.
//       </p>
      
//       <div className="space-y-4">
//         {transportOptions.map((option, index) => (
//           <TransportOption
//             key={index}
//             icon={option.icon}
//             title={option.title}
//             description={option.description}
//           />
//         ))}
//       </div>
      
//       <button 
//         className="w-full mt-4 text-red-400 font-medium flex items-center justify-center"
//         onClick={onViewTransport}
//       >
//         View Transportation Details
//         <ArrowIcon />
//       </button>
//     </div>
//   );
// };

// export default TransportTab;
import React from 'react';
import { ArrowIcon } from './icons.jsx';
import { useTheme } from '../../contexts/ThemeContext';

const TransportOption = ({ icon, title, description }) => {
  const { isDarkMode } = useTheme();
  
  return (
    <div className="flex items-start bg-neutral-50 dark:bg-neutral-200 p-3 rounded-lg transition-colors duration-300">
      <div className="bg-primary-100 dark:bg-primary-900/30 rounded-full p-2 mr-3 flex-shrink-0 transition-colors duration-300">
        {icon}
      </div>
      <div>
        <h4 className="font-bold text-neutral-800 dark:text-neutral-600">{title}</h4>
        <p className="text-sm text-neutral-600 dark:text-neutral-500">{description}</p>
      </div>
    </div>
  );
};

const TransportTab = ({ onViewTransport }) => {
  const { isDarkMode } = useTheme();
  
  const transportOptions = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary-600 dark:text-primary-400" viewBox="0 0 20 20" fill="currentColor">
          <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
          <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H11a1 1 0 001-1v-1h3.05a2.5 2.5 0 014.9 0H19a1 1 0 001-1v-6a1 1 0 00-.293-.707l-2-2A1 1 0 0017 4H3z" />
        </svg>
      ),
      title: 'Ride-Sharing Services',
      description: 'Uber and Bolt are widely available and reliable for getting around Lagos.'
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary-600 dark:text-primary-400" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
        </svg>
      ),
      title: 'Airport Transfers',
      description: 'We\'ve arranged hotel shuttles from Murtala Muhammed International Airport. Contact us for details.'
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary-600 dark:text-primary-400" viewBox="0 0 20 20" fill="currentColor">
          <path d="M13 7H7v6h6V7z" />
          <path fillRule="evenodd" d="M7 2a1 1 0 012 0v1h2V2a1 1 0 112 0v1h2a2 2 0 012 2v2h1a1 1 0 110 2h-1v2h1a1 1 0 110 2h-1v2a2 2 0 01-2 2h-2v1a1 1 0 11-2 0v-1H9v1a1 1 0 11-2 0v-1H5a2 2 0 01-2-2v-2H2a1 1 0 110-2h1V9H2a1 1 0 010-2h1V5a2 2 0 012-2h2V2zM5 5h10v10H5V5z" clipRule="evenodd" />
        </svg>
      ),
      title: 'Wedding Day Shuttle',
      description: 'Complimentary shuttle service will run between recommended hotels and venues on the wedding day.'
    }
  ];
  
  return (
    <div>
      <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-500 mb-4 transition-colors duration-300">
        Getting around Lagos can be challenging for visitors. Here are some transportation options and tips for navigating the city during our wedding weekend.
      </p>
      
      <div className="space-y-4">
        {transportOptions.map((option, index) => (
          <TransportOption
            key={index}
            icon={option.icon}
            title={option.title}
            description={option.description}
          />
        ))}
      </div>
      
      <button
        className="w-full mt-4 text-primary-600 dark:text-primary-400 font-medium flex items-center justify-center transition-colors duration-300"
        onClick={onViewTransport}
      >
        View Transportation Details
        <ArrowIcon />
      </button>
    </div>
  );
};

export default TransportTab;