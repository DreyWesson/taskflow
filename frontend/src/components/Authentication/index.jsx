// // // import React, { useState } from 'react';
// // // import { AnimatePresence } from 'framer-motion';

// // // // Import the components
// // // import Toast from './Toast';
// // // import Login from './Login';
// // // import Register from './Register';
// // // import ForgotPassword from './ForgotPassword';
// // // import Logo from '../../../utils/Logo';

// // // const AuthContainer = () => {
// // //   // State to manage which form is currently active
// // //   const [view, setView] = useState('login'); // 'login', 'register', or 'forgotPassword'
// // //   const [toast, setToast] = useState({ 
// // //     show: false, 
// // //     message: '', 
// // //     type: 'success' 
// // //   });
  
// // //   // Function to display toast messages
// // //   const showToast = (message, type = 'success') => {
// // //     setToast({ show: true, message, type });
// // //   };
  
// // //   // Handler to close toast
// // //   const closeToast = () => {
// // //     setToast(prev => ({ ...prev, show: false }));
// // //   };

// // //   return (
// // //     <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
// // //       <div 
// // //         className="w-full max-w-lg relative"
// // //         style={{ perspective: '1000px' }}
// // //       >
// // //         {/* Logo */}
// // //         <div className="text-center mb-6">
// // //           <div className="inline-flex items-center">
// // //             <Logo />
// // //             <span className="text-xl font-medium text-gray-800 ml-2">oporify</span>
// // //           </div>
// // //         </div>

// // //         {/* Auth Container Box */}
// // //         <div className="bg-white p-8 rounded-md shadow-sm overflow-hidden border border-gray-100">
// // //           {/* Header with icon and title */}
// // //           {/* Only show the header for login and register views (not for forgotPassword) */}
// // //           {view !== 'forgotPassword' && (
// // //             <div className="mb-6 text-center">
// // //               <div className="h-12 w-12 bg-gray-800 rounded-md flex items-center justify-center mx-auto mb-4">
// // //                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-white">
// // //                   {view === 'login' && (
// // //                     <>
// // //                       <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
// // //                       <polyline points="10 17 15 12 10 7"></polyline>
// // //                       <line x1="15" y1="12" x2="3" y2="12"></line>
// // //                     </>
// // //                   )}
// // //                   {view === 'register' && (
// // //                     <>
// // //                       <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
// // //                       <circle cx="8.5" cy="7" r="4"></circle>
// // //                       <line x1="20" y1="8" x2="20" y2="14"></line>
// // //                       <line x1="23" y1="11" x2="17" y2="11"></line>
// // //                     </>
// // //                   )}
// // //                 </svg>
// // //               </div>
// // //               <h1 className="text-2xl font-medium text-gray-800 mb-2">
// // //                 {view === 'login' && 'Welcome back'}
// // //                 {view === 'register' && 'Create account'}
// // //               </h1>
// // //               <p className="text-gray-500 text-sm">
// // //                 {view === 'login' && 'Sign in to continue to your account'}
// // //                 {view === 'register' && 'Fill in your details to get started'}
// // //               </p>
// // //             </div>
// // //           )}
          
// // //           {/* Form Container with AnimatePresence for smooth transitions */}
// // //           <AnimatePresence mode="wait">
// // //             {view === 'login' && (
// // //               <Login 
// // //                 key="login"
// // //                 onToggleForm={() => setView('register')} 
// // //                 onForgotPassword={() => setView('forgotPassword')}
// // //                 showToast={showToast}
// // //               />
// // //             )}
            
// // //             {view === 'register' && (
// // //               <Register 
// // //                 key="register"
// // //                 onToggleForm={() => setView('login')}
// // //                 showToast={showToast}
// // //               />
// // //             )}
            
// // //             {view === 'forgotPassword' && (
// // //               <ForgotPassword 
// // //                 key="forgotPassword"
// // //                 onGoBack={() => setView('login')}
// // //                 showToast={showToast}
// // //               />
// // //             )}
// // //           </AnimatePresence>
// // //         </div>
// // //       </div>
      
// // //       {/* Footer */}
// // //       <div className="mt-8 text-center text-gray-400 text-xs">
// // //         &copy; {new Date().getFullYear()} oporify. All rights reserved.
// // //       </div>
      
// // //       {/* Toast notification */}
// // //       <Toast 
// // //         show={toast.show}
// // //         message={toast.message}
// // //         type={toast.type}
// // //         onClose={closeToast}
// // //       />
// // //     </div>
// // //   );
// // // };

// // // export default AuthContainer;
// // // src/components/auth/AuthContainer.jsx
// // import React, { useState } from 'react';
// // import { AnimatePresence } from 'framer-motion';

// // import Toast from '../ui/Toast';
// // import Login from './Login';
// // import Register from './Register';
// // import ForgotPassword from './ForgotPassword';
// // import Logo from '../ui/Logo';
// // import ThemeSwitcher from '../ui/ThemeSwitcher';
// // import { Card, CardContent } from '../ui/Card';

// // const AuthContainer = () => {
// //   // State to manage which form is currently active
// //   const [view, setView] = useState('login'); // 'login', 'register', or 'forgotPassword'
// //   const [toast, setToast] = useState({ 
// //     show: false, 
// //     message: '', 
// //     type: 'success' 
// //   });
  
// //   // Function to display toast messages
// //   const showToast = (message, type = 'success') => {
// //     setToast({ show: true, message, type });
// //   };
  
// //   // Handler to close toast
// //   const closeToast = () => {
// //     setToast(prev => ({ ...prev, show: false }));
// //   };

// //   return (
// //     <div className="min-h-screen flex flex-col items-center justify-center bg-neutral-50 dark:bg-neutral-900 p-6 transition-colors duration-300">
// //       <div 
// //         className="w-full max-w-lg relative"
// //         style={{ perspective: '1000px' }}
// //       >
// //         {/* Logo */}
// //         <div className="text-center mb-6">
// //           <div className="inline-flex items-center">
// //             <Logo />
// //             <span className="text-xl font-medium text-neutral-800 dark:text-neutral-200 ml-2">oporify</span>
// //           </div>
// //         </div>

// //         {/* Auth Container Box */}
// //         <Card className="p-8 overflow-hidden">
// //           {view !== 'forgotPassword' && (
// //             <div className="mb-6 text-center">
// //               <div className="h-12 w-12 bg-primary-800 dark:bg-primary-700 rounded-md flex items-center justify-center mx-auto mb-4">
// //                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-white">
// //                   {view === 'login' && (
// //                     <>
// //                       <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
// //                       <polyline points="10 17 15 12 10 7"></polyline>
// //                       <line x1="15" y1="12" x2="3" y2="12"></line>
// //                     </>
// //                   )}
// //                   {view === 'register' && (
// //                     <>
// //                       <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
// //                       <circle cx="8.5" cy="7" r="4"></circle>
// //                       <line x1="20" y1="8" x2="20" y2="14"></line>
// //                       <line x1="23" y1="11" x2="17" y2="11"></line>
// //                     </>
// //                   )}
// //                 </svg>
// //               </div>
// //               <h1 className="text-2xl font-medium text-neutral-800 dark:text-neutral-200 mb-2">
// //                 {view === 'login' && 'Welcome back'}
// //                 {view === 'register' && 'Create account'}
// //               </h1>
// //               <p className="text-neutral-500 dark:text-neutral-400 text-sm">
// //                 {view === 'login' && 'Sign in to continue to your account'}
// //                 {view === 'register' && 'Fill in your details to get started'}
// //               </p>
// //             </div>
// //           )}
          
// //           {/* Form Container with AnimatePresence for smooth transitions */}
// //           <CardContent className="p-0">
// //             <AnimatePresence mode="wait">
// //               {view === 'login' && (
// //                 <Login 
// //                   key="login"
// //                   onToggleForm={() => setView('register')} 
// //                   onForgotPassword={() => setView('forgotPassword')}
// //                   showToast={showToast}
// //                 />
// //               )}
              
// //               {view === 'register' && (
// //                 <Register 
// //                   key="register"
// //                   onToggleForm={() => setView('login')}
// //                   showToast={showToast}
// //                 />
// //               )}
              
// //               {view === 'forgotPassword' && (
// //                 <ForgotPassword 
// //                   key="forgotPassword"
// //                   onGoBack={() => setView('login')}
// //                   showToast={showToast}
// //                 />
// //               )}
// //             </AnimatePresence>
// //           </CardContent>
// //         </Card>
// //       </div>
      
// //       {/* Theme Switcher */}
// //       <ThemeSwitcher position="bottom-right" />
      
// //       {/* Footer */}
// //       <div className="mt-8 text-center text-neutral-400 dark:text-neutral-600 text-xs">
// //         &copy; {new Date().getFullYear()} oporify. All rights reserved.
// //       </div>
      
// //       {/* Toast notification */}
// //       <Toast 
// //         show={toast.show}
// //         message={toast.message}
// //         type={toast.type}
// //         onClose={closeToast}
// //         position="bottom-center"
// //       />
// //     </div>
// //   );
// // };

// // export default AuthContainer;

// import React, { useState } from 'react';
// import { AnimatePresence } from 'framer-motion';

// import Toast from '../ui/Toast';
// import Login from './Login';
// import Register from './Register';
// import ForgotPassword from './ForgotPassword';
// import Logo from '../ui/Logo';
// import ThemeSwitcher from '../ui/ThemeSwitcher';
// import { Card, CardContent } from '../ui/Card';
// import { useTheme } from '../../contexts/ThemeContext'; // Import the theme context

// const AuthContainer = () => {
//   // State to manage which form is currently active
//   const [view, setView] = useState('login'); // 'login', 'register', or 'forgotPassword'
//   const [toast, setToast] = useState({ 
//     show: false, 
//     message: '', 
//     type: 'success' 
//   });
  
//   // Get theme context
//   const { isDarkMode } = useTheme();
  
//   // Function to display toast messages
//   const showToast = (message, type = 'success') => {
//     setToast({ show: true, message, type });
//   };
  
//   // Handler to close toast
//   const closeToast = () => {
//     setToast(prev => ({ ...prev, show: false }));
//   };

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-neutral-50 dark:bg-neutral-900 p-6 transition-colors duration-300">
//       <div 
//         className="w-full max-w-lg relative"
//         style={{ perspective: '1000px' }}
//       >
//         {/* Logo */}
//         <div className="text-center mb-6">
//           <div className="inline-flex items-center">
//             <Logo />
//             <span className="text-xl font-medium text-neutral-800 dark:text-neutral-200 ml-2">oporify</span>
//           </div>
//         </div>

//         {/* Auth Container Box */}
//         <Card className="p-8 overflow-hidden">
//           {view !== 'forgotPassword' && (
//             <div className="mb-6 text-center">
//               {/* Updated to use theme-responsive background classes */}
//               <div className="h-12 w-12 bg-primary-600 dark:bg-primary-500 rounded-md flex items-center justify-center mx-auto mb-4">
//                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-white">
//                   {view === 'login' && (
//                     <>
//                       <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
//                       <polyline points="10 17 15 12 10 7"></polyline>
//                       <line x1="15" y1="12" x2="3" y2="12"></line>
//                     </>
//                   )}
//                   {view === 'register' && (
//                     <>
//                       <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
//                       <circle cx="8.5" cy="7" r="4"></circle>
//                       <line x1="20" y1="8" x2="20" y2="14"></line>
//                       <line x1="23" y1="11" x2="17" y2="11"></line>
//                     </>
//                   )}
//                 </svg>
//               </div>
//               <h1 className="text-2xl font-medium text-neutral-800 dark:text-neutral-200 mb-2">
//                 {view === 'login' && 'Welcome back'}
//                 {view === 'register' && 'Create account'}
//               </h1>
//               <p className="text-neutral-500 dark:text-neutral-400 text-sm">
//                 {view === 'login' && 'Sign in to continue to your account'}
//                 {view === 'register' && 'Fill in your details to get started'}
//               </p>
//             </div>
//           )}
          
//           {/* Form Container with AnimatePresence for smooth transitions */}
//           <CardContent className="p-0">
//             <AnimatePresence mode="wait">
//               {view === 'login' && (
//                 <Login 
//                   key="login"
//                   onToggleForm={() => setView('register')} 
//                   onForgotPassword={() => setView('forgotPassword')}
//                   showToast={showToast}
//                 />
//               )}
              
//               {view === 'register' && (
//                 <Register 
//                   key="register"
//                   onToggleForm={() => setView('login')}
//                   showToast={showToast}
//                 />
//               )}
              
//               {view === 'forgotPassword' && (
//                 <ForgotPassword 
//                   key="forgotPassword"
//                   onGoBack={() => setView('login')}
//                   showToast={showToast}
//                 />
//               )}
//             </AnimatePresence>
//           </CardContent>
//         </Card>
//       </div>
      
//       {/* Theme Switcher */}
//       <ThemeSwitcher position="bottom-right" />
      
//       {/* Footer */}
//       <div className="mt-8 text-center text-neutral-400 dark:text-neutral-600 text-xs">
//         &copy; {new Date().getFullYear()} oporify. All rights reserved.
//       </div>
      
//       {/* Toast notification */}
//       <Toast 
//         show={toast.show}
//         message={toast.message}
//         type={toast.type}
//         onClose={closeToast}
//         position="bottom-center"
//       />
//     </div>
//   );
// };

// export default AuthContainer;

import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';

import Toast from '../ui/Toast';
import Login from './Login';
import Register from './Register';
import ForgotPassword from './ForgotPassword';
import Logo from '../ui/Logo';
import ThemeSwitcher from '../ui/ThemeSwitcher';
import { Card, CardContent } from '../ui/Card';

const AuthContainer = () => {
  // State to manage which form is currently active
  const [view, setView] = useState('login'); // 'login', 'register', or 'forgotPassword'
  const [toast, setToast] = useState({ 
    show: false, 
    message: '', 
    type: 'success' 
  });
  
  // Function to display toast messages
  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
  };
  
  // Handler to close toast
  const closeToast = () => {
    setToast(prev => ({ ...prev, show: false }));
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-neutral-50 dark:bg-neutral-900 p-6 transition-colors duration-300">
      <div 
        className="w-full max-w-lg relative"
        style={{ perspective: '1000px' }}
      >
        {/* Logo */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center">
            <Logo />
            <span className="text-xl font-medium text-neutral-800 dark:text-neutral-200 ml-2">oporify</span>
          </div>
        </div>

        {/* Auth Container Box */}
        <Card className="p-8 overflow-hidden">
          {view !== 'forgotPassword' && (
            <div className="mb-6 text-center">
              {/* Using the new auth-icon-container class */}
              <div className="auth-icon-container">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                  {view === 'login' && (
                    <>
                      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
                      <polyline points="10 17 15 12 10 7"></polyline>
                      <line x1="15" y1="12" x2="3" y2="12"></line>
                    </>
                  )}
                  {view === 'register' && (
                    <>
                      <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                      <circle cx="8.5" cy="7" r="4"></circle>
                      <line x1="20" y1="8" x2="20" y2="14"></line>
                      <line x1="23" y1="11" x2="17" y2="11"></line>
                    </>
                  )}
                </svg>
              </div>
              <h1 className="text-2xl font-medium text-neutral-800 dark:text-neutral-200 mb-2">
                {view === 'login' && 'Welcome back'}
                {view === 'register' && 'Create account'}
              </h1>
              <p className="text-neutral-500 dark:text-neutral-400 text-sm">
                {view === 'login' && 'Sign in to continue to your account'}
                {view === 'register' && 'Fill in your details to get started'}
              </p>
            </div>
          )}
          
          {/* Form Container with AnimatePresence for smooth transitions */}
          <CardContent className="p-0">
            <AnimatePresence mode="wait">
              {view === 'login' && (
                <Login 
                  key="login"
                  onToggleForm={() => setView('register')} 
                  onForgotPassword={() => setView('forgotPassword')}
                  showToast={showToast}
                />
              )}
              
              {view === 'register' && (
                <Register 
                  key="register"
                  onToggleForm={() => setView('login')}
                  showToast={showToast}
                />
              )}
              
              {view === 'forgotPassword' && (
                <ForgotPassword 
                  key="forgotPassword"
                  onGoBack={() => setView('login')}
                  showToast={showToast}
                />
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </div>
      
      {/* Theme Switcher */}
      <ThemeSwitcher position="bottom-right" />
      
      {/* Footer */}
      <div className="mt-8 text-center text-neutral-400 dark:text-neutral-600 text-xs">
        &copy; {new Date().getFullYear()} oporify. All rights reserved.
      </div>
      
      {/* Toast notification */}
      <Toast 
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={closeToast}
        position="bottom-center"
      />
    </div>
  );
};

export default AuthContainer;