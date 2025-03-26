// // // Option 2: Separate Google Form per Event (Recommended)
// // // Create a unique Google Form for each host/event:
// // // Pros:
// // // Full customization for each event
// // // Clean data separation between events
// // // Direct access control (can share specific forms with specific hosts)
// // // Better privacy and security
// // // More scalable as you grow
// // // Easier to troubleshoot issues
// // // Cons:
// // // More forms to manage
// // // Need to automate form creation for efficiency
// // // Requires good organizational system
// // // Implementation Strategy for Option 2
// // // If you go with separate forms (recommended), you could:
// // // Create a Form Template System:
// // // Build a few base templates for different event types
// // // Programmatically create copies using Google Apps Script
// // // Customize each copy with event-specific details
// // // Build a Management Dashboard:
// // // Track all forms and their associated events/hosts
// // // Provide hosts access to only their form responses
// // // Centralize some analytics for your business needs
// // // Automate Response Handling:
// // // Set up automated email notifications for new responses
// // // Create guest list exports in standard formats
// // // Offer analytics dashboards per event
// // // Technical Implementation
// // // For a scalable startup approach, I recommend:
// // // CopyHost 1 ---> Event A ---> Google Form A
// // //        \--> Event B ---> Google Form B
// // // Host 2 ---> Event C ---> Google Form C
// // //        \--> Event D ---> Google Form D
// // // This model allows you to:
// // // Scale better as you add hosts and events
// // // Keep data properly segregated
// // // Customize each form for the specific event
// // // Provide hosts with direct access to just their data
// // // Avoid hitting Google Forms limitations
// // // The key to making this manageable would be developing good internal tools to automate the form creation, customization, and management process.

// import React, { useState } from "react";

// export const RSVPForm = () => {
//   const [loading, setLoading] = useState(true);

//   // Handle iframe load event
//   const handleIframeLoad = () => {
//     setLoading(false);
//   };
//   return (
//     <div className="flex flex-col items-center w-full max-w-md mx-auto bg-white rounded-lg overflow-hidden">
//       {/* Header with couple's names */}
//       <div className="relative w-full h-64 bg-gray-800">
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

//       {/* RSVP Section */}
//       <div className="w-full p-6">
//         <div className="text-center mb-6">
//           <h2 className="text-2xl font-bold mb-2">RSVP</h2>
//           <p className="text-gray-600">Please respond by March 26, 2025</p>
//         </div>

//         {/* Google Form Container */}
//         <div className="relative">
//           {loading && (
//             <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
//               <div className="flex flex-col items-center">
//                 <svg
//                   className="animate-spin h-8 w-8 text-pink-400 mb-2"
//                   xmlns="http://www.w3.org/2000/svg"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                 >
//                   <circle
//                     className="opacity-25"
//                     cx="12"
//                     cy="12"
//                     r="10"
//                     stroke="currentColor"
//                     strokeWidth="4"
//                   ></circle>
//                   <path
//                     className="opacity-75"
//                     fill="currentColor"
//                     d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                   ></path>
//                 </svg>
//                 <span className="text-gray-600">Loading form...</span>
//               </div>
//             </div>
//           )}

//           <iframe
//             src="https://docs.google.com/forms/d/e/1FAIpQLSe6ObC1uweLSff1ctWIpvZ8ih47_L20qJzDXi1W2Ne7B_-fMQ/viewform?embedded=true"
//             width="100%"
//             height="1512"
//             frameBorder="0"
//             marginHeight="0"
//             marginWidth="0"
//             onLoad={handleIframeLoad}
//           >
//             Loading form…
//           </iframe>
//         </div>
//       </div>
//     </div>
//   );
// };

// // import React, { useState, useEffect } from 'react';
// // import { motion } from 'framer-motion';
// // import { X, CheckCircle2, AlertCircle, Mail, User, Users, Utensils, Heart } from 'lucide-react';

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

// //   // No theme context needed - using Tailwind's dark mode classes directly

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

// //   // Validation for step 2 (guest details)
// //   const validateStepTwo = () => {
// //     const newErrors = {};

// //     formData.guests.forEach((guest, index) => {
// //       if (!guest.name.trim()) {
// //         newErrors[`guestName${index}`] = 'Guest name is required';
// //       }

// //       if (!guest.relationship) {
// //         newErrors[`guestRelationship${index}`] = 'Relationship is required';
// //       }

// //       if (!guest.meal) {
// //         newErrors[`guestMeal${index}`] = 'Meal preference is required';
// //       }
// //     });

// //     setErrors(newErrors);
// //     return Object.keys(newErrors).length === 0;
// //   };

// //   const handleInputChange = (e, guestIndex = null) => {
// //     const { id, value, name } = e.target;

// //     // Handle guest-specific inputs
// //     if (guestIndex !== null) {
// //       const updatedGuests = [...formData.guests];
// //       updatedGuests[guestIndex] = {
// //         ...updatedGuests[guestIndex],
// //         [name]: value
// //       };
// //       setFormData(prev => ({
// //         ...prev,
// //         guests: updatedGuests
// //       }));
// //       return;
// //     }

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
// //         guests: [...prev.guests, { name: '', relationship: '', meal: '' }]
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
// //     // Validate current step
// //     const isStepValid = step === 1
// //       ? validateStepOne()
// //       : validateStepTwo();

// //     if (!isStepValid) return;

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

// //   // Step 1 Render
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
// //           className={`flex items-center border-b ${
// //             errors.fullName
// //               ? 'border-red-400'
// //               : 'border-gray-300 dark:border-neutral-400'
// //           } py-2 transition-colors duration-300 focus-within:border-primary-800 dark:focus-within:border-primary-500`}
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
// //             className="appearance-none bg-transparent border-none w-full text-gray-700 dark:text-neutral-200 py-1 px-2 leading-tight focus:outline-none placeholder-gray-400 dark:placeholder-neutral-500"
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
// //           className={`flex items-center border-b ${
// //             errors.email
// //               ? 'border-red-400'
// //               : 'border-gray-300 dark:border-neutral-400'
// //           } py-2 transition-colors duration-300 focus-within:border-primary-800 dark:focus-within:border-primary-500`}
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
// //             className="appearance-none bg-transparent border-none w-full text-gray-700 dark:text-neutral-200 py-1 px-2 leading-tight focus:outline-none placeholder-gray-400 dark:placeholder-neutral-500"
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
// //                     : 'border-gray-300 dark:border-neutral-400 hover:border-primary-500 dark:hover:border-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20'}`}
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
// //           className={`flex items-center border-b ${
// //             errors.connection
// //               ? 'border-red-400'
// //               : 'border-gray-300 dark:border-neutral-400'
// //           } py-2 transition-colors duration-300 focus-within:border-primary-800 dark:focus-within:border-primary-500`}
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
// //             className="appearance-none bg-transparent border-none w-full text-gray-700 dark:text-neutral-200 py-1 px-2 leading-tight focus:outline-none"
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
// //             className="w-10 h-10 rounded-full border border-gray-300 dark:border-neutral-400 flex items-center justify-center hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-300"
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
// //             className="w-10 h-10 rounded-full border border-gray-300 dark:border-neutral-400 flex items-center justify-center hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-300"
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
// //           className={`flex items-center border-b ${
// //             errors.meal
// //               ? 'border-red-400'
// //               : 'border-gray-300 dark:border-neutral-400'
// //           } py-2 transition-colors duration-300 focus-within:border-primary-800 dark:focus-within:border-primary-500`}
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
// //             className="appearance-none bg-transparent border-none w-full text-gray-700 dark:text-neutral-200 py-1 px-2 leading-tight focus:outline-none"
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
// //           formData.guestCount > 0 ? 'Continue' : 'Submit RSVP'
// //         )}
// //       </motion.button>
// //     </div>
// //   );

// //   // Step 2 Render (Guest Details)
// //   const renderStepTwo = () => (
// //     <div className="space-y-6">
// //       {formData.guests.map((guest, index) => (
// //         <motion.div
// //           key={index}
// //           className="bg-primary-50 dark:bg-primary-900/20 rounded-md p-4 mb-4"
// //           initial={{ opacity: 0, y: 20 }}
// //           animate={{ opacity: 1, y: 0 }}
// //           transition={{ duration: 0.3, delay: index * 0.1 }}
// //         >
// //           <div className="flex justify-between items-center mb-3">
// //             <h3 className="text-primary-800 dark:text-primary-400 font-semibold">Guest {index + 1}</h3>
// //             <div className="w-6 h-6 bg-primary-800 dark:bg-primary-600 text-white rounded-full flex items-center justify-center text-xs">
// //               {index + 1}
// //             </div>
// //           </div>

// //           <div className="space-y-4">
// //             {/* Guest Name */}
// //             <div className={`border-b ${
// //               errors[`guestName${index}`]
// //                 ? 'border-red-400'
// //                 : 'border-gray-300 dark:border-neutral-400'
// //               } py-2 transition-colors duration-300 focus-within:border-primary-800 dark:focus-within:border-primary-500`}
// //             >
// //               <input
// //                 type="text"
// //                 name="name"
// //                 placeholder="Full name"
// //                 value={guest.name}
// //                 onChange={(e) => handleInputChange(e, index)}
// //                 className="appearance-none bg-transparent border-none w-full text-gray-700 dark:text-neutral-200 py-1 px-2 leading-tight focus:outline-none placeholder-gray-400 dark:placeholder-neutral-500"
// //               />
// //               {errors[`guestName${index}`] && (
// //                 <motion.div
// //                   initial={{ opacity: 0, height: 0 }}
// //                   animate={{ opacity: 1, height: 'auto' }}
// //                   className="flex items-center text-red-500 text-xs mt-1"
// //                 >
// //                   <AlertCircle size={12} className="mr-1" />
// //                   <span>{errors[`guestName${index}`]}</span>
// //                 </motion.div>
// //               )}
// //             </div>

// //             {/* Guest Relationship */}
// //             <div className={`border-b ${
// //               errors[`guestRelationship${index}`]
// //                 ? 'border-red-400'
// //                 : 'border-gray-300 dark:border-neutral-400'
// //               } py-2 transition-colors duration-300 focus-within:border-primary-800 dark:focus-within:border-primary-500`}
// //             >
// //               <select
// //                 name="relationship"
// //                 value={guest.relationship}
// //                 onChange={(e) => handleInputChange(e, index)}
// //                 className="appearance-none bg-transparent border-none w-full text-gray-700 dark:text-neutral-200 py-1 px-2 leading-tight focus:outline-none"
// //               >
// //                 <option value="" disabled className="text-gray-500 dark:text-neutral-400">Relationship to you</option>
// //                 <option className="text-gray-700 dark:text-neutral-200">Spouse/Partner</option>
// //                 <option className="text-gray-700 dark:text-neutral-200">Child</option>
// //                 <option className="text-gray-700 dark:text-neutral-200">Parent</option>
// //                 <option className="text-gray-700 dark:text-neutral-200">Family Member</option>
// //                 <option className="text-gray-700 dark:text-neutral-200">Friend</option>
// //                 <option className="text-gray-700 dark:text-neutral-200">Colleague</option>
// //               </select>
// //               {errors[`guestRelationship${index}`] && (
// //                 <motion.div
// //                   initial={{ opacity: 0, height: 0 }}
// //                   animate={{ opacity: 1, height: 'auto' }}
// //                   className="flex items-center text-red-500 text-xs mt-1"
// //                 >
// //                   <AlertCircle size={12} className="mr-1" />
// //                   <span>{errors[`guestRelationship${index}`]}</span>
// //                 </motion.div>
// //               )}
// //             </div>

// //             {/* Guest Meal Preference */}
// //             <div className={`border-b ${
// //               errors[`guestMeal${index}`]
// //                 ? 'border-red-400'
// //                 : 'border-gray-300 dark:border-neutral-400'
// //               } py-2 transition-colors duration-300 focus-within:border-primary-800 dark:focus-within:border-primary-500`}
// //             >
// //               <select
// //                 name="meal"
// //                 value={guest.meal}
// //                 onChange={(e) => handleInputChange(e, index)}
// //                 className="appearance-none bg-transparent border-none w-full text-gray-700 dark:text-neutral-200 py-1 px-2 leading-tight focus:outline-none"
// //               >
// //                 <option value="" disabled className="text-gray-500 dark:text-neutral-400">Meal preference</option>
// //                 <option className="text-gray-700 dark:text-neutral-200">Nigerian (Jollof Rice)</option>
// //                 <option className="text-gray-700 dark:text-neutral-200">Nigerian (Moi Moi)</option>
// //                 <option className="text-gray-700 dark:text-neutral-200">Nigerian (Swallow & Soup)</option>
// //                 <option className="text-gray-700 dark:text-neutral-200">Continental (Grilled Chicken)</option>
// //                 <option className="text-gray-700 dark:text-neutral-200">Continental (Salad)</option>
// //                 <option className="text-gray-700 dark:text-neutral-200">Vegetarian</option>
// //               </select>
// //               {errors[`guestMeal${index}`] && (
// //                 <motion.div
// //                   initial={{ opacity: 0, height: 0 }}
// //                   animate={{ opacity: 1, height: 'auto' }}
// //                   className="flex items-center text-red-500 text-xs mt-1"
// //                 >
// //                   <AlertCircle size={12} className="mr-1" />
// //                   <span>{errors[`guestMeal${index}`]}</span>
// //                 </motion.div>
// //               )}
// //             </div>
// //           </div>
// //         </motion.div>
// //       ))}

// //       <div className="text-center my-4">
// //         <div className="text-sm text-gray-500 dark:text-neutral-400">
// //           Not ready to add guest details now?
// //         </div>
// //         <motion.button
// //           type="button"
// //           className="text-primary-800 dark:text-primary-400 font-medium mt-2 hover:bg-primary-50 dark:hover:bg-primary-900/20 px-2 py-1 rounded-md transition-colors duration-300"
// //           whileHover={{ scale: 1.05 }}
// //           whileTap={{ scale: 0.95 }}
// //         >
// //           Send guests a link to RSVP
// //         </motion.button>
// //       </div>

// //       <div className="flex space-x-2">
// //         <motion.button
// //           type="button"
// //           onClick={() => setStep(1)}
// //           className="flex-1 py-3 border border-primary-800 dark:border-primary-600 text-primary-800 dark:text-primary-400 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-300"
// //           whileHover={{ scale: 1.02 }}
// //           whileTap={{ scale: 0.98 }}
// //         >
// //           Back
// //         </motion.button>
// //         <motion.button
// //           type="button"
// //           onClick={submitRSVP}
// //           className={`flex-1 py-3 bg-primary-800 hover:bg-primary-900 dark:bg-primary-600 dark:hover:bg-primary-500 text-white rounded-md transition-colors duration-300 ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
// //           disabled={isSubmitting}
// //           whileHover={!isSubmitting ? { scale: 1.02 } : {}}
// //           whileTap={!isSubmitting ? { scale: 0.98 } : {}}
// //         >
// //           {isSubmitting ? (
// //             <svg className="animate-spin h-5 w-5 text-white mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
// //               <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
// //               <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
// //             </svg>
// //           ) : (
// //             'Complete RSVP'
// //           )}
// //         </motion.button>
// //       </div>
// //     </div>
// //   );

// //   // Success Step Render
// //   const renderStepThree = () => (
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
// //       className="bg-white dark:bg-neutral-900 rounded-xl shadow-lg overflow-hidden relative"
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

// //       <div className="bg-primary-600 text-white text-center py-5">
// //         {renderProgressDots()}
// //         <h1 className="text-2xl font-semibold">Deborah & Damilare</h1>
// //         <p className="text-sm opacity-90">April 26, 2025</p>
// //       </div>

// //       <div className="p-6">
// //         <div className="bg-primary-600 text-white text-center py-5 -mx-6 -mt-6 mb-6">
// //           <h2 className="text-xl font-semibold">Please RSVP</h2>
// //           <p className="text-sm opacity-90">Kindly respond by March 26, 2025</p>
// //         </div>

// //         {step === 1 && renderStepOne()}
// //         {step === 2 && renderStepTwo()}
// //         {step === 3 && renderStepThree()}
// //       </div>
// //     </motion.div>
// //   );
// // };

// // export default RSVPForm;

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  X,
  CheckCircle2,
  AlertCircle,
  Mail,
  User,
  Users,
  Utensils,
  Heart,
} from "lucide-react";

export const RSVPForm = ({ onClose }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    attendance: "Yes",
    connection: "",
    guestCount: 0,
    meal: "",
    guests: [],
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState(null);

  // Reset errors when form data changes
  useEffect(() => {
    setErrors({});
  }, [formData]);

  // Validation for step 1
  const validateStepOne = () => {
    const newErrors = {};

    // Validate full name
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Full name must be at least 2 characters";
    }

    // Validate email
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Validate connection
    if (!formData.connection) {
      newErrors.connection = "Please select how you know the couple";
    }

    // Validate meal preference
    if (!formData.meal) {
      newErrors.meal = "Please select a meal preference";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Validation for step 2 (guest details)
  const validateStepTwo = () => {
    const newErrors = {};

    formData.guests.forEach((guest, index) => {
      if (!guest.name.trim()) {
        newErrors[`guestName${index}`] = "Guest name is required";
      }

      if (!guest.relationship) {
        newErrors[`guestRelationship${index}`] = "Relationship is required";
      }

      if (!guest.meal) {
        newErrors[`guestMeal${index}`] = "Meal preference is required";
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e, guestIndex = null) => {
    const { id, value, name } = e.target;

    // Handle guest-specific inputs
    if (guestIndex !== null) {
      const updatedGuests = [...formData.guests];
      updatedGuests[guestIndex] = {
        ...updatedGuests[guestIndex],
        [name]: value,
      };
      setFormData((prev) => ({
        ...prev,
        guests: updatedGuests,
      }));
      return;
    }

    // Handle main form inputs
    setFormData((prev) => ({
      ...prev,
      [id || name]: value,
    }));

    // Clear error for this field if any
    if (errors[id || name]) {
      setErrors((prev) => ({
        ...prev,
        [id || name]: null,
      }));
    }
  };

  const incrementGuests = () => {
    if (formData.guestCount < 5) {
      // Limit to 5 guests
      setFormData((prev) => ({
        ...prev,
        guestCount: prev.guestCount + 1,
        guests: [...prev.guests, { name: "", relationship: "", meal: "" }],
      }));
    }
  };

  const decrementGuests = () => {
    if (formData.guestCount > 0) {
      setFormData((prev) => ({
        ...prev,
        guestCount: prev.guestCount - 1,
        guests: prev.guests.slice(0, -1),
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
    // Validate current step
    const isStepValid = step === 1 ? validateStepOne() : validateStepTwo();

    if (!isStepValid) return;

    // Prevent multiple submissions
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmissionStatus(null);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // In a real app, replace with actual API submission
      console.log("RSVP Submitted:", formData);

      // Move to success step
      setStep(3);
      setSubmissionStatus("success");
    } catch (error) {
      console.error("RSVP Submission Error:", error);
      setSubmissionStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Render progress dots
  const renderProgressDots = () => (
    <div className="flex justify-center space-x-2 mb-5">
      {[1, 2, 3].map((dot) => (
        <motion.div
          key={dot}
          className={`w-2 h-2 rounded-full ${
            step === dot
              ? "bg-white"
              : "bg-primary-100/30 dark:bg-primary-700/30"
          }`}
          initial={false}
          animate={step === dot ? { scale: 1.2 } : { scale: 1 }}
          transition={{ duration: 0.3 }}
        />
      ))}
    </div>
  );

  // Step 1 Render
  const renderStepOne = () => (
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
          className={`flex items-center border-b ${
            errors.fullName
              ? "border-red-400"
              : "border-gray-300 dark:border-neutral-400"
          } py-2 transition-colors duration-300 focus-within:border-primary-800 dark:focus-within:border-primary-500`}
        >
          <User
            size={18}
            className={`${
              errors.fullName
                ? "text-red-400"
                : "text-gray-400 dark:text-neutral-500"
            } mr-2`}
          />
          <input
            type="text"
            id="fullName"
            value={formData.fullName}
            onChange={handleInputChange}
            placeholder="Enter your full name"
            className="appearance-none bg-transparent border-none w-full text-gray-700 dark:text-neutral-200 py-1 px-2 leading-tight focus:outline-none placeholder-gray-400 dark:placeholder-neutral-500"
          />
        </div>
        {errors.fullName && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="flex items-center text-red-500 text-xs mt-1"
          >
            <AlertCircle size={12} className="mr-1" />
            <span>{errors.fullName}</span>
          </motion.div>
        )}
      </div>

      {/* Email Input */}
      <div>
        <label
          htmlFor="email"
          className="block mb-2 text-sm font-medium text-gray-700 dark:text-neutral-200"
        >
          Email Address
        </label>
        <div className="text-sm text-gray-500 dark:text-neutral-400 mb-1">
          For confirmation and updates
        </div>
        <div
          className={`flex items-center border-b ${
            errors.email
              ? "border-red-400"
              : "border-gray-300 dark:border-neutral-400"
          } py-2 transition-colors duration-300 focus-within:border-primary-800 dark:focus-within:border-primary-500`}
        >
          <Mail
            size={18}
            className={`${
              errors.email
                ? "text-red-400"
                : "text-gray-400 dark:text-neutral-500"
            } mr-2`}
          />
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Enter your email"
            className="appearance-none bg-transparent border-none w-full text-gray-700 dark:text-neutral-200 py-1 px-2 leading-tight focus:outline-none placeholder-gray-400 dark:placeholder-neutral-500"
          />
        </div>
        {errors.email && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="flex items-center text-red-500 text-xs mt-1"
          >
            <AlertCircle size={12} className="mr-1" />
            <span>{errors.email}</span>
          </motion.div>
        )}
      </div>

      {/* Attendance Toggle */}
      <div>
        <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-neutral-200">
          Will you attend our celebration?
        </label>
        <div className="flex space-x-2">
          {["Yes", "Maybe", "No"].map((option) => (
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
                  ${
                    formData.attendance === option
                      ? "bg-primary-600 text-white border-primary-800 dark:border-primary-600"
                      : "border-gray-300 dark:border-neutral-400 hover:border-primary-500 dark:hover:border-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20"
                  }`}
              >
                {option}
              </span>
            </motion.label>
          ))}
        </div>
      </div>

      {/* Connection Dropdown */}
      <div>
        <label
          htmlFor="connection"
          className="block mb-2 text-sm font-medium text-gray-700 dark:text-neutral-200"
        >
          Your Connection
        </label>
        <div
          className={`flex items-center border-b ${
            errors.connection
              ? "border-red-400"
              : "border-gray-300 dark:border-neutral-400"
          } py-2 transition-colors duration-300 focus-within:border-primary-800 dark:focus-within:border-primary-500`}
        >
          <Heart
            size={18}
            className={`${
              errors.connection
                ? "text-red-400"
                : "text-gray-400 dark:text-neutral-500"
            } mr-2`}
          />
          <select
            id="connection"
            value={formData.connection}
            onChange={handleInputChange}
            className="appearance-none bg-transparent border-none w-full text-gray-700 dark:text-neutral-200 py-1 px-2 leading-tight focus:outline-none"
          >
            <option
              value=""
              disabled
              className="text-gray-500 dark:text-neutral-400"
            >
              How do you know the couple?
            </option>
            <option
              value="bride-family"
              className="text-gray-700 dark:text-neutral-200"
            >
              Bride's Family
            </option>
            <option
              value="bride-friend"
              className="text-gray-700 dark:text-neutral-200"
            >
              Bride's Friend
            </option>
            <option
              value="groom-family"
              className="text-gray-700 dark:text-neutral-200"
            >
              Groom's Family
            </option>
            <option
              value="groom-friend"
              className="text-gray-700 dark:text-neutral-200"
            >
              Groom's Friend
            </option>
            <option
              value="colleague"
              className="text-gray-700 dark:text-neutral-200"
            >
              Colleague
            </option>
            <option
              value="other"
              className="text-gray-700 dark:text-neutral-200"
            >
              Other
            </option>
          </select>
        </div>
        {errors.connection && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="flex items-center text-red-500 text-xs mt-1"
          >
            <AlertCircle size={12} className="mr-1" />
            <span>{errors.connection}</span>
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
            className="w-10 h-10 rounded-full border border-gray-300 dark:border-neutral-400 flex items-center justify-center hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-300"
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
            className="w-10 h-10 rounded-full border border-gray-300 dark:border-neutral-400 flex items-center justify-center hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-300"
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
              You're bringing <strong>{formData.guestCount}</strong> guests with
              you
            </div>
            <div className="text-sm text-gray-500 dark:text-neutral-400 mt-1">
              Maximum of 5 guests allowed
            </div>
          </motion.div>
        )}
      </div>

      {/* Meal Preference */}
      <div>
        <label
          htmlFor="meal"
          className="block mb-2 text-sm font-medium text-gray-700 dark:text-neutral-200"
        >
          Meal Preference
        </label>
        <div
          className={`flex items-center border-b ${
            errors.meal
              ? "border-red-400"
              : "border-gray-300 dark:border-neutral-400"
          } py-2 transition-colors duration-300 focus-within:border-primary-800 dark:focus-within:border-primary-500`}
        >
          <Utensils
            size={18}
            className={`${
              errors.meal
                ? "text-red-400"
                : "text-gray-400 dark:text-neutral-500"
            } mr-2`}
          />
          <select
            id="meal"
            value={formData.meal}
            onChange={handleInputChange}
            className="appearance-none bg-transparent border-none w-full text-gray-700 dark:text-neutral-200 py-1 px-2 leading-tight focus:outline-none"
          >
            <option
              value=""
              disabled
              className="text-gray-500 dark:text-neutral-400"
            >
              Select your meal preference
            </option>
            <option
              value="jollof"
              className="text-gray-700 dark:text-neutral-200"
            >
              Nigerian (Jollof Rice)
            </option>
            <option
              value="moi-moi"
              className="text-gray-700 dark:text-neutral-200"
            >
              Nigerian (Moi Moi)
            </option>
            <option
              value="swallow"
              className="text-gray-700 dark:text-neutral-200"
            >
              Nigerian (Swallow & Soup)
            </option>
            <option
              value="chicken"
              className="text-gray-700 dark:text-neutral-200"
            >
              Continental (Grilled Chicken)
            </option>
            <option
              value="salad"
              className="text-gray-700 dark:text-neutral-200"
            >
              Continental (Salad)
            </option>
            <option
              value="vegetarian"
              className="text-gray-700 dark:text-neutral-200"
            >
              Vegetarian
            </option>
          </select>
        </div>
        {errors.meal && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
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
        className={`w-full py-3 bg-primary-600 hover:bg-primary-800 dark:bg-primary-600 dark:hover:bg-primary-500 text-white rounded-md transition-colors duration-300 ${
          isSubmitting ? "opacity-75 cursor-not-allowed" : ""
        }`}
        disabled={isSubmitting}
        whileHover={!isSubmitting ? { scale: 1.02 } : {}}
        whileTap={!isSubmitting ? { scale: 0.98 } : {}}
      >
        {isSubmitting ? (
          <svg
            className="animate-spin h-5 w-5 text-white mx-auto"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
        ) : formData.guestCount > 0 ? (
          "Continue"
        ) : (
          "Submit RSVP"
        )}
      </motion.button>
    </div>
  );

  // Step 2 Render (Guest Details)
  const renderStepTwo = () => (
    <div className="space-y-6">
      {formData.guests.map((guest, index) => (
        <motion.div
          key={index}
          className="bg-primary-50 dark:bg-primary-900/20 rounded-md p-4 mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
        >
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-primary-800 dark:text-primary-400 font-semibold">
              Guest {index + 1}
            </h3>
            <div className="w-6 h-6 bg-primary-800 dark:bg-primary-600 text-white rounded-full flex items-center justify-center text-xs">
              {index + 1}
            </div>
          </div>

          <div className="space-y-4">
            {/* Guest Name */}
            <div
              className={`border-b ${
                errors[`guestName${index}`]
                  ? "border-red-400"
                  : "border-gray-300 dark:border-neutral-400"
              } py-2 transition-colors duration-300 focus-within:border-primary-800 dark:focus-within:border-primary-500`}
            >
              <input
                type="text"
                name="name"
                placeholder="Full name"
                value={guest.name}
                onChange={(e) => handleInputChange(e, index)}
                className="appearance-none bg-transparent border-none w-full text-gray-700 dark:text-neutral-200 py-1 px-2 leading-tight focus:outline-none placeholder-gray-400 dark:placeholder-neutral-500"
              />
              {errors[`guestName${index}`] && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="flex items-center text-red-500 text-xs mt-1"
                >
                  <AlertCircle size={12} className="mr-1" />
                  <span>{errors[`guestName${index}`]}</span>
                </motion.div>
              )}
            </div>

            {/* Guest Relationship */}
            <div
              className={`border-b ${
                errors[`guestRelationship${index}`]
                  ? "border-red-400"
                  : "border-gray-300 dark:border-neutral-400"
              } py-2 transition-colors duration-300 focus-within:border-primary-800 dark:focus-within:border-primary-500`}
            >
              <select
                name="relationship"
                value={guest.relationship}
                onChange={(e) => handleInputChange(e, index)}
                className="appearance-none bg-transparent border-none w-full text-gray-700 dark:text-neutral-200 py-1 px-2 leading-tight focus:outline-none"
              >
                <option
                  value=""
                  disabled
                  className="text-gray-500 dark:text-neutral-400"
                >
                  Relationship to you
                </option>
                <option className="text-gray-700 dark:text-neutral-200">
                  Spouse/Partner
                </option>
                <option className="text-gray-700 dark:text-neutral-200">
                  Child
                </option>
                <option className="text-gray-700 dark:text-neutral-200">
                  Parent
                </option>
                <option className="text-gray-700 dark:text-neutral-200">
                  Family Member
                </option>
                <option className="text-gray-700 dark:text-neutral-200">
                  Friend
                </option>
                <option className="text-gray-700 dark:text-neutral-200">
                  Colleague
                </option>
              </select>
              {errors[`guestRelationship${index}`] && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="flex items-center text-red-500 text-xs mt-1"
                >
                  <AlertCircle size={12} className="mr-1" />
                  <span>{errors[`guestRelationship${index}`]}</span>
                </motion.div>
              )}
            </div>

            {/* Guest Meal Preference */}
            <div
              className={`border-b ${
                errors[`guestMeal${index}`]
                  ? "border-red-400"
                  : "border-gray-300 dark:border-neutral-400"
              } py-2 transition-colors duration-300 focus-within:border-primary-800 dark:focus-within:border-primary-500`}
            >
              <select
                name="meal"
                value={guest.meal}
                onChange={(e) => handleInputChange(e, index)}
                className="appearance-none bg-transparent border-none w-full text-gray-700 dark:text-neutral-200 py-1 px-2 leading-tight focus:outline-none"
              >
                <option
                  value=""
                  disabled
                  className="text-gray-500 dark:text-neutral-400"
                >
                  Meal preference
                </option>
                <option className="text-gray-700 dark:text-neutral-200">
                  Nigerian (Jollof Rice)
                </option>
                <option className="text-gray-700 dark:text-neutral-200">
                  Nigerian (Moi Moi)
                </option>
                <option className="text-gray-700 dark:text-neutral-200">
                  Nigerian (Swallow & Soup)
                </option>
                <option className="text-gray-700 dark:text-neutral-200">
                  Continental (Grilled Chicken)
                </option>
                <option className="text-gray-700 dark:text-neutral-200">
                  Continental (Salad)
                </option>
                <option className="text-gray-700 dark:text-neutral-200">
                  Vegetarian
                </option>
              </select>
              {errors[`guestMeal${index}`] && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="flex items-center text-red-500 text-xs mt-1"
                >
                  <AlertCircle size={12} className="mr-1" />
                  <span>{errors[`guestMeal${index}`]}</span>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      ))}

      <div className="text-center my-4">
        <div className="text-sm text-gray-500 dark:text-neutral-400">
          Not ready to add guest details now?
        </div>
        <motion.button
          type="button"
          className="text-primary-800 dark:text-primary-400 font-medium mt-2 hover:bg-primary-50 dark:hover:bg-primary-900/20 px-2 py-1 rounded-md transition-colors duration-300"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Send guests a link to RSVP
        </motion.button>
      </div>

      <div className="flex space-x-2">
        <motion.button
          type="button"
          onClick={() => setStep(1)}
          className="flex-1 py-3 border border-primary-800 dark:border-primary-600 text-primary-800 dark:text-primary-400 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-300"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Back
        </motion.button>
        <motion.button
          type="button"
          onClick={submitRSVP}
          className={`flex-1 py-3 bg-primary-800 hover:bg-primary-900 dark:bg-primary-600 dark:hover:bg-primary-500 text-white rounded-md transition-colors duration-300 ${
            isSubmitting ? "opacity-75 cursor-not-allowed" : ""
          }`}
          disabled={isSubmitting}
          whileHover={!isSubmitting ? { scale: 1.02 } : {}}
          whileTap={!isSubmitting ? { scale: 0.98 } : {}}
        >
          {isSubmitting ? (
            <svg
              className="animate-spin h-5 w-5 text-white mx-auto"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
          ) : (
            "Complete RSVP"
          )}
        </motion.button>
      </div>
    </div>
  );

  // Success Step Render
  const renderStepThree = () => (
    <motion.div
      id="success"
      className="text-center"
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
        <CheckCircle2 size={40} />
      </motion.div>

      <h2 className="text-2xl font-semibold mb-3 text-gray-800 dark:text-neutral-100">
        Thank You!
      </h2>
      <p className="text-gray-600 dark:text-neutral-300 mb-2">
        Your RSVP has been confirmed.
      </p>
      <p className="text-sm text-gray-500 dark:text-neutral-400 mb-6">
        We're excited to celebrate with you!
      </p>

      <div className="bg-gray-50 dark:bg-neutral-800 rounded-md p-4 mb-6">
        <div className="flex justify-between py-2 border-b border-gray-200 dark:border-neutral-700">
          <span className="font-medium text-gray-700 dark:text-neutral-300">
            Name:
          </span>
          <span className="text-gray-800 dark:text-neutral-200">
            {formData.fullName}
          </span>
        </div>
        <div className="flex justify-between py-2 border-b border-gray-200 dark:border-neutral-700">
          <span className="font-medium text-gray-700 dark:text-neutral-300">
            Status:
          </span>
          <span className="text-green-500">{formData.attendance}</span>
        </div>
        <div className="flex justify-between py-2 border-b border-gray-200 dark:border-neutral-700">
          <span className="font-medium text-gray-700 dark:text-neutral-300">
            Guests:
          </span>
          <span className="text-gray-800 dark:text-neutral-200">
            {formData.guestCount} additional guests
          </span>
        </div>
        <div className="flex justify-between py-2">
          <span className="font-medium text-gray-700 dark:text-neutral-300">
            Meal Choice:
          </span>
          <span className="text-gray-800 dark:text-neutral-200">
            {formData.meal}
          </span>
        </div>
      </div>

      <motion.button
        type="button"
        className="w-full py-3 bg-primary-800 hover:bg-primary-900 dark:bg-primary-600 dark:hover:bg-primary-500 text-white rounded-md transition-colors duration-300 mb-4"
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
    </motion.div>
  );

  return (
    <motion.div
      className="bg-white dark:bg-neutral-900 rounded-xl shadow-lg overflow-hidden relative"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Close button */}
      <motion.button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 text-gray-600 dark:text-neutral-400 hover:text-primary-800 dark:hover:text-primary-400 transition-colors duration-300"
        aria-label="Close RSVP Form"
        whileHover={{ scale: 1.1, rotate: 90 }}
        whileTap={{ scale: 0.9 }}
      >
        <X size={24} />
      </motion.button>

      {/* <div className="bg-primary-600 text-white text-center py-5">
        {renderProgressDots()}
        <h1 className="text-2xl font-semibold">Deborah & Damilare</h1>
        <p className="text-sm opacity-90">April 26, 2025</p>
      </div> */}
      <div className="relative w-full h-64 bg-gray-800">
        <img
          src="/assets/blake-carpenter-ujEVPnfBDTY-unsplash.jpg"
          alt="Couple"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
        {renderProgressDots()}
          <h1 className="text-4xl font-serif mb-1">Deborah &</h1>
          <h1 className="text-4xl font-serif">Damilare</h1>
          <p className="mt-4 tracking-widest">APRIL 26, 2025</p>
          <p className="text-sm opacity-90">Kindly respond by March 26, 2025</p>
        </div>
      </div>

      <div className="p-6">
        {/* <div className="bg-primary-600 text-white text-center py-5 -mx-6 -mt-6 mb-6">
          <h2 className="text-xl font-semibold">Please RSVP</h2>
        </div> */}

        {step === 1 && renderStepOne()}
        {step === 2 && renderStepTwo()}
        {step === 3 && renderStepThree()}
      </div>
    </motion.div>
  );
};

export default RSVPForm;
