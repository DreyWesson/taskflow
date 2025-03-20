import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import ResetPasswordForm from './ResetPasswordForm';
import Toast from '../ui/Toast';
import Logo from '../../../utils/Logo';
import Button from '../ui/Button';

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
    <div className="min-h-screen flex flex-col items-center justify-center bg-neutral-50 dark:bg-neutral-900 p-6 transition-colors duration-300">
      <div className="w-full max-w-md">
        {/* Logo in header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center">
            <Logo 
              bgColor="var(--color-primary-800)"
              fgColor="white"
              triangleStrokeColor="var(--color-primary-600)"
              size="md"
            />
            <span className="text-xl font-medium text-neutral-800 dark:text-neutral-200 ml-2">oporify</span>
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-800 p-8 rounded-lg shadow-md border border-neutral-100 dark:border-neutral-700 transition-all">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-8">
              <svg className="animate-spin h-8 w-8 text-primary-500 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <p className="text-neutral-500 dark:text-neutral-400">Validating your reset link...</p>
            </div>
          ) : error ? (
            <div className="text-center py-8">
              <div className="flex justify-center mb-6">
                <Logo size="lg" />
              </div>
              <h2 className="text-lg font-medium text-neutral-800 dark:text-neutral-200 mb-2">Invalid Reset Link</h2>
              <p className="text-neutral-500 dark:text-neutral-400 text-sm mb-6">{error}</p>
              <Button
                onClick={() => navigate('/forgot-password')}
                variant="primary"
              >
                Request a new link
              </Button>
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
      
      <div className="mt-8 text-center text-neutral-400 dark:text-neutral-500 text-xs">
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