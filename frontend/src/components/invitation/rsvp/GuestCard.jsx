// // // // // // // // // import React, { useState, useEffect } from 'react';
// // // // // // // // // import { motion, AnimatePresence } from 'framer-motion';
// // // // // // // // // import { 
// // // // // // // // //   Edit, Trash2, Copy, Check, ChevronDown, ChevronUp,
// // // // // // // // //   User, Heart, Mail, Phone, Utensils, MessageCircle, Send, Share2
// // // // // // // // // } from 'lucide-react';

// // // // // // // // // // Card variants for animations
// // // // // // // // // const cardVariants = {
// // // // // // // // //   collapsed: { height: 'auto' },
// // // // // // // // //   expanded: { height: 'auto' }
// // // // // // // // // };

// // // // // // // // // // Content variants for animations
// // // // // // // // // const contentVariants = {
// // // // // // // // //   collapsed: { opacity: 0, height: 0 },
// // // // // // // // //   expanded: { opacity: 1, height: 'auto' }
// // // // // // // // // };

// // // // // // // // // const GuestCard = ({ guest, index, onUpdate, onRemove, onSendInvite }) => {
// // // // // // // // //   const [isExpanded, setIsExpanded] = useState(false);
// // // // // // // // //   const [isEditing, setIsEditing] = useState(false);
// // // // // // // // //   const [guestData, setGuestData] = useState(guest);
// // // // // // // // //   const [copySuccess, setCopySuccess] = useState(false);
// // // // // // // // //   const [showOptions, setShowOptions] = useState(false);

// // // // // // // // //   // Update parent component when this guest changes
// // // // // // // // //   useEffect(() => {
// // // // // // // // //     if (isEditing === false) {
// // // // // // // // //       onUpdate(index, guestData);
// // // // // // // // //     }
// // // // // // // // //   }, [isEditing, guestData, index, onUpdate]);

// // // // // // // // //   // Keep local data in sync with props
// // // // // // // // //   useEffect(() => {
// // // // // // // // //     setGuestData(guest);
// // // // // // // // //   }, [guest]);

// // // // // // // // //   const handleInputChange = (e) => {
// // // // // // // // //     const { name, value } = e.target;
// // // // // // // // //     setGuestData(prev => ({
// // // // // // // // //       ...prev,
// // // // // // // // //       [name]: value
// // // // // // // // //     }));
// // // // // // // // //   };

// // // // // // // // //   const toggleExpand = () => {
// // // // // // // // //     setIsExpanded(!isExpanded);
// // // // // // // // //     if (!isExpanded) {
// // // // // // // // //       setShowOptions(false);
// // // // // // // // //     }
// // // // // // // // //   };

// // // // // // // // //   // Copy invite link to clipboard
// // // // // // // // //   const copyInviteLink = () => {
// // // // // // // // //     const baseUrl = window.location.origin;
// // // // // // // // //     const link = `${baseUrl}/rsvp?guest=${encodeURIComponent(guest.name || 'Guest')}&id=${Math.random().toString(36).substr(2, 9)}`;
    
// // // // // // // // //     navigator.clipboard.writeText(link).then(() => {
// // // // // // // // //       setCopySuccess(true);
// // // // // // // // //       setTimeout(() => setCopySuccess(false), 2000);
// // // // // // // // //     });
// // // // // // // // //   };

// // // // // // // // //   return (
// // // // // // // // //     <motion.div 
// // // // // // // // //       layout
// // // // // // // // //       className="bg-white dark:bg-neutral-800 rounded-lg shadow-md overflow-hidden border border-gray-100 dark:border-neutral-700"
// // // // // // // // //       initial={{ opacity: 0, y: 20 }}
// // // // // // // // //       animate={{ opacity: 1, y: 0, ...cardVariants[isExpanded ? "expanded" : "collapsed"] }}
// // // // // // // // //       transition={{ duration: 0.3, delay: index * 0.1 }}
// // // // // // // // //     >
// // // // // // // // //       {/* Card Header */}
// // // // // // // // //       <div className="bg-gradient-to-r from-primary-100 to-primary-50 dark:from-primary-900/40 dark:to-primary-900/20 px-4 py-3">
// // // // // // // // //         <div className="flex justify-between items-center">
// // // // // // // // //           <div className="flex items-center gap-2">
// // // // // // // // //             <div className="w-8 h-8 rounded-full bg-primary-600 dark:bg-primary-700 flex items-center justify-center text-white font-semibold">
// // // // // // // // //               {index + 1}
// // // // // // // // //             </div>
// // // // // // // // //             <h3 className="font-medium text-primary-800 dark:text-primary-300">
// // // // // // // // //               {guest.name || `Guest ${index + 1}`}
// // // // // // // // //             </h3>
// // // // // // // // //           </div>
// // // // // // // // //           <div className="flex items-center gap-1">
// // // // // // // // //             <motion.button
// // // // // // // // //               onClick={() => onRemove(index)}
// // // // // // // // //               className="p-1.5 text-gray-500 dark:text-neutral-400 hover:text-red-500 dark:hover:text-red-400 rounded-full hover:bg-white/60 dark:hover:bg-neutral-700/60"
// // // // // // // // //               whileHover={{ scale: 1.1 }}
// // // // // // // // //               whileTap={{ scale: 0.9 }}
// // // // // // // // //               title="Remove guest"
// // // // // // // // //             >
// // // // // // // // //               <Trash2 size={16} />
// // // // // // // // //             </motion.button>
// // // // // // // // //             <motion.button
// // // // // // // // //               onClick={toggleExpand}
// // // // // // // // //               className="p-1.5 text-gray-500 dark:text-neutral-400 hover:text-primary-700 dark:hover:text-primary-300 rounded-full hover:bg-white/60 dark:hover:bg-neutral-700/60"
// // // // // // // // //               whileHover={{ scale: 1.1 }}
// // // // // // // // //               whileTap={{ scale: 0.9 }}
// // // // // // // // //               title={isExpanded ? "Collapse" : "Expand"}
// // // // // // // // //             >
// // // // // // // // //               {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
// // // // // // // // //             </motion.button>
// // // // // // // // //           </div>
// // // // // // // // //         </div>
// // // // // // // // //       </div>

// // // // // // // // //       {/* Card Content */}
// // // // // // // // //       <div className="p-4">
// // // // // // // // //         {/* Non-expanded Quick Info */}
// // // // // // // // //         {!isExpanded && (
// // // // // // // // //           <div className="flex items-center justify-between">
// // // // // // // // //             <div className="flex items-center gap-2 flex-wrap">
// // // // // // // // //               <div className="text-xs px-2 py-1 bg-primary-50 dark:bg-primary-900/20 rounded-full text-primary-700 dark:text-primary-300">
// // // // // // // // //                 {guest.relationship || "Relationship not set"}
// // // // // // // // //               </div>
// // // // // // // // //               {guest.contactMethod && (
// // // // // // // // //                 <div className="text-xs px-2 py-1 bg-green-50 dark:bg-green-900/20 rounded-full text-green-700 dark:text-green-300 flex items-center gap-1">
// // // // // // // // //                   {guest.contactMethod === 'email' ? (
// // // // // // // // //                     <>
// // // // // // // // //                       <Mail size={12} />
// // // // // // // // //                       <span>Email</span>
// // // // // // // // //                     </>
// // // // // // // // //                   ) : (
// // // // // // // // //                     <>
// // // // // // // // //                       <MessageCircle size={12} />
// // // // // // // // //                       <span>WhatsApp</span>
// // // // // // // // //                     </>
// // // // // // // // //                   )}
// // // // // // // // //                 </div>
// // // // // // // // //               )}
// // // // // // // // //               {guest.mealPreference && (
// // // // // // // // //                 <div className="text-xs px-2 py-1 bg-amber-50 dark:bg-amber-900/20 rounded-full text-amber-700 dark:text-amber-300 flex items-center gap-1">
// // // // // // // // //                   <Utensils size={12} />
// // // // // // // // //                   <span>Meal selected</span>
// // // // // // // // //                 </div>
// // // // // // // // //               )}
// // // // // // // // //             </div>
            
// // // // // // // // //             <div className="flex items-center gap-2">
// // // // // // // // //               {!guest.selfCompleted && (
// // // // // // // // //                 <motion.div className="relative">
// // // // // // // // //                   <motion.button
// // // // // // // // //                     onClick={() => setShowOptions(!showOptions)}
// // // // // // // // //                     className="py-1.5 px-3 text-xs font-medium bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white rounded-md"
// // // // // // // // //                     whileHover={{ scale: 1.03 }}
// // // // // // // // //                     whileTap={{ scale: 0.97 }}
// // // // // // // // //                   >
// // // // // // // // //                     Manage Details
// // // // // // // // //                   </motion.button>
                  
// // // // // // // // //                   {/* Options Dropdown */}
// // // // // // // // //                   <AnimatePresence>
// // // // // // // // //                     {showOptions && (
// // // // // // // // //                       <motion.div 
// // // // // // // // //                         className="absolute right-0 top-8 w-56 bg-white dark:bg-neutral-800 rounded-md shadow-lg z-10 border border-gray-200 dark:border-neutral-700 py-1"
// // // // // // // // //                         initial={{ opacity: 0, y: -10 }}
// // // // // // // // //                         animate={{ opacity: 1, y: 0 }}
// // // // // // // // //                         exit={{ opacity: 0, y: -10 }}
// // // // // // // // //                         onClick={e => e.stopPropagation()}
// // // // // // // // //                       >
// // // // // // // // //                         <button 
// // // // // // // // //                           onClick={() => {
// // // // // // // // //                             setIsExpanded(true);
// // // // // // // // //                             setIsEditing(true);
// // // // // // // // //                             setShowOptions(false);
// // // // // // // // //                           }}
// // // // // // // // //                           className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
// // // // // // // // //                         >
// // // // // // // // //                           <Edit size={14} />
// // // // // // // // //                           <span>Fill details myself</span>
// // // // // // // // //                         </button>
// // // // // // // // //                         <button 
// // // // // // // // //                           onClick={() => {
// // // // // // // // //                             onSendInvite(index);
// // // // // // // // //                             setShowOptions(false);
// // // // // // // // //                           }}
// // // // // // // // //                           className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
// // // // // // // // //                         >
// // // // // // // // //                           <Send size={14} />
// // // // // // // // //                           <span>Send invite to guest</span>
// // // // // // // // //                         </button>
// // // // // // // // //                         <button
// // // // // // // // //                           onClick={() => {
// // // // // // // // //                             copyInviteLink();
// // // // // // // // //                             setShowOptions(false);
// // // // // // // // //                           }}
// // // // // // // // //                           className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
// // // // // // // // //                         >
// // // // // // // // //                           <Copy size={14} />
// // // // // // // // //                           <span>Copy invitation link</span>
// // // // // // // // //                         </button>
// // // // // // // // //                       </motion.div>
// // // // // // // // //                     )}
// // // // // // // // //                   </AnimatePresence>
// // // // // // // // //                 </motion.div>
// // // // // // // // //               )}
              
// // // // // // // // //               {guest.selfCompleted && (
// // // // // // // // //                 <div className="text-xs px-2 py-1 bg-green-500 text-white rounded-md flex items-center gap-1">
// // // // // // // // //                   <Check size={12} />
// // // // // // // // //                   <span>Completed</span>
// // // // // // // // //                 </div>
// // // // // // // // //               )}
              
// // // // // // // // //               {copySuccess && (
// // // // // // // // //                 <motion.div
// // // // // // // // //                   initial={{ opacity: 0, scale: 0.8 }}
// // // // // // // // //                   animate={{ opacity: 1, scale: 1 }}
// // // // // // // // //                   exit={{ opacity: 0, scale: 0.8 }}
// // // // // // // // //                   className="absolute right-0 top-8 bg-black/80 text-white text-xs px-2 py-1 rounded"
// // // // // // // // //                 >
// // // // // // // // //                   Link copied!
// // // // // // // // //                 </motion.div>
// // // // // // // // //               )}
// // // // // // // // //             </div>
// // // // // // // // //           </div>
// // // // // // // // //         )}

// // // // // // // // //         {/* Expanded Content */}
// // // // // // // // //         <AnimatePresence>
// // // // // // // // //           {isExpanded && (
// // // // // // // // //             <motion.div
// // // // // // // // //               variants={contentVariants}
// // // // // // // // //               initial="collapsed"
// // // // // // // // //               animate="expanded"
// // // // // // // // //               exit="collapsed"
// // // // // // // // //               transition={{ duration: 0.3 }}
// // // // // // // // //               className="mt-4 space-y-4"
// // // // // // // // //             >
// // // // // // // // //               {isEditing ? (
// // // // // // // // //                 // Edit Mode
// // // // // // // // //                 <div className="space-y-4">
// // // // // // // // //                   {/* Basic Info */}
// // // // // // // // //                   <div>
// // // // // // // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // // // // // //                       Full Name
// // // // // // // // //                     </label>
// // // // // // // // //                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// // // // // // // // //                       <User size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // // // // // // //                       <input
// // // // // // // // //                         type="text"
// // // // // // // // //                         name="name"
// // // // // // // // //                         value={guestData.name || ''}
// // // // // // // // //                         onChange={handleInputChange}
// // // // // // // // //                         placeholder="Enter guest name"
// // // // // // // // //                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
// // // // // // // // //                       />
// // // // // // // // //                     </div>
// // // // // // // // //                   </div>

// // // // // // // // //                   {/* Relationship */}
// // // // // // // // //                   <div>
// // // // // // // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // // // // // //                       Relationship to You
// // // // // // // // //                     </label>
// // // // // // // // //                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// // // // // // // // //                       <Heart size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // // // // // // //                       <select
// // // // // // // // //                         name="relationship"
// // // // // // // // //                         value={guestData.relationship || ''}
// // // // // // // // //                         onChange={handleInputChange}
// // // // // // // // //                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 appearance-none"
// // // // // // // // //                       >
// // // // // // // // //                         <option value="" disabled>Select relationship</option>
// // // // // // // // //                         <option value="Spouse/Partner">Spouse/Partner</option>
// // // // // // // // //                         <option value="Child">Child</option>
// // // // // // // // //                         <option value="Parent">Parent</option>
// // // // // // // // //                         <option value="Sibling">Sibling</option>
// // // // // // // // //                         <option value="Extended Family">Extended Family</option>
// // // // // // // // //                         <option value="Close Friend">Close Friend</option>
// // // // // // // // //                         <option value="Friend">Friend</option>
// // // // // // // // //                         <option value="Colleague">Colleague</option>
// // // // // // // // //                         <option value="Other">Other</option>
// // // // // // // // //                       </select>
// // // // // // // // //                     </div>
// // // // // // // // //                   </div>

// // // // // // // // //                   {/* Contact Information */}
// // // // // // // // //                   <div className="space-y-2">
// // // // // // // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400">
// // // // // // // // //                       Contact Method
// // // // // // // // //                     </label>
// // // // // // // // //                     <div className="flex gap-2">
// // // // // // // // //                       <label className="flex-1 flex items-center gap-2 p-2 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-700/50 transition-colors">
// // // // // // // // //                         <input
// // // // // // // // //                           type="radio"
// // // // // // // // //                           name="contactMethod"
// // // // // // // // //                           value="email"
// // // // // // // // //                           checked={guestData.contactMethod === 'email'}
// // // // // // // // //                           onChange={handleInputChange}
// // // // // // // // //                           className="h-4 w-4 text-primary-600 focus:ring-primary-500"
// // // // // // // // //                         />
// // // // // // // // //                         <Mail size={16} className="text-gray-500 dark:text-neutral-400" />
// // // // // // // // //                         <span className="text-sm text-gray-700 dark:text-neutral-300">Email</span>
// // // // // // // // //                       </label>
                      
// // // // // // // // //                       <label className="flex-1 flex items-center gap-2 p-2 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-700/50 transition-colors">
// // // // // // // // //                         <input
// // // // // // // // //                           type="radio"
// // // // // // // // //                           name="contactMethod"
// // // // // // // // //                           value="whatsapp"
// // // // // // // // //                           checked={guestData.contactMethod === 'whatsapp'}
// // // // // // // // //                           onChange={handleInputChange}
// // // // // // // // //                           className="h-4 w-4 text-primary-600 focus:ring-primary-500"
// // // // // // // // //                         />
// // // // // // // // //                         <MessageCircle size={16} className="text-gray-500 dark:text-neutral-400" />
// // // // // // // // //                         <span className="text-sm text-gray-700 dark:text-neutral-300">WhatsApp</span>
// // // // // // // // //                       </label>
// // // // // // // // //                     </div>
// // // // // // // // //                   </div>

// // // // // // // // //                   {/* Email or Phone based on selection */}
// // // // // // // // //                   {guestData.contactMethod && (
// // // // // // // // //                     <div>
// // // // // // // // //                       <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // // // // // //                         {guestData.contactMethod === 'email' ? 'Email Address' : 'WhatsApp Number'}
// // // // // // // // //                       </label>
// // // // // // // // //                       <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// // // // // // // // //                         {guestData.contactMethod === 'email' ? (
// // // // // // // // //                           <Mail size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // // // // // // //                         ) : (
// // // // // // // // //                           <Phone size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // // // // // // //                         )}
// // // // // // // // //                         <input
// // // // // // // // //                           type={guestData.contactMethod === 'email' ? 'email' : 'tel'}
// // // // // // // // //                           name="contactValue"
// // // // // // // // //                           value={guestData.contactValue || ''}
// // // // // // // // //                           onChange={handleInputChange}
// // // // // // // // //                           placeholder={guestData.contactMethod === 'email' ? 'Enter email address' : 'Enter WhatsApp number'}
// // // // // // // // //                           className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
// // // // // // // // //                         />
// // // // // // // // //                       </div>
// // // // // // // // //                     </div>
// // // // // // // // //                   )}

// // // // // // // // //                   {/* Meal Preference */}
// // // // // // // // //                   <div>
// // // // // // // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // // // // // //                       Meal Preference
// // // // // // // // //                     </label>
// // // // // // // // //                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// // // // // // // // //                       <Utensils size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // // // // // // //                       <select
// // // // // // // // //                         name="mealPreference"
// // // // // // // // //                         value={guestData.mealPreference || ''}
// // // // // // // // //                         onChange={handleInputChange}
// // // // // // // // //                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 appearance-none"
// // // // // // // // //                       >
// // // // // // // // //                         <option value="" disabled>Select meal preference</option>
// // // // // // // // //                         <option value="Nigerian (Jollof Rice)">Nigerian (Jollof Rice)</option>
// // // // // // // // //                         <option value="Nigerian (Moi Moi)">Nigerian (Moi Moi)</option>
// // // // // // // // //                         <option value="Nigerian (Swallow & Soup)">Nigerian (Swallow & Soup)</option>
// // // // // // // // //                         <option value="Continental (Grilled Chicken)">Continental (Grilled Chicken)</option>
// // // // // // // // //                         <option value="Continental (Salad)">Continental (Salad)</option>
// // // // // // // // //                         <option value="Vegetarian">Vegetarian</option>
// // // // // // // // //                         <option value="Vegan">Vegan</option>
// // // // // // // // //                         <option value="Special Diet">Special Diet (Please specify)</option>
// // // // // // // // //                       </select>
// // // // // // // // //                     </div>
// // // // // // // // //                   </div>

// // // // // // // // //                   {/* Special Dietary Requirements (conditional) */}
// // // // // // // // //                   {guestData.mealPreference === 'Special Diet' && (
// // // // // // // // //                     <div>
// // // // // // // // //                       <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // // // // // //                         Special Dietary Requirements
// // // // // // // // //                       </label>
// // // // // // // // //                       <textarea
// // // // // // // // //                         name="dietaryRequirements"
// // // // // // // // //                         value={guestData.dietaryRequirements || ''}
// // // // // // // // //                         onChange={handleInputChange}
// // // // // // // // //                         placeholder="Please specify any allergies or dietary restrictions"
// // // // // // // // //                         className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500 resize-none h-20"
// // // // // // // // //                       />
// // // // // // // // //                     </div>
// // // // // // // // //                   )}

// // // // // // // // //                   {/* Additional Notes */}
// // // // // // // // //                   <div>
// // // // // // // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // // // // // //                       Additional Notes (Optional)
// // // // // // // // //                     </label>
// // // // // // // // //                     <textarea
// // // // // // // // //                       name="notes"
// // // // // // // // //                       value={guestData.notes || ''}
// // // // // // // // //                       onChange={handleInputChange}
// // // // // // // // //                       placeholder="Any additional information for this guest"
// // // // // // // // //                       className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500 resize-none h-20"
// // // // // // // // //                     />
// // // // // // // // //                   </div>

// // // // // // // // //                   {/* Action Buttons */}
// // // // // // // // //                   <div className="flex justify-end space-x-2 pt-2">
// // // // // // // // //                     <motion.button
// // // // // // // // //                       onClick={() => setIsEditing(false)}
// // // // // // // // //                       className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-neutral-800 text-primary-700 dark:text-primary-300 border border-primary-300 dark:border-primary-700 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20"
// // // // // // // // //                       whileHover={{ scale: 1.03 }}
// // // // // // // // //                       whileTap={{ scale: 0.97 }}
// // // // // // // // //                     >
// // // // // // // // //                       Done
// // // // // // // // //                     </motion.button>
// // // // // // // // //                   </div>
// // // // // // // // //                 </div>
// // // // // // // // //               ) : (
// // // // // // // // //                 // View Mode
// // // // // // // // //                 <div className="space-y-3">
// // // // // // // // //                   {/* Basic Details */}
// // // // // // // // //                   <div className="grid grid-cols-2 gap-3">
// // // // // // // // //                     <div>
// // // // // // // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Name</div>
// // // // // // // // //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// // // // // // // // //                         <User size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // // // // // //                         {guestData.name || 'Not specified'}
// // // // // // // // //                       </div>
// // // // // // // // //                     </div>
                    
// // // // // // // // //                     <div>
// // // // // // // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Relationship</div>
// // // // // // // // //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// // // // // // // // //                         <Heart size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // // // // // //                         {guestData.relationship || 'Not specified'}
// // // // // // // // //                       </div>
// // // // // // // // //                     </div>
// // // // // // // // //                   </div>

// // // // // // // // //                   {/* Contact & Meal */}
// // // // // // // // //                   <div className="grid grid-cols-2 gap-3">
// // // // // // // // //                     <div>
// // // // // // // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Contact</div>
// // // // // // // // //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// // // // // // // // //                         {guestData.contactMethod === 'email' ? (
// // // // // // // // //                           <Mail size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // // // // // //                         ) : guestData.contactMethod === 'whatsapp' ? (
// // // // // // // // //                           <MessageCircle size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // // // // // //                         ) : (
// // // // // // // // //                           <Share2 size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // // // // // //                         )}
// // // // // // // // //                         {guestData.contactValue || 'Not provided'}
// // // // // // // // //                       </div>
// // // // // // // // //                     </div>
                    
// // // // // // // // //                     <div>
// // // // // // // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Meal Preference</div>
// // // // // // // // //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// // // // // // // // //                         <Utensils size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // // // // // //                         {guestData.mealPreference || 'Not selected'}
// // // // // // // // //                       </div>
// // // // // // // // //                     </div>
// // // // // // // // //                   </div>
                  
// // // // // // // // //                   {/* Notes (if any) */}
// // // // // // // // //                   {guestData.notes && (
// // // // // // // // //                     <div>
// // // // // // // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Additional Notes</div>
// // // // // // // // //                       <div className="text-sm text-gray-700 dark:text-neutral-300 bg-gray-50 dark:bg-neutral-800/50 p-2 rounded-md">
// // // // // // // // //                         {guestData.notes}
// // // // // // // // //                       </div>
// // // // // // // // //                     </div>
// // // // // // // // //                   )}

// // // // // // // // //                   {/* Action Buttons */}
// // // // // // // // //                   <div className="flex justify-end space-x-2 pt-2">
// // // // // // // // //                     <motion.button
// // // // // // // // //                       onClick={() => setIsEditing(true)}
// // // // // // // // //                       className="px-3 py-1.5 text-xs font-medium flex items-center gap-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-md hover:bg-primary-200 dark:hover:bg-primary-900/50"
// // // // // // // // //                       whileHover={{ scale: 1.03 }}
// // // // // // // // //                       whileTap={{ scale: 0.97 }}
// // // // // // // // //                     >
// // // // // // // // //                       <Edit size={14} />
// // // // // // // // //                       <span>Edit</span>
// // // // // // // // //                     </motion.button>
                    
// // // // // // // // //                     <motion.button
// // // // // // // // //                       onClick={() => onSendInvite(index)}
// // // // // // // // //                       className="px-3 py-1.5 text-xs font-medium flex items-center gap-1 bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white rounded-md"
// // // // // // // // //                       whileHover={{ scale: 1.03 }}
// // // // // // // // //                       whileTap={{ scale: 0.97 }}
// // // // // // // // //                     >
// // // // // // // // //                       <Send size={14} />
// // // // // // // // //                       <span>Send Invite</span>
// // // // // // // // //                     </motion.button>
// // // // // // // // //                   </div>
// // // // // // // // //                 </div>
// // // // // // // // //               )}
// // // // // // // // //             </motion.div>
// // // // // // // // //           )}
// // // // // // // // //         </AnimatePresence>
// // // // // // // // //       </div>
// // // // // // // // //     </motion.div>
// // // // // // // // //   );
// // // // // // // // // };

// // // // // // // // // export default GuestCard;
// // // // // // // // import React, { useState, useEffect, useRef } from 'react';
// // // // // // // // import { motion, AnimatePresence } from 'framer-motion';
// // // // // // // // import { 
// // // // // // // //   Edit, Trash2, Copy, Check, ChevronDown, ChevronUp,
// // // // // // // //   User, Heart, Mail, Phone, Utensils, MessageCircle, Send, Share2
// // // // // // // // } from 'lucide-react';

// // // // // // // // // Card variants for animations
// // // // // // // // const cardVariants = {
// // // // // // // //   collapsed: { height: 'auto' },
// // // // // // // //   expanded: { height: 'auto' }
// // // // // // // // };

// // // // // // // // // Content variants for animations
// // // // // // // // const contentVariants = {
// // // // // // // //   collapsed: { opacity: 0, height: 0 },
// // // // // // // //   expanded: { opacity: 1, height: 'auto' }
// // // // // // // // };

// // // // // // // // const GuestCard = ({ guest, index, onUpdate, onRemove, onSendInvite }) => {
// // // // // // // //   const [isExpanded, setIsExpanded] = useState(false);
// // // // // // // //   const [isEditing, setIsEditing] = useState(false);
// // // // // // // //   const [guestData, setGuestData] = useState(guest);
// // // // // // // //   const [copySuccess, setCopySuccess] = useState(false);
// // // // // // // //   const [showOptions, setShowOptions] = useState(false);

// // // // // // // //   const initialRenderRef = useRef(true);
// // // // // // // //   const prevGuestRef = useRef(guest);
// // // // // // // //     // Only sync with parent when props change, not local state
// // // // // // // //     useEffect(() => {
// // // // // // // //       // Skip the first render and only update local state when guest prop changes
// // // // // // // //       // Use JSON.stringify for deep comparison
// // // // // // // //       if (JSON.stringify(prevGuestRef.current) !== JSON.stringify(guest)) {
// // // // // // // //         setGuestData(guest);
// // // // // // // //         prevGuestRef.current = guest;
// // // // // // // //       }
// // // // // // // //     }, [guest]);

// // // // // // // //   // Update parent component when this guest changes
// // // // // // // //   useEffect(() => {
// // // // // // // //     if (isEditing === false) {
// // // // // // // //       onUpdate(index, guestData);
// // // // // // // //     }
// // // // // // // //   }, [isEditing, guestData, index, onUpdate]);

// // // // // // // //   // // Keep local data in sync with props
// // // // // // // //   // useEffect(() => {
// // // // // // // //   //   setGuestData(guest);
// // // // // // // //   // }, [guest]);
// // // // // // // //   const updateParent = () => {
// // // // // // // //     if (!isEditing) {
// // // // // // // //       onUpdate(index, guestData);
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   const handleInputChange = (e) => {
// // // // // // // //     const { name, value } = e.target;
// // // // // // // //     setGuestData(prev => ({
// // // // // // // //       ...prev,
// // // // // // // //       [name]: value
// // // // // // // //     }));
// // // // // // // //   };

// // // // // // // //   const toggleExpand = () => {
// // // // // // // //     setIsExpanded(!isExpanded);
// // // // // // // //     if (!isExpanded) {
// // // // // // // //       setShowOptions(false);
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   // Copy invite link to clipboard
// // // // // // // //   const copyInviteLink = () => {
// // // // // // // //     const baseUrl = window.location.origin;
// // // // // // // //     const link = `${baseUrl}/rsvp?guest=${encodeURIComponent(guest.name || 'Guest')}&id=${Math.random().toString(36).substr(2, 9)}`;
    
// // // // // // // //     navigator.clipboard.writeText(link).then(() => {
// // // // // // // //       setCopySuccess(true);
// // // // // // // //       setTimeout(() => setCopySuccess(false), 2000);
// // // // // // // //     });
// // // // // // // //   };

// // // // // // // //   return (
// // // // // // // //     <motion.div 
// // // // // // // //       layout
// // // // // // // //       className="bg-white dark:bg-neutral-800 rounded-lg shadow-md overflow-hidden border border-gray-100 dark:border-neutral-700"
// // // // // // // //       initial={{ opacity: 0, y: 20 }}
// // // // // // // //       animate={{ opacity: 1, y: 0, ...cardVariants[isExpanded ? "expanded" : "collapsed"] }}
// // // // // // // //       transition={{ duration: 0.3, delay: index * 0.1 }}
// // // // // // // //     >
// // // // // // // //       {/* Card Header */}
// // // // // // // //       <div className="bg-gradient-to-r from-primary-100 to-primary-50 dark:from-primary-900/40 dark:to-primary-900/20 px-4 py-3">
// // // // // // // //         <div className="flex justify-between items-center">
// // // // // // // //           <div className="flex items-center gap-2">
// // // // // // // //             <div className="w-8 h-8 rounded-full bg-primary-600 dark:bg-primary-700 flex items-center justify-center text-white font-semibold">
// // // // // // // //               {index + 1}
// // // // // // // //             </div>
// // // // // // // //             <h3 className="font-medium text-primary-800 dark:text-primary-300">
// // // // // // // //               {guest.name || `Guest ${index + 1}`}
// // // // // // // //             </h3>
// // // // // // // //           </div>
// // // // // // // //           <div className="flex items-center gap-1">
// // // // // // // //             <motion.button
// // // // // // // //               onClick={() => onRemove(index)}
// // // // // // // //               className="p-1.5 text-gray-500 dark:text-neutral-400 hover:text-red-500 dark:hover:text-red-400 rounded-full hover:bg-white/60 dark:hover:bg-neutral-700/60"
// // // // // // // //               whileHover={{ scale: 1.1 }}
// // // // // // // //               whileTap={{ scale: 0.9 }}
// // // // // // // //               title="Remove guest"
// // // // // // // //             >
// // // // // // // //               <Trash2 size={16} />
// // // // // // // //             </motion.button>
// // // // // // // //             <motion.button
// // // // // // // //               onClick={toggleExpand}
// // // // // // // //               className="p-1.5 text-gray-500 dark:text-neutral-400 hover:text-primary-700 dark:hover:text-primary-300 rounded-full hover:bg-white/60 dark:hover:bg-neutral-700/60"
// // // // // // // //               whileHover={{ scale: 1.1 }}
// // // // // // // //               whileTap={{ scale: 0.9 }}
// // // // // // // //               title={isExpanded ? "Collapse" : "Expand"}
// // // // // // // //             >
// // // // // // // //               {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
// // // // // // // //             </motion.button>
// // // // // // // //           </div>
// // // // // // // //         </div>
// // // // // // // //       </div>

// // // // // // // //       {/* Card Content */}
// // // // // // // //       <div className="p-4">
// // // // // // // //         {/* Non-expanded Quick Info */}
// // // // // // // //         {!isExpanded && (
// // // // // // // //           <div className="flex items-center justify-between">
// // // // // // // //             <div className="flex items-center gap-2 flex-wrap">
// // // // // // // //               <div className="text-xs px-2 py-1 bg-primary-50 dark:bg-primary-900/20 rounded-full text-primary-700 dark:text-primary-300">
// // // // // // // //                 {guest.relationship || "Relationship not set"}
// // // // // // // //               </div>
// // // // // // // //               {guest.contactMethod && (
// // // // // // // //                 <div className="text-xs px-2 py-1 bg-green-50 dark:bg-green-900/20 rounded-full text-green-700 dark:text-green-300 flex items-center gap-1">
// // // // // // // //                   {guest.contactMethod === 'email' ? (
// // // // // // // //                     <>
// // // // // // // //                       <Mail size={12} />
// // // // // // // //                       <span>Email</span>
// // // // // // // //                     </>
// // // // // // // //                   ) : (
// // // // // // // //                     <>
// // // // // // // //                       <MessageCircle size={12} />
// // // // // // // //                       <span>WhatsApp</span>
// // // // // // // //                     </>
// // // // // // // //                   )}
// // // // // // // //                 </div>
// // // // // // // //               )}
// // // // // // // //               {guest.mealPreference && (
// // // // // // // //                 <div className="text-xs px-2 py-1 bg-amber-50 dark:bg-amber-900/20 rounded-full text-amber-700 dark:text-amber-300 flex items-center gap-1">
// // // // // // // //                   <Utensils size={12} />
// // // // // // // //                   <span>Meal selected</span>
// // // // // // // //                 </div>
// // // // // // // //               )}
// // // // // // // //             </div>
            
// // // // // // // //             <div className="flex items-center gap-2">
// // // // // // // //               {!guest.selfCompleted && (
// // // // // // // //                 <motion.div className="relative">
// // // // // // // //                   <motion.button
// // // // // // // //                     onClick={() => setShowOptions(!showOptions)}
// // // // // // // //                     className="py-1.5 px-3 text-xs font-medium bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white rounded-md"
// // // // // // // //                     whileHover={{ scale: 1.03 }}
// // // // // // // //                     whileTap={{ scale: 0.97 }}
// // // // // // // //                   >
// // // // // // // //                     Manage Details
// // // // // // // //                   </motion.button>
                  
// // // // // // // //                   {/* Options Dropdown */}
// // // // // // // //                   <AnimatePresence>
// // // // // // // //                     {showOptions && (
// // // // // // // //                       <motion.div 
// // // // // // // //                         className="absolute right-0 top-8 w-56 bg-white dark:bg-neutral-800 rounded-md shadow-lg z-10 border border-gray-200 dark:border-neutral-700 py-1"
// // // // // // // //                         initial={{ opacity: 0, y: -10 }}
// // // // // // // //                         animate={{ opacity: 1, y: 0 }}
// // // // // // // //                         exit={{ opacity: 0, y: -10 }}
// // // // // // // //                         onClick={e => e.stopPropagation()}
// // // // // // // //                       >
// // // // // // // //                         <button 
// // // // // // // //                           onClick={() => {
// // // // // // // //                             setIsExpanded(true);
// // // // // // // //                             setIsEditing(true);
// // // // // // // //                             setShowOptions(false);
// // // // // // // //                           }}
// // // // // // // //                           className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
// // // // // // // //                         >
// // // // // // // //                           <Edit size={14} />
// // // // // // // //                           <span>Fill details myself</span>
// // // // // // // //                         </button>
// // // // // // // //                         <button 
// // // // // // // //                           onClick={() => {
// // // // // // // //                             onSendInvite(index);
// // // // // // // //                             setShowOptions(false);
// // // // // // // //                           }}
// // // // // // // //                           className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
// // // // // // // //                         >
// // // // // // // //                           <Send size={14} />
// // // // // // // //                           <span>Send invite to guest</span>
// // // // // // // //                         </button>
// // // // // // // //                         <button
// // // // // // // //                           onClick={() => {
// // // // // // // //                             copyInviteLink();
// // // // // // // //                             setShowOptions(false);
// // // // // // // //                           }}
// // // // // // // //                           className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
// // // // // // // //                         >
// // // // // // // //                           <Copy size={14} />
// // // // // // // //                           <span>Copy invitation link</span>
// // // // // // // //                         </button>
// // // // // // // //                       </motion.div>
// // // // // // // //                     )}
// // // // // // // //                   </AnimatePresence>
// // // // // // // //                 </motion.div>
// // // // // // // //               )}
              
// // // // // // // //               {guest.selfCompleted && (
// // // // // // // //                 <div className="text-xs px-2 py-1 bg-green-500 text-white rounded-md flex items-center gap-1">
// // // // // // // //                   <Check size={12} />
// // // // // // // //                   <span>Completed</span>
// // // // // // // //                 </div>
// // // // // // // //               )}
              
// // // // // // // //               {copySuccess && (
// // // // // // // //                 <motion.div
// // // // // // // //                   initial={{ opacity: 0, scale: 0.8 }}
// // // // // // // //                   animate={{ opacity: 1, scale: 1 }}
// // // // // // // //                   exit={{ opacity: 0, scale: 0.8 }}
// // // // // // // //                   className="absolute right-0 top-8 bg-black/80 text-white text-xs px-2 py-1 rounded"
// // // // // // // //                 >
// // // // // // // //                   Link copied!
// // // // // // // //                 </motion.div>
// // // // // // // //               )}
// // // // // // // //             </div>
// // // // // // // //           </div>
// // // // // // // //         )}

// // // // // // // //         {/* Expanded Content */}
// // // // // // // //         <AnimatePresence>
// // // // // // // //           {isExpanded && (
// // // // // // // //             <motion.div
// // // // // // // //               variants={contentVariants}
// // // // // // // //               initial="collapsed"
// // // // // // // //               animate="expanded"
// // // // // // // //               exit="collapsed"
// // // // // // // //               transition={{ duration: 0.3 }}
// // // // // // // //               className="mt-4 space-y-4"
// // // // // // // //             >
// // // // // // // //               {isEditing ? (
// // // // // // // //                 // Edit Mode
// // // // // // // //                 <div className="space-y-4">
// // // // // // // //                   {/* Basic Info */}
// // // // // // // //                   <div>
// // // // // // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // // // // //                       Full Name
// // // // // // // //                     </label>
// // // // // // // //                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// // // // // // // //                       <User size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // // // // // //                       <input
// // // // // // // //                         type="text"
// // // // // // // //                         name="name"
// // // // // // // //                         value={guestData.name || ''}
// // // // // // // //                         onChange={handleInputChange}
// // // // // // // //                         placeholder="Enter guest name"
// // // // // // // //                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
// // // // // // // //                       />
// // // // // // // //                     </div>
// // // // // // // //                   </div>

// // // // // // // //                   {/* Relationship */}
// // // // // // // //                   <div>
// // // // // // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // // // // //                       Relationship to You
// // // // // // // //                     </label>
// // // // // // // //                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// // // // // // // //                       <Heart size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // // // // // //                       <select
// // // // // // // //                         name="relationship"
// // // // // // // //                         value={guestData.relationship || ''}
// // // // // // // //                         onChange={handleInputChange}
// // // // // // // //                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 appearance-none"
// // // // // // // //                       >
// // // // // // // //                         <option value="" disabled>Select relationship</option>
// // // // // // // //                         <option value="Spouse/Partner">Spouse/Partner</option>
// // // // // // // //                         <option value="Child">Child</option>
// // // // // // // //                         <option value="Parent">Parent</option>
// // // // // // // //                         <option value="Sibling">Sibling</option>
// // // // // // // //                         <option value="Extended Family">Extended Family</option>
// // // // // // // //                         <option value="Close Friend">Close Friend</option>
// // // // // // // //                         <option value="Friend">Friend</option>
// // // // // // // //                         <option value="Colleague">Colleague</option>
// // // // // // // //                         <option value="Other">Other</option>
// // // // // // // //                       </select>
// // // // // // // //                     </div>
// // // // // // // //                   </div>

// // // // // // // //                   {/* Contact Information */}
// // // // // // // //                   <div className="space-y-2">
// // // // // // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400">
// // // // // // // //                       Contact Method
// // // // // // // //                     </label>
// // // // // // // //                     <div className="flex gap-2">
// // // // // // // //                       <label className="flex-1 flex items-center gap-2 p-2 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-700/50 transition-colors">
// // // // // // // //                         <input
// // // // // // // //                           type="radio"
// // // // // // // //                           name="contactMethod"
// // // // // // // //                           value="email"
// // // // // // // //                           checked={guestData.contactMethod === 'email'}
// // // // // // // //                           onChange={handleInputChange}
// // // // // // // //                           className="h-4 w-4 text-primary-600 focus:ring-primary-500"
// // // // // // // //                         />
// // // // // // // //                         <Mail size={16} className="text-gray-500 dark:text-neutral-400" />
// // // // // // // //                         <span className="text-sm text-gray-700 dark:text-neutral-300">Email</span>
// // // // // // // //                       </label>
                      
// // // // // // // //                       <label className="flex-1 flex items-center gap-2 p-2 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-700/50 transition-colors">
// // // // // // // //                         <input
// // // // // // // //                           type="radio"
// // // // // // // //                           name="contactMethod"
// // // // // // // //                           value="whatsapp"
// // // // // // // //                           checked={guestData.contactMethod === 'whatsapp'}
// // // // // // // //                           onChange={handleInputChange}
// // // // // // // //                           className="h-4 w-4 text-primary-600 focus:ring-primary-500"
// // // // // // // //                         />
// // // // // // // //                         <MessageCircle size={16} className="text-gray-500 dark:text-neutral-400" />
// // // // // // // //                         <span className="text-sm text-gray-700 dark:text-neutral-300">WhatsApp</span>
// // // // // // // //                       </label>
// // // // // // // //                     </div>
// // // // // // // //                   </div>

// // // // // // // //                   {/* Email or Phone based on selection */}
// // // // // // // //                   {guestData.contactMethod && (
// // // // // // // //                     <div>
// // // // // // // //                       <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // // // // //                         {guestData.contactMethod === 'email' ? 'Email Address' : 'WhatsApp Number'}
// // // // // // // //                       </label>
// // // // // // // //                       <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// // // // // // // //                         {guestData.contactMethod === 'email' ? (
// // // // // // // //                           <Mail size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // // // // // //                         ) : (
// // // // // // // //                           <Phone size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // // // // // //                         )}
// // // // // // // //                         <input
// // // // // // // //                           type={guestData.contactMethod === 'email' ? 'email' : 'tel'}
// // // // // // // //                           name="contactValue"
// // // // // // // //                           value={guestData.contactValue || ''}
// // // // // // // //                           onChange={handleInputChange}
// // // // // // // //                           placeholder={guestData.contactMethod === 'email' ? 'Enter email address' : 'Enter WhatsApp number'}
// // // // // // // //                           className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
// // // // // // // //                         />
// // // // // // // //                       </div>
// // // // // // // //                     </div>
// // // // // // // //                   )}

// // // // // // // //                   {/* Meal Preference */}
// // // // // // // //                   <div>
// // // // // // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // // // // //                       Meal Preference
// // // // // // // //                     </label>
// // // // // // // //                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// // // // // // // //                       <Utensils size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // // // // // //                       <select
// // // // // // // //                         name="mealPreference"
// // // // // // // //                         value={guestData.mealPreference || ''}
// // // // // // // //                         onChange={handleInputChange}
// // // // // // // //                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 appearance-none"
// // // // // // // //                       >
// // // // // // // //                         <option value="" disabled>Select meal preference</option>
// // // // // // // //                         <option value="Nigerian (Jollof Rice)">Nigerian (Jollof Rice)</option>
// // // // // // // //                         <option value="Nigerian (Moi Moi)">Nigerian (Moi Moi)</option>
// // // // // // // //                         <option value="Nigerian (Swallow & Soup)">Nigerian (Swallow & Soup)</option>
// // // // // // // //                         <option value="Continental (Grilled Chicken)">Continental (Grilled Chicken)</option>
// // // // // // // //                         <option value="Continental (Salad)">Continental (Salad)</option>
// // // // // // // //                         <option value="Vegetarian">Vegetarian</option>
// // // // // // // //                         <option value="Vegan">Vegan</option>
// // // // // // // //                         <option value="Special Diet">Special Diet (Please specify)</option>
// // // // // // // //                       </select>
// // // // // // // //                     </div>
// // // // // // // //                   </div>

// // // // // // // //                   {/* Special Dietary Requirements (conditional) */}
// // // // // // // //                   {guestData.mealPreference === 'Special Diet' && (
// // // // // // // //                     <div>
// // // // // // // //                       <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // // // // //                         Special Dietary Requirements
// // // // // // // //                       </label>
// // // // // // // //                       <textarea
// // // // // // // //                         name="dietaryRequirements"
// // // // // // // //                         value={guestData.dietaryRequirements || ''}
// // // // // // // //                         onChange={handleInputChange}
// // // // // // // //                         placeholder="Please specify any allergies or dietary restrictions"
// // // // // // // //                         className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500 resize-none h-20"
// // // // // // // //                       />
// // // // // // // //                     </div>
// // // // // // // //                   )}

// // // // // // // //                   {/* Additional Notes */}
// // // // // // // //                   <div>
// // // // // // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // // // // //                       Additional Notes (Optional)
// // // // // // // //                     </label>
// // // // // // // //                     <textarea
// // // // // // // //                       name="notes"
// // // // // // // //                       value={guestData.notes || ''}
// // // // // // // //                       onChange={handleInputChange}
// // // // // // // //                       placeholder="Any additional information for this guest"
// // // // // // // //                       className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500 resize-none h-20"
// // // // // // // //                     />
// // // // // // // //                   </div>

// // // // // // // //                   {/* Action Buttons */}
// // // // // // // //                   <div className="flex justify-end space-x-2 pt-2">
// // // // // // // //                     <motion.button
// // // // // // // //                       onClick={() => setIsEditing(false)}
// // // // // // // //                       className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-neutral-800 text-primary-700 dark:text-primary-300 border border-primary-300 dark:border-primary-700 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20"
// // // // // // // //                       whileHover={{ scale: 1.03 }}
// // // // // // // //                       whileTap={{ scale: 0.97 }}
// // // // // // // //                     >
// // // // // // // //                       Done
// // // // // // // //                     </motion.button>
// // // // // // // //                   </div>
// // // // // // // //                 </div>
// // // // // // // //               ) : (
// // // // // // // //                 // View Mode
// // // // // // // //                 <div className="space-y-3">
// // // // // // // //                   {/* Basic Details */}
// // // // // // // //                   <div className="grid grid-cols-2 gap-3">
// // // // // // // //                     <div>
// // // // // // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Name</div>
// // // // // // // //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// // // // // // // //                         <User size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // // // // //                         {guestData.name || 'Not specified'}
// // // // // // // //                       </div>
// // // // // // // //                     </div>
                    
// // // // // // // //                     <div>
// // // // // // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Relationship</div>
// // // // // // // //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// // // // // // // //                         <Heart size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // // // // //                         {guestData.relationship || 'Not specified'}
// // // // // // // //                       </div>
// // // // // // // //                     </div>
// // // // // // // //                   </div>

// // // // // // // //                   {/* Contact & Meal */}
// // // // // // // //                   <div className="grid grid-cols-2 gap-3">
// // // // // // // //                     <div>
// // // // // // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Contact</div>
// // // // // // // //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// // // // // // // //                         {guestData.contactMethod === 'email' ? (
// // // // // // // //                           <Mail size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // // // // //                         ) : guestData.contactMethod === 'whatsapp' ? (
// // // // // // // //                           <MessageCircle size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // // // // //                         ) : (
// // // // // // // //                           <Share2 size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // // // // //                         )}
// // // // // // // //                         {guestData.contactValue || 'Not provided'}
// // // // // // // //                       </div>
// // // // // // // //                     </div>
                    
// // // // // // // //                     <div>
// // // // // // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Meal Preference</div>
// // // // // // // //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// // // // // // // //                         <Utensils size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // // // // //                         {guestData.mealPreference || 'Not selected'}
// // // // // // // //                       </div>
// // // // // // // //                     </div>
// // // // // // // //                   </div>
                  
// // // // // // // //                   {/* Notes (if any) */}
// // // // // // // //                   {guestData.notes && (
// // // // // // // //                     <div>
// // // // // // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Additional Notes</div>
// // // // // // // //                       <div className="text-sm text-gray-700 dark:text-neutral-300 bg-gray-50 dark:bg-neutral-800/50 p-2 rounded-md">
// // // // // // // //                         {guestData.notes}
// // // // // // // //                       </div>
// // // // // // // //                     </div>
// // // // // // // //                   )}

// // // // // // // //                   {/* Action Buttons */}
// // // // // // // //                   <div className="flex justify-end space-x-2 pt-2">
// // // // // // // //                     <motion.button
// // // // // // // //                       onClick={() => setIsEditing(true)}
// // // // // // // //                       className="px-3 py-1.5 text-xs font-medium flex items-center gap-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-md hover:bg-primary-200 dark:hover:bg-primary-900/50"
// // // // // // // //                       whileHover={{ scale: 1.03 }}
// // // // // // // //                       whileTap={{ scale: 0.97 }}
// // // // // // // //                     >
// // // // // // // //                       <Edit size={14} />
// // // // // // // //                       <span>Edit</span>
// // // // // // // //                     </motion.button>
                    
// // // // // // // //                     <motion.button
// // // // // // // //                       onClick={() => onSendInvite(index)}
// // // // // // // //                       className="px-3 py-1.5 text-xs font-medium flex items-center gap-1 bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white rounded-md"
// // // // // // // //                       whileHover={{ scale: 1.03 }}
// // // // // // // //                       whileTap={{ scale: 0.97 }}
// // // // // // // //                     >
// // // // // // // //                       <Send size={14} />
// // // // // // // //                       <span>Send Invite</span>
// // // // // // // //                     </motion.button>
// // // // // // // //                   </div>
// // // // // // // //                 </div>
// // // // // // // //               )}
// // // // // // // //             </motion.div>
// // // // // // // //           )}
// // // // // // // //         </AnimatePresence>
// // // // // // // //       </div>
// // // // // // // //     </motion.div>
// // // // // // // //   );
// // // // // // // // };

// // // // // // // // export default GuestCard;
// // // // // // // import React, { useState, useEffect, useRef } from 'react';
// // // // // // // import { motion, AnimatePresence } from 'framer-motion';
// // // // // // // import { 
// // // // // // //   Edit, Trash2, Copy, Check, ChevronDown, ChevronUp,
// // // // // // //   User, Heart, Mail, Phone, Utensils, MessageCircle, Send, Share2
// // // // // // // } from 'lucide-react';

// // // // // // // // Content variants for animations
// // // // // // // const contentVariants = {
// // // // // // //   collapsed: { opacity: 0, height: 0 },
// // // // // // //   expanded: { opacity: 1, height: 'auto' }
// // // // // // // };

// // // // // // // const GuestCard = ({ guest, index, onUpdate, onRemove, onSendInvite }) => {
// // // // // // //   const [isExpanded, setIsExpanded] = useState(false);
// // // // // // //   const [isEditing, setIsEditing] = useState(false);
// // // // // // //   const [guestData, setGuestData] = useState(guest);
// // // // // // //   const [copySuccess, setCopySuccess] = useState(false);
// // // // // // //   const [showOptions, setShowOptions] = useState(false);
  
// // // // // // //   // Use refs to prevent infinite loops
// // // // // // //   const prevGuestRef = useRef(guest);
// // // // // // //   const hasUpdatedRef = useRef(false);

// // // // // // //   // Sync from props to local state only when props change significantly
// // // // // // //   useEffect(() => {
// // // // // // //     // Only update if the guest prop has actually changed
// // // // // // //     if (JSON.stringify(prevGuestRef.current) !== JSON.stringify(guest)) {
// // // // // // //       setGuestData(guest);
// // // // // // //       prevGuestRef.current = guest;
// // // // // // //     }
// // // // // // //   }, [guest]);

// // // // // // //   // Sync from local state to parent only when editing ends
// // // // // // //   useEffect(() => {
// // // // // // //     // Only send updates to parent when editing state changes from true to false
// // // // // // //     if (hasUpdatedRef.current && !isEditing) {
// // // // // // //       onUpdate(index, guestData);
// // // // // // //     }
    
// // // // // // //     // If we enter edit mode, set the flag to true
// // // // // // //     if (isEditing) {
// // // // // // //       hasUpdatedRef.current = true;
// // // // // // //     }
// // // // // // //   }, [isEditing]);

// // // // // // //   const handleInputChange = (e) => {
// // // // // // //     const { name, value } = e.target;
// // // // // // //     setGuestData(prev => ({
// // // // // // //       ...prev,
// // // // // // //       [name]: value
// // // // // // //     }));
// // // // // // //   };

// // // // // // //   const toggleExpand = () => {
// // // // // // //     setIsExpanded(!isExpanded);
// // // // // // //     if (!isExpanded) {
// // // // // // //       setShowOptions(false);
// // // // // // //     }
// // // // // // //   };

// // // // // // //   // Copy invite link to clipboard
// // // // // // //   const copyInviteLink = () => {
// // // // // // //     const baseUrl = window.location.origin;
// // // // // // //     const link = `${baseUrl}/rsvp?guest=${encodeURIComponent(guest.name || 'Guest')}&id=${Math.random().toString(36).substr(2, 9)}`;
    
// // // // // // //     navigator.clipboard.writeText(link).then(() => {
// // // // // // //       setCopySuccess(true);
// // // // // // //       setTimeout(() => setCopySuccess(false), 2000);
// // // // // // //     });
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <motion.div 
// // // // // // //       layout
// // // // // // //       className="bg-white dark:bg-neutral-800 rounded-lg shadow-md overflow-hidden border border-gray-100 dark:border-neutral-700"
// // // // // // //       initial={{ opacity: 0, y: 20 }}
// // // // // // //       animate={{ opacity: 1, y: 0 }}
// // // // // // //       transition={{ duration: 0.3, delay: index * 0.1 }}
// // // // // // //     >
// // // // // // //       {/* Card Header */}
// // // // // // //       <div className="bg-gradient-to-r from-primary-100 to-primary-50 dark:from-primary-900/40 dark:to-primary-900/20 px-4 py-3">
// // // // // // //         <div className="flex justify-between items-center">
// // // // // // //           <div className="flex items-center gap-2">
// // // // // // //             <div className="w-8 h-8 rounded-full bg-primary-600 dark:bg-primary-700 flex items-center justify-center text-white font-semibold">
// // // // // // //               {index + 1}
// // // // // // //             </div>
// // // // // // //             <h3 className="font-medium text-primary-800 dark:text-primary-300">
// // // // // // //               {guest.name || `Guest ${index + 1}`}
// // // // // // //             </h3>
// // // // // // //           </div>
// // // // // // //           <div className="flex items-center gap-1">
// // // // // // //             <motion.button
// // // // // // //               onClick={() => onRemove(index)}
// // // // // // //               className="p-1.5 text-gray-500 dark:text-neutral-400 hover:text-red-500 dark:hover:text-red-400 rounded-full hover:bg-white/60 dark:hover:bg-neutral-700/60"
// // // // // // //               whileHover={{ scale: 1.1 }}
// // // // // // //               whileTap={{ scale: 0.9 }}
// // // // // // //               title="Remove guest"
// // // // // // //             >
// // // // // // //               <Trash2 size={16} />
// // // // // // //             </motion.button>
// // // // // // //             <motion.button
// // // // // // //               onClick={toggleExpand}
// // // // // // //               className="p-1.5 text-gray-500 dark:text-neutral-400 hover:text-primary-700 dark:hover:text-primary-300 rounded-full hover:bg-white/60 dark:hover:bg-neutral-700/60"
// // // // // // //               whileHover={{ scale: 1.1 }}
// // // // // // //               whileTap={{ scale: 0.9 }}
// // // // // // //               title={isExpanded ? "Collapse" : "Expand"}
// // // // // // //             >
// // // // // // //               {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
// // // // // // //             </motion.button>
// // // // // // //           </div>
// // // // // // //         </div>
// // // // // // //       </div>

// // // // // // //       {/* Card Content */}
// // // // // // //       <div className="p-4">
// // // // // // //         {/* Non-expanded Quick Info */}
// // // // // // //         {!isExpanded && (
// // // // // // //           <div className="flex items-center justify-between">
// // // // // // //             <div className="flex items-center gap-2 flex-wrap">
// // // // // // //               <div className="text-xs px-2 py-1 bg-primary-50 dark:bg-primary-900/20 rounded-full text-primary-700 dark:text-primary-300">
// // // // // // //                 {guest.relationship || "Relationship not set"}
// // // // // // //               </div>
// // // // // // //               {guest.contactMethod && (
// // // // // // //                 <div className="text-xs px-2 py-1 bg-green-50 dark:bg-green-900/20 rounded-full text-green-700 dark:text-green-300 flex items-center gap-1">
// // // // // // //                   {guest.contactMethod === 'email' ? (
// // // // // // //                     <>
// // // // // // //                       <Mail size={12} />
// // // // // // //                       <span>Email</span>
// // // // // // //                     </>
// // // // // // //                   ) : (
// // // // // // //                     <>
// // // // // // //                       <MessageCircle size={12} />
// // // // // // //                       <span>WhatsApp</span>
// // // // // // //                     </>
// // // // // // //                   )}
// // // // // // //                 </div>
// // // // // // //               )}
// // // // // // //               {guest.mealPreference && (
// // // // // // //                 <div className="text-xs px-2 py-1 bg-amber-50 dark:bg-amber-900/20 rounded-full text-amber-700 dark:text-amber-300 flex items-center gap-1">
// // // // // // //                   <Utensils size={12} />
// // // // // // //                   <span>Meal selected</span>
// // // // // // //                 </div>
// // // // // // //               )}
// // // // // // //             </div>
            
// // // // // // //             <div className="flex items-center gap-2">
// // // // // // //               {!guest.selfCompleted && (
// // // // // // //                 <motion.div className="relative">
// // // // // // //                   <motion.button
// // // // // // //                     onClick={() => setShowOptions(!showOptions)}
// // // // // // //                     className="py-1.5 px-3 text-xs font-medium bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white rounded-md"
// // // // // // //                     whileHover={{ scale: 1.03 }}
// // // // // // //                     whileTap={{ scale: 0.97 }}
// // // // // // //                   >
// // // // // // //                     Manage Details
// // // // // // //                   </motion.button>
                  
// // // // // // //                   {/* Options Dropdown */}
// // // // // // //                   <AnimatePresence>
// // // // // // //                     {showOptions && (
// // // // // // //                       <motion.div 
// // // // // // //                         className="absolute right-0 top-8 w-56 bg-white dark:bg-neutral-800 rounded-md shadow-lg z-10 border border-gray-200 dark:border-neutral-700 py-1"
// // // // // // //                         initial={{ opacity: 0, y: -10 }}
// // // // // // //                         animate={{ opacity: 1, y: 0 }}
// // // // // // //                         exit={{ opacity: 0, y: -10 }}
// // // // // // //                         onClick={e => e.stopPropagation()}
// // // // // // //                       >
// // // // // // //                         <button 
// // // // // // //                           onClick={() => {
// // // // // // //                             setIsExpanded(true);
// // // // // // //                             setIsEditing(true);
// // // // // // //                             setShowOptions(false);
// // // // // // //                           }}
// // // // // // //                           className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
// // // // // // //                         >
// // // // // // //                           <Edit size={14} />
// // // // // // //                           <span>Fill details myself</span>
// // // // // // //                         </button>
// // // // // // //                         <button 
// // // // // // //                           onClick={() => {
// // // // // // //                             onSendInvite(index);
// // // // // // //                             setShowOptions(false);
// // // // // // //                           }}
// // // // // // //                           className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
// // // // // // //                         >
// // // // // // //                           <Send size={14} />
// // // // // // //                           <span>Send invite to guest</span>
// // // // // // //                         </button>
// // // // // // //                         <button
// // // // // // //                           onClick={() => {
// // // // // // //                             copyInviteLink();
// // // // // // //                             setShowOptions(false);
// // // // // // //                           }}
// // // // // // //                           className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
// // // // // // //                         >
// // // // // // //                           <Copy size={14} />
// // // // // // //                           <span>Copy invitation link</span>
// // // // // // //                         </button>
// // // // // // //                       </motion.div>
// // // // // // //                     )}
// // // // // // //                   </AnimatePresence>
// // // // // // //                 </motion.div>
// // // // // // //               )}
              
// // // // // // //               {guest.selfCompleted && (
// // // // // // //                 <div className="text-xs px-2 py-1 bg-green-500 text-white rounded-md flex items-center gap-1">
// // // // // // //                   <Check size={12} />
// // // // // // //                   <span>Completed</span>
// // // // // // //                 </div>
// // // // // // //               )}
              
// // // // // // //               {copySuccess && (
// // // // // // //                 <motion.div
// // // // // // //                   initial={{ opacity: 0, scale: 0.8 }}
// // // // // // //                   animate={{ opacity: 1, scale: 1 }}
// // // // // // //                   exit={{ opacity: 0, scale: 0.8 }}
// // // // // // //                   className="absolute right-0 top-8 bg-black/80 text-white text-xs px-2 py-1 rounded"
// // // // // // //                 >
// // // // // // //                   Link copied!
// // // // // // //                 </motion.div>
// // // // // // //               )}
// // // // // // //             </div>
// // // // // // //           </div>
// // // // // // //         )}

// // // // // // //         {/* Expanded Content */}
// // // // // // //         <AnimatePresence>
// // // // // // //           {isExpanded && (
// // // // // // //             <motion.div
// // // // // // //               variants={contentVariants}
// // // // // // //               initial="collapsed"
// // // // // // //               animate="expanded"
// // // // // // //               exit="collapsed"
// // // // // // //               transition={{ duration: 0.3 }}
// // // // // // //               className="mt-4 space-y-4"
// // // // // // //             >
// // // // // // //               {isEditing ? (
// // // // // // //                 // Edit Mode
// // // // // // //                 <div className="space-y-4">
// // // // // // //                   {/* Basic Info */}
// // // // // // //                   <div>
// // // // // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // // // //                       Full Name
// // // // // // //                     </label>
// // // // // // //                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// // // // // // //                       <User size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // // // // //                       <input
// // // // // // //                         type="text"
// // // // // // //                         name="name"
// // // // // // //                         value={guestData.name || ''}
// // // // // // //                         onChange={handleInputChange}
// // // // // // //                         placeholder="Enter guest name"
// // // // // // //                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
// // // // // // //                       />
// // // // // // //                     </div>
// // // // // // //                   </div>

// // // // // // //                   {/* Relationship */}
// // // // // // //                   <div>
// // // // // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // // // //                       Relationship to You
// // // // // // //                     </label>
// // // // // // //                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// // // // // // //                       <Heart size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // // // // //                       <select
// // // // // // //                         name="relationship"
// // // // // // //                         value={guestData.relationship || ''}
// // // // // // //                         onChange={handleInputChange}
// // // // // // //                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 appearance-none"
// // // // // // //                       >
// // // // // // //                         <option value="" disabled>Select relationship</option>
// // // // // // //                         <option value="Spouse/Partner">Spouse/Partner</option>
// // // // // // //                         <option value="Child">Child</option>
// // // // // // //                         <option value="Parent">Parent</option>
// // // // // // //                         <option value="Sibling">Sibling</option>
// // // // // // //                         <option value="Extended Family">Extended Family</option>
// // // // // // //                         <option value="Close Friend">Close Friend</option>
// // // // // // //                         <option value="Friend">Friend</option>
// // // // // // //                         <option value="Colleague">Colleague</option>
// // // // // // //                         <option value="Other">Other</option>
// // // // // // //                       </select>
// // // // // // //                     </div>
// // // // // // //                   </div>

// // // // // // //                   {/* Contact Information */}
// // // // // // //                   <div className="space-y-2">
// // // // // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400">
// // // // // // //                       Contact Method
// // // // // // //                     </label>
// // // // // // //                     <div className="flex gap-2">
// // // // // // //                       <label className="flex-1 flex items-center gap-2 p-2 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-700/50 transition-colors">
// // // // // // //                         <input
// // // // // // //                           type="radio"
// // // // // // //                           name="contactMethod"
// // // // // // //                           value="email"
// // // // // // //                           checked={guestData.contactMethod === 'email'}
// // // // // // //                           onChange={handleInputChange}
// // // // // // //                           className="h-4 w-4 text-primary-600 focus:ring-primary-500"
// // // // // // //                         />
// // // // // // //                         <Mail size={16} className="text-gray-500 dark:text-neutral-400" />
// // // // // // //                         <span className="text-sm text-gray-700 dark:text-neutral-300">Email</span>
// // // // // // //                       </label>
                      
// // // // // // //                       <label className="flex-1 flex items-center gap-2 p-2 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-700/50 transition-colors">
// // // // // // //                         <input
// // // // // // //                           type="radio"
// // // // // // //                           name="contactMethod"
// // // // // // //                           value="whatsapp"
// // // // // // //                           checked={guestData.contactMethod === 'whatsapp'}
// // // // // // //                           onChange={handleInputChange}
// // // // // // //                           className="h-4 w-4 text-primary-600 focus:ring-primary-500"
// // // // // // //                         />
// // // // // // //                         <MessageCircle size={16} className="text-gray-500 dark:text-neutral-400" />
// // // // // // //                         <span className="text-sm text-gray-700 dark:text-neutral-300">WhatsApp</span>
// // // // // // //                       </label>
// // // // // // //                     </div>
// // // // // // //                   </div>

// // // // // // //                   {/* Email or Phone based on selection */}
// // // // // // //                   {guestData.contactMethod && (
// // // // // // //                     <div>
// // // // // // //                       <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // // // //                         {guestData.contactMethod === 'email' ? 'Email Address' : 'WhatsApp Number'}
// // // // // // //                       </label>
// // // // // // //                       <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// // // // // // //                         {guestData.contactMethod === 'email' ? (
// // // // // // //                           <Mail size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // // // // //                         ) : (
// // // // // // //                           <Phone size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // // // // //                         )}
// // // // // // //                         <input
// // // // // // //                           type={guestData.contactMethod === 'email' ? 'email' : 'tel'}
// // // // // // //                           name="contactValue"
// // // // // // //                           value={guestData.contactValue || ''}
// // // // // // //                           onChange={handleInputChange}
// // // // // // //                           placeholder={guestData.contactMethod === 'email' ? 'Enter email address' : 'Enter WhatsApp number'}
// // // // // // //                           className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
// // // // // // //                         />
// // // // // // //                       </div>
// // // // // // //                     </div>
// // // // // // //                   )}

// // // // // // //                   {/* Meal Preference */}
// // // // // // //                   <div>
// // // // // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // // // //                       Meal Preference
// // // // // // //                     </label>
// // // // // // //                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// // // // // // //                       <Utensils size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // // // // //                       <select
// // // // // // //                         name="mealPreference"
// // // // // // //                         value={guestData.mealPreference || ''}
// // // // // // //                         onChange={handleInputChange}
// // // // // // //                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 appearance-none"
// // // // // // //                       >
// // // // // // //                         <option value="" disabled>Select meal preference</option>
// // // // // // //                         <option value="Nigerian (Jollof Rice)">Nigerian (Jollof Rice)</option>
// // // // // // //                         <option value="Nigerian (Moi Moi)">Nigerian (Moi Moi)</option>
// // // // // // //                         <option value="Nigerian (Swallow & Soup)">Nigerian (Swallow & Soup)</option>
// // // // // // //                         <option value="Continental (Grilled Chicken)">Continental (Grilled Chicken)</option>
// // // // // // //                         <option value="Continental (Salad)">Continental (Salad)</option>
// // // // // // //                         <option value="Vegetarian">Vegetarian</option>
// // // // // // //                         <option value="Vegan">Vegan</option>
// // // // // // //                         <option value="Special Diet">Special Diet (Please specify)</option>
// // // // // // //                       </select>
// // // // // // //                     </div>
// // // // // // //                   </div>

// // // // // // //                   {/* Special Dietary Requirements (conditional) */}
// // // // // // //                   {guestData.mealPreference === 'Special Diet' && (
// // // // // // //                     <div>
// // // // // // //                       <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // // // //                         Special Dietary Requirements
// // // // // // //                       </label>
// // // // // // //                       <textarea
// // // // // // //                         name="dietaryRequirements"
// // // // // // //                         value={guestData.dietaryRequirements || ''}
// // // // // // //                         onChange={handleInputChange}
// // // // // // //                         placeholder="Please specify any allergies or dietary restrictions"
// // // // // // //                         className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500 resize-none h-20"
// // // // // // //                       />
// // // // // // //                     </div>
// // // // // // //                   )}

// // // // // // //                   {/* Additional Notes */}
// // // // // // //                   <div>
// // // // // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // // // //                       Additional Notes (Optional)
// // // // // // //                     </label>
// // // // // // //                     <textarea
// // // // // // //                       name="notes"
// // // // // // //                       value={guestData.notes || ''}
// // // // // // //                       onChange={handleInputChange}
// // // // // // //                       placeholder="Any additional information for this guest"
// // // // // // //                       className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500 resize-none h-20"
// // // // // // //                     />
// // // // // // //                   </div>

// // // // // // //                   {/* Action Buttons */}
// // // // // // //                   <div className="flex justify-end space-x-2 pt-2">
// // // // // // //                     <motion.button
// // // // // // //                       onClick={() => setIsEditing(false)}
// // // // // // //                       className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-neutral-800 text-primary-700 dark:text-primary-300 border border-primary-300 dark:border-primary-700 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20"
// // // // // // //                       whileHover={{ scale: 1.03 }}
// // // // // // //                       whileTap={{ scale: 0.97 }}
// // // // // // //                     >
// // // // // // //                       Done
// // // // // // //                     </motion.button>
// // // // // // //                   </div>
// // // // // // //                 </div>
// // // // // // //               ) : (
// // // // // // //                 // View Mode
// // // // // // //                 <div className="space-y-3">
// // // // // // //                   {/* Basic Details */}
// // // // // // //                   <div className="grid grid-cols-2 gap-3">
// // // // // // //                     <div>
// // // // // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Name</div>
// // // // // // //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// // // // // // //                         <User size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // // // //                         {guestData.name || 'Not specified'}
// // // // // // //                       </div>
// // // // // // //                     </div>
                    
// // // // // // //                     <div>
// // // // // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Relationship</div>
// // // // // // //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// // // // // // //                         <Heart size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // // // //                         {guestData.relationship || 'Not specified'}
// // // // // // //                       </div>
// // // // // // //                     </div>
// // // // // // //                   </div>

// // // // // // //                   {/* Contact & Meal */}
// // // // // // //                   <div className="grid grid-cols-2 gap-3">
// // // // // // //                     <div>
// // // // // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Contact</div>
// // // // // // //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// // // // // // //                         {guestData.contactMethod === 'email' ? (
// // // // // // //                           <Mail size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // // // //                         ) : guestData.contactMethod === 'whatsapp' ? (
// // // // // // //                           <MessageCircle size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // // // //                         ) : (
// // // // // // //                           <Share2 size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // // // //                         )}
// // // // // // //                         {guestData.contactValue || 'Not provided'}
// // // // // // //                       </div>
// // // // // // //                     </div>
                    
// // // // // // //                     <div>
// // // // // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Meal Preference</div>
// // // // // // //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// // // // // // //                         <Utensils size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // // // //                         {guestData.mealPreference || 'Not selected'}
// // // // // // //                       </div>
// // // // // // //                     </div>
// // // // // // //                   </div>
                  
// // // // // // //                   {/* Notes (if any) */}
// // // // // // //                   {guestData.notes && (
// // // // // // //                     <div>
// // // // // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Additional Notes</div>
// // // // // // //                       <div className="text-sm text-gray-700 dark:text-neutral-300 bg-gray-50 dark:bg-neutral-800/50 p-2 rounded-md">
// // // // // // //                         {guestData.notes}
// // // // // // //                       </div>
// // // // // // //                     </div>
// // // // // // //                   )}

// // // // // // //                   {/* Action Buttons */}
// // // // // // //                   <div className="flex justify-end space-x-2 pt-2">
// // // // // // //                     <motion.button
// // // // // // //                       onClick={() => setIsEditing(true)}
// // // // // // //                       className="px-3 py-1.5 text-xs font-medium flex items-center gap-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-md hover:bg-primary-200 dark:hover:bg-primary-900/50"
// // // // // // //                       whileHover={{ scale: 1.03 }}
// // // // // // //                       whileTap={{ scale: 0.97 }}
// // // // // // //                     >
// // // // // // //                       <Edit size={14} />
// // // // // // //                       <span>Edit</span>
// // // // // // //                     </motion.button>
                    
// // // // // // //                     <motion.button
// // // // // // //                       onClick={() => onSendInvite(index)}
// // // // // // //                       className="px-3 py-1.5 text-xs font-medium flex items-center gap-1 bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white rounded-md"
// // // // // // //                       whileHover={{ scale: 1.03 }}
// // // // // // //                       whileTap={{ scale: 0.97 }}
// // // // // // //                     >
// // // // // // //                       <Send size={14} />
// // // // // // //                       <span>Send Invite</span>
// // // // // // //                     </motion.button>
// // // // // // //                   </div>
// // // // // // //                 </div>
// // // // // // //               )}
// // // // // // //             </motion.div>
// // // // // // //           )}
// // // // // // //         </AnimatePresence>
// // // // // // //       </div>
// // // // // // //     </motion.div>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default GuestCard;
// // // // // // import React, { useState, useEffect, useRef } from 'react';
// // // // // // import { motion, AnimatePresence } from 'framer-motion';
// // // // // // import { 
// // // // // //   Edit, Trash2, Copy, Check, ChevronDown, ChevronUp,
// // // // // //   User, Heart, Mail, Phone, Utensils, MessageCircle, Send, Share2
// // // // // // } from 'lucide-react';

// // // // // // // Content variants for animations
// // // // // // const contentVariants = {
// // // // // //   collapsed: { opacity: 0, height: 0 },
// // // // // //   expanded: { opacity: 1, height: 'auto' }
// // // // // // };

// // // // // // const GuestCard = ({ guest, index, onUpdate, onRemove, onSendInvite, onShareInvite }) => {
// // // // // //   const [isExpanded, setIsExpanded] = useState(false);
// // // // // //   const [isEditing, setIsEditing] = useState(false);
// // // // // //   const [guestData, setGuestData] = useState(guest);
// // // // // //   const [copySuccess, setCopySuccess] = useState(false);
// // // // // //   const [showOptions, setShowOptions] = useState(false);
  
// // // // // //   // Use refs to prevent infinite loops
// // // // // //   const prevGuestRef = useRef(guest);
// // // // // //   const hasUpdatedRef = useRef(false);

// // // // // //   // Sync from props to local state only when props change significantly
// // // // // //   useEffect(() => {
// // // // // //     // Only update if the guest prop has actually changed
// // // // // //     if (JSON.stringify(prevGuestRef.current) !== JSON.stringify(guest)) {
// // // // // //       setGuestData(guest);
// // // // // //       prevGuestRef.current = guest;
// // // // // //     }
// // // // // //   }, [guest]);

// // // // // //   // Sync from local state to parent only when editing ends
// // // // // //   useEffect(() => {
// // // // // //     // Only send updates to parent when editing state changes from true to false
// // // // // //     if (hasUpdatedRef.current && !isEditing) {
// // // // // //       onUpdate(index, guestData);
// // // // // //     }
    
// // // // // //     // If we enter edit mode, set the flag to true
// // // // // //     if (isEditing) {
// // // // // //       hasUpdatedRef.current = true;
// // // // // //     }
// // // // // //   }, [isEditing]);

// // // // // //   const handleInputChange = (e) => {
// // // // // //     const { name, value } = e.target;
// // // // // //     setGuestData(prev => ({
// // // // // //       ...prev,
// // // // // //       [name]: value
// // // // // //     }));
// // // // // //   };

// // // // // //   const toggleExpand = () => {
// // // // // //     setIsExpanded(!isExpanded);
// // // // // //     if (!isExpanded) {
// // // // // //       setShowOptions(false);
// // // // // //     }
// // // // // //   };

// // // // // //   // Copy invite link to clipboard
// // // // // //   const copyInviteLink = () => {
// // // // // //     const baseUrl = window.location.origin;
// // // // // //     const link = `${baseUrl}/rsvp?guest=${encodeURIComponent(guest.name || 'Guest')}&id=${Math.random().toString(36).substr(2, 9)}`;
    
// // // // // //     navigator.clipboard.writeText(link).then(() => {
// // // // // //       setCopySuccess(true);
// // // // // //       setTimeout(() => setCopySuccess(false), 2000);
// // // // // //     });
// // // // // //   };

// // // // // //   return (
// // // // // //     <motion.div 
// // // // // //       layout
// // // // // //       className="bg-white dark:bg-neutral-800 rounded-lg shadow-md overflow-hidden border border-gray-100 dark:border-neutral-700"
// // // // // //       initial={{ opacity: 0, y: 20 }}
// // // // // //       animate={{ opacity: 1, y: 0 }}
// // // // // //       transition={{ duration: 0.3, delay: index * 0.1 }}
// // // // // //     >
// // // // // //       {/* Card Header */}
// // // // // //       <div className="bg-gradient-to-r from-primary-100 to-primary-50 dark:from-primary-900/40 dark:to-primary-900/20 px-4 py-3">
// // // // // //         <div className="flex justify-between items-center">
// // // // // //           <div className="flex items-center gap-2">
// // // // // //             <div className="w-8 h-8 rounded-full bg-primary-600 dark:bg-primary-700 flex items-center justify-center text-white font-semibold">
// // // // // //               {index + 1}
// // // // // //             </div>
// // // // // //             <h3 className="font-medium text-primary-800 dark:text-primary-300">
// // // // // //               {guest.name || `Guest ${index + 1}`}
// // // // // //             </h3>
// // // // // //           </div>
// // // // // //           <div className="flex items-center gap-1">
// // // // // //             <motion.button
// // // // // //               onClick={() => onRemove(index)}
// // // // // //               className="p-1.5 text-gray-500 dark:text-neutral-400 hover:text-red-500 dark:hover:text-red-400 rounded-full hover:bg-white/60 dark:hover:bg-neutral-700/60"
// // // // // //               whileHover={{ scale: 1.1 }}
// // // // // //               whileTap={{ scale: 0.9 }}
// // // // // //               title="Remove guest"
// // // // // //             >
// // // // // //               <Trash2 size={16} />
// // // // // //             </motion.button>
// // // // // //             <motion.button
// // // // // //               onClick={toggleExpand}
// // // // // //               className="p-1.5 text-gray-500 dark:text-neutral-400 hover:text-primary-700 dark:hover:text-primary-300 rounded-full hover:bg-white/60 dark:hover:bg-neutral-700/60"
// // // // // //               whileHover={{ scale: 1.1 }}
// // // // // //               whileTap={{ scale: 0.9 }}
// // // // // //               title={isExpanded ? "Collapse" : "Expand"}
// // // // // //             >
// // // // // //               {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
// // // // // //             </motion.button>
// // // // // //           </div>
// // // // // //         </div>
// // // // // //       </div>

// // // // // //       {/* Card Content */}
// // // // // //       <div className="p-4">
// // // // // //         {/* Non-expanded Quick Info */}
// // // // // //         {!isExpanded && (
// // // // // //           <div className="flex items-center justify-between">
// // // // // //             <div className="flex items-center gap-2 flex-wrap">
// // // // // //               <div className="text-xs px-2 py-1 bg-primary-50 dark:bg-primary-900/20 rounded-full text-primary-700 dark:text-primary-300">
// // // // // //                 {guest.relationship || "Relationship not set"}
// // // // // //               </div>
// // // // // //               {guest.contactMethod && (
// // // // // //                 <div className="text-xs px-2 py-1 bg-green-50 dark:bg-green-900/20 rounded-full text-green-700 dark:text-green-300 flex items-center gap-1">
// // // // // //                   {guest.contactMethod === 'email' ? (
// // // // // //                     <>
// // // // // //                       <Mail size={12} />
// // // // // //                       <span>Email</span>
// // // // // //                     </>
// // // // // //                   ) : (
// // // // // //                     <>
// // // // // //                       <MessageCircle size={12} />
// // // // // //                       <span>WhatsApp</span>
// // // // // //                     </>
// // // // // //                   )}
// // // // // //                 </div>
// // // // // //               )}
// // // // // //               {guest.mealPreference && (
// // // // // //                 <div className="text-xs px-2 py-1 bg-amber-50 dark:bg-amber-900/20 rounded-full text-amber-700 dark:text-amber-300 flex items-center gap-1">
// // // // // //                   <Utensils size={12} />
// // // // // //                   <span>Meal selected</span>
// // // // // //                 </div>
// // // // // //               )}
// // // // // //             </div>
            
// // // // // //             <div className="flex items-center gap-2">
// // // // // //               {!guest.selfCompleted && (
// // // // // //                 <motion.div className="relative">
// // // // // //                   <motion.button
// // // // // //                     onClick={() => setShowOptions(!showOptions)}
// // // // // //                     className="py-1.5 px-3 text-xs font-medium bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white rounded-md"
// // // // // //                     whileHover={{ scale: 1.03 }}
// // // // // //                     whileTap={{ scale: 0.97 }}
// // // // // //                   >
// // // // // //                     Manage Details
// // // // // //                   </motion.button>
                  
// // // // // //                   {/* Options Dropdown */}
// // // // // //                   <AnimatePresence>
// // // // // //                     {showOptions && (
// // // // // //                       <motion.div 
// // // // // //                         className="absolute right-0 top-8 w-56 bg-white dark:bg-neutral-800 rounded-md shadow-lg z-10 border border-gray-200 dark:border-neutral-700 py-1"
// // // // // //                         initial={{ opacity: 0, y: -10 }}
// // // // // //                         animate={{ opacity: 1, y: 0 }}
// // // // // //                         exit={{ opacity: 0, y: -10 }}
// // // // // //                         onClick={e => e.stopPropagation()}
// // // // // //                       >
// // // // // //                         <button 
// // // // // //                           onClick={() => {
// // // // // //                             setIsExpanded(true);
// // // // // //                             setIsEditing(true);
// // // // // //                             setShowOptions(false);
// // // // // //                           }}
// // // // // //                           className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
// // // // // //                         >
// // // // // //                           <Edit size={14} />
// // // // // //                           <span>Fill details myself</span>
// // // // // //                         </button>
// // // // // //                         <button 
// // // // // //                           onClick={() => {
// // // // // //                             onSendInvite(index);
// // // // // //                             setShowOptions(false);
// // // // // //                           }}
// // // // // //                           className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
// // // // // //                         >
// // // // // //                           <Send size={14} />
// // // // // //                           <span>Send invite to guest</span>
// // // // // //                         </button>
// // // // // //                         <button
// // // // // //                           onClick={() => {
// // // // // //                             onShareInvite(index);
// // // // // //                             setShowOptions(false);
// // // // // //                           }}
// // // // // //                           className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
// // // // // //                         >
// // // // // //                           <Share2 size={14} />
// // // // // //                           <span>Share invite link</span>
// // // // // //                         </button>
// // // // // //                         <button
// // // // // //                           onClick={() => {
// // // // // //                             copyInviteLink();
// // // // // //                             setShowOptions(false);
// // // // // //                           }}
// // // // // //                           className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
// // // // // //                         >
// // // // // //                           <Copy size={14} />
// // // // // //                           <span>Copy invitation link</span>
// // // // // //                         </button>
// // // // // //                       </motion.div>
// // // // // //                     )}
// // // // // //                   </AnimatePresence>
// // // // // //                 </motion.div>
// // // // // //               )}
              
// // // // // //               {guest.selfCompleted && (
// // // // // //                 <div className="text-xs px-2 py-1 bg-green-500 text-white rounded-md flex items-center gap-1">
// // // // // //                   <Check size={12} />
// // // // // //                   <span>Completed</span>
// // // // // //                 </div>
// // // // // //               )}
              
// // // // // //               {copySuccess && (
// // // // // //                 <motion.div
// // // // // //                   initial={{ opacity: 0, scale: 0.8 }}
// // // // // //                   animate={{ opacity: 1, scale: 1 }}
// // // // // //                   exit={{ opacity: 0, scale: 0.8 }}
// // // // // //                   className="absolute right-0 top-8 bg-black/80 text-white text-xs px-2 py-1 rounded"
// // // // // //                 >
// // // // // //                   Link copied!
// // // // // //                 </motion.div>
// // // // // //               )}
// // // // // //             </div>
// // // // // //           </div>
// // // // // //         )}

// // // // // //         {/* Expanded Content */}
// // // // // //         <AnimatePresence>
// // // // // //           {isExpanded && (
// // // // // //             <motion.div
// // // // // //               variants={contentVariants}
// // // // // //               initial="collapsed"
// // // // // //               animate="expanded"
// // // // // //               exit="collapsed"
// // // // // //               transition={{ duration: 0.3 }}
// // // // // //               className="mt-4 space-y-4"
// // // // // //             >
// // // // // //               {isEditing ? (
// // // // // //                 // Edit Mode
// // // // // //                 <div className="space-y-4">
// // // // // //                   {/* Basic Info */}
// // // // // //                   <div>
// // // // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // // //                       Full Name
// // // // // //                     </label>
// // // // // //                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// // // // // //                       <User size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // // // //                       <input
// // // // // //                         type="text"
// // // // // //                         name="name"
// // // // // //                         value={guestData.name || ''}
// // // // // //                         onChange={handleInputChange}
// // // // // //                         placeholder="Enter guest name"
// // // // // //                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
// // // // // //                       />
// // // // // //                     </div>
// // // // // //                   </div>

// // // // // //                   {/* Relationship */}
// // // // // //                   <div>
// // // // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // // //                       Relationship to You
// // // // // //                     </label>
// // // // // //                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// // // // // //                       <Heart size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // // // //                       <select
// // // // // //                         name="relationship"
// // // // // //                         value={guestData.relationship || ''}
// // // // // //                         onChange={handleInputChange}
// // // // // //                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 appearance-none"
// // // // // //                       >
// // // // // //                         <option value="" disabled>Select relationship</option>
// // // // // //                         <option value="Spouse/Partner">Spouse/Partner</option>
// // // // // //                         <option value="Child">Child</option>
// // // // // //                         <option value="Parent">Parent</option>
// // // // // //                         <option value="Sibling">Sibling</option>
// // // // // //                         <option value="Extended Family">Extended Family</option>
// // // // // //                         <option value="Close Friend">Close Friend</option>
// // // // // //                         <option value="Friend">Friend</option>
// // // // // //                         <option value="Colleague">Colleague</option>
// // // // // //                         <option value="Other">Other</option>
// // // // // //                       </select>
// // // // // //                     </div>
// // // // // //                   </div>

// // // // // //                   {/* Contact Information */}
// // // // // //                   <div className="space-y-2">
// // // // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400">
// // // // // //                       Contact Method
// // // // // //                     </label>
// // // // // //                     <div className="flex gap-2">
// // // // // //                       <label className="flex-1 flex items-center gap-2 p-2 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-700/50 transition-colors">
// // // // // //                         <input
// // // // // //                           type="radio"
// // // // // //                           name="contactMethod"
// // // // // //                           value="email"
// // // // // //                           checked={guestData.contactMethod === 'email'}
// // // // // //                           onChange={handleInputChange}
// // // // // //                           className="h-4 w-4 text-primary-600 focus:ring-primary-500"
// // // // // //                         />
// // // // // //                         <Mail size={16} className="text-gray-500 dark:text-neutral-400" />
// // // // // //                         <span className="text-sm text-gray-700 dark:text-neutral-300">Email</span>
// // // // // //                       </label>
                      
// // // // // //                       <label className="flex-1 flex items-center gap-2 p-2 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-700/50 transition-colors">
// // // // // //                         <input
// // // // // //                           type="radio"
// // // // // //                           name="contactMethod"
// // // // // //                           value="whatsapp"
// // // // // //                           checked={guestData.contactMethod === 'whatsapp'}
// // // // // //                           onChange={handleInputChange}
// // // // // //                           className="h-4 w-4 text-primary-600 focus:ring-primary-500"
// // // // // //                         />
// // // // // //                         <MessageCircle size={16} className="text-gray-500 dark:text-neutral-400" />
// // // // // //                         <span className="text-sm text-gray-700 dark:text-neutral-300">WhatsApp</span>
// // // // // //                       </label>
// // // // // //                     </div>
// // // // // //                   </div>

// // // // // //                   {/* Email or Phone based on selection */}
// // // // // //                   {guestData.contactMethod && (
// // // // // //                     <div>
// // // // // //                       <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // // //                         {guestData.contactMethod === 'email' ? 'Email Address' : 'WhatsApp Number'}
// // // // // //                       </label>
// // // // // //                       <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// // // // // //                         {guestData.contactMethod === 'email' ? (
// // // // // //                           <Mail size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // // // //                         ) : (
// // // // // //                           <Phone size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // // // //                         )}
// // // // // //                         <input
// // // // // //                           type={guestData.contactMethod === 'email' ? 'email' : 'tel'}
// // // // // //                           name="contactValue"
// // // // // //                           value={guestData.contactValue || ''}
// // // // // //                           onChange={handleInputChange}
// // // // // //                           placeholder={guestData.contactMethod === 'email' ? 'Enter email address' : 'Enter WhatsApp number'}
// // // // // //                           className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
// // // // // //                         />
// // // // // //                       </div>
// // // // // //                     </div>
// // // // // //                   )}

// // // // // //                   {/* Meal Preference */}
// // // // // //                   <div>
// // // // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // // //                       Meal Preference
// // // // // //                     </label>
// // // // // //                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// // // // // //                       <Utensils size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // // // //                       <select
// // // // // //                         name="mealPreference"
// // // // // //                         value={guestData.mealPreference || ''}
// // // // // //                         onChange={handleInputChange}
// // // // // //                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 appearance-none"
// // // // // //                       >
// // // // // //                         <option value="" disabled>Select meal preference</option>
// // // // // //                         <option value="Nigerian (Jollof Rice)">Nigerian (Jollof Rice)</option>
// // // // // //                         <option value="Nigerian (Moi Moi)">Nigerian (Moi Moi)</option>
// // // // // //                         <option value="Nigerian (Swallow & Soup)">Nigerian (Swallow & Soup)</option>
// // // // // //                         <option value="Continental (Grilled Chicken)">Continental (Grilled Chicken)</option>
// // // // // //                         <option value="Continental (Salad)">Continental (Salad)</option>
// // // // // //                         <option value="Vegetarian">Vegetarian</option>
// // // // // //                         <option value="Vegan">Vegan</option>
// // // // // //                         <option value="Special Diet">Special Diet (Please specify)</option>
// // // // // //                       </select>
// // // // // //                     </div>
// // // // // //                   </div>

// // // // // //                   {/* Special Dietary Requirements (conditional) */}
// // // // // //                   {guestData.mealPreference === 'Special Diet' && (
// // // // // //                     <div>
// // // // // //                       <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // // //                         Special Dietary Requirements
// // // // // //                       </label>
// // // // // //                       <textarea
// // // // // //                         name="dietaryRequirements"
// // // // // //                         value={guestData.dietaryRequirements || ''}
// // // // // //                         onChange={handleInputChange}
// // // // // //                         placeholder="Please specify any allergies or dietary restrictions"
// // // // // //                         className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500 resize-none h-20"
// // // // // //                       />
// // // // // //                     </div>
// // // // // //                   )}

// // // // // //                   {/* Additional Notes */}
// // // // // //                   <div>
// // // // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // // //                       Additional Notes (Optional)
// // // // // //                     </label>
// // // // // //                     <textarea
// // // // // //                       name="notes"
// // // // // //                       value={guestData.notes || ''}
// // // // // //                       onChange={handleInputChange}
// // // // // //                       placeholder="Any additional information for this guest"
// // // // // //                       className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500 resize-none h-20"
// // // // // //                     />
// // // // // //                   </div>

// // // // // //                   {/* Action Buttons */}
// // // // // //                   <div className="flex justify-end space-x-2 pt-2">
// // // // // //                     <motion.button
// // // // // //                       onClick={() => setIsEditing(false)}
// // // // // //                       className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-neutral-800 text-primary-700 dark:text-primary-300 border border-primary-300 dark:border-primary-700 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20"
// // // // // //                       whileHover={{ scale: 1.03 }}
// // // // // //                       whileTap={{ scale: 0.97 }}
// // // // // //                     >
// // // // // //                       Done
// // // // // //                     </motion.button>
// // // // // //                   </div>
// // // // // //                 </div>
// // // // // //               ) : (
// // // // // //                 // View Mode
// // // // // //                 <div className="space-y-3">
// // // // // //                   {/* Basic Details */}
// // // // // //                   <div className="grid grid-cols-2 gap-3">
// // // // // //                     <div>
// // // // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Name</div>
// // // // // //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// // // // // //                         <User size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // // //                         {guestData.name || 'Not specified'}
// // // // // //                       </div>
// // // // // //                     </div>
                    
// // // // // //                     <div>
// // // // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Relationship</div>
// // // // // //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// // // // // //                         <Heart size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // // //                         {guestData.relationship || 'Not specified'}
// // // // // //                       </div>
// // // // // //                     </div>
// // // // // //                   </div>

// // // // // //                   {/* Contact & Meal */}
// // // // // //                   <div className="grid grid-cols-2 gap-3">
// // // // // //                     <div>
// // // // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Contact</div>
// // // // // //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// // // // // //                         {guestData.contactMethod === 'email' ? (
// // // // // //                           <Mail size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // // //                         ) : guestData.contactMethod === 'whatsapp' ? (
// // // // // //                           <MessageCircle size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // // //                         ) : (
// // // // // //                           <Share2 size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // // //                         )}
// // // // // //                         {guestData.contactValue || 'Not provided'}
// // // // // //                       </div>
// // // // // //                     </div>
                    
// // // // // //                     <div>
// // // // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Meal Preference</div>
// // // // // //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// // // // // //                         <Utensils size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // // //                         {guestData.mealPreference || 'Not selected'}
// // // // // //                       </div>
// // // // // //                     </div>
// // // // // //                   </div>
                  
// // // // // //                   {/* Notes (if any) */}
// // // // // //                   {guestData.notes && (
// // // // // //                     <div>
// // // // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Additional Notes</div>
// // // // // //                       <div className="text-sm text-gray-700 dark:text-neutral-300 bg-gray-50 dark:bg-neutral-800/50 p-2 rounded-md">
// // // // // //                         {guestData.notes}
// // // // // //                       </div>
// // // // // //                     </div>
// // // // // //                   )}

// // // // // //                   {/* Action Buttons */}
// // // // // //                   <div className="flex justify-end space-x-2 pt-2">
// // // // // //                     <motion.button
// // // // // //                       onClick={() => setIsEditing(true)}
// // // // // //                       className="px-3 py-1.5 text-xs font-medium flex items-center gap-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-md hover:bg-primary-200 dark:hover:bg-primary-900/50"
// // // // // //                       whileHover={{ scale: 1.03 }}
// // // // // //                       whileTap={{ scale: 0.97 }}
// // // // // //                     >
// // // // // //                       <Edit size={14} />
// // // // // //                       <span>Edit</span>
// // // // // //                     </motion.button>
                    
// // // // // //                     <motion.button
// // // // // //                       onClick={() => onShareInvite(index)}
// // // // // //                       className="px-3 py-1.5 text-xs font-medium flex items-center gap-1 bg-primary-200 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 rounded-md hover:bg-primary-300 dark:hover:bg-primary-900/60"
// // // // // //                       whileHover={{ scale: 1.03 }}
// // // // // //                       whileTap={{ scale: 0.97 }}
// // // // // //                     >
// // // // // //                       <Share2 size={14} />
// // // // // //                       <span>Share Invite</span>
// // // // // //                     </motion.button>
                    
// // // // // //                     <motion.button
// // // // // //                       onClick={() => onSendInvite(index)}
// // // // // //                       className="px-3 py-1.5 text-xs font-medium flex items-center gap-1 bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white rounded-md"
// // // // // //                       whileHover={{ scale: 1.03 }}
// // // // // //                       whileTap={{ scale: 0.97 }}
// // // // // //                     >
// // // // // //                       <Send size={14} />
// // // // // //                       <span>Send Invite</span>
// // // // // //                     </motion.button>
// // // // // //                   </div>
// // // // // //                 </div>
// // // // // //               )}
// // // // // //             </motion.div>
// // // // // //           )}
// // // // // //         </AnimatePresence>
// // // // // //       </div>
// // // // // //     </motion.div>
// // // // // //   );
// // // // // // };

// // // // // // export default GuestCard;

// // // // // import React, { useState, useEffect, useRef } from 'react';
// // // // // import { motion, AnimatePresence } from 'framer-motion';
// // // // // import { 
// // // // //   Edit, Trash2, Copy, Check, ChevronDown, ChevronUp,
// // // // //   User, Heart, Mail, Phone, Utensils, MessageCircle, Send, Share2
// // // // // } from 'lucide-react';

// // // // // // Content variants for animations
// // // // // const contentVariants = {
// // // // //   collapsed: { opacity: 0, height: 0 },
// // // // //   expanded: { opacity: 1, height: 'auto' }
// // // // // };

// // // // // const GuestCard = ({ guest, index, onUpdate, onRemove, onSendInvite, onShareInvite }) => {
// // // // //   const [isExpanded, setIsExpanded] = useState(false);
// // // // //   const [isEditing, setIsEditing] = useState(false);
// // // // //   const [guestData, setGuestData] = useState(guest);
// // // // //   const [copySuccess, setCopySuccess] = useState(false);
// // // // //   const [showOptions, setShowOptions] = useState(false);
  
// // // // //   // Use refs to prevent infinite loops and handle outside clicks
// // // // //   const prevGuestRef = useRef(guest);
// // // // //   const hasUpdatedRef = useRef(false);
// // // // //   const optionsRef = useRef(null);
// // // // //   const buttonRef = useRef(null);

// // // // //   // Handle outside clicks for the options dropdown
// // // // //   useEffect(() => {
// // // // //     const handleClickOutside = (event) => {
// // // // //       if (showOptions && 
// // // // //           optionsRef.current && 
// // // // //           !optionsRef.current.contains(event.target) &&
// // // // //           buttonRef.current && 
// // // // //           !buttonRef.current.contains(event.target)) {
// // // // //         setShowOptions(false);
// // // // //       }
// // // // //     };

// // // // //     document.addEventListener('mousedown', handleClickOutside);
// // // // //     return () => {
// // // // //       document.removeEventListener('mousedown', handleClickOutside);
// // // // //     };
// // // // //   }, [showOptions]);

// // // // //   // Sync from props to local state only when props change significantly
// // // // //   useEffect(() => {
// // // // //     // Only update if the guest prop has actually changed
// // // // //     if (JSON.stringify(prevGuestRef.current) !== JSON.stringify(guest)) {
// // // // //       setGuestData(guest);
// // // // //       prevGuestRef.current = guest;
// // // // //     }
// // // // //   }, [guest]);

// // // // //   // Sync from local state to parent only when editing ends
// // // // //   useEffect(() => {
// // // // //     // Only send updates to parent when editing state changes from true to false
// // // // //     if (hasUpdatedRef.current && !isEditing) {
// // // // //       onUpdate(index, guestData);
// // // // //     }
    
// // // // //     // If we enter edit mode, set the flag to true
// // // // //     if (isEditing) {
// // // // //       hasUpdatedRef.current = true;
// // // // //     }
// // // // //   }, [isEditing]);

// // // // //   const handleInputChange = (e) => {
// // // // //     const { name, value } = e.target;
// // // // //     setGuestData(prev => ({
// // // // //       ...prev,
// // // // //       [name]: value
// // // // //     }));
// // // // //   };

// // // // //   const toggleExpand = () => {
// // // // //     setIsExpanded(!isExpanded);
// // // // //     if (!isExpanded) {
// // // // //       setShowOptions(false);
// // // // //     }
// // // // //   };

// // // // //   // Toggle options dropdown
// // // // //   const toggleOptions = (e) => {
// // // // //     e.stopPropagation(); // Prevent event from reaching the document
// // // // //     setShowOptions(!showOptions);
// // // // //   };

// // // // //   // Copy invite link to clipboard
// // // // //   const copyInviteLink = () => {
// // // // //     const baseUrl = window.location.origin;
// // // // //     const link = `${baseUrl}/rsvp?guest=${encodeURIComponent(guest.name || 'Guest')}&id=${Math.random().toString(36).substr(2, 9)}`;
    
// // // // //     navigator.clipboard.writeText(link).then(() => {
// // // // //       setCopySuccess(true);
// // // // //       setTimeout(() => setCopySuccess(false), 2000);
// // // // //     });
// // // // //   };

// // // // //   return (
// // // // //     <motion.div 
// // // // //       layout
// // // // //       className="bg-white dark:bg-neutral-800 rounded-lg shadow-md overflow-hidden border border-gray-100 dark:border-neutral-700"
// // // // //       initial={{ opacity: 0, y: 20 }}
// // // // //       animate={{ opacity: 1, y: 0 }}
// // // // //       transition={{ duration: 0.3, delay: index * 0.1 }}
// // // // //     >
// // // // //       {/* Card Header */}
// // // // //       <div className="bg-gradient-to-r from-primary-100 to-primary-50 dark:from-primary-900/40 dark:to-primary-900/20 px-4 py-3">
// // // // //         <div className="flex justify-between items-center">
// // // // //           <div className="flex items-center gap-2">
// // // // //             <div className="w-8 h-8 rounded-full bg-primary-600 dark:bg-primary-700 flex items-center justify-center text-white font-semibold">
// // // // //               {index + 1}
// // // // //             </div>
// // // // //             <h3 className="font-medium text-primary-800 dark:text-primary-300">
// // // // //               {guest.name || `Guest ${index + 1}`}
// // // // //             </h3>
// // // // //           </div>
// // // // //           <div className="flex items-center gap-1">
// // // // //             <motion.button
// // // // //               onClick={() => onRemove(index)}
// // // // //               className="p-1.5 text-gray-500 dark:text-neutral-400 hover:text-red-500 dark:hover:text-red-400 rounded-full hover:bg-white/60 dark:hover:bg-neutral-700/60"
// // // // //               whileHover={{ scale: 1.1 }}
// // // // //               whileTap={{ scale: 0.9 }}
// // // // //               title="Remove guest"
// // // // //             >
// // // // //               <Trash2 size={16} />
// // // // //             </motion.button>
// // // // //             <motion.button
// // // // //               onClick={toggleExpand}
// // // // //               className="p-1.5 text-gray-500 dark:text-neutral-400 hover:text-primary-700 dark:hover:text-primary-300 rounded-full hover:bg-white/60 dark:hover:bg-neutral-700/60"
// // // // //               whileHover={{ scale: 1.1 }}
// // // // //               whileTap={{ scale: 0.9 }}
// // // // //               title={isExpanded ? "Collapse" : "Expand"}
// // // // //             >
// // // // //               {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
// // // // //             </motion.button>
// // // // //           </div>
// // // // //         </div>
// // // // //       </div>

// // // // //       {/* Card Content */}
// // // // //       <div className="p-4">
// // // // //         {/* Non-expanded Quick Info */}
// // // // //         {!isExpanded && (
// // // // //           <div className="flex items-center justify-between">
// // // // //             <div className="flex items-center gap-2 flex-wrap">
// // // // //               <div className="text-xs px-2 py-1 bg-primary-50 dark:bg-primary-900/20 rounded-full text-primary-700 dark:text-primary-300">
// // // // //                 {guest.relationship || "Relationship not set"}
// // // // //               </div>
// // // // //               {guest.contactMethod && (
// // // // //                 <div className="text-xs px-2 py-1 bg-green-50 dark:bg-green-900/20 rounded-full text-green-700 dark:text-green-300 flex items-center gap-1">
// // // // //                   {guest.contactMethod === 'email' ? (
// // // // //                     <>
// // // // //                       <Mail size={12} />
// // // // //                       <span>Email</span>
// // // // //                     </>
// // // // //                   ) : (
// // // // //                     <>
// // // // //                       <MessageCircle size={12} />
// // // // //                       <span>WhatsApp</span>
// // // // //                     </>
// // // // //                   )}
// // // // //                 </div>
// // // // //               )}
// // // // //               {guest.mealPreference && (
// // // // //                 <div className="text-xs px-2 py-1 bg-amber-50 dark:bg-amber-900/20 rounded-full text-amber-700 dark:text-amber-300 flex items-center gap-1">
// // // // //                   <Utensils size={12} />
// // // // //                   <span>Meal selected</span>
// // // // //                 </div>
// // // // //               )}
// // // // //             </div>
            
// // // // //             <div className="flex items-center gap-2">
// // // // //               {!guest.selfCompleted && (
// // // // //                 <div className="relative">
// // // // //                   <motion.button
// // // // //                     ref={buttonRef}
// // // // //                     onClick={toggleOptions}
// // // // //                     className="py-1.5 px-3 text-xs font-medium bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white rounded-md"
// // // // //                     whileHover={{ scale: 1.03 }}
// // // // //                     whileTap={{ scale: 0.97 }}
// // // // //                   >
// // // // //                     Manage Details
// // // // //                   </motion.button>
                  
// // // // //                   {/* Options Dropdown */}
// // // // //                   <AnimatePresence>
// // // // //                     {showOptions && (
// // // // //                       <motion.div 
// // // // //                         ref={optionsRef}
// // // // //                         className="absolute right-0 top-8 w-56 bg-white dark:bg-neutral-800 rounded-md shadow-lg z-20 border border-gray-200 dark:border-neutral-700 py-1"
// // // // //                         initial={{ opacity: 0, y: -10 }}
// // // // //                         animate={{ opacity: 1, y: 0 }}
// // // // //                         exit={{ opacity: 0, y: -10 }}
// // // // //                         onClick={(e) => e.stopPropagation()}
// // // // //                       >
// // // // //                         <button 
// // // // //                           onClick={() => {
// // // // //                             setIsExpanded(true);
// // // // //                             setIsEditing(true);
// // // // //                             setShowOptions(false);
// // // // //                           }}
// // // // //                           className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
// // // // //                         >
// // // // //                           <Edit size={14} />
// // // // //                           <span>Fill details myself</span>
// // // // //                         </button>
// // // // //                         <button 
// // // // //                           onClick={(e) => {
// // // // //                             e.stopPropagation();
// // // // //                             onSendInvite(index);
// // // // //                             setShowOptions(false);
// // // // //                           }}
// // // // //                           className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
// // // // //                         >
// // // // //                           <Send size={14} />
// // // // //                           <span>Send invite to guest</span>
// // // // //                         </button>
// // // // //                         <button
// // // // //                           onClick={(e) => {
// // // // //                             e.stopPropagation();
// // // // //                             onShareInvite(index);
// // // // //                             setShowOptions(false);
// // // // //                           }}
// // // // //                           className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
// // // // //                         >
// // // // //                           <Share2 size={14} />
// // // // //                           <span>Share invite link</span>
// // // // //                         </button>
// // // // //                         <button
// // // // //                           onClick={(e) => {
// // // // //                             e.stopPropagation();
// // // // //                             copyInviteLink();
// // // // //                             setShowOptions(false);
// // // // //                           }}
// // // // //                           className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
// // // // //                         >
// // // // //                           <Copy size={14} />
// // // // //                           <span>Copy invitation link</span>
// // // // //                         </button>
// // // // //                       </motion.div>
// // // // //                     )}
// // // // //                   </AnimatePresence>
// // // // //                 </div>
// // // // //               )}
              
// // // // //               {guest.selfCompleted && (
// // // // //                 <div className="text-xs px-2 py-1 bg-green-500 text-white rounded-md flex items-center gap-1">
// // // // //                   <Check size={12} />
// // // // //                   <span>Completed</span>
// // // // //                 </div>
// // // // //               )}
              
// // // // //               {copySuccess && (
// // // // //                 <motion.div
// // // // //                   initial={{ opacity: 0, scale: 0.8 }}
// // // // //                   animate={{ opacity: 1, scale: 1 }}
// // // // //                   exit={{ opacity: 0, scale: 0.8 }}
// // // // //                   className="absolute right-0 top-8 bg-black/80 text-white text-xs px-2 py-1 rounded z-20"
// // // // //                 >
// // // // //                   Link copied!
// // // // //                 </motion.div>
// // // // //               )}
// // // // //             </div>
// // // // //           </div>
// // // // //         )}

// // // // //         {/* Expanded Content */}
// // // // //         <AnimatePresence>
// // // // //           {isExpanded && (
// // // // //             <motion.div
// // // // //               variants={contentVariants}
// // // // //               initial="collapsed"
// // // // //               animate="expanded"
// // // // //               exit="collapsed"
// // // // //               transition={{ duration: 0.3 }}
// // // // //               className="mt-4 space-y-4"
// // // // //             >
// // // // //               {isEditing ? (
// // // // //                 // Edit Mode
// // // // //                 <div className="space-y-4">
// // // // //                   {/* Basic Info */}
// // // // //                   <div>
// // // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // //                       Full Name
// // // // //                     </label>
// // // // //                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// // // // //                       <User size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // // //                       <input
// // // // //                         type="text"
// // // // //                         name="name"
// // // // //                         value={guestData.name || ''}
// // // // //                         onChange={handleInputChange}
// // // // //                         placeholder="Enter guest name"
// // // // //                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
// // // // //                       />
// // // // //                     </div>
// // // // //                   </div>

// // // // //                   {/* Relationship */}
// // // // //                   <div>
// // // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // //                       Relationship to You
// // // // //                     </label>
// // // // //                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// // // // //                       <Heart size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // // //                       <select
// // // // //                         name="relationship"
// // // // //                         value={guestData.relationship || ''}
// // // // //                         onChange={handleInputChange}
// // // // //                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 appearance-none"
// // // // //                       >
// // // // //                         <option value="" disabled>Select relationship</option>
// // // // //                         <option value="Spouse/Partner">Spouse/Partner</option>
// // // // //                         <option value="Child">Child</option>
// // // // //                         <option value="Parent">Parent</option>
// // // // //                         <option value="Sibling">Sibling</option>
// // // // //                         <option value="Extended Family">Extended Family</option>
// // // // //                         <option value="Close Friend">Close Friend</option>
// // // // //                         <option value="Friend">Friend</option>
// // // // //                         <option value="Colleague">Colleague</option>
// // // // //                         <option value="Other">Other</option>
// // // // //                       </select>
// // // // //                     </div>
// // // // //                   </div>

// // // // //                   {/* Contact Information */}
// // // // //                   <div className="space-y-2">
// // // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400">
// // // // //                       Contact Method
// // // // //                     </label>
// // // // //                     <div className="flex gap-2">
// // // // //                       <label className="flex-1 flex items-center gap-2 p-2 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-700/50 transition-colors">
// // // // //                         <input
// // // // //                           type="radio"
// // // // //                           name="contactMethod"
// // // // //                           value="email"
// // // // //                           checked={guestData.contactMethod === 'email'}
// // // // //                           onChange={handleInputChange}
// // // // //                           className="h-4 w-4 text-primary-600 focus:ring-primary-500"
// // // // //                         />
// // // // //                         <Mail size={16} className="text-gray-500 dark:text-neutral-400" />
// // // // //                         <span className="text-sm text-gray-700 dark:text-neutral-300">Email</span>
// // // // //                       </label>
                      
// // // // //                       <label className="flex-1 flex items-center gap-2 p-2 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-700/50 transition-colors">
// // // // //                         <input
// // // // //                           type="radio"
// // // // //                           name="contactMethod"
// // // // //                           value="whatsapp"
// // // // //                           checked={guestData.contactMethod === 'whatsapp'}
// // // // //                           onChange={handleInputChange}
// // // // //                           className="h-4 w-4 text-primary-600 focus:ring-primary-500"
// // // // //                         />
// // // // //                         <MessageCircle size={16} className="text-gray-500 dark:text-neutral-400" />
// // // // //                         <span className="text-sm text-gray-700 dark:text-neutral-300">WhatsApp</span>
// // // // //                       </label>
// // // // //                     </div>
// // // // //                   </div>

// // // // //                   {/* Email or Phone based on selection */}
// // // // //                   {guestData.contactMethod && (
// // // // //                     <div>
// // // // //                       <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // //                         {guestData.contactMethod === 'email' ? 'Email Address' : 'WhatsApp Number'}
// // // // //                       </label>
// // // // //                       <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// // // // //                         {guestData.contactMethod === 'email' ? (
// // // // //                           <Mail size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // // //                         ) : (
// // // // //                           <Phone size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // // //                         )}
// // // // //                         <input
// // // // //                           type={guestData.contactMethod === 'email' ? 'email' : 'tel'}
// // // // //                           name="contactValue"
// // // // //                           value={guestData.contactValue || ''}
// // // // //                           onChange={handleInputChange}
// // // // //                           placeholder={guestData.contactMethod === 'email' ? 'Enter email address' : 'Enter WhatsApp number'}
// // // // //                           className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
// // // // //                         />
// // // // //                       </div>
// // // // //                     </div>
// // // // //                   )}

// // // // //                   {/* Meal Preference */}
// // // // //                   <div>
// // // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // //                       Meal Preference
// // // // //                     </label>
// // // // //                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// // // // //                       <Utensils size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // // //                       <select
// // // // //                         name="mealPreference"
// // // // //                         value={guestData.mealPreference || ''}
// // // // //                         onChange={handleInputChange}
// // // // //                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 appearance-none"
// // // // //                       >
// // // // //                         <option value="" disabled>Select meal preference</option>
// // // // //                         <option value="Nigerian (Jollof Rice)">Nigerian (Jollof Rice)</option>
// // // // //                         <option value="Nigerian (Moi Moi)">Nigerian (Moi Moi)</option>
// // // // //                         <option value="Nigerian (Swallow & Soup)">Nigerian (Swallow & Soup)</option>
// // // // //                         <option value="Continental (Grilled Chicken)">Continental (Grilled Chicken)</option>
// // // // //                         <option value="Continental (Salad)">Continental (Salad)</option>
// // // // //                         <option value="Vegetarian">Vegetarian</option>
// // // // //                         <option value="Vegan">Vegan</option>
// // // // //                         <option value="Special Diet">Special Diet (Please specify)</option>
// // // // //                       </select>
// // // // //                     </div>
// // // // //                   </div>

// // // // //                   {/* Special Dietary Requirements (conditional) */}
// // // // //                   {guestData.mealPreference === 'Special Diet' && (
// // // // //                     <div>
// // // // //                       <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // //                         Special Dietary Requirements
// // // // //                       </label>
// // // // //                       <textarea
// // // // //                         name="dietaryRequirements"
// // // // //                         value={guestData.dietaryRequirements || ''}
// // // // //                         onChange={handleInputChange}
// // // // //                         placeholder="Please specify any allergies or dietary restrictions"
// // // // //                         className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500 resize-none h-20"
// // // // //                       />
// // // // //                     </div>
// // // // //                   )}

// // // // //                   {/* Additional Notes */}
// // // // //                   <div>
// // // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // // //                       Additional Notes (Optional)
// // // // //                     </label>
// // // // //                     <textarea
// // // // //                       name="notes"
// // // // //                       value={guestData.notes || ''}
// // // // //                       onChange={handleInputChange}
// // // // //                       placeholder="Any additional information for this guest"
// // // // //                       className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500 resize-none h-20"
// // // // //                     />
// // // // //                   </div>

// // // // //                   {/* Action Buttons */}
// // // // //                   <div className="flex justify-end space-x-2 pt-2">
// // // // //                     <motion.button
// // // // //                       onClick={() => setIsEditing(false)}
// // // // //                       className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-neutral-800 text-primary-700 dark:text-primary-300 border border-primary-300 dark:border-primary-700 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20"
// // // // //                       whileHover={{ scale: 1.03 }}
// // // // //                       whileTap={{ scale: 0.97 }}
// // // // //                     >
// // // // //                       Done
// // // // //                     </motion.button>
// // // // //                   </div>
// // // // //                 </div>
// // // // //               ) : (
// // // // //                 // View Mode
// // // // //                 <div className="space-y-3">
// // // // //                   {/* Basic Details */}
// // // // //                   <div className="grid grid-cols-2 gap-3">
// // // // //                     <div>
// // // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Name</div>
// // // // //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// // // // //                         <User size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // //                         {guestData.name || 'Not specified'}
// // // // //                       </div>
// // // // //                     </div>
                    
// // // // //                     <div>
// // // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Relationship</div>
// // // // //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// // // // //                         <Heart size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // //                         {guestData.relationship || 'Not specified'}
// // // // //                       </div>
// // // // //                     </div>
// // // // //                   </div>

// // // // //                   {/* Contact & Meal */}
// // // // //                   <div className="grid grid-cols-2 gap-3">
// // // // //                     <div>
// // // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Contact</div>
// // // // //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// // // // //                         {guestData.contactMethod === 'email' ? (
// // // // //                           <Mail size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // //                         ) : guestData.contactMethod === 'whatsapp' ? (
// // // // //                           <MessageCircle size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // //                         ) : (
// // // // //                           <Share2 size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // //                         )}
// // // // //                         {guestData.contactValue || 'Not provided'}
// // // // //                       </div>
// // // // //                     </div>
                    
// // // // //                     <div>
// // // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Meal Preference</div>
// // // // //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// // // // //                         <Utensils size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // // //                         {guestData.mealPreference || 'Not selected'}
// // // // //                       </div>
// // // // //                     </div>
// // // // //                   </div>
                  
// // // // //                   {/* Notes (if any) */}
// // // // //                   {guestData.notes && (
// // // // //                     <div>
// // // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Additional Notes</div>
// // // // //                       <div className="text-sm text-gray-700 dark:text-neutral-300 bg-gray-50 dark:bg-neutral-800/50 p-2 rounded-md">
// // // // //                         {guestData.notes}
// // // // //                       </div>
// // // // //                     </div>
// // // // //                   )}

// // // // //                   {/* Action Buttons */}
// // // // //                   <div className="flex justify-end space-x-2 pt-2">
// // // // //                     <motion.button
// // // // //                       onClick={() => setIsEditing(true)}
// // // // //                       className="px-3 py-1.5 text-xs font-medium flex items-center gap-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-md hover:bg-primary-200 dark:hover:bg-primary-900/50"
// // // // //                       whileHover={{ scale: 1.03 }}
// // // // //                       whileTap={{ scale: 0.97 }}
// // // // //                     >
// // // // //                       <Edit size={14} />
// // // // //                       <span>Edit</span>
// // // // //                     </motion.button>
                    
// // // // //                     <motion.button
// // // // //                       onClick={() => onShareInvite(index)}
// // // // //                       className="px-3 py-1.5 text-xs font-medium flex items-center gap-1 bg-primary-200 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 rounded-md hover:bg-primary-300 dark:hover:bg-primary-900/60"
// // // // //                       whileHover={{ scale: 1.03 }}
// // // // //                       whileTap={{ scale: 0.97 }}
// // // // //                     >
// // // // //                       <Share2 size={14} />
// // // // //                       <span>Share Invite</span>
// // // // //                     </motion.button>
                    
// // // // //                     <motion.button
// // // // //                       onClick={() => onSendInvite(index)}
// // // // //                       className="px-3 py-1.5 text-xs font-medium flex items-center gap-1 bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white rounded-md"
// // // // //                       whileHover={{ scale: 1.03 }}
// // // // //                       whileTap={{ scale: 0.97 }}
// // // // //                     >
// // // // //                       <Send size={14} />
// // // // //                       <span>Send Invite</span>
// // // // //                     </motion.button>
// // // // //                   </div>
// // // // //                 </div>
// // // // //               )}
// // // // //             </motion.div>
// // // // //           )}
// // // // //         </AnimatePresence>
// // // // //       </div>
// // // // //     </motion.div>
// // // // //   );
// // // // // };

// // // // // export default GuestCard;
// // // // import React, { useState, useEffect, useRef } from 'react';
// // // // import { motion, AnimatePresence } from 'framer-motion';
// // // // import { 
// // // //   Edit, Trash2, Copy, Check, ChevronDown, ChevronUp,
// // // //   User, Heart, Mail, Phone, Utensils, MessageCircle, Send, Share2
// // // // } from 'lucide-react';

// // // // // Content variants for animations
// // // // const contentVariants = {
// // // //   collapsed: { opacity: 0, height: 0 },
// // // //   expanded: { opacity: 1, height: 'auto' }
// // // // };

// // // // const GuestCard = ({ guest, index, onUpdate, onRemove, onSendInvite, onShareInvite }) => {
// // // //   const [isExpanded, setIsExpanded] = useState(false);
// // // //   const [isEditing, setIsEditing] = useState(false);
// // // //   const [guestData, setGuestData] = useState(guest);
// // // //   const [copySuccess, setCopySuccess] = useState(false);
// // // //   const [showOptions, setShowOptions] = useState(false);
  
// // // //   // Use refs to prevent infinite loops and handle outside clicks
// // // //   const prevGuestRef = useRef(guest);
// // // //   const hasUpdatedRef = useRef(false);
// // // //   const optionsRef = useRef(null);
// // // //   const buttonRef = useRef(null);

// // // //   // Handle outside clicks for the options dropdown
// // // //   useEffect(() => {
// // // //     const handleClickOutside = (event) => {
// // // //       if (showOptions && 
// // // //           optionsRef.current && 
// // // //           !optionsRef.current.contains(event.target) &&
// // // //           buttonRef.current && 
// // // //           !buttonRef.current.contains(event.target)) {
// // // //         setShowOptions(false);
// // // //       }
// // // //     };

// // // //     document.addEventListener('mousedown', handleClickOutside);
// // // //     return () => {
// // // //       document.removeEventListener('mousedown', handleClickOutside);
// // // //     };
// // // //   }, [showOptions]);

// // // //   // Sync from props to local state only when props change significantly
// // // //   useEffect(() => {
// // // //     // Only update if the guest prop has actually changed
// // // //     if (JSON.stringify(prevGuestRef.current) !== JSON.stringify(guest)) {
// // // //       setGuestData(guest);
// // // //       prevGuestRef.current = guest;
// // // //     }
// // // //   }, [guest]);

// // // //   // Sync from local state to parent only when editing ends
// // // //   useEffect(() => {
// // // //     // Only send updates to parent when editing state changes from true to false
// // // //     if (hasUpdatedRef.current && !isEditing) {
// // // //       onUpdate(index, guestData);
// // // //     }
    
// // // //     // If we enter edit mode, set the flag to true
// // // //     if (isEditing) {
// // // //       hasUpdatedRef.current = true;
// // // //     }
// // // //   }, [isEditing, index, onUpdate, guestData]);

// // // //   const handleInputChange = (e) => {
// // // //     const { name, value } = e.target;
// // // //     setGuestData(prev => ({
// // // //       ...prev,
// // // //       [name]: value
// // // //     }));
// // // //   };

// // // //   const toggleExpand = () => {
// // // //     setIsExpanded(!isExpanded);
// // // //     if (!isExpanded) {
// // // //       setShowOptions(false);
// // // //     }
// // // //   };

// // // //   // Toggle options dropdown
// // // //   const toggleOptions = (e) => {
// // // //     e.stopPropagation(); // Prevent event from reaching the document
// // // //     setShowOptions(!showOptions);
// // // //   };

// // // //   // Copy invite link to clipboard
// // // //   const copyInviteLink = () => {
// // // //     const baseUrl = window.location.origin;
// // // //     const link = `${baseUrl}/rsvp?guest=${encodeURIComponent(guest.name || 'Guest')}&id=${Math.random().toString(36).substr(2, 9)}`;
    
// // // //     navigator.clipboard.writeText(link).then(() => {
// // // //       setCopySuccess(true);
// // // //       setTimeout(() => setCopySuccess(false), 2000);
// // // //     });
// // // //   };

// // // //   return (
// // // //     <motion.div 
// // // //       layout
// // // //       className="bg-white dark:bg-neutral-800 rounded-lg shadow-md border border-gray-100 dark:border-neutral-700 relative"
// // // //       initial={{ opacity: 0, y: 20 }}
// // // //       animate={{ opacity: 1, y: 0 }}
// // // //       transition={{ duration: 0.3, delay: index * 0.1 }}
// // // //     >
// // // //       {/* Card Header */}
// // // //       <div className="bg-gradient-to-r from-primary-100 to-primary-50 dark:from-primary-900/40 dark:to-primary-900/20 px-4 py-3">
// // // //         <div className="flex justify-between items-center">
// // // //           <div className="flex items-center gap-2">
// // // //             <div className="w-8 h-8 rounded-full bg-primary-600 dark:bg-primary-700 flex items-center justify-center text-white font-semibold">
// // // //               {index + 1}
// // // //             </div>
// // // //             <h3 className="font-medium text-primary-800 dark:text-primary-300">
// // // //               {guest.name || `Guest ${index + 1}`}
// // // //             </h3>
// // // //           </div>
// // // //           <div className="flex items-center gap-1">
// // // //             <motion.button
// // // //               onClick={() => onRemove(index)}
// // // //               className="p-1.5 text-gray-500 dark:text-neutral-400 hover:text-red-500 dark:hover:text-red-400 rounded-full hover:bg-white/60 dark:hover:bg-neutral-700/60"
// // // //               whileHover={{ scale: 1.1 }}
// // // //               whileTap={{ scale: 0.9 }}
// // // //               title="Remove guest"
// // // //             >
// // // //               <Trash2 size={16} />
// // // //             </motion.button>
// // // //             <motion.button
// // // //               onClick={toggleExpand}
// // // //               className="p-1.5 text-gray-500 dark:text-neutral-400 hover:text-primary-700 dark:hover:text-primary-300 rounded-full hover:bg-white/60 dark:hover:bg-neutral-700/60"
// // // //               whileHover={{ scale: 1.1 }}
// // // //               whileTap={{ scale: 0.9 }}
// // // //               title={isExpanded ? "Collapse" : "Expand"}
// // // //             >
// // // //               {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
// // // //             </motion.button>
// // // //           </div>
// // // //         </div>
// // // //       </div>

// // // //       {/* Card Content */}
// // // //       <div className="p-4">
// // // //         {/* Non-expanded Quick Info */}
// // // //         {!isExpanded && (
// // // //           <div className="flex items-center justify-between">
// // // //             <div className="flex items-center gap-2 flex-wrap">
// // // //               <div className="text-xs px-2 py-1 bg-primary-50 dark:bg-primary-900/20 rounded-full text-primary-700 dark:text-primary-300">
// // // //                 {guest.relationship || "Relationship not set"}
// // // //               </div>
// // // //               {guest.contactMethod && (
// // // //                 <div className="text-xs px-2 py-1 bg-green-50 dark:bg-green-900/20 rounded-full text-green-700 dark:text-green-300 flex items-center gap-1">
// // // //                   {guest.contactMethod === 'email' ? (
// // // //                     <>
// // // //                       <Mail size={12} />
// // // //                       <span>Email</span>
// // // //                     </>
// // // //                   ) : (
// // // //                     <>
// // // //                       <MessageCircle size={12} />
// // // //                       <span>WhatsApp</span>
// // // //                     </>
// // // //                   )}
// // // //                 </div>
// // // //               )}
// // // //               {guest.mealPreference && (
// // // //                 <div className="text-xs px-2 py-1 bg-amber-50 dark:bg-amber-900/20 rounded-full text-amber-700 dark:text-amber-300 flex items-center gap-1">
// // // //                   <Utensils size={12} />
// // // //                   <span>Meal selected</span>
// // // //                 </div>
// // // //               )}
// // // //             </div>
            
// // // //             <div className="flex items-center gap-2">
// // // //               {!guest.selfCompleted && (
// // // //                 <div className="relative">
// // // //                   <motion.button
// // // //                     ref={buttonRef}
// // // //                     onClick={toggleOptions}
// // // //                     className="py-1.5 px-3 text-xs font-medium bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white rounded-md"
// // // //                     whileHover={{ scale: 1.03 }}
// // // //                     whileTap={{ scale: 0.97 }}
// // // //                   >
// // // //                     Manage Details
// // // //                   </motion.button>
                  
// // // //                   {/* Options Dropdown - Positioned with fixed and higher z-index */}
// // // //                   {showOptions && (
// // // //                     <div className="fixed inset-0 z-50 overflow-hidden pointer-events-none">
// // // //                       <div className="absolute inset-0 bg-transparent pointer-events-auto" onClick={() => setShowOptions(false)}>
// // // //                         <AnimatePresence>
// // // //                           <motion.div 
// // // //                             ref={optionsRef}
// // // //                             className="absolute pointer-events-auto w-56 bg-white dark:bg-neutral-800 rounded-md shadow-lg border border-gray-200 dark:border-neutral-700 py-1"
// // // //                             initial={{ opacity: 0, y: -10 }}
// // // //                             animate={{ opacity: 1, y: 0 }}
// // // //                             exit={{ opacity: 0, y: -10 }}
// // // //                             style={{
// // // //                               top: buttonRef.current ? buttonRef.current.getBoundingClientRect().bottom + 5 : 0,
// // // //                               left: buttonRef.current ? buttonRef.current.getBoundingClientRect().left : 0,
// // // //                             }}
// // // //                             onClick={(e) => e.stopPropagation()}
// // // //                           >
// // // //                             <button 
// // // //                               onClick={() => {
// // // //                                 setIsExpanded(true);
// // // //                                 setIsEditing(true);
// // // //                                 setShowOptions(false);
// // // //                               }}
// // // //                               className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
// // // //                             >
// // // //                               <Edit size={14} />
// // // //                               <span>Fill details myself</span>
// // // //                             </button>
// // // //                             <button 
// // // //                               onClick={() => {
// // // //                                 onSendInvite(index);
// // // //                                 setShowOptions(false);
// // // //                               }}
// // // //                               className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
// // // //                             >
// // // //                               <Send size={14} />
// // // //                               <span>Send invite to guest</span>
// // // //                             </button>
// // // //                             <button
// // // //                               onClick={() => {
// // // //                                 onShareInvite(index);
// // // //                                 setShowOptions(false);
// // // //                               }}
// // // //                               className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
// // // //                             >
// // // //                               <Share2 size={14} />
// // // //                               <span>Share invite link</span>
// // // //                             </button>
// // // //                             <button
// // // //                               onClick={() => {
// // // //                                 copyInviteLink();
// // // //                                 setShowOptions(false);
// // // //                               }}
// // // //                               className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
// // // //                             >
// // // //                               <Copy size={14} />
// // // //                               <span>Copy invitation link</span>
// // // //                             </button>
// // // //                           </motion.div>
// // // //                         </AnimatePresence>
// // // //                       </div>
// // // //                     </div>
// // // //                   )}
// // // //                 </div>
// // // //               )}
              
// // // //               {guest.selfCompleted && (
// // // //                 <div className="text-xs px-2 py-1 bg-green-500 text-white rounded-md flex items-center gap-1">
// // // //                   <Check size={12} />
// // // //                   <span>Completed</span>
// // // //                 </div>
// // // //               )}
              
// // // //               {copySuccess && (
// // // //                 <motion.div
// // // //                   initial={{ opacity: 0, scale: 0.8 }}
// // // //                   animate={{ opacity: 1, scale: 1 }}
// // // //                   exit={{ opacity: 0, scale: 0.8 }}
// // // //                   className="fixed z-50 bg-black/80 text-white text-xs px-2 py-1 rounded"
// // // //                   style={{
// // // //                     top: buttonRef.current ? buttonRef.current.getBoundingClientRect().bottom + 5 : 0,
// // // //                     left: buttonRef.current ? buttonRef.current.getBoundingClientRect().left : 0,
// // // //                   }}
// // // //                 >
// // // //                   Link copied!
// // // //                 </motion.div>
// // // //               )}
// // // //             </div>
// // // //           </div>
// // // //         )}

// // // //         {/* Expanded Content */}
// // // //         <AnimatePresence>
// // // //           {isExpanded && (
// // // //             <motion.div
// // // //               variants={contentVariants}
// // // //               initial="collapsed"
// // // //               animate="expanded"
// // // //               exit="collapsed"
// // // //               transition={{ duration: 0.3 }}
// // // //               className="mt-4 space-y-4"
// // // //             >
// // // //               {isEditing ? (
// // // //                 // Edit Mode
// // // //                 <div className="space-y-4">
// // // //                   {/* Basic Info */}
// // // //                   <div>
// // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // //                       Full Name
// // // //                     </label>
// // // //                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// // // //                       <User size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // //                       <input
// // // //                         type="text"
// // // //                         name="name"
// // // //                         value={guestData.name || ''}
// // // //                         onChange={handleInputChange}
// // // //                         placeholder="Enter guest name"
// // // //                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
// // // //                       />
// // // //                     </div>
// // // //                   </div>

// // // //                   {/* Relationship */}
// // // //                   <div>
// // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // //                       Relationship to You
// // // //                     </label>
// // // //                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// // // //                       <Heart size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // //                       <select
// // // //                         name="relationship"
// // // //                         value={guestData.relationship || ''}
// // // //                         onChange={handleInputChange}
// // // //                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 appearance-none"
// // // //                       >
// // // //                         <option value="" disabled>Select relationship</option>
// // // //                         <option value="Spouse/Partner">Spouse/Partner</option>
// // // //                         <option value="Child">Child</option>
// // // //                         <option value="Parent">Parent</option>
// // // //                         <option value="Sibling">Sibling</option>
// // // //                         <option value="Extended Family">Extended Family</option>
// // // //                         <option value="Close Friend">Close Friend</option>
// // // //                         <option value="Friend">Friend</option>
// // // //                         <option value="Colleague">Colleague</option>
// // // //                         <option value="Other">Other</option>
// // // //                       </select>
// // // //                     </div>
// // // //                   </div>

// // // //                   {/* Contact Information */}
// // // //                   <div className="space-y-2">
// // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400">
// // // //                       Contact Method
// // // //                     </label>
// // // //                     <div className="flex gap-2">
// // // //                       <label className="flex-1 flex items-center gap-2 p-2 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-700/50 transition-colors">
// // // //                         <input
// // // //                           type="radio"
// // // //                           name="contactMethod"
// // // //                           value="email"
// // // //                           checked={guestData.contactMethod === 'email'}
// // // //                           onChange={handleInputChange}
// // // //                           className="h-4 w-4 text-primary-600 focus:ring-primary-500"
// // // //                         />
// // // //                         <Mail size={16} className="text-gray-500 dark:text-neutral-400" />
// // // //                         <span className="text-sm text-gray-700 dark:text-neutral-300">Email</span>
// // // //                       </label>
                      
// // // //                       <label className="flex-1 flex items-center gap-2 p-2 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-700/50 transition-colors">
// // // //                         <input
// // // //                           type="radio"
// // // //                           name="contactMethod"
// // // //                           value="whatsapp"
// // // //                           checked={guestData.contactMethod === 'whatsapp'}
// // // //                           onChange={handleInputChange}
// // // //                           className="h-4 w-4 text-primary-600 focus:ring-primary-500"
// // // //                         />
// // // //                         <MessageCircle size={16} className="text-gray-500 dark:text-neutral-400" />
// // // //                         <span className="text-sm text-gray-700 dark:text-neutral-300">WhatsApp</span>
// // // //                       </label>
// // // //                     </div>
// // // //                   </div>

// // // //                   {/* Email or Phone based on selection */}
// // // //                   {guestData.contactMethod && (
// // // //                     <div>
// // // //                       <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // //                         {guestData.contactMethod === 'email' ? 'Email Address' : 'WhatsApp Number'}
// // // //                       </label>
// // // //                       <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// // // //                         {guestData.contactMethod === 'email' ? (
// // // //                           <Mail size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // //                         ) : (
// // // //                           <Phone size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // //                         )}
// // // //                         <input
// // // //                           type={guestData.contactMethod === 'email' ? 'email' : 'tel'}
// // // //                           name="contactValue"
// // // //                           value={guestData.contactValue || ''}
// // // //                           onChange={handleInputChange}
// // // //                           placeholder={guestData.contactMethod === 'email' ? 'Enter email address' : 'Enter WhatsApp number'}
// // // //                           className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
// // // //                         />
// // // //                       </div>
// // // //                     </div>
// // // //                   )}

// // // //                   {/* Meal Preference */}
// // // //                   <div>
// // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // //                       Meal Preference
// // // //                     </label>
// // // //                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// // // //                       <Utensils size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // // //                       <select
// // // //                         name="mealPreference"
// // // //                         value={guestData.mealPreference || ''}
// // // //                         onChange={handleInputChange}
// // // //                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 appearance-none"
// // // //                       >
// // // //                         <option value="" disabled>Select meal preference</option>
// // // //                         <option value="Nigerian (Jollof Rice)">Nigerian (Jollof Rice)</option>
// // // //                         <option value="Nigerian (Moi Moi)">Nigerian (Moi Moi)</option>
// // // //                         <option value="Nigerian (Swallow & Soup)">Nigerian (Swallow & Soup)</option>
// // // //                         <option value="Continental (Grilled Chicken)">Continental (Grilled Chicken)</option>
// // // //                         <option value="Continental (Salad)">Continental (Salad)</option>
// // // //                         <option value="Vegetarian">Vegetarian</option>
// // // //                         <option value="Vegan">Vegan</option>
// // // //                         <option value="Special Diet">Special Diet (Please specify)</option>
// // // //                       </select>
// // // //                     </div>
// // // //                   </div>

// // // //                   {/* Special Dietary Requirements (conditional) */}
// // // //                   {guestData.mealPreference === 'Special Diet' && (
// // // //                     <div>
// // // //                       <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // //                         Special Dietary Requirements
// // // //                       </label>
// // // //                       <textarea
// // // //                         name="dietaryRequirements"
// // // //                         value={guestData.dietaryRequirements || ''}
// // // //                         onChange={handleInputChange}
// // // //                         placeholder="Please specify any allergies or dietary restrictions"
// // // //                         className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500 resize-none h-20"
// // // //                       />
// // // //                     </div>
// // // //                   )}

// // // //                   {/* Additional Notes */}
// // // //                   <div>
// // // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // // //                       Additional Notes (Optional)
// // // //                     </label>
// // // //                     <textarea
// // // //                       name="notes"
// // // //                       value={guestData.notes || ''}
// // // //                       onChange={handleInputChange}
// // // //                       placeholder="Any additional information for this guest"
// // // //                       className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500 resize-none h-20"
// // // //                     />
// // // //                   </div>

// // // //                   {/* Action Buttons */}
// // // //                   <div className="flex justify-end space-x-2 pt-2">
// // // //                     <motion.button
// // // //                       onClick={() => setIsEditing(false)}
// // // //                       className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-neutral-800 text-primary-700 dark:text-primary-300 border border-primary-300 dark:border-primary-700 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20"
// // // //                       whileHover={{ scale: 1.03 }}
// // // //                       whileTap={{ scale: 0.97 }}
// // // //                     >
// // // //                       Done
// // // //                     </motion.button>
// // // //                   </div>
// // // //                 </div>
// // // //               ) : (
// // // //                 // View Mode
// // // //                 <div className="space-y-3">
// // // //                   {/* Basic Details */}
// // // //                   <div className="grid grid-cols-2 gap-3">
// // // //                     <div>
// // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Name</div>
// // // //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// // // //                         <User size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // //                         {guestData.name || 'Not specified'}
// // // //                       </div>
// // // //                     </div>
                    
// // // //                     <div>
// // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Relationship</div>
// // // //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// // // //                         <Heart size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // //                         {guestData.relationship || 'Not specified'}
// // // //                       </div>
// // // //                     </div>
// // // //                   </div>

// // // //                   {/* Contact & Meal */}
// // // //                   <div className="grid grid-cols-2 gap-3">
// // // //                     <div>
// // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Contact</div>
// // // //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// // // //                         {guestData.contactMethod === 'email' ? (
// // // //                           <Mail size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // //                         ) : guestData.contactMethod === 'whatsapp' ? (
// // // //                           <MessageCircle size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // //                         ) : (
// // // //                           <Share2 size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // //                         )}
// // // //                         {guestData.contactValue || 'Not provided'}
// // // //                       </div>
// // // //                     </div>
                    
// // // //                     <div>
// // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Meal Preference</div>
// // // //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// // // //                         <Utensils size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // // //                         {guestData.mealPreference || 'Not selected'}
// // // //                       </div>
// // // //                     </div>
// // // //                   </div>
                  
// // // //                   {/* Notes (if any) */}
// // // //                   {guestData.notes && (
// // // //                     <div>
// // // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Additional Notes</div>
// // // //                       <div className="text-sm text-gray-700 dark:text-neutral-300 bg-gray-50 dark:bg-neutral-800/50 p-2 rounded-md">
// // // //                         {guestData.notes}
// // // //                       </div>
// // // //                     </div>
// // // //                   )}

// // // //                   {/* Action Buttons */}
// // // //                   <div className="flex justify-end space-x-2 pt-2">
// // // //                     <motion.button
// // // //                       onClick={() => setIsEditing(true)}
// // // //                       className="px-3 py-1.5 text-xs font-medium flex items-center gap-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-md hover:bg-primary-200 dark:hover:bg-primary-900/50"
// // // //                       whileHover={{ scale: 1.03 }}
// // // //                       whileTap={{ scale: 0.97 }}
// // // //                     >
// // // //                       <Edit size={14} />
// // // //                       <span>Edit</span>
// // // //                     </motion.button>
                    
// // // //                     <motion.button
// // // //                       onClick={() => onShareInvite(index)}
// // // //                       className="px-3 py-1.5 text-xs font-medium flex items-center gap-1 bg-primary-200 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 rounded-md hover:bg-primary-300 dark:hover:bg-primary-900/60"
// // // //                       whileHover={{ scale: 1.03 }}
// // // //                       whileTap={{ scale: 0.97 }}
// // // //                     >
// // // //                       <Share2 size={14} />
// // // //                       <span>Share Invite</span>
// // // //                     </motion.button>
                    
// // // //                     <motion.button
// // // //                       onClick={() => onSendInvite(index)}
// // // //                       className="px-3 py-1.5 text-xs font-medium flex items-center gap-1 bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white rounded-md"
// // // //                       whileHover={{ scale: 1.03 }}
// // // //                       whileTap={{ scale: 0.97 }}
// // // //                     >
// // // //                       <Send size={14} />
// // // //                       <span>Send Invite</span>
// // // //                     </motion.button>
// // // //                   </div>
// // // //                 </div>
// // // //               )}
// // // //             </motion.div>
// // // //           )}
// // // //         </AnimatePresence>
// // // //       </div>
// // // //     </motion.div>
// // // //   );
// // // // };

// // // // export default GuestCard;
// // // import React, { useState, useEffect, useRef } from 'react';
// // // import { motion, AnimatePresence } from 'framer-motion';
// // // import { 
// // //   Edit, Trash2, Copy, Check, ChevronDown, ChevronUp,
// // //   User, Heart, Mail, Phone, Utensils, MessageCircle, Send, ArrowRight
// // // } from 'lucide-react';

// // // // Content variants for animations
// // // const contentVariants = {
// // //   collapsed: { opacity: 0, height: 0 },
// // //   expanded: { opacity: 1, height: 'auto' }
// // // };

// // // const GuestCard = ({ 
// // //   guest, 
// // //   index, 
// // //   onUpdate, 
// // //   onRemove, 
// // //   onSendInvite, 
// // //   allGuests, 
// // //   onMoveToNextGuest  // New prop for handling "Next Guest" functionality
// // // }) => {
// // //   const [isExpanded, setIsExpanded] = useState(false);
// // //   const [isEditing, setIsEditing] = useState(false);
// // //   const [guestData, setGuestData] = useState(guest);
// // //   const [copySuccess, setCopySuccess] = useState(false);
// // //   const [showOptions, setShowOptions] = useState(false);
  
// // //   // Use refs to prevent infinite loops and handle outside clicks
// // //   const prevGuestRef = useRef(guest);
// // //   const hasUpdatedRef = useRef(false);
// // //   const optionsRef = useRef(null);
// // //   const buttonRef = useRef(null);

// // //   // Handle outside clicks for the options dropdown
// // //   useEffect(() => {
// // //     const handleClickOutside = (event) => {
// // //       if (showOptions && 
// // //           optionsRef.current && 
// // //           !optionsRef.current.contains(event.target) &&
// // //           buttonRef.current && 
// // //           !buttonRef.current.contains(event.target)) {
// // //         setShowOptions(false);
// // //       }
// // //     };

// // //     document.addEventListener('mousedown', handleClickOutside);
// // //     return () => {
// // //       document.removeEventListener('mousedown', handleClickOutside);
// // //     };
// // //   }, [showOptions]);

// // //   // Sync from props to local state only when props change significantly
// // //   useEffect(() => {
// // //     // Only update if the guest prop has actually changed
// // //     if (JSON.stringify(prevGuestRef.current) !== JSON.stringify(guest)) {
// // //       setGuestData(guest);
// // //       prevGuestRef.current = guest;
// // //     }
// // //   }, [guest]);

// // //   // Sync from local state to parent only when editing ends
// // //   useEffect(() => {
// // //     // Only send updates to parent when editing state changes from true to false
// // //     if (hasUpdatedRef.current && !isEditing) {
// // //       onUpdate(index, guestData);
// // //     }
    
// // //     // If we enter edit mode, set the flag to true
// // //     if (isEditing) {
// // //       hasUpdatedRef.current = true;
// // //     }
// // //   }, [isEditing, index, onUpdate, guestData]);

// // //   const handleInputChange = (e) => {
// // //     const { name, value } = e.target;
// // //     setGuestData(prev => ({
// // //       ...prev,
// // //       [name]: value
// // //     }));
// // //   };

// // //   const toggleExpand = () => {
// // //     setIsExpanded(!isExpanded);
// // //     if (!isExpanded) {
// // //       setShowOptions(false);
// // //     }
// // //   };

// // //   // Toggle options dropdown
// // //   const toggleOptions = (e) => {
// // //     e.stopPropagation(); // Prevent event from reaching the document
// // //     setShowOptions(!showOptions);
// // //   };

// // //   // Copy invite link to clipboard
// // //   const copyInviteLink = () => {
// // //     const baseUrl = window.location.origin;
// // //     const link = `${baseUrl}/rsvp?guest=${encodeURIComponent(guest.name || 'Guest')}&id=${Math.random().toString(36).substr(2, 9)}`;
    
// // //     navigator.clipboard.writeText(link).then(() => {
// // //       setCopySuccess(true);
// // //       setTimeout(() => setCopySuccess(false), 2000);
// // //     });
// // //   };

// // //   // Handle next guest action
// // //   const handleNextGuest = () => {
// // //     // First update current guest data
// // //     onUpdate(index, guestData);
    
// // //     // Then move to next guest (parent component will handle the logic)
// // //     onMoveToNextGuest(index, isEditing ? 'edit' : 'invite');
    
// // //     // Reset local editing state
// // //     setIsEditing(false);
// // //     setIsExpanded(false);
// // //   };

// // //   // Switch between editing and sending invite
// // //   const toggleEditMode = () => {
// // //     setIsEditing(!isEditing);
// // //   };

// // //   return (
// // //     <motion.div 
// // //       layout
// // //       className="bg-white dark:bg-neutral-800 rounded-lg shadow-md border border-gray-100 dark:border-neutral-700 relative"
// // //       initial={{ opacity: 0, y: 20 }}
// // //       animate={{ opacity: 1, y: 0 }}
// // //       transition={{ duration: 0.3, delay: index * 0.1 }}
// // //     >
// // //       {/* Card Header */}
// // //       <div className="bg-gradient-to-r from-primary-100 to-primary-50 dark:from-primary-900/40 dark:to-primary-900/20 px-4 py-3">
// // //         <div className="flex justify-between items-center">
// // //           <div className="flex items-center gap-2">
// // //             <div className="w-8 h-8 rounded-full bg-primary-600 dark:bg-primary-700 flex items-center justify-center text-white font-semibold">
// // //               {index + 1}
// // //             </div>
// // //             <h3 className="font-medium text-primary-800 dark:text-primary-300">
// // //               {guest.name || `Guest ${index + 1}`}
// // //             </h3>
// // //           </div>
// // //           <div className="flex items-center gap-1">
// // //             <motion.button
// // //               onClick={() => onRemove(index)}
// // //               className="p-1.5 text-gray-500 dark:text-neutral-400 hover:text-red-500 dark:hover:text-red-400 rounded-full hover:bg-white/60 dark:hover:bg-neutral-700/60"
// // //               whileHover={{ scale: 1.1 }}
// // //               whileTap={{ scale: 0.9 }}
// // //               title="Remove guest"
// // //             >
// // //               <Trash2 size={16} />
// // //             </motion.button>
// // //             <motion.button
// // //               onClick={toggleExpand}
// // //               className="p-1.5 text-gray-500 dark:text-neutral-400 hover:text-primary-700 dark:hover:text-primary-300 rounded-full hover:bg-white/60 dark:hover:bg-neutral-700/60"
// // //               whileHover={{ scale: 1.1 }}
// // //               whileTap={{ scale: 0.9 }}
// // //               title={isExpanded ? "Collapse" : "Expand"}
// // //             >
// // //               {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
// // //             </motion.button>
// // //           </div>
// // //         </div>
// // //       </div>

// // //       {/* Card Content */}
// // //       <div className="p-4">
// // //         {/* Non-expanded Quick Info */}
// // //         {!isExpanded && (
// // //           <div className="flex items-center justify-between">
// // //             <div className="flex items-center gap-2 flex-wrap">
// // //               <div className="text-xs px-2 py-1 bg-primary-50 dark:bg-primary-900/20 rounded-full text-primary-700 dark:text-primary-300">
// // //                 {guest.relationship || "Relationship not set"}
// // //               </div>
// // //               {guest.contactMethod && (
// // //                 <div className="text-xs px-2 py-1 bg-green-50 dark:bg-green-900/20 rounded-full text-green-700 dark:text-green-300 flex items-center gap-1">
// // //                   {guest.contactMethod === 'email' ? (
// // //                     <>
// // //                       <Mail size={12} />
// // //                       <span>Email</span>
// // //                     </>
// // //                   ) : (
// // //                     <>
// // //                       <MessageCircle size={12} />
// // //                       <span>WhatsApp</span>
// // //                     </>
// // //                   )}
// // //                 </div>
// // //               )}
// // //               {guest.mealPreference && (
// // //                 <div className="text-xs px-2 py-1 bg-amber-50 dark:bg-amber-900/20 rounded-full text-amber-700 dark:text-amber-300 flex items-center gap-1">
// // //                   <Utensils size={12} />
// // //                   <span>Meal selected</span>
// // //                 </div>
// // //               )}
// // //             </div>
            
// // //             <div className="flex items-center gap-2">
// // //               {!guest.selfCompleted && (
// // //                 <div className="relative">
// // //                   <motion.button
// // //                     ref={buttonRef}
// // //                     onClick={toggleOptions}
// // //                     className="py-1.5 px-3 text-xs font-medium bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white rounded-md"
// // //                     whileHover={{ scale: 1.03 }}
// // //                     whileTap={{ scale: 0.97 }}
// // //                   >
// // //                     Manage Details
// // //                   </motion.button>
                  
// // //                   {/* Options Dropdown - Positioned with fixed and higher z-index */}
// // //                   {showOptions && (
// // //                     <div className="fixed inset-0 z-50 overflow-hidden pointer-events-none">
// // //                       <div className="absolute inset-0 bg-transparent pointer-events-auto" onClick={() => setShowOptions(false)}>
// // //                         <AnimatePresence>
// // //                           <motion.div 
// // //                             ref={optionsRef}
// // //                             className="absolute pointer-events-auto w-56 bg-white dark:bg-neutral-800 rounded-md shadow-lg border border-gray-200 dark:border-neutral-700 py-1"
// // //                             initial={{ opacity: 0, y: -10 }}
// // //                             animate={{ opacity: 1, y: 0 }}
// // //                             exit={{ opacity: 0, y: -10 }}
// // //                             style={{
// // //                               top: buttonRef.current ? buttonRef.current.getBoundingClientRect().bottom + 5 : 0,
// // //                               left: buttonRef.current ? buttonRef.current.getBoundingClientRect().left : 0,
// // //                             }}
// // //                             onClick={(e) => e.stopPropagation()}
// // //                           >
// // //                             <button 
// // //                               onClick={() => {
// // //                                 setIsExpanded(true);
// // //                                 setIsEditing(true);
// // //                                 setShowOptions(false);
// // //                               }}
// // //                               className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
// // //                             >
// // //                               <Edit size={14} />
// // //                               <span>Fill details myself</span>
// // //                             </button>
// // //                             <button 
// // //                               onClick={() => {
// // //                                 setIsExpanded(true);
// // //                                 setIsEditing(false);
// // //                                 onSendInvite(index);
// // //                                 setShowOptions(false);
// // //                               }}
// // //                               className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
// // //                             >
// // //                               <Send size={14} />
// // //                               <span>Send invite to guest</span>
// // //                             </button>
// // //                             <button
// // //                               onClick={() => {
// // //                                 copyInviteLink();
// // //                                 setShowOptions(false);
// // //                               }}
// // //                               className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
// // //                             >
// // //                               <Copy size={14} />
// // //                               <span>Copy invitation link</span>
// // //                             </button>
// // //                           </motion.div>
// // //                         </AnimatePresence>
// // //                       </div>
// // //                     </div>
// // //                   )}
// // //                 </div>
// // //               )}
              
// // //               {guest.selfCompleted && (
// // //                 <div className="text-xs px-2 py-1 bg-green-500 text-white rounded-md flex items-center gap-1">
// // //                   <Check size={12} />
// // //                   <span>Completed</span>
// // //                 </div>
// // //               )}
              
// // //               {copySuccess && (
// // //                 <motion.div
// // //                   initial={{ opacity: 0, scale: 0.8 }}
// // //                   animate={{ opacity: 1, scale: 1 }}
// // //                   exit={{ opacity: 0, scale: 0.8 }}
// // //                   className="fixed z-50 bg-black/80 text-white text-xs px-2 py-1 rounded"
// // //                   style={{
// // //                     top: buttonRef.current ? buttonRef.current.getBoundingClientRect().bottom + 5 : 0,
// // //                     left: buttonRef.current ? buttonRef.current.getBoundingClientRect().left : 0,
// // //                   }}
// // //                 >
// // //                   Link copied!
// // //                 </motion.div>
// // //               )}
// // //             </div>
// // //           </div>
// // //         )}

// // //         {/* Expanded Content */}
// // //         <AnimatePresence>
// // //           {isExpanded && (
// // //             <motion.div
// // //               variants={contentVariants}
// // //               initial="collapsed"
// // //               animate="expanded"
// // //               exit="collapsed"
// // //               transition={{ duration: 0.3 }}
// // //               className="mt-4 space-y-4"
// // //             >
// // //               {isEditing ? (
// // //                 // Edit Mode
// // //                 <div className="space-y-4">
// // //                   {/* Basic Info */}
// // //                   <div>
// // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // //                       Full Name
// // //                     </label>
// // //                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// // //                       <User size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // //                       <input
// // //                         type="text"
// // //                         name="name"
// // //                         value={guestData.name || ''}
// // //                         onChange={handleInputChange}
// // //                         placeholder="Enter guest name"
// // //                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
// // //                       />
// // //                     </div>
// // //                   </div>

// // //                   {/* Relationship */}
// // //                   <div>
// // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // //                       Relationship to You
// // //                     </label>
// // //                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// // //                       <Heart size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // //                       <select
// // //                         name="relationship"
// // //                         value={guestData.relationship || ''}
// // //                         onChange={handleInputChange}
// // //                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 appearance-none"
// // //                       >
// // //                         <option value="" disabled>Select relationship</option>
// // //                         <option value="Spouse/Partner">Spouse/Partner</option>
// // //                         <option value="Child">Child</option>
// // //                         <option value="Parent">Parent</option>
// // //                         <option value="Sibling">Sibling</option>
// // //                         <option value="Extended Family">Extended Family</option>
// // //                         <option value="Close Friend">Close Friend</option>
// // //                         <option value="Friend">Friend</option>
// // //                         <option value="Colleague">Colleague</option>
// // //                         <option value="Other">Other</option>
// // //                       </select>
// // //                     </div>
// // //                   </div>

// // //                   {/* Contact Information */}
// // //                   <div className="space-y-2">
// // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400">
// // //                       Contact Method
// // //                     </label>
// // //                     <div className="flex gap-2">
// // //                       <label className="flex-1 flex items-center gap-2 p-2 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-700/50 transition-colors">
// // //                         <input
// // //                           type="radio"
// // //                           name="contactMethod"
// // //                           value="email"
// // //                           checked={guestData.contactMethod === 'email'}
// // //                           onChange={handleInputChange}
// // //                           className="h-4 w-4 text-primary-600 focus:ring-primary-500"
// // //                         />
// // //                         <Mail size={16} className="text-gray-500 dark:text-neutral-400" />
// // //                         <span className="text-sm text-gray-700 dark:text-neutral-300">Email</span>
// // //                       </label>
                      
// // //                       <label className="flex-1 flex items-center gap-2 p-2 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-700/50 transition-colors">
// // //                         <input
// // //                           type="radio"
// // //                           name="contactMethod"
// // //                           value="whatsapp"
// // //                           checked={guestData.contactMethod === 'whatsapp'}
// // //                           onChange={handleInputChange}
// // //                           className="h-4 w-4 text-primary-600 focus:ring-primary-500"
// // //                         />
// // //                         <MessageCircle size={16} className="text-gray-500 dark:text-neutral-400" />
// // //                         <span className="text-sm text-gray-700 dark:text-neutral-300">WhatsApp</span>
// // //                       </label>
// // //                     </div>
// // //                   </div>

// // //                   {/* Email or Phone based on selection */}
// // //                   {guestData.contactMethod && (
// // //                     <div>
// // //                       <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // //                         {guestData.contactMethod === 'email' ? 'Email Address' : 'WhatsApp Number'}
// // //                       </label>
// // //                       <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// // //                         {guestData.contactMethod === 'email' ? (
// // //                           <Mail size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // //                         ) : (
// // //                           <Phone size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // //                         )}
// // //                         <input
// // //                           type={guestData.contactMethod === 'email' ? 'email' : 'tel'}
// // //                           name="contactValue"
// // //                           value={guestData.contactValue || ''}
// // //                           onChange={handleInputChange}
// // //                           placeholder={guestData.contactMethod === 'email' ? 'Enter email address' : 'Enter WhatsApp number'}
// // //                           className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
// // //                         />
// // //                       </div>
// // //                     </div>
// // //                   )}

// // //                   {/* Meal Preference */}
// // //                   <div>
// // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // //                       Meal Preference
// // //                     </label>
// // //                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// // //                       <Utensils size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// // //                       <select
// // //                         name="mealPreference"
// // //                         value={guestData.mealPreference || ''}
// // //                         onChange={handleInputChange}
// // //                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 appearance-none"
// // //                       >
// // //                         <option value="" disabled>Select meal preference</option>
// // //                         <option value="Nigerian (Jollof Rice)">Nigerian (Jollof Rice)</option>
// // //                         <option value="Nigerian (Moi Moi)">Nigerian (Moi Moi)</option>
// // //                         <option value="Nigerian (Swallow & Soup)">Nigerian (Swallow & Soup)</option>
// // //                         <option value="Continental (Grilled Chicken)">Continental (Grilled Chicken)</option>
// // //                         <option value="Continental (Salad)">Continental (Salad)</option>
// // //                         <option value="Vegetarian">Vegetarian</option>
// // //                         <option value="Vegan">Vegan</option>
// // //                         <option value="Special Diet">Special Diet (Please specify)</option>
// // //                       </select>
// // //                     </div>
// // //                   </div>

// // //                   {/* Special Dietary Requirements (conditional) */}
// // //                   {guestData.mealPreference === 'Special Diet' && (
// // //                     <div>
// // //                       <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // //                         Special Dietary Requirements
// // //                       </label>
// // //                       <textarea
// // //                         name="dietaryRequirements"
// // //                         value={guestData.dietaryRequirements || ''}
// // //                         onChange={handleInputChange}
// // //                         placeholder="Please specify any allergies or dietary restrictions"
// // //                         className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500 resize-none h-20"
// // //                       />
// // //                     </div>
// // //                   )}

// // //                   {/* Additional Notes */}
// // //                   <div>
// // //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// // //                       Additional Notes (Optional)
// // //                     </label>
// // //                     <textarea
// // //                       name="notes"
// // //                       value={guestData.notes || ''}
// // //                       onChange={handleInputChange}
// // //                       placeholder="Any additional information for this guest"
// // //                       className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500 resize-none h-20"
// // //                     />
// // //                   </div>

// // //                   {/* Action Buttons with Toggle Option */}
// // //                   <div className="flex justify-between items-center pt-2">
// // //                     <button
// // //                       onClick={toggleEditMode}
// // //                       className="text-sm text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1"
// // //                     >
// // //                       <Send size={14} />
// // //                       <span>Send invite instead</span>
// // //                     </button>
                    
// // //                     <div className="flex space-x-2">
// // //                       <motion.button
// // //                         onClick={() => setIsExpanded(false)}
// // //                         className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-neutral-800 text-primary-700 dark:text-primary-300 border border-primary-300 dark:border-primary-700 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20"
// // //                         whileHover={{ scale: 1.03 }}
// // //                         whileTap={{ scale: 0.97 }}
// // //                       >
// // //                         Done
// // //                       </motion.button>
                      
// // //                       <motion.button
// // //                         onClick={handleNextGuest}
// // //                         className="px-3 py-1.5 text-xs font-medium bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white rounded-md flex items-center gap-1"
// // //                         whileHover={{ scale: 1.03 }}
// // //                         whileTap={{ scale: 0.97 }}
// // //                       >
// // //                         <span>Next Guest</span>
// // //                         <ArrowRight size={14} />
// // //                       </motion.button>
// // //                     </div>
// // //                   </div>
// // //                 </div>
// // //               ) : (
// // //                 // View Mode / Send Invite Mode
// // //                 <div className="space-y-3">
// // //                   {/* Basic Details */}
// // //                   <div className="grid grid-cols-2 gap-3">
// // //                     <div>
// // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Name</div>
// // //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// // //                         <User size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // //                         {guestData.name || 'Not specified'}
// // //                       </div>
// // //                     </div>
                    
// // //                     <div>
// // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Relationship</div>
// // //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// // //                         <Heart size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // //                         {guestData.relationship || 'Not specified'}
// // //                       </div>
// // //                     </div>
// // //                   </div>

// // //                   {/* Contact & Meal */}
// // //                   <div className="grid grid-cols-2 gap-3">
// // //                     <div>
// // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Contact</div>
// // //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// // //                         {guestData.contactMethod === 'email' ? (
// // //                           <Mail size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // //                         ) : guestData.contactMethod === 'whatsapp' ? (
// // //                           <MessageCircle size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // //                         ) : (
// // //                           <Mail size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // //                         )}
// // //                         {guestData.contactValue || 'Not provided'}
// // //                       </div>
// // //                     </div>
                    
// // //                     <div>
// // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Meal Preference</div>
// // //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// // //                         <Utensils size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// // //                         {guestData.mealPreference || 'Not selected'}
// // //                       </div>
// // //                     </div>
// // //                   </div>
                  
// // //                   {/* Notes (if any) */}
// // //                   {guestData.notes && (
// // //                     <div>
// // //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Additional Notes</div>
// // //                       <div className="text-sm text-gray-700 dark:text-neutral-300 bg-gray-50 dark:bg-neutral-800/50 p-2 rounded-md">
// // //                         {guestData.notes}
// // //                       </div>
// // //                     </div>
// // //                   )}

// // //                   {/* Action Buttons with Toggle Option */}
// // //                   <div className="flex justify-between items-center pt-2">
// // //                     <button
// // //                       onClick={toggleEditMode}
// // //                       className="text-sm text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1"
// // //                     >
// // //                       <Edit size={14} />
// // //                       <span>Fill details myself</span>
// // //                     </button>
                    
// // //                     <div className="flex space-x-2">
// // //                       <motion.button
// // //                         onClick={() => setIsExpanded(false)}
// // //                         className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-neutral-800 text-primary-700 dark:text-primary-300 border border-primary-300 dark:border-primary-700 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20"
// // //                         whileHover={{ scale: 1.03 }}
// // //                         whileTap={{ scale: 0.97 }}
// // //                       >
// // //                         Done
// // //                       </motion.button>
                      
// // //                       <motion.button
// // //                         onClick={handleNextGuest}
// // //                         className="px-3 py-1.5 text-xs font-medium bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white rounded-md flex items-center gap-1"
// // //                         whileHover={{ scale: 1.03 }}
// // //                         whileTap={{ scale: 0.97 }}
// // //                       >
// // //                         <span>Next Guest</span>
// // //                         <ArrowRight size={14} />
// // //                       </motion.button>
// // //                     </div>
// // //                   </div>
// // //                 </div>
// // //               )}
// // //             </motion.div>
// // //           )}
// // //         </AnimatePresence>
// // //       </div>
// // //     </motion.div>
// // //   );
// // // };

// // // export default GuestCard;
// // import React, { useState, useEffect, useRef } from 'react';
// // import { motion, AnimatePresence } from 'framer-motion';
// // import { 
// //   Edit, Trash2, Copy, Check, ChevronDown, ChevronUp,
// //   User, Heart, Mail, Phone, Utensils, MessageCircle, Send, ArrowRight
// // } from 'lucide-react';

// // // Content variants for animations
// // const contentVariants = {
// //   collapsed: { opacity: 0, height: 0 },
// //   expanded: { opacity: 1, height: 'auto' }
// // };

// // const GuestCard = ({ 
// //   guest, 
// //   index, 
// //   onUpdate, 
// //   onRemove, 
// //   onSendInvite, 
// //   allGuests, 
// //   onMoveToNextGuest  // New prop for handling "Next Guest" functionality
// // }) => {
// //   const [isExpanded, setIsExpanded] = useState(false);
// //   const [isEditing, setIsEditing] = useState(false);
// //   const [guestData, setGuestData] = useState(guest);
// //   const [copySuccess, setCopySuccess] = useState(false);
// //   const [showOptions, setShowOptions] = useState(false);
  
// //   // Use refs to prevent infinite loops and handle outside clicks
// //   const prevGuestRef = useRef(guest);
// //   const hasUpdatedRef = useRef(false);
// //   const optionsRef = useRef(null);
// //   const buttonRef = useRef(null);
// //   const isEditingRef = useRef(isEditing);

// //   // Handle outside clicks for the options dropdown
// //   useEffect(() => {
// //     const handleClickOutside = (event) => {
// //       if (showOptions && 
// //           optionsRef.current && 
// //           !optionsRef.current.contains(event.target) &&
// //           buttonRef.current && 
// //           !buttonRef.current.contains(event.target)) {
// //         setShowOptions(false);
// //       }
// //     };

// //     document.addEventListener('mousedown', handleClickOutside);
// //     return () => {
// //       document.removeEventListener('mousedown', handleClickOutside);
// //     };
// //   }, [showOptions]);

// //   // Update ref when isEditing changes
// //   useEffect(() => {
// //     isEditingRef.current = isEditing;
// //   }, [isEditing]);

// //   // Sync from props to local state only when props change significantly
// //   useEffect(() => {
// //     // Only update if the guest prop has actually changed
// //     if (JSON.stringify(prevGuestRef.current) !== JSON.stringify(guest)) {
// //       setGuestData(guest);
// //       prevGuestRef.current = guest;
// //     }
// //   }, [guest]);

// //   // Sync from local state to parent only when editing ends
// //   useEffect(() => {
// //     // Only send updates to parent when editing state changes from true to false
// //     if (hasUpdatedRef.current && !isEditing && isEditingRef.current !== isEditing) {
// //       onUpdate(index, guestData);
// //     }
    
// //     // If we enter edit mode, set the flag to true
// //     if (isEditing) {
// //       hasUpdatedRef.current = true;
// //     }
// //   }, [isEditing, index, onUpdate]);

// //   const handleInputChange = (e) => {
// //     const { name, value } = e.target;
// //     setGuestData(prev => ({
// //       ...prev,
// //       [name]: value
// //     }));
// //   };

// //   const toggleExpand = () => {
// //     setIsExpanded(!isExpanded);
// //     if (!isExpanded) {
// //       setShowOptions(false);
// //     }
// //   };

// //   // Toggle options dropdown
// //   const toggleOptions = (e) => {
// //     e.stopPropagation(); // Prevent event from reaching the document
// //     setShowOptions(!showOptions);
// //   };

// //   // Copy invite link to clipboard
// //   const copyInviteLink = () => {
// //     const baseUrl = window.location.origin;
// //     const link = `${baseUrl}/rsvp?guest=${encodeURIComponent(guest.name || 'Guest')}&id=${Math.random().toString(36).substr(2, 9)}`;
    
// //     navigator.clipboard.writeText(link).then(() => {
// //       setCopySuccess(true);
// //       setTimeout(() => setCopySuccess(false), 2000);
// //     });
// //   };

// //   // Handle next guest action
// //   const handleNextGuest = () => {
// //     // First update current guest data
// //     onUpdate(index, guestData);
    
// //     // Then move to next guest (parent component will handle the logic)
// //     onMoveToNextGuest(index, isEditing ? 'edit' : 'invite');
    
// //     // Reset local editing state
// //     setIsExpanded(false);
// //   };

// //   // Switch between editing and sending invite (fixed to avoid infinite loop)
// //   const toggleEditMode = () => {
// //     // First save any changes
// //     if (hasUpdatedRef.current) {
// //       onUpdate(index, guestData);
// //     }
// //     // Then toggle the mode
// //     setIsEditing(prevMode => !prevMode);
// //   };

// //   return (
// //     <motion.div 
// //       layout
// //       className="bg-white dark:bg-neutral-800 rounded-lg shadow-md border border-gray-100 dark:border-neutral-700 relative"
// //       initial={{ opacity: 0, y: 20 }}
// //       animate={{ opacity: 1, y: 0 }}
// //       transition={{ duration: 0.3, delay: index * 0.1 }}
// //     >
// //       {/* Card Header */}
// //       <div className="bg-gradient-to-r from-primary-100 to-primary-50 dark:from-primary-900/40 dark:to-primary-900/20 px-4 py-3">
// //         <div className="flex justify-between items-center">
// //           <div className="flex items-center gap-2">
// //             <div className="w-8 h-8 rounded-full bg-primary-600 dark:bg-primary-700 flex items-center justify-center text-white font-semibold">
// //               {index + 1}
// //             </div>
// //             <h3 className="font-medium text-primary-800 dark:text-primary-300">
// //               {guest.name || `Guest ${index + 1}`}
// //             </h3>
// //           </div>
// //           <div className="flex items-center gap-1">
// //             <motion.button
// //               onClick={() => onRemove(index)}
// //               className="p-1.5 text-gray-500 dark:text-neutral-400 hover:text-red-500 dark:hover:text-red-400 rounded-full hover:bg-white/60 dark:hover:bg-neutral-700/60"
// //               whileHover={{ scale: 1.1 }}
// //               whileTap={{ scale: 0.9 }}
// //               title="Remove guest"
// //             >
// //               <Trash2 size={16} />
// //             </motion.button>
// //             <motion.button
// //               onClick={toggleExpand}
// //               className="p-1.5 text-gray-500 dark:text-neutral-400 hover:text-primary-700 dark:hover:text-primary-300 rounded-full hover:bg-white/60 dark:hover:bg-neutral-700/60"
// //               whileHover={{ scale: 1.1 }}
// //               whileTap={{ scale: 0.9 }}
// //               title={isExpanded ? "Collapse" : "Expand"}
// //             >
// //               {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
// //             </motion.button>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Card Content */}
// //       <div className="p-4">
// //         {/* Non-expanded Quick Info */}
// //         {!isExpanded && (
// //           <div className="flex items-center justify-between">
// //             <div className="flex items-center gap-2 flex-wrap">
// //               <div className="text-xs px-2 py-1 bg-primary-50 dark:bg-primary-900/20 rounded-full text-primary-700 dark:text-primary-300">
// //                 {guest.relationship || "Relationship not set"}
// //               </div>
// //               {guest.contactMethod && (
// //                 <div className="text-xs px-2 py-1 bg-green-50 dark:bg-green-900/20 rounded-full text-green-700 dark:text-green-300 flex items-center gap-1">
// //                   {guest.contactMethod === 'email' ? (
// //                     <>
// //                       <Mail size={12} />
// //                       <span>Email</span>
// //                     </>
// //                   ) : (
// //                     <>
// //                       <MessageCircle size={12} />
// //                       <span>WhatsApp</span>
// //                     </>
// //                   )}
// //                 </div>
// //               )}
// //               {guest.mealPreference && (
// //                 <div className="text-xs px-2 py-1 bg-amber-50 dark:bg-amber-900/20 rounded-full text-amber-700 dark:text-amber-300 flex items-center gap-1">
// //                   <Utensils size={12} />
// //                   <span>Meal selected</span>
// //                 </div>
// //               )}
// //             </div>
            
// //             <div className="flex items-center gap-2">
// //               {!guest.selfCompleted && (
// //                 <div className="relative">
// //                   <motion.button
// //                     ref={buttonRef}
// //                     onClick={toggleOptions}
// //                     className="py-1.5 px-3 text-xs font-medium bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white rounded-md"
// //                     whileHover={{ scale: 1.03 }}
// //                     whileTap={{ scale: 0.97 }}
// //                   >
// //                     Manage Details
// //                   </motion.button>
                  
// //                   {/* Options Dropdown - Positioned with fixed and higher z-index */}
// //                   {showOptions && (
// //                     <div className="fixed inset-0 z-50 overflow-hidden pointer-events-none">
// //                       <div className="absolute inset-0 bg-transparent pointer-events-auto" onClick={() => setShowOptions(false)}>
// //                         <AnimatePresence>
// //                           <motion.div 
// //                             ref={optionsRef}
// //                             className="absolute pointer-events-auto w-56 bg-white dark:bg-neutral-800 rounded-md shadow-lg border border-gray-200 dark:border-neutral-700 py-1"
// //                             initial={{ opacity: 0, y: -10 }}
// //                             animate={{ opacity: 1, y: 0 }}
// //                             exit={{ opacity: 0, y: -10 }}
// //                             style={{
// //                               top: buttonRef.current ? buttonRef.current.getBoundingClientRect().bottom + 5 : 0,
// //                               left: buttonRef.current ? buttonRef.current.getBoundingClientRect().left : 0,
// //                             }}
// //                             onClick={(e) => e.stopPropagation()}
// //                           >
// //                             <button 
// //                               onClick={() => {
// //                                 setIsExpanded(true);
// //                                 setIsEditing(true);
// //                                 setShowOptions(false);
// //                               }}
// //                               className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
// //                             >
// //                               <Edit size={14} />
// //                               <span>Fill details myself</span>
// //                             </button>
// //                             <button 
// //                               onClick={() => {
// //                                 setIsExpanded(true);
// //                                 setIsEditing(false);
// //                                 onSendInvite(index);
// //                                 setShowOptions(false);
// //                               }}
// //                               className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
// //                             >
// //                               <Send size={14} />
// //                               <span>Send invite to guest</span>
// //                             </button>
// //                             <button
// //                               onClick={() => {
// //                                 copyInviteLink();
// //                                 setShowOptions(false);
// //                               }}
// //                               className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
// //                             >
// //                               <Copy size={14} />
// //                               <span>Copy invitation link</span>
// //                             </button>
// //                           </motion.div>
// //                         </AnimatePresence>
// //                       </div>
// //                     </div>
// //                   )}
// //                 </div>
// //               )}
              
// //               {guest.selfCompleted && (
// //                 <div className="text-xs px-2 py-1 bg-green-500 text-white rounded-md flex items-center gap-1">
// //                   <Check size={12} />
// //                   <span>Completed</span>
// //                 </div>
// //               )}
              
// //               {copySuccess && (
// //                 <motion.div
// //                   initial={{ opacity: 0, scale: 0.8 }}
// //                   animate={{ opacity: 1, scale: 1 }}
// //                   exit={{ opacity: 0, scale: 0.8 }}
// //                   className="fixed z-50 bg-black/80 text-white text-xs px-2 py-1 rounded"
// //                   style={{
// //                     top: buttonRef.current ? buttonRef.current.getBoundingClientRect().bottom + 5 : 0,
// //                     left: buttonRef.current ? buttonRef.current.getBoundingClientRect().left : 0,
// //                   }}
// //                 >
// //                   Link copied!
// //                 </motion.div>
// //               )}
// //             </div>
// //           </div>
// //         )}

// //         {/* Expanded Content */}
// //         <AnimatePresence>
// //           {isExpanded && (
// //             <motion.div
// //               variants={contentVariants}
// //               initial="collapsed"
// //               animate="expanded"
// //               exit="collapsed"
// //               transition={{ duration: 0.3 }}
// //               className="mt-4 space-y-4"
// //             >
// //               {isEditing ? (
// //                 // Edit Mode
// //                 <div className="space-y-4">
// //                   {/* Basic Info */}
// //                   <div>
// //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// //                       Full Name
// //                     </label>
// //                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// //                       <User size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// //                       <input
// //                         type="text"
// //                         name="name"
// //                         value={guestData.name || ''}
// //                         onChange={handleInputChange}
// //                         placeholder="Enter guest name"
// //                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
// //                       />
// //                     </div>
// //                   </div>

// //                   {/* Relationship */}
// //                   <div>
// //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// //                       Relationship to You
// //                     </label>
// //                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// //                       <Heart size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// //                       <select
// //                         name="relationship"
// //                         value={guestData.relationship || ''}
// //                         onChange={handleInputChange}
// //                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 appearance-none"
// //                       >
// //                         <option value="" disabled>Select relationship</option>
// //                         <option value="Spouse/Partner">Spouse/Partner</option>
// //                         <option value="Child">Child</option>
// //                         <option value="Parent">Parent</option>
// //                         <option value="Sibling">Sibling</option>
// //                         <option value="Extended Family">Extended Family</option>
// //                         <option value="Close Friend">Close Friend</option>
// //                         <option value="Friend">Friend</option>
// //                         <option value="Colleague">Colleague</option>
// //                         <option value="Other">Other</option>
// //                       </select>
// //                     </div>
// //                   </div>

// //                   {/* Contact Information */}
// //                   <div className="space-y-2">
// //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400">
// //                       Contact Method
// //                     </label>
// //                     <div className="flex gap-2">
// //                       <label className="flex-1 flex items-center gap-2 p-2 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-700/50 transition-colors">
// //                         <input
// //                           type="radio"
// //                           name="contactMethod"
// //                           value="email"
// //                           checked={guestData.contactMethod === 'email'}
// //                           onChange={handleInputChange}
// //                           className="h-4 w-4 text-primary-600 focus:ring-primary-500"
// //                         />
// //                         <Mail size={16} className="text-gray-500 dark:text-neutral-400" />
// //                         <span className="text-sm text-gray-700 dark:text-neutral-300">Email</span>
// //                       </label>
                      
// //                       <label className="flex-1 flex items-center gap-2 p-2 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-700/50 transition-colors">
// //                         <input
// //                           type="radio"
// //                           name="contactMethod"
// //                           value="whatsapp"
// //                           checked={guestData.contactMethod === 'whatsapp'}
// //                           onChange={handleInputChange}
// //                           className="h-4 w-4 text-primary-600 focus:ring-primary-500"
// //                         />
// //                         <MessageCircle size={16} className="text-gray-500 dark:text-neutral-400" />
// //                         <span className="text-sm text-gray-700 dark:text-neutral-300">WhatsApp</span>
// //                       </label>
// //                     </div>
// //                   </div>

// //                   {/* Email or Phone based on selection */}
// //                   {guestData.contactMethod && (
// //                     <div>
// //                       <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// //                         {guestData.contactMethod === 'email' ? 'Email Address' : 'WhatsApp Number'}
// //                       </label>
// //                       <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// //                         {guestData.contactMethod === 'email' ? (
// //                           <Mail size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// //                         ) : (
// //                           <Phone size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// //                         )}
// //                         <input
// //                           type={guestData.contactMethod === 'email' ? 'email' : 'tel'}
// //                           name="contactValue"
// //                           value={guestData.contactValue || ''}
// //                           onChange={handleInputChange}
// //                           placeholder={guestData.contactMethod === 'email' ? 'Enter email address' : 'Enter WhatsApp number'}
// //                           className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
// //                         />
// //                       </div>
// //                     </div>
// //                   )}

// //                   {/* Meal Preference */}
// //                   <div>
// //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// //                       Meal Preference
// //                     </label>
// //                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
// //                       <Utensils size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
// //                       <select
// //                         name="mealPreference"
// //                         value={guestData.mealPreference || ''}
// //                         onChange={handleInputChange}
// //                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 appearance-none"
// //                       >
// //                         <option value="" disabled>Select meal preference</option>
// //                         <option value="Nigerian (Jollof Rice)">Nigerian (Jollof Rice)</option>
// //                         <option value="Nigerian (Moi Moi)">Nigerian (Moi Moi)</option>
// //                         <option value="Nigerian (Swallow & Soup)">Nigerian (Swallow & Soup)</option>
// //                         <option value="Continental (Grilled Chicken)">Continental (Grilled Chicken)</option>
// //                         <option value="Continental (Salad)">Continental (Salad)</option>
// //                         <option value="Vegetarian">Vegetarian</option>
// //                         <option value="Vegan">Vegan</option>
// //                         <option value="Special Diet">Special Diet (Please specify)</option>
// //                       </select>
// //                     </div>
// //                   </div>

// //                   {/* Special Dietary Requirements (conditional) */}
// //                   {guestData.mealPreference === 'Special Diet' && (
// //                     <div>
// //                       <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// //                         Special Dietary Requirements
// //                       </label>
// //                       <textarea
// //                         name="dietaryRequirements"
// //                         value={guestData.dietaryRequirements || ''}
// //                         onChange={handleInputChange}
// //                         placeholder="Please specify any allergies or dietary restrictions"
// //                         className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500 resize-none h-20"
// //                       />
// //                     </div>
// //                   )}

// //                   {/* Additional Notes */}
// //                   <div>
// //                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
// //                       Additional Notes (Optional)
// //                     </label>
// //                     <textarea
// //                       name="notes"
// //                       value={guestData.notes || ''}
// //                       onChange={handleInputChange}
// //                       placeholder="Any additional information for this guest"
// //                       className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500 resize-none h-20"
// //                     />
// //                   </div>

// //                   {/* Action Buttons with Toggle Option */}
// //                   <div className="flex justify-between items-center pt-2">
// //                     <button
// //                       type="button"
// //                       onClick={() => {
// //                         onUpdate(index, guestData); // Save first
// //                         setIsEditing(false); // Then switch modes
// //                       }}
// //                       className="text-sm text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1"
// //                     >
// //                       <Send size={14} />
// //                       <span>Send invite instead</span>
// //                     </button>
                    
// //                     <div className="flex space-x-2">
// //                       <motion.button
// //                         type="button"
// //                         onClick={() => {
// //                           onUpdate(index, guestData); // Save data
// //                           setIsExpanded(false); // Close expanded view
// //                         }}
// //                         className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-neutral-800 text-primary-700 dark:text-primary-300 border border-primary-300 dark:border-primary-700 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20"
// //                         whileHover={{ scale: 1.03 }}
// //                         whileTap={{ scale: 0.97 }}
// //                       >
// //                         Done
// //                       </motion.button>
                      
// //                       <motion.button
// //                         type="button"
// //                         onClick={handleNextGuest}
// //                         className="px-3 py-1.5 text-xs font-medium bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white rounded-md flex items-center gap-1"
// //                         whileHover={{ scale: 1.03 }}
// //                         whileTap={{ scale: 0.97 }}
// //                       >
// //                         <span>Next Guest</span>
// //                         <ArrowRight size={14} />
// //                       </motion.button>
// //                     </div>
// //                   </div>
// //                 </div>
// //               ) : (
// //                 // View Mode / Send Invite Mode
// //                 <div className="space-y-3">
// //                   {/* Basic Details */}
// //                   <div className="grid grid-cols-2 gap-3">
// //                     <div>
// //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Name</div>
// //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// //                         <User size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// //                         {guestData.name || 'Not specified'}
// //                       </div>
// //                     </div>
                    
// //                     <div>
// //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Relationship</div>
// //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// //                         <Heart size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// //                         {guestData.relationship || 'Not specified'}
// //                       </div>
// //                     </div>
// //                   </div>

// //                   {/* Contact & Meal */}
// //                   <div className="grid grid-cols-2 gap-3">
// //                     <div>
// //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Contact</div>
// //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// //                         {guestData.contactMethod === 'email' ? (
// //                           <Mail size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// //                         ) : guestData.contactMethod === 'whatsapp' ? (
// //                           <MessageCircle size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// //                         ) : (
// //                           <Mail size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// //                         )}
// //                         {guestData.contactValue || 'Not provided'}
// //                       </div>
// //                     </div>
                    
// //                     <div>
// //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Meal Preference</div>
// //                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
// //                         <Utensils size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
// //                         {guestData.mealPreference || 'Not selected'}
// //                       </div>
// //                     </div>
// //                   </div>
                  
// //                   {/* Notes (if any) */}
// //                   {guestData.notes && (
// //                     <div>
// //                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Additional Notes</div>
// //                       <div className="text-sm text-gray-700 dark:text-neutral-300 bg-gray-50 dark:bg-neutral-800/50 p-2 rounded-md">
// //                         {guestData.notes}
// //                       </div>
// //                     </div>
// //                   )}

// //                   {/* Action Buttons with Toggle Option */}
// //                   <div className="flex justify-between items-center pt-2">
// //                     <button
// //                       type="button"
// //                       onClick={() => setIsEditing(true)}
// //                       className="text-sm text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1"
// //                     >
// //                       <Edit size={14} />
// //                       <span>Fill details myself</span>
// //                     </button>
                    
// //                     <div className="flex space-x-2">
// //                       <motion.button
// //                         type="button"
// //                         onClick={() => setIsExpanded(false)}
// //                         className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-neutral-800 text-primary-700 dark:text-primary-300 border border-primary-300 dark:border-primary-700 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20"
// //                         whileHover={{ scale: 1.03 }}
// //                         whileTap={{ scale: 0.97 }}
// //                       >
// //                         Done
// //                       </motion.button>
                      
// //                       <motion.button
// //                         type="button"
// //                         onClick={handleNextGuest}
// //                         className="px-3 py-1.5 text-xs font-medium bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white rounded-md flex items-center gap-1"
// //                         whileHover={{ scale: 1.03 }}
// //                         whileTap={{ scale: 0.97 }}
// //                       >
// //                         <span>Next Guest</span>
// //                         <ArrowRight size={14} />
// //                       </motion.button>
// //                     </div>
// //                   </div>
// //                 </div>
// //               )}
// //             </motion.div>
// //           )}
// //         </AnimatePresence>
// //       </div>
// //     </motion.div>
// //   );
// // };

// // export default GuestCard;
// import React, { useState, useEffect, useRef } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { 
//   Edit, Trash2, Copy, Check, ChevronDown, ChevronUp,
//   User, Heart, Mail, Phone, Utensils, MessageCircle, Send, ArrowRight
// } from 'lucide-react';

// // Content variants for animations
// const contentVariants = {
//   collapsed: { opacity: 0, height: 0 },
//   expanded: { opacity: 1, height: 'auto' }
// };

// const GuestCard = ({ 
//   guest, 
//   index, 
//   onUpdate, 
//   onRemove, 
//   onSendInvite, 
//   allGuests, 
//   onMoveToNextGuest  // New prop for handling "Next Guest" functionality
// }) => {
//   const [isExpanded, setIsExpanded] = useState(false);
//   const [isEditing, setIsEditing] = useState(false);
//   const [guestData, setGuestData] = useState(guest);
//   const [copySuccess, setCopySuccess] = useState(false);
//   const [showOptions, setShowOptions] = useState(false);
  
//   // Use refs to prevent infinite loops and handle outside clicks
//   const prevGuestRef = useRef(guest);
//   const hasUpdatedRef = useRef(false);
//   const optionsRef = useRef(null);
//   const buttonRef = useRef(null);
//   const isEditingRef = useRef(isEditing);

//   // Handle outside clicks for the options dropdown
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (showOptions && 
//           optionsRef.current && 
//           !optionsRef.current.contains(event.target) &&
//           buttonRef.current && 
//           !buttonRef.current.contains(event.target)) {
//         setShowOptions(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, [showOptions]);

//   // Update ref when isEditing changes
//   useEffect(() => {
//     isEditingRef.current = isEditing;
//   }, [isEditing]);

//   // Sync from props to local state only when props change significantly
//   useEffect(() => {
//     // Only update if the guest prop has actually changed
//     if (JSON.stringify(prevGuestRef.current) !== JSON.stringify(guest)) {
//       setGuestData(guest);
//       prevGuestRef.current = guest;
//     }
//   }, [guest]);

//   // Sync from local state to parent only when editing ends
//   useEffect(() => {
//     // Only send updates to parent when editing state changes from true to false
//     if (hasUpdatedRef.current && !isEditing && isEditingRef.current !== isEditing) {
//       onUpdate(index, guestData);
//     }
    
//     // If we enter edit mode, set the flag to true
//     if (isEditing) {
//       hasUpdatedRef.current = true;
//     }
//   }, [isEditing, index, onUpdate]);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setGuestData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const toggleExpand = () => {
//     setIsExpanded(!isExpanded);
//     if (!isExpanded) {
//       setShowOptions(false);
//     }
//   };

//   // Toggle options dropdown
//   const toggleOptions = (e) => {
//     e.stopPropagation(); // Prevent event from reaching the document
//     setShowOptions(!showOptions);
//   };

//   // Copy invite link to clipboard
//   const copyInviteLink = () => {
//     const baseUrl = window.location.origin;
//     const link = `${baseUrl}/rsvp?guest=${encodeURIComponent(guest.name || 'Guest')}&id=${Math.random().toString(36).substr(2, 9)}`;
    
//     navigator.clipboard.writeText(link).then(() => {
//       setCopySuccess(true);
//       setTimeout(() => setCopySuccess(false), 2000);
//     });
//   };

//   // Handle next guest action
//   const handleNextGuest = () => {
//     // First update current guest data
//     onUpdate(index, guestData);
    
//     // Then move to next guest (parent component will handle the logic)
//     onMoveToNextGuest(index, isEditing ? 'edit' : 'invite');
    
//     // Reset local editing state
//     setIsExpanded(false);
//   };

//   // Switch between editing and sending invite (fixed to avoid infinite loop)
//   const toggleEditMode = () => {
//     // First save any changes
//     if (hasUpdatedRef.current) {
//       onUpdate(index, guestData);
//     }
//     // Then toggle the mode
//     setIsEditing(prevMode => !prevMode);
//   };

//   return (
//     <motion.div 
//       layout
//       className="bg-white dark:bg-neutral-800 rounded-lg shadow-md border border-gray-100 dark:border-neutral-700 relative"
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.3, delay: index * 0.1 }}
//     >
//       {/* Card Header */}
//       <div className="bg-gradient-to-r from-primary-100 to-primary-50 dark:from-primary-900/40 dark:to-primary-900/20 px-4 py-3">
//         <div className="flex justify-between items-center">
//           <div className="flex items-center gap-2">
//             <div className="w-8 h-8 rounded-full bg-primary-600 dark:bg-primary-700 flex items-center justify-center text-white font-semibold">
//               {index + 1}
//             </div>
//             <h3 className="font-medium text-primary-800 dark:text-primary-300">
//               {guest.name || `Guest ${index + 1}`}
//             </h3>
//           </div>
//           <div className="flex items-center gap-1">
//             <motion.button
//               onClick={() => onRemove(index)}
//               className="p-1.5 text-gray-500 dark:text-neutral-400 hover:text-red-500 dark:hover:text-red-400 rounded-full hover:bg-white/60 dark:hover:bg-neutral-700/60"
//               whileHover={{ scale: 1.1 }}
//               whileTap={{ scale: 0.9 }}
//               title="Remove guest"
//             >
//               <Trash2 size={16} />
//             </motion.button>
//             <motion.button
//               onClick={toggleExpand}
//               className="p-1.5 text-gray-500 dark:text-neutral-400 hover:text-primary-700 dark:hover:text-primary-300 rounded-full hover:bg-white/60 dark:hover:bg-neutral-700/60"
//               whileHover={{ scale: 1.1 }}
//               whileTap={{ scale: 0.9 }}
//               title={isExpanded ? "Collapse" : "Expand"}
//             >
//               {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
//             </motion.button>
//           </div>
//         </div>
//       </div>

//       {/* Card Content */}
//       <div className="p-4">
//         {/* Non-expanded Quick Info */}
//         {!isExpanded && (
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-2 flex-wrap">
//               <div className="text-xs px-2 py-1 bg-primary-50 dark:bg-primary-900/20 rounded-full text-primary-700 dark:text-primary-300">
//                 {guest.relationship || "Relationship not set"}
//               </div>
//               {guest.contactMethod && (
//                 <div className="text-xs px-2 py-1 bg-green-50 dark:bg-green-900/20 rounded-full text-green-700 dark:text-green-300 flex items-center gap-1">
//                   {guest.contactMethod === 'email' ? (
//                     <>
//                       <Mail size={12} />
//                       <span>Email</span>
//                     </>
//                   ) : (
//                     <>
//                       <MessageCircle size={12} />
//                       <span>WhatsApp</span>
//                     </>
//                   )}
//                 </div>
//               )}
//               {guest.mealPreference && (
//                 <div className="text-xs px-2 py-1 bg-amber-50 dark:bg-amber-900/20 rounded-full text-amber-700 dark:text-amber-300 flex items-center gap-1">
//                   <Utensils size={12} />
//                   <span>Meal selected</span>
//                 </div>
//               )}
//             </div>
            
//             <div className="flex items-center gap-2">
//               {!guest.selfCompleted && (
//                 <div className="relative">
//                   <motion.button
//                     ref={buttonRef}
//                     onClick={toggleOptions}
//                     className="py-1.5 px-3 text-xs font-medium bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white rounded-md"
//                     whileHover={{ scale: 1.03 }}
//                     whileTap={{ scale: 0.97 }}
//                   >
//                     Manage Details
//                   </motion.button>
                  
//                   {/* Options Dropdown - Positioned with fixed and higher z-index */}
//                   {showOptions && (
//                     <div className="fixed inset-0 z-50 overflow-hidden pointer-events-none">
//                       <div className="absolute inset-0 bg-transparent pointer-events-auto" onClick={() => setShowOptions(false)}>
//                         <AnimatePresence>
//                           <motion.div 
//                             ref={optionsRef}
//                             className="absolute pointer-events-auto w-56 bg-white dark:bg-neutral-800 rounded-md shadow-lg border border-gray-200 dark:border-neutral-700 py-1"
//                             initial={{ opacity: 0, y: -10 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             exit={{ opacity: 0, y: -10 }}
//                             style={{
//                               top: buttonRef.current ? buttonRef.current.getBoundingClientRect().bottom + 5 : 0,
//                               left: buttonRef.current ? buttonRef.current.getBoundingClientRect().left : 0,
//                             }}
//                             onClick={(e) => e.stopPropagation()}
//                           >
//                             <button 
//                               onClick={() => {
//                                 setIsExpanded(true);
//                                 setIsEditing(true);
//                                 setShowOptions(false);
//                               }}
//                               className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
//                             >
//                               <Edit size={14} />
//                               <span>Fill details myself</span>
//                             </button>
//                             <button 
//                               onClick={() => {
//                                 setIsExpanded(true);
//                                 setIsEditing(false);
//                                 onSendInvite(index);
//                                 setShowOptions(false);
//                               }}
//                               className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
//                             >
//                               <Send size={14} />
//                               <span>Send invite to guest</span>
//                             </button>
//                             <button
//                               onClick={() => {
//                                 copyInviteLink();
//                                 setShowOptions(false);
//                               }}
//                               className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
//                             >
//                               <Copy size={14} />
//                               <span>Copy invitation link</span>
//                             </button>
//                           </motion.div>
//                         </AnimatePresence>
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               )}
              
//               {guest.selfCompleted && (
//                 <div className="text-xs px-2 py-1 bg-green-500 text-white rounded-md flex items-center gap-1">
//                   <Check size={12} />
//                   <span>Completed</span>
//                 </div>
//               )}
              
//               {copySuccess && (
//                 <motion.div
//                   initial={{ opacity: 0, scale: 0.8 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   exit={{ opacity: 0, scale: 0.8 }}
//                   className="fixed z-50 bg-black/80 text-white text-xs px-2 py-1 rounded"
//                   style={{
//                     top: buttonRef.current ? buttonRef.current.getBoundingClientRect().bottom + 5 : 0,
//                     left: buttonRef.current ? buttonRef.current.getBoundingClientRect().left : 0,
//                   }}
//                 >
//                   Link copied!
//                 </motion.div>
//               )}
//             </div>
//           </div>
//         )}

//         {/* Expanded Content */}
//         <AnimatePresence>
//           {isExpanded && (
//             <motion.div
//               variants={contentVariants}
//               initial="collapsed"
//               animate="expanded"
//               exit="collapsed"
//               transition={{ duration: 0.3 }}
//               className="mt-4 space-y-4"
//             >
//               {isEditing ? (
//                 // Edit Mode
//                 <div className="space-y-4">
//                   {/* Basic Info */}
//                   <div>
//                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
//                       Full Name
//                     </label>
//                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
//                       <User size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
//                       <input
//                         type="text"
//                         name="name"
//                         value={guestData.name || ''}
//                         onChange={handleInputChange}
//                         placeholder="Enter guest name"
//                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
//                       />
//                     </div>
//                   </div>

//                   {/* Relationship */}
//                   <div>
//                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
//                       Relationship to You
//                     </label>
//                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
//                       <Heart size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
//                       <select
//                         name="relationship"
//                         value={guestData.relationship || ''}
//                         onChange={handleInputChange}
//                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 appearance-none"
//                       >
//                         <option value="" disabled>Select relationship</option>
//                         <option value="Spouse/Partner">Spouse/Partner</option>
//                         <option value="Child">Child</option>
//                         <option value="Parent">Parent</option>
//                         <option value="Sibling">Sibling</option>
//                         <option value="Extended Family">Extended Family</option>
//                         <option value="Close Friend">Close Friend</option>
//                         <option value="Friend">Friend</option>
//                         <option value="Colleague">Colleague</option>
//                         <option value="Other">Other</option>
//                       </select>
//                     </div>
//                   </div>

//                   {/* Contact Information */}
//                   <div className="space-y-2">
//                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400">
//                       Contact Method
//                     </label>
//                     <div className="flex gap-2">
//                       <label className="flex-1 flex items-center gap-2 p-2 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-700/50 transition-colors">
//                         <input
//                           type="radio"
//                           name="contactMethod"
//                           value="email"
//                           checked={guestData.contactMethod === 'email'}
//                           onChange={handleInputChange}
//                           className="h-4 w-4 text-primary-600 focus:ring-primary-500"
//                         />
//                         <Mail size={16} className="text-gray-500 dark:text-neutral-400" />
//                         <span className="text-sm text-gray-700 dark:text-neutral-300">Email</span>
//                       </label>
                      
//                       <label className="flex-1 flex items-center gap-2 p-2 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-700/50 transition-colors">
//                         <input
//                           type="radio"
//                           name="contactMethod"
//                           value="whatsapp"
//                           checked={guestData.contactMethod === 'whatsapp'}
//                           onChange={handleInputChange}
//                           className="h-4 w-4 text-primary-600 focus:ring-primary-500"
//                         />
//                         <MessageCircle size={16} className="text-gray-500 dark:text-neutral-400" />
//                         <span className="text-sm text-gray-700 dark:text-neutral-300">WhatsApp</span>
//                       </label>
//                     </div>
//                   </div>

//                   {/* Email or Phone based on selection */}
//                   {guestData.contactMethod && (
//                     <div>
//                       <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
//                         {guestData.contactMethod === 'email' ? 'Email Address' : 'WhatsApp Number'}
//                       </label>
//                       <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
//                         {guestData.contactMethod === 'email' ? (
//                           <Mail size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
//                         ) : (
//                           <Phone size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
//                         )}
//                         <input
//                           type={guestData.contactMethod === 'email' ? 'email' : 'tel'}
//                           name="contactValue"
//                           value={guestData.contactValue || ''}
//                           onChange={handleInputChange}
//                           placeholder={guestData.contactMethod === 'email' ? 'Enter email address' : 'Enter WhatsApp number'}
//                           className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
//                         />
//                       </div>
//                     </div>
//                   )}

//                   {/* Meal Preference */}
//                   <div>
//                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
//                       Meal Preference
//                     </label>
//                     <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
//                       <Utensils size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
//                       <select
//                         name="mealPreference"
//                         value={guestData.mealPreference || ''}
//                         onChange={handleInputChange}
//                         className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 appearance-none"
//                       >
//                         <option value="" disabled>Select meal preference</option>
//                         <option value="Nigerian (Jollof Rice)">Nigerian (Jollof Rice)</option>
//                         <option value="Nigerian (Moi Moi)">Nigerian (Moi Moi)</option>
//                         <option value="Nigerian (Swallow & Soup)">Nigerian (Swallow & Soup)</option>
//                         <option value="Continental (Grilled Chicken)">Continental (Grilled Chicken)</option>
//                         <option value="Continental (Salad)">Continental (Salad)</option>
//                         <option value="Vegetarian">Vegetarian</option>
//                         <option value="Vegan">Vegan</option>
//                         <option value="Special Diet">Special Diet (Please specify)</option>
//                       </select>
//                     </div>
//                   </div>

//                   {/* Special Dietary Requirements (conditional) */}
//                   {guestData.mealPreference === 'Special Diet' && (
//                     <div>
//                       <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
//                         Special Dietary Requirements
//                       </label>
//                       <textarea
//                         name="dietaryRequirements"
//                         value={guestData.dietaryRequirements || ''}
//                         onChange={handleInputChange}
//                         placeholder="Please specify any allergies or dietary restrictions"
//                         className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500 resize-none h-20"
//                       />
//                     </div>
//                   )}

//                   {/* Additional Notes */}
//                   <div>
//                     <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
//                       Additional Notes (Optional)
//                     </label>
//                     <textarea
//                       name="notes"
//                       value={guestData.notes || ''}
//                       onChange={handleInputChange}
//                       placeholder="Any additional information for this guest"
//                       className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500 resize-none h-20"
//                     />
//                   </div>

//                   {/* Action Buttons with Toggle Option */}
//                   <div className="flex justify-between items-center pt-2">
//                     <button
//                       type="button"
//                       onClick={() => {
//                         onUpdate(index, guestData); // Save first
//                         setIsEditing(false); // Then switch modes
//                         onSendInvite(index); // Open the invite modal
//                       }}
//                       className="text-sm text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1"
//                     >
//                       <Send size={14} />
//                       <span>Send invite instead</span>
//                     </button>
                    
//                     <div className="flex space-x-2">
//                       <motion.button
//                         type="button"
//                         onClick={() => {
//                           onUpdate(index, guestData); // Save data
//                           setIsExpanded(false); // Close expanded view
//                         }}
//                         className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-neutral-800 text-primary-700 dark:text-primary-300 border border-primary-300 dark:border-primary-700 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20"
//                         whileHover={{ scale: 1.03 }}
//                         whileTap={{ scale: 0.97 }}
//                       >
//                         Done
//                       </motion.button>
                      
//                       <motion.button
//                         type="button"
//                         onClick={handleNextGuest}
//                         className="px-3 py-1.5 text-xs font-medium bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white rounded-md flex items-center gap-1"
//                         whileHover={{ scale: 1.03 }}
//                         whileTap={{ scale: 0.97 }}
//                       >
//                         <span>Next Guest</span>
//                         <ArrowRight size={14} />
//                       </motion.button>
//                     </div>
//                   </div>
//                 </div>
//               ) : (
//                 // View Mode / Send Invite Mode
//                 <div className="space-y-3">
//                   {/* Basic Details */}
//                   <div className="grid grid-cols-2 gap-3">
//                     <div>
//                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Name</div>
//                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
//                         <User size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
//                         {guestData.name || 'Not specified'}
//                       </div>
//                     </div>
                    
//                     <div>
//                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Relationship</div>
//                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
//                         <Heart size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
//                         {guestData.relationship || 'Not specified'}
//                       </div>
//                     </div>
//                   </div>

//                   {/* Contact & Meal */}
//                   <div className="grid grid-cols-2 gap-3">
//                     <div>
//                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Contact</div>
//                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
//                         {guestData.contactMethod === 'email' ? (
//                           <Mail size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
//                         ) : guestData.contactMethod === 'whatsapp' ? (
//                           <MessageCircle size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
//                         ) : (
//                           <Mail size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
//                         )}
//                         {guestData.contactValue || 'Not provided'}
//                       </div>
//                     </div>
                    
//                     <div>
//                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Meal Preference</div>
//                       <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
//                         <Utensils size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
//                         {guestData.mealPreference || 'Not selected'}
//                       </div>
//                     </div>
//                   </div>
                  
//                   {/* Notes (if any) */}
//                   {guestData.notes && (
//                     <div>
//                       <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Additional Notes</div>
//                       <div className="text-sm text-gray-700 dark:text-neutral-300 bg-gray-50 dark:bg-neutral-800/50 p-2 rounded-md">
//                         {guestData.notes}
//                       </div>
//                     </div>
//                   )}

//                   {/* Action Buttons with Toggle Option */}
//                   <div className="flex justify-between items-center pt-2">
//                     <button
//                       type="button"
//                       onClick={() => setIsEditing(true)}
//                       className="text-sm text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1"
//                     >
//                       <Edit size={14} />
//                       <span>Fill details myself</span>
//                     </button>
                    
//                     <div className="flex space-x-2">
//                       <motion.button
//                         type="button"
//                         onClick={() => setIsExpanded(false)}
//                         className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-neutral-800 text-primary-700 dark:text-primary-300 border border-primary-300 dark:border-primary-700 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20"
//                         whileHover={{ scale: 1.03 }}
//                         whileTap={{ scale: 0.97 }}
//                       >
//                         Done
//                       </motion.button>
                      
//                       <motion.button
//                         type="button"
//                         onClick={handleNextGuest}
//                         className="px-3 py-1.5 text-xs font-medium bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white rounded-md flex items-center gap-1"
//                         whileHover={{ scale: 1.03 }}
//                         whileTap={{ scale: 0.97 }}
//                       >
//                         <span>Next Guest</span>
//                         <ArrowRight size={14} />
//                       </motion.button>
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>
//     </motion.div>
//   );
// };

// export default GuestCard;
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Edit, Trash2, Copy, Check, ChevronDown, ChevronUp,
  User, Heart, Mail, Phone, Utensils, MessageCircle, Send, ArrowRight
} from 'lucide-react';

// Content variants for animations
const contentVariants = {
  collapsed: { opacity: 0, height: 0 },
  expanded: { opacity: 1, height: 'auto' }
};

const GuestCard = ({ 
  guest, 
  index, 
  onUpdate, 
  onRemove, 
  onSendInvite, 
  allGuests, 
  onMoveToNextGuest  // New prop for handling "Next Guest" functionality
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [guestData, setGuestData] = useState(guest);
  const [copySuccess, setCopySuccess] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  
  // Use refs to prevent infinite loops and handle outside clicks
  const prevGuestRef = useRef(guest);
  const hasUpdatedRef = useRef(false);
  const optionsRef = useRef(null);
  const buttonRef = useRef(null);
  const isEditingRef = useRef(isEditing);

  // Handle outside clicks for the options dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showOptions && 
          optionsRef.current && 
          !optionsRef.current.contains(event.target) &&
          buttonRef.current && 
          !buttonRef.current.contains(event.target)) {
        setShowOptions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showOptions]);

  // Update ref when isEditing changes
  useEffect(() => {
    isEditingRef.current = isEditing;
  }, [isEditing]);

  // Sync from props to local state only when props change significantly
  useEffect(() => {
    // Only update if the guest prop has actually changed
    if (JSON.stringify(prevGuestRef.current) !== JSON.stringify(guest)) {
      setGuestData(guest);
      prevGuestRef.current = guest;
      
      // Automatically open editing if this guest is marked for editing
      if (guest.isBeingEdited) {
        setIsExpanded(true);
        setIsEditing(true);
        
        // Reset the flag after applying it
        setTimeout(() => {
          onUpdate(index, { ...guest, isBeingEdited: false });
        }, 100);
      }
    }
  }, [guest, index, onUpdate]);

  // Sync from local state to parent only when editing ends
  useEffect(() => {
    // Only send updates to parent when editing state changes from true to false
    if (hasUpdatedRef.current && !isEditing && isEditingRef.current !== isEditing) {
      onUpdate(index, guestData);
    }
    
    // If we enter edit mode, set the flag to true
    if (isEditing) {
      hasUpdatedRef.current = true;
    }
  }, [isEditing, index, onUpdate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setGuestData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
    if (!isExpanded) {
      setShowOptions(false);
    }
  };

  // Toggle options dropdown
  const toggleOptions = (e) => {
    e.stopPropagation(); // Prevent event from reaching the document
    setShowOptions(!showOptions);
  };

  // Copy invite link to clipboard
  const copyInviteLink = () => {
    const baseUrl = window.location.origin;
    const link = `${baseUrl}/rsvp?guest=${encodeURIComponent(guest.name || 'Guest')}&id=${Math.random().toString(36).substr(2, 9)}`;
    
    navigator.clipboard.writeText(link).then(() => {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    });
  };

  // Handle next guest action
  const handleNextGuest = () => {
    // First update current guest data
    onUpdate(index, guestData);
    
    // Then move to next guest (parent component will handle the logic)
    onMoveToNextGuest(index, isEditing ? 'edit' : 'invite');
    
    // Reset local editing state
    setIsExpanded(false);
  };

  // Switch between editing and sending invite (fixed to avoid infinite loop)
  const toggleEditMode = () => {
    // First save any changes
    if (hasUpdatedRef.current) {
      onUpdate(index, guestData);
    }
    // Then toggle the mode
    setIsEditing(prevMode => !prevMode);
  };

  return (
    <motion.div 
      layout
      className="bg-white dark:bg-neutral-800 rounded-lg shadow-md border border-gray-100 dark:border-neutral-700 relative"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
    >
      {/* Card Header */}
      <div className="bg-gradient-to-r from-primary-100 to-primary-50 dark:from-primary-900/40 dark:to-primary-900/20 px-4 py-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary-600 dark:bg-primary-700 flex items-center justify-center text-white font-semibold">
              {index + 1}
            </div>
            <h3 className="font-medium text-primary-800 dark:text-primary-300">
              {guest.name || `Guest ${index + 1}`}
            </h3>
          </div>
          <div className="flex items-center gap-1">
            <motion.button
              onClick={() => onRemove(index)}
              className="p-1.5 text-gray-500 dark:text-neutral-400 hover:text-red-500 dark:hover:text-red-400 rounded-full hover:bg-white/60 dark:hover:bg-neutral-700/60"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title="Remove guest"
            >
              <Trash2 size={16} />
            </motion.button>
            <motion.button
              onClick={toggleExpand}
              className="p-1.5 text-gray-500 dark:text-neutral-400 hover:text-primary-700 dark:hover:text-primary-300 rounded-full hover:bg-white/60 dark:hover:bg-neutral-700/60"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title={isExpanded ? "Collapse" : "Expand"}
            >
              {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4">
        {/* Non-expanded Quick Info */}
        {!isExpanded && (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 flex-wrap">
              <div className="text-xs px-2 py-1 bg-primary-50 dark:bg-primary-900/20 rounded-full text-primary-700 dark:text-primary-300">
                {guest.relationship || "Relationship not set"}
              </div>
              {guest.contactMethod && (
                <div className="text-xs px-2 py-1 bg-green-50 dark:bg-green-900/20 rounded-full text-green-700 dark:text-green-300 flex items-center gap-1">
                  {guest.contactMethod === 'email' ? (
                    <>
                      <Mail size={12} />
                      <span>Email</span>
                    </>
                  ) : (
                    <>
                      <MessageCircle size={12} />
                      <span>WhatsApp</span>
                    </>
                  )}
                </div>
              )}
              {guest.mealPreference && (
                <div className="text-xs px-2 py-1 bg-amber-50 dark:bg-amber-900/20 rounded-full text-amber-700 dark:text-amber-300 flex items-center gap-1">
                  <Utensils size={12} />
                  <span>Meal selected</span>
                </div>
              )}
            </div>
            
            <div className="flex items-center gap-2">
              {!guest.selfCompleted && (
                <div className="relative">
                  <motion.button
                    ref={buttonRef}
                    onClick={toggleOptions}
                    className="py-1.5 px-3 text-xs font-medium bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white rounded-md"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Manage Details
                  </motion.button>
                  
                  {/* Options Dropdown - Positioned with fixed and higher z-index */}
                  {showOptions && (
                    <div className="fixed inset-0 z-50 overflow-hidden pointer-events-none">
                      <div className="absolute inset-0 bg-transparent pointer-events-auto" onClick={() => setShowOptions(false)}>
                        <AnimatePresence>
                          <motion.div 
                            ref={optionsRef}
                            className="absolute pointer-events-auto w-56 bg-white dark:bg-neutral-800 rounded-md shadow-lg border border-gray-200 dark:border-neutral-700 py-1"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            style={{
                              top: buttonRef.current ? buttonRef.current.getBoundingClientRect().bottom + 5 : 0,
                              left: buttonRef.current ? buttonRef.current.getBoundingClientRect().left : 0,
                            }}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button 
                              onClick={() => {
                                setIsExpanded(true);
                                setIsEditing(true);
                                setShowOptions(false);
                              }}
                              className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
                            >
                              <Edit size={14} />
                              <span>Fill details myself</span>
                            </button>
                            <button 
                              onClick={() => {
                                setIsExpanded(true);
                                setIsEditing(false);
                                onSendInvite(index);
                                setShowOptions(false);
                              }}
                              className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
                            >
                              <Send size={14} />
                              <span>Send invite to guest</span>
                            </button>
                            <button
                              onClick={() => {
                                copyInviteLink();
                                setShowOptions(false);
                              }}
                              className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
                            >
                              <Copy size={14} />
                              <span>Copy invitation link</span>
                            </button>
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>
                  )}
                </div>
              )}
              
              {guest.selfCompleted && (
                <div className="text-xs px-2 py-1 bg-green-500 text-white rounded-md flex items-center gap-1">
                  <Check size={12} />
                  <span>Completed</span>
                </div>
              )}
              
              {copySuccess && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="fixed z-50 bg-black/80 text-white text-xs px-2 py-1 rounded"
                  style={{
                    top: buttonRef.current ? buttonRef.current.getBoundingClientRect().bottom + 5 : 0,
                    left: buttonRef.current ? buttonRef.current.getBoundingClientRect().left : 0,
                  }}
                >
                  Link copied!
                </motion.div>
              )}
            </div>
          </div>
        )}

        {/* Expanded Content */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              variants={contentVariants}
              initial="collapsed"
              animate="expanded"
              exit="collapsed"
              transition={{ duration: 0.3 }}
              className="mt-4 space-y-4"
            >
              {isEditing ? (
                // Edit Mode
                <div className="space-y-4">
                  {/* Basic Info */}
                  <div>
                    <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
                      Full Name
                    </label>
                    <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
                      <User size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
                      <input
                        type="text"
                        name="name"
                        value={guestData.name || ''}
                        onChange={handleInputChange}
                        placeholder="Enter guest name"
                        className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
                      />
                    </div>
                  </div>

                  {/* Relationship */}
                  <div>
                    <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
                      Relationship to You
                    </label>
                    <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
                      <Heart size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
                      <select
                        name="relationship"
                        value={guestData.relationship || ''}
                        onChange={handleInputChange}
                        className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 appearance-none"
                      >
                        <option value="" disabled>Select relationship</option>
                        <option value="Spouse/Partner">Spouse/Partner</option>
                        <option value="Child">Child</option>
                        <option value="Parent">Parent</option>
                        <option value="Sibling">Sibling</option>
                        <option value="Extended Family">Extended Family</option>
                        <option value="Close Friend">Close Friend</option>
                        <option value="Friend">Friend</option>
                        <option value="Colleague">Colleague</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400">
                      Contact Method
                    </label>
                    <div className="flex gap-2">
                      <label className="flex-1 flex items-center gap-2 p-2 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-700/50 transition-colors">
                        <input
                          type="radio"
                          name="contactMethod"
                          value="email"
                          checked={guestData.contactMethod === 'email'}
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
                          checked={guestData.contactMethod === 'whatsapp'}
                          onChange={handleInputChange}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500"
                        />
                        <MessageCircle size={16} className="text-gray-500 dark:text-neutral-400" />
                        <span className="text-sm text-gray-700 dark:text-neutral-300">WhatsApp</span>
                      </label>
                    </div>
                  </div>

                  {/* Email or Phone based on selection */}
                  {guestData.contactMethod && (
                    <div>
                      <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
                        {guestData.contactMethod === 'email' ? 'Email Address' : 'WhatsApp Number'}
                      </label>
                      <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
                        {guestData.contactMethod === 'email' ? (
                          <Mail size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
                        ) : (
                          <Phone size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
                        )}
                        <input
                          type={guestData.contactMethod === 'email' ? 'email' : 'tel'}
                          name="contactValue"
                          value={guestData.contactValue || ''}
                          onChange={handleInputChange}
                          placeholder={guestData.contactMethod === 'email' ? 'Enter email address' : 'Enter WhatsApp number'}
                          className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
                        />
                      </div>
                    </div>
                  )}

                  {/* Meal Preference */}
                  <div>
                    <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
                      Meal Preference
                    </label>
                    <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
                      <Utensils size={16} className="text-gray-400 dark:text-neutral-500 mr-2" />
                      <select
                        name="mealPreference"
                        value={guestData.mealPreference || ''}
                        onChange={handleInputChange}
                        className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 appearance-none"
                      >
                        <option value="" disabled>Select meal preference</option>
                        <option value="Nigerian (Jollof Rice)">Nigerian (Jollof Rice)</option>
                        <option value="Nigerian (Moi Moi)">Nigerian (Moi Moi)</option>
                        <option value="Nigerian (Swallow & Soup)">Nigerian (Swallow & Soup)</option>
                        <option value="Continental (Grilled Chicken)">Continental (Grilled Chicken)</option>
                        <option value="Continental (Salad)">Continental (Salad)</option>
                        <option value="Vegetarian">Vegetarian</option>
                        <option value="Vegan">Vegan</option>
                        <option value="Special Diet">Special Diet (Please specify)</option>
                      </select>
                    </div>
                  </div>

                  {/* Special Dietary Requirements (conditional) */}
                  {guestData.mealPreference === 'Special Diet' && (
                    <div>
                      <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
                        Special Dietary Requirements
                      </label>
                      <textarea
                        name="dietaryRequirements"
                        value={guestData.dietaryRequirements || ''}
                        onChange={handleInputChange}
                        placeholder="Please specify any allergies or dietary restrictions"
                        className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500 resize-none h-20"
                      />
                    </div>
                  )}

                  {/* Additional Notes */}
                  <div>
                    <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
                      Additional Notes (Optional)
                    </label>
                    <textarea
                      name="notes"
                      value={guestData.notes || ''}
                      onChange={handleInputChange}
                      placeholder="Any additional information for this guest"
                      className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500 resize-none h-20"
                    />
                  </div>

                  {/* Action Buttons with Toggle Option */}
                  <div className="flex justify-between items-center pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        onUpdate(index, guestData); // Save first
                        setIsEditing(false); // Then switch modes
                        onSendInvite(index); // Open the invite modal
                      }}
                      className="text-sm text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1"
                    >
                      <Send size={14} />
                      <span>Send invite instead</span>
                    </button>
                    
                    <div className="flex space-x-2">
                      <motion.button
                        type="button"
                        onClick={() => {
                          onUpdate(index, guestData); // Save data
                          setIsExpanded(false); // Close expanded view
                        }}
                        className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-neutral-800 text-primary-700 dark:text-primary-300 border border-primary-300 dark:border-primary-700 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        Done
                      </motion.button>
                      
                      <motion.button
                        type="button"
                        onClick={handleNextGuest}
                        className="px-3 py-1.5 text-xs font-medium bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white rounded-md flex items-center gap-1"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        <span>Next Guest</span>
                        <ArrowRight size={14} />
                      </motion.button>
                    </div>
                  </div>
                </div>
              ) : (
                // View Mode / Send Invite Mode
                <div className="space-y-3">
                  {/* Basic Details */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Name</div>
                      <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
                        <User size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
                        {guestData.name || 'Not specified'}
                      </div>
                    </div>
                    
                    <div>
                      <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Relationship</div>
                      <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
                        <Heart size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
                        {guestData.relationship || 'Not specified'}
                      </div>
                    </div>
                  </div>

                  {/* Contact & Meal */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Contact</div>
                      <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
                        {guestData.contactMethod === 'email' ? (
                          <Mail size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
                        ) : guestData.contactMethod === 'whatsapp' ? (
                          <MessageCircle size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
                        ) : (
                          <Mail size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
                        )}
                        {guestData.contactValue || 'Not provided'}
                      </div>
                    </div>
                    
                    <div>
                      <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Meal Preference</div>
                      <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
                        <Utensils size={14} className="text-primary-500 dark:text-primary-400 mr-1.5" />
                        {guestData.mealPreference || 'Not selected'}
                      </div>
                    </div>
                  </div>
                  
                  {/* Notes (if any) */}
                  {guestData.notes && (
                    <div>
                      <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">Additional Notes</div>
                      <div className="text-sm text-gray-700 dark:text-neutral-300 bg-gray-50 dark:bg-neutral-800/50 p-2 rounded-md">
                        {guestData.notes}
                      </div>
                    </div>
                  )}

                  {/* Action Buttons with Toggle Option */}
                  <div className="flex justify-between items-center pt-2">
                    <button
                      type="button"
                      onClick={() => setIsEditing(true)}
                      className="text-sm text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1"
                    >
                      <Edit size={14} />
                      <span>Fill details myself</span>
                    </button>
                    
                    <div className="flex space-x-2">
                      <motion.button
                        type="button"
                        onClick={() => setIsExpanded(false)}
                        className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-neutral-800 text-primary-700 dark:text-primary-300 border border-primary-300 dark:border-primary-700 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        Done
                      </motion.button>
                      
                      <motion.button
                        type="button"
                        onClick={handleNextGuest}
                        className="px-3 py-1.5 text-xs font-medium bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white rounded-md flex items-center gap-1"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        <span>Next Guest</span>
                        <ArrowRight size={14} />
                      </motion.button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default GuestCard;