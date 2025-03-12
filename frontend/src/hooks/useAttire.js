import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

const attireOptions = [
  {
    id: 1,
    name: 'Royal Purple Aso-oke',
    type: 'aso-ebi',
    forGender: 'Women',
    price: 15000,
    color: '#4B0082',
    side: 'bride',
    image: '/api/placeholder/150/150',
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
  // Other attire options remain the same...
  {
    id: 2,
    name: 'Navy Blue George',
    type: 'aso-ebi',
    forGender: 'Men',
    price: 12000,
    color: '#000080',
    side: 'bride',
    image: '/api/placeholder/150/150',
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
    image: '/api/placeholder/150/150',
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
    image: '/api/placeholder/150/150',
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
    image: '/api/placeholder/150/150',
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
    image: '/api/placeholder/150/150',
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

export const useAttireSelection = () => {
  // State for filters and selections
  const [activeTab, setActiveTab] = useState('all');
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedAttire, setSelectedAttire] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  
  // Navigation
  const navigate = useNavigate();
  
  // Filter options based on active tab
  const filteredOptions = activeTab === 'all' 
    ? attireOptions 
    : activeTab === 'suits'
      ? attireOptions.filter(option => option.type === 'suit')
      : attireOptions.filter(option => option.side === activeTab && option.type === 'aso-ebi');
  
  // Handle going back to main page
  const goBack = useCallback(() => {
    navigate('/invite');
  }, [navigate]);
  
  // Toggle selection of an item
  const toggleSelection = useCallback((id, e) => {
    e.stopPropagation(); // Prevent click from triggering parent onClick
    
    setSelectedItems(prev => {
      if (prev.includes(id)) {
        return prev.filter(itemId => itemId !== id);
      } else {
        return [...prev, id];
      }
    });
  }, []);
  
  // Calculate total price of selected items
  const calculateTotal = useCallback(() => {
    return selectedItems.reduce((total, id) => {
      const item = attireOptions.find(option => option.id === id);
      return total + (item ? item.price : 0);
    }, 0);
  }, [selectedItems]);
  
  // Handle view details for an item
  const viewAttireDetails = useCallback((attire) => {
    setSelectedAttire(attire);
    setActiveImageIndex(0);
    window.scrollTo(0, 0);
  }, []);
  
  // Get related products
  const getRelatedProducts = useCallback(() => {
    if (!selectedAttire) return [];
    
    const relatedIds = selectedAttire.side === 'all' 
      ? attireOptions.filter(item => item.id !== selectedAttire.id).slice(0, 3).map(item => item.id)
      : attireOptions
          .filter(item => item.side === selectedAttire.side && item.id !== selectedAttire.id)
          .map(item => item.id);
    
    return attireOptions.filter(item => relatedIds.includes(item.id));
  }, [selectedAttire]);
  
  // Add to selection
  const addToSelection = useCallback((id) => {
    if (!selectedItems.includes(id)) {
      setSelectedItems(prev => [...prev, id]);
    }
  }, [selectedItems]);
  
  // Back to attire list
  const backToList = useCallback(() => {
    setSelectedAttire(null);
  }, []);
  
  return {
    // State
    activeTab,
    selectedItems,
    selectedAttire,
    activeImageIndex,
    attireOptions,
    filteredOptions,
    
    // Actions
    setActiveTab,
    toggleSelection,
    viewAttireDetails,
    addToSelection,
    setActiveImageIndex,
    setSelectedAttire,
    backToList,
    goBack,
    
    // Calculations
    calculateTotal,
    getRelatedProducts
  };
};