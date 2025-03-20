// // 4. GiftRegistryTab.js - Gift registry content tab
// import React from 'react';

// const GiftCategoryCard = ({ title, icon, items }) => (
//   <div className="border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow">
//     <div className="flex items-center mb-2">
//       <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3">
//         {icon}
//       </div>
//       <h4 className="font-bold text-gray-900">{title}</h4>
//     </div>
//     <ul className="text-sm text-gray-600 pl-4 list-disc space-y-1">
//       {items.map((item, index) => (
//         <li key={index}>{item}</li>
//       ))}
//     </ul>
//   </div>
// );

// const RegistryStore = ({ number, name, description }) => (
//   <div className="flex items-center">
//     <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center mr-3">
//       <span className="text-red-500 font-bold">{number}</span>
//     </div>
//     <div>
//       <h5 className="font-medium">{name}</h5>
//       <p className="text-xs text-gray-600">{description}</p>
//     </div>
//   </div>
// );

// const GiftRegistryTab = ({ onViewGiftIdeas }) => {
//   const giftCategories = [
//     {
//       title: 'Kitchen Appliances',
//       icon: (
//         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
//           <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
//         </svg>
//       ),
//       items: [
//         'Stand Mixer (KitchenAid)',
//         'Air Fryer (Ninja)',
//         'Coffee Machine (Nespresso)',
//         'Blender Set (Vitamix)'
//       ]
//     },
//     {
//       title: 'Home Decor',
//       icon: (
//         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
//           <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
//         </svg>
//       ),
//       items: [
//         'Luxury Bedding Set (Egyptian Cotton)',
//         'Art Pieces for Living Room',
//         'Indoor Plants & Planters',
//         'Scented Candle Collection'
//       ]
//     },
//     {
//       title: 'Experiences',
//       icon: (
//         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
//           <path d="M8 5a1 1 0 100 2h5.586l-1.293 1.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L13.586 5H8zM12 15a1 1 0 100-2H6.414l1.293-1.293a1 1 0 10-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L6.414 15H12z" />
//         </svg>
//       ),
//       items: [
//         'Honeymoon Fund Contribution',
//         'Cooking Class for Two',
//         'Weekend Getaway Voucher',
//         'Wine Tasting Experience'
//       ]
//     },
//     {
//       title: 'Dining & Entertainment',
//       icon: (
//         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
//           <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
//         </svg>
//       ),
//       items: [
//         'Fine Dining Set (12-piece)',
//         'Crystal Wine Glasses',
//         'Smart TV / Home Theater System',
//         'Board Game Collection'
//       ]
//     }
//   ];

//   const registryStores = [
//     {
//       number: '1',
//       name: 'Shoprite Nigeria',
//       description: 'Registry #DEB2604 - Kitchen and Home'
//     },
//     {
//       number: '2',
//       name: 'SPAR Nigeria',
//       description: 'Registry #DD2025 - Home décor and Kitchenware'
//     },
//     {
//       number: '3',
//       name: 'Digital Registry',
//       description: 'Visit our online registry for more gift options'
//     }
//   ];

//   return (
//     <div>
//       <p className="text-sm sm:text-base text-gray-700 mb-4">
//         Your presence at our wedding is the greatest gift, but if you'd like to honor us with a present, here are some suggestions that would help us build our new home together.
//       </p>
      
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
//         {giftCategories.map((category, index) => (
//           <GiftCategoryCard
//             key={index}
//             title={category.title}
//             icon={category.icon}
//             items={category.items}
//           />
//         ))}
//       </div>
      
//       <div className="bg-gray-50 rounded-lg p-4 mb-4">
//         <h4 className="font-bold text-gray-900 mb-2">Registry Information</h4>
//         <p className="text-sm text-gray-700 mb-3">We've registered at the following stores:</p>
//         <div className="space-y-2">
//           {registryStores.map((store, index) => (
//             <RegistryStore
//               key={index}
//               number={store.number}
//               name={store.name}
//               description={store.description}
//             />
//           ))}
//         </div>
//       </div>
      
//       <button 
//         className="w-full bg-red-400 hover:bg-red-500 text-white font-bold py-3 px-4 rounded-lg transition duration-200"
//         onClick={onViewGiftIdeas}
//       >
//         View Our Full Registry
//       </button>
//     </div>
//   );
// };

// export default GiftRegistryTab;
import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';

const GiftCategoryCard = ({ title, icon, items }) => {
  const { isDarkMode } = useTheme();
  
  return (
    <div className="border border-neutral-200 dark:border-neutral-300 rounded-lg p-3 hover:shadow-md transition-shadow bg-white dark:bg-neutral-100">
      <div className="flex items-center mb-2">
        <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mr-3 transition-colors duration-300">
          {icon}
        </div>
        <h4 className="font-bold text-neutral-800 dark:text-neutral-600">{title}</h4>
      </div>
      <ul className="text-sm text-neutral-600 dark:text-neutral-500 pl-4 list-disc space-y-1 transition-colors duration-300">
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

const RegistryStore = ({ number, name, description }) => {
  const { isDarkMode } = useTheme();
  
  return (
    <div className="flex items-center">
      <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mr-3 transition-colors duration-300">
        <span className="text-primary-600 dark:text-primary-400 font-bold">{number}</span>
      </div>
      <div>
        <h5 className="font-medium text-neutral-800 dark:text-neutral-600">{name}</h5>
        <p className="text-xs text-neutral-600 dark:text-neutral-500">{description}</p>
      </div>
    </div>
  );
};

const GiftRegistryTab = ({ onViewGiftIdeas }) => {
  const { isDarkMode } = useTheme();
  
  const giftCategories = [
    {
      title: 'Kitchen Appliances',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary-600 dark:text-primary-400" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
        </svg>
      ),
      items: [
        'Stand Mixer (KitchenAid)',
        'Air Fryer (Ninja)',
        'Coffee Machine (Nespresso)',
        'Blender Set (Vitamix)'
      ]
    },
    {
      title: 'Home Decor',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary-600 dark:text-primary-400" viewBox="0 0 20 20" fill="currentColor">
          <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
        </svg>
      ),
      items: [
        'Luxury Bedding Set (Egyptian Cotton)',
        'Art Pieces for Living Room',
        'Indoor Plants & Planters',
        'Scented Candle Collection'
      ]
    },
    {
      title: 'Experiences',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary-600 dark:text-primary-400" viewBox="0 0 20 20" fill="currentColor">
          <path d="M8 5a1 1 0 100 2h5.586l-1.293 1.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L13.586 5H8zM12 15a1 1 0 100-2H6.414l1.293-1.293a1 1 0 10-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L6.414 15H12z" />
        </svg>
      ),
      items: [
        'Honeymoon Fund Contribution',
        'Cooking Class for Two',
        'Weekend Getaway Voucher',
        'Wine Tasting Experience'
      ]
    },
    {
      title: 'Dining & Entertainment',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary-600 dark:text-primary-400" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
        </svg>
      ),
      items: [
        'Fine Dining Set (12-piece)',
        'Crystal Wine Glasses',
        'Smart TV / Home Theater System',
        'Board Game Collection'
      ]
    }
  ];

  const registryStores = [
    {
      number: '1',
      name: 'Shoprite Nigeria',
      description: 'Registry #DEB2604 - Kitchen and Home'
    },
    {
      number: '2',
      name: 'SPAR Nigeria',
      description: 'Registry #DD2025 - Home décor and Kitchenware'
    },
    {
      number: '3',
      name: 'Digital Registry',
      description: 'Visit our online registry for more gift options'
    }
  ];

  return (
    <div>
      <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-500 mb-4 transition-colors duration-300">
        Your presence at our wedding is the greatest gift, but if you'd like to honor us with a present, here are some suggestions that would help us build our new home together.
      </p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        {giftCategories.map((category, index) => (
          <GiftCategoryCard
            key={index}
            title={category.title}
            icon={category.icon}
            items={category.items}
          />
        ))}
      </div>
      
      <div className="bg-neutral-50 dark:bg-neutral-200 rounded-lg p-4 mb-4 transition-colors duration-300">
        <h4 className="font-bold text-neutral-800 dark:text-neutral-600 mb-2">Registry Information</h4>
        <p className="text-sm text-neutral-700 dark:text-neutral-500 mb-3">We've registered at the following stores:</p>
        <div className="space-y-2">
          {registryStores.map((store, index) => (
            <RegistryStore
              key={index}
              number={store.number}
              name={store.name}
              description={store.description}
            />
          ))}
        </div>
      </div>
      
      <button 
        className="w-full bg-primary-600 hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-400 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
        onClick={onViewGiftIdeas}
      >
        View Our Full Registry
      </button>
    </div>
  );
};

export default GiftRegistryTab;