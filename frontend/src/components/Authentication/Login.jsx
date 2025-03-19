// // // // // import React, { useState } from 'react';
// // // // // import { motion } from 'framer-motion';
// // // // // import { ArrowRight, Mail, Lock, AlertCircle, Eye, EyeOff } from 'lucide-react';

// // // // // const Login = ({ onToggleForm, onForgotPassword, showToast }) => {
// // // // //   const [email, setEmail] = useState('');
// // // // //   const [password, setPassword] = useState('');
// // // // //   const [errors, setErrors] = useState({});
// // // // //   const [isSubmitting, setIsSubmitting] = useState(false);
// // // // //   const [showPassword, setShowPassword] = useState(false);

// // // // //   const validate = () => {
// // // // //     const newErrors = {};

// // // // //     if (!email) {
// // // // //       newErrors.email = 'Email is required';
// // // // //     } else if (!/\S+@\S+\.\S+/.test(email)) {
// // // // //       newErrors.email = 'Email address is invalid';
// // // // //     }

// // // // //     if (!password) {
// // // // //       newErrors.password = 'Password is required';
// // // // //     } else if (password.length < 6) {
// // // // //       newErrors.password = 'Password must be at least 6 characters';
// // // // //     }

// // // // //     setErrors(newErrors);
// // // // //     return Object.keys(newErrors).length === 0;
// // // // //   };

// // // // //   const handleSubmit = async (e) => {
// // // // //     e.preventDefault();

// // // // //     if (!validate()) return;

// // // // //     setIsSubmitting(true);

// // // // //     try {
// // // // //       // Simulate API call
// // // // //       await new Promise(resolve => setTimeout(resolve, 1500));

// // // // //       showToast('Successfully logged in', 'success');

// // // // //       // Reset form
// // // // //       setEmail('');
// // // // //       setPassword('');
// // // // //     } catch (error) {
// // // // //       showToast('Failed to login. Please try again.', 'error');
// // // // //     } finally {
// // // // //       setIsSubmitting(false);
// // // // //     }
// // // // //   };

// // // // //   return (
// // // // //     <motion.div
// // // // //       initial={{ opacity: 0, rotateY: -10 }}
// // // // //       animate={{ opacity: 1, rotateY: 0 }}
// // // // //       exit={{ opacity: 0, rotateY: 10 }}
// // // // //       transition={{ duration: 0.4, ease: 'easeOut' }}
// // // // //       className="w-full"
// // // // //     >
// // // // //       <form onSubmit={handleSubmit} className="space-y-6">
// // // // //         <div>
// // // // //           <div className={`flex items-center border-b ${errors.email ? 'border-red-400' : 'border-gray-300'} py-2 transition-colors duration-300 focus-within:border-gray-800`}>
// // // // //             <Mail size={18} className={`${errors.email ? 'text-red-400' : 'text-gray-400'} mr-2`} />
// // // // //             <input
// // // // //               type="email"
// // // // //               placeholder="Email"
// // // // //               value={email}
// // // // //               onChange={(e) => {
// // // // //                 setEmail(e.target.value);
// // // // //                 if (errors.email) {
// // // // //                   setErrors({...errors, email: null});
// // // // //                 }
// // // // //               }}
// // // // //               className="appearance-none bg-transparent border-none w-full text-gray-700 mr-3 py-1 px-2 leading-tight focus:outline-none"
// // // // //             />
// // // // //           </div>
// // // // //           {errors.email && (
// // // // //             <motion.div
// // // // //               initial={{ opacity: 0, height: 0 }}
// // // // //               animate={{ opacity: 1, height: 'auto' }}
// // // // //               className="flex items-center text-red-500 text-xs mt-1"
// // // // //             >
// // // // //               <AlertCircle size={12} className="mr-1" />
// // // // //               <span>{errors.email}</span>
// // // // //             </motion.div>
// // // // //           )}
// // // // //         </div>

// // // // //         <div>
// // // // //           <div className={`flex items-center border-b ${errors.password ? 'border-red-400' : 'border-gray-300'} py-2 transition-colors duration-300 focus-within:border-gray-800`}>
// // // // //             <Lock size={18} className={`${errors.password ? 'text-red-400' : 'text-gray-400'} mr-2`} />
// // // // //             <input
// // // // //               type={showPassword ? "text" : "password"}
// // // // //               placeholder="Password"
// // // // //               value={password}
// // // // //               onChange={(e) => {
// // // // //                 setPassword(e.target.value);
// // // // //                 if (errors.password) {
// // // // //                   setErrors({...errors, password: null});
// // // // //                 }
// // // // //               }}
// // // // //               className="appearance-none bg-transparent border-none w-full text-gray-700 mr-3 py-1 px-2 leading-tight focus:outline-none"
// // // // //             />
// // // // //             <button
// // // // //               type="button"
// // // // //               onClick={() => setShowPassword(!showPassword)}
// // // // //               className="text-gray-400 hover:text-gray-600 focus:outline-none transition-colors duration-200"
// // // // //             >
// // // // //               {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
// // // // //             </button>
// // // // //           </div>
// // // // //           {errors.password && (
// // // // //             <motion.div
// // // // //               initial={{ opacity: 0, height: 0 }}
// // // // //               animate={{ opacity: 1, height: 'auto' }}
// // // // //               className="flex items-center text-red-500 text-xs mt-1"
// // // // //             >
// // // // //               <AlertCircle size={12} className="mr-1" />
// // // // //               <span>{errors.password}</span>
// // // // //             </motion.div>
// // // // //           )}
// // // // //         </div>

// // // // //         <div className="flex items-center justify-between">
// // // // //           <motion.button
// // // // //             type="submit"
// // // // //             className={`flex items-center justify-center text-white bg-gray-800 px-6 py-2 rounded-md hover:bg-gray-900 transition-colors ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
// // // // //             disabled={isSubmitting}
// // // // //             whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
// // // // //             whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
// // // // //           >
// // // // //             {isSubmitting ? (
// // // // //               <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
// // // // //                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
// // // // //                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
// // // // //               </svg>
// // // // //             ) : (
// // // // //               <>
// // // // //                 <span>Login</span>
// // // // //                 <ArrowRight size={16} className="ml-2" />
// // // // //               </>
// // // // //             )}
// // // // //           </motion.button>

// // // // //           <motion.button
// // // // //             type="button"
// // // // //             className="text-sm text-gray-500 hover:text-gray-700"
// // // // //             onClick={onToggleForm}
// // // // //             whileHover={{ scale: 1.05 }}
// // // // //             whileTap={{ scale: 0.95 }}
// // // // //           >
// // // // //             Need an account?
// // // // //           </motion.button>
// // // // //         </div>
// // // // //       </form>

// // // // //       <div className="mt-8 text-center">
// // // // //         <motion.button
// // // // //           className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
// // // // //           onClick={onForgotPassword}
// // // // //           whileHover={{ scale: 1.05 }}
// // // // //           whileTap={{ scale: 0.95 }}
// // // // //         >
// // // // //           Forgot password?
// // // // //         </motion.button>
// // // // //       </div>

// // // // //       <div className="mt-8 pt-6 border-t border-gray-200">
// // // // //         <div className="text-sm text-gray-400 text-center mb-4">
// // // // //           Or continue with
// // // // //         </div>
// // // // //         <div className="flex justify-center space-x-4">
// // // // //           <motion.button
// // // // //             className="flex items-center justify-center h-10 w-10 rounded-md border border-gray-200 hover:border-gray-300 transition-colors"
// // // // //             whileHover={{ scale: 1.05 }}
// // // // //             whileTap={{ scale: 0.95 }}
// // // // //           >
// // // // //             <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-gray-500">
// // // // //               <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/>
// // // // //             </svg>
// // // // //           </motion.button>
// // // // //           <motion.button
// // // // //             className="flex items-center justify-center h-10 w-10 rounded-md border border-gray-200 hover:border-gray-300 transition-colors"
// // // // //             whileHover={{ scale: 1.05 }}
// // // // //             whileTap={{ scale: 0.95 }}
// // // // //           >
// // // // //             <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-gray-500">
// // // // //               <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"/>
// // // // //             </svg>
// // // // //           </motion.button>
// // // // //           <motion.button
// // // // //             className="flex items-center justify-center h-10 w-10 rounded-md border border-gray-200 hover:border-gray-300 transition-colors"
// // // // //             whileHover={{ scale: 1.05 }}
// // // // //             whileTap={{ scale: 0.95 }}
// // // // //           >
// // // // //             <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-gray-500">
// // // // //               <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 8.42 7.31c1.33.07 2.25.88 3.03.89.73-.22 2.83-1.14 4.06-.6 3.47 1.34 3.2 7.96-.46 12.68zM12.9 4.21c.8-.96 1.31-2.29 1.17-3.67-1.09.12-2.37.85-3.09 1.8-.67.76-1.27 2.1-1.05 3.32 1.19.03 2.4-.69 2.97-1.45z"/>
// // // // //             </svg>
// // // // //           </motion.button>
// // // // //         </div>
// // // // //       </div>
// // // // //     </motion.div>
// // // // //   );
// // // // // };

// // // // // export default Login;
// // // // import React, { useState } from 'react';
// // // // import { motion } from 'framer-motion';
// // // // import { ArrowRight, Mail, Lock, AlertCircle, Eye, EyeOff } from 'lucide-react';

// // // // const Login = ({ onToggleForm, onForgotPassword, showToast }) => {
// // // //   const [email, setEmail] = useState('');
// // // //   const [password, setPassword] = useState('');
// // // //   const [errors, setErrors] = useState({});
// // // //   const [isSubmitting, setIsSubmitting] = useState(false);
// // // //   const [showPassword, setShowPassword] = useState(false);

// // // //   const validate = () => {
// // // //     const newErrors = {};

// // // //     if (!email) {
// // // //       newErrors.email = 'Email is required';
// // // //     } else if (!/\S+@\S+\.\S+/.test(email)) {
// // // //       newErrors.email = 'Email address is invalid';
// // // //     }

// // // //     if (!password) {
// // // //       newErrors.password = 'Password is required';
// // // //     } else if (password.length < 6) {
// // // //       newErrors.password = 'Password must be at least 6 characters';
// // // //     }

// // // //     setErrors(newErrors);
// // // //     return Object.keys(newErrors).length === 0;
// // // //   };

// // // //   const handleSubmit = async (e) => {
// // // //     e.preventDefault();

// // // //     if (!validate()) return;

// // // //     setIsSubmitting(true);

// // // //     try {
// // // //       // Simulate API call
// // // //       await new Promise(resolve => setTimeout(resolve, 1500));

// // // //       showToast('Successfully logged in', 'success');

// // // //       // Reset form
// // // //       setEmail('');
// // // //       setPassword('');
// // // //     } catch (error) {
// // // //       showToast('Failed to login. Please try again.', 'error');
// // // //     } finally {
// // // //       setIsSubmitting(false);
// // // //     }
// // // //   };

// // // //   return (
// // // //     <motion.div
// // // //       initial={{ opacity: 0, rotateY: -10 }}
// // // //       animate={{ opacity: 1, rotateY: 0 }}
// // // //       exit={{ opacity: 0, rotateY: 10 }}
// // // //       transition={{ duration: 0.4, ease: 'easeOut' }}
// // // //       className="w-full"
// // // //     >
// // // //       <form onSubmit={handleSubmit} className="space-y-6">
// // // //         <div>
// // // //           <div className={`flex items-center border-b ${errors.email ? 'border-red-400' : 'border-gray-300 dark:border-neutral-500'} py-2 transition-colors duration-300 focus-within:border-gray-800 dark:focus-within:border-primary-400`}>
// // // //             <Mail size={18} className={`${errors.email ? 'text-red-400' : 'text-gray-400 dark:text-neutral-400'} mr-2`} />
// // // //             <input
// // // //               type="email"
// // // //               placeholder="Email"
// // // //               value={email}
// // // //               onChange={(e) => {
// // // //                 setEmail(e.target.value);
// // // //                 if (errors.email) {
// // // //                   setErrors({...errors, email: null});
// // // //                 }
// // // //               }}
// // // //               className="appearance-none bg-transparent border-none w-full text-gray-700 dark:text-neutral-200 mr-3 py-1 px-2 leading-tight focus:outline-none placeholder-gray-400 dark:placeholder-neutral-500"
// // // //             />
// // // //           </div>
// // // //           {errors.email && (
// // // //             <motion.div
// // // //               initial={{ opacity: 0, height: 0 }}
// // // //               animate={{ opacity: 1, height: 'auto' }}
// // // //               className="flex items-center text-red-500 text-xs mt-1"
// // // //             >
// // // //               <AlertCircle size={12} className="mr-1" />
// // // //               <span>{errors.email}</span>
// // // //             </motion.div>
// // // //           )}
// // // //         </div>

// // // //         <div>
// // // //           <div className={`flex items-center border-b ${errors.password ? 'border-red-400' : 'border-gray-300 dark:border-neutral-500'} py-2 transition-colors duration-300 focus-within:border-gray-800 dark:focus-within:border-primary-400`}>
// // // //             <Lock size={18} className={`${errors.password ? 'text-red-400' : 'text-gray-400 dark:text-neutral-400'} mr-2`} />
// // // //             <input
// // // //               type={showPassword ? "text" : "password"}
// // // //               placeholder="Password"
// // // //               value={password}
// // // //               onChange={(e) => {
// // // //                 setPassword(e.target.value);
// // // //                 if (errors.password) {
// // // //                   setErrors({...errors, password: null});
// // // //                 }
// // // //               }}
// // // //               className="appearance-none bg-transparent border-none w-full text-gray-700 dark:text-neutral-200 mr-3 py-1 px-2 leading-tight focus:outline-none placeholder-gray-400 dark:placeholder-neutral-500"
// // // //             />
// // // //             <button
// // // //               type="button"
// // // //               onClick={() => setShowPassword(!showPassword)}
// // // //               className="text-gray-400 dark:text-neutral-400 hover:text-gray-600 dark:hover:text-neutral-200 focus:outline-none transition-colors duration-200"
// // // //             >
// // // //               {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
// // // //             </button>
// // // //           </div>
// // // //           {errors.password && (
// // // //             <motion.div
// // // //               initial={{ opacity: 0, height: 0 }}
// // // //               animate={{ opacity: 1, height: 'auto' }}
// // // //               className="flex items-center text-red-500 text-xs mt-1"
// // // //             >
// // // //               <AlertCircle size={12} className="mr-1" />
// // // //               <span>{errors.password}</span>
// // // //             </motion.div>
// // // //           )}
// // // //         </div>

// // // //         <div className="flex items-center justify-between">
// // // //           <motion.button
// // // //             type="submit"
// // // //             className={`flex items-center justify-center text-white bg-primary-600 dark:bg-primary-500 px-6 py-2 rounded-md hover:bg-primary-700 dark:hover:bg-primary-400 transition-colors ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
// // // //             disabled={isSubmitting}
// // // //             whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
// // // //             whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
// // // //           >
// // // //             {isSubmitting ? (
// // // //               <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
// // // //                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
// // // //                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
// // // //               </svg>
// // // //             ) : (
// // // //               <>
// // // //                 <span>Login</span>
// // // //                 <ArrowRight size={16} className="ml-2" />
// // // //               </>
// // // //             )}
// // // //           </motion.button>

// // // //           <motion.button
// // // //             type="button"
// // // //             className="text-sm text-gray-500 dark:text-neutral-400 hover:text-gray-700 dark:hover:text-neutral-200"
// // // //             onClick={onToggleForm}
// // // //             whileHover={{ scale: 1.05 }}
// // // //             whileTap={{ scale: 0.95 }}
// // // //           >
// // // //             Need an account?
// // // //           </motion.button>
// // // //         </div>
// // // //       </form>

// // // //       <div className="mt-8 text-center">
// // // //         <motion.button
// // // //           className="text-sm text-gray-500 dark:text-neutral-400 hover:text-gray-700 dark:hover:text-neutral-200 transition-colors"
// // // //           onClick={onForgotPassword}
// // // //           whileHover={{ scale: 1.05 }}
// // // //           whileTap={{ scale: 0.95 }}
// // // //         >
// // // //           Forgot password?
// // // //         </motion.button>
// // // //       </div>

// // // //       <div className="mt-8 pt-6 border-t border-gray-200 dark:border-neutral-700">
// // // //         <div className="text-sm text-gray-400 dark:text-neutral-500 text-center mb-4">
// // // //           Or continue with
// // // //         </div>
// // // //         <div className="flex justify-center space-x-4">
// // // //           <motion.button
// // // //             className="flex items-center justify-center h-10 w-10 rounded-md border border-gray-200 dark:border-neutral-600 hover:border-gray-300 dark:hover:border-neutral-500 transition-colors"
// // // //             whileHover={{ scale: 1.05 }}
// // // //             whileTap={{ scale: 0.95 }}
// // // //           >
// // // //             <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-gray-500 dark:text-neutral-400">
// // // //               <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/>
// // // //             </svg>
// // // //           </motion.button>
// // // //           <motion.button
// // // //             className="flex items-center justify-center h-10 w-10 rounded-md border border-gray-200 dark:border-neutral-600 hover:border-gray-300 dark:hover:border-neutral-500 transition-colors"
// // // //             whileHover={{ scale: 1.05 }}
// // // //             whileTap={{ scale: 0.95 }}
// // // //           >
// // // //             <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-gray-500 dark:text-neutral-400">
// // // //               <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"/>
// // // //             </svg>
// // // //           </motion.button>
// // // //           <motion.button
// // // //             className="flex items-center justify-center h-10 w-10 rounded-md border border-gray-200 dark:border-neutral-600 hover:border-gray-300 dark:hover:border-neutral-500 transition-colors"
// // // //             whileHover={{ scale: 1.05 }}
// // // //             whileTap={{ scale: 0.95 }}
// // // //           >
// // // //             <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-gray-500 dark:text-neutral-400">
// // // //               <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 8.42 7.31c1.33.07 2.25.88 3.03.89.73-.22 2.83-1.14 4.06-.6 3.47 1.34 3.2 7.96-.46 12.68zM12.9 4.21c.8-.96 1.31-2.29 1.17-3.67-1.09.12-2.37.85-3.09 1.8-.67.76-1.27 2.1-1.05 3.32 1.19.03 2.4-.69 2.97-1.45z"/>
// // // //             </svg>
// // // //           </motion.button>
// // // //         </div>
// // // //       </div>
// // // //     </motion.div>
// // // //   );
// // // // };

// // // // export default Login;
// // // import React, { useState } from 'react';
// // // import { motion } from 'framer-motion';
// // // import { ArrowRight, Mail, Lock, AlertCircle, Eye, EyeOff } from 'lucide-react';

// // // const Login = ({ onToggleForm, onForgotPassword, showToast }) => {
// // //   const [email, setEmail] = useState('');
// // //   const [password, setPassword] = useState('');
// // //   const [errors, setErrors] = useState({});
// // //   const [isSubmitting, setIsSubmitting] = useState(false);
// // //   const [showPassword, setShowPassword] = useState(false);

// // //   const validate = () => {
// // //     const newErrors = {};

// // //     if (!email) {
// // //       newErrors.email = 'Email is required';
// // //     } else if (!/\S+@\S+\.\S+/.test(email)) {
// // //       newErrors.email = 'Email address is invalid';
// // //     }

// // //     if (!password) {
// // //       newErrors.password = 'Password is required';
// // //     } else if (password.length < 6) {
// // //       newErrors.password = 'Password must be at least 6 characters';
// // //     }

// // //     setErrors(newErrors);
// // //     return Object.keys(newErrors).length === 0;
// // //   };

// // //   const handleSubmit = async (e) => {
// // //     e.preventDefault();

// // //     if (!validate()) return;

// // //     setIsSubmitting(true);

// // //     try {
// // //       // Simulate API call
// // //       await new Promise(resolve => setTimeout(resolve, 1500));

// // //       showToast('Successfully logged in', 'success');

// // //       // Reset form
// // //       setEmail('');
// // //       setPassword('');
// // //     } catch (error) {
// // //       showToast('Failed to login. Please try again.', 'error');
// // //     } finally {
// // //       setIsSubmitting(false);
// // //     }
// // //   };

// // //   return (
// // //     <motion.div
// // //       initial={{ opacity: 0, rotateY: -10 }}
// // //       animate={{ opacity: 1, rotateY: 0 }}
// // //       exit={{ opacity: 0, rotateY: 10 }}
// // //       transition={{ duration: 0.4, ease: 'easeOut' }}
// // //       className="w-full"
// // //     >
// // //       <form onSubmit={handleSubmit} className="space-y-6">
// // //         <div>
// // //           <div className={`flex items-center border-b ${errors.email ? 'border-red-400' : 'border-gray-300 dark:border-neutral-300'} py-2 transition-colors duration-300 focus-within:border-gray-800 dark:focus-within:border-primary-500`}>
// // //             <Mail size={18} className={`${errors.email ? 'text-red-400' : 'text-gray-400 dark:text-neutral-500'} mr-2`} />
// // //             <input
// // //               type="email"
// // //               placeholder="Email"
// // //               value={email}
// // //               onChange={(e) => {
// // //                 setEmail(e.target.value);
// // //                 if (errors.email) {
// // //                   setErrors({...errors, email: null});
// // //                 }
// // //               }}
// // //               className="appearance-none bg-transparent border-none w-full text-gray-700 dark:text-neutral-600 mr-3 py-1 px-2 leading-tight focus:outline-none placeholder-gray-400 dark:placeholder-neutral-400"
// // //             />
// // //           </div>
// // //           {errors.email && (
// // //             <motion.div
// // //               initial={{ opacity: 0, height: 0 }}
// // //               animate={{ opacity: 1, height: 'auto' }}
// // //               className="flex items-center text-red-500 text-xs mt-1"
// // //             >
// // //               <AlertCircle size={12} className="mr-1" />
// // //               <span>{errors.email}</span>
// // //             </motion.div>
// // //           )}
// // //         </div>

// // //         <div>
// // //           <div className={`flex items-center border-b ${errors.password ? 'border-red-400' : 'border-gray-300 dark:border-neutral-300'} py-2 transition-colors duration-300 focus-within:border-gray-800 dark:focus-within:border-primary-500`}>
// // //             <Lock size={18} className={`${errors.password ? 'text-red-400' : 'text-gray-400 dark:text-neutral-500'} mr-2`} />
// // //             <input
// // //               type={showPassword ? "text" : "password"}
// // //               placeholder="Password"
// // //               value={password}
// // //               onChange={(e) => {
// // //                 setPassword(e.target.value);
// // //                 if (errors.password) {
// // //                   setErrors({...errors, password: null});
// // //                 }
// // //               }}
// // //               className="appearance-none bg-transparent border-none w-full text-gray-700 dark:text-neutral-600 mr-3 py-1 px-2 leading-tight focus:outline-none placeholder-gray-400 dark:placeholder-neutral-400"
// // //             />
// // //             <button
// // //               type="button"
// // //               onClick={() => setShowPassword(!showPassword)}
// // //               className="text-gray-400 dark:text-neutral-500 hover:text-gray-600 dark:hover:text-neutral-300 focus:outline-none transition-colors duration-200"
// // //             >
// // //               {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
// // //             </button>
// // //           </div>
// // //           {errors.password && (
// // //             <motion.div
// // //               initial={{ opacity: 0, height: 0 }}
// // //               animate={{ opacity: 1, height: 'auto' }}
// // //               className="flex items-center text-red-500 text-xs mt-1"
// // //             >
// // //               <AlertCircle size={12} className="mr-1" />
// // //               <span>{errors.password}</span>
// // //             </motion.div>
// // //           )}
// // //         </div>

// // //         <div className="flex items-center justify-between">
// // //           <motion.button
// // //             type="submit"
// // //             className={`flex items-center justify-center text-white bg-gray-800 dark:bg-primary-500 px-6 py-2 rounded-md hover:bg-gray-900 dark:hover:bg-primary-400 transition-colors ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
// // //             disabled={isSubmitting}
// // //             whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
// // //             whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
// // //           >
// // //             {isSubmitting ? (
// // //               <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
// // //                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
// // //                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
// // //               </svg>
// // //             ) : (
// // //               <>
// // //                 <span>Login</span>
// // //                 <ArrowRight size={16} className="ml-2" />
// // //               </>
// // //             )}
// // //           </motion.button>

// // //           <motion.button
// // //             type="button"
// // //             className="text-sm text-gray-500 dark:text-neutral-500 hover:text-gray-700 dark:hover:text-neutral-300"
// // //             onClick={onToggleForm}
// // //             whileHover={{ scale: 1.05 }}
// // //             whileTap={{ scale: 0.95 }}
// // //           >
// // //             Need an account?
// // //           </motion.button>
// // //         </div>
// // //       </form>

// // //       <div className="mt-8 text-center">
// // //         <motion.button
// // //           className="text-sm text-gray-500 dark:text-neutral-500 hover:text-gray-700 dark:hover:text-neutral-300 transition-colors"
// // //           onClick={onForgotPassword}
// // //           whileHover={{ scale: 1.05 }}
// // //           whileTap={{ scale: 0.95 }}
// // //         >
// // //           Forgot password?
// // //         </motion.button>
// // //       </div>

// // //       <div className="mt-8 pt-6 border-t border-gray-200 dark:border-neutral-300">
// // //         <div className="text-sm text-gray-400 dark:text-neutral-500 text-center mb-4">
// // //           Or continue with
// // //         </div>
// // //         <div className="flex justify-center space-x-4">
// // //           <motion.button
// // //             className="flex items-center justify-center h-10 w-10 rounded-md border border-gray-200 dark:border-neutral-300 hover:border-gray-300 dark:hover:border-neutral-400 transition-colors"
// // //             whileHover={{ scale: 1.05 }}
// // //             whileTap={{ scale: 0.95 }}
// // //           >
// // //             <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-gray-500 dark:text-neutral-500">
// // //               <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/>
// // //             </svg>
// // //           </motion.button>
// // //           <motion.button
// // //             className="flex items-center justify-center h-10 w-10 rounded-md border border-gray-200 dark:border-neutral-300 hover:border-gray-300 dark:hover:border-neutral-400 transition-colors"
// // //             whileHover={{ scale: 1.05 }}
// // //             whileTap={{ scale: 0.95 }}
// // //           >
// // //             <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-gray-500 dark:text-neutral-500">
// // //               <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"/>
// // //             </svg>
// // //           </motion.button>
// // //           <motion.button
// // //             className="flex items-center justify-center h-10 w-10 rounded-md border border-gray-200 dark:border-neutral-300 hover:border-gray-300 dark:hover:border-neutral-400 transition-colors"
// // //             whileHover={{ scale: 1.05 }}
// // //             whileTap={{ scale: 0.95 }}
// // //           >
// // //             <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-gray-500 dark:text-neutral-500">
// // //               <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 8.42 7.31c1.33.07 2.25.88 3.03.89.73-.22 2.83-1.14 4.06-.6 3.47 1.34 3.2 7.96-.46 12.68zM12.9 4.21c.8-.96 1.31-2.29 1.17-3.67-1.09.12-2.37.85-3.09 1.8-.67.76-1.27 2.1-1.05 3.32 1.19.03 2.4-.69 2.97-1.45z"/>
// // //             </svg>
// // //           </motion.button>
// // //         </div>
// // //       </div>
// // //     </motion.div>
// // //   );
// // // };

// // // export default Login;

// // import React, { useState } from 'react';
// // import { motion } from 'framer-motion';
// // import { ArrowRight, Mail, Lock, AlertCircle, Eye, EyeOff } from 'lucide-react';

// // const Login = ({ onToggleForm, onForgotPassword, showToast }) => {
// //   const [email, setEmail] = useState('');
// //   const [password, setPassword] = useState('');
// //   const [errors, setErrors] = useState({});
// //   const [isSubmitting, setIsSubmitting] = useState(false);
// //   const [showPassword, setShowPassword] = useState(false);

// //   const validate = () => {
// //     const newErrors = {};

// //     if (!email) {
// //       newErrors.email = 'Email is required';
// //     } else if (!/\S+@\S+\.\S+/.test(email)) {
// //       newErrors.email = 'Email address is invalid';
// //     }

// //     if (!password) {
// //       newErrors.password = 'Password is required';
// //     } else if (password.length < 6) {
// //       newErrors.password = 'Password must be at least 6 characters';
// //     }

// //     setErrors(newErrors);
// //     return Object.keys(newErrors).length === 0;
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     if (!validate()) return;

// //     setIsSubmitting(true);

// //     try {
// //       // Simulate API call
// //       await new Promise(resolve => setTimeout(resolve, 1500));

// //       showToast('Successfully logged in', 'success');

// //       // Reset form
// //       setEmail('');
// //       setPassword('');
// //     } catch (error) {
// //       showToast('Failed to login. Please try again.', 'error');
// //     } finally {
// //       setIsSubmitting(false);
// //     }
// //   };

// //   return (
// //     <motion.div
// //       initial={{ opacity: 0, rotateY: -10 }}
// //       animate={{ opacity: 1, rotateY: 0 }}
// //       exit={{ opacity: 0, rotateY: 10 }}
// //       transition={{ duration: 0.4, ease: 'easeOut' }}
// //       className="w-full"
// //     >
// //       <form onSubmit={handleSubmit} className="space-y-6">
// //         <div>
// //           <div className={`flex items-center border-b ${errors.email ? 'border-red-400' : 'border-gray-300 dark:border-neutral-400'} py-2 transition-colors duration-300 focus-within:border-gray-800 dark:focus-within:border-primary-500`}>
// //             <Mail size={18} className={`${errors.email ? 'text-red-400' : 'text-gray-400 dark:text-neutral-500'} mr-2 mail-icon`} />
// //             <input
// //               type="email"
// //               placeholder="Email"
// //               value={email}
// //               onChange={(e) => {
// //                 setEmail(e.target.value);
// //                 if (errors.email) {
// //                   setErrors({...errors, email: null});
// //                 }
// //               }}
// //               className="appearance-none bg-transparent border-none w-full text-gray-700 dark:text-neutral-200 mr-3 py-1 px-2 leading-tight focus:outline-none placeholder-gray-400 dark:placeholder-neutral-500"
// //             />
// //           </div>
// //           {errors.email && (
// //             <motion.div
// //               initial={{ opacity: 0, height: 0 }}
// //               animate={{ opacity: 1, height: 'auto' }}
// //               className="flex items-center text-red-500 text-xs mt-1"
// //             >
// //               <AlertCircle size={12} className="mr-1" />
// //               <span>{errors.email}</span>
// //             </motion.div>
// //           )}
// //         </div>

// //         <div>
// //           <div className={`flex items-center border-b ${errors.password ? 'border-red-400' : 'border-gray-300 dark:border-neutral-400'} py-2 transition-colors duration-300 focus-within:border-gray-800 dark:focus-within:border-primary-500`}>
// //             <Lock size={18} className={`${errors.password ? 'text-red-400' : 'text-gray-400 dark:text-neutral-500'} mr-2 lock-icon`} />
// //             <input
// //               type={showPassword ? "text" : "password"}
// //               placeholder="Password"
// //               value={password}
// //               onChange={(e) => {
// //                 setPassword(e.target.value);
// //                 if (errors.password) {
// //                   setErrors({...errors, password: null});
// //                 }
// //               }}
// //               className="appearance-none bg-transparent border-none w-full text-gray-700 dark:text-neutral-200 mr-3 py-1 px-2 leading-tight focus:outline-none placeholder-gray-400 dark:placeholder-neutral-500"
// //             />
// //             <button
// //               type="button"
// //               onClick={() => setShowPassword(!showPassword)}
// //               className="text-gray-400 dark:text-neutral-500 hover:text-gray-600 dark:hover:text-neutral-300 focus:outline-none transition-colors duration-200"
// //             >
// //               {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
// //             </button>
// //           </div>
// //           {errors.password && (
// //             <motion.div
// //               initial={{ opacity: 0, height: 0 }}
// //               animate={{ opacity: 1, height: 'auto' }}
// //               className="flex items-center text-red-500 text-xs mt-1"
// //             >
// //               <AlertCircle size={12} className="mr-1" />
// //               <span>{errors.password}</span>
// //             </motion.div>
// //           )}
// //         </div>

// //         <div className="flex items-center justify-between">
// //           <motion.button
// //             type="submit"
// //             className={`flex items-center justify-center text-white bg-gray-800 dark:bg-primary-600 px-6 py-2 rounded-md hover:bg-gray-900 dark:hover:bg-primary-500 transition-colors ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
// //             disabled={isSubmitting}
// //             whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
// //             whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
// //           >
// //             {isSubmitting ? (
// //               <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
// //                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
// //                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
// //               </svg>
// //             ) : (
// //               <>
// //                 <span>Login</span>
// //                 <ArrowRight size={16} className="ml-2" />
// //               </>
// //             )}
// //           </motion.button>

// //           <motion.button
// //             type="button"
// //             className="text-sm text-gray-500 dark:text-neutral-400 hover:text-gray-700 dark:hover:text-neutral-300"
// //             onClick={onToggleForm}
// //             whileHover={{ scale: 1.05 }}
// //             whileTap={{ scale: 0.95 }}
// //           >
// //             Need an account?
// //           </motion.button>
// //         </div>
// //       </form>

// //       <div className="mt-8 text-center">
// //         <motion.button
// //           className="text-sm text-gray-500 dark:text-neutral-400 hover:text-gray-700 dark:hover:text-neutral-300 transition-colors"
// //           onClick={onForgotPassword}
// //           whileHover={{ scale: 1.05 }}
// //           whileTap={{ scale: 0.95 }}
// //         >
// //           Forgot password?
// //         </motion.button>
// //       </div>

// //       <div className="mt-8 pt-6 border-t border-gray-200 dark:border-neutral-400">
// //         <div className="text-sm text-gray-400 dark:text-neutral-500 text-center mb-4">
// //           Or continue with
// //         </div>
// //         <div className="flex justify-center space-x-4">
// //           <motion.button
// //             className="flex items-center justify-center h-10 w-10 rounded-md border border-gray-200 dark:border-neutral-400 hover:border-gray-300 dark:hover:border-neutral-300 transition-colors"
// //             whileHover={{ scale: 1.05 }}
// //             whileTap={{ scale: 0.95 }}
// //           >
// //             <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-gray-500 dark:text-neutral-400">
// //               <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/>
// //             </svg>
// //           </motion.button>
// //           <motion.button
// //             className="flex items-center justify-center h-10 w-10 rounded-md border border-gray-200 dark:border-neutral-400 hover:border-gray-300 dark:hover:border-neutral-300 transition-colors"
// //             whileHover={{ scale: 1.05 }}
// //             whileTap={{ scale: 0.95 }}
// //           >
// //             <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-gray-500 dark:text-neutral-400">
// //               <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"/>
// //             </svg>
// //           </motion.button>
// //           <motion.button
// //             className="flex items-center justify-center h-10 w-10 rounded-md border border-gray-200 dark:border-neutral-400 hover:border-gray-300 dark:hover:border-neutral-300 transition-colors"
// //             whileHover={{ scale: 1.05 }}
// //             whileTap={{ scale: 0.95 }}
// //           >
// //             <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-gray-500 dark:text-neutral-400">
// //               <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 8.42 7.31c1.33.07 2.25.88 3.03.89.73-.22 2.83-1.14 4.06-.6 3.47 1.34 3.2 7.96-.46 12.68zM12.9 4.21c.8-.96 1.31-2.29 1.17-3.67-1.09.12-2.37.85-3.09 1.8-.67.76-1.27 2.1-1.05 3.32 1.19.03 2.4-.69 2.97-1.45z"/>
// //             </svg>
// //           </motion.button>
// //         </div>
// //       </div>
// //     </motion.div>
// //   );
// // };

// // export default Login;

// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import { ArrowRight, Mail, Lock, AlertCircle, Eye, EyeOff } from 'lucide-react';

// const Login = ({ onToggleForm, onForgotPassword, showToast, theme, isDarkMode }) => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [errors, setErrors] = useState({});
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);

//   // Helper function to get button background color based on theme and mode
//   const getButtonBgColor = () => {
//     if (isDarkMode) {
//       // Dark mode colors for different themes
//       switch (theme) {
//         case 'blue':
//           return '#2563eb'; // Blue theme - primary-600
//         case 'purple':
//           return '#9333ea'; // Purple theme - primary-600
//         case 'green':
//           return '#16a34a'; // Green theme - primary-600
//         default:
//           return '#4b5563'; // Default theme - primary-600
//       }
//     } else {
//       // Light mode colors for different themes
//       switch (theme) {
//         case 'blue':
//           return '#1e40af'; // Blue theme - primary-800
//         case 'purple':
//           return '#6b21a8'; // Purple theme - primary-800
//         case 'green':
//           return '#166534'; // Green theme - primary-800
//         default:
//           return '#1f2937'; // Default theme - primary-800
//       }
//     }
//   };

//   // Helper function to get button hover background color
//   const getButtonHoverBgColor = () => {
//     if (isDarkMode) {
//       // Dark mode hover colors (lighter)
//       switch (theme) {
//         case 'blue':
//           return '#3b82f6'; // Blue theme - primary-500
//         case 'purple':
//           return '#a855f7'; // Purple theme - primary-500
//         case 'green':
//           return '#22c55e'; // Green theme - primary-500
//         default:
//           return '#6b7280'; // Default theme - primary-500
//       }
//     } else {
//       // Light mode hover colors (darker)
//       switch (theme) {
//         case 'blue':
//           return '#1e3a8a'; // Blue theme - primary-900
//         case 'purple':
//           return '#581c87'; // Purple theme - primary-900
//         case 'green':
//           return '#14532d'; // Green theme - primary-900
//         default:
//           return '#111827'; // Default theme - primary-900
//       }
//     }
//   };

//   const validate = () => {
//     const newErrors = {};

//     if (!email) {
//       newErrors.email = 'Email is required';
//     } else if (!/\S+@\S+\.\S+/.test(email)) {
//       newErrors.email = 'Email address is invalid';
//     }

//     if (!password) {
//       newErrors.password = 'Password is required';
//     } else if (password.length < 6) {
//       newErrors.password = 'Password must be at least 6 characters';
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!validate()) return;

//     setIsSubmitting(true);

//     try {
//       // Simulate API call
//       await new Promise(resolve => setTimeout(resolve, 1500));

//       showToast('Successfully logged in', 'success');

//       // Reset form
//       setEmail('');
//       setPassword('');
//     } catch (error) {
//       showToast('Failed to login. Please try again.', 'error');
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, rotateY: -10 }}
//       animate={{ opacity: 1, rotateY: 0 }}
//       exit={{ opacity: 0, rotateY: 10 }}
//       transition={{ duration: 0.4, ease: 'easeOut' }}
//       className="w-full"
//     >
//       <form onSubmit={handleSubmit} className="space-y-6">
//         <div>
//           <div className={`flex items-center border-b ${errors.email ? 'border-red-400' : 'border-gray-300 dark:border-neutral-400'} py-2 transition-colors duration-300 focus-within:border-gray-800 dark:focus-within:border-primary-500`}>
//             <Mail size={18} className={`${errors.email ? 'text-red-400' : 'text-gray-400 dark:text-neutral-500'} mr-2 mail-icon`} />
//             <input
//               type="email"
//               placeholder="Email"
//               value={email}
//               onChange={(e) => {
//                 setEmail(e.target.value);
//                 if (errors.email) {
//                   setErrors({...errors, email: null});
//                 }
//               }}
//               className="appearance-none bg-transparent border-none w-full text-gray-700 dark:text-neutral-200 mr-3 py-1 px-2 leading-tight focus:outline-none placeholder-gray-400 dark:placeholder-neutral-500"
//             />
//           </div>
//           {errors.email && (
//             <motion.div
//               initial={{ opacity: 0, height: 0 }}
//               animate={{ opacity: 1, height: 'auto' }}
//               className="flex items-center text-red-500 text-xs mt-1"
//             >
//               <AlertCircle size={12} className="mr-1" />
//               <span>{errors.email}</span>
//             </motion.div>
//           )}
//         </div>

//         <div>
//           <div className={`flex items-center border-b ${errors.password ? 'border-red-400' : 'border-gray-300 dark:border-neutral-400'} py-2 transition-colors duration-300 focus-within:border-gray-800 dark:focus-within:border-primary-500`}>
//             <Lock size={18} className={`${errors.password ? 'text-red-400' : 'text-gray-400 dark:text-neutral-500'} mr-2 lock-icon`} />
//             <input
//               type={showPassword ? "text" : "password"}
//               placeholder="Password"
//               value={password}
//               onChange={(e) => {
//                 setPassword(e.target.value);
//                 if (errors.password) {
//                   setErrors({...errors, password: null});
//                 }
//               }}
//               className="appearance-none bg-transparent border-none w-full text-gray-700 dark:text-neutral-200 mr-3 py-1 px-2 leading-tight focus:outline-none placeholder-gray-400 dark:placeholder-neutral-500"
//             />
//             <button
//               type="button"
//               onClick={() => setShowPassword(!showPassword)}
//               className="text-gray-400 dark:text-neutral-500 hover:text-gray-600 dark:hover:text-neutral-300 focus:outline-none transition-colors duration-200"
//             >
//               {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//             </button>
//           </div>
//           {errors.password && (
//             <motion.div
//               initial={{ opacity: 0, height: 0 }}
//               animate={{ opacity: 1, height: 'auto' }}
//               className="flex items-center text-red-500 text-xs mt-1"
//             >
//               <AlertCircle size={12} className="mr-1" />
//               <span>{errors.password}</span>
//             </motion.div>
//           )}
//         </div>

//         <div className="flex items-center justify-between">
//           <motion.button
//             type="submit"
//             style={{
//               backgroundColor: getButtonBgColor(),
//               color: 'white',
//             }}
//             className={`flex items-center justify-center px-6 py-2 rounded-md transition-colors duration-300 ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
//             disabled={isSubmitting}
//             whileHover={{
//               backgroundColor: !isSubmitting ? getButtonHoverBgColor() : undefined,
//               scale: isSubmitting ? 1 : 1.02
//             }}
//             whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
//           >
//             {isSubmitting ? (
//               <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//               </svg>
//             ) : (
//               <>
//                 <span>Login</span>
//                 <ArrowRight size={16} className="ml-2" />
//               </>
//             )}
//           </motion.button>

//           <motion.button
//             type="button"
//             className="text-sm text-gray-500 dark:text-neutral-400 hover:text-gray-700 dark:hover:text-neutral-300"
//             onClick={onToggleForm}
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//           >
//             Need an account?
//           </motion.button>
//         </div>
//       </form>

//       <div className="mt-8 text-center">
//         <motion.button
//           className="text-sm text-gray-500 dark:text-neutral-400 hover:text-gray-700 dark:hover:text-neutral-300 transition-colors"
//           onClick={onForgotPassword}
//           whileHover={{ scale: 1.05 }}
//           whileTap={{ scale: 0.95 }}
//         >
//           Forgot password?
//         </motion.button>
//       </div>

//       <div className="mt-8 pt-6 border-t border-gray-200 dark:border-neutral-400">
//         <div className="text-sm text-gray-400 dark:text-neutral-500 text-center mb-4">
//           Or continue with
//         </div>
//         <div className="flex justify-center space-x-4">
//           <motion.button
//             className="flex items-center justify-center h-10 w-10 rounded-md border border-gray-200 dark:border-neutral-400 hover:border-gray-300 dark:hover:border-neutral-300 transition-colors"
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//           >
//             <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-gray-500 dark:text-neutral-400">
//               <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/>
//             </svg>
//           </motion.button>
//           <motion.button
//             className="flex items-center justify-center h-10 w-10 rounded-md border border-gray-200 dark:border-neutral-400 hover:border-gray-300 dark:hover:border-neutral-300 transition-colors"
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//           >
//             <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-gray-500 dark:text-neutral-400">
//               <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"/>
//             </svg>
//           </motion.button>
//           <motion.button
//             className="flex items-center justify-center h-10 w-10 rounded-md border border-gray-200 dark:border-neutral-400 hover:border-gray-300 dark:hover:border-neutral-300 transition-colors"
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//           >
//             <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-gray-500 dark:text-neutral-400">
//               <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 8.42 7.31c1.33.07 2.25.88 3.03.89.73-.22 2.83-1.14 4.06-.6 3.47 1.34 3.2 7.96-.46 12.68zM12.9 4.21c.8-.96 1.31-2.29 1.17-3.67-1.09.12-2.37.85-3.09 1.8-.67.76-1.27 2.1-1.05 3.32 1.19.03 2.4-.69 2.97-1.45z"/>
//             </svg>
//           </motion.button>
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// export default Login;
import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Lock, AlertCircle, Eye, EyeOff } from "lucide-react";

const Login = ({
  onToggleForm,
  onForgotPassword,
  showToast,
  theme,
  isDarkMode,
}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Helper function to get button background color based on theme and mode

  const getButtonBgColor = () => {
    if (isDarkMode) {
      // Dark mode colors for different themes
      switch (theme) {
        case "blue":
          return "#2563eb"; // Blue theme - primary-600
        case "purple":
          return "#9333ea"; // Purple theme - primary-600
        case "green":
          return "#16a34a"; // Green theme - primary-600
        case "red":
          return "#dc2626";
        default:
          return "#4b5563"; // Default theme - primary-600
      }
    } else {
      // Light mode colors for different themes
      switch (theme) {
        case "blue":
          return "#1e40af"; // Blue theme - primary-800
        case "purple":
          return "#6b21a8"; // Purple theme - primary-800
        case "green":
          return "#166534"; // Green theme - primary-800
        case "red":
          return "#991b1b";
        default:
          return "#1f2937"; // Default theme - primary-800
      }
    }
    // if (isDarkMode) {
    //   // Dark mode colors for different themes
    //   switch (theme) {
    //     case 'blue':
    //       return '#2563eb'; // Blue theme - primary-600
    //     case 'purple':
    //       return '#9333ea'; // Purple theme - primary-600
    //     case 'green':
    //       return '#16a34a'; // Green theme - primary-600
    //     default:
    //       return '#4b5563'; // Default theme - primary-600
    //   }
    // } else {
    //   // Light mode colors for different themes
    //   switch (theme) {
    //     case 'blue':
    //       return '#1e40af'; // Blue theme - primary-800
    //     case 'purple':
    //       return '#6b21a8'; // Purple theme - primary-800
    //     case 'green':
    //       return '#166534'; // Green theme - primary-800
    //     default:
    //       return '#1f2937'; // Default theme - gray-800
    //   }
    // }
  };

  // Helper function to get button hover background color
  const getButtonHoverBgColor = () => {
    if (isDarkMode) {
      // Dark mode hover colors (lighter)
      switch (theme) {
        case "blue":
          return "#3b82f6"; // Blue theme - primary-500
        case "purple":
          return "#a855f7"; // Purple theme - primary-500
        case "green":
          return "#22c55e"; // Green theme - primary-500
        case "red":
          return "#ef4444"; // Green theme - primary-500
        default:
          return "#6b7280"; // Default theme - primary-500
      }
    } else {
      // Light mode - keep original gray-900 hover color
      return "#111827"; // gray-900 - original hover color
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Email address is invalid";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      showToast("Successfully logged in", "success");

      // Reset form
      setEmail("");
      setPassword("");
    } catch (error) {
      showToast("Failed to login. Please try again.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, rotateY: -10 }}
      animate={{ opacity: 1, rotateY: 0 }}
      exit={{ opacity: 0, rotateY: 10 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <div
            className={`flex items-center border-b ${
              errors.email
                ? "border-red-400"
                : "border-gray-300 dark:border-neutral-400"
            } py-2 transition-colors duration-300 focus-within:border-gray-800 dark:focus-within:border-primary-500`}
          >
            <Mail
              size={18}
              className={`${
                errors.email
                  ? "text-red-400"
                  : "text-gray-400 dark:text-neutral-500"
              } mr-2 mail-icon`}
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) {
                  setErrors({ ...errors, email: null });
                }
              }}
              className="appearance-none bg-transparent border-none w-full text-gray-700 dark:text-neutral-200 mr-3 py-1 px-2 leading-tight focus:outline-none placeholder-gray-400 dark:placeholder-neutral-500"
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

        <div>
          <div
            className={`flex items-center border-b ${
              errors.password
                ? "border-red-400"
                : "border-gray-300 dark:border-neutral-400"
            } py-2 transition-colors duration-300 focus-within:border-gray-800 dark:focus-within:border-primary-500`}
          >
            <Lock
              size={18}
              className={`${
                errors.password
                  ? "text-red-400"
                  : "text-gray-400 dark:text-neutral-500"
              } mr-2 lock-icon`}
            />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) {
                  setErrors({ ...errors, password: null });
                }
              }}
              className="appearance-none bg-transparent border-none w-full text-gray-700 dark:text-neutral-200 mr-3 py-1 px-2 leading-tight focus:outline-none placeholder-gray-400 dark:placeholder-neutral-500"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-gray-400 dark:text-neutral-500 hover:text-gray-600 dark:hover:text-neutral-300 focus:outline-none transition-colors duration-200"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.password && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="flex items-center text-red-500 text-xs mt-1"
            >
              <AlertCircle size={12} className="mr-1" />
              <span>{errors.password}</span>
            </motion.div>
          )}
        </div>

        <div className="flex items-center justify-between">
          <motion.button
            type="submit"
            style={{
              backgroundColor: getButtonBgColor(),
              color: "white",
            }}
            className={`flex items-center justify-center px-6 py-2 rounded-md transition-colors duration-300 ${
              isSubmitting ? "opacity-75 cursor-not-allowed" : ""
            }`}
            disabled={isSubmitting}
            whileHover={{
              backgroundColor: !isSubmitting
                ? getButtonHoverBgColor()
                : undefined,
              scale: isSubmitting ? 1 : 1.02,
            }}
            whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
          >
            {isSubmitting ? (
              <svg
                className="animate-spin h-5 w-5 text-white"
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
              <>
                <span>Login</span>
                <ArrowRight size={16} className="ml-2" />
              </>
            )}
          </motion.button>

          <motion.button
            type="button"
            className="text-sm text-gray-500 dark:text-neutral-400 hover:text-gray-700 dark:hover:text-neutral-300"
            onClick={onToggleForm}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Need an account?
          </motion.button>
        </div>
      </form>

      <div className="mt-8 text-center">
        <motion.button
          className="text-sm text-gray-500 dark:text-neutral-400 hover:text-gray-700 dark:hover:text-neutral-300 transition-colors"
          onClick={onForgotPassword}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Forgot password?
        </motion.button>
      </div>

      <div className="mt-8 pt-6 border-t border-gray-200 dark:border-neutral-400">
        <div className="text-sm text-gray-400 dark:text-neutral-500 text-center mb-4">
          Or continue with
        </div>
        <div className="flex justify-center space-x-4">
          <motion.button
            className="flex items-center justify-center h-10 w-10 rounded-md border border-gray-200 dark:border-neutral-400 hover:border-gray-300 dark:hover:border-neutral-300 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="text-gray-500 dark:text-neutral-400"
            >
              <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
            </svg>
          </motion.button>
          <motion.button
            className="flex items-center justify-center h-10 w-10 rounded-md border border-gray-200 dark:border-neutral-400 hover:border-gray-300 dark:hover:border-neutral-300 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="text-gray-500 dark:text-neutral-400"
            >
              <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z" />
            </svg>
          </motion.button>
          <motion.button
            className="flex items-center justify-center h-10 w-10 rounded-md border border-gray-200 dark:border-neutral-400 hover:border-gray-300 dark:hover:border-neutral-300 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="text-gray-500 dark:text-neutral-400"
            >
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 8.42 7.31c1.33.07 2.25.88 3.03.89.73-.22 2.83-1.14 4.06-.6 3.47 1.34 3.2 7.96-.46 12.68zM12.9 4.21c.8-.96 1.31-2.29 1.17-3.67-1.09.12-2.37.85-3.09 1.8-.67.76-1.27 2.1-1.05 3.32 1.19.03 2.4-.69 2.97-1.45z" />
            </svg>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default Login;
