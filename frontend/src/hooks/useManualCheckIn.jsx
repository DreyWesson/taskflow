// import React, { createContext, useContext, useState, useCallback } from 'react';
// import ManualCheckInModal from '../components/Dashboard/Scanner/ManualCheckInModal';
// // import ManualCheckInModal from './ManualCheckInModal';

// // Create context
// const ManualCheckInContext = createContext(null);

// // Provider component
// export const ManualCheckInProvider = ({ children }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [guests, setGuests] = useState([]);
//   const [onSuccess, setOnSuccess] = useState(null);

//   // Open the modal with provided guest data and success callback
//   const openManualCheckIn = useCallback((guestData, successCallback) => {
//     setGuests(guestData);
//     setOnSuccess(() => successCallback);
//     setIsOpen(true);
//   }, []);
  
//   // Close the modal
//   const closeManualCheckIn = useCallback((updatedGuests) => {
//     if (updatedGuests && Array.isArray(updatedGuests) && onSuccess) {
//       onSuccess(updatedGuests);
//     }
//     setIsOpen(false);
//   }, [onSuccess]);

//   // Context value
//   const contextValue = {
//     openManualCheckIn,
//   };

//   return (
//     <ManualCheckInContext.Provider value={contextValue}>
//       {children}
//       <ManualCheckInModal 
//         isOpen={isOpen} 
//         onClose={closeManualCheckIn} 
//         guests={guests} 
//       />
//     </ManualCheckInContext.Provider>
//   );
// };

// // Custom hook for using the context
// export const useManualCheckIn = () => {
//   const context = useContext(ManualCheckInContext);
  
//   if (!context) {
//     throw new Error('useManualCheckIn must be used within a ManualCheckInProvider');
//   }
  
//   return context;
// };

// src/contexts/ManualCheckInContext.js
import React, { createContext, useContext, useState, useCallback } from 'react';
import ManualCheckInModal from '../components/Dashboard/Scanner/ManualCheckInModal';


// Create context
const ManualCheckInContext = createContext(null);

// Provider component
export const ManualCheckInProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [guests, setGuests] = useState([]);
  const [onSuccess, setOnSuccess] = useState(null);

  // Open the modal with provided guest data and success callback
  const openManualCheckIn = useCallback((guestData, successCallback) => {
    setGuests(guestData);
    setOnSuccess(() => successCallback);
    setIsOpen(true);
  }, []);
  
  // Close the modal
  const closeManualCheckIn = useCallback((updatedGuests) => {
    if (updatedGuests && Array.isArray(updatedGuests) && onSuccess) {
      onSuccess(updatedGuests);
    }
    setIsOpen(false);
  }, [onSuccess]);

  // Context value
  const contextValue = {
    openManualCheckIn,
  };

  return (
    <ManualCheckInContext.Provider value={contextValue}>
      {children}
      <ManualCheckInModal
        isOpen={isOpen} 
        onClose={closeManualCheckIn} 
        guests={guests} 
      />
    </ManualCheckInContext.Provider>
  );
};

// Custom hook for using the context
export const useManualCheckIn = () => {
  const context = useContext(ManualCheckInContext);
  
  if (!context) {
    throw new Error('useManualCheckIn must be used within a ManualCheckInProvider');
  }
  
  return context;
};