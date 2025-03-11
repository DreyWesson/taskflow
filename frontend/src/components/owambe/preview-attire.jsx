import React, { useState } from 'react';

const WeddingAttirePreview = () => {
  const [selectedAttire, setSelectedAttire] = useState(null);
  const [activeTab, setActiveTab] = useState('all');
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState('M');
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  
  // Sample attire data
  const attireOptions = [
    {
      id: 1,
      name: 'Royal Purple Aso-oke',
      type: 'aso-ebi',
      forGender: 'Women',
      price: 15000,
      color: '#4B0082',
      side: 'bride',
      images: [
        '/api/placeholder/500/600',
        '/api/placeholder/500/600',
        '/api/placeholder/500/600'
      ],
      description: 'Luxurious hand-woven Royal Purple Aso-oke for the bride\'s side. This premium fabric features intricate patterns that celebrate Nigerian cultural heritage.',
      availableSizes: ['S', 'M', 'L', 'XL'],
      relatedItems: [2, 5]
    },
    {
      id: 2,
      name: 'Navy Blue George',
      type: 'aso-ebi',
      forGender: 'Men',
      price: 12000,
      color: '#000080',
      side: 'bride',
      images: [
        '/api/placeholder/500/600',
        '/api/placeholder/500/600',
        '/api/placeholder/500/600'
      ],
      description: 'Premium Navy Blue George fabric for men on the bride\'s side. Features subtle embroidered details that pair perfectly with the women\'s Royal Purple Aso-oke.',
      availableSizes: ['M', 'L', 'XL', 'XXL'],
      relatedItems: [1, 5]
    },
    {
      id: 3,
      name: 'Gold Embroidered Aso-oke',
      type: 'aso-ebi',
      forGender: 'Women',
      price: 18000,
      color: '#B8860B',
      side: 'groom',
      images: [
        '/api/placeholder/500/600',
        '/api/placeholder/500/600',
        '/api/placeholder/500/600'
      ],
      description: 'Elegant Gold Embroidered Aso-oke for the groom\'s side. This stunning fabric features traditional patterns with modern gold threading for a luxurious look.',
      availableSizes: ['S', 'M', 'L', 'XL'],
      relatedItems: [4, 6]
    },
    {
      id: 4,
      name: 'Forest Green Silk',
      type: 'aso-ebi',
      forGender: 'Men',
      price: 14000,
      color: '#228B22',
      side: 'groom',
      images: [
        '/api/placeholder/500/600',
        '/api/placeholder/500/600',
        '/api/placeholder/500/600'
      ],
      description: 'Rich Forest Green Silk for men on the groom\'s side. This high-quality fabric complements the women\'s Gold Embroidered Aso-oke perfectly.',
      availableSizes: ['M', 'L', 'XL', 'XXL'],
      relatedItems: [3, 6]
    },
    {
      id: 5,
      name: 'Navy Blue Suit',
      type: 'suit',
      forGender: 'Men',
      price: 45000,
      color: '#000080',
      side: 'all',
      images: [
        '/api/placeholder/500/600',
        '/api/placeholder/500/600',
        '/api/placeholder/500/600'
      ],
      description: 'Classic Navy Blue Suit tailored for our wedding. This modern slim-fit suit includes jacket and trousers, perfect for male guests who prefer Western attire.',
      availableSizes: ['48', '50', '52', '54', '56'],
      relatedItems: [6, 2]
    },
    {
      id: 6,
      name: 'Black Tuxedo',
      type: 'suit',
      forGender: 'Men',
      price: 55000,
      color: '#000000',
      side: 'all',
      images: [
        '/api/placeholder/500/600',
        '/api/placeholder/500/600',
        '/api/placeholder/500/600'
      ],
      description: 'Elegant Black Tuxedo with satin lapels. This formal evening wear option includes jacket, trousers, and bow tie, ideal for our evening reception.',
      availableSizes: ['48', '50', '52', '54', '56'],
      relatedItems: [5, 4]
    }
  ];
  
  // Filter options based on active tab
  const filteredOptions = activeTab === 'all' 
    ? attireOptions 
    : activeTab === 'suits'
      ? attireOptions.filter(option => option.type === 'suit')
      : attireOptions.filter(option => option.side === activeTab && option.type === 'aso-ebi');
  
  // Add item to cart
  const addToCart = () => {
    if (!selectedAttire) return;
    
    const newItem = {
      id: Date.now(), // unique ID for cart item
      productId: selectedAttire.id,
      name: selectedAttire.name,
      price: selectedAttire.price,
      color: selectedAttire.color,
      quantity: quantity,
      size: size,
      image: selectedAttire.images[0]
    };
    
    setCartItems([...cartItems, newItem]);
    setShowCart(true);
  };
  
  // Remove item from cart
  const removeFromCart = (itemId) => {
    setCartItems(cartItems.filter(item => item.id !== itemId));
  };
  
  // Calculate cart total
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };
  
  // Handle size selection
  const handleSizeChange = (newSize) => {
    setSize(newSize);
  };
  
  // Handle quantity changes
  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value > 0) setQuantity(value);
  };
  
  // Get related products
  const getRelatedProducts = () => {
    if (!selectedAttire) return [];
    return selectedAttire.relatedItems.map(id => 
      attireOptions.find(option => option.id === id)
    );
  };
  
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-800">Wedding Attire Collection</h1>
            </div>
            
            <div className="flex items-center">
              <button 
                className="relative p-2 text-gray-600 hover:text-red-500"
                onClick={() => setShowCart(!showCart)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {cartItems.length > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-500 rounded-full">
                    {cartItems.length}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Shopping Cart */}
        {showCart && (
          <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="cart-title" role="dialog" aria-modal="true">
            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
              <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" onClick={() => setShowCart(false)}></div>
              <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
              <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                  <div className="flex justify-between items-center pb-3 border-b">
                    <h3 className="text-lg font-medium text-gray-900" id="cart-title">Your Shopping Cart</h3>
                    <button onClick={() => setShowCart(false)} className="text-gray-400 hover:text-gray-500">
                      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  
                  {cartItems.length === 0 ? (
                    <div className="py-6 text-center">
                      <p className="text-gray-500">Your cart is empty</p>
                    </div>
                  ) : (
                    <div className="mt-4 space-y-4">
                      {cartItems.map(item => (
                        <div key={item.id} className="flex justify-between items-center py-4 border-b">
                          <div className="flex items-center">
                            <div 
                              className="w-16 h-16 rounded-md mr-4 bg-gray-200 overflow-hidden flex-shrink-0"
                              style={{ backgroundColor: item.color }}
                            >
                              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                            <div>
                              <h4 className="font-medium">{item.name}</h4>
                              <p className="text-sm text-gray-500">
                                Size: {item.size} • Qty: {item.quantity}
                              </p>
                              <p className="font-bold">₦{(item.price * item.quantity).toLocaleString()}</p>
                            </div>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-400 hover:text-red-500"
                          >
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      ))}
                      
                      <div className="py-4 flex justify-between font-bold">
                        <span>Total</span>
                        <span>₦{calculateTotal().toLocaleString()}</span>
                      </div>
                    </div>
                  )}
                </div>
                <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                  <button
                    type="button"
                    className={`w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 text-base font-medium text-white sm:ml-3 sm:w-auto sm:text-sm ${cartItems.length === 0 ? 'bg-gray-300 cursor-not-allowed' : 'bg-red-500 hover:bg-red-600'}`}
                    disabled={cartItems.length === 0}
                  >
                    Proceed to Checkout
                  </button>
                  <button
                    type="button"
                    className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                    onClick={() => setShowCart(false)}
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {selectedAttire ? (
          <div>
            {/* Back button */}
            <button 
              onClick={() => {
                setSelectedAttire(null);
                setActiveImageIndex(0);
                setQuantity(1);
              }}
              className="mb-6 flex items-center text-gray-600 hover:text-red-500"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
              Back to Collection
            </button>
            
            {/* Product Detail Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Product Images */}
              <div className="space-y-4">
                <div className="bg-white rounded-lg overflow-hidden shadow-md" style={{ height: '400px' }}>
                  <img 
                    src={selectedAttire.images[activeImageIndex]} 
                    alt={selectedAttire.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex space-x-2">
                  {selectedAttire.images.map((image, index) => (
                    <div 
                      key={index} 
                      className={`cursor-pointer rounded-md overflow-hidden border-2 ${activeImageIndex === index ? 'border-red-400' : 'border-transparent'}`}
                      onClick={() => setActiveImageIndex(index)}
                      style={{ width: '80px', height: '80px' }}
                    >
                      <img 
                        src={image} 
                        alt={`${selectedAttire.name} view ${index + 1}`} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Product Info */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{selectedAttire.name}</h2>
                    <p className="text-gray-600">For {selectedAttire.forGender}</p>
                  </div>
                  
                  {selectedAttire.type === 'aso-ebi' && selectedAttire.side !== 'all' && (
                    <span className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700">
                      {selectedAttire.side === 'bride' ? "Bride's Side" : "Groom's Side"}
                    </span>
                  )}
                </div>
                
                <div className="mt-4">
                  <p className="text-3xl font-bold text-gray-900">₦{selectedAttire.price.toLocaleString()}</p>
                </div>
                
                <div className="mt-6">
                  <p className="text-gray-700">{selectedAttire.description}</p>
                </div>
                
                <div className="mt-6">
                  <h3 className="text-sm text-gray-500 uppercase tracking-wide font-semibold">Size</h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedAttire.availableSizes.map(availableSize => (
                      <button
                        key={availableSize}
                        type="button"
                        className={`inline-flex items-center px-4 py-2 border rounded-md ${
                          size === availableSize
                            ? 'bg-gray-900 text-white border-gray-900'
                            : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                        }`}
                        onClick={() => handleSizeChange(availableSize)}
                      >
                        {availableSize}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="mt-6">
                  <h3 className="text-sm text-gray-500 uppercase tracking-wide font-semibold">Quantity</h3>
                  <div className="mt-2 flex items-center">
                    <button
                      type="button"
                      className="text-gray-500 focus:outline-none focus:text-gray-600 p-1"
                      onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                    >
                      <svg className="h-5 w-5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                        <path d="M20 12H4"></path>
                      </svg>
                    </button>
                    <input
                      className="mx-2 border text-center w-12 rounded-md"
                      type="number"
                      min="1"
                      value={quantity}
                      onChange={handleQuantityChange}
                    />
                    <button
                      type="button"
                      className="text-gray-500 focus:outline-none focus:text-gray-600 p-1"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      <svg className="h-5 w-5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                        <path d="M12 4v16m8-8H4"></path>
                      </svg>
                    </button>
                  </div>
                </div>
                
                <div className="mt-8">
                  <button
                    type="button"
                    className="w-full bg-red-500 border border-transparent rounded-md py-3 px-8 flex items-center justify-center text-white hover:bg-red-600 focus:outline-none transition-colors duration-200"
                    onClick={addToCart}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
            
            {/* Related Products */}
            <div className="mt-16">
              <h2 className="text-xl font-bold text-gray-900 mb-6">You May Also Like</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {getRelatedProducts().map(product => (
                  <div 
                    key={product.id}
                    className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow cursor-pointer"
                    onClick={() => {
                      setSelectedAttire(product);
                      setActiveImageIndex(0);
                      setQuantity(1);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    <div className="h-48 relative">
                      {product.type === 'aso-ebi' ? (
                        <div 
                          className="h-full w-full"
                          style={{ backgroundColor: product.color }}
                        ></div>
                      ) : (
                        <img 
                          src={product.images[0]} 
                          alt={product.name} 
                          className="w-full h-full object-cover"
                        />
                      )}
                      {product.type === 'aso-ebi' && product.side !== 'all' && (
                        <div className="absolute top-2 right-2 bg-white px-2 py-1 rounded-full text-xs font-medium text-gray-700">
                          {product.side === 'bride' ? "Bride's Side" : "Groom's Side"}
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-gray-900">{product.name}</h3>
                      <p className="text-gray-600 text-sm">For {product.forGender}</p>
                      <p className="font-semibold text-gray-900 mt-2">₦{product.price.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div>
            {/* Filter Tabs */}
            <div className="mb-8 overflow-x-auto">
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
            
            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredOptions.map(option => (
                <div 
                  key={option.id}
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 cursor-pointer"
                  onClick={() => setSelectedAttire(option)}
                >
                  <div className="h-64 relative">
                    {option.type === 'aso-ebi' ? (
                      <div 
                        className="h-full w-full flex items-center justify-center"
                        style={{ backgroundColor: option.color }}
                      >
                        <span className="text-white text-opacity-30 text-lg font-bold">{option.name}</span>
                      </div>
                    ) : (
                      <img 
                        src={option.images[0]} 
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
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-gray-900">{option.name}</h3>
                    <p className="text-gray-600">For {option.forGender}</p>
                    <div className="mt-3 flex justify-between items-center">
                      <p className="font-bold text-gray-900">₦{option.price.toLocaleString()}</p>
                      <button 
                        className="text-red-500 hover:text-red-600 focus:outline-none"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedAttire(option);
                          setQuantity(1);
                          addToCart();
                        }}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      
      {/* Footer */}
      <footer className="bg-white mt-12 pt-8 pb-6 border-t">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-lg font-bold mb-2">Deborah & 'Damilare</h2>
            <p className="text-gray-600 mb-4">April 26, 2025</p>
            <div className="flex justify-center space-x-4 mb-6">
              <button className="text-gray-500 hover:text-red-500">
                Back to Wedding Details
              </button>
              <button className="text-gray-500 hover:text-red-500">
                RSVP Now
              </button>
            </div>
            <p className="text-sm text-gray-500">
              For any questions regarding your attire order, please contact our wedding coordinator at +234 800 123 4567.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default WeddingAttirePreview;