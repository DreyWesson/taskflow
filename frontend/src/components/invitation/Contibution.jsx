// import React, { useState } from 'react';

// const ContributionCard = () => {
//   const [amount, setAmount] = useState('');
//   const [customAmount, setCustomAmount] = useState('');
//   const [selectedOption, setSelectedOption] = useState(null);
  
//   const handleAmountSelect = (value) => {
//     setAmount(value);
//     setCustomAmount('');
//     setSelectedOption(value);
//   };

//   const handleCustomAmount = (e) => {
//     setCustomAmount(e.target.value);
//     setAmount('');
//     setSelectedOption('custom');
//   };

//   return (
//     <div className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 mb-4">
//       {/* Header */}
//       <div className="p-4 border-b border-gray-100">
//         <h2 className="font-medium text-lg">Gift Registry</h2>
//       </div>
      
//       {/* Content */}
//       <div className="p-4">
//         <p className="text-gray-600 text-sm mb-4">
//           We've set up a monetary registry for those who wish to contribute to our new beginning together.
//         </p>
        
//         {/* Preset Amounts */}
//         <div className="mb-4">
//           <div className="grid grid-cols-3 gap-2">
//             {[50, 100, 200].map((value) => (
//               <button
//                 key={value}
//                 type="button"
//                 className={`p-2 rounded border text-sm ${
//                   selectedOption === value 
//                     ? 'bg-rose-400 text-white border-rose-400' 
//                     : 'bg-white text-gray-700 border-gray-200 hover:border-rose-300'
//                 }`}
//                 onClick={() => handleAmountSelect(value)}
//               >
//                 ${value}
//               </button>
//             ))}
//           </div>
//         </div>
        
//         {/* Custom Amount */}
//         <div className="mb-4">
//           <div className="relative">
//             <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
//               <span className="text-gray-500 text-sm">$</span>
//             </div>
//             <input
//               type="number"
//               className={`w-full pl-7 pr-3 py-2 border rounded text-sm ${
//                 selectedOption === 'custom' 
//                   ? 'border-rose-400' 
//                   : 'border-gray-200'
//               } focus:outline-none focus:ring-1 focus:ring-rose-300`}
//               placeholder="Enter custom amount"
//               value={customAmount}
//               onChange={handleCustomAmount}
//               onClick={() => setSelectedOption('custom')}
//             />
//           </div>
//         </div>
        
//         {/* Submit Button */}
//         <div className="flex justify-end">
//           <button
//             type="button"
//             className="bg-rose-400 text-white py-2 px-4 rounded hover:bg-rose-500 transition duration-300 text-sm flex items-center"
//           >
//             Contribute
//             <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
//             </svg>
//           </button>
//         </div>
//       </div>
      
//       {/* Footer */}
//       <div className="p-3 border-t border-gray-100 bg-gray-50 flex items-center">
//         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-rose-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
//         </svg>
//         <p className="text-xs text-gray-500">
//           Please contribute by April 1st
//         </p>
//       </div>
//     </div>
//   );
// };

// export default ContributionCard;

import React, { useState } from 'react';

const ContributionCard = () => {
  const [amount, setAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [selectedOption, setSelectedOption] = useState(null);
  
  const handleAmountSelect = (value) => {
    setAmount(value);
    setCustomAmount('');
    setSelectedOption(value);
  };

  const handleCustomAmount = (e) => {
    setCustomAmount(e.target.value);
    setAmount('');
    setSelectedOption('custom');
  };

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md border border-gray-100 mb-4">
      {/* Header */}
      <div className="p-4 border-b border-gray-100 bg-white">
        <h2 className="font-medium text-lg">Gift Registry</h2>
      </div>
      
      {/* Content */}
      <div className="p-4 bg-white">
        <p className="text-gray-600 text-sm mb-4">
          We've set up a monetary registry for those who wish to contribute to our new beginning together.
        </p>
        
        {/* Preset Amounts */}
        <div className="mb-4">
          <div className="grid grid-cols-3 gap-2">
            {[50, 100, 200].map((value) => (
              <button
                key={value}
                type="button"
                className={`p-2 rounded border text-sm ${
                  selectedOption === value 
                    ? 'bg-rose-400 text-white border-rose-400' 
                    : 'bg-white text-gray-700 border-gray-200 hover:border-rose-300'
                }`}
                onClick={() => handleAmountSelect(value)}
              >
                ${value}
              </button>
            ))}
          </div>
        </div>
        
        {/* Custom Amount */}
        <div className="mb-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <span className="text-gray-500 text-sm">$</span>
            </div>
            <input
              type="number"
              className={`w-full pl-7 pr-3 py-2 border rounded text-sm ${
                selectedOption === 'custom' 
                  ? 'border-rose-400' 
                  : 'border-gray-200'
              } focus:outline-none focus:ring-1 focus:ring-rose-300 bg-white`}
              placeholder="Enter custom amount"
              value={customAmount}
              onChange={handleCustomAmount}
              onClick={() => setSelectedOption('custom')}
            />
          </div>
        </div>
        
        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="button"
            className="bg-rose-400 text-white py-2 px-4 rounded hover:bg-rose-500 transition duration-300 text-sm flex items-center"
          >
            Contribute
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>
      
      {/* Footer */}
      <div className="p-3 border-t border-gray-100 bg-white flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-rose-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-xs text-gray-500">
          Please contribute by April 1st
        </p>
      </div>
    </div>
  );
};

export default ContributionCard;