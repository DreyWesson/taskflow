

// // import React, { useState, useEffect } from 'react';
// // import { motion, AnimatePresence } from 'framer-motion';
// // import { X, AlertCircle, Mail, User, Utensils, Heart, Send, Plus, UserPlus, Edit, Trash2, Copy, Check } from 'lucide-react';

// // // Guest Management Component
// // export const GuestManagement = ({ guests, setGuests, onBack, onContinue }) => {
// //   const [errors, setErrors] = useState({});
// //   const [sendingInvite, setSendingInvite] = useState(false);
// //   const [inviteEmail, setInviteEmail] = useState('');
// //   const [selectedGuest, setSelectedGuest] = useState(null);
// //   const [showInviteModal, setShowInviteModal] = useState(false);
// //   const [inviteSent, setInviteSent] = useState(false);
// //   const [showAddGuestModal, setShowAddGuestModal] = useState(false);
// //   const [newGuest, setNewGuest] = useState({ name: '', relationship: '', email: '', meal: '' });
// //   const [copySuccess, setCopySuccess] = useState(false);

// //   // Validate all guest entries
// //   const validateGuests = () => {
// //     const newErrors = {};
// //     let isValid = true;

// //     guests.forEach((guest, index) => {
// //       if (!guest.name.trim()) {
// //         newErrors[`guestName${index}`] = 'Guest name is required';
// //         isValid = false;
// //       }

// //       if (!guest.relationship) {
// //         newErrors[`guestRelationship${index}`] = 'Relationship is required';
// //         isValid = false;
// //       }

// //       if (!guest.meal) {
// //         newErrors[`guestMeal${index}`] = 'Meal preference is required';
// //         isValid = false;
// //       }
// //     });

// //     setErrors(newErrors);
// //     return isValid;
// //   };

// //   // Handle input changes for guests
// //   const handleGuestInputChange = (e, index) => {
// //     const { name, value } = e.target;
// //     const updatedGuests = [...guests];
// //     updatedGuests[index] = {
// //       ...updatedGuests[index],
// //       [name]: value
// //     };
// //     setGuests(updatedGuests);

// //     // Clear error for this field if any
// //     if (errors[`guest${name.charAt(0).toUpperCase() + name.slice(1)}${index}`]) {
// //       setErrors(prev => ({
// //         ...prev,
// //         [`guest${name.charAt(0).toUpperCase() + name.slice(1)}${index}`]: null
// //       }));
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

// //   // Add a new guest to the list
// //   const addGuest = () => {
// //     if (newGuest.name.trim() && newGuest.relationship) {
// //       setGuests(prev => [...prev, { ...newGuest }]);
// //       setNewGuest({ name: '', relationship: '', email: '', meal: '' });
// //       setShowAddGuestModal(false);
// //     }
// //   };

// //   // Remove a guest from the list
// //   const removeGuest = (index) => {
// //     const updatedGuests = [...guests];
// //     updatedGuests.splice(index, 1);
// //     setGuests(updatedGuests);
// //   };

// //   // Open invite modal for a specific guest
// //   const openInviteModal = (guest, index) => {
// //     setSelectedGuest({ ...guest, index });
// //     setInviteEmail(guest.email || '');
// //     setShowInviteModal(true);
// //     setInviteSent(false);
// //   };

// //   // Send invite to a guest
// //   const sendInvite = () => {
// //     if (!inviteEmail.trim() || !/\S+@\S+\.\S+/.test(inviteEmail)) {
// //       // Email validation
// //       return;
// //     }

// //     setSendingInvite(true);
    
// //     // Update guest email in state
// //     const updatedGuests = [...guests];
// //     updatedGuests[selectedGuest.index] = {
// //       ...updatedGuests[selectedGuest.index],
// //       email: inviteEmail
// //     };
// //     setGuests(updatedGuests);

// //     // Simulate API call
// //     setTimeout(() => {
// //       setSendingInvite(false);
// //       setInviteSent(true);
      
// //       // Close modal after delay
// //       setTimeout(() => {
// //         setShowInviteModal(false);
// //       }, 2000);
// //     }, 1500);
// //   };

// //   // Generate invite link for clipboard
// //   const generateInviteLink = (guestName) => {
// //     const baseUrl = window.location.origin;
// //     return `${baseUrl}/rsvp?guest=${encodeURIComponent(guestName)}&id=${Math.random().toString(36).substr(2, 9)}`;
// //   };

// //   // Copy invite link to clipboard
// //   const copyInviteLink = (guestName) => {
// //     const link = generateInviteLink(guestName);
// //     navigator.clipboard.writeText(link).then(() => {
// //       setCopySuccess(true);
// //       setTimeout(() => setCopySuccess(false), 2000);
// //     });
// //   };

// //   return (
// //     <motion.div 
// //       className="space-y-6"
// //       initial={{ opacity: 0 }}
// //       animate={{ opacity: 1 }}
// //       exit={{ opacity: 0 }}
// //     >
// //       <div className="flex items-center justify-between mb-4">
// //         <h2 className="text-xl font-semibold text-gray-800 dark:text-neutral-100">Guest Information</h2>
// //         <motion.button
// //           type="button"
// //           onClick={() => setShowAddGuestModal(true)}
// //           className="flex items-center gap-2 py-2 px-4 bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-400 rounded-lg hover:bg-primary-200 dark:hover:bg-primary-900/50 transition-colors duration-300"
// //           whileHover={{ scale: 1.03 }}
// //           whileTap={{ scale: 0.97 }}
// //         >
// //           <UserPlus size={18} />
// //           <span>Add Guest</span>
// //         </motion.button>
// //       </div>

// //       {guests.length === 0 ? (
// //         <motion.div
// //           className="text-center py-10 bg-gray-50 dark:bg-neutral-800/50 rounded-lg border-2 border-dashed border-gray-300 dark:border-neutral-700"
// //           initial={{ opacity: 0, y: 10 }}
// //           animate={{ opacity: 1, y: 0 }}
// //         >
// //           <UserPlus size={40} className="mx-auto text-gray-400 dark:text-neutral-500 mb-4" />
// //           <h3 className="text-lg font-medium text-gray-700 dark:text-neutral-300 mb-2">No guests added yet</h3>
// //           <p className="text-gray-500 dark:text-neutral-400 max-w-md mx-auto mb-6">
// //             Add your guests and their details, or send them an invite to fill in their information themselves.
// //           </p>
// //           <motion.button
// //             onClick={() => setShowAddGuestModal(true)}
// //             className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-500 transition-colors"
// //             whileHover={{ scale: 1.05 }}
// //             whileTap={{ scale: 0.95 }}
// //           >
// //             Add First Guest
// //           </motion.button>
// //         </motion.div>
// //       ) : (
// //         <div className="grid gap-4 md:grid-cols-2">
// //           {guests.map((guest, index) => (
// //             <motion.div 
// //               key={index}
// //               className="bg-white dark:bg-neutral-800 rounded-lg shadow-md overflow-hidden border border-gray-100 dark:border-neutral-700"
// //               initial={{ opacity: 0, y: 20 }}
// //               animate={{ opacity: 1, y: 0 }}
// //               transition={{ duration: 0.3, delay: index * 0.1 }}
// //               layout
// //             >
// //               <div className="bg-primary-50 dark:bg-primary-900/30 px-4 py-3 flex justify-between items-center">
// //                 <h3 className="font-medium text-primary-800 dark:text-primary-400">
// //                   {guest.name || `Guest ${index + 1}`}
// //                 </h3>
// //                 <div className="flex items-center gap-1">
// //                   <motion.button
// //                     onClick={() => removeGuest(index)}
// //                     className="p-1 text-gray-500 dark:text-neutral-400 hover:text-red-500 dark:hover:text-red-400 rounded-full hover:bg-gray-100 dark:hover:bg-neutral-700"
// //                     whileHover={{ scale: 1.1 }}
// //                     whileTap={{ scale: 0.9 }}
// //                     title="Remove guest"
// //                   >
// //                     <Trash2 size={16} />
// //                   </motion.button>
// //                 </div>
// //               </div>

// //               <div className="p-4">
// //                 {/* Guest fields */}
// //                 <div className="space-y-4">
// //                   {/* Name field */}
// //                   <div>
// //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// //                       Full Name
// //                     </label>
// //                     <div className={`flex items-center border ${
// //                       errors[`guestName${index}`] 
// //                         ? 'border-red-400' 
// //                         : 'border-gray-300 dark:border-neutral-600'
// //                       } rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors`}
// //                     >
// //                       <User size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// //                       <input
// //                         type="text"
// //                         name="name"
// //                         value={guest.name}
// //                         onChange={(e) => handleGuestInputChange(e, index)}
// //                         placeholder="Enter guest name"
// //                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
// //                       />
// //                     </div>
// //                     {errors[`guestName${index}`] && (
// //                       <div className="flex items-center text-red-500 text-xs mt-1">
// //                         <AlertCircle size={12} className="mr-1" />
// //                         <span>{errors[`guestName${index}`]}</span>
// //                       </div>
// //                     )}
// //                   </div>

// //                   {/* Relationship field */}
// //                   <div>
// //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// //                       Relationship
// //                     </label>
// //                     <div className={`flex items-center border ${
// //                       errors[`guestRelationship${index}`] 
// //                         ? 'border-red-400' 
// //                         : 'border-gray-300 dark:border-neutral-600'
// //                       } rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors`}
// //                     >
// //                       <Heart size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// //                       <select
// //                         name="relationship"
// //                         value={guest.relationship}
// //                         onChange={(e) => handleGuestInputChange(e, index)}
// //                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 appearance-none"
// //                       >
// //                         <option value="" disabled className="text-gray-500 dark:text-neutral-400">Select relationship</option>
// //                         <option value="Spouse/Partner">Spouse/Partner</option>
// //                         <option value="Child">Child</option>
// //                         <option value="Parent">Parent</option>
// //                         <option value="Family Member">Family Member</option>
// //                         <option value="Friend">Friend</option>
// //                         <option value="Colleague">Colleague</option>
// //                       </select>
// //                     </div>
// //                     {errors[`guestRelationship${index}`] && (
// //                       <div className="flex items-center text-red-500 text-xs mt-1">
// //                         <AlertCircle size={12} className="mr-1" />
// //                         <span>{errors[`guestRelationship${index}`]}</span>
// //                       </div>
// //                     )}
// //                   </div>

// //                   {/* Meal Preference field */}
// //                   <div>
// //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// //                       Meal Preference
// //                     </label>
// //                     <div className={`flex items-center border ${
// //                       errors[`guestMeal${index}`] 
// //                         ? 'border-red-400' 
// //                         : 'border-gray-300 dark:border-neutral-600'
// //                       } rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors`}
// //                     >
// //                       <Utensils size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// //                       <select
// //                         name="meal"
// //                         value={guest.meal}
// //                         onChange={(e) => handleGuestInputChange(e, index)}
// //                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 appearance-none"
// //                       >
// //                         <option value="" disabled className="text-gray-500 dark:text-neutral-400">Select meal preference</option>
// //                         <option value="Nigerian (Jollof Rice)">Nigerian (Jollof Rice)</option>
// //                         <option value="Nigerian (Moi Moi)">Nigerian (Moi Moi)</option>
// //                         <option value="Nigerian (Swallow & Soup)">Nigerian (Swallow & Soup)</option>
// //                         <option value="Continental (Grilled Chicken)">Continental (Grilled Chicken)</option>
// //                         <option value="Continental (Salad)">Continental (Salad)</option>
// //                         <option value="Vegetarian">Vegetarian</option>
// //                       </select>
// //                     </div>
// //                     {errors[`guestMeal${index}`] && (
// //                       <div className="flex items-center text-red-500 text-xs mt-1">
// //                         <AlertCircle size={12} className="mr-1" />
// //                         <span>{errors[`guestMeal${index}`]}</span>
// //                       </div>
// //                     )}
// //                   </div>
// //                 </div>

// //                 {/* Send invite option */}
// //                 <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-100 dark:border-neutral-700">
// //                   <div className="text-xs text-gray-500 dark:text-neutral-400">
// //                     {guest.email ? (
// //                       <span className="flex items-center">
// //                         <Mail size={14} className="mr-1" />
// //                         {guest.email}
// //                       </span>
// //                     ) : "Let your guest fill their own details"}
// //                   </div>
                  
// //                   <div className="flex gap-2">
// //                     <motion.button
// //                       onClick={() => copyInviteLink(guest.name || `Guest${index + 1}`)}
// //                       className={`p-1.5 rounded-md text-gray-500 dark:text-neutral-400 hover:bg-gray-100 dark:hover:bg-neutral-700 transition-colors ${
// //                         copySuccess ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' : ''
// //                       }`}
// //                       whileHover={{ scale: 1.05 }}
// //                       whileTap={{ scale: 0.95 }}
// //                       title="Copy invite link"
// //                     >
// //                       {copySuccess ? <Check size={16} /> : <Copy size={16} />}
// //                     </motion.button>
                    
// //                     <motion.button
// //                       onClick={() => openInviteModal(guest, index)}
// //                       className="py-1 px-2 flex items-center gap-1 bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-400 rounded-md hover:bg-primary-200 dark:hover:bg-primary-900/50 transition-colors text-xs font-medium"
// //                       whileHover={{ scale: 1.05 }}
// //                       whileTap={{ scale: 0.95 }}
// //                     >
// //                       <Send size={14} />
// //                       <span>Invite</span>
// //                     </motion.button>
// //                   </div>
// //                 </div>
// //               </div>
// //             </motion.div>
// //           ))}
// //         </div>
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
// //           className="flex-1 py-3 bg-primary-800 hover:bg-primary-900 dark:bg-primary-600 dark:hover:bg-primary-500 text-white rounded-md transition-colors duration-300"
// //           whileHover={{ scale: 1.02 }}
// //           whileTap={{ scale: 0.98 }}
// //         >
// //           Continue
// //         </motion.button>
// //       </div>

// //       {/* Add Guest Modal */}
// //       <AnimatePresence>
// //         {showAddGuestModal && (
// //           <motion.div
// //             className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50 p-4"
// //             initial={{ opacity: 0 }}
// //             animate={{ opacity: 1 }}
// //             exit={{ opacity: 0 }}
// //             onClick={() => setShowAddGuestModal(false)}
// //           >
// //             <motion.div 
// //               className="bg-white dark:bg-neutral-900 rounded-xl shadow-xl max-w-md w-full p-6"
// //               initial={{ scale: 0.9, opacity: 0 }}
// //               animate={{ scale: 1, opacity: 1 }}
// //               exit={{ scale: 0.9, opacity: 0 }}
// //               onClick={e => e.stopPropagation()}
// //             >
// //               <div className="flex justify-between items-center mb-4">
// //                 <h3 className="text-xl font-semibold text-gray-800 dark:text-neutral-100">Add New Guest</h3>
// //                 <motion.button
// //                   onClick={() => setShowAddGuestModal(false)}
// //                   className="text-gray-500 dark:text-neutral-400 hover:text-gray-800 dark:hover:text-neutral-100"
// //                   whileHover={{ scale: 1.1 }}
// //                   whileTap={{ scale: 0.9 }}
// //                 >
// //                   <X size={20} />
// //                 </motion.button>
// //               </div>

// //               <div className="space-y-4">
// //                 {/* Name field */}
// //                 <div>
// //                   <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
// //                     Full Name
// //                   </label>
// //                   <input
// //                     type="text"
// //                     name="name"
// //                     value={newGuest.name}
// //                     onChange={handleNewGuestChange}
// //                     placeholder="Enter guest name"
// //                     className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-500"
// //                   />
// //                 </div>

// //                 {/* Email field */}
// //                 <div>
// //                   <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
// //                     Email Address (Optional)
// //                   </label>
// //                   <input
// //                     type="email"
// //                     name="email"
// //                     value={newGuest.email}
// //                     onChange={handleNewGuestChange}
// //                     placeholder="Enter guest email"
// //                     className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-500"
// //                   />
// //                 </div>

// //                 {/* Relationship dropdown */}
// //                 <div>
// //                   <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
// //                     Relationship
// //                   </label>
// //                   <select
// //                     name="relationship"
// //                     value={newGuest.relationship}
// //                     onChange={handleNewGuestChange}
// //                     className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-500 appearance-none"
// //                   >
// //                     <option value="" disabled>Select relationship</option>
// //                     <option value="Spouse/Partner">Spouse/Partner</option>
// //                     <option value="Child">Child</option>
// //                     <option value="Parent">Parent</option>
// //                     <option value="Family Member">Family Member</option>
// //                     <option value="Friend">Friend</option>
// //                     <option value="Colleague">Colleague</option>
// //                   </select>
// //                 </div>

// //                 {/* Meal Preference dropdown */}
// //                 <div>
// //                   <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
// //                     Meal Preference (Optional)
// //                   </label>
// //                   <select
// //                     name="meal"
// //                     value={newGuest.meal}
// //                     onChange={handleNewGuestChange}
// //                     className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-500 appearance-none"
// //                   >
// //                     <option value="" disabled>Select meal preference</option>
// //                     <option value="Nigerian (Jollof Rice)">Nigerian (Jollof Rice)</option>
// //                     <option value="Nigerian (Moi Moi)">Nigerian (Moi Moi)</option>
// //                     <option value="Nigerian (Swallow & Soup)">Nigerian (Swallow & Soup)</option>
// //                     <option value="Continental (Grilled Chicken)">Continental (Grilled Chicken)</option>
// //                     <option value="Continental (Salad)">Continental (Salad)</option>
// //                     <option value="Vegetarian">Vegetarian</option>
// //                   </select>
// //                 </div>
// //               </div>

// //               <div className="flex justify-end mt-6 space-x-3">
// //                 <motion.button
// //                   onClick={() => setShowAddGuestModal(false)}
// //                   className="px-4 py-2 border border-gray-300 dark:border-neutral-600 text-gray-700 dark:text-neutral-300 rounded-md hover:bg-gray-50 dark:hover:bg-neutral-800 transition-colors"
// //                   whileHover={{ scale: 1.02 }}
// //                   whileTap={{ scale: 0.98 }}
// //                 >
// //                   Cancel
// //                 </motion.button>
// //                 <motion.button
// //                   onClick={addGuest}
// //                   className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-500 transition-colors"
// //                   whileHover={{ scale: 1.02 }}
// //                   whileTap={{ scale: 0.98 }}
// //                   disabled={!newGuest.name || !newGuest.relationship}
// //                 >
// //                   Add Guest
// //                 </motion.button>
// //               </div>
// //             </motion.div>
// //           </motion.div>
// //         )}
// //       </AnimatePresence>

// //       {/* Send Invite Modal */}
// //       <AnimatePresence>
// //         {showInviteModal && (
// //           <motion.div
// //             className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50 p-4"
// //             initial={{ opacity: 0 }}
// //             animate={{ opacity: 1 }}
// //             exit={{ opacity: 0 }}
// //             onClick={() => setShowInviteModal(false)}
// //           >
// //             <motion.div 
// //               className="bg-white dark:bg-neutral-900 rounded-xl shadow-xl max-w-md w-full p-6"
// //               initial={{ scale: 0.9, opacity: 0 }}
// //               animate={{ scale: 1, opacity: 1 }}
// //               exit={{ scale: 0.9, opacity: 0 }}
// //               onClick={e => e.stopPropagation()}
// //             >
// //               {inviteSent ? (
// //                 <div className="text-center py-8">
// //                   <motion.div
// //                     className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4"
// //                     initial={{ scale: 0 }}
// //                     animate={{ scale: 1 }}
// //                     transition={{ type: 'spring', stiffness: 200 }}
// //                   >
// //                     <Check size={32} className="text-green-600 dark:text-green-400" />
// //                   </motion.div>
// //                   <h3 className="text-xl font-semibold text-gray-800 dark:text-neutral-100 mb-2">Invitation Sent!</h3>
// //                   <p className="text-gray-600 dark:text-neutral-400">
// //                     {selectedGuest?.name || 'Your guest'} will receive an email with instructions to complete their RSVP.
// //                   </p>
// //                 </div>
// //               ) : (
// //                 <>
// //                   <div className="flex justify-between items-center mb-4">
// //                     <h3 className="text-xl font-semibold text-gray-800 dark:text-neutral-100">
// //                       Send Invite to {selectedGuest?.name || 'Guest'}
// //                     </h3>
// //                     <motion.button
// //                       onClick={() => setShowInviteModal(false)}
// //                       className="text-gray-500 dark:text-neutral-400 hover:text-gray-800 dark:hover:text-neutral-100"
// //                       whileHover={{ scale: 1.1 }}
// //                       whileTap={{ scale: 0.9 }}
// //                     >
// //                       <X size={20} />
// //                     </motion.button>
// //                   </div>

// //                   <p className="text-gray-600 dark:text-neutral-400 mb-4">
// //                     Send an invitation to your guest to fill in their own details, meal preferences, and confirm their attendance.
// //                   </p>

// //                   <div className="space-y-4">
// //                     <div>
// //                       <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
// //                         Guest Email
// //                       </label>
// //                       <input
// //                         type="email"
// //                         value={inviteEmail}
// //                         onChange={(e) => setInviteEmail(e.target.value)}
// //                         placeholder="Enter email address"
// //                         className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-500"
// //                       />
// //                     </div>
// //                   </div>

// //                   <div className="flex justify-end mt-6 space-x-3">
// //                     <motion.button
// //                       onClick={() => setShowInviteModal(false)}
// //                       className="px-4 py-2 border border-gray-300 dark:border-neutral-600 text-gray-700 dark:text-neutral-300 rounded-md hover:bg-gray-50 dark:hover:bg-neutral-800 transition-colors"
// //                       whileHover={{ scale: 1.02 }}
// //                       whileTap={{ scale: 0.98 }}
// //                     >
// //                       Cancel
// //                     </motion.button>
// //                     <motion.button
// //                       onClick={sendInvite}
// //                       className={`px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-500 transition-colors flex items-center ${
// //                         sendingInvite ? 'opacity-75 cursor-not-allowed' : ''
// //                       }`}
// //                       whileHover={!sendingInvite ? { scale: 1.02 } : {}}
// //                       whileTap={!sendingInvite ? { scale: 0.98 } : {}}
// //                       disabled={sendingInvite || !inviteEmail}
// //                     >
// //                       {sendingInvite ? (
// //                         <>
// //                           <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
// //                             <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
// //                             <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
// //                           </svg>
// //                           Sending Invite...
// //                         </>
// //                       ) : (
// //                         <>
// //                           <Send size={16} className="mr-2" />
// //                           Send Invite
// //                         </>
// //                       )}
// //                     </motion.button>
// //                   </div>
// //                 </>
// //               )}
// //             </motion.div>
// //           </motion.div>
// //         )}
// //       </AnimatePresence>
// //     </motion.div>
// //   );
// // };

// // // Main RSVP Form with steps
// // export const RSVPForm = ({ onClose }) => {
// //   const [step, setStep] = useState(1);
// //   const [formData, setFormData] = useState({
// //     fullName: '',
// //     email: '',
// //     attendance: 'Yes',
// //     connection: '',
// //     guestCount: 0,
// //     meal: '',
// //     guests: []
// //   });
// //   const [errors, setErrors] = useState({});
// //   const [isSubmitting, setIsSubmitting] = useState(false);
// //   const [submissionStatus, setSubmissionStatus] = useState(null);

// //   // Reset errors when form data changes
// //   useEffect(() => {
// //     setErrors({});
// //   }, [formData]);

// //   // Validation for step 1
// //   const validateStepOne = () => {
// //     const newErrors = {};

// //     // Validate full name
// //     if (!formData.fullName.trim()) {
// //       newErrors.fullName = 'Full name is required';
// //     } else if (formData.fullName.trim().length < 2) {
// //       newErrors.fullName = 'Full name must be at least 2 characters';
// //     }

// //     // Validate email
// //     if (!formData.email.trim()) {
// //       newErrors.email = 'Email is required';
// //     } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
// //       newErrors.email = 'Please enter a valid email address';
// //     }

// //     // Validate connection
// //     if (!formData.connection) {
// //       newErrors.connection = 'Please select how you know the couple';
// //     }

// //     // Validate meal preference
// //     if (!formData.meal) {
// //       newErrors.meal = 'Please select a meal preference';
// //     }

// //     setErrors(newErrors);
// //     return Object.keys(newErrors).length === 0;
// //   };

// //   const handleInputChange = (e) => {
// //     const { id, value, name } = e.target;

// //     // Handle main form inputs
// //     setFormData(prev => ({
// //       ...prev,
// //       [id || name]: value
// //     }));

// //     // Clear error for this field if any
// //     if (errors[id || name]) {
// //       setErrors(prev => ({
// //         ...prev,
// //         [id || name]: null
// //       }));
// //     }
// //   };

// //   const incrementGuests = () => {
// //     if (formData.guestCount < 5) {  // Limit to 5 guests
// //       setFormData(prev => ({
// //         ...prev,
// //         guestCount: prev.guestCount + 1,
// //         guests: [...prev.guests, { name: '', relationship: '', email: '', meal: '' }]
// //       }));
// //     }
// //   };

// //   const decrementGuests = () => {
// //     if (formData.guestCount > 0) {
// //       setFormData(prev => ({
// //         ...prev,
// //         guestCount: prev.guestCount - 1,
// //         guests: prev.guests.slice(0, -1)
// //       }));
// //     }
// //   };

// //   const continueToGuests = () => {
// //     // Validate first step
// //     if (!validateStepOne()) return;

// //     // If no guests, submit directly
// //     if (formData.guestCount === 0) {
// //       submitRSVP();
// //     } else {
// //       setStep(2);
// //     }
// //   };

// //   const submitRSVP = async () => {
// //     // Prevent multiple submissions
// //     if (isSubmitting) return;

// //     setIsSubmitting(true);
// //     setSubmissionStatus(null);

// //     try {
// //       // Simulate API call
// //       await new Promise(resolve => setTimeout(resolve, 1500));

// //       // In a real app, replace with actual API submission
// //       console.log('RSVP Submitted:', formData);

// //       // Move to success step
// //       setStep(3);
// //       setSubmissionStatus('success');
// //     } catch (error) {
// //       console.error('RSVP Submission Error:', error);
// //       setSubmissionStatus('error');
// //     } finally {
// //       setIsSubmitting(false);
// //     }
// //   };

// //   // Render progress dots
// //   const renderProgressDots = () => (
// //     <div className="flex justify-center space-x-2 mb-5">
// //       {[1, 2, 3].map((dot) => (
// //         <motion.div 
// //           key={dot} 
// //           className={`w-2 h-2 rounded-full ${
// //             step === dot ? 'bg-white' : 'bg-primary-100/30 dark:bg-primary-700/30'
// //           }`}
// //           initial={false}
// //           animate={step === dot ? { scale: 1.2 } : { scale: 1 }}
// //           transition={{ duration: 0.3 }}
// //         />
// //       ))}
// //     </div>
// //   );

// //   // Render actual step content
// //   const renderStepContent = () => {
// //     switch(step) {
// //       case 1:
// //         return renderStepOne();
// //       case 2:
// //         return (
// //           <GuestManagement 
// //             guests={formData.guests} 
// //             setGuests={(newGuests) => setFormData(prev => ({ ...prev, guests: newGuests }))}
// //             onBack={() => setStep(1)}
// //             onContinue={submitRSVP}
// //           />
// //         );
// //       case 3:
// //         return renderSuccessStep();
// //       default:
// //         return null;
// //     }
// //   };

// //   // Step 1 Render - Personal Information
// //   const renderStepOne = () => (
// //     <div className="space-y-6">
// //       {/* Full Name Input */}
// //       <div>
// //         <label 
// //           htmlFor="fullName" 
// //           className="block mb-2 text-sm font-medium text-gray-700 dark:text-neutral-200"
// //         >
// //           Your Name
// //         </label>
// //         <div 
// //           className={`flex items-center border ${
// //             errors.fullName 
// //               ? 'border-red-400' 
// //               : 'border-gray-300 dark:border-neutral-600'
// //           } rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors`}
// //         >
// //           <User 
// //             size={18} 
// //             className={`${
// //               errors.fullName 
// //                 ? 'text-red-400' 
// //                 : 'text-gray-400 dark:text-neutral-500'
// //             } mr-2`} 
// //           />
// //           <input 
// //             type="text" 
// //             id="fullName"
// //             value={formData.fullName}
// //             onChange={handleInputChange}
// //             placeholder="Enter your full name" 
// //             className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
// //           />
// //         </div>
// //         {errors.fullName && (
// //           <motion.div
// //             initial={{ opacity: 0, height: 0 }}
// //             animate={{ opacity: 1, height: 'auto' }}
// //             className="flex items-center text-red-500 text-xs mt-1"
// //           >
// //             <AlertCircle size={12} className="mr-1" />
// //             <span>{errors.fullName}</span>
// //           </motion.div>
// //         )}
// //       </div>

// //       {/* Email Input */}
// //       <div>
// //         <label 
// //           htmlFor="email" 
// //           className="block mb-2 text-sm font-medium text-gray-700 dark:text-neutral-200"
// //         >
// //           Email Address
// //         </label>
// //         <div className="text-sm text-gray-500 dark:text-neutral-400 mb-1">
// //           For confirmation and updates
// //         </div>
// //         <div 
// //           className={`flex items-center border ${
// //             errors.email 
// //               ? 'border-red-400' 
// //               : 'border-gray-300 dark:border-neutral-600'
// //           } rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors`}
// //         >
// //           <Mail 
// //             size={18} 
// //             className={`${
// //               errors.email 
// //                 ? 'text-red-400' 
// //                 : 'text-gray-400 dark:text-neutral-500'
// //             } mr-2`} 
// //           />
// //           <input 
// //             type="email" 
// //             id="email"
// //             value={formData.email}
// //             onChange={handleInputChange}
// //             placeholder="Enter your email" 
// //             className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
// //           />
// //         </div>
// //         {errors.email && (
// //           <motion.div
// //             initial={{ opacity: 0, height: 0 }}
// //             animate={{ opacity: 1, height: 'auto' }}
// //             className="flex items-center text-red-500 text-xs mt-1"
// //           >
// //             <AlertCircle size={12} className="mr-1" />
// //             <span>{errors.email}</span>
// //           </motion.div>
// //         )}
// //       </div>

// //       {/* Attendance Toggle */}
// //       <div>
// //         <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-neutral-200">
// //           Will you attend our celebration?
// //         </label>
// //         <div className="flex space-x-2">
// //           {['Yes', 'Maybe', 'No'].map((option) => (
// //             <motion.label 
// //               key={option} 
// //               className="flex-1 relative cursor-pointer"
// //               whileHover={{ scale: 1.02 }}
// //               whileTap={{ scale: 0.98 }}
// //             >
// //               <input 
// //                 type="radio" 
// //                 name="attendance"
// //                 value={option}
// //                 checked={formData.attendance === option}
// //                 onChange={handleInputChange}
// //                 className="absolute opacity-0"
// //               />
// //               <span 
// //                 className={`block text-center py-3 rounded-md border transition-colors duration-300
// //                   ${formData.attendance === option 
// //                     ? 'bg-primary-600 text-white border-primary-800 dark:border-primary-600' 
// //                     : 'border-gray-300 dark:border-neutral-600 hover:border-primary-500 dark:hover:border-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20'}`}
// //               >
// //                 {option}
// //               </span>
// //             </motion.label>
// //           ))}
// //         </div>
// //       </div>

// //       {/* Connection Dropdown */}
// //       <div>
// //         <label 
// //           htmlFor="connection" 
// //           className="block mb-2 text-sm font-medium text-gray-700 dark:text-neutral-200"
// //         >
// //           Your Connection
// //         </label>
// //         <div 
// //           className={`flex items-center border ${
// //             errors.connection 
// //               ? 'border-red-400' 
// //               : 'border-gray-300 dark:border-neutral-600'
// //           } rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors`}
// //         >
// //           <Heart 
// //             size={18} 
// //             className={`${
// //               errors.connection 
// //                 ? 'text-red-400' 
// //                 : 'text-gray-400 dark:text-neutral-500'
// //             } mr-2`} 
// //           />
// //           <select 
// //             id="connection"
// //             value={formData.connection}
// //             onChange={handleInputChange}
// //             className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 appearance-none"
// //           >
// //             <option value="" disabled className="text-gray-500 dark:text-neutral-400">How do you know the couple?</option>
// //             <option value="bride-family" className="text-gray-700 dark:text-neutral-200">Bride's Family</option>
// //             <option value="bride-friend" className="text-gray-700 dark:text-neutral-200">Bride's Friend</option>
// //             <option value="groom-family" className="text-gray-700 dark:text-neutral-200">Groom's Family</option>
// //             <option value="groom-friend" className="text-gray-700 dark:text-neutral-200">Groom's Friend</option>
// //             <option value="colleague" className="text-gray-700 dark:text-neutral-200">Colleague</option>
// //             <option value="other" className="text-gray-700 dark:text-neutral-200">Other</option>
// //           </select>
// //         </div>
// //         {errors.connection && (
// //           <motion.div
// //             initial={{ opacity: 0, height: 0 }}
// //             animate={{ opacity: 1, height: 'auto' }}
// //             className="flex items-center text-red-500 text-xs mt-1"
// //           >
// //             <AlertCircle size={12} className="mr-1" />
// //             <span>{errors.connection}</span>
// //           </motion.div>
// //         )}
// //       </div>

// //       {/* Guests Counter */}
// //       <div>
// //         <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-neutral-200">
// //           Additional Guests
// //         </label>
// //         <div className="flex items-center justify-center space-x-4">
// //           <motion.button 
// //             type="button" 
// //             onClick={decrementGuests}
// //             className="w-10 h-10 rounded-full border border-gray-300 dark:border-neutral-600 flex items-center justify-center hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-300"
// //             disabled={formData.guestCount === 0}
// //             whileHover={formData.guestCount > 0 ? { scale: 1.05 } : {}}
// //             whileTap={formData.guestCount > 0 ? { scale: 0.95 } : {}}
// //           >
// //             -
// //           </motion.button>
// //           <div className="text-2xl font-semibold text-gray-800 dark:text-neutral-100">
// //             {formData.guestCount}
// //           </div>
// //           <motion.button 
// //             type="button" 
// //             onClick={incrementGuests}
// //             className="w-10 h-10 rounded-full border border-gray-300 dark:border-neutral-600 flex items-center justify-center hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-300"
// //             disabled={formData.guestCount >= 5}
// //             whileHover={formData.guestCount < 5 ? { scale: 1.05 } : {}}
// //             whileTap={formData.guestCount < 5 ? { scale: 0.95 } : {}}
// //           >
// //             +
// //           </motion.button>
// //         </div>
// //         {formData.guestCount > 0 && (
// //           <motion.div 
// //             initial={{ opacity: 0, y: -10 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             className="mt-4 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-md text-center"
// //           >
// //             <div className="text-gray-800 dark:text-neutral-100">
// //               You're bringing <strong>{formData.guestCount}</strong> guests with you
// //             </div>
// //             <div className="text-sm text-gray-500 dark:text-neutral-400 mt-1">
// //               Maximum of 5 guests allowed
// //             </div>
// //           </motion.div>
// //         )}
// //       </div>

// //       {/* Meal Preference */}
// //       <div>
// //         <label 
// //           htmlFor="meal" 
// //           className="block mb-2 text-sm font-medium text-gray-700 dark:text-neutral-200"
// //         >
// //           Meal Preference
// //         </label>
// //         <div 
// //           className={`flex items-center border ${
// //             errors.meal 
// //               ? 'border-red-400' 
// //               : 'border-gray-300 dark:border-neutral-600'
// //           } rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors`}
// //         >
// //           <Utensils 
// //             size={18} 
// //             className={`${
// //               errors.meal 
// //                 ? 'text-red-400' 
// //                 : 'text-gray-400 dark:text-neutral-500'
// //             } mr-2`} 
// //           />
// //           <select 
// //             id="meal"
// //             value={formData.meal}
// //             onChange={handleInputChange}
// //             className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 appearance-none"
// //           >
// //             <option value="" disabled className="text-gray-500 dark:text-neutral-400">Select your meal preference</option>
// //             <option value="jollof" className="text-gray-700 dark:text-neutral-200">Nigerian (Jollof Rice)</option>
// //             <option value="moi-moi" className="text-gray-700 dark:text-neutral-200">Nigerian (Moi Moi)</option>
// //             <option value="swallow" className="text-gray-700 dark:text-neutral-200">Nigerian (Swallow & Soup)</option>
// //             <option value="chicken" className="text-gray-700 dark:text-neutral-200">Continental (Grilled Chicken)</option>
// //             <option value="salad" className="text-gray-700 dark:text-neutral-200">Continental (Salad)</option>
// //             <option value="vegetarian" className="text-gray-700 dark:text-neutral-200">Vegetarian</option>
// //           </select>
// //         </div>
// //         {errors.meal && (
// //           <motion.div
// //             initial={{ opacity: 0, height: 0 }}
// //             animate={{ opacity: 1, height: 'auto' }}
// //             className="flex items-center text-red-500 text-xs mt-1"
// //           >
// //             <AlertCircle size={12} className="mr-1" />
// //             <span>{errors.meal}</span>
// //           </motion.div>
// //         )}
// //       </div>

// //       {/* Continue Button */}
// //       <motion.button 
// //         type="button" 
// //         onClick={continueToGuests}
// //         className={`w-full py-3 bg-primary-600 hover:bg-primary-800 dark:bg-primary-600 dark:hover:bg-primary-500 text-white rounded-md transition-colors duration-300 ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
// //         disabled={isSubmitting}
// //         whileHover={!isSubmitting ? { scale: 1.02 } : {}}
// //         whileTap={!isSubmitting ? { scale: 0.98 } : {}}
// //       >
// //         {isSubmitting ? (
// //           <svg className="animate-spin h-5 w-5 text-white mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
// //             <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
// //             <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
// //           </svg>
// //         ) : (
// //           formData.guestCount > 0 ? 'Continue to Guest Details' : 'Submit RSVP'
// //         )}
// //       </motion.button>
// //     </div>
// //   );

// //   // Success Step Render
// //   const renderSuccessStep = () => (
// //     <motion.div 
// //       id="success" 
// //       className="text-center"
// //       initial={{ opacity: 0, scale: 0.9 }}
// //       animate={{ opacity: 1, scale: 1 }}
// //       transition={{ duration: 0.4 }}
// //     >
// //       <motion.div 
// //         className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white mx-auto mb-5"
// //         initial={{ scale: 0 }}
// //         animate={{ scale: 1 }}
// //         transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
// //       >
// //         <CheckCircle2 size={40} />
// //       </motion.div>
      
// //       <h2 className="text-2xl font-semibold mb-3 text-gray-800 dark:text-neutral-100">Thank You!</h2>
// //       <p className="text-gray-600 dark:text-neutral-300 mb-2">Your RSVP has been confirmed.</p>
// //       <p className="text-sm text-gray-500 dark:text-neutral-400 mb-6">We're excited to celebrate with you!</p>
      
// //       <div className="bg-gray-50 dark:bg-neutral-800 rounded-md p-4 mb-6">
// //         <div className="flex justify-between py-2 border-b border-gray-200 dark:border-neutral-700">
// //           <span className="font-medium text-gray-700 dark:text-neutral-300">Name:</span>
// //           <span className="text-gray-800 dark:text-neutral-200">{formData.fullName}</span>
// //         </div>
// //         <div className="flex justify-between py-2 border-b border-gray-200 dark:border-neutral-700">
// //           <span className="font-medium text-gray-700 dark:text-neutral-300">Status:</span>
// //           <span className="text-green-500">{formData.attendance}</span>
// //         </div>
// //         <div className="flex justify-between py-2 border-b border-gray-200 dark:border-neutral-700">
// //           <span className="font-medium text-gray-700 dark:text-neutral-300">Guests:</span>
// //           <span className="text-gray-800 dark:text-neutral-200">{formData.guestCount} additional guests</span>
// //         </div>
// //         <div className="flex justify-between py-2">
// //           <span className="font-medium text-gray-700 dark:text-neutral-300">Meal Choice:</span>
// //           <span className="text-gray-800 dark:text-neutral-200">{formData.meal}</span>
// //         </div>
// //       </div>
      
// //       <motion.button 
// //         type="button" 
// //         className="w-full py-3 bg-primary-800 hover:bg-primary-900 dark:bg-primary-600 dark:hover:bg-primary-500 text-white rounded-md transition-colors duration-300 mb-4"
// //         whileHover={{ scale: 1.02 }}
// //         whileTap={{ scale: 0.98 }}
// //       >
// //         Add to Calendar
// //       </motion.button>
      
// //       <motion.button 
// //         type="button" 
// //         onClick={onClose}
// //         className="text-primary-800 dark:text-primary-400 text-sm hover:bg-primary-50 dark:hover:bg-primary-900/20 px-2 py-1 rounded-md transition-colors duration-300"
// //         whileHover={{ scale: 1.05 }}
// //         whileTap={{ scale: 0.95 }}
// //       >
// //         Close
// //       </motion.button>
// //     </motion.div>
// //   );

// //   return (
// //     <motion.div 
// //       className="bg-white dark:bg-neutral-900 rounded-xl shadow-lg overflow-hidden relative max-w-2xl mx-auto"
// //       initial={{ opacity: 0, y: 20 }}
// //       animate={{ opacity: 1, y: 0 }}
// //       transition={{ duration: 0.4 }}
// //     >
// //       {/* Close button */}
// //       <motion.button 
// //         onClick={onClose}
// //         className="absolute top-4 right-4 z-10 text-gray-600 dark:text-neutral-400 hover:text-primary-800 dark:hover:text-primary-400 transition-colors duration-300"
// //         aria-label="Close RSVP Form"
// //         whileHover={{ scale: 1.1, rotate: 90 }}
// //         whileTap={{ scale: 0.9 }}
// //       >
// //         <X size={24} />
// //       </motion.button>

// //       {/* Header with banner image */}
// //       <div className="relative h-64 bg-gray-800">
// //         <img
// //           src="/api/placeholder/800/500"
// //           alt="Couple"
// //           className="w-full h-full object-cover opacity-60"
// //         />
// //         <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
// //           <h1 className="text-4xl font-serif mb-1">Deborah &</h1>
// //           <h1 className="text-4xl font-serif">Damilare</h1>
// //           <p className="mt-4 tracking-widest">APRIL 26, 2025</p>
// //         </div>
// //       </div>
      
// //       <div className="p-6">
// //         <div className="bg-primary-600 text-white text-center py-5 -mx-6 -mt-6 mb-6">
// //           {renderProgressDots()}
// //           <h2 className="text-xl font-semibold">Please RSVP</h2>
// //           <p className="text-sm opacity-90">Kindly respond by March 26, 2025</p>
// //         </div>
        
// //         {renderStepContent()}
// //       </div>
// //     </motion.div>
// //   );
// // };

// // export default RSVPForm;

// import React, { useState, useEffect } from 'react';
// import { motion } from 'framer-motion';
// import { 
//   X, AlertCircle, Mail, User, Heart, Utensils, Check,
//   MessageCircle,
//   Phone
// } from 'lucide-react';

// // Import sub-components
// import GuestManagement from './GuestManagement';

// const RSVPForm = ({ onClose }) => {
//   const [step, setStep] = useState(1);

//   const [formData, setFormData] = useState({
//     fullName: '',
//     contactMethod: 'email', // Default contact method
//     contactValue: '',       // Email or WhatsApp number
//     attendance: 'Yes',
//     connection: '',
//     guestCount: 0,
//     meal: '',
//     guests: []
//   });
//   const [errors, setErrors] = useState({});
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submissionStatus, setSubmissionStatus] = useState(null);

//   // Reset errors when form data changes
//   useEffect(() => {
//     setErrors({});
//   }, [formData]);

//   const validateStepOne = () => {
//     const newErrors = {};
  
//     // Validate full name
//     if (!formData.fullName.trim()) {
//       newErrors.fullName = 'Full name is required';
//     } else if (formData.fullName.trim().length < 2) {
//       newErrors.fullName = 'Full name must be at least 2 characters';
//     }
  
//     // Validate contact value based on method
//     if (!formData.contactValue.trim()) {
//       newErrors.contactValue = `${formData.contactMethod === 'email' ? 'Email' : 'WhatsApp number'} is required`;
//     } else if (formData.contactMethod === 'email' && !/\S+@\S+\.\S+/.test(formData.contactValue)) {
//       newErrors.contactValue = 'Please enter a valid email address';
//     } else if (formData.contactMethod === 'whatsapp' && !/^\+?[0-9]{10,15}$/.test(formData.contactValue.replace(/\s/g, ''))) {
//       newErrors.contactValue = 'Please enter a valid phone number (10-15 digits)';
//     }
  
//     // Validate connection
//     if (!formData.connection) {
//       newErrors.connection = 'Please select how you know the couple';
//     }
  
//     // Validate meal preference
//     if (!formData.meal) {
//       newErrors.meal = 'Please select a meal preference';
//     }
  
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleInputChange = (e) => {
//     const { id, value, name } = e.target;

//     // Handle main form inputs
//     setFormData(prev => ({
//       ...prev,
//       [id || name]: value
//     }));

//     // Clear error for this field if any
//     if (errors[id || name]) {
//       setErrors(prev => ({
//         ...prev,
//         [id || name]: null
//       }));
//     }
//   };

//   const incrementGuests = () => {
//     if (formData.guestCount < 5) {  // Limit to 5 guests
//       const newCount = formData.guestCount + 1;
//       const newGuests = [...formData.guests];
      
//       // Add a new guest if needed
//       if (newGuests.length < newCount) {
//         newGuests.push({ name: '', relationship: '', contactMethod: '', contactValue: '', mealPreference: '', id: Date.now() });
//       }
      
//       setFormData(prev => ({
//         ...prev,
//         guestCount: newCount,
//         guests: newGuests
//       }));
//     }
//   };

//   const decrementGuests = () => {
//     if (formData.guestCount > 0) {
//       setFormData(prev => ({
//         ...prev,
//         guestCount: prev.guestCount - 1,
//         guests: prev.guests.slice(0, prev.guestCount - 1)
//       }));
//     }
//   };

//   const continueToGuests = () => {
//     // Validate first step
//     if (!validateStepOne()) return;

//     // If no guests, submit directly
//     if (formData.guestCount === 0) {
//       submitRSVP();
//     } else {
//       setStep(2);
//     }
//   };

//   const submitRSVP = async () => {
//     // Prevent multiple submissions
//     if (isSubmitting) return;

//     setIsSubmitting(true);
//     setSubmissionStatus(null);

//     try {
//       // Simulate API call
//       await new Promise(resolve => setTimeout(resolve, 1500));

//       // In a real app, replace with actual API submission
//       console.log('RSVP Submitted:', formData);

//       // Move to success step
//       setStep(3);
//       setSubmissionStatus('success');
//     } catch (error) {
//       console.error('RSVP Submission Error:', error);
//       setSubmissionStatus('error');
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   // Progress dots component
//   const renderProgressDots = () => (
//     <div className="flex justify-center space-x-2 mb-5">
//       {[1, 2, 3].map((dot) => (
//         <motion.div 
//           key={dot} 
//           className={`w-2 h-2 rounded-full ${
//             step === dot ? 'bg-white' : 'bg-primary-100/30 dark:bg-primary-700/30'
//           }`}
//           initial={false}
//           animate={step === dot ? { scale: 1.2 } : { scale: 1 }}
//           transition={{ duration: 0.3 }}
//         />
//       ))}
//     </div>
//   );

//   // Render step content based on current step
//   const renderStepContent = () => {
//     switch(step) {
//       case 1:
//         return renderPersonalInfo();
//       case 2:
//         return (
//           <GuestManagement 
//             guests={formData.guests} 
//             setGuests={(newGuests) => setFormData(prev => ({ ...prev, guests: newGuests }))}
//             onBack={() => setStep(1)}
//             onContinue={submitRSVP}
//           />
//         );
//       case 3:
//         return renderSuccessStep();
//       default:
//         return null;
//     }
//   };

//   const renderPersonalInfo = () => {
//     return (
//       <div className="space-y-6">
//         {/* Full Name Input */}
//         <div>
//           <label 
//             htmlFor="fullName" 
//             className="block mb-2 text-sm font-medium text-gray-700 dark:text-neutral-200"
//           >
//             Your Name
//           </label>
//           <div 
//             className={`flex items-center border ${
//               errors.fullName 
//                 ? 'border-red-400' 
//                 : 'border-gray-300 dark:border-neutral-600'
//             } rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors`}
//           >
//             <User 
//               size={18} 
//               className={`${
//                 errors.fullName 
//                   ? 'text-red-400' 
//                   : 'text-gray-400 dark:text-neutral-500'
//               } mr-2`} 
//             />
//             <input 
//               type="text" 
//               id="fullName"
//               value={formData.fullName}
//               onChange={handleInputChange}
//               placeholder="Enter your full name" 
//               className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
//             />
//           </div>
//           {errors.fullName && (
//             <motion.div
//               initial={{ opacity: 0, height: 0 }}
//               animate={{ opacity: 1, height: 'auto' }}
//               className="flex items-center text-red-500 text-xs mt-1"
//             >
//               <AlertCircle size={12} className="mr-1" />
//               <span>{errors.fullName}</span>
//             </motion.div>
//           )}
//         </div>
  
//         {/* Contact Method Selection */}
//         <div className="space-y-2">
//           <label className="block text-sm font-medium text-gray-700 dark:text-neutral-200">
//             How would you like to be contacted?
//           </label>
//           <div className="flex gap-2">
//             <label className="flex-1 flex items-center gap-2 p-2 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-700/50 transition-colors">
//               <input
//                 type="radio"
//                 name="contactMethod"
//                 value="email"
//                 checked={formData.contactMethod === 'email'}
//                 onChange={handleInputChange}
//                 className="h-4 w-4 text-primary-600 focus:ring-primary-500"
//               />
//               <Mail size={16} className="text-gray-500 dark:text-neutral-400" />
//               <span className="text-sm text-gray-700 dark:text-neutral-300">Email</span>
//             </label>
            
//             <label className="flex-1 flex items-center gap-2 p-2 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-700/50 transition-colors">
//               <input
//                 type="radio"
//                 name="contactMethod"
//                 value="whatsapp"
//                 checked={formData.contactMethod === 'whatsapp'}
//                 onChange={handleInputChange}
//                 className="h-4 w-4 text-primary-600 focus:ring-primary-500"
//               />
//               <MessageCircle size={16} className="text-gray-500 dark:text-neutral-400" />
//               <span className="text-sm text-gray-700 dark:text-neutral-300">WhatsApp</span>
//             </label>
//           </div>
//         </div>
  
//         {/* Conditional Contact Field (Email or WhatsApp) */}
//         <div>
//           <label 
//             htmlFor="contactValue" 
//             className="block mb-2 text-sm font-medium text-gray-700 dark:text-neutral-200"
//           >
//             {formData.contactMethod === 'whatsapp' ? 'WhatsApp Number' : 'Email Address'}
//           </label>
//           {formData.contactMethod === 'email' && (
//             <div className="text-sm text-gray-500 dark:text-neutral-400 mb-1">
//               For confirmation and updates
//             </div>
//           )}
//           <div 
//             className={`flex items-center border ${
//               errors.contactValue 
//                 ? 'border-red-400' 
//                 : 'border-gray-300 dark:border-neutral-600'
//             } rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors`}
//           >
//             {formData.contactMethod === 'email' ? (
//               <Mail 
//                 size={18} 
//                 className={`${
//                   errors.contactValue 
//                     ? 'text-red-400' 
//                     : 'text-gray-400 dark:text-neutral-500'
//                 } mr-2`} 
//               />
//             ) : (
//               <Phone 
//                 size={18} 
//                 className={`${
//                   errors.contactValue 
//                     ? 'text-red-400' 
//                     : 'text-gray-400 dark:text-neutral-500'
//                 } mr-2`} 
//               />
//             )}
//             <input 
//               type={formData.contactMethod === 'email' ? 'email' : 'tel'}
//               id="contactValue"
//               value={formData.contactValue}
//               onChange={handleInputChange}
//               placeholder={formData.contactMethod === 'email' 
//                 ? 'Enter your email' 
//                 : 'Enter your WhatsApp number'
//               } 
//               className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
//             />
//           </div>
//           {errors.contactValue && (
//             <motion.div
//               initial={{ opacity: 0, height: 0 }}
//               animate={{ opacity: 1, height: 'auto' }}
//               className="flex items-center text-red-500 text-xs mt-1"
//             >
//               <AlertCircle size={12} className="mr-1" />
//               <span>{errors.contactValue}</span>
//             </motion.div>
//           )}
//         </div>
  
//         {/* Attendance Toggle */}
//         <div>
//           <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-neutral-200">
//             Will you attend our celebration?
//           </label>
//           <div className="flex space-x-2">
//             {['Yes', 'Maybe', 'No'].map((option) => (
//               <motion.label 
//                 key={option} 
//                 className="flex-1 relative cursor-pointer"
//                 whileHover={{ scale: 1.02 }}
//                 whileTap={{ scale: 0.98 }}
//               >
//                 <input 
//                   type="radio" 
//                   name="attendance"
//                   value={option}
//                   checked={formData.attendance === option}
//                   onChange={handleInputChange}
//                   className="absolute opacity-0"
//                 />
//                 <span 
//                   className={`block text-center py-3 rounded-md border transition-colors duration-300
//                     ${formData.attendance === option 
//                       ? 'bg-primary-600 text-white border-primary-800 dark:border-primary-600' 
//                       : 'border-gray-300 dark:border-neutral-600 hover:border-primary-500 dark:hover:border-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20'}`}
//                 >
//                   {option}
//                 </span>
//               </motion.label>
//             ))}
//           </div>
//         </div>
  
//         {/* Connection Dropdown */}
//         <div>
//           <label 
//             htmlFor="connection" 
//             className="block mb-2 text-sm font-medium text-gray-700 dark:text-neutral-200"
//           >
//             Your Connection
//           </label>
//           <div 
//             className={`flex items-center border ${
//               errors.connection 
//                 ? 'border-red-400' 
//                 : 'border-gray-300 dark:border-neutral-600'
//             } rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors`}
//           >
//             <Heart 
//               size={18} 
//               className={`${
//                 errors.connection 
//                   ? 'text-red-400' 
//                   : 'text-gray-400 dark:text-neutral-500'
//               } mr-2`} 
//             />
//             <select 
//               id="connection"
//               value={formData.connection}
//               onChange={handleInputChange}
//               className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 appearance-none"
//             >
//               <option value="" disabled className="text-gray-500 dark:text-neutral-400">How do you know the couple?</option>
//               <option value="bride-family" className="text-gray-700 dark:text-neutral-200">Bride's Family</option>
//               <option value="bride-friend" className="text-gray-700 dark:text-neutral-200">Bride's Friend</option>
//               <option value="groom-family" className="text-gray-700 dark:text-neutral-200">Groom's Family</option>
//               <option value="groom-friend" className="text-gray-700 dark:text-neutral-200">Groom's Friend</option>
//               <option value="colleague" className="text-gray-700 dark:text-neutral-200">Colleague</option>
//               <option value="other" className="text-gray-700 dark:text-neutral-200">Other</option>
//             </select>
//           </div>
//           {errors.connection && (
//             <motion.div
//               initial={{ opacity: 0, height: 0 }}
//               animate={{ opacity: 1, height: 'auto' }}
//               className="flex items-center text-red-500 text-xs mt-1"
//             >
//               <AlertCircle size={12} className="mr-1" />
//               <span>{errors.connection}</span>
//             </motion.div>
//           )}
//         </div>
  
//         {/* Guests Counter */}
//         <div>
//           <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-neutral-200">
//             Additional Guests
//           </label>
//           <div className="flex items-center justify-center space-x-4">
//             <motion.button 
//               type="button" 
//               onClick={decrementGuests}
//               className="w-10 h-10 rounded-full border border-gray-300 dark:border-neutral-600 flex items-center justify-center hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-300"
//               disabled={formData.guestCount === 0}
//               whileHover={formData.guestCount > 0 ? { scale: 1.05 } : {}}
//               whileTap={formData.guestCount > 0 ? { scale: 0.95 } : {}}
//             >
//               -
//             </motion.button>
//             <div className="text-2xl font-semibold text-gray-800 dark:text-neutral-100">
//               {formData.guestCount}
//             </div>
//             <motion.button 
//               type="button" 
//               onClick={incrementGuests}
//               className="w-10 h-10 rounded-full border border-gray-300 dark:border-neutral-600 flex items-center justify-center hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-300"
//               disabled={formData.guestCount >= 5}
//               whileHover={formData.guestCount < 5 ? { scale: 1.05 } : {}}
//               whileTap={formData.guestCount < 5 ? { scale: 0.95 } : {}}
//             >
//               +
//             </motion.button>
//           </div>
//           {formData.guestCount > 0 && (
//             <motion.div 
//               initial={{ opacity: 0, y: -10 }}
//               animate={{ opacity: 1, y: 0 }}
//               className="mt-4 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-md text-center"
//             >
//               <div className="text-gray-800 dark:text-neutral-100">
//                 You're bringing <strong>{formData.guestCount}</strong> guests with you
//               </div>
//               <div className="text-sm text-gray-500 dark:text-neutral-400 mt-1">
//                 Maximum of 5 guests allowed
//               </div>
//             </motion.div>
//           )}
//         </div>
  
//         {/* Meal Preference */}
//         <div>
//           <label 
//             htmlFor="meal" 
//             className="block mb-2 text-sm font-medium text-gray-700 dark:text-neutral-200"
//           >
//             Meal Preference
//           </label>
//           <div 
//             className={`flex items-center border ${
//               errors.meal 
//                 ? 'border-red-400' 
//                 : 'border-gray-300 dark:border-neutral-600'
//             } rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors`}
//           >
//             <Utensils 
//               size={18} 
//               className={`${
//                 errors.meal 
//                   ? 'text-red-400' 
//                   : 'text-gray-400 dark:text-neutral-500'
//               } mr-2`} 
//             />
//             <select 
//               id="meal"
//               value={formData.meal}
//               onChange={handleInputChange}
//               className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 appearance-none"
//             >
//               <option value="" disabled className="text-gray-500 dark:text-neutral-400">Select your meal preference</option>
//               <option value="jollof" className="text-gray-700 dark:text-neutral-200">Nigerian (Jollof Rice)</option>
//               <option value="moi-moi" className="text-gray-700 dark:text-neutral-200">Nigerian (Moi Moi)</option>
//               <option value="swallow" className="text-gray-700 dark:text-neutral-200">Nigerian (Swallow & Soup)</option>
//               <option value="chicken" className="text-gray-700 dark:text-neutral-200">Continental (Grilled Chicken)</option>
//               <option value="salad" className="text-gray-700 dark:text-neutral-200">Continental (Salad)</option>
//               <option value="vegetarian" className="text-gray-700 dark:text-neutral-200">Vegetarian</option>
//             </select>
//           </div>
//           {errors.meal && (
//             <motion.div
//               initial={{ opacity: 0, height: 0 }}
//               animate={{ opacity: 1, height: 'auto' }}
//               className="flex items-center text-red-500 text-xs mt-1"
//             >
//               <AlertCircle size={12} className="mr-1" />
//               <span>{errors.meal}</span>
//             </motion.div>
//           )}
//         </div>
  
//         {/* Continue Button */}
//         <motion.button 
//           type="button" 
//           onClick={continueToGuests}
//           className={`w-full py-3 bg-primary-600 hover:bg-primary-800 dark:bg-primary-600 dark:hover:bg-primary-500 text-white rounded-md transition-colors duration-300 ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
//           disabled={isSubmitting}
//           whileHover={!isSubmitting ? { scale: 1.02 } : {}}
//           whileTap={!isSubmitting ? { scale: 0.98 } : {}}
//         >
//           {isSubmitting ? (
//             <svg className="animate-spin h-5 w-5 text-white mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//               <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//               <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//             </svg>
//           ) : (
//             formData.guestCount > 0 ? 'Continue to Guest Details' : 'Submit RSVP'
//           )}
//         </motion.button>
//       </div>
//     );
//   };

//   const renderSuccessStep = () => {
//     return (
//       <motion.div 
//         className="text-center py-8"
//         initial={{ opacity: 0, scale: 0.9 }}
//         animate={{ opacity: 1, scale: 1 }}
//         transition={{ duration: 0.4 }}
//       >
//         <motion.div 
//           className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white mx-auto mb-5"
//           initial={{ scale: 0 }}
//           animate={{ scale: 1 }}
//           transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
//         >
//           <Check size={40} />
//         </motion.div>
        
//         <h2 className="text-2xl font-semibold mb-3 text-gray-800 dark:text-neutral-100">Thank You!</h2>
//         <p className="text-gray-600 dark:text-neutral-300 mb-2">Your RSVP has been confirmed.</p>
//         <p className="text-sm text-gray-500 dark:text-neutral-400 mb-6">We're excited to celebrate with you!</p>
        
//         {/* RSVP summary */}
//         <div className="bg-gray-50 dark:bg-neutral-800 rounded-md p-4 mb-6 max-w-md mx-auto text-left">
//           <div className="flex justify-between py-2 border-b border-gray-200 dark:border-neutral-700">
//             <span className="font-medium text-gray-700 dark:text-neutral-300">Name:</span>
//             <span className="text-gray-800 dark:text-neutral-200">{formData.fullName}</span>
//           </div>
//           <div className="flex justify-between py-2 border-b border-gray-200 dark:border-neutral-700">
//             <span className="font-medium text-gray-700 dark:text-neutral-300">Contact:</span>
//             <span className="text-gray-800 dark:text-neutral-200">
//               {formData.contactMethod === 'email' ? 'Email' : 'WhatsApp'}: {formData.contactValue}
//             </span>
//           </div>
//           <div className="flex justify-between py-2 border-b border-gray-200 dark:border-neutral-700">
//             <span className="font-medium text-gray-700 dark:text-neutral-300">Status:</span>
//             <span className="text-green-500">{formData.attendance}</span>
//           </div>
//           <div className="flex justify-between py-2 border-b border-gray-200 dark:border-neutral-700">
//             <span className="font-medium text-gray-700 dark:text-neutral-300">Guests:</span>
//             <span className="text-gray-800 dark:text-neutral-200">{formData.guestCount} additional guests</span>
//           </div>
//           <div className="flex justify-between py-2">
//             <span className="font-medium text-gray-700 dark:text-neutral-300">Meal Choice:</span>
//             <span className="text-gray-800 dark:text-neutral-200">{formData.meal}</span>
//           </div>
//         </div>
        
//         <div className="flex flex-col space-y-3 max-w-xs mx-auto">
//           <motion.button 
//             type="button" 
//             className="py-3 bg-primary-800 hover:bg-primary-900 dark:bg-primary-600 dark:hover:bg-primary-500 text-white rounded-md transition-colors duration-300"
//             whileHover={{ scale: 1.02 }}
//             whileTap={{ scale: 0.98 }}
//           >
//             Add to Calendar
//           </motion.button>
          
//           <motion.button 
//             type="button" 
//             onClick={onClose}
//             className="text-primary-800 dark:text-primary-400 text-sm hover:bg-primary-50 dark:hover:bg-primary-900/20 px-2 py-1 rounded-md transition-colors duration-300"
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//           >
//             Close
//           </motion.button>
//         </div>
//       </motion.div>
//     );
//   };

//   return (
//     <motion.div 
//       className="bg-white dark:bg-neutral-900 rounded-xl shadow-lg overflow-hidden px-4 relative max-w-3xl mx-auto"
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.4 }}
//     >

//       {/* Header with banner image */}
//       <div className="relative h-64 bg-gray-800">
//         <img
//           src="/assets/blake-carpenter-ujEVPnfBDTY-unsplash.jpg"
//           alt="Couple"
//           className="w-full h-full object-cover opacity-60"
//         />
//         <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
//           <h1 className="text-4xl font-serif mb-1">Deborah &</h1>
//           <h1 className="text-4xl font-serif">Damilare</h1>
//           <p className="mt-4 tracking-widest">APRIL 26, 2025</p>
//         </div>
//       </div>
      
//       <div className="p-6">
//         <div className="bg-primary-600 text-white text-center py-5 -mx-6 -mt-6 mb-6">
//           {renderProgressDots()}
//           <h2 className="text-xl font-semibold">Please RSVP</h2>
//           <p className="text-sm opacity-90">Kindly respond by March 26, 2025</p>
//         </div>
        
//         {renderStepContent()}
//       </div>
//     </motion.div>
//   );
// };

// export default RSVPForm;
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  X, AlertCircle, Mail, User, Heart, Check,
  MessageCircle, Phone
} from 'lucide-react';

// Import the custom selector components
import MealSelector from './MealSelector';
import RelationshipSelector from './RelationshipSelector';
import GuestManagement from './GuestManagement';

const RSVPForm = ({ onClose }) => {
  const [step, setStep] = useState(1);

  // Enhanced form state to handle complex relationship data
  const [formData, setFormData] = useState({
    fullName: '',
    contactMethod: 'email',
    contactValue: '',
    attendance: 'Yes',
    relationshipData: null, // This will store the complex relationship object
    guestCount: 0,
    meal: '', // This will store just the meal value/id
    guests: []
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState(null);

  // Reset errors when form data changes
  useEffect(() => {
    setErrors({});
  }, [formData]);

  const validateStepOne = () => {
    const newErrors = {};
  
    // Validate full name
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Full name must be at least 2 characters';
    }
  
    // Validate contact value based on method
    if (!formData.contactValue.trim()) {
      newErrors.contactValue = `${formData.contactMethod === 'email' ? 'Email' : 'WhatsApp number'} is required`;
    } else if (formData.contactMethod === 'email' && !/\S+@\S+\.\S+/.test(formData.contactValue)) {
      newErrors.contactValue = 'Please enter a valid email address';
    } else if (formData.contactMethod === 'whatsapp' && !/^\+?[0-9]{10,15}$/.test(formData.contactValue.replace(/\s/g, ''))) {
      newErrors.contactValue = 'Please enter a valid phone number (10-15 digits)';
    }
  
    // Validate relationship data
    if (!formData.relationshipData) {
      newErrors.relationshipData = 'Please select your relationship to the couple';
    }
  
    // Validate meal preference
    if (!formData.meal) {
      newErrors.meal = 'Please select a meal preference';
    }
  
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { id, value, name } = e.target;

    // Handle main form inputs
    setFormData(prev => ({
      ...prev,
      [id || name]: value
    }));

    // Clear error for this field if any
    if (errors[id || name]) {
      setErrors(prev => ({
        ...prev,
        [id || name]: null
      }));
    }
  };

  // Handle relationship selection
  const handleRelationshipChange = (relationshipData) => {
    setFormData(prev => ({
      ...prev,
      relationshipData
    }));
    
    // Clear error if any
    if (errors.relationshipData) {
      setErrors(prev => ({
        ...prev,
        relationshipData: null
      }));
    }
  };

  // Handle meal selection
  const handleMealChange = (mealValue) => {
    setFormData(prev => ({
      ...prev,
      meal: mealValue
    }));
    
    // Clear error if any
    if (errors.meal) {
      setErrors(prev => ({
        ...prev,
        meal: null
      }));
    }
  };

  const incrementGuests = () => {
    if (formData.guestCount < 5) {  // Limit to 5 guests
      const newCount = formData.guestCount + 1;
      const newGuests = [...formData.guests];
      
      // Add a new guest if needed
      if (newGuests.length < newCount) {
        newGuests.push({ name: '', relationship: '', contactMethod: '', contactValue: '', mealPreference: '', id: Date.now() });
      }
      
      setFormData(prev => ({
        ...prev,
        guestCount: newCount,
        guests: newGuests
      }));
    }
  };

  const decrementGuests = () => {
    if (formData.guestCount > 0) {
      setFormData(prev => ({
        ...prev,
        guestCount: prev.guestCount - 1,
        guests: prev.guests.slice(0, prev.guestCount - 1)
      }));
    }
  };

  const continueToGuests = () => {
    // Validate first step
    if (!validateStepOne()) return;

    // If no guests, submit directly
    if (formData.guestCount === 0) {
      submitRSVP();
    } else {
      setStep(2);
    }
  };

  const submitRSVP = async () => {
    // Prevent multiple submissions
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmissionStatus(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      // In a real app, replace with actual API submission
      console.log('RSVP Submitted:', formData);

      // Move to success step
      setStep(3);
      setSubmissionStatus('success');
    } catch (error) {
      console.error('RSVP Submission Error:', error);
      setSubmissionStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Progress dots component
  const renderProgressDots = () => (
    <div className="flex justify-center space-x-2 mb-5">
      {[1, 2, 3].map((dot) => (
        <motion.div 
          key={dot} 
          className={`w-2 h-2 rounded-full ${
            step === dot ? 'bg-white' : 'bg-primary-100/30 dark:bg-primary-700/30'
          }`}
          initial={false}
          animate={step === dot ? { scale: 1.2 } : { scale: 1 }}
          transition={{ duration: 0.3 }}
        />
      ))}
    </div>
  );

  // Render step content based on current step
  const renderStepContent = () => {
    switch(step) {
      case 1:
        return renderPersonalInfo();
      case 2:
        return (
          <GuestManagement 
            guests={formData.guests} 
            setGuests={(newGuests) => setFormData(prev => ({ ...prev, guests: newGuests }))}
            onBack={() => setStep(1)}
            onContinue={submitRSVP}
          />
        );
      case 3:
        return renderSuccessStep();
      default:
        return null;
    }
  };

  const renderPersonalInfo = () => {
    return (
      <div className="space-y-6">
        {/* Full Name Input */}
        <div>
          <label 
            htmlFor="fullName" 
            className="block mb-2 text-sm font-medium text-gray-700 dark:text-neutral-200"
          >
            Your Name
          </label>
          <div 
            className={`flex items-center border ${
              errors.fullName 
                ? 'border-red-400' 
                : 'border-gray-300 dark:border-neutral-600'
            } rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors`}
          >
            <User 
              size={18} 
              className={`${
                errors.fullName 
                  ? 'text-red-400' 
                  : 'text-gray-400 dark:text-neutral-500'
              } mr-2`} 
            />
            <input 
              type="text" 
              id="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              placeholder="Enter your full name" 
              className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
            />
          </div>
          {errors.fullName && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="flex items-center text-red-500 text-xs mt-1"
            >
              <AlertCircle size={12} className="mr-1" />
              <span>{errors.fullName}</span>
            </motion.div>
          )}
        </div>
  
        {/* Contact Method Selection */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-neutral-200">
            How would you like to be contacted?
          </label>
          <div className="flex gap-2">
            <label className="flex-1 flex items-center gap-2 p-2 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-700/50 transition-colors">
              <input
                type="radio"
                name="contactMethod"
                value="email"
                checked={formData.contactMethod === 'email'}
                onChange={handleInputChange}
                className="h-4 w-4 text-primary-600 focus:ring-primary-500"
              />
              <Mail size={16} className="text-gray-500 dark:text-neutral-400" />
              <span className="text-sm text-gray-700 dark:text-neutral-300">Email</span>
            </label>
            
            <label className="flex-1 flex items-center gap-2 p-2 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-700/50 transition-colors">
              <input
                type="radio"
                name="contactMethod"
                value="whatsapp"
                checked={formData.contactMethod === 'whatsapp'}
                onChange={handleInputChange}
                className="h-4 w-4 text-primary-600 focus:ring-primary-500"
              />
              <MessageCircle size={16} className="text-gray-500 dark:text-neutral-400" />
              <span className="text-sm text-gray-700 dark:text-neutral-300">WhatsApp</span>
            </label>
          </div>
        </div>
  
        {/* Conditional Contact Field (Email or WhatsApp) */}
        <div>
          <label 
            htmlFor="contactValue" 
            className="block mb-2 text-sm font-medium text-gray-700 dark:text-neutral-200"
          >
            {formData.contactMethod === 'whatsapp' ? 'WhatsApp Number' : 'Email Address'}
          </label>
          {formData.contactMethod === 'email' && (
            <div className="text-sm text-gray-500 dark:text-neutral-400 mb-1">
              For confirmation and updates
            </div>
          )}
          <div 
            className={`flex items-center border ${
              errors.contactValue 
                ? 'border-red-400' 
                : 'border-gray-300 dark:border-neutral-600'
            } rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors`}
          >
            {formData.contactMethod === 'email' ? (
              <Mail 
                size={18} 
                className={`${
                  errors.contactValue 
                    ? 'text-red-400' 
                    : 'text-gray-400 dark:text-neutral-500'
                } mr-2`} 
              />
            ) : (
              <Phone 
                size={18} 
                className={`${
                  errors.contactValue 
                    ? 'text-red-400' 
                    : 'text-gray-400 dark:text-neutral-500'
                } mr-2`} 
              />
            )}
            <input 
              type={formData.contactMethod === 'email' ? 'email' : 'tel'}
              id="contactValue"
              value={formData.contactValue}
              onChange={handleInputChange}
              placeholder={formData.contactMethod === 'email' 
                ? 'Enter your email' 
                : 'Enter your WhatsApp number'
              } 
              className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
            />
          </div>
          {errors.contactValue && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="flex items-center text-red-500 text-xs mt-1"
            >
              <AlertCircle size={12} className="mr-1" />
              <span>{errors.contactValue}</span>
            </motion.div>
          )}
        </div>
  
        {/* Attendance Toggle */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-neutral-200">
            Will you attend our celebration?
          </label>
          <div className="flex space-x-2">
            {['Yes', 'Maybe', 'No'].map((option) => (
              <motion.label 
                key={option} 
                className="flex-1 relative cursor-pointer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <input 
                  type="radio" 
                  name="attendance"
                  value={option}
                  checked={formData.attendance === option}
                  onChange={handleInputChange}
                  className="absolute opacity-0"
                />
                <span 
                  className={`block text-center py-3 rounded-md border transition-colors duration-300
                    ${formData.attendance === option 
                      ? 'bg-primary-600 text-white border-primary-800 dark:border-primary-600' 
                      : 'border-gray-300 dark:border-neutral-600 hover:border-primary-500 dark:hover:border-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20'}`}
                >
                  {option}
                </span>
              </motion.label>
            ))}
          </div>
        </div>
  
        {/* Relationship Selector Component */}
        <div>
          {/* <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-neutral-200">
            Your Relationship to the Couple
          </label> */}
          <RelationshipSelector 
            value={formData.relationshipData} 
            onChange={handleRelationshipChange} 
          />
          {errors.relationshipData && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="flex items-center text-red-500 text-xs mt-1"
            >
              <AlertCircle size={12} className="mr-1" />
              <span>{errors.relationshipData}</span>
            </motion.div>
          )}
        </div>
  
        {/* Guests Counter */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-neutral-200">
            Additional Guests
          </label>
          <div className="flex items-center justify-center space-x-4">
            <motion.button 
              type="button" 
              onClick={decrementGuests}
              className="w-10 h-10 rounded-full border border-gray-300 dark:border-neutral-600 flex items-center justify-center hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-300"
              disabled={formData.guestCount === 0}
              whileHover={formData.guestCount > 0 ? { scale: 1.05 } : {}}
              whileTap={formData.guestCount > 0 ? { scale: 0.95 } : {}}
            >
              -
            </motion.button>
            <div className="text-2xl font-semibold text-gray-800 dark:text-neutral-100">
              {formData.guestCount}
            </div>
            <motion.button 
              type="button" 
              onClick={incrementGuests}
              className="w-10 h-10 rounded-full border border-gray-300 dark:border-neutral-600 flex items-center justify-center hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-300"
              disabled={formData.guestCount >= 5}
              whileHover={formData.guestCount < 5 ? { scale: 1.05 } : {}}
              whileTap={formData.guestCount < 5 ? { scale: 0.95 } : {}}
            >
              +
            </motion.button>
          </div>
          {formData.guestCount > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-md text-center"
            >
              <div className="text-gray-800 dark:text-neutral-100">
                You're bringing <strong>{formData.guestCount}</strong> guests with you
              </div>
              <div className="text-sm text-gray-500 dark:text-neutral-400 mt-1">
                Maximum of 5 guests allowed
              </div>
            </motion.div>
          )}
        </div>
  
        {/* Meal Selector Component */}
        <div>
          <MealSelector value={formData.meal} onChange={handleMealChange} />
          {errors.meal && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="flex items-center text-red-500 text-xs mt-1"
            >
              <AlertCircle size={12} className="mr-1" />
              <span>{errors.meal}</span>
            </motion.div>
          )}
        </div>
  
        {/* Continue Button */}
        <motion.button 
          type="button" 
          onClick={continueToGuests}
          className={`w-full py-3 bg-primary-600 hover:bg-primary-800 dark:bg-primary-600 dark:hover:bg-primary-500 text-white rounded-md transition-colors duration-300 ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
          disabled={isSubmitting}
          whileHover={!isSubmitting ? { scale: 1.02 } : {}}
          whileTap={!isSubmitting ? { scale: 0.98 } : {}}
        >
          {isSubmitting ? (
            <svg className="animate-spin h-5 w-5 text-white mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            formData.guestCount > 0 ? 'Continue to Guest Details' : 'Submit RSVP'
          )}
        </motion.button>
      </div>
    );
  };

  const renderSuccessStep = () => {
    // Get meal label from value
    const mealOptions = [
      { value: 'jollof', label: 'Jollof Rice', emoji: '🍚', category: 'Nigerian' },
      { value: 'moi-moi', label: 'Moi Moi', emoji: '🍘', category: 'Nigerian' },
      { value: 'swallow', label: 'Swallow & Soup', emoji: '🍲', category: 'Nigerian' },
      { value: 'chicken', label: 'Grilled Chicken', emoji: '🍗', category: 'Continental' },
      { value: 'salad', label: 'Salad', emoji: '🥗', category: 'Continental' },
      { value: 'vegetarian', label: 'Vegetarian', emoji: '🥦', category: 'Special Diet' }
    ];
    
    const selectedMeal = mealOptions.find(meal => meal.value === formData.meal);
    
    return (
      <motion.div 
        className="text-center py-8"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        <motion.div 
          className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white mx-auto mb-5"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        >
          <Check size={40} />
        </motion.div>
        
        <h2 className="text-2xl font-semibold mb-3 text-gray-800 dark:text-neutral-100">Thank You!</h2>
        <p className="text-gray-600 dark:text-neutral-300 mb-2">Your RSVP has been confirmed.</p>
        <p className="text-sm text-gray-500 dark:text-neutral-400 mb-6">We're excited to celebrate with you!</p>
        
        {/* RSVP summary */}
        <div className="bg-gray-50 dark:bg-neutral-800 rounded-md p-4 mb-6 max-w-md mx-auto text-left">
          <div className="flex justify-between py-2 border-b border-gray-200 dark:border-neutral-700">
            <span className="font-medium text-gray-700 dark:text-neutral-300">Name:</span>
            <span className="text-gray-800 dark:text-neutral-200">{formData.fullName}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-200 dark:border-neutral-700">
            <span className="font-medium text-gray-700 dark:text-neutral-300">Contact:</span>
            <span className="text-gray-800 dark:text-neutral-200">
              {formData.contactMethod === 'email' ? 'Email' : 'WhatsApp'}: {formData.contactValue}
            </span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-200 dark:border-neutral-700">
            <span className="font-medium text-gray-700 dark:text-neutral-300">Status:</span>
            <span className="text-green-500">{formData.attendance}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-200 dark:border-neutral-700">
            <span className="font-medium text-gray-700 dark:text-neutral-300">Relationship:</span>
            <span className="text-gray-800 dark:text-neutral-200">
              {formData.relationshipData?.relationship}
              {formData.relationshipData?.side && ` (${formData.relationshipData.side === 'bride' ? 'Bride' : formData.relationshipData.side === 'groom' ? 'Groom' : 'Both'} Side)`}
            </span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-200 dark:border-neutral-700">
            <span className="font-medium text-gray-700 dark:text-neutral-300">Guests:</span>
            <span className="text-gray-800 dark:text-neutral-200">{formData.guestCount} additional guests</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="font-medium text-gray-700 dark:text-neutral-300">Meal Choice:</span>
            <span className="text-gray-800 dark:text-neutral-200">
              {selectedMeal?.emoji} {selectedMeal?.label}
            </span>
          </div>
        </div>
        
        <div className="flex flex-col space-y-3 max-w-xs mx-auto">
          <motion.button 
            type="button" 
            className="py-3 bg-primary-800 hover:bg-primary-900 dark:bg-primary-600 dark:hover:bg-primary-500 text-white rounded-md transition-colors duration-300"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Add to Calendar
          </motion.button>
          
          <motion.button 
            type="button" 
            onClick={onClose}
            className="text-primary-800 dark:text-primary-400 text-sm hover:bg-primary-50 dark:hover:bg-primary-900/20 px-2 py-1 rounded-md transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Close
          </motion.button>
        </div>
      </motion.div>
    );
  };

  // return (
  //   <motion.div 
  //     className="bg-white dark:bg-neutral-900 rounded-xl shadow-lg overflow-hidden relative max-w-3xl mx-auto"
  //     initial={{ opacity: 0, y: 20 }}
  //     animate={{ opacity: 1, y: 0 }}
  //     transition={{ duration: 0.4 }}
  //   >
  //     {/* Close button */}
  //     <motion.button 
  //       onClick={onClose}
  //       className="absolute top-4 right-4 z-10 text-gray-600 dark:text-neutral-400 hover:text-primary-800 dark:hover:text-primary-400 transition-colors duration-300"
  //       aria-label="Close RSVP Form"
  //       whileHover={{ scale: 1.1, rotate: 90 }}
  //       whileTap={{ scale: 0.9 }}
  //     >
  //       <X size={24} />
  //     </motion.button>

  //     {/* Header with banner image */}
  //     <div className="relative h-64 bg-gray-800">
  //       <img
  //         src="/api/placeholder/800/500" 
  //         alt="Couple"
  //         className="w-full h-full object-cover opacity-60"
  //       />
  //       <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
  //         <h1 className="text-4xl font-serif mb-1">Deborah &</h1>
  //         <h1 className="text-4xl font-serif">Damilare</h1>
  //         <p className="mt-4 tracking-widest">APRIL 26, 2025</p>
  //       </div>
  //     </div>
      
  //     <div className="p-6">
  //       <div className="bg-primary-600 text-white text-center py-5 -mx-6 -mt-6 mb-6">
  //         {renderProgressDots()}
  //         <h2 className="text-xl font-semibold">Please RSVP</h2>
  //         <p className="text-sm opacity-90">Kindly respond by March 26, 2025</p>
  //       </div>
        
  //       {renderStepContent()}
  //     </div>
  //   </motion.div>
  // );
  return (
    <motion.div 
      className="bg-white dark:bg-neutral-900 rounded-xl shadow-lg overflow-hidden px-4 relative max-w-3xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >

      {/* Header with banner image */}
      <div className="relative h-64 bg-gray-800">
        <img
          src="/assets/blake-carpenter-ujEVPnfBDTY-unsplash.jpg"
          alt="Couple"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
          <h1 className="text-4xl font-serif mb-1">Deborah &</h1>
          <h1 className="text-4xl font-serif">Damilare</h1>
          <p className="mt-4 tracking-widest">APRIL 26, 2025</p>
        </div>
      </div>
      
      <div className="p-6">
        <div className="bg-primary-600 text-white text-center py-5 -mx-6 -mt-6 mb-6">
          {renderProgressDots()}
          <h2 className="text-xl font-semibold">Please RSVP</h2>
          <p className="text-sm opacity-90">Kindly respond by March 26, 2025</p>
        </div>
        
        {renderStepContent()}
      </div>
    </motion.div>
  );
};

export default RSVPForm;