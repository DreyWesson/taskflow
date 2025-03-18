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
// //     <div className="min-h-screen flex flex-col items-center justify-center bg-neutral-50 dark:bg-neutral-50 p-6 transition-colors duration-300">
// //       <div 
// //         className="w-full max-w-lg relative"
// //         style={{ perspective: '1000px' }}
// //       >
// //         {/* Logo with improved contrast */}
// //         <div className="text-center mb-6">
// //           <div className="inline-flex items-center">
// //             <Logo />
// //             <span className="text-xl font-medium text-neutral-800 dark:text-neutral-100 ml-2">oporify</span>
// //           </div>
// //         </div>

// //         {/* Auth Container Box with enhanced shadows in dark mode */}
// //         <Card className="p-8 overflow-hidden shadow-md dark:shadow-xl transition-shadow">
// //           {view !== 'forgotPassword' && (
// //             <div className="mb-6 text-center">
// //               {/* Theme-responsive centered icon container */}
// //               <div className="flex justify-center mb-4">
// //                 <div className="auth-icon-container">
// //                   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
// //                     {view === 'login' && (
// //                       <>
// //                         <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
// //                         <polyline points="10 17 15 12 10 7"></polyline>
// //                         <line x1="15" y1="12" x2="3" y2="12"></line>
// //                       </>
// //                     )}
// //                     {view === 'register' && (
// //                       <>
// //                         <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
// //                         <circle cx="8.5" cy="7" r="4"></circle>
// //                         <line x1="20" y1="8" x2="20" y2="14"></line>
// //                         <line x1="23" y1="11" x2="17" y2="11"></line>
// //                       </>
// //                     )}
// //                   </svg>
// //                 </div>
// //               </div>
// //               {/* Improved text contrast for dark mode */}
// //               <h1 className="text-2xl font-medium text-neutral-800 dark:text-neutral-100 mb-2">
// //                 {view === 'login' && 'Welcome back'}
// //                 {view === 'register' && 'Create account'}
// //               </h1>
// //               <p className="text-neutral-600 dark:text-neutral-400 text-sm">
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
      
// //       {/* Footer - improved contrast */}
// //       <div className="mt-8 text-center text-neutral-400 dark:text-neutral-500 text-xs">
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

// const AuthContainer = () => {
//   // State to manage which form is currently active
//   const [view, setView] = useState('login'); // 'login', 'register', or 'forgotPassword'
//   const [toast, setToast] = useState({ 
//     show: false, 
//     message: '', 
//     type: 'success' 
//   });
  
//   // Function to display toast messages
//   const showToast = (message, type = 'success') => {
//     setToast({ show: true, message, type });
//   };
  
//   // Handler to close toast
//   const closeToast = () => {
//     setToast(prev => ({ ...prev, show: false }));
//   };

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-neutral-50 dark:bg-black p-6 transition-colors duration-300">
//       <div 
//         className="w-full max-w-lg relative"
//         style={{ perspective: '1000px' }}
//       >
//         {/* Logo */}
//         <div className="text-center mb-6">
//           <div className="inline-flex items-center">
//             <Logo />
//             <span className="text-xl font-medium text-neutral-800 dark:text-neutral-600 ml-2">oporify</span>
//           </div>
//         </div>

//         {/* Auth Container Box */}
//         <Card className="p-8 overflow-hidden shadow-md dark:shadow-xl dark:bg-neutral-50 transition-all">
//           {view !== 'forgotPassword' && (
//             <div className="mb-6 text-center">
//               {/* Properly centered icon container */}
//               <div className="flex justify-center mb-4">
//                 <div className="auth-icon-container h-12 w-12 rounded-md flex items-center justify-center bg-primary-800 dark:bg-primary-600 text-white transition-colors duration-300">
//                   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
//                     {view === 'login' && (
//                       <>
//                         <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
//                         <polyline points="10 17 15 12 10 7"></polyline>
//                         <line x1="15" y1="12" x2="3" y2="12"></line>
//                       </>
//                     )}
//                     {view === 'register' && (
//                       <>
//                         <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
//                         <circle cx="8.5" cy="7" r="4"></circle>
//                         <line x1="20" y1="8" x2="20" y2="14"></line>
//                         <line x1="23" y1="11" x2="17" y2="11"></line>
//                       </>
//                     )}
//                   </svg>
//                 </div>
//               </div>
//               <h1 className="text-2xl font-medium text-neutral-800 dark:text-neutral-700 mb-2">
//                 {view === 'login' && 'Welcome back'}
//                 {view === 'register' && 'Create account'}
//               </h1>
//               <p className="text-neutral-500 dark:text-neutral-500 text-sm">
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
//       <div className="mt-8 text-center text-neutral-400 dark:text-neutral-500 text-xs">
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
        {/* Logo with improved contrast */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center">
            <Logo />
            <span className="text-xl font-medium text-neutral-800 dark:text-neutral-600 ml-2">oporify</span>
          </div>
        </div>

        {/* Auth Container Box */}
        <Card className="p-8 overflow-hidden shadow-md transition-shadow">
          {view !== 'forgotPassword' && (
            <div className="mb-6 text-center">
              {/* SVG Icon Container with explicit coloring */}
              <div className="flex justify-center mb-4">
                <div className="h-12 w-12 rounded-md flex items-center justify-center mx-auto bg-primary-800 dark:bg-primary-600 text-white transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-white">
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
              </div>
              
              {/* Header text with improved dark mode contrast */}
              <h1 className="text-2xl font-medium text-neutral-800 dark:text-neutral-100 mb-2">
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
      <div className="mt-8 text-center text-neutral-400 dark:text-neutral-500 text-xs">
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