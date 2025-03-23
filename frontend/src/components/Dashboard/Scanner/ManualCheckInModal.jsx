// import React, { useState, useRef, useEffect } from 'react';
// import Modal from '../../core/EditModals/Modal';

// const ManualCheckInModal = ({ isOpen, onClose, guests }) => {
//   const [guestCode, setGuestCode] = useState('');
//   const [error, setError] = useState('');
//   const [success, setSuccess] = useState(null);
//   const [isLoading, setIsLoading] = useState(false);
//   const inputRef = useRef(null);
  
//   // Focus the input when modal opens
//   useEffect(() => {
//     if (isOpen && inputRef.current) {
//       setTimeout(() => {
//         inputRef.current.focus();
//       }, 100);
//     }
//   }, [isOpen]);
  
//   // Reset state when modal closes
//   useEffect(() => {
//     if (!isOpen) {
//       setGuestCode('');
//       setError('');
//       setSuccess(null);
//       setIsLoading(false);
//     }
//   }, [isOpen]);
  
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setError('');
    
//     if (!guestCode.trim()) {
//       setError('Please enter a guest code');
//       return;
//     }
    
//     setIsLoading(true);
    
//     // Simulate API call delay
//     setTimeout(() => {
//       const matchedGuest = guests.find(guest => guest.code === guestCode.trim());
      
//       if (matchedGuest) {
//         if (matchedGuest.status !== 'checked-in') {
//           // Update guest status in parent component
//           const updatedGuests = guests.map(guest => 
//             guest.id === matchedGuest.id 
//               ? { ...guest, status: 'checked-in' } 
//               : guest
//           );
          
//           // Show success message
//           setSuccess(matchedGuest);
          
//           // Close modal after success message
//           setTimeout(() => onClose(updatedGuests), 2000);
//         } else {
//           setError(`${matchedGuest.name} is already checked in.`);
//         }
//       } else {
//         setError(`No guest found with code: ${guestCode}`);
//       }
      
//       setIsLoading(false);
//     }, 600);
//   };
  
//   // Content to show in the modal
//   const modalContent = (
//     <>
//       {!success ? (
//         <form onSubmit={handleSubmit}>
//           <div className="mb-4">
//             <label 
//               htmlFor="guest-code" 
//               className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 text-left mb-1"
//             >
//               Guest Code
//             </label>
//             <input
//               ref={inputRef}
//               id="guest-code"
//               type="text"
//               value={guestCode}
//               onChange={(e) => setGuestCode(e.target.value)}
//               placeholder="Enter guest code (e.g. GUEST001)"
//               className="w-full p-3 bg-neutral-100 dark:bg-neutral-200 border border-neutral-300 dark:border-neutral-400 rounded-md text-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-500"
//               disabled={isLoading}
//             />
//             {error && (
//               <p className="mt-2 text-sm text-red-600">
//                 {error}
//               </p>
//             )}
//           </div>
          
//           <div className="flex space-x-3 mt-6">
//             <button
//               type="button"
//               onClick={onClose}
//               className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
//               disabled={isLoading}
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
//               disabled={isLoading}
//             >
//               {isLoading ? (
//                 <span className="flex items-center justify-center">
//                   <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                   </svg>
//                   Checking...
//                 </span>
//               ) : (
//                 "Check In"
//               )}
//             </button>
//           </div>
//         </form>
//       ) : (
//         <div className="py-6 text-center">
//           <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100">
//             <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
//             </svg>
//           </div>
//           <h3 className="mt-4 text-lg font-medium text-gray-900">
//             Check-in Successful!
//           </h3>
//           <p className="mt-1 text-sm text-gray-500">
//             {success.name} has been checked in to {success.table}
//           </p>
//         </div>
//       )}
//     </>
//   );
  
//   return (
//     <Modal
//       isOpen={isOpen}
//       onClose={onClose}
//       title="Manual Guest Check-in"
//     >
//       {modalContent}
//     </Modal>
//   );
// };

// export default ManualCheckInModal;

// import React, { useState, useRef, useEffect } from 'react';
// import Modal from '../../core/EditModals/Modal';
// // import Modal from '../core/EditModals/Modal';

// const ManualCheckInModal = ({ isOpen, onClose, guests }) => {
//   const [guestCode, setGuestCode] = useState('');
//   const [error, setError] = useState('');
//   const [success, setSuccess] = useState(null);
//   const [isLoading, setIsLoading] = useState(false);
//   const inputRef = useRef(null);
  
//   // Focus the input when modal opens
//   useEffect(() => {
//     if (isOpen && inputRef.current) {
//       setTimeout(() => {
//         inputRef.current.focus();
//       }, 100);
//     }
//   }, [isOpen]);
  
//   // Reset state when modal closes
//   useEffect(() => {
//     if (!isOpen) {
//       setGuestCode('');
//       setError('');
//       setSuccess(null);
//       setIsLoading(false);
//     }
//   }, [isOpen]);
  
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setError('');
    
//     if (!guestCode.trim()) {
//       setError('Please enter a guest code');
//       return;
//     }
    
//     setIsLoading(true);
    
//     // Simulate API call delay
//     setTimeout(() => {
//       const matchedGuest = guests.find(guest => guest.code === guestCode.trim());
      
//       if (matchedGuest) {
//         if (matchedGuest.status !== 'checked-in') {
//           // Update guest status
//           const updatedGuests = guests.map(guest => 
//             guest.id === matchedGuest.id 
//               ? { ...guest, status: 'checked-in' } 
//               : guest
//           );
          
//           // Show success message
//           setSuccess(matchedGuest);
          
//           // Close modal after success message
//           setTimeout(() => {
//             // Pass updated guests array to parent component
//             onClose(updatedGuests);
//           }, 2000);
//         } else {
//           setError(`${matchedGuest.name} is already checked in.`);
//           setIsLoading(false);
//         }
//       } else {
//         setError(`No guest found with code: ${guestCode}`);
//         setIsLoading(false);
//       }
//     }, 600);
//   };
  
//   // Handle the cancel button or X button click
//   const handleClose = () => {
//     // Call onClose without any arguments - don't update guests
//     onClose();
//   };
  
//   // Content to show in the modal
//   const modalContent = (
//     <>
//       {!success ? (
//         <form onSubmit={handleSubmit}>
//           <div className="mb-4">
//             <label 
//               htmlFor="guest-code" 
//               className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 text-left mb-1"
//             >
//               Guest Code
//             </label>
//             <input
//               ref={inputRef}
//               id="guest-code"
//               type="text"
//               value={guestCode}
//               onChange={(e) => setGuestCode(e.target.value)}
//               placeholder="Enter guest code (e.g. GUEST001)"
//               className="w-full p-3 bg-neutral-100 dark:bg-neutral-200 border border-neutral-300 dark:border-neutral-400 rounded-md text-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-500"
//               disabled={isLoading}
//             />
//             {error && (
//               <p className="mt-2 text-sm text-red-600">
//                 {error}
//               </p>
//             )}
//           </div>
          
//           <div className="flex space-x-3 mt-6">
//             <button
//               type="button"
//               onClick={handleClose}
//               className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
//               disabled={isLoading}
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
//               disabled={isLoading}
//             >
//               {isLoading ? (
//                 <span className="flex items-center justify-center">
//                   <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                   </svg>
//                   Checking...
//                 </span>
//               ) : (
//                 "Check In"
//               )}
//             </button>
//           </div>
//         </form>
//       ) : (
//         <div className="py-6 text-center">
//           <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100">
//             <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
//             </svg>
//           </div>
//           <h3 className="mt-4 text-lg font-medium text-gray-900">
//             Check-in Successful!
//           </h3>
//           <p className="mt-1 text-sm text-gray-500">
//             {success.name} has been checked in to {success.table}
//           </p>
//         </div>
//       )}
//     </>
//   );
  
//   return (
//     <Modal
//       isOpen={isOpen}
//       onClose={handleClose}
//       title="Manual Guest Check-in"
//     >
//       {modalContent}
//     </Modal>
//   );
// };

// export default ManualCheckInModal;

// src/components/ManualCheckInModal.js
import React, { useState, useRef, useEffect } from 'react';
import Modal from '../../core/EditModals/Modal';

const ManualCheckInModal = ({ isOpen, onClose, guests }) => {
  const [guestCode, setGuestCode] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef(null);
  
  // Focus the input when modal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => {
        inputRef.current.focus();
      }, 100);
    }
  }, [isOpen]);
  
  // Reset state when modal closes
  useEffect(() => {
    if (!isOpen) {
      setGuestCode('');
      setError('');
      setSuccess(null);
      setIsLoading(false);
    }
  }, [isOpen]);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (!guestCode.trim()) {
      setError('Please enter a guest code');
      return;
    }
    
    setIsLoading(true);
    
    // Simulate API call delay (replace with actual API call if needed)
    setTimeout(() => {
      const matchedGuest = guests.find(guest => guest.code === guestCode.trim());
      
      if (matchedGuest) {
        if (matchedGuest.status !== 'checked-in') {
          // Update guest status
          const updatedGuests = guests.map(guest => 
            guest.id === matchedGuest.id 
              ? { ...guest, status: 'checked-in' } 
              : guest
          );
          
          // Show success message
          setSuccess(matchedGuest);
          
          // Close modal after success message
          setTimeout(() => {
            // Pass updated guests array to parent component
            onClose(updatedGuests);
          }, 2000);
        } else {
          setError(`${matchedGuest.name} is already checked in.`);
          setIsLoading(false);
        }
      } else {
        setError(`No guest found with code: ${guestCode}`);
        setIsLoading(false);
      }
    }, 600);
  };
  
  // Handle the cancel button or X button click
  const handleClose = () => {
    // Call onClose without any arguments - don't update guests
    onClose();
  };
  
  // Content to show in the modal
  const modalContent = (
    <>
      {!success ? (
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label 
              htmlFor="guest-code" 
              className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 text-left mb-1"
            >
              Guest Code
            </label>
            <input
              ref={inputRef}
              id="guest-code"
              type="text"
              value={guestCode}
              onChange={(e) => setGuestCode(e.target.value)}
              placeholder="Enter guest code (e.g. GUEST001)"
              className="w-full p-3 bg-neutral-100 dark:bg-neutral-200 border border-neutral-300 dark:border-neutral-400 rounded-md text-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-500"
              disabled={isLoading}
            />
            {error && (
              <p className="mt-2 text-sm text-red-600">
                {error}
              </p>
            )}
          </div>
          
          <div className="flex space-x-3 mt-6">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              disabled={isLoading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Checking...
                </span>
              ) : (
                "Check In"
              )}
            </button>
          </div>
        </form>
      ) : (
        <div className="py-6 text-center">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100">
            <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="mt-4 text-lg font-medium text-gray-900">
            Check-in Successful!
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            {success.name} has been checked in to {success.table}
          </p>
        </div>
      )}
    </>
  );
  
  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Manual Guest Check-in"
    >
      {modalContent}
    </Modal>
  );
};

export default ManualCheckInModal;