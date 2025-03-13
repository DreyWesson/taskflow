import React, { useState } from 'react';

const DetailedAttirePreview = () => {
  const [selectedAttire, setSelectedAttire] = useState(null);
  const [activeTab, setActiveTab] = useState('all');
  
  // Sample attire data with detailed descriptions and styling information
  const attireOptions = [
    {
      id: 1,
      name: 'Royal Purple Aso-oke',
      type: 'aso-ebi',
      forGender: 'Women',
      price: 15000,
      color: '#4B0082',
      side: 'bride',
      image: '/api/placeholder/300/450',
      detailImages: [
        '/api/placeholder/600/800',
        '/api/placeholder/600/800',
        '/api/placeholder/600/800'
      ],
      fabricDetails: 'Hand-woven premium cotton and silk blend with metallic accents',
      pattern: 'Traditional geometric patterns with intricate threading',
      styling: [
        'Can be styled as a wrapper (iro) and top (buba)',
        'Pairs well with a matching gele (headwrap)',
        'Complete the look with coral or gold jewelry'
      ],
      careInstructions: 'Dry clean only. Store flat to preserve the fabric structure.',
      stylingIdeas: 'This royal purple fabric complements gold accessories and can be styled with modern or traditional silhouettes. The bride will be wearing a matching shade, creating a cohesive look for her side of the family and friends.',
      availableSizes: ['Free size (2 yards per pack)'],
      designerNotes: 'This fabric was selected for its rich color and cultural significance. Purple symbolizes royalty and wealth in Yoruba tradition.'
    },
    {
      id: 2,
      name: 'Navy Blue George',
      type: 'aso-ebi',
      forGender: 'Men',
      price: 12000,
      color: '#000080',
      side: 'bride',
      image: '/api/placeholder/300/450',
      detailImages: [
        '/api/placeholder/600/800',
        '/api/placeholder/600/800',
        '/api/placeholder/600/800'
      ],
      fabricDetails: 'Premium cotton George fabric with subtle sheen and embroidered details',
      pattern: 'Minimal pattern with border embroidery in silver threading',
      styling: [
        'Traditionally sewn as an agbada (flowing wide-sleeved robe)',
        'Can also be styled as a fitted dashiki with matching trousers',
        'Pair with a matching cap (fila)'
      ],
      careInstructions: 'Machine washable on gentle cycle. Iron on medium heat.',
      stylingIdeas: 'This navy blue fabric was chosen to complement the women\'s royal purple. Men can style this as a complete 3-piece agbada or as a more modern fitted dashiki suit. Silver accessories recommended.',
      availableSizes: ['Free size (5 yards per pack)'],
      designerNotes: 'The subtle embroidery adds a touch of elegance without overpowering. This fabric allows for versatile styling options for men of all ages.'
    },
    {
      id: 3,
      name: 'Gold Embroidered Aso-oke',
      type: 'aso-ebi',
      forGender: 'Women',
      price: 18000,
      color: '#B8860B',
      side: 'groom',
      image: '/api/placeholder/300/450',
      detailImages: [
        '/api/placeholder/600/800',
        '/api/placeholder/600/800',
        '/api/placeholder/600/800'
      ],
      fabricDetails: 'Luxury hand-woven aso-oke with metallic gold thread embroidery',
      pattern: 'Traditional geometric patterns with modern gold accents',
      styling: [
        'Can be styled as a full wrapper (iro) with blouse (buba)',
        'Modern styling includes pencil skirts or palazzo pants with peplum tops',
        'Pairs beautifully with an elaborate gele (headwrap)'
      ],
      careInstructions: 'Dry clean only. Keep away from water to preserve metallic threading.',
      stylingIdeas: 'This gold fabric reflects the richness of the groom\'s heritage. The metallic threading catches light beautifully in photographs. Pair with coral or wooden accessories for a balanced look.',
      availableSizes: ['Free size (2 yards per pack)'],
      designerNotes: 'This premium fabric represents wealth and prosperity in Nigerian culture, making it perfect for the groom\'s family and friends.'
    },
    {
      id: 4,
      name: 'Forest Green Silk',
      type: 'aso-ebi',
      forGender: 'Men',
      price: 14000,
      color: '#228B22',
      side: 'groom',
      image: '/api/placeholder/300/450',
      detailImages: [
        '/api/placeholder/600/800',
        '/api/placeholder/600/800',
        '/api/placeholder/600/800'
      ],
      fabricDetails: 'High-quality silk blend with subtle sheen and durability',
      pattern: 'Minimal with gold accent embroidery along the neckline and cuffs',
      styling: [
        'Traditional agbada style with embroidered details',
        'Modern senator style with standing collar',
        'Pair with a traditional cap or contemporary accessories'
      ],
      careInstructions: 'Dry clean recommended. Iron on low heat with a cloth barrier.',
      stylingIdeas: 'This forest green complements the gold fabric worn by women on the groom\'s side. The rich color photographs well and looks distinguished for all formal wedding events.',
      availableSizes: ['Free size (5 yards per pack)'],
      designerNotes: 'The green represents fertility and abundance in Nigerian culture. The gold accents tie this fabric to the women\'s attire for a cohesive family look.'
    },
    {
      id: 5,
      name: 'Navy Blue Suit',
      type: 'suit',
      forGender: 'Men',
      price: 45000,
      color: '#000080',
      side: 'all',
      image: '/api/placeholder/300/450',
      detailImages: [
        '/api/placeholder/600/800',
        '/api/placeholder/600/800',
        '/api/placeholder/600/800'
      ],
      fabricDetails: 'Premium wool blend with slight texture for breathability',
      pattern: 'Solid navy with subtle woven texture',
      styling: [
        'Modern slim fit with tapered trousers',
        'Notch lapel jacket with two-button closure',
        'Pair with white or light blue shirt and burgundy or navy tie'
      ],
      careInstructions: 'Dry clean only. Store on a proper suit hanger to maintain shape.',
      stylingIdeas: 'This classic navy suit is appropriate for both the ceremony and reception. It can be worn with or without a tie depending on the formality level you prefer.',
      availableSizes: ['46', '48', '50', '52', '54', '56'],
      designerNotes: 'This option is perfect for guests who prefer Western attire while still coordinating with the wedding color scheme.'
    },
    {
      id: 6,
      name: 'Black Tuxedo',
      type: 'suit',
      forGender: 'Men',
      price: 55000,
      color: '#000000',
      side: 'all',
      image: '/api/placeholder/300/450',
      detailImages: [
        '/api/placeholder/600/800',
        '/api/placeholder/600/800',
        '/api/placeholder/600/800'
      ],
      fabricDetails: 'Premium wool with satin lapels and details',
      pattern: 'Classic black with satin accents',
      styling: [
        'Traditional peak lapel with single-button closure',
        'Fitted trousers with satin stripe',
        'Wear with formal white shirt, black bow tie, and patent leather shoes'
      ],
      careInstructions: 'Dry clean only. Keep covered when not in use to prevent dust accumulation.',
      stylingIdeas: 'This formal evening option is ideal for the reception. The classic black tuxedo never goes out of style and photographs beautifully for formal occasions.',
      availableSizes: ['46', '48', '50', '52', '54', '56'],
      designerNotes: 'The most formal option in our collection, perfect for guests who want to make a sophisticated statement.'
    }
  ];
  
  // Filter options based on active tab
  const filteredOptions = activeTab === 'all' 
    ? attireOptions 
    : activeTab === 'suits'
      ? attireOptions.filter(option => option.type === 'suit')
      : attireOptions.filter(option => option.side === activeTab && option.type === 'aso-ebi');
  
  return (
    <div className="bg-gray-50 min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Wedding Attire Collection</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Select the perfect attire for our special day. We've carefully chosen fabrics and styles that complement our wedding theme and honor our cultural heritage.
          </p>
        </div>
        
        {selectedAttire ? (
          <div>
            {/* Back button */}
            <button 
              onClick={() => setSelectedAttire(null)}
              className="mb-8 inline-flex items-center text-gray-600 hover:text-red-500"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
              Back to All Options
            </button>
            
            {/* Detailed View */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="md:flex">
                {/* Left: Images */}
                <div className="md:w-1/2 bg-gray-50">
                  <div className="relative h-96 md:h-full">
                    {selectedAttire.type === 'aso-ebi' ? (
                      <div 
                        className="h-full w-full flex items-center justify-center"
                        style={{ backgroundColor: selectedAttire.color }}
                      >
                        <img 
                          src={selectedAttire.detailImages[0]} 
                          alt={`${selectedAttire.name} styling example`}
                          className="max-h-full max-w-full object-contain mix-blend-overlay"
                        />
                      </div>
                    ) : (
                      <img 
                        src={selectedAttire.detailImages[0]} 
                        alt={selectedAttire.name} 
                        className="w-full h-full object-cover"
                      />
                    )}
                    
                    {selectedAttire.type === 'aso-ebi' && selectedAttire.side !== 'all' && (
                      <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-medium text-gray-700 shadow-sm">
                        {selectedAttire.side === 'bride' ? "Bride's Side" : "Groom's Side"}
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Right: Details */}
                <div className="md:w-1/2 p-8">
                  <div className="border-b pb-4 mb-4">
                    <h2 className="text-2xl font-bold text-gray-900">{selectedAttire.name}</h2>
                    <p className="text-gray-600">For {selectedAttire.forGender}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-2">₦{selectedAttire.price.toLocaleString()}</p>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-2">Fabric Details</h3>
                      <p className="text-gray-700">{selectedAttire.fabricDetails}</p>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold mb-2">Pattern & Design</h3>
                      <p className="text-gray-700">{selectedAttire.pattern}</p>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold mb-2">Styling Suggestions</h3>
                      <ul className="list-disc pl-5 text-gray-700 space-y-1">
                        {selectedAttire.styling.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold mb-2">Designer Notes</h3>
                      <p className="text-gray-700">{selectedAttire.designerNotes}</p>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold mb-2">Available Sizes</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedAttire.availableSizes.map((size, index) => (
                          <span key={index} className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700">
                            {size}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold mb-2">Care Instructions</h3>
                      <p className="text-gray-700">{selectedAttire.careInstructions}</p>
                    </div>
                  </div>
                  
                  <div className="mt-8">
                    <button className="w-full bg-red-500 hover:bg-red-600 text-white py-3 px-6 rounded-lg font-bold transition duration-200">
                      Order This Attire
                    </button>
                    
                    <div className="mt-4 text-sm text-gray-500 text-center">
                      Orders must be placed by April 1st to ensure delivery before the wedding
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Styling Ideas Section */}
              <div className="p-8 bg-gray-50 border-t">
                <h3 className="text-xl font-bold mb-4">Styling Ideas & Inspiration</h3>
                <p className="text-gray-700 mb-6">{selectedAttire.stylingIdeas}</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {selectedAttire.detailImages.map((image, index) => (
                    <div key={index} className="rounded-lg overflow-hidden shadow-md h-64">
                      <img 
                        src={image} 
                        alt={`${selectedAttire.name} styling example ${index + 1}`} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div>
            {/* Filter tabs */}
            <div className="flex justify-center mb-8">
              <div className="inline-flex bg-white rounded-full p-1 shadow-md">
                <button 
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${activeTab === 'all' ? 'bg-red-500 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
                  onClick={() => setActiveTab('all')}
                >
                  All Options
                </button>
                <button 
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${activeTab === 'bride' ? 'bg-red-500 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
                  onClick={() => setActiveTab('bride')}
                >
                  Bride's Side
                </button>
                <button 
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${activeTab === 'groom' ? 'bg-red-500 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
                  onClick={() => setActiveTab('groom')}
                >
                  Groom's Side
                </button>
                <button 
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${activeTab === 'suits' ? 'bg-red-500 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
                  onClick={() => setActiveTab('suits')}
                >
                  Men's Suits
                </button>
              </div>
            </div>
            
            {/* Attire Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredOptions.map(option => (
                <div 
                  key={option.id}
                  className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 cursor-pointer"
                  onClick={() => setSelectedAttire(option)}
                >
                  <div className="h-60 relative">
                    {option.type === 'aso-ebi' ? (
                      <div 
                        className="h-full w-full flex items-center justify-center"
                        style={{ backgroundColor: option.color }}
                      >
                        <span className="text-white text-opacity-70 text-xl font-bold">{option.name}</span>
                      </div>
                    ) : (
                      <img 
                        src={option.image} 
                        alt={option.name} 
                        className="w-full h-full object-cover"
                      />
                    )}
                    
                    {option.type === 'aso-ebi' && option.side !== 'all' && (
                      <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full text-xs font-medium text-gray-700 shadow-sm">
                        {option.side === 'bride' ? "Bride's Side" : "Groom's Side"}
                      </div>
                    )}
                  </div>
                  
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{option.name}</h3>
                    <p className="text-gray-600 text-sm mb-3">For {option.forGender}</p>
                    
                    <div className="flex justify-between items-center">
                      <p className="font-bold text-gray-900">₦{option.price.toLocaleString()}</p>
                      <button className="text-red-500 hover:text-red-600 font-medium text-sm">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Additional Information Section */}
            <div className="mt-16 bg-white rounded-xl shadow-md p-6 text-center">
              <h2 className="text-xl font-bold mb-4">Attire Guidelines</h2>
              <p className="text-gray-700 mb-6">
                We've selected these fabrics and styles to complement our wedding colors and theme. 
                Guests are encouraged to choose from these options to create a cohesive look for our celebration.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                <div className="bg-gray-50 p-5 rounded-lg">
                  <h3 className="font-bold text-lg mb-2">Ordering</h3>
                  <p className="text-gray-600 text-sm">
                    Please place your orders by April 1st to ensure delivery before the wedding. 
                    You'll be able to collect your fabric or attire at the provided collection points.
                  </p>
                </div>
                
                <div className="bg-gray-50 p-5 rounded-lg">
                  <h3 className="font-bold text-lg mb-2">Collection Points</h3>
                  <p className="text-gray-600 text-sm">
                    Lagos: April 5, 9:00 AM - 5:00 PM<br />
                    Abuja: April 12, 10:00 AM - 4:00 PM<br />
                    See wedding invitation for detailed addresses
                  </p>
                </div>
                
                <div className="bg-gray-50 p-5 rounded-lg">
                  <h3 className="font-bold text-lg mb-2">Need Help?</h3>
                  <p className="text-gray-600 text-sm">
                    Contact our wedding coordinator at:<br />
                    +234 800 123 4567<br />
                    coordinator@wedding.com
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DetailedAttirePreview;