import React from 'react';
import { HeartIcon, HomeIcon, ExperienceIcon, DiningIcon } from './Icons';

const GiftCategory = ({ icon, title, items }) => {
  return (
    <div className="mb-4">
      <div className="flex items-center mb-2">
        <div className="bg-red-100 rounded-full p-2 mr-2">
          {icon}
        </div>
        <h3 className="font-medium">{title}</h3>
      </div>
      <ul className="text-sm text-gray-600 pl-10 space-y-1 list-disc">
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

const GiftIdeas = () => {
  const categories = [
    {
      icon: <HeartIcon />,
      title: "Kitchen Appliances",
      items: [
        "Stand Mixer (KitchenAid)",
        "Air Fryer (Ninja)",
        "Coffee Machine (Nespresso)",
        "Blender Set (Vitamix)"
      ]
    },
    {
      icon: <HomeIcon />,
      title: "Home Decor",
      items: [
        "Luxury Bedding Set (Egyptian Cotton)",
        "Art Pieces for Living Room",
        "Indoor Plants & Planters",
        "Scented Candle Collection"
      ]
    },
    {
      icon: <ExperienceIcon />,
      title: "Experiences",
      items: [
        "Honeymoon Fund Contribution",
        "Cooking Class for Two",
        "Weekend Getaway Voucher",
        "Wine Tasting Experience"
      ]
    },
    {
      icon: <DiningIcon />,
      title: "Dining",
      items: [
        "Fine Dining Set (12-piece)",
        "Crystal Glassware Collection",
        "Serving Platters & Bowls",
        "Table Linen Sets"
      ]
    }
  ];

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md border border-gray-100">
      <div className="p-4 border-b border-gray-100 bg-white">
        <h2 className="font-medium text-lg">Gift Ideas</h2>
      </div>
      
      <div className="p-4 bg-white">
        <p className="text-gray-600 text-sm mb-4">
          Your presence at our wedding is the greatest gift, but if you'd like to honor us with a present, here are some suggestions that would help us build our new home together.
        </p>
        
        {categories.map((category, index) => (
          <GiftCategory 
            key={index}
            icon={category.icon}
            title={category.title}
            items={category.items}
          />
        ))}
      </div>
    </div>
  );
};

export default GiftIdeas;