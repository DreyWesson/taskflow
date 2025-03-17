// AuthContainer.jsx
import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Login from './Login';
import Register from './Register';
import Toast from './Toast';

const AuthContainer = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [toast, setToast] = useState({ show: false, message: '', type: '' });
  
  const toggleForm = () => {
    setIsLogin(!isLogin);
  };
  
  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: '', type: '' });
    }, 5000);
  };
  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div 
        className="w-full max-w-lg relative"
        style={{
          perspective: '1000px'
        }}
      >
        <div 
          className="bg-white p-10 rounded-xl shadow-lg overflow-hidden"
          style={{
            boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05), 0 8px 10px -6px rgba(0,0,0,0.02)'
          }}
        >
          <div className="mb-4 text-center">
            <div className="h-12 w-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-white">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <h1 className="text-3xl font-light text-gray-800">
              {isLogin ? 'Welcome back' : 'Create account'}
            </h1>
            <p className="text-gray-500 mt-2">
              {isLogin ? 'Sign in to continue to your account' : 'Fill in your details to get started'}
            </p>
          </div>
          
          <AnimatePresence mode="wait">
            {isLogin ? (
              <Login key="login" onToggleForm={toggleForm} showToast={showToast} />
            ) : (
              <Register key="register" onToggleForm={toggleForm} showToast={showToast} />
            )}
          </AnimatePresence>
        </div>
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

export default AuthContainer;
