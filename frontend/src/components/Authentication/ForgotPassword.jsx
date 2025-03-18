// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import { ArrowRight, Mail, AlertCircle, ArrowLeft } from 'lucide-react';

// const ForgotPasswordForm = ({ onGoBack, showToast }) => {
//   const [email, setEmail] = useState('');
//   const [errors, setErrors] = useState({});
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [isSubmitted, setIsSubmitted] = useState(false);

//   const validate = () => {
//     const newErrors = {};
    
//     if (!email) {
//       newErrors.email = 'Email is required';
//     } else if (!/\S+@\S+\.\S+/.test(email)) {
//       newErrors.email = 'Email address is invalid';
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
      
//       setIsSubmitted(true);
//       showToast('Password reset link sent to your email', 'success');
//     } catch (error) {
//       showToast('Failed to send reset link. Please try again.', 'error');
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 10 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, y: -10 }}
//       transition={{ duration: 0.4, ease: 'easeOut' }}
//       className="w-full"
//     >
//       {isSubmitted ? (
//         <div className="text-center">
//           <div className="h-16 w-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
//             <Mail size={32} className="text-gray-800" />
//           </div>
          
//           <h2 className="text-lg font-medium text-gray-800 mb-2">Check your email</h2>
          
//           <p className="text-gray-500 text-sm mb-8">
//             We've sent a password reset link to<br />
//             <span className="text-gray-800 font-medium">{email}</span>
//           </p>
          
//           <p className="text-gray-500 text-xs mb-6">
//             Didn't receive the email? Check your spam folder or <button className="text-gray-800 underline">resend</button>
//           </p>
          
//           <motion.button
//             type="button"
//             className="text-sm inline-flex items-center text-gray-500 hover:text-gray-700"
//             onClick={onGoBack}
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//           >
//             <ArrowLeft size={14} className="mr-1" />
//             Back to login
//           </motion.button>
//         </div>
//       ) : (
//         <>
//           <div className="mb-6 text-center">
//             <h2 className="text-lg font-medium text-gray-800 mb-2">Reset your password</h2>
//             <p className="text-sm text-gray-500">
//               Enter your email address and we'll send you a link to reset your password
//             </p>
//           </div>
          
//           <form onSubmit={handleSubmit} className="space-y-6">
//             <div>
//               <div className={`flex items-center border-b ${errors.email ? 'border-red-400' : 'border-gray-300'} py-2 transition-colors duration-300 focus-within:border-gray-800`}>
//                 <Mail size={18} className={`${errors.email ? 'text-red-400' : 'text-gray-400'} mr-2`} />
//                 <input
//                   type="email"
//                   placeholder="Email"
//                   value={email}
//                   onChange={(e) => {
//                     setEmail(e.target.value);
//                     if (errors.email) {
//                       setErrors({...errors, email: null});
//                     }
//                   }}
//                   className="appearance-none bg-transparent border-none w-full text-gray-700 mr-3 py-1 px-2 leading-tight focus:outline-none"
//                 />
//               </div>
//               {errors.email && (
//                 <motion.div 
//                   initial={{ opacity: 0, height: 0 }}
//                   animate={{ opacity: 1, height: 'auto' }}
//                   className="flex items-center text-red-500 text-xs mt-1"
//                 >
//                   <AlertCircle size={12} className="mr-1" />
//                   <span>{errors.email}</span>
//                 </motion.div>
//               )}
//             </div>
            
//             <div className="flex items-center justify-between">
//               <motion.button
//                 type="submit"
//                 className={`flex items-center justify-center text-white bg-gray-800 px-6 py-2 rounded-md hover:bg-gray-900 transition-colors ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
//                 disabled={isSubmitting}
//                 whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
//                 whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
//               >
//                 {isSubmitting ? (
//                   <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                   </svg>
//                 ) : (
//                   <>
//                     <span>Send reset link</span>
//                     <ArrowRight size={16} className="ml-2" />
//                   </>
//                 )}
//               </motion.button>
              
//               <motion.button
//                 type="button"
//                 className="text-sm text-gray-500 hover:text-gray-700"
//                 onClick={onGoBack}
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 Back to login
//               </motion.button>
//             </div>
//           </form>
//         </>
//       )}
//     </motion.div>
//   );
// };

// export default ForgotPasswordForm;
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, AlertCircle, ArrowLeft } from 'lucide-react';

// Logo component
const Logo = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" className="h-12 w-12">
    {/* Rounded square background */}
    <rect x="20" y="20" width="160" height="160" rx="30" ry="30" fill="#000000" />
    
    {/* Letter "O" stylized as a modern tech element */}
    <path d="M100 45
             C75 45, 55 65, 55 100
             C55 135, 75 155, 100 155
             C125 155, 145 135, 145 100
             C145 65, 125 45, 100 45
             Z
             M100 65
             C115 65, 125 80, 125 100
             C125 120, 115 135, 100 135
             C85 135, 75 120, 75 100
             C75 80, 85 65, 100 65
             Z" 
          fill="#FFFFFF" />
    
    {/* Inverted triangle corner accent */}
    <path d="M150 50
             L165 50
             L165 65
             Z" 
          fill="#FFFFFF" />
  </svg>
);

const ForgotPasswordForm = ({ onGoBack, showToast }) => {
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email address is invalid';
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
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setIsSubmitted(true);
      showToast('Password reset link sent to your email', 'success');
    } catch (error) {
      showToast('Failed to send reset link. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="w-full"
    >
      {isSubmitted ? (
        <div className="text-center">
          <div className="flex flex-col items-center justify-center mb-6">
            <Logo />
          </div>
          
          <h2 className="text-lg font-medium text-gray-800 mb-2">Check your email</h2>
          
          <p className="text-gray-500 text-sm mb-8">
            We've sent a password reset link to<br />
            <span className="text-gray-800 font-medium">{email}</span>
          </p>
          
          <p className="text-gray-500 text-xs mb-6">
            Didn't receive the email? Check your spam folder or <button className="text-gray-800 underline">resend</button>
          </p>
          
          <motion.button
            type="button"
            className="text-sm inline-flex items-center text-gray-500 hover:text-gray-700"
            onClick={onGoBack}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft size={14} className="mr-1" />
            Back to login
          </motion.button>
        </div>
      ) : (
        <>
          <div className="mb-6 text-center">
            <div className="flex justify-center mb-4">
              {/* <Logo md="black"/> */}
              <Logo size="lg" bgColor="#FFFFFF" fgColor="#000000" />
            </div>
            <h2 className="text-lg font-medium text-gray-800 mb-2">Reset your password</h2>
            <p className="text-sm text-gray-500">
              Enter your email address and we'll send you a link to reset your password
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <div className={`flex items-center border-b ${errors.email ? 'border-red-400' : 'border-gray-300'} py-2 transition-colors duration-300 focus-within:border-gray-800`}>
                <Mail size={18} className={`${errors.email ? 'text-red-400' : 'text-gray-400'} mr-2`} />
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) {
                      setErrors({...errors, email: null});
                    }
                  }}
                  className="appearance-none bg-transparent border-none w-full text-gray-700 mr-3 py-1 px-2 leading-tight focus:outline-none"
                />
              </div>
              {errors.email && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="flex items-center text-red-500 text-xs mt-1"
                >
                  <AlertCircle size={12} className="mr-1" />
                  <span>{errors.email}</span>
                </motion.div>
              )}
            </div>
            
            <div className="flex items-center justify-between">
              <motion.button
                type="submit"
                className={`flex items-center justify-center text-white bg-gray-800 px-6 py-2 rounded-md hover:bg-gray-900 transition-colors ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
                disabled={isSubmitting}
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
              >
                {isSubmitting ? (
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : (
                  <>
                    <span>Send reset link</span>
                    <ArrowRight size={16} className="ml-2" />
                  </>
                )}
              </motion.button>
              
              <motion.button
                type="button"
                className="text-sm text-gray-500 hover:text-gray-700"
                onClick={onGoBack}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Back to login
              </motion.button>
            </div>
          </form>
        </>
      )}
    </motion.div>
  );
};

export default ForgotPasswordForm;