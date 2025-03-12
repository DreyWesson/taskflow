// import React, { useState } from 'react';
// import { useAttireSelection } from '../../hooks/useAttire';

// const WeddingAttireSelection = () => {
//   const {
//     activeTab,
//     selectedItems,
//     selectedAttire,
//     activeImageIndex,
//     filteredOptions,
//     setActiveTab,
//     toggleSelection,
//     viewAttireDetails,
//     addToSelection,
//     setActiveImageIndex,
//     setSelectedAttire,
//     attireOptions,
//     backToList,
//     goBack,
//     calculateTotal,
//     getRelatedProducts
//   } = useAttireSelection();
  
//   return (
//     <section className="bg-white rounded-t-3xl text-black py-6 px-6 md:px-8">
//       <h2 className="text-3xl font-bold mb-6">Wedding Attire</h2>
      
//       {selectedAttire ? (
//         /* Detailed Attire View */
//         <div className="bg-white rounded-lg shadow-lg overflow-hidden">
//           {/* Back button */}
//           <button 
//             onClick={() => setSelectedAttire(null)}
//             className="mb-4 flex items-center text-gray-600 hover:text-red-400 p-4"
//           >
//             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
//               <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
//             </svg>
//             Back to all options
//           </button>
          
//           <div className="md:flex">
//             {/* Left: Images */}
//             <div className="md:w-1/2 bg-gray-50">
//               <div className="relative h-80 md:h-96">
//                 {selectedAttire.type === 'aso-ebi' ? (
//                   <div 
//                     className="h-full w-full flex items-center justify-center"
//                     style={{ backgroundColor: selectedAttire.color }}
//                   >
//                     <img 
//                       src={selectedAttire.detailImages[activeImageIndex]} 
//                       alt={`${selectedAttire.name} styling example`}
//                       className="max-h-full max-w-full object-contain mix-blend-overlay"
//                     />
//                   </div>
//                 ) : (
//                   <img 
//                     src={selectedAttire.detailImages[activeImageIndex]} 
//                     alt={selectedAttire.name} 
//                     className="w-full h-full object-cover"
//                   />
//                 )}
                
//                 {selectedAttire.type === 'aso-ebi' && selectedAttire.side !== 'all' && (
//                   <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-medium text-gray-700 shadow-sm">
//                     {selectedAttire.side === 'bride' ? "Bride's Side" : "Groom's Side"}
//                   </div>
//                 )}
//               </div>
              
//               {/* Image thumbnails */}
//               <div className="flex p-4 space-x-2">
//                 {selectedAttire.detailImages.map((image, index) => (
//                   <div 
//                     key={index} 
//                     className={`cursor-pointer rounded-md overflow-hidden border-2 ${activeImageIndex === index ? 'border-red-400' : 'border-transparent'}`}
//                     onClick={() => setActiveImageIndex(index)}
//                     style={{ width: '60px', height: '60px' }}
//                   >
//                     {selectedAttire.type === 'aso-ebi' ? (
//                       <div 
//                         className="h-full w-full" 
//                         style={{ backgroundColor: selectedAttire.color }}
//                       ></div>
//                     ) : (
//                       <img 
//                         src={image} 
//                         alt={`${selectedAttire.name} view ${index + 1}`} 
//                         className="w-full h-full object-cover"
//                       />
//                     )}
//                   </div>
//                 ))}
//               </div>
//             </div>
            
//             {/* Right: Details */}
//             <div className="md:w-1/2 p-6">
//               <div className="border-b pb-4 mb-4">
//                 <h2 className="text-2xl font-bold text-gray-900">{selectedAttire.name}</h2>
//                 <p className="text-gray-600">For {selectedAttire.forGender}</p>
//                 <p className="text-2xl font-bold text-gray-900 mt-2">₦{selectedAttire.price.toLocaleString()}</p>
//               </div>
              
//               <div className="space-y-4">
//                 <div>
//                   <h3 className="text-lg font-semibold mb-1">Fabric Details</h3>
//                   <p className="text-gray-700">{selectedAttire.fabricDetails}</p>
//                 </div>
                
//                 <div>
//                   <h3 className="text-lg font-semibold mb-1">Pattern & Design</h3>
//                   <p className="text-gray-700">{selectedAttire.pattern}</p>
//                 </div>
                
//                 <div>
//                   <h3 className="text-lg font-semibold mb-1">Styling Suggestions</h3>
//                   <ul className="list-disc pl-5 text-gray-700 space-y-1">
//                     {selectedAttire.styling.map((item, index) => (
//                       <li key={index}>{item}</li>
//                     ))}
//                   </ul>
//                 </div>
                
//                 <div>
//                   <h3 className="text-lg font-semibold mb-1">Designer Notes</h3>
//                   <p className="text-gray-700">{selectedAttire.designerNotes}</p>
//                 </div>
                
//                 <div>
//                   <h3 className="text-lg font-semibold mb-1">Available Sizes</h3>
//                   <div className="flex flex-wrap gap-2">
//                     {selectedAttire.availableSizes.map((size, index) => (
//                       <span key={index} className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700">
//                         {size}
//                       </span>
//                     ))}
//                   </div>
//                 </div>
                
//                 <div>
//                   <h3 className="text-lg font-semibold mb-1">Care Instructions</h3>
//                   <p className="text-gray-700">{selectedAttire.careInstructions}</p>
//                 </div>
//               </div>
              
//               <div className="mt-6">
//                 <button 
//                   className={`w-full py-3 px-6 rounded-lg font-bold transition duration-200 ${
//                     selectedItems.includes(selectedAttire.id) 
//                       ? 'bg-gray-200 text-gray-800'
//                       : 'bg-red-400 hover:bg-red-500 text-white'
//                   }`}
//                   onClick={() => addToSelection(selectedAttire.id)}
//                   disabled={selectedItems.includes(selectedAttire.id)}
//                 >
//                   {selectedItems.includes(selectedAttire.id) ? 'Added to Selection' : 'Add to Selection'}
//                 </button>
//               </div>
//             </div>
//           </div>
          
//           {/* Styling Ideas Section */}
//           <div className="p-6 bg-gray-50 border-t">
//             <h3 className="text-xl font-bold mb-3">Styling Ideas & Inspiration</h3>
//             <p className="text-gray-700 mb-6">{selectedAttire.stylingIdeas}</p>
//           </div>
          
//           {/* Related Items */}
//           <div className="p-6">
//             <h3 className="text-xl font-bold mb-4">You May Also Like</h3>
//             <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//               {getRelatedProducts().map(product => (
//                 <div 
//                   key={product.id}
//                   className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow cursor-pointer border border-gray-200"
//                   onClick={() => viewAttireDetails(product)}
//                 >
//                   <div className="h-40 relative">
//                     {product.type === 'aso-ebi' ? (
//                       <div 
//                         className="h-full w-full flex items-center justify-center"
//                         style={{ backgroundColor: product.color }}
//                       >
//                         <span className="text-white text-opacity-70 text-lg font-bold">{product.name}</span>
//                       </div>
//                     ) : (
//                       <img 
//                         src={product.image} 
//                         alt={product.name} 
//                         className="w-full h-full object-cover"
//                       />
//                     )}
//                   </div>
//                   <div className="p-4">
//                     <h3 className="font-bold text-gray-900">{product.name}</h3>
//                     <p className="text-gray-600 text-sm">For {product.forGender}</p>
//                     <p className="font-semibold text-gray-900 mt-2">₦{product.price.toLocaleString()}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       ) : (
//         /* Main Selection View */
//         <div className="bg-white rounded-lg shadow-lg p-5 mb-8">
//           <p className="text-gray-700 mb-4">
//             Join us in celebrating our special day by wearing our selected Aso-ebi fabrics or men's formal suits. 
//             Choose from options for both the bride's and groom's side.
//           </p>
          
//           {/* Filtering tabs */}
//           <div className="flex overflow-x-auto mb-6 py-2 scrollbar-hide">
//             <div className="flex bg-gray-100 rounded-full p-1">
//               <button 
//                 className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${activeTab === 'all' ? 'bg-red-400 text-white shadow-md' : 'text-gray-700'}`}
//                 onClick={() => setActiveTab('all')}
//               >
//                 All Options
//               </button>
//               <button 
//                 className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${activeTab === 'bride' ? 'bg-red-400 text-white shadow-md' : 'text-gray-700'}`}
//                 onClick={() => setActiveTab('bride')}
//               >
//                 Bride's Side
//               </button>
//               <button 
//                 className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${activeTab === 'groom' ? 'bg-red-400 text-white shadow-md' : 'text-gray-700'}`}
//                 onClick={() => setActiveTab('groom')}
//               >
//                 Groom's Side
//               </button>
//               <button 
//                 className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${activeTab === 'suits' ? 'bg-red-400 text-white shadow-md' : 'text-gray-700'}`}
//                 onClick={() => setActiveTab('suits')}
//               >
//                 Men's Suits
//               </button>
//             </div>
//           </div>
          
//           {/* Grid of fabric/suit options */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             {filteredOptions.map(option => (
//               <div 
//                 key={option.id} 
//                 className={`bg-white rounded-lg border ${selectedItems.includes(option.id) ? 'border-red-400 ring-2 ring-red-300' : 'border-gray-200'} shadow-md overflow-hidden transition-all hover:shadow-lg cursor-pointer`}
//                 onClick={() => viewAttireDetails(option)}
//               >
//                 <div className="flex">
//                   <div className="flex-shrink-0 w-1/3">
//                     {option.type === 'aso-ebi' ? (
//                       <div 
//                         className="h-full w-full" 
//                         style={{ backgroundColor: option.color }}
//                       ></div>
//                     ) : (
//                       <img 
//                         src={option.image} 
//                         alt={option.name} 
//                         className="h-full w-full object-cover"
//                       />
//                     )}
//                   </div>
//                   <div className="p-4 flex-grow">
//                     <div className="flex justify-between items-start">
//                       <div>
//                         <h3 className="font-bold text-gray-900">{option.name}</h3>
//                         <p className="text-gray-600 text-sm">For {option.forGender}</p>
//                         <p className="font-semibold text-gray-900 mt-2">₦{option.price.toLocaleString()}</p>
                        
//                         <div className="mt-2 flex items-center">
//                           <button 
//                             className="text-red-400 hover:text-red-500 underline text-sm flex items-center"
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               viewAttireDetails(option);
//                             }}
//                           >
//                             View Details
//                             <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
//                               <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
//                             </svg>
//                           </button>
//                         </div>
//                       </div>
                      
//                       <div>
//                         {option.type === 'aso-ebi' && option.side !== 'all' && (
//                           <span className="bg-gray-100 px-2 py-1 rounded-full text-xs text-gray-700">
//                             {option.side === 'bride' ? "Bride's" : "Groom's"}
//                           </span>
//                         )}
                        
//                         {/* Checkbox for selection */}
//                         <div 
//                           className={`mt-2 h-6 w-6 rounded-full border flex items-center justify-center ${selectedItems.includes(option.id) ? 'bg-red-400 border-red-400' : 'border-gray-300'}`}
//                           onClick={(e) => toggleSelection(option.id, e)}
//                         >
//                           {selectedItems.includes(option.id) && (
//                             <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
//                               <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                             </svg>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
          
//           {/* Order summary */}
//           {selectedItems.length > 0 && (
//             <div className="mt-8 bg-gray-50 rounded-lg p-4">
//               <h3 className="font-bold text-lg mb-2">Your Selection</h3>
              
//               <div className="space-y-2 mb-4">
//                 {selectedItems.map(id => {
//                   const item = attireOptions.find(option => option.id === id);
//                   return (
//                     <div key={id} className="flex justify-between items-center">
//                       <div className="flex items-center">
//                         <div 
//                           className="w-6 h-6 rounded-md mr-2"
//                           style={{ backgroundColor: item.color }}
//                         ></div>
//                         <span>{item.name}</span>
//                       </div>
//                       <span>₦{item.price.toLocaleString()}</span>
//                     </div>
//                   );
//                 })}
//               </div>
              
//               <div className="border-t border-gray-200 pt-4 flex justify-between font-bold">
//                 <span>Total</span>
//                 <span>₦{calculateTotal().toLocaleString()}</span>
//               </div>
              
//               <button className="w-full bg-red-400 hover:bg-red-500 text-white font-bold py-3 px-4 rounded-lg mt-4 transition duration-200 transform hover:scale-[1.01] active:scale-[0.99]">
//                 CONFIRM ORDER
//               </button>
//             </div>
//           )}
          
//           {/* Collection information */}
//           <div className="mt-8 bg-gray-50 rounded-lg p-4">
//             <h3 className="font-bold text-lg mb-4">Collection Information</h3>
            
//             <div className="space-y-4">
//               <div className="flex items-start">
//                 <div className="bg-gray-100 rounded-full p-2 mr-3 flex-shrink-0">
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
//                     <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
//                   </svg>
//                 </div>
//                 <div>
//                   <h4 className="font-semibold">Lagos Collection</h4>
//                   <p className="text-gray-600 text-sm">April 5, 2025 • 9:00 AM - 5:00 PM</p>
//                   <p className="text-gray-600 text-sm">123 Wedding Street, Lekki, Lagos</p>
//                 </div>
//               </div>
              
//               <div className="flex items-start">
//                 <div className="bg-gray-100 rounded-full p-2 mr-3 flex-shrink-0">
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
//                     <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
//                   </svg>
//                 </div>
//                 <div>
//                   <h4 className="font-semibold">Abuja Collection</h4>
//                   <p className="text-gray-600 text-sm">April 12, 2025 • 10:00 AM - 4:00 PM</p>
//                   <p className="text-gray-600 text-sm">45 Event Boulevard, Wuse, Abuja</p>
//                 </div>
//               </div>
//             </div>
            
//             <p className="text-sm text-gray-500 mt-4">
//               For any inquiries about your fabric or suit order, please contact our wedding coordinator at +234 800 123 4567.
//             </p>
//           </div>
//         </div>
//       )}
//     </section>
//   );
// };

// export default WeddingAttireSelection;

import React from 'react';
import { useAttireSelection } from '../../hooks/useAttire';

const WeddingAttireSelection = () => {
  const {
    activeTab,
    selectedItems,
    selectedAttire,
    activeImageIndex,
    filteredOptions,
    setActiveTab,
    toggleSelection,
    viewAttireDetails,
    addToSelection,
    setActiveImageIndex,
    setSelectedAttire,
    attireOptions,
    backToList,
    goBack,
    calculateTotal,
    getRelatedProducts
  } = useAttireSelection();
  
  return (
    <section className="bg-white rounded-t-3xl text-black py-6 px-6 md:px-8">
      {/* Global Back Button */}
      <div className="mb-6">
        <button 
          onClick={goBack}
          className="flex items-center text-gray-600 hover:text-red-400 transition-colors duration-200"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          Back to Wedding Site
        </button>
      </div>
      
      <h2 className="text-3xl font-bold mb-6">Wedding Attire</h2>
      
      {selectedAttire ? (
        /* Detailed Attire View */
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Back button */}
          <button 
            onClick={() => setSelectedAttire(null)}
            className="mb-4 flex items-center text-gray-600 hover:text-red-400 p-4"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Back to all options
          </button>
          
          <div className="md:flex">
            {/* Left: Images */}
            <div className="md:w-1/2 bg-gray-50">
              <div className="relative h-80 md:h-96">
                {selectedAttire.type === 'aso-ebi' ? (
                  <div 
                    className="h-full w-full flex items-center justify-center"
                    style={{ backgroundColor: selectedAttire.color }}
                  >
                    <img 
                      src={selectedAttire.detailImages[activeImageIndex]} 
                      alt={`${selectedAttire.name} styling example`}
                      className="max-h-full max-w-full object-contain mix-blend-overlay"
                    />
                  </div>
                ) : (
                  <img 
                    src={selectedAttire.detailImages[activeImageIndex]} 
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
              
              {/* Image thumbnails */}
              <div className="flex p-4 space-x-2">
                {selectedAttire.detailImages.map((image, index) => (
                  <div 
                    key={index} 
                    className={`cursor-pointer rounded-md overflow-hidden border-2 ${activeImageIndex === index ? 'border-red-400' : 'border-transparent'}`}
                    onClick={() => setActiveImageIndex(index)}
                    style={{ width: '60px', height: '60px' }}
                  >
                    {selectedAttire.type === 'aso-ebi' ? (
                      <div 
                        className="h-full w-full" 
                        style={{ backgroundColor: selectedAttire.color }}
                      ></div>
                    ) : (
                      <img 
                        src={image} 
                        alt={`${selectedAttire.name} view ${index + 1}`} 
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
            
            {/* Right: Details */}
            <div className="md:w-1/2 p-6">
              <div className="border-b pb-4 mb-4">
                <h2 className="text-2xl font-bold text-gray-900">{selectedAttire.name}</h2>
                <p className="text-gray-600">For {selectedAttire.forGender}</p>
                <p className="text-2xl font-bold text-gray-900 mt-2">₦{selectedAttire.price.toLocaleString()}</p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-1">Fabric Details</h3>
                  <p className="text-gray-700">{selectedAttire.fabricDetails}</p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-1">Pattern & Design</h3>
                  <p className="text-gray-700">{selectedAttire.pattern}</p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-1">Styling Suggestions</h3>
                  <ul className="list-disc pl-5 text-gray-700 space-y-1">
                    {selectedAttire.styling.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-1">Designer Notes</h3>
                  <p className="text-gray-700">{selectedAttire.designerNotes}</p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-1">Available Sizes</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedAttire.availableSizes.map((size, index) => (
                      <span key={index} className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700">
                        {size}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-1">Care Instructions</h3>
                  <p className="text-gray-700">{selectedAttire.careInstructions}</p>
                </div>
              </div>
              
              <div className="mt-6">
                <button 
                  className={`w-full py-3 px-6 rounded-lg font-bold transition duration-200 ${
                    selectedItems.includes(selectedAttire.id) 
                      ? 'bg-gray-200 text-gray-800'
                      : 'bg-red-400 hover:bg-red-500 text-white'
                  }`}
                  onClick={() => addToSelection(selectedAttire.id)}
                  disabled={selectedItems.includes(selectedAttire.id)}
                >
                  {selectedItems.includes(selectedAttire.id) ? 'Added to Selection' : 'Add to Selection'}
                </button>
              </div>
            </div>
          </div>
          
          {/* Styling Ideas Section */}
          <div className="p-6 bg-gray-50 border-t">
            <h3 className="text-xl font-bold mb-3">Styling Ideas & Inspiration</h3>
            <p className="text-gray-700 mb-6">{selectedAttire.stylingIdeas}</p>
          </div>
          
          {/* Related Items */}
          <div className="p-6">
            <h3 className="text-xl font-bold mb-4">You May Also Like</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {getRelatedProducts().map(product => (
                <div 
                  key={product.id}
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow cursor-pointer border border-gray-200"
                  onClick={() => viewAttireDetails(product)}
                >
                  <div className="h-40 relative">
                    {product.type === 'aso-ebi' ? (
                      <div 
                        className="h-full w-full flex items-center justify-center"
                        style={{ backgroundColor: product.color }}
                      >
                        <span className="text-white text-opacity-70 text-lg font-bold">{product.name}</span>
                      </div>
                    ) : (
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover"
                      />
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
        /* Main Selection View */
        <div className="bg-white rounded-lg shadow-lg p-5 mb-8">
          <p className="text-gray-700 mb-4">
            Join us in celebrating our special day by wearing our selected Aso-ebi fabrics or men's formal suits. 
            Choose from options for both the bride's and groom's side.
          </p>
          
          {/* Filtering tabs */}
          <div className="flex overflow-x-auto mb-6 py-2 scrollbar-hide">
            <div className="flex bg-gray-100 rounded-full p-1">
              <button 
                className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${activeTab === 'all' ? 'bg-red-400 text-white shadow-md' : 'text-gray-700'}`}
                onClick={() => setActiveTab('all')}
              >
                All Options
              </button>
              <button 
                className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${activeTab === 'bride' ? 'bg-red-400 text-white shadow-md' : 'text-gray-700'}`}
                onClick={() => setActiveTab('bride')}
              >
                Bride's Side
              </button>
              <button 
                className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${activeTab === 'groom' ? 'bg-red-400 text-white shadow-md' : 'text-gray-700'}`}
                onClick={() => setActiveTab('groom')}
              >
                Groom's Side
              </button>
              <button 
                className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${activeTab === 'suits' ? 'bg-red-400 text-white shadow-md' : 'text-gray-700'}`}
                onClick={() => setActiveTab('suits')}
              >
                Men's Suits
              </button>
            </div>
          </div>
          
          {/* Grid of fabric/suit options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredOptions.map(option => (
              <div 
                key={option.id} 
                className={`bg-white rounded-lg border ${selectedItems.includes(option.id) ? 'border-red-400 ring-2 ring-red-300' : 'border-gray-200'} shadow-md overflow-hidden transition-all hover:shadow-lg cursor-pointer`}
                onClick={() => viewAttireDetails(option)}
              >
                <div className="flex">
                  <div className="flex-shrink-0 w-1/3">
                    {option.type === 'aso-ebi' ? (
                      <div 
                        className="h-full w-full" 
                        style={{ backgroundColor: option.color }}
                      ></div>
                    ) : (
                      <img 
                        src={option.image} 
                        alt={option.name} 
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div className="p-4 flex-grow">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-gray-900">{option.name}</h3>
                        <p className="text-gray-600 text-sm">For {option.forGender}</p>
                        <p className="font-semibold text-gray-900 mt-2">₦{option.price.toLocaleString()}</p>
                        
                        <div className="mt-2 flex items-center">
                          <button 
                            className="text-red-400 hover:text-red-500 underline text-sm flex items-center"
                            onClick={(e) => {
                              e.stopPropagation();
                              viewAttireDetails(option);
                            }}
                          >
                            View Details
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                            </svg>
                          </button>
                        </div>
                      </div>
                      
                      <div>
                        {option.type === 'aso-ebi' && option.side !== 'all' && (
                          <span className="bg-gray-100 px-2 py-1 rounded-full text-xs text-gray-700">
                            {option.side === 'bride' ? "Bride's" : "Groom's"}
                          </span>
                        )}
                        
                        {/* Checkbox for selection */}
                        <div 
                          className={`mt-2 h-6 w-6 rounded-full border flex items-center justify-center ${selectedItems.includes(option.id) ? 'bg-red-400 border-red-400' : 'border-gray-300'}`}
                          onClick={(e) => toggleSelection(option.id, e)}
                        >
                          {selectedItems.includes(option.id) && (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Order summary */}
          {selectedItems.length > 0 && (
            <div className="mt-8 bg-gray-50 rounded-lg p-4">
              <h3 className="font-bold text-lg mb-2">Your Selection</h3>
              
              <div className="space-y-2 mb-4">
                {selectedItems.map(id => {
                  const item = attireOptions.find(option => option.id === id);
                  return (
                    <div key={id} className="flex justify-between items-center">
                      <div className="flex items-center">
                        <div 
                          className="w-6 h-6 rounded-md mr-2"
                          style={{ backgroundColor: item.color }}
                        ></div>
                        <span>{item.name}</span>
                      </div>
                      <span>₦{item.price.toLocaleString()}</span>
                    </div>
                  );
                })}
              </div>
              
              <div className="border-t border-gray-200 pt-4 flex justify-between font-bold">
                <span>Total</span>
                <span>₦{calculateTotal().toLocaleString()}</span>
              </div>
              
              <button className="w-full bg-red-400 hover:bg-red-500 text-white font-bold py-3 px-4 rounded-lg mt-4 transition duration-200 transform hover:scale-[1.01] active:scale-[0.99]">
                CONFIRM ORDER
              </button>
            </div>
          )}
          
          {/* Collection information */}
          <div className="mt-8 bg-gray-50 rounded-lg p-4">
            <h3 className="font-bold text-lg mb-4">Collection Information</h3>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="bg-gray-100 rounded-full p-2 mr-3 flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold">Lagos Collection</h4>
                  <p className="text-gray-600 text-sm">April 5, 2025 • 9:00 AM - 5:00 PM</p>
                  <p className="text-gray-600 text-sm">123 Wedding Street, Lekki, Lagos</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-gray-100 rounded-full p-2 mr-3 flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold">Abuja Collection</h4>
                  <p className="text-gray-600 text-sm">April 12, 2025 • 10:00 AM - 4:00 PM</p>
                  <p className="text-gray-600 text-sm">45 Event Boulevard, Wuse, Abuja</p>
                </div>
              </div>
            </div>
            
            <p className="text-sm text-gray-500 mt-4">
              For any inquiries about your fabric or suit order, please contact our wedding coordinator at +234 800 123 4567.
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default WeddingAttireSelection;