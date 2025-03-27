// // import React, { useState, useEffect } from 'react';
// // import { motion, AnimatePresence } from 'framer-motion';
// // import { X, Check, Copy, Send, Mail, Phone, MessageCircle } from 'lucide-react';

// // const InviteModal = ({ isOpen, onClose, guest, onSendInvite }) => {
// //   const [contactMethod, setContactMethod] = useState(guest?.contactMethod || 'email');
// //   const [contactValue, setContactValue] = useState(guest?.contactValue || '');
// //   const [message, setMessage] = useState('');
// //   const [sending, setSending] = useState(false);
// //   const [success, setSuccess] = useState(false);

// //   // Reset state when modal opens with new guest
// //   useEffect(() => {
// //     if (isOpen && guest) {
// //       setContactMethod(guest.contactMethod || 'email');
// //       setContactValue(guest.contactValue || '');
// //       setMessage('');
// //       setSuccess(false);
// //     }
// //   }, [isOpen, guest]);

// //   const handleSendInvite = () => {
// //     setSending(true);
    
// //     // Simulate API call
// //     setTimeout(() => {
// //       onSendInvite({
// //         contactMethod,
// //         contactValue,
// //         message,
// //         guestIndex: guest.index
// //       });
// //       setSending(false);
// //       setSuccess(true);
      
// //       // Close after showing success
// //       setTimeout(() => {
// //         onClose();
// //       }, 2000);
// //     }, 1500);
// //   };

// //   const isValid = () => {
// //     if (contactMethod === 'email') {
// //       return /\S+@\S+\.\S+/.test(contactValue);
// //     } else {
// //       return contactValue.length >= 10; // Simple phone validation
// //     }
// //   };

// //   // Copy invite link to clipboard
// //   const copyInviteLink = () => {
// //     const baseUrl = window.location.origin;
// //     const link = `${baseUrl}/rsvp?guest=${encodeURIComponent(guest?.name || 'Guest')}&id=${Math.random().toString(36).substr(2, 9)}`;
    
// //     navigator.clipboard.writeText(link).then(() => {
// //       // Add a brief notification or tooltip if needed
// //     });
// //   };

// //   return (
// //     <AnimatePresence>
// //       {isOpen && (
// //         <motion.div
// //           className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50 p-4"
// //           initial={{ opacity: 0 }}
// //           animate={{ opacity: 1 }}
// //           exit={{ opacity: 0 }}
// //           onClick={onClose}
// //         >
// //           <motion.div 
// //             className="bg-white dark:bg-neutral-900 rounded-xl shadow-xl max-w-md w-full overflow-hidden"
// //             initial={{ scale: 0.9, opacity: 0 }}
// //             animate={{ scale: 1, opacity: 1 }}
// //             exit={{ scale: 0.9, opacity: 0 }}
// //             transition={{ type: "spring", damping: 25 }}
// //             onClick={e => e.stopPropagation()}
// //           >
// //             {success ? (
// //               // Success View
// //               <div className="p-6 text-center">
// //                 <motion.div
// //                   className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4"
// //                   initial={{ scale: 0 }}
// //                   animate={{ scale: 1 }}
// //                   transition={{ type: 'spring', stiffness: 200 }}
// //                 >
// //                   <Check size={32} className="text-green-600 dark:text-green-400" />
// //                 </motion.div>
// //                 <h3 className="text-xl font-semibold text-gray-800 dark:text-neutral-100 mb-2">Invitation Sent!</h3>
// //                 <p className="text-gray-600 dark:text-neutral-400">
// //                   We've sent an invite to {guest?.name || 'your guest'} via {contactMethod}.
// //                 </p>
// //               </div>
// //             ) : (
// //               <>
// //                 {/* Header */}
// //                 <div className="bg-gradient-to-r from-primary-600 to-primary-700 dark:from-primary-800 dark:to-primary-900 px-6 py-4 text-white">
// //                   <div className="flex justify-between items-center">
// //                     <h3 className="text-lg font-semibold">
// //                       Send Invite to {guest?.name || 'Guest'}
// //                     </h3>
// //                     <motion.button
// //                       onClick={onClose}
// //                       className="text-white/80 hover:text-white"
// //                       whileHover={{ scale: 1.1 }}
// //                       whileTap={{ scale: 0.9 }}
// //                     >
// //                       <X size={20} />
// //                     </motion.button>
// //                   </div>
// //                 </div>

// //                 {/* Content */}
// //                 <div className="p-6 space-y-4">
// //                   <p className="text-gray-600 dark:text-neutral-400 text-sm">
// //                     Send a personalized invitation to allow your guest to provide their own details and meal preferences.
// //                   </p>

// //                   {/* Contact Method Selection */}
// //                   <div className="space-y-2">
// //                     <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300">
// //                       How would you like to invite them?
// //                     </label>
// //                     <div className="flex gap-3">
// //                       <label className="flex-1 flex items-center gap-2 p-3 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-800 transition-colors">
// //                         <input
// //                           type="radio"
// //                           value="email"
// //                           checked={contactMethod === 'email'}
// //                           onChange={() => setContactMethod('email')}
// //                           className="h-4 w-4 text-primary-600 focus:ring-primary-500"
// //                         />
// //                         <Mail size={18} className="text-gray-500 dark:text-neutral-400" />
// //                         <span className="text-sm text-gray-700 dark:text-neutral-300">Email</span>
// //                       </label>
                      
// //                       <label className="flex-1 flex items-center gap-2 p-3 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-800 transition-colors">
// //                         <input
// //                           type="radio"
// //                           value="whatsapp"
// //                           checked={contactMethod === 'whatsapp'}
// //                           onChange={() => setContactMethod('whatsapp')}
// //                           className="h-4 w-4 text-primary-600 focus:ring-primary-500"
// //                         />
// //                         <MessageCircle size={18} className="text-gray-500 dark:text-neutral-400" />
// //                         <span className="text-sm text-gray-700 dark:text-neutral-300">WhatsApp</span>
// //                       </label>
// //                     </div>
// //                   </div>

// //                   {/* Contact Value Input */}
// //                   <div>
// //                     <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
// //                       {contactMethod === 'email' ? 'Email Address' : 'WhatsApp Number'}
// //                     </label>
// //                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:ring-2 focus-within:ring-primary-500 dark:focus-within:ring-primary-500 focus-within:border-transparent transition-all">
// //                       {contactMethod === 'email' ? (
// //                         <Mail size={18} className="text-gray-400 dark:text-neutral-500 mr-2" />
// //                       ) : (
// //                         <Phone size={18} className="text-gray-400 dark:text-neutral-500 mr-2" />
// //                       )}
// //                       <input
// //                         type={contactMethod === 'email' ? 'email' : 'tel'}
// //                         value={contactValue}
// //                         onChange={(e) => setContactValue(e.target.value)}
// //                         placeholder={contactMethod === 'email' ? 'Enter email address' : 'Enter WhatsApp number with country code'}
// //                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
// //                       />
// //                     </div>
// //                   </div>

// //                   {/* Personalized Message */}
// //                   <div>
// //                     <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
// //                       Add a Personal Message (Optional)
// //                     </label>
// //                     <textarea
// //                       value={message}
// //                       onChange={(e) => setMessage(e.target.value)}
// //                       placeholder="Add a personal note to your invitation"
// //                       className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-500 focus:border-transparent bg-transparent text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500 resize-none h-24"
// //                     />
// //                   </div>
// //                 </div>

// //                 {/* Footer Actions */}
// //                 <div className="px-6 py-4 bg-gray-50 dark:bg-neutral-800 flex flex-col space-y-3">
// //                   <div className="flex items-center justify-between mb-2">
// //                     <button
// //                       onClick={copyInviteLink}
// //                       className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300 flex items-center gap-1 transition-colors"
// //                     >
// //                       <Copy size={14} />
// //                       <span>Copy invite link instead</span>
// //                     </button>
                    
// //                     <motion.button
// //                       onClick={handleSendInvite}
// //                       className={`px-4 py-2 rounded-md text-white ${
// //                         isValid() 
// //                           ? 'bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700' 
// //                           : 'bg-gray-400 dark:bg-neutral-600 cursor-not-allowed'
// //                       } flex items-center gap-2 transition-colors`}
// //                       whileHover={isValid() ? { scale: 1.03 } : {}}
// //                       whileTap={isValid() ? { scale: 0.97 } : {}}
// //                       disabled={!isValid() || sending}
// //                     >
// //                       {sending ? (
// //                         <>
// //                           <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
// //                             <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
// //                             <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
// //                           </svg>
// //                           <span>Sending...</span>
// //                         </>
// //                       ) : (
// //                         <>
// //                           <Send size={16} />
// //                           <span>Send Invitation</span>
// //                         </>
// //                       )}
// //                     </motion.button>
// //                   </div>
// //                 </div>
// //               </>
// //             )}
// //           </motion.div>
// //         </motion.div>
// //       )}
// //     </AnimatePresence>
// //   );
// // };

// // export default InviteModal;
// import React, { useState, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { X, Check, Copy, Send, Mail, Phone, MessageCircle, ArrowRight } from 'lucide-react';

// const InviteModal = ({ isOpen, onClose, guest, onSendInvite, onMoveToNextGuest }) => {
//   const [contactMethod, setContactMethod] = useState(guest?.contactMethod || 'email');
//   const [contactValue, setContactValue] = useState(guest?.contactValue || '');
//   const [message, setMessage] = useState('');
//   const [sending, setSending] = useState(false);
//   const [success, setSuccess] = useState(false);

//   // Reset state when modal opens with new guest
//   useEffect(() => {
//     if (isOpen && guest) {
//       setContactMethod(guest.contactMethod || 'email');
//       setContactValue(guest.contactValue || '');
//       setMessage('');
//       setSuccess(false);
//     }
//   }, [isOpen, guest]);

//   const handleSendInvite = () => {
//     setSending(true);
    
//     // Simulate API call
//     setTimeout(() => {
//       onSendInvite({
//         contactMethod,
//         contactValue,
//         message,
//         guestIndex: guest.index
//       });
//       setSending(false);
//       setSuccess(true);
      
//       // Close after showing success
//       setTimeout(() => {
//         onClose();
//       }, 2000);
//     }, 1500);
//   };

//   // Handle next guest after sending
//   const handleNextGuest = () => {
//     // First send the invite
//     onSendInvite({
//       contactMethod,
//       contactValue,
//       message,
//       guestIndex: guest.index
//     });
    
//     // Close the modal
//     onClose();
    
//     // Then move to the next guest
//     if (onMoveToNextGuest) {
//       onMoveToNextGuest(guest.index, 'invite');
//     }
//   };

//   const isValid = () => {
//     if (contactMethod === 'email') {
//       return /\S+@\S+\.\S+/.test(contactValue);
//     } else {
//       return contactValue.length >= 10; // Simple phone validation
//     }
//   };

//   // Copy invite link to clipboard
//   const copyInviteLink = () => {
//     const baseUrl = window.location.origin;
//     const link = `${baseUrl}/rsvp?guest=${encodeURIComponent(guest?.name || 'Guest')}&id=${Math.random().toString(36).substr(2, 9)}`;
    
//     navigator.clipboard.writeText(link).then(() => {
//       // Show success notification
//       setSuccess(true);
//       setTimeout(() => {
//         setSuccess(false);
//       }, 2000);
//     });
//   };

//   return (
//     <AnimatePresence>
//       {isOpen && (
//         <motion.div
//           className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50 p-4"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           onClick={onClose}
//         >
//           <motion.div 
//             className="bg-white dark:bg-neutral-900 rounded-xl shadow-xl max-w-md w-full overflow-hidden"
//             initial={{ scale: 0.9, opacity: 0 }}
//             animate={{ scale: 1, opacity: 1 }}
//             exit={{ scale: 0.9, opacity: 0 }}
//             transition={{ type: "spring", damping: 25 }}
//             onClick={e => e.stopPropagation()}
//           >
//             {success ? (
//               // Success View
//               <div className="p-6 text-center">
//                 <motion.div
//                   className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4"
//                   initial={{ scale: 0 }}
//                   animate={{ scale: 1 }}
//                   transition={{ type: 'spring', stiffness: 200 }}
//                 >
//                   <Check size={32} className="text-green-600 dark:text-green-400" />
//                 </motion.div>
//                 <h3 className="text-xl font-semibold text-gray-800 dark:text-neutral-100 mb-2">Invitation Sent!</h3>
//                 <p className="text-gray-600 dark:text-neutral-400">
//                   We've sent an invite to {guest?.name || 'your guest'} via {contactMethod}.
//                 </p>
//               </div>
//             ) : (
//               <>
//                 {/* Header */}
//                 <div className="bg-gradient-to-r from-primary-600 to-primary-700 dark:from-primary-800 dark:to-primary-900 px-6 py-4 text-white">
//                   <div className="flex justify-between items-center">
//                     <h3 className="text-lg font-semibold">
//                       Send Invite to {guest?.name || 'Guest'}
//                     </h3>
//                     <motion.button
//                       onClick={onClose}
//                       className="text-white/80 hover:text-white"
//                       whileHover={{ scale: 1.1 }}
//                       whileTap={{ scale: 0.9 }}
//                     >
//                       <X size={20} />
//                     </motion.button>
//                   </div>
//                 </div>

//                 {/* Content */}
//                 <div className="p-6 space-y-4">
//                   <p className="text-gray-600 dark:text-neutral-400 text-sm">
//                     Send a personalized invitation to allow your guest to provide their own details and meal preferences.
//                   </p>

//                   {/* Contact Method Selection */}
//                   <div className="space-y-2">
//                     <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300">
//                       How would you like to invite them?
//                     </label>
//                     <div className="flex gap-3">
//                       <label className="flex-1 flex items-center gap-2 p-3 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-800 transition-colors">
//                         <input
//                           type="radio"
//                           value="email"
//                           checked={contactMethod === 'email'}
//                           onChange={() => setContactMethod('email')}
//                           className="h-4 w-4 text-primary-600 focus:ring-primary-500"
//                         />
//                         <Mail size={18} className="text-gray-500 dark:text-neutral-400" />
//                         <span className="text-sm text-gray-700 dark:text-neutral-300">Email</span>
//                       </label>
                      
//                       <label className="flex-1 flex items-center gap-2 p-3 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-800 transition-colors">
//                         <input
//                           type="radio"
//                           value="whatsapp"
//                           checked={contactMethod === 'whatsapp'}
//                           onChange={() => setContactMethod('whatsapp')}
//                           className="h-4 w-4 text-primary-600 focus:ring-primary-500"
//                         />
//                         <MessageCircle size={18} className="text-gray-500 dark:text-neutral-400" />
//                         <span className="text-sm text-gray-700 dark:text-neutral-300">WhatsApp</span>
//                       </label>
//                     </div>
//                   </div>

//                   {/* Contact Value Input */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
//                       {contactMethod === 'email' ? 'Email Address' : 'WhatsApp Number'}
//                     </label>
//                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:ring-2 focus-within:ring-primary-500 dark:focus-within:ring-primary-500 focus-within:border-transparent transition-all">
//                       {contactMethod === 'email' ? (
//                         <Mail size={18} className="text-gray-400 dark:text-neutral-500 mr-2" />
//                       ) : (
//                         <Phone size={18} className="text-gray-400 dark:text-neutral-500 mr-2" />
//                       )}
//                       <input
//                         type={contactMethod === 'email' ? 'email' : 'tel'}
//                         value={contactValue}
//                         onChange={(e) => setContactValue(e.target.value)}
//                         placeholder={contactMethod === 'email' ? 'Enter email address' : 'Enter WhatsApp number with country code'}
//                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
//                       />
//                     </div>
//                   </div>

//                   {/* Personalized Message */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
//                       Add a Personal Message (Optional)
//                     </label>
//                     <textarea
//                       value={message}
//                       onChange={(e) => setMessage(e.target.value)}
//                       placeholder="Add a personal note to your invitation"
//                       className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-500 focus:border-transparent bg-transparent text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500 resize-none h-24"
//                     />
//                   </div>
//                 </div>

//                 {/* Footer Actions */}
//                 <div className="px-6 py-4 bg-gray-50 dark:bg-neutral-800">
//                   <div className="flex items-center justify-between">
//                     <button
//                       type="button"
//                       onClick={copyInviteLink}
//                       className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300 flex items-center gap-1 transition-colors"
//                     >
//                       <Copy size={14} />
//                       <span>Copy invite link instead</span>
//                     </button>
                    
//                     <div className="flex space-x-2">
//                       <motion.button
//                         type="button"
//                         onClick={handleSendInvite}
//                         className={`px-4 py-2 rounded-md text-white ${
//                           isValid() 
//                             ? 'bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700' 
//                             : 'bg-gray-400 dark:bg-neutral-600 cursor-not-allowed'
//                         } flex items-center gap-2 transition-colors`}
//                         whileHover={isValid() ? { scale: 1.03 } : {}}
//                         whileTap={isValid() ? { scale: 0.97 } : {}}
//                         disabled={!isValid() || sending}
//                       >
//                         {sending ? (
//                           <>
//                             <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                               <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                               <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                             </svg>
//                             <span>Sending...</span>
//                           </>
//                         ) : (
//                           <>
//                             <Send size={16} />
//                             <span>Send Invitation</span>
//                           </>
//                         )}
//                       </motion.button>
                      
//                       {onMoveToNextGuest && (
//                         <motion.button
//                           type="button"
//                           onClick={handleNextGuest}
//                           className={`px-4 py-2 rounded-md text-white ${
//                             isValid() 
//                               ? 'bg-primary-700 hover:bg-primary-800 dark:bg-primary-700 dark:hover:bg-primary-800' 
//                               : 'bg-gray-400 dark:bg-neutral-600 cursor-not-allowed'
//                           } flex items-center gap-2 transition-colors`}
//                           whileHover={isValid() ? { scale: 1.03 } : {}}
//                           whileTap={isValid() ? { scale: 0.97 } : {}}
//                           disabled={!isValid() || sending}
//                         >
//                           <span>Next Guest</span>
//                           <ArrowRight size={16} />
//                         </motion.button>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               </>
//             )}
//           </motion.div>
//         </motion.div>
//       )}
//     </AnimatePresence>
//   );
// };

// export default InviteModal;
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Copy, Send, Mail, Phone, MessageCircle, ArrowRight } from 'lucide-react';

const InviteModal = ({ isOpen, onClose, guest, onSendInvite, onMoveToNextGuest }) => {
  const [contactMethod, setContactMethod] = useState(guest?.contactMethod || 'email');
  const [contactValue, setContactValue] = useState(guest?.contactValue || '');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);

  // Reset state when modal opens with new guest
  useEffect(() => {
    if (isOpen && guest) {
      setContactMethod(guest.contactMethod || 'email');
      setContactValue(guest.contactValue || '');
      setMessage('');
      setSuccess(false);
    }
  }, [isOpen, guest]);

  const handleSendInvite = () => {
    setSending(true);
    
    // Simulate API call
    setTimeout(() => {
      onSendInvite({
        contactMethod,
        contactValue,
        message,
        guestIndex: guest.index
      });
      setSending(false);
      setSuccess(true);
      
      // Close after showing success
      setTimeout(() => {
        onClose();
      }, 2000);
    }, 1500);
  };

  // Handle next guest after sending
  const handleNextGuest = () => {
    // First send the invite
    onSendInvite({
      contactMethod,
      contactValue,
      message,
      guestIndex: guest.index
    });
    
    // Close the modal immediately
    onClose();
    
    // Give a small delay to ensure the modal is fully closed
    setTimeout(() => {
      // Then move to the next guest
      if (onMoveToNextGuest) {
        onMoveToNextGuest(guest.index, 'invite');
      }
    }, 100);
  };

  const isValid = () => {
    if (contactMethod === 'email') {
      return /\S+@\S+\.\S+/.test(contactValue);
    } else {
      return contactValue.length >= 10; // Simple phone validation
    }
  };

  // Copy invite link to clipboard
  const copyInviteLink = () => {
    const baseUrl = window.location.origin;
    const link = `${baseUrl}/rsvp?guest=${encodeURIComponent(guest?.name || 'Guest')}&id=${Math.random().toString(36).substr(2, 9)}`;
    
    navigator.clipboard.writeText(link).then(() => {
      // Show success notification
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
      }, 2000);
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div 
            className="bg-white dark:bg-neutral-900 rounded-xl shadow-xl max-w-md w-full overflow-hidden"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 25 }}
            onClick={e => e.stopPropagation()}
          >
            {success ? (
              // Success View
              <div className="p-6 text-center">
                <motion.div
                  className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                >
                  <Check size={32} className="text-green-600 dark:text-green-400" />
                </motion.div>
                <h3 className="text-xl font-semibold text-gray-800 dark:text-neutral-100 mb-2">Invitation Sent!</h3>
                <p className="text-gray-600 dark:text-neutral-400">
                  We've sent an invite to {guest?.name || 'your guest'} via {contactMethod}.
                </p>
              </div>
            ) : (
              <>
                {/* Header */}
                <div className="bg-gradient-to-r from-primary-600 to-primary-700 dark:from-primary-800 dark:to-primary-900 px-6 py-4 text-white">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold">
                      Send Invite to {guest?.name || 'Guest'}
                    </h3>
                    <motion.button
                      onClick={onClose}
                      className="text-white/80 hover:text-white"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <X size={20} />
                    </motion.button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <p className="text-gray-600 dark:text-neutral-400 text-sm">
                    Send a personalized invitation to allow your guest to provide their own details and meal preferences.
                  </p>

                  {/* Contact Method Selection */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300">
                      How would you like to invite them?
                    </label>
                    <div className="flex gap-3">
                      <label className="flex-1 flex items-center gap-2 p-3 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-800 transition-colors">
                        <input
                          type="radio"
                          value="email"
                          checked={contactMethod === 'email'}
                          onChange={() => setContactMethod('email')}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500"
                        />
                        <Mail size={18} className="text-gray-500 dark:text-neutral-400" />
                        <span className="text-sm text-gray-700 dark:text-neutral-300">Email</span>
                      </label>
                      
                      <label className="flex-1 flex items-center gap-2 p-3 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-800 transition-colors">
                        <input
                          type="radio"
                          value="whatsapp"
                          checked={contactMethod === 'whatsapp'}
                          onChange={() => setContactMethod('whatsapp')}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500"
                        />
                        <MessageCircle size={18} className="text-gray-500 dark:text-neutral-400" />
                        <span className="text-sm text-gray-700 dark:text-neutral-300">WhatsApp</span>
                      </label>
                    </div>
                  </div>

                  {/* Contact Value Input */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
                      {contactMethod === 'email' ? 'Email Address' : 'WhatsApp Number'}
                    </label>
                    <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:ring-2 focus-within:ring-primary-500 dark:focus-within:ring-primary-500 focus-within:border-transparent transition-all">
                      {contactMethod === 'email' ? (
                        <Mail size={18} className="text-gray-400 dark:text-neutral-500 mr-2" />
                      ) : (
                        <Phone size={18} className="text-gray-400 dark:text-neutral-500 mr-2" />
                      )}
                      <input
                        type={contactMethod === 'email' ? 'email' : 'tel'}
                        value={contactValue}
                        onChange={(e) => setContactValue(e.target.value)}
                        placeholder={contactMethod === 'email' ? 'Enter email address' : 'Enter WhatsApp number with country code'}
                        className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
                      />
                    </div>
                  </div>

                  {/* Personalized Message */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
                      Add a Personal Message (Optional)
                    </label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Add a personal note to your invitation"
                      className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-500 focus:border-transparent bg-transparent text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500 resize-none h-24"
                    />
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="px-6 py-4 bg-gray-50 dark:bg-neutral-800">
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={copyInviteLink}
                      className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300 flex items-center gap-1 transition-colors"
                    >
                      <Copy size={14} />
                      <span>Copy invite link instead</span>
                    </button>
                    
                    <div className="flex space-x-2">
                      <motion.button
                        type="button"
                        onClick={handleSendInvite}
                        className={`px-4 py-2 rounded-md text-white ${
                          isValid() 
                            ? 'bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700' 
                            : 'bg-gray-400 dark:bg-neutral-600 cursor-not-allowed'
                        } flex items-center gap-2 transition-colors`}
                        whileHover={isValid() ? { scale: 1.03 } : {}}
                        whileTap={isValid() ? { scale: 0.97 } : {}}
                        disabled={!isValid() || sending}
                      >
                        {sending ? (
                          <>
                            <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <Send size={16} />
                            <span>Send Invitation</span>
                          </>
                        )}
                      </motion.button>
                      
                      {onMoveToNextGuest && (
                        <motion.button
                          type="button"
                          onClick={handleNextGuest}
                          className={`px-4 py-2 rounded-md text-white ${
                            isValid() 
                              ? 'bg-primary-700 hover:bg-primary-800 dark:bg-primary-700 dark:hover:bg-primary-800' 
                              : 'bg-gray-400 dark:bg-neutral-600 cursor-not-allowed'
                          } flex items-center gap-2 transition-colors`}
                          whileHover={isValid() ? { scale: 1.03 } : {}}
                          whileTap={isValid() ? { scale: 0.97 } : {}}
                          disabled={!isValid() || sending}
                        >
                          <span>Next Guest</span>
                          <ArrowRight size={16} />
                        </motion.button>
                      )}
                    </div>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default InviteModal;