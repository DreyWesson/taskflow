// // // src/components/core/EditModals/Modal.jsx
// // import React, { useEffect } from 'react';

// // export const Modal = ({ isOpen, onClose, title, children }) => {
// //   // Close modal when Escape key is pressed
// //   useEffect(() => {
// //     const handleEscKey = (event) => {
// //       if (event.key === 'Escape' && isOpen) {
// //         onClose();
// //       }
// //     };
    
// //     document.addEventListener('keydown', handleEscKey);
    
// //     return () => {
// //       document.removeEventListener('keydown', handleEscKey);
// //     };
// //   }, [isOpen, onClose]);
  
// //   // Don't render anything if modal is not open
// //   if (!isOpen) return null;
  
// //   // Prevent clicks in the modal from closing it
// //   const stopPropagation = (e) => {
// //     e.stopPropagation();
// //   };
  
// //   return (
// //     <div 
// //       className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
// //       onClick={onClose}
// //     >
// //       <div 
// //         className="bg-white rounded-lg w-full max-w-md shadow-xl"
// //         onClick={stopPropagation}
// //       >
// //         <div className="flex justify-between items-center border-b border-gray-200 px-6 py-4">
// //           <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
// //           <button 
// //             onClick={onClose}
// //             className="text-gray-400 hover:text-gray-600 focus:outline-none"
// //           >
// //             <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
// //               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
// //             </svg>
// //           </button>
// //         </div>
        
// //         <div className="px-6 py-4">
// //           {children}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Modal;

// // src/components/core/EditModals/Modal.jsx
// import React, { useEffect } from 'react';
// import { createPortal } from 'react-dom';

// export const Modal = ({ isOpen, onClose, title, children }) => {
//   // Close modal when Escape key is pressed
//   useEffect(() => {
//     const handleEscKey = (event) => {
//       if (event.key === 'Escape' && isOpen) {
//         onClose();
//       }
//     };
    
//     document.addEventListener('keydown', handleEscKey);
//     return () => {
//       document.removeEventListener('keydown', handleEscKey);
//     };
//   }, [isOpen, onClose]);

//   // Don't render anything if modal is not open
//   if (!isOpen) return null;

//   // Prevent clicks in the modal from closing it
//   const stopPropagation = (e) => {
//     e.stopPropagation();
//   };

//   // Create the modal content
//   const modalContent = (
//     <div
//       className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
//       onClick={onClose}
//     >
//       <div
//         className="bg-white rounded-lg w-full max-w-md shadow-xl"
//         onClick={stopPropagation}
//       >
//         <div className="flex justify-between items-center border-b border-gray-200 px-6 py-4">
//           <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
//           <button
//             onClick={onClose}
//             className="text-gray-400 hover:text-gray-600 focus:outline-none"
//           >
//             <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//             </svg>
//           </button>
//         </div>
//         <div className="px-6 py-4">{children}</div>
//       </div>
//     </div>
//   );

//   // Use React Portal to append the modal to the end of the document body
//   return createPortal(modalContent, document.body);
// };

// export default Modal;

import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

export const Modal = ({ isOpen, onClose, title, children, size = 'md' }) => {
  const modalRef = useRef(null);

  // Define size classes
  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md', 
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
    '3xl': 'max-w-3xl',
    '4xl': 'max-w-4xl',
    '5xl': 'max-w-5xl',
    full: 'max-w-full'
  };

  // Handle Escape key and body scroll locking
  useEffect(() => {
    if (!isOpen) return;
    
    // Focus the modal when it opens - helps with keyboard navigation
    if (modalRef.current) {
      modalRef.current.focus();
    }
    
    // Handle Escape key
    const handleEscKey = (event) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    
    // Lock body scroll
    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = 'hidden';
    
    document.addEventListener('keydown', handleEscKey);
    
    return () => {
      document.removeEventListener('keydown', handleEscKey);
      document.body.style.overflow = originalStyle;
    };
  }, [isOpen, onClose]);

  // Don't render anything if modal is not open
  if (!isOpen) return null;

  // Create the modal content
  const modalContent = (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
      // Prevent wheel events from propagating to the underlying page
      onWheel={e => e.stopPropagation()}
      // Prevent touch events from propagating
      onTouchMove={e => e.stopPropagation()}
    >
      <div
        ref={modalRef}
        className={`bg-white rounded-lg w-full ${sizeClasses[size]} shadow-xl overflow-hidden max-h-[90vh] flex flex-col`}
        onClick={e => e.stopPropagation()}
        // Make sure the div can receive focus for keyboard navigation
        tabIndex={-1}
      >
        {title && (
          <div className="flex justify-between items-center border-b border-gray-200 px-6 py-4 sticky top-0 bg-white z-10">
            <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}
        <div className={`${title ? "px-6 py-4" : ""} overflow-y-auto flex-grow`}>
          {children}
        </div>
      </div>
    </div>
  );

  // Use React Portal to append the modal to the end of the document body
  return createPortal(modalContent, document.body);
};

export default Modal;