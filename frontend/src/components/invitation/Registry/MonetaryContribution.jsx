// import React, { useState } from 'react';
// import { ArrowIcon, ClockIcon } from './Icons';

// const MonetaryContribution = () => {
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
//     <div className="bg-white rounded-lg overflow-hidden shadow-md border border-gray-100 mb-4">
//       <div className="p-4 border-b border-gray-100 bg-white">
//         <h2 className="font-medium text-lg">Monetary Contribution</h2>
//       </div>

//       <div className="p-4 bg-white">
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
//                     ? 'bg-red-400 text-white border-red-400'
//                     : 'bg-white text-gray-700 border-gray-200 hover:border-red-300'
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
//                   ? 'border-red-400'
//                   : 'border-gray-200'
//               } focus:outline-none focus:ring-1 focus:ring-red-300 bg-white`}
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
//             className="bg-red-400 text-white py-2 px-4 rounded hover:bg-red-500 transition duration-300 text-sm flex items-center"
//           >
//             Contribute
//             <ArrowIcon />
//           </button>
//         </div>
//       </div>

//       {/* Footer */}
//       <div className="p-3 border-t border-gray-100 bg-white flex items-center">
//         <ClockIcon />
//         <p className="text-xs text-gray-500">
//           Please contribute by April 1st
//         </p>
//       </div>
//     </div>
//   );
// };

// export default MonetaryContribution;
import React, { useState } from "react";
import { ArrowIcon, ClockIcon } from "./Icons";

const MonetaryContribution = () => {
  const [amount, setAmount] = useState("");
  const [customAmount, setCustomAmount] = useState("");
  const [selectedOption, setSelectedOption] = useState(null);

  const handleAmountSelect = (value) => {
    setAmount(value);
    setCustomAmount("");
    setSelectedOption(value);
  };

  const handleCustomAmount = (e) => {
    setCustomAmount(e.target.value);
    setAmount("");
    setSelectedOption("custom");
  };

  return (
    <div className="bg-white dark:bg-neutral-50 rounded-lg overflow-hidden shadow-md border border-neutral-100 dark:border-neutral-200 mb-4">
      <div className="p-4 border-b border-neutral-100 dark:border-neutral-200">
        <h2 className="font-medium text-lg text-neutral-800 dark:text-neutral-700">
          Monetary Contribution
        </h2>
      </div>
      <div className="p-4">
        <p className="text-neutral-600 dark:text-neutral-500 text-sm mb-4">
          We've set up a monetary registry for those who wish to contribute to
          our new beginning together.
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
                    ? "bg-primary-600 text-white border-primary-600 dark:bg-primary-500 dark:border-primary-500"
                    : "bg-white dark:bg-neutral-50 text-neutral-700 dark:text-neutral-600 border-neutral-200 dark:border-neutral-300 hover:border-primary-300 dark:hover:border-primary-400"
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
              <span className="text-neutral-500 dark:text-neutral-400 text-sm">
                $
              </span>
            </div>
            <input
              type="number"
              className={`w-full pl-7 pr-3 py-2 border rounded text-sm ${
                selectedOption === "custom"
                  ? "border-primary-600 dark:border-primary-500"
                  : "border-neutral-200 dark:border-neutral-300"
              } focus:outline-none focus:ring-1 focus:ring-primary-300 dark:focus:ring-primary-400 bg-white dark:bg-neutral-50`}
              placeholder="Enter custom amount"
              value={customAmount}
              onChange={handleCustomAmount}
              onClick={() => setSelectedOption("custom")}
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="button"
            className="bg-primary-600 hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-400 text-white py-2 px-4 rounded transition duration-300 text-sm flex items-center"
          >
            Contribute
            <ArrowIcon />
          </button>
        </div>
      </div>

      {/* Footer */}
      {/* <div className="p-3 border-t border-neutral-100 dark:border-neutral-200 flex items-center">
        <ClockIcon />
        <p className="text-xs text-neutral-500 dark:text-neutral-400 ml-2">
          Please contribute by April 1st
        </p>
      </div> */}
      <div className="p-3 border-t border-neutral-100 dark:border-neutral-200 flex items-center">
        <ClockIcon className="text-primary-700 dark:text-primary-600" />
        <p className="text-xs text-neutral-700 dark:text-neutral-600 ml-2">
          Please contribute by April 1st
        </p>
      </div>
    </div>
  );
};

export default MonetaryContribution;
