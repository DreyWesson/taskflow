import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useTheme } from '../../contexts/ThemeContext';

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
  
  // Get theme context
  const { theme } = useTheme();
  
  // Function to display toast messages
  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
  };
  
  // Handler to close toast
  const closeToast = () => {
    setToast(prev => ({ ...prev, show: false }));
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-app p-6 transition-colors duration-300">
      <div 
        className="w-full max-w-lg relative"
        style={{ perspective: '1000px' }}
      >
        {/* Logo with improved contrast */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center">
            <Logo />
            <span className="text-3xl font-semibold text-neutral-800 dark:text-neutral-200 ml-2">oporify</span>
          </div>
        </div>

        {/* Auth Container Box */}
        {/* <Card className="p-8 overflow-hidden shadow-md dark:shadow-lg transition-all"> */}
        <Card bordered={false} className="p-8 overflow-hidden shadow-md dark:shadow-lg transition-all">
          {view !== 'forgotPassword' && (
            <div className="mb-6 text-center">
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