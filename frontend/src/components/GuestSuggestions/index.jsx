// // 7. index.js - Main GuestInformation component
// import React, { useState } from 'react';
// import TabBar from './TabBar';
// import HotelsTab from './HotelsTab';
// import GiftRegistryTab from './GiftRegistryTab';
// import TransportTab from './TransportTab';
// import AttractionsTab from './AttractionsTab';

// const GuestSuggestions = ({
//   onViewGiftIdeas,
//   onViewHotels,
//   onViewTransport,
//   onViewLocalAttractions
// }) => {
//   const [activeTab, setActiveTab] = useState('hotels');

//   const renderActiveTab = () => {
//     switch (activeTab) {
//       case 'hotels':
//         return <HotelsTab onViewHotels={onViewHotels} />;
//       case 'registry':
//         return <GiftRegistryTab onViewGiftIdeas={onViewGiftIdeas} />;
//       case 'transport':
//         return <TransportTab onViewTransport={onViewTransport} />;
//       case 'attractions':
//         return <AttractionsTab onViewLocalAttractions={onViewLocalAttractions} />;
//       default:
//         return <HotelsTab onViewHotels={onViewHotels} />;
//     }
//   };

//   return (
//     <section className="mb-8" id="guest-information">
//       <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
//         <div className="p-4 sm:p-6">
//           <h3 className="text-xl font-bold text-gray-800 mb-4">Guest Information</h3>
          
//           {/* Tab navigation */}
//           <TabBar activeTab={activeTab} setActiveTab={setActiveTab} />
          
//           {/* Tab content */}
//           <div className="space-y-4">
//             {renderActiveTab()}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default GuestSuggestions;
import React, { useState } from 'react';
import TabBar from './TabBar';
import HotelsTab from './HotelsTab';
import GiftRegistryTab from './GiftRegistryTab';
import TransportTab from './TransportTab';
import AttractionsTab from './AttractionsTab';
import { useTheme } from '../../contexts/ThemeContext';

const GuestSuggestions = ({
  onViewGiftIdeas,
  onViewHotels,
  onViewTransport,
  onViewLocalAttractions
}) => {
  const { isDarkMode } = useTheme();
  const [activeTab, setActiveTab] = useState('hotels');
  
  const renderActiveTab = () => {
    switch (activeTab) {
      case 'hotels':
        return <HotelsTab onViewHotels={onViewHotels} />;
      case 'registry':
        return <GiftRegistryTab onViewGiftIdeas={onViewGiftIdeas} />;
      case 'transport':
        return <TransportTab onViewTransport={onViewTransport} />;
      case 'attractions':
        return <AttractionsTab onViewLocalAttractions={onViewLocalAttractions} />;
      default:
        return <HotelsTab onViewHotels={onViewHotels} />;
    }
  };
  
  return (
    <section className="mb-8" id="guest-information">
      <div className="bg-white dark:bg-neutral-50 rounded-lg shadow-md overflow-hidden border border-neutral-200 dark:border-neutral-300 transition-colors duration-300">
        <div className="p-4 sm:p-6">
          <h3 className="text-xl font-bold text-neutral-800 dark:text-neutral-600 mb-4">Guest Information</h3>
          
          {/* Tab navigation */}
          <TabBar activeTab={activeTab} setActiveTab={setActiveTab} />
          
          {/* Tab content */}
          <div className="space-y-4">
            {renderActiveTab()}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GuestSuggestions;