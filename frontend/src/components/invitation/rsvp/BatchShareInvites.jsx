// import React, { useState, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { 
//   X, Copy, Check, Share2, Mail, MessageCircle, Smartphone, 
//   Facebook, Twitter, Users, UserCheck, UserPlus, Link
// } from 'lucide-react';

// const BatchShareInvites = ({ isOpen, onClose, guests }) => {
//   const [activeTab, setActiveTab] = useState('copy');
//   const [selectedGuests, setSelectedGuests] = useState([]);
//   const [linkCopied, setLinkCopied] = useState(false);
//   const [message, setMessage] = useState('');
//   const [customMessage, setCustomMessage] = useState(
//     "You're invited to our wedding! Please RSVP using the link below."
//   );
//   const [sharePlatform, setSharePlatform] = useState(null);
  
//   // Reset selections when modal opens
//   useEffect(() => {
//     if (isOpen) {
//       // Default to selecting all guests
//       setSelectedGuests(guests.map((guest, index) => ({ ...guest, index })));
//       setLinkCopied(false);
//       setSharePlatform(null);
//     }
//   }, [isOpen, guests]);

//   // Generate batch invite message with links
//   const generateInviteMessage = () => {
//     const baseUrl = window.location.origin;
//     let messageText = customMessage + "\n\n";
    
//     selectedGuests.forEach(guest => {
//       const guestId = Math.random().toString(36).substring(2, 15);
//       const guestName = encodeURIComponent(guest.name || 'Guest');
//       const link = `${baseUrl}/rsvp?guest=${guestName}&id=${guestId}`;
      
//       messageText += `${guest.name}: ${link}\n`;
//     });
    
//     return messageText;
//   };
  
//   // Generate a single group link (alternative approach)
//   const generateGroupLink = () => {
//     const baseUrl = window.location.origin;
//     const guestIds = selectedGuests.map(guest => guest.id || Math.random().toString(36).substring(2, 15));
//     const guestNames = selectedGuests.map(guest => encodeURIComponent(guest.name || 'Guest'));
    
//     // In a real implementation, you'd create a proper group invitation with a unique ID
//     // Here we're just creating a demo URL with guest names encoded
//     return `${baseUrl}/rsvp-group?guests=${guestNames.join(',')}&ids=${guestIds.join(',')}`;
//   };
  
//   // Toggle guest selection
//   const toggleGuestSelection = (guest) => {
//     if (isGuestSelected(guest)) {
//       setSelectedGuests(selectedGuests.filter(g => g.id !== guest.id));
//     } else {
//       setSelectedGuests([...selectedGuests, guest]);
//     }
//   };
  
//   // Check if guest is selected
//   const isGuestSelected = (guest) => {
//     return selectedGuests.some(g => g.id === guest.id);
//   };
  
//   // Select all guests
//   const selectAllGuests = () => {
//     setSelectedGuests(guests.map((guest, index) => ({ ...guest, index })));
//   };
  
//   // Deselect all guests
//   const deselectAllGuests = () => {
//     setSelectedGuests([]);
//   };
  
//   // Copy invite message to clipboard
//   const copyInviteToClipboard = () => {
//     const textToCopy = activeTab === 'individual' 
//       ? generateInviteMessage() 
//       : generateGroupLink();
    
//     navigator.clipboard.writeText(textToCopy).then(() => {
//       setLinkCopied(true);
//       setTimeout(() => setLinkCopied(false), 3000);
//     });
//   };
  
//   // Share to platform (this would be expanded in a production app)
//   const shareToNativePlatform = () => {
//     if (navigator.share) {
//       navigator.share({
//         title: "Wedding Invitation",
//         text: activeTab === 'individual' ? generateInviteMessage() : customMessage,
//         url: activeTab === 'group' ? generateGroupLink() : undefined
//       })
//       .catch(error => console.log('Error sharing', error));
//     }
//   };
  
//   // Simulate sharing to a specific platform
//   const shareToSpecificPlatform = (platform) => {
//     setSharePlatform(platform);
    
//     // In a real app, you would implement actual sharing to these platforms
//     // For example, using their respective APIs or deep links
    
//     setTimeout(() => {
//       setSharePlatform(null);
//     }, 2000);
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
//             className="bg-white dark:bg-neutral-900 rounded-xl shadow-xl max-w-3xl w-full"
//             initial={{ scale: 0.9, opacity: 0 }}
//             animate={{ scale: 1, opacity: 1 }}
//             exit={{ scale: 0.9, opacity: 0 }}
//             transition={{ type: "spring", damping: 25 }}
//             onClick={e => e.stopPropagation()}
//           >
//             {/* Header */}
//             <div className="bg-gradient-to-r from-primary-600 to-primary-700 dark:from-primary-800 dark:to-primary-900 px-6 py-4 text-white rounded-t-xl">
//               <div className="flex justify-between items-center">
//                 <h3 className="text-lg font-semibold flex items-center gap-2">
//                   <Users size={20} />
//                   <span>Batch Share Invitations</span>
//                 </h3>
//                 <motion.button
//                   onClick={onClose}
//                   className="text-white/80 hover:text-white"
//                   whileHover={{ scale: 1.1 }}
//                   whileTap={{ scale: 0.9 }}
//                 >
//                   <X size={20} />
//                 </motion.button>
//               </div>
//             </div>
            
//             <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
//               {/* Guest Selection (Left Side) */}
//               <div className="lg:col-span-1 space-y-4">
//                 <div className="flex justify-between items-center mb-2">
//                   <h4 className="font-medium text-gray-800 dark:text-neutral-200">Select Guests</h4>
//                   <div className="flex gap-2">
//                     <button 
//                       onClick={selectAllGuests}
//                       className="text-xs px-2 py-1 rounded bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 hover:bg-primary-100 dark:hover:bg-primary-900/40"
//                     >
//                       Select All
//                     </button>
//                     <button 
//                       onClick={deselectAllGuests}
//                       className="text-xs px-2 py-1 rounded bg-gray-50 dark:bg-neutral-800 text-gray-700 dark:text-neutral-300 hover:bg-gray-100 dark:hover:bg-neutral-700"
//                     >
//                       Clear
//                     </button>
//                   </div>
//                 </div>
                
//                 <div className="overflow-y-auto max-h-80 pr-2 space-y-2">
//                   {guests.length === 0 ? (
//                     <div className="text-center py-4 text-gray-500 dark:text-neutral-400">
//                       No guests added yet.
//                     </div>
//                   ) : (
//                     guests.map((guest, index) => (
//                       <motion.div 
//                         key={guest.id || index}
//                         className={`flex items-center justify-between p-3 rounded-md border cursor-pointer ${
//                           isGuestSelected(guest) 
//                             ? 'border-primary-300 dark:border-primary-700 bg-primary-50 dark:bg-primary-900/20' 
//                             : 'border-gray-200 dark:border-neutral-700 hover:bg-gray-50 dark:hover:bg-neutral-800'
//                         }`}
//                         onClick={() => toggleGuestSelection({...guest, index})}
//                         whileHover={{ scale: 1.01 }}
//                         whileTap={{ scale: 0.99 }}
//                       >
//                         <div className="flex items-center gap-3">
//                           <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
//                             isGuestSelected(guest) 
//                               ? 'bg-primary-500 text-white' 
//                               : 'bg-gray-200 dark:bg-neutral-700'
//                           }`}>
//                             {isGuestSelected(guest) && <Check size={12} />}
//                           </div>
//                           <div>
//                             <div className="font-medium text-sm text-gray-800 dark:text-neutral-200">
//                               {guest.name || `Guest ${index + 1}`}
//                             </div>
//                             <div className="text-xs text-gray-500 dark:text-neutral-400">
//                               {guest.relationship || "No relationship set"}
//                             </div>
//                           </div>
//                         </div>
//                       </motion.div>
//                     ))
//                   )}
//                 </div>
                
//                 <div className="pt-2 text-center text-sm text-gray-500 dark:text-neutral-400">
//                   {selectedGuests.length} of {guests.length} guests selected
//                 </div>
//               </div>
              
//               {/* Sharing Options (Right Side) */}
//               <div className="lg:col-span-2 space-y-4">
//                 <div className="border-b border-gray-200 dark:border-neutral-700">
//                   <div className="flex gap-4">
//                     <button 
//                       className={`py-2 px-4 border-b-2 font-medium text-sm ${
//                         activeTab === 'group' 
//                           ? 'border-primary-500 text-primary-600 dark:text-primary-400' 
//                           : 'border-transparent text-gray-500 dark:text-neutral-400 hover:text-gray-700 dark:hover:text-neutral-300'
//                       }`}
//                       onClick={() => setActiveTab('group')}
//                     >
//                       Group Link
//                     </button>
//                     <button 
//                       className={`py-2 px-4 border-b-2 font-medium text-sm ${
//                         activeTab === 'individual' 
//                           ? 'border-primary-500 text-primary-600 dark:text-primary-400' 
//                           : 'border-transparent text-gray-500 dark:text-neutral-400 hover:text-gray-700 dark:hover:text-neutral-300'
//                       }`}
//                       onClick={() => setActiveTab('individual')}
//                     >
//                       Individual Links
//                     </button>
//                     <button 
//                       className={`py-2 px-4 border-b-2 font-medium text-sm ${
//                         activeTab === 'platforms' 
//                           ? 'border-primary-500 text-primary-600 dark:text-primary-400' 
//                           : 'border-transparent text-gray-500 dark:text-neutral-400 hover:text-gray-700 dark:hover:text-neutral-300'
//                       }`}
//                       onClick={() => setActiveTab('platforms')}
//                     >
//                       Platforms
//                     </button>
//                   </div>
//                 </div>
                
//                 <div className="space-y-4">
//                   {/* Personalize message */}
//                   <div>
//                     <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-neutral-300">
//                       Add a personalized message
//                     </label>
//                     <textarea
//                       value={customMessage}
//                       onChange={(e) => setCustomMessage(e.target.value)}
//                       className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500 resize-none h-20"
//                       placeholder="Enter a personalized message for your guests..."
//                     />
//                   </div>
                  
//                   {activeTab === 'group' && (
//                     <div className="space-y-4">
//                       <p className="text-sm text-gray-600 dark:text-neutral-400">
//                         Share a single link that works for all selected guests. This is the simplest option.
//                       </p>
                      
//                       <div className="flex items-center space-x-2">
//                         <div className="flex-1 bg-gray-50 dark:bg-neutral-800 p-2 rounded-md border border-gray-200 dark:border-neutral-700 text-sm text-gray-700 dark:text-neutral-300 overflow-hidden whitespace-nowrap text-ellipsis">
//                           {generateGroupLink()}
//                         </div>
//                         <motion.button
//                           onClick={copyInviteToClipboard}
//                           className="p-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 rounded-md hover:bg-primary-200 dark:hover:bg-primary-900/50 transition-colors"
//                           whileHover={{ scale: 1.05 }}
//                           whileTap={{ scale: 0.95 }}
//                           disabled={linkCopied}
//                         >
//                           {linkCopied ? <Check size={20} className="text-green-500" /> : <Copy size={20} />}
//                         </motion.button>
//                       </div>
//                     </div>
//                   )}
                  
//                   {activeTab === 'individual' && (
//                     <div className="space-y-4">
//                       <p className="text-sm text-gray-600 dark:text-neutral-400">
//                         Generate individual links for each selected guest. This allows personalized tracking.
//                       </p>
                      
//                       <div className="bg-gray-50 dark:bg-neutral-800 p-3 rounded-md border border-gray-200 dark:border-neutral-700 text-sm text-gray-700 dark:text-neutral-300 max-h-40 overflow-y-auto">
//                         <pre className="whitespace-pre-wrap font-mono text-xs">
//                           {generateInviteMessage()}
//                         </pre>
//                       </div>
                      
//                       <motion.button
//                         onClick={copyInviteToClipboard}
//                         className="w-full py-2 px-4 flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white rounded-md transition-colors"
//                         whileHover={{ scale: 1.02 }}
//                         whileTap={{ scale: 0.98 }}
//                       >
//                         {linkCopied ? <Check size={18} /> : <Copy size={18} />}
//                         <span>{linkCopied ? 'Copied to clipboard!' : 'Copy all invitations'}</span>
//                       </motion.button>
//                     </div>
//                   )}
                  
//                   {activeTab === 'platforms' && (
//                     <div className="space-y-4">
//                       <p className="text-sm text-gray-600 dark:text-neutral-400">
//                         Share your invitation directly to these platforms:
//                       </p>
                      
//                       <div className="grid grid-cols-3 gap-3">
//                         <motion.button
//                           onClick={() => shareToSpecificPlatform('email')}
//                           className="flex flex-col items-center justify-center p-4 rounded-md bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 hover:bg-gray-100 dark:hover:bg-neutral-700 transition-colors"
//                           whileHover={{ scale: 1.03 }}
//                           whileTap={{ scale: 0.97 }}
//                         >
//                           <Mail size={24} className="text-gray-700 dark:text-neutral-300 mb-2" />
//                           <span className="text-sm font-medium text-gray-700 dark:text-neutral-300">Email</span>
//                         </motion.button>
                        
//                         <motion.button
//                           onClick={() => shareToSpecificPlatform('whatsapp')}
//                           className="flex flex-col items-center justify-center p-4 rounded-md bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 hover:bg-gray-100 dark:hover:bg-neutral-700 transition-colors"
//                           whileHover={{ scale: 1.03 }}
//                           whileTap={{ scale: 0.97 }}
//                         >
//                           <MessageCircle size={24} className="text-gray-700 dark:text-neutral-300 mb-2" />
//                           <span className="text-sm font-medium text-gray-700 dark:text-neutral-300">WhatsApp</span>
//                         </motion.button>
                        
//                         <motion.button
//                           onClick={() => shareToSpecificPlatform('sms')}
//                           className="flex flex-col items-center justify-center p-4 rounded-md bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 hover:bg-gray-100 dark:hover:bg-neutral-700 transition-colors"
//                           whileHover={{ scale: 1.03 }}
//                           whileTap={{ scale: 0.97 }}
//                         >
//                           <Smartphone size={24} className="text-gray-700 dark:text-neutral-300 mb-2" />
//                           <span className="text-sm font-medium text-gray-700 dark:text-neutral-300">SMS</span>
//                         </motion.button>
                        
//                         <motion.button
//                           onClick={() => shareToSpecificPlatform('facebook')}
//                           className="flex flex-col items-center justify-center p-4 rounded-md bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 hover:bg-gray-100 dark:hover:bg-neutral-700 transition-colors"
//                           whileHover={{ scale: 1.03 }}
//                           whileTap={{ scale: 0.97 }}
//                         >
//                           <Facebook size={24} className="text-gray-700 dark:text-neutral-300 mb-2" />
//                           <span className="text-sm font-medium text-gray-700 dark:text-neutral-300">Facebook</span>
//                         </motion.button>
                        
//                         <motion.button
//                           onClick={() => shareToSpecificPlatform('twitter')}
//                           className="flex flex-col items-center justify-center p-4 rounded-md bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 hover:bg-gray-100 dark:hover:bg-neutral-700 transition-colors"
//                           whileHover={{ scale: 1.03 }}
//                           whileTap={{ scale: 0.97 }}
//                         >
//                           <Twitter size={24} className="text-gray-700 dark:text-neutral-300 mb-2" />
//                           <span className="text-sm font-medium text-gray-700 dark:text-neutral-300">Twitter</span>
//                         </motion.button>
                        
//                         {navigator.share && (
//                           <motion.button
//                             onClick={shareToNativePlatform}
//                             className="flex flex-col items-center justify-center p-4 rounded-md bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 hover:bg-gray-100 dark:hover:bg-neutral-700 transition-colors"
//                             whileHover={{ scale: 1.03 }}
//                             whileTap={{ scale: 0.97 }}
//                           >
//                             <Share2 size={24} className="text-gray-700 dark:text-neutral-300 mb-2" />
//                             <span className="text-sm font-medium text-gray-700 dark:text-neutral-300">Share</span>
//                           </motion.button>
//                         )}
//                       </div>
//                     </div>
//                   )}
                  
//                   <AnimatePresence>
//                     {linkCopied && (
//                       <motion.div 
//                         className="text-center text-sm text-green-600 dark:text-green-500"
//                         initial={{ opacity: 0, y: -10 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         exit={{ opacity: 0 }}
//                       >
//                         Successfully copied to clipboard!
//                       </motion.div>
//                     )}
                    
//                     {sharePlatform && (
//                       <motion.div 
//                         className="mt-4 py-2 px-4 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-md text-center"
//                         initial={{ opacity: 0, y: 10 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         exit={{ opacity: 0 }}
//                       >
//                         Opening {sharePlatform} to share invitations...
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </div>
//               </div>
//             </div>
            
//             {/* Footer */}
//             <div className="px-6 py-4 bg-gray-50 dark:bg-neutral-800 border-t border-gray-200 dark:border-neutral-700 flex justify-between rounded-b-xl">
//               <div className="text-sm text-gray-500 dark:text-neutral-400">
//                 {selectedGuests.length} guests selected
//               </div>
//               <motion.button
//                 onClick={onClose}
//                 className="px-4 py-2 bg-white dark:bg-neutral-900 text-primary-700 dark:text-primary-400 border border-primary-200 dark:border-primary-700 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
//                 whileHover={{ scale: 1.02 }}
//                 whileTap={{ scale: 0.98 }}
//               >
//                 Done
//               </motion.button>
//             </div>
//           </motion.div>
//         </motion.div>
//       )}
//     </AnimatePresence>
//   );
// };

// export default BatchShareInvites;

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, Copy, Check, Users, Mail, MessageCircle, Send
} from 'lucide-react';

const BatchShareInvites = ({ isOpen, onClose, guests, onSendInvites }) => {
  const [selectedGuests, setSelectedGuests] = useState([]);
  const [message, setMessage] = useState(
    "You're invited to our wedding! Please RSVP using the link below."
  );
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  
  // Reset selections when modal opens
  useEffect(() => {
    if (isOpen) {
      // Default to selecting all guests
      setSelectedGuests(guests.map((guest, index) => ({ ...guest, index })));
      setSending(false);
      setSent(false);
      setLinkCopied(false);
    }
  }, [isOpen, guests]);

  // Toggle guest selection
  const toggleGuestSelection = (guest) => {
    if (isGuestSelected(guest)) {
      setSelectedGuests(selectedGuests.filter(g => g.id !== guest.id));
    } else {
      setSelectedGuests([...selectedGuests, guest]);
    }
  };
  
  // Check if guest is selected
  const isGuestSelected = (guest) => {
    return selectedGuests.some(g => g.id === guest.id);
  };
  
  // Select all guests
  const selectAllGuests = () => {
    setSelectedGuests(guests.map((guest, index) => ({ ...guest, index })));
  };
  
  // Deselect all guests
  const deselectAllGuests = () => {
    setSelectedGuests([]);
  };
  
  // Copy invite links to clipboard
  const copyInviteLinks = () => {
    const baseUrl = window.location.origin;
    let messageText = message + "\n\n";
    
    selectedGuests.forEach(guest => {
      const guestId = guest.id || Math.random().toString(36).substring(2, 15);
      const guestName = encodeURIComponent(guest.name || 'Guest');
      const link = `${baseUrl}/rsvp?guest=${guestName}&id=${guestId}`;
      
      messageText += `${guest.name}: ${link}\n`;
    });
    
    navigator.clipboard.writeText(messageText).then(() => {
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 3000);
    });
  };
  
  // Send invitations
  const sendInvitations = () => {
    setSending(true);
    
    // In a real app, we would:
    // 1. Iterate through selectedGuests
    // 2. For each guest with email, send via email service
    // 3. For each guest with WhatsApp, send via WhatsApp API
    
    setTimeout(() => {
      setSending(false);
      setSent(true);
      
      // Call the parent handler to update guest statuses
      if (onSendInvites) {
        const guestsToUpdate = selectedGuests.map(guest => ({
          index: guest.index,
          inviteSent: true
        }));
        onSendInvites(guestsToUpdate);
      }
      
      // Auto-close after success
      setTimeout(() => {
        onClose();
      }, 2000);
    }, 1500);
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
            className="bg-white dark:bg-neutral-900 rounded-xl shadow-xl max-w-md w-full"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 25 }}
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary-600 to-primary-700 dark:from-primary-800 dark:to-primary-900 px-6 py-4 text-white rounded-t-xl">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Users size={20} />
                  <span>Batch Share Invitations</span>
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
            
            <div className="p-6 space-y-5">
              {/* Guest selection section */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-medium text-gray-800 dark:text-neutral-200">Select Guests</h4>
                  <div className="flex gap-2">
                    <button 
                      onClick={selectAllGuests}
                      className="text-xs px-2 py-1 rounded bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 hover:bg-primary-100 dark:hover:bg-primary-900/40"
                    >
                      Select All
                    </button>
                    <button 
                      onClick={deselectAllGuests}
                      className="text-xs px-2 py-1 rounded bg-gray-50 dark:bg-neutral-800 text-gray-700 dark:text-neutral-300 hover:bg-gray-100 dark:hover:bg-neutral-700"
                    >
                      Clear
                    </button>
                  </div>
                </div>
                
                <div className="max-h-48 overflow-y-auto space-y-2 mb-2">
                  {guests.length === 0 ? (
                    <div className="text-center py-4 text-sm text-gray-500 dark:text-neutral-400">
                      No guests added yet.
                    </div>
                  ) : (
                    guests.map((guest, index) => (
                      <motion.div 
                        key={guest.id || index}
                        className={`flex items-center justify-between p-3 rounded-md border cursor-pointer ${
                          isGuestSelected({...guest, index}) 
                            ? 'border-primary-300 dark:border-primary-700 bg-primary-50 dark:bg-primary-900/20' 
                            : 'border-gray-200 dark:border-neutral-700 hover:bg-gray-50 dark:hover:bg-neutral-800'
                        }`}
                        onClick={() => toggleGuestSelection({...guest, index})}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                            isGuestSelected({...guest, index}) 
                              ? 'bg-primary-500 text-white' 
                              : 'bg-gray-200 dark:bg-neutral-700'
                          }`}>
                            {isGuestSelected({...guest, index}) && <Check size={12} />}
                          </div>
                          <div>
                            <div className="font-medium text-sm text-gray-800 dark:text-neutral-200">
                              {guest.name || `Guest ${index + 1}`}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-neutral-400 flex items-center gap-1">
                              {guest.contactMethod === 'email' ? (
                                <>
                                  <Mail size={10} className="text-blue-500" />
                                  <span>Email</span>
                                </>
                              ) : guest.contactMethod === 'whatsapp' ? (
                                <>
                                  <MessageCircle size={10} className="text-green-500" />
                                  <span>WhatsApp</span>
                                </>
                              ) : (
                                "No contact info"
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
                
                <div className="text-center text-sm text-gray-500 dark:text-neutral-400">
                  {selectedGuests.length} of {guests.length} guests selected
                </div>
              </div>
              
              {/* Message customization */}
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-neutral-300">
                  Add a personalized message
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500 resize-none h-24"
                  placeholder="Enter a personalized message for your guests..."
                />
              </div>
              
              {/* Action buttons */}
              <div className="space-y-3 pt-2">
                <motion.button
                  onClick={sendInvitations}
                  className={`w-full py-3 px-4 rounded-md bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white flex items-center justify-center gap-2 ${
                    sending || sent || selectedGuests.length === 0 ? 'opacity-70 cursor-not-allowed' : ''
                  }`}
                  whileHover={!sending && !sent && selectedGuests.length > 0 ? { scale: 1.02 } : {}}
                  whileTap={!sending && !sent && selectedGuests.length > 0 ? { scale: 0.98 } : {}}
                  disabled={sending || sent || selectedGuests.length === 0}
                >
                  {sending ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Sending Invitations...</span>
                    </>
                  ) : sent ? (
                    <>
                      <Check size={18} />
                      <span>Invitations Sent!</span>
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      <span>Send Invitations</span>
                    </>
                  )}
                </motion.button>
                
                <motion.button
                  onClick={copyInviteLinks}
                  className="w-full py-2 px-4 border border-gray-300 dark:border-neutral-600 rounded-md text-gray-700 dark:text-neutral-300 flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-neutral-800"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {linkCopied ? <Check size={18} /> : <Copy size={18} />}
                  <span>{linkCopied ? 'Copied to clipboard!' : 'Copy invitation links'}</span>
                </motion.button>
              </div>
            </div>
            
            {/* Footer */}
            <div className="px-6 py-4 bg-gray-50 dark:bg-neutral-800 flex justify-end rounded-b-xl">
              <motion.button
                onClick={onClose}
                className="px-4 py-2 bg-white dark:bg-neutral-900 text-primary-700 dark:text-primary-400 border border-primary-200 dark:border-primary-700 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Done
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BatchShareInvites;