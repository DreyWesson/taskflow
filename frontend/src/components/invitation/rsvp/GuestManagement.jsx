// // // // // import React, { useState } from 'react';
// // // // // import { motion, AnimatePresence } from 'framer-motion';
// // // // // import { UserPlus } from 'lucide-react';

// // // // // // Import sub-components
// // // // // import GuestCard from './GuestCard';
// // // // // import InviteModal from './InviteModal';
// // // // // import AddGuestModal from './AddGuestModal';
// // // // // import EmptyGuests from './EmptyGuests';

// // // // // const GuestManagement = ({ guests, setGuests, onBack, onContinue }) => {
// // // // //   const [showAddGuestModal, setShowAddGuestModal] = useState(false);
// // // // //   const [newGuest, setNewGuest] = useState({ 
// // // // //     name: '', 
// // // // //     relationship: '', 
// // // // //     contactMethod: '', 
// // // // //     contactValue: '', 
// // // // //     mealPreference: '' 
// // // // //   });
// // // // //   const [showInviteModal, setShowInviteModal] = useState(false);
// // // // //   const [selectedGuest, setSelectedGuest] = useState(null);

// // // // //   // Validate all guest entries before continuing
// // // // //   const validateGuests = () => {
// // // // //     let allValid = true;
    
// // // // //     // Simple validation: just make sure we have guests and they have names
// // // // //     if (guests.length === 0) {
// // // // //       return true; // No guests is valid
// // // // //     }
    
// // // // //     // Check that all guests have at least a name
// // // // //     for (const guest of guests) {
// // // // //       if (!guest.name || guest.name.trim() === '') {
// // // // //         allValid = false;
// // // // //         break;
// // // // //       }
// // // // //     }
    
// // // // //     return allValid;
// // // // //   };

// // // // //   // Add a new guest to the list
// // // // //   const addGuest = () => {
// // // // //     if (newGuest.name.trim()) {
// // // // //       setGuests([...guests, { ...newGuest, id: Date.now() }]);
// // // // //       setNewGuest({ 
// // // // //         name: '', 
// // // // //         relationship: '', 
// // // // //         contactMethod: '', 
// // // // //         contactValue: '', 
// // // // //         mealPreference: '' 
// // // // //       });
// // // // //       setShowAddGuestModal(false);
// // // // //     }
// // // // //   };

// // // // //   // Remove a guest from the list
// // // // //   const removeGuest = (index) => {
// // // // //     const updatedGuests = [...guests];
// // // // //     updatedGuests.splice(index, 1);
// // // // //     setGuests(updatedGuests);
// // // // //   };

// // // // //   // Update a guest's information
// // // // //   const updateGuest = (index, updatedGuest) => {
// // // // //     const updatedGuests = [...guests];
// // // // //     updatedGuests[index] = updatedGuest;
// // // // //     setGuests(updatedGuests);
// // // // //   };

// // // // //   // Open the invite modal for a specific guest
// // // // //   const openInviteModal = (index) => {
// // // // //     setSelectedGuest({ ...guests[index], index });
// // // // //     setShowInviteModal(true);
// // // // //   };

// // // // //   // Send invite to a guest
// // // // //   const sendInvite = (data) => {
// // // // //     const { guestIndex, contactMethod, contactValue } = data;
    
// // // // //     // Update guest with contact information
// // // // //     const updatedGuests = [...guests];
// // // // //     updatedGuests[guestIndex] = {
// // // // //       ...updatedGuests[guestIndex],
// // // // //       contactMethod,
// // // // //       contactValue,
// // // // //       inviteSent: true
// // // // //     };
    
// // // // //     setGuests(updatedGuests);
// // // // //   };

// // // // //   // Handle input changes for new guest
// // // // //   const handleNewGuestChange = (e) => {
// // // // //     const { name, value } = e.target;
// // // // //     setNewGuest(prev => ({
// // // // //       ...prev,
// // // // //       [name]: value
// // // // //     }));
// // // // //   };

// // // // //   return (
// // // // //     <motion.div 
// // // // //       className="space-y-6"
// // // // //       initial={{ opacity: 0 }}
// // // // //       animate={{ opacity: 1 }}
// // // // //       exit={{ opacity: 0 }}
// // // // //     >
// // // // //       {/* Header section */}
// // // // //       <div className="flex items-center justify-between mb-4">
// // // // //         <div>
// // // // //           <h2 className="text-xl font-semibold text-gray-800 dark:text-neutral-100">Guest Information</h2>
// // // // //           <p className="text-sm text-gray-500 dark:text-neutral-400 mt-1">
// // // // //             Add your guests or invite them to fill in their details
// // // // //           </p>
// // // // //         </div>
// // // // //         <motion.button
// // // // //           type="button"
// // // // //           onClick={() => setShowAddGuestModal(true)}
// // // // //           className="flex items-center gap-2 py-2 px-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 transition-colors duration-300 shadow-sm"
// // // // //           whileHover={{ scale: 1.03 }}
// // // // //           whileTap={{ scale: 0.97 }}
// // // // //         >
// // // // //           <UserPlus size={18} />
// // // // //           <span>Add Guest</span>
// // // // //         </motion.button>
// // // // //       </div>

// // // // //       {/* Guest list or empty state */}
// // // // //       {guests.length === 0 ? (
// // // // //         <EmptyGuests onAddFirstGuest={() => setShowAddGuestModal(true)} />
// // // // //       ) : (
// // // // //         <AnimatePresence>
// // // // //           <motion.div 
// // // // //             className="grid gap-4 md:grid-cols-1 lg:grid-cols-2"
// // // // //             layout
// // // // //           >
// // // // //             {guests.map((guest, index) => (
// // // // //               <GuestCard
// // // // //                 key={guest.id || index}
// // // // //                 guest={guest}
// // // // //                 index={index}
// // // // //                 onUpdate={updateGuest}
// // // // //                 onRemove={removeGuest}
// // // // //                 onSendInvite={() => openInviteModal(index)}
// // // // //               />
// // // // //             ))}
// // // // //           </motion.div>
// // // // //         </AnimatePresence>
// // // // //       )}

// // // // //       {/* Navigation buttons */}
// // // // //       <div className="flex space-x-3 mt-8">
// // // // //         <motion.button 
// // // // //           type="button" 
// // // // //           onClick={onBack}
// // // // //           className="flex-1 py-3 border border-primary-800 dark:border-primary-600 text-primary-800 dark:text-primary-400 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-300"
// // // // //           whileHover={{ scale: 1.02 }}
// // // // //           whileTap={{ scale: 0.98 }}
// // // // //         >
// // // // //           Back
// // // // //         </motion.button>
// // // // //         <motion.button 
// // // // //           type="button" 
// // // // //           onClick={() => {
// // // // //             if (validateGuests()) {
// // // // //               onContinue();
// // // // //             }
// // // // //           }}
// // // // //           className="flex-1 py-3 bg-primary-800 hover:bg-primary-900 dark:bg-primary-600 dark:hover:bg-primary-500 text-white rounded-md transition-colors duration-300 shadow-sm"
// // // // //           whileHover={{ scale: 1.02 }}
// // // // //           whileTap={{ scale: 0.98 }}
// // // // //         >
// // // // //           Continue
// // // // //         </motion.button>
// // // // //       </div>

// // // // //       {/* Modals */}
// // // // //       <AddGuestModal 
// // // // //         isOpen={showAddGuestModal}
// // // // //         onClose={() => setShowAddGuestModal(false)}
// // // // //         newGuest={newGuest}
// // // // //         onGuestChange={handleNewGuestChange}
// // // // //         onAddGuest={addGuest}
// // // // //       />

// // // // //       <InviteModal 
// // // // //         isOpen={showInviteModal}
// // // // //         onClose={() => setShowInviteModal(false)}
// // // // //         guest={selectedGuest}
// // // // //         onSendInvite={sendInvite}
// // // // //       />
// // // // //     </motion.div>
// // // // //   );
// // // // // };

// // // // // export default GuestManagement;
// // // // import React, { useState } from 'react';
// // // // import { motion, AnimatePresence } from 'framer-motion';
// // // // import { UserPlus } from 'lucide-react';

// // // // // Import sub-components
// // // // import GuestCard from './GuestCard';
// // // // import InviteModal from './InviteModal';
// // // // import AddGuestModal from './AddGuestModal';
// // // // import ShareInviteLinks from './ShareInviteLinks';
// // // // import EmptyGuests from './EmptyGuests';

// // // // const GuestManagement = ({ guests, setGuests, onBack, onContinue }) => {
// // // //   const [showAddGuestModal, setShowAddGuestModal] = useState(false);
// // // //   const [newGuest, setNewGuest] = useState({ 
// // // //     name: '', 
// // // //     relationship: '', 
// // // //     contactMethod: '', 
// // // //     contactValue: '', 
// // // //     mealPreference: '' 
// // // //   });
// // // //   const [showInviteModal, setShowInviteModal] = useState(false);
// // // //   const [showShareModal, setShowShareModal] = useState(false);
// // // //   const [selectedGuest, setSelectedGuest] = useState(null);

// // // //   // Validate all guest entries before continuing
// // // //   const validateGuests = () => {
// // // //     let allValid = true;
    
// // // //     // Simple validation: just make sure we have guests and they have names
// // // //     if (guests.length === 0) {
// // // //       return true; // No guests is valid
// // // //     }
    
// // // //     // Check that all guests have at least a name
// // // //     for (const guest of guests) {
// // // //       if (!guest.name || guest.name.trim() === '') {
// // // //         allValid = false;
// // // //         break;
// // // //       }
// // // //     }
    
// // // //     return allValid;
// // // //   };

// // // //   // Add a new guest to the list
// // // //   const addGuest = () => {
// // // //     if (newGuest.name.trim()) {
// // // //       setGuests([...guests, { ...newGuest, id: Date.now() }]);
// // // //       setNewGuest({ 
// // // //         name: '', 
// // // //         relationship: '', 
// // // //         contactMethod: '', 
// // // //         contactValue: '', 
// // // //         mealPreference: '' 
// // // //       });
// // // //       setShowAddGuestModal(false);
// // // //     }
// // // //   };

// // // //   // Remove a guest from the list
// // // //   const removeGuest = (index) => {
// // // //     const updatedGuests = [...guests];
// // // //     updatedGuests.splice(index, 1);
// // // //     setGuests(updatedGuests);
// // // //   };

// // // //   // Update a guest's information
// // // //   const updateGuest = (index, updatedGuest) => {
// // // //     const updatedGuests = [...guests];
// // // //     updatedGuests[index] = updatedGuest;
// // // //     setGuests(updatedGuests);
// // // //   };

// // // //   // Open the invite modal for a specific guest
// // // //   const openInviteModal = (index) => {
// // // //     setSelectedGuest({ ...guests[index], index });
// // // //     setShowInviteModal(true);
// // // //   };

// // // //   // Open the share invite links modal for a specific guest
// // // //   const openShareModal = (index) => {
// // // //     setSelectedGuest({ ...guests[index], index });
// // // //     setShowShareModal(true);
// // // //   };

// // // //   // Send invite to a guest
// // // //   const sendInvite = (data) => {
// // // //     const { guestIndex, contactMethod, contactValue } = data;
    
// // // //     // Update guest with contact information
// // // //     const updatedGuests = [...guests];
// // // //     updatedGuests[guestIndex] = {
// // // //       ...updatedGuests[guestIndex],
// // // //       contactMethod,
// // // //       contactValue,
// // // //       inviteSent: true
// // // //     };
    
// // // //     setGuests(updatedGuests);
// // // //   };

// // // //   // Handle input changes for new guest
// // // //   const handleNewGuestChange = (e) => {
// // // //     const { name, value } = e.target;
// // // //     setNewGuest(prev => ({
// // // //       ...prev,
// // // //       [name]: value
// // // //     }));
// // // //   };

// // // //   return (
// // // //     <motion.div 
// // // //       className="space-y-6"
// // // //       initial={{ opacity: 0 }}
// // // //       animate={{ opacity: 1 }}
// // // //       exit={{ opacity: 0 }}
// // // //     >
// // // //       {/* Header section */}
// // // //       <div className="flex items-center justify-between mb-4">
// // // //         <div>
// // // //           <h2 className="text-xl font-semibold text-gray-800 dark:text-neutral-100">Guest Information</h2>
// // // //           <p className="text-sm text-gray-500 dark:text-neutral-400 mt-1">
// // // //             Add your guests or invite them to fill in their details
// // // //           </p>
// // // //         </div>
// // // //         <motion.button
// // // //           type="button"
// // // //           onClick={() => setShowAddGuestModal(true)}
// // // //           className="flex items-center gap-2 py-2 px-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 transition-colors duration-300 shadow-sm"
// // // //           whileHover={{ scale: 1.03 }}
// // // //           whileTap={{ scale: 0.97 }}
// // // //         >
// // // //           <UserPlus size={18} />
// // // //           <span>Add Guest</span>
// // // //         </motion.button>
// // // //       </div>

// // // //       {/* Guest list or empty state */}
// // // //       {guests.length === 0 ? (
// // // //         <EmptyGuests onAddFirstGuest={() => setShowAddGuestModal(true)} />
// // // //       ) : (
// // // //         <AnimatePresence>
// // // //           <motion.div 
// // // //             className="grid gap-4 md:grid-cols-1 lg:grid-cols-2"
// // // //             layout
// // // //           >
// // // //             {guests.map((guest, index) => (
// // // //               <GuestCard
// // // //                 key={guest.id || index}
// // // //                 guest={guest}
// // // //                 index={index}
// // // //                 onUpdate={updateGuest}
// // // //                 onRemove={removeGuest}
// // // //                 onSendInvite={() => openInviteModal(index)}
// // // //                 onShareInvite={() => openShareModal(index)}
// // // //               />
// // // //             ))}
// // // //           </motion.div>
// // // //         </AnimatePresence>
// // // //       )}

// // // //       {/* Navigation buttons */}
// // // //       <div className="flex space-x-3 mt-8">
// // // //         <motion.button 
// // // //           type="button" 
// // // //           onClick={onBack}
// // // //           className="flex-1 py-3 border border-primary-800 dark:border-primary-600 text-primary-800 dark:text-primary-400 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-300"
// // // //           whileHover={{ scale: 1.02 }}
// // // //           whileTap={{ scale: 0.98 }}
// // // //         >
// // // //           Back
// // // //         </motion.button>
// // // //         <motion.button 
// // // //           type="button" 
// // // //           onClick={() => {
// // // //             if (validateGuests()) {
// // // //               onContinue();
// // // //             }
// // // //           }}
// // // //           className="flex-1 py-3 bg-primary-800 hover:bg-primary-900 dark:bg-primary-600 dark:hover:bg-primary-500 text-white rounded-md transition-colors duration-300 shadow-sm"
// // // //           whileHover={{ scale: 1.02 }}
// // // //           whileTap={{ scale: 0.98 }}
// // // //         >
// // // //           Continue
// // // //         </motion.button>
// // // //       </div>

// // // //       {/* Modals */}
// // // //       <AddGuestModal 
// // // //         isOpen={showAddGuestModal}
// // // //         onClose={() => setShowAddGuestModal(false)}
// // // //         newGuest={newGuest}
// // // //         onGuestChange={handleNewGuestChange}
// // // //         onAddGuest={addGuest}
// // // //       />

// // // //       <InviteModal 
// // // //         isOpen={showInviteModal}
// // // //         onClose={() => setShowInviteModal(false)}
// // // //         guest={selectedGuest}
// // // //         onSendInvite={sendInvite}
// // // //       />
      
// // // //       <ShareInviteLinks
// // // //         isOpen={showShareModal}
// // // //         onClose={() => setShowShareModal(false)}
// // // //         guest={selectedGuest}
// // // //       />
// // // //     </motion.div>
// // // //   );
// // // // };

// // // // export default GuestManagement;
// // // import React, { useState } from 'react';
// // // import { motion, AnimatePresence } from 'framer-motion';
// // // import { UserPlus, Share2, Users } from 'lucide-react';

// // // // Import sub-components
// // // import GuestCard from './GuestCard';
// // // import InviteModal from './InviteModal';
// // // import AddGuestModal from './AddGuestModal';
// // // import ShareInviteLinks from './ShareInviteLinks';
// // // import BatchShareInvites from './BatchShareInvites';
// // // import EmptyGuests from './EmptyGuests';

// // // const GuestManagement = ({ guests, setGuests, onBack, onContinue }) => {
// // //   const [showAddGuestModal, setShowAddGuestModal] = useState(false);
// // //   const [newGuest, setNewGuest] = useState({ 
// // //     name: '', 
// // //     relationship: '', 
// // //     contactMethod: '', 
// // //     contactValue: '', 
// // //     mealPreference: '' 
// // //   });
// // //   const [showInviteModal, setShowInviteModal] = useState(false);
// // //   const [showShareModal, setShowShareModal] = useState(false);
// // //   const [showBatchShareModal, setShowBatchShareModal] = useState(false);
// // //   const [selectedGuest, setSelectedGuest] = useState(null);

// // //   // Validate all guest entries before continuing
// // //   const validateGuests = () => {
// // //     let allValid = true;
    
// // //     // Simple validation: just make sure we have guests and they have names
// // //     if (guests.length === 0) {
// // //       return true; // No guests is valid
// // //     }
    
// // //     // Check that all guests have at least a name
// // //     for (const guest of guests) {
// // //       if (!guest.name || guest.name.trim() === '') {
// // //         allValid = false;
// // //         break;
// // //       }
// // //     }
    
// // //     return allValid;
// // //   };

// // //   // Add a new guest to the list
// // //   const addGuest = () => {
// // //     if (newGuest.name.trim()) {
// // //       setGuests([...guests, { ...newGuest, id: Date.now() }]);
// // //       setNewGuest({ 
// // //         name: '', 
// // //         relationship: '', 
// // //         contactMethod: '', 
// // //         contactValue: '', 
// // //         mealPreference: '' 
// // //       });
// // //       setShowAddGuestModal(false);
// // //     }
// // //   };

// // //   // Remove a guest from the list
// // //   const removeGuest = (index) => {
// // //     const updatedGuests = [...guests];
// // //     updatedGuests.splice(index, 1);
// // //     setGuests(updatedGuests);
// // //   };

// // //   // Update a guest's information
// // //   const updateGuest = (index, updatedGuest) => {
// // //     const updatedGuests = [...guests];
// // //     updatedGuests[index] = updatedGuest;
// // //     setGuests(updatedGuests);
// // //   };

// // //   // Open the invite modal for a specific guest
// // //   const openInviteModal = (index) => {
// // //     setSelectedGuest({ ...guests[index], index });
// // //     setShowInviteModal(true);
// // //   };

// // //   // Open the share invite links modal for a specific guest
// // //   const openShareModal = (index) => {
// // //     setSelectedGuest({ ...guests[index], index });
// // //     setShowShareModal(true);
// // //   };

// // //   // Send invite to a guest
// // //   const sendInvite = (data) => {
// // //     const { guestIndex, contactMethod, contactValue } = data;
    
// // //     // Update guest with contact information
// // //     const updatedGuests = [...guests];
// // //     updatedGuests[guestIndex] = {
// // //       ...updatedGuests[guestIndex],
// // //       contactMethod,
// // //       contactValue,
// // //       inviteSent: true
// // //     };
    
// // //     setGuests(updatedGuests);
// // //   };

// // //   // Handle input changes for new guest
// // //   const handleNewGuestChange = (e) => {
// // //     const { name, value } = e.target;
// // //     setNewGuest(prev => ({
// // //       ...prev,
// // //       [name]: value
// // //     }));
// // //   };

// // //   return (
// // //     <motion.div 
// // //       className="space-y-6"
// // //       initial={{ opacity: 0 }}
// // //       animate={{ opacity: 1 }}
// // //       exit={{ opacity: 0 }}
// // //     >
// // //       {/* Header section */}
// // //       <div className="flex items-center justify-between mb-4">
// // //         <div>
// // //           <h2 className="text-xl font-semibold text-gray-800 dark:text-neutral-100">Guest Information</h2>
// // //           <p className="text-sm text-gray-500 dark:text-neutral-400 mt-1">
// // //             Add your guests or invite them to fill in their details
// // //           </p>
// // //         </div>
// // //         <div className="flex items-center gap-2">
// // //           {guests.length > 0 && (
// // //             <motion.button
// // //               type="button"
// // //               onClick={() => setShowBatchShareModal(true)}
// // //               className="flex items-center gap-2 py-2 px-4 border border-primary-600 dark:border-primary-500 text-primary-600 dark:text-primary-400 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors duration-300"
// // //               whileHover={{ scale: 1.03 }}
// // //               whileTap={{ scale: 0.97 }}
// // //             >
// // //               <Users size={18} />
// // //               <span>Batch Share</span>
// // //             </motion.button>
// // //           )}
// // //           <motion.button
// // //             type="button"
// // //             onClick={() => setShowAddGuestModal(true)}
// // //             className="flex items-center gap-2 py-2 px-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 transition-colors duration-300 shadow-sm"
// // //             whileHover={{ scale: 1.03 }}
// // //             whileTap={{ scale: 0.97 }}
// // //           >
// // //             <UserPlus size={18} />
// // //             <span>Add Guest</span>
// // //           </motion.button>
// // //         </div>
// // //       </div>

// // //       {/* Guest list or empty state */}
// // //       {guests.length === 0 ? (
// // //         <EmptyGuests onAddFirstGuest={() => setShowAddGuestModal(true)} />
// // //       ) : (
// // //         <AnimatePresence>
// // //           <motion.div 
// // //             className="grid gap-4 md:grid-cols-1 lg:grid-cols-2"
// // //             layout
// // //           >
// // //             {guests.map((guest, index) => (
// // //               <GuestCard
// // //                 key={guest.id || index}
// // //                 guest={guest}
// // //                 index={index}
// // //                 onUpdate={updateGuest}
// // //                 onRemove={removeGuest}
// // //                 onSendInvite={() => openInviteModal(index)}
// // //                 onShareInvite={() => openShareModal(index)}
// // //               />
// // //             ))}
// // //           </motion.div>
// // //         </AnimatePresence>
// // //       )}

// // //       {/* Navigation buttons */}
// // //       <div className="flex space-x-3 mt-8">
// // //         <motion.button 
// // //           type="button" 
// // //           onClick={onBack}
// // //           className="flex-1 py-3 border border-primary-800 dark:border-primary-600 text-primary-800 dark:text-primary-400 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-300"
// // //           whileHover={{ scale: 1.02 }}
// // //           whileTap={{ scale: 0.98 }}
// // //         >
// // //           Back
// // //         </motion.button>
// // //         <motion.button 
// // //           type="button" 
// // //           onClick={() => {
// // //             if (validateGuests()) {
// // //               onContinue();
// // //             }
// // //           }}
// // //           className="flex-1 py-3 bg-primary-800 hover:bg-primary-900 dark:bg-primary-600 dark:hover:bg-primary-500 text-white rounded-md transition-colors duration-300 shadow-sm"
// // //           whileHover={{ scale: 1.02 }}
// // //           whileTap={{ scale: 0.98 }}
// // //         >
// // //           Continue
// // //         </motion.button>
// // //       </div>

// // //       {/* Modals */}
// // //       <AddGuestModal 
// // //         isOpen={showAddGuestModal}
// // //         onClose={() => setShowAddGuestModal(false)}
// // //         newGuest={newGuest}
// // //         onGuestChange={handleNewGuestChange}
// // //         onAddGuest={addGuest}
// // //       />

// // //       <InviteModal 
// // //         isOpen={showInviteModal}
// // //         onClose={() => setShowInviteModal(false)}
// // //         guest={selectedGuest}
// // //         onSendInvite={sendInvite}
// // //       />
      
// // //       <ShareInviteLinks
// // //         isOpen={showShareModal}
// // //         onClose={() => setShowShareModal(false)}
// // //         guest={selectedGuest}
// // //       />
      
// // //       {/* Batch Share Modal */}
// // //       <BatchShareInvites
// // //         isOpen={showBatchShareModal}
// // //         onClose={() => setShowBatchShareModal(false)}
// // //         guests={guests}
// // //       />
// // //     </motion.div>
// // //   );
// // // };

// // // export default GuestManagement;
// // import React, { useState } from 'react';
// // import { motion, AnimatePresence } from 'framer-motion';
// // import { UserPlus } from 'lucide-react';

// // // Import sub-components
// // import GuestCard from './GuestCard';
// // import InviteModal from './InviteModal';
// // import AddGuestModal from './AddGuestModal';
// // import EmptyGuests from './EmptyGuests';

// // const GuestManagement = ({ guests, setGuests, onBack, onContinue }) => {
// //   const [showAddGuestModal, setShowAddGuestModal] = useState(false);
// //   const [newGuest, setNewGuest] = useState({ 
// //     name: '', 
// //     relationship: '', 
// //     contactMethod: '', 
// //     contactValue: '', 
// //     mealPreference: '' 
// //   });
// //   const [showInviteModal, setShowInviteModal] = useState(false);
// //   const [selectedGuest, setSelectedGuest] = useState(null);

// //   // Validate all guest entries before continuing
// //   const validateGuests = () => {
// //     let allValid = true;
    
// //     // Simple validation: just make sure we have guests and they have names
// //     if (guests.length === 0) {
// //       return true; // No guests is valid
// //     }
    
// //     // Check that all guests have at least a name
// //     for (const guest of guests) {
// //       if (!guest.name || guest.name.trim() === '') {
// //         allValid = false;
// //         break;
// //       }
// //     }
    
// //     return allValid;
// //   };

// //   // Add a new guest to the list
// //   const addGuest = () => {
// //     if (newGuest.name.trim()) {
// //       setGuests([...guests, { ...newGuest, id: Date.now() }]);
// //       setNewGuest({ 
// //         name: '', 
// //         relationship: '', 
// //         contactMethod: '', 
// //         contactValue: '', 
// //         mealPreference: '' 
// //       });
// //       setShowAddGuestModal(false);
// //     }
// //   };

// //   // Remove a guest from the list
// //   const removeGuest = (index) => {
// //     const updatedGuests = [...guests];
// //     updatedGuests.splice(index, 1);
// //     setGuests(updatedGuests);
// //   };

// //   // Update a guest's information
// //   const updateGuest = (index, updatedGuest) => {
// //     const updatedGuests = [...guests];
// //     updatedGuests[index] = updatedGuest;
// //     setGuests(updatedGuests);
// //   };

// //   // Open the invite modal for a specific guest
// //   const openInviteModal = (index) => {
// //     setSelectedGuest({ ...guests[index], index });
// //     setShowInviteModal(true);
// //   };

// //   // Send invite to a guest
// //   const sendInvite = (data) => {
// //     const { guestIndex, contactMethod, contactValue } = data;
    
// //     // Update guest with contact information
// //     const updatedGuests = [...guests];
// //     updatedGuests[guestIndex] = {
// //       ...updatedGuests[guestIndex],
// //       contactMethod,
// //       contactValue,
// //       inviteSent: true
// //     };
    
// //     setGuests(updatedGuests);
// //   };

// //   // Find the next unfilled guest
// //   const findNextUnfilledGuest = (currentIndex, mode) => {
// //     // Start looking from the next guest
// //     let startIndex = currentIndex + 1;
    
// //     // If we're at the end, wrap around to the beginning
// //     if (startIndex >= guests.length) {
// //       startIndex = 0;
// //     }
    
// //     // Loop through all guests starting from startIndex
// //     for (let i = 0; i < guests.length; i++) {
// //       const index = (startIndex + i) % guests.length;
// //       const guest = guests[index];
      
// //       // Skip the current guest
// //       if (index === currentIndex) continue;
      
// //       // Define what makes a guest "unfilled" based on mode
// //       let isUnfilled = false;
      
// //       if (mode === 'edit') {
// //         // For edit mode, consider a guest unfilled if basic info is missing
// //         isUnfilled = !guest.name || !guest.relationship || !guest.mealPreference;
// //       } else if (mode === 'invite') {
// //         // For invite mode, consider a guest unfilled if no invite has been sent
// //         isUnfilled = !guest.inviteSent;
// //       }
      
// //       if (isUnfilled) {
// //         return index; // Return the index of the next unfilled guest
// //       }
// //     }
    
// //     // If we've gone through all guests and found none unfilled, return null
// //     return null;
// //   };

// //   // Handle moving to the next unfilled guest
// //   const moveToNextGuest = (currentIndex, mode) => {
// //     const nextGuestIndex = findNextUnfilledGuest(currentIndex, mode);
    
// //     if (nextGuestIndex !== null) {
// //       // Scroll to the next guest card
// //       const nextGuestElement = document.getElementById(`guest-card-${nextGuestIndex}`);
// //       if (nextGuestElement) {
// //         nextGuestElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
// //       }
      
// //       // TODO: Trigger expansion/editing of the next guest
// //       // This would require adding state to track which guest is currently expanded/edited
// //     } else {
// //       // No unfilled guests left, maybe show a completion message or auto-continue
// //       alert("All guests have been processed! You can now proceed to the next step.");
// //     }
// //   };

// //   // Handle input changes for new guest
// //   const handleNewGuestChange = (e) => {
// //     const { name, value } = e.target;
// //     setNewGuest(prev => ({
// //       ...prev,
// //       [name]: value
// //     }));
// //   };

// //   return (
// //     <motion.div 
// //       className="space-y-6"
// //       initial={{ opacity: 0 }}
// //       animate={{ opacity: 1 }}
// //       exit={{ opacity: 0 }}
// //     >
// //       {/* Header section */}
// //       <div className="flex items-center justify-between mb-4">
// //         <div>
// //           <h2 className="text-xl font-semibold text-gray-800 dark:text-neutral-100">Guest Information</h2>
// //           <p className="text-sm text-gray-500 dark:text-neutral-400 mt-1">
// //             Add your guests or invite them to fill in their details
// //           </p>
// //         </div>
// //         <motion.button
// //           type="button"
// //           onClick={() => setShowAddGuestModal(true)}
// //           className="flex items-center gap-2 py-2 px-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 transition-colors duration-300 shadow-sm"
// //           whileHover={{ scale: 1.03 }}
// //           whileTap={{ scale: 0.97 }}
// //         >
// //           <UserPlus size={18} />
// //           <span>Add Guest</span>
// //         </motion.button>
// //       </div>

// //       {/* Guest list or empty state */}
// //       {guests.length === 0 ? (
// //         <EmptyGuests onAddFirstGuest={() => setShowAddGuestModal(true)} />
// //       ) : (
// //         <AnimatePresence>
// //           <motion.div 
// //             className="grid gap-4 md:grid-cols-1 lg:grid-cols-2"
// //             layout
// //           >
// //             {guests.map((guest, index) => (
// //               <div key={guest.id || index} id={`guest-card-${index}`}>
// //                 <GuestCard
// //                   guest={guest}
// //                   index={index}
// //                   onUpdate={updateGuest}
// //                   onRemove={removeGuest}
// //                   onSendInvite={openInviteModal}
// //                   allGuests={guests}
// //                   onMoveToNextGuest={moveToNextGuest}
// //                 />
// //               </div>
// //             ))}
// //           </motion.div>
// //         </AnimatePresence>
// //       )}

// //       {/* Navigation buttons */}
// //       <div className="flex space-x-3 mt-8">
// //         <motion.button 
// //           type="button" 
// //           onClick={onBack}
// //           className="flex-1 py-3 border border-primary-800 dark:border-primary-600 text-primary-800 dark:text-primary-400 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-300"
// //           whileHover={{ scale: 1.02 }}
// //           whileTap={{ scale: 0.98 }}
// //         >
// //           Back
// //         </motion.button>
// //         <motion.button 
// //           type="button" 
// //           onClick={() => {
// //             if (validateGuests()) {
// //               onContinue();
// //             }
// //           }}
// //           className="flex-1 py-3 bg-primary-800 hover:bg-primary-900 dark:bg-primary-600 dark:hover:bg-primary-500 text-white rounded-md transition-colors duration-300 shadow-sm"
// //           whileHover={{ scale: 1.02 }}
// //           whileTap={{ scale: 0.98 }}
// //         >
// //           Continue
// //         </motion.button>
// //       </div>

// //       {/* Modals */}
// //       <AddGuestModal 
// //         isOpen={showAddGuestModal}
// //         onClose={() => setShowAddGuestModal(false)}
// //         newGuest={newGuest}
// //         onGuestChange={handleNewGuestChange}
// //         onAddGuest={addGuest}
// //       />

// //       <InviteModal 
// //         isOpen={showInviteModal}
// //         onClose={() => setShowInviteModal(false)}
// //         guest={selectedGuest}
// //         onSendInvite={sendInvite}
// //       />
// //     </motion.div>
// //   );
// // };

// // export default GuestManagement;
// import React, { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { UserPlus } from 'lucide-react';

// // Import sub-components
// import GuestCard from './GuestCard';
// import InviteModal from './InviteModal';
// import AddGuestModal from './AddGuestModal';
// import EmptyGuests from './EmptyGuests';

// const GuestManagement = ({ guests, setGuests, onBack, onContinue }) => {
//   const [showAddGuestModal, setShowAddGuestModal] = useState(false);
//   const [newGuest, setNewGuest] = useState({ 
//     name: '', 
//     relationship: '', 
//     contactMethod: '', 
//     contactValue: '', 
//     mealPreference: '' 
//   });
//   const [showInviteModal, setShowInviteModal] = useState(false);
//   const [selectedGuest, setSelectedGuest] = useState(null);

//   // Validate all guest entries before continuing
//   const validateGuests = () => {
//     let allValid = true;
    
//     // Simple validation: just make sure we have guests and they have names
//     if (guests.length === 0) {
//       return true; // No guests is valid
//     }
    
//     // Check that all guests have at least a name
//     for (const guest of guests) {
//       if (!guest.name || guest.name.trim() === '') {
//         allValid = false;
//         break;
//       }
//     }
    
//     return allValid;
//   };

//   // Add a new guest to the list
//   const addGuest = () => {
//     if (newGuest.name.trim()) {
//       setGuests([...guests, { ...newGuest, id: Date.now() }]);
//       setNewGuest({ 
//         name: '', 
//         relationship: '', 
//         contactMethod: '', 
//         contactValue: '', 
//         mealPreference: '' 
//       });
//       setShowAddGuestModal(false);
//     }
//   };

//   // Remove a guest from the list
//   const removeGuest = (index) => {
//     const updatedGuests = [...guests];
//     updatedGuests.splice(index, 1);
//     setGuests(updatedGuests);
//   };

//   // Update a guest's information
//   const updateGuest = (index, updatedGuest) => {
//     const updatedGuests = [...guests];
//     updatedGuests[index] = updatedGuest;
//     setGuests(updatedGuests);
//   };

//   // Open the invite modal for a specific guest
//   const openInviteModal = (index) => {
//     setSelectedGuest({ ...guests[index], index });
//     setShowInviteModal(true);
//   };

//   // Send invite to a guest
//   const sendInvite = (data) => {
//     const { guestIndex, contactMethod, contactValue } = data;
    
//     // Update guest with contact information
//     const updatedGuests = [...guests];
//     updatedGuests[guestIndex] = {
//       ...updatedGuests[guestIndex],
//       contactMethod,
//       contactValue,
//       inviteSent: true
//     };
    
//     setGuests(updatedGuests);
//   };

//   // Find the next unfilled guest
//   const findNextUnfilledGuest = (currentIndex, mode) => {
//     // Start looking from the next guest
//     let startIndex = currentIndex + 1;
    
//     // If we're at the end, wrap around to the beginning
//     if (startIndex >= guests.length) {
//       startIndex = 0;
//     }
    
//     // Loop through all guests starting from startIndex
//     for (let i = 0; i < guests.length; i++) {
//       const index = (startIndex + i) % guests.length;
//       const guest = guests[index];
      
//       // Skip the current guest
//       if (index === currentIndex) continue;
      
//       // Define what makes a guest "unfilled" based on mode
//       let isUnfilled = false;
      
//       if (mode === 'edit') {
//         // For edit mode, consider a guest unfilled if basic info is missing
//         isUnfilled = !guest.name || !guest.relationship || !guest.mealPreference;
//       } else if (mode === 'invite') {
//         // For invite mode, consider a guest unfilled if no invite has been sent
//         isUnfilled = !guest.inviteSent;
//       }
      
//       if (isUnfilled) {
//         return index; // Return the index of the next unfilled guest
//       }
//     }
    
//     // If we've gone through all guests and found none unfilled, return null
//     return null;
//   };

//   // Handle moving to the next unfilled guest
//   const moveToNextGuest = (currentIndex, mode) => {
//     const nextGuestIndex = findNextUnfilledGuest(currentIndex, mode);
    
//     if (nextGuestIndex !== null) {
//       // Scroll to the next guest card
//       const nextGuestElement = document.getElementById(`guest-card-${nextGuestIndex}`);
//       if (nextGuestElement) {
//         nextGuestElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
//       }
      
//       // TODO: Trigger expansion/editing of the next guest
//       // This would require adding state to track which guest is currently expanded/edited
//     } else {
//       // No unfilled guests left, maybe show a completion message or auto-continue
//       alert("All guests have been processed! You can now proceed to the next step.");
//     }
//   };

//   // Handle input changes for new guest
//   const handleNewGuestChange = (e) => {
//     const { name, value } = e.target;
//     setNewGuest(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   return (
//     <motion.div 
//       className="space-y-6"
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//     >
//       {/* Header section */}
//       <div className="flex items-center justify-between mb-4">
//         <div>
//           <h2 className="text-xl font-semibold text-gray-800 dark:text-neutral-100">Guest Information</h2>
//           <p className="text-sm text-gray-500 dark:text-neutral-400 mt-1">
//             Add your guests or invite them to fill in their details
//           </p>
//         </div>
//         <motion.button
//           type="button"
//           onClick={() => setShowAddGuestModal(true)}
//           className="flex items-center gap-2 py-2 px-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 transition-colors duration-300 shadow-sm"
//           whileHover={{ scale: 1.03 }}
//           whileTap={{ scale: 0.97 }}
//         >
//           <UserPlus size={18} />
//           <span>Add Guest</span>
//         </motion.button>
//       </div>

//       {/* Guest list or empty state */}
//       {guests.length === 0 ? (
//         <EmptyGuests onAddFirstGuest={() => setShowAddGuestModal(true)} />
//       ) : (
//         <AnimatePresence>
//           <motion.div 
//             className="grid gap-4 md:grid-cols-1 lg:grid-cols-2"
//             layout
//           >
//             {guests.map((guest, index) => (
//               <div key={guest.id || index} id={`guest-card-${index}`}>
//                 <GuestCard
//                   guest={guest}
//                   index={index}
//                   onUpdate={updateGuest}
//                   onRemove={removeGuest}
//                   onSendInvite={openInviteModal}
//                   allGuests={guests}
//                   onMoveToNextGuest={moveToNextGuest}
//                 />
//               </div>
//             ))}
//           </motion.div>
//         </AnimatePresence>
//       )}

//       {/* Navigation buttons */}
//       <div className="flex space-x-3 mt-8">
//         <motion.button 
//           type="button" 
//           onClick={onBack}
//           className="flex-1 py-3 border border-primary-800 dark:border-primary-600 text-primary-800 dark:text-primary-400 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-300"
//           whileHover={{ scale: 1.02 }}
//           whileTap={{ scale: 0.98 }}
//         >
//           Back
//         </motion.button>
//         <motion.button 
//           type="button" 
//           onClick={() => {
//             if (validateGuests()) {
//               onContinue();
//             }
//           }}
//           className="flex-1 py-3 bg-primary-800 hover:bg-primary-900 dark:bg-primary-600 dark:hover:bg-primary-500 text-white rounded-md transition-colors duration-300 shadow-sm"
//           whileHover={{ scale: 1.02 }}
//           whileTap={{ scale: 0.98 }}
//         >
//           Continue
//         </motion.button>
//       </div>

//       {/* Modals */}
//       <AddGuestModal 
//         isOpen={showAddGuestModal}
//         onClose={() => setShowAddGuestModal(false)}
//         newGuest={newGuest}
//         onGuestChange={handleNewGuestChange}
//         onAddGuest={addGuest}
//       />

//       <InviteModal 
//         isOpen={showInviteModal}
//         onClose={() => setShowInviteModal(false)}
//         guest={selectedGuest}
//         onSendInvite={sendInvite}
//         onMoveToNextGuest={moveToNextGuest}
//       />
//     </motion.div>
//   );
// };

// export default GuestManagement;
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserPlus } from 'lucide-react';

// Import sub-components
import GuestCard from './GuestCard';
import InviteModal from './InviteModal';
import AddGuestModal from './AddGuestModal';
import EmptyGuests from './EmptyGuests';

const GuestManagement = ({ guests, setGuests, onBack, onContinue }) => {
  const [showAddGuestModal, setShowAddGuestModal] = useState(false);
  const [newGuest, setNewGuest] = useState({ 
    name: '', 
    relationship: '', 
    contactMethod: '', 
    contactValue: '', 
    mealPreference: '' 
  });
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [selectedGuest, setSelectedGuest] = useState(null);

  // Validate all guest entries before continuing
  const validateGuests = () => {
    let allValid = true;
    
    // Simple validation: just make sure we have guests and they have names
    if (guests.length === 0) {
      return true; // No guests is valid
    }
    
    // Check that all guests have at least a name
    for (const guest of guests) {
      if (!guest.name || guest.name.trim() === '') {
        allValid = false;
        break;
      }
    }
    
    return allValid;
  };

  // Add a new guest to the list
  const addGuest = () => {
    if (newGuest.name.trim()) {
      setGuests([...guests, { ...newGuest, id: Date.now() }]);
      setNewGuest({ 
        name: '', 
        relationship: '', 
        contactMethod: '', 
        contactValue: '', 
        mealPreference: '' 
      });
      setShowAddGuestModal(false);
    }
  };

  // Remove a guest from the list
  const removeGuest = (index) => {
    const updatedGuests = [...guests];
    updatedGuests.splice(index, 1);
    setGuests(updatedGuests);
  };

  // Update a guest's information
  const updateGuest = (index, updatedGuest) => {
    const updatedGuests = [...guests];
    updatedGuests[index] = updatedGuest;
    setGuests(updatedGuests);
  };

  // Open the invite modal for a specific guest
  const openInviteModal = (index) => {
    setSelectedGuest({ ...guests[index], index });
    setShowInviteModal(true);
  };

  // Send invite to a guest
  const sendInvite = (data) => {
    const { guestIndex, contactMethod, contactValue } = data;
    
    // Update guest with contact information
    const updatedGuests = [...guests];
    updatedGuests[guestIndex] = {
      ...updatedGuests[guestIndex],
      contactMethod,
      contactValue,
      inviteSent: true
    };
    
    setGuests(updatedGuests);
  };

  // Find the next unfilled guest
  const findNextUnfilledGuest = (currentIndex, mode) => {
    // Start looking from the next guest
    let startIndex = currentIndex + 1;
    
    // If we're at the end, wrap around to the beginning
    if (startIndex >= guests.length) {
      startIndex = 0;
    }
    
    // Loop through all guests starting from startIndex
    for (let i = 0; i < guests.length; i++) {
      const index = (startIndex + i) % guests.length;
      const guest = guests[index];
      
      // Skip the current guest
      if (index === currentIndex) continue;
      
      // Define what makes a guest "unfilled" based on mode
      let isUnfilled = false;
      
      if (mode === 'edit') {
        // For edit mode, consider a guest unfilled if basic info is missing
        isUnfilled = !guest.name || !guest.relationship || !guest.mealPreference;
      } else if (mode === 'invite') {
        // For invite mode, consider a guest unfilled if no invite has been sent
        isUnfilled = !guest.inviteSent;
      }
      
      if (isUnfilled) {
        return index; // Return the index of the next unfilled guest
      }
    }
    
    // If we've gone through all guests and found none unfilled, return null
    return null;
  };

  // Handle moving to the next unfilled guest
  const moveToNextGuest = (currentIndex, mode) => {
    const nextGuestIndex = findNextUnfilledGuest(currentIndex, mode);
    
    if (nextGuestIndex !== null) {
      // Scroll to the next guest card
      const nextGuestElement = document.getElementById(`guest-card-${nextGuestIndex}`);
      if (nextGuestElement) {
        nextGuestElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      
      // Automatically open the appropriate form for the next guest
      if (mode === 'edit') {
        // Open the edit form for the next guest
        // We'll modify the guests array to mark this guest as being edited
        const updatedGuests = [...guests];
        // Update the next guest to have an "isBeingEdited" flag
        updatedGuests[nextGuestIndex] = {
          ...updatedGuests[nextGuestIndex],
          isBeingEdited: true
        };
        setGuests(updatedGuests);
      } else if (mode === 'invite') {
        // Open the invite modal for the next guest
        setSelectedGuest({ ...guests[nextGuestIndex], index: nextGuestIndex });
        setShowInviteModal(true);
      }
    } else {
      // No unfilled guests left, show a completion message
      alert("All guests have been processed! You can now proceed to the next step.");
    }
  };

  // Handle input changes for new guest
  const handleNewGuestChange = (e) => {
    const { name, value } = e.target;
    setNewGuest(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <motion.div 
      className="space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Header section */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-800 dark:text-neutral-100">Guest Information</h2>
          <p className="text-sm text-gray-500 dark:text-neutral-400 mt-1">
            Add your guests or invite them to fill in their details
          </p>
        </div>
        <motion.button
          type="button"
          onClick={() => setShowAddGuestModal(true)}
          className="flex items-center gap-2 py-2 px-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 transition-colors duration-300 shadow-sm"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <UserPlus size={18} />
          <span>Add Guest</span>
        </motion.button>
      </div>

      {/* Guest list or empty state */}
      {guests.length === 0 ? (
        <EmptyGuests onAddFirstGuest={() => setShowAddGuestModal(true)} />
      ) : (
        <AnimatePresence>
          <motion.div 
            className="grid gap-4 md:grid-cols-1 lg:grid-cols-2"
            layout
          >
            {guests.map((guest, index) => (
              <div key={guest.id || index} id={`guest-card-${index}`}>
                <GuestCard
                  guest={guest}
                  index={index}
                  onUpdate={updateGuest}
                  onRemove={removeGuest}
                  onSendInvite={openInviteModal}
                  allGuests={guests}
                  onMoveToNextGuest={moveToNextGuest}
                />
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      )}

      {/* Navigation buttons */}
      <div className="flex space-x-3 mt-8">
        <motion.button 
          type="button" 
          onClick={onBack}
          className="flex-1 py-3 border border-primary-800 dark:border-primary-600 text-primary-800 dark:text-primary-400 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-300"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Back
        </motion.button>
        <motion.button 
          type="button" 
          onClick={() => {
            if (validateGuests()) {
              onContinue();
            }
          }}
          className="flex-1 py-3 bg-primary-800 hover:bg-primary-900 dark:bg-primary-600 dark:hover:bg-primary-500 text-white rounded-md transition-colors duration-300 shadow-sm"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Continue
        </motion.button>
      </div>

      {/* Modals */}
      <AddGuestModal 
        isOpen={showAddGuestModal}
        onClose={() => setShowAddGuestModal(false)}
        newGuest={newGuest}
        onGuestChange={handleNewGuestChange}
        onAddGuest={addGuest}
      />

      <InviteModal 
        isOpen={showInviteModal}
        onClose={() => setShowInviteModal(false)}
        guest={selectedGuest}
        onSendInvite={sendInvite}
        onMoveToNextGuest={moveToNextGuest}
      />
    </motion.div>
  );
};

export default GuestManagement;