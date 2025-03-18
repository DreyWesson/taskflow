// import React, { useState, useEffect } from 'react';
// import { useSearchParams, useNavigate } from 'react-router-dom';
// import ResetPasswordForm from './ResetPasswordForm';
// import Toast from './Toast';

// const ResetPasswordPage = () => {
//   const [searchParams] = useSearchParams();
//   const navigate = useNavigate();
//   const [token, setToken] = useState('');
//   const [isTokenValid, setIsTokenValid] = useState(false);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

//   useEffect(() => {
//     const tokenFromUrl = searchParams.get('token');
    
//     if (!tokenFromUrl) {
//       setError('Reset token is missing');
//       setIsLoading(false);
//       return;
//     }
    
//     setToken(tokenFromUrl);
    
//     // Simulate validating the token with an API call
//     const validateToken = async () => {
//       try {
//         // In a real app, you would make an API call here to validate the token
//         await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API delay
        
//         // For demo purposes, we'll assume the token is valid if it's at least 10 chars
//         if (tokenFromUrl.length >= 10) {
//           setIsTokenValid(true);
//         } else {
//           setError('Invalid or expired token');
//         }
//       } catch (err) {
//         setError('Failed to validate reset token');
//       } finally {
//         setIsLoading(false);
//       }
//     };
    
//     validateToken();
//   }, [searchParams]);

//   const showToast = (message, type = 'success') => {
//     setToast({ show: true, message, type });
//   };

//   const handleResetSuccess = () => {
//     navigate('/login');
//   };

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
//       <div className="w-full max-w-md">
//         {/* Logo */}
//         <div className="text-center mb-8">
//           <div className="inline-flex items-center">
//             <div className="h-8 w-8 bg-gray-800 rounded-md flex items-center justify-center mr-2">
//               <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
//                 <path d="M18 8h1a4 4 0 0 1 0 8h-1"></path>
//                 <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path>
//                 <line x1="6" y1="1" x2="6" y2="4"></line>
//                 <line x1="10" y1="1" x2="10" y2="4"></line>
//                 <line x1="14" y1="1" x2="14" y2="4"></line>
//               </svg>
//             </div>
//             <span className="text-xl font-medium text-gray-800">oporify</span>
//           </div>
//         </div>

//         <div className="bg-white p-8 rounded-md shadow-sm border border-gray-100">
//           {isLoading ? (
//             <div className="flex flex-col items-center justify-center py-8">
//               <svg className="animate-spin h-8 w-8 text-gray-500 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//               </svg>
//               <p className="text-gray-500">Validating your reset link...</p>
//             </div>
//           ) : error ? (
//             <div className="text-center py-8">
//               <div className="h-16 w-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
//                 <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
//                 </svg>
//               </div>
//               <h2 className="text-lg font-medium text-gray-800 mb-2">Invalid Reset Link</h2>
//               <p className="text-gray-500 text-sm mb-6">{error}</p>
//               <button
//                 onClick={() => navigate('/forgot-password')}
//                 className="text-white bg-gray-800 px-4 py-2 rounded-md hover:bg-gray-900 transition-colors"
//               >
//                 Request a new link
//               </button>
//             </div>
//           ) : (
//             <ResetPasswordForm 
//               token={token}
//               onSuccess={handleResetSuccess}
//               showToast={showToast}
//             />
//           )}
//         </div>
//       </div>
      
//       <div className="mt-8 text-center text-gray-400 text-xs">
//         &copy; {new Date().getFullYear()} oporify. All rights reserved.
//       </div>
      
//       <Toast 
//         show={toast.show}
//         message={toast.message}
//         type={toast.type}
//         onClose={() => setToast({ ...toast, show: false })}
//       />
//     </div>
//   );
// };

// export default ResetPasswordPage;
import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import ResetPasswordForm from './ResetPasswordForm';
import Toast from './Toast';
import Logo from '../../../utils/Logo';
// import Logo from './Logo'; // Import the Logo component

const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [token, setToken] = useState('');
  const [isTokenValid, setIsTokenValid] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  useEffect(() => {
    const tokenFromUrl = searchParams.get('token');
    
    if (!tokenFromUrl) {
      setError('Reset token is missing');
      setIsLoading(false);
      return;
    }
    
    setToken(tokenFromUrl);
    
    // Simulate validating the token with an API call
    const validateToken = async () => {
      try {
        // In a real app, you would make an API call here to validate the token
        await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API delay
        
        // For demo purposes, we'll assume the token is valid if it's at least 10 chars
        if (tokenFromUrl.length >= 10) {
          setIsTokenValid(true);
        } else {
          setError('Invalid or expired token');
        }
      } catch (err) {
        setError('Failed to validate reset token');
      } finally {
        setIsLoading(false);
      }
    };
    
    validateToken();
  }, [searchParams]);

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
  };

  const handleResetSuccess = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-md">
        {/* Logo in header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center">
            {/* <Logo size="md" /> */}
            <Logo 
        bgColor="#FFFFFF"      // White background
        fgColor="#000000"      // Black foreground (O and triangle)
        triangleStrokeColor="#666666"  // Gray stroke for visibility
        size="md"              // Medium size (32px)
      />
            <span className="text-xl font-medium text-gray-800 ml-2">oporify</span>
          </div>
        </div>

        <div className="bg-white p-8 rounded-md shadow-sm border border-gray-100">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-8">
              <svg className="animate-spin h-8 w-8 text-gray-500 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <p className="text-gray-500">Validating your reset link...</p>
            </div>
          ) : error ? (
            <div className="text-center py-8">
              <div className="flex justify-center mb-6">
                <Logo size="lg" />
              </div>
              <h2 className="text-lg font-medium text-gray-800 mb-2">Invalid Reset Link</h2>
              <p className="text-gray-500 text-sm mb-6">{error}</p>
              <button
                onClick={() => navigate('/forgot-password')}
                className="text-white bg-gray-800 px-4 py-2 rounded-md hover:bg-gray-900 transition-colors"
              >
                Request a new link
              </button>
            </div>
          ) : (
            <ResetPasswordForm 
              token={token}
              onSuccess={handleResetSuccess}
              showToast={showToast}
            />
          )}
        </div>
      </div>
      
      <div className="mt-8 text-center text-gray-400 text-xs">
        &copy; {new Date().getFullYear()} oporify. All rights reserved.
      </div>
      
      <Toast 
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ ...toast, show: false })}
      />
    </div>
  );
};

export default ResetPasswordPage;