import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Mail } from 'lucide-react';
import Input from '../ui/Input';
import Button from '../ui/Button';

const ForgotPassword = ({ onGoBack, showToast }) => {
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
          <h2 className="text-lg font-medium text-neutral-800 dark:text-neutral-200 mb-2">
            Check your email
          </h2>
          
          <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-8">
            We've sent a password reset link to<br />
            <span className="text-neutral-800 dark:text-neutral-200 font-medium">{email}</span>
          </p>
          
          <p className="text-neutral-500 dark:text-neutral-400 text-xs mb-6">
            Didn't receive the email? Check your spam folder or{' '}
            <button 
              className="text-primary-700 dark:text-primary-400 hover:underline"
              onClick={() => {
                setIsSubmitted(false);
                showToast('Resending password reset link...', 'info');
                setTimeout(() => {
                  showToast('Password reset link resent to your email', 'success');
                }, 2000);
              }}
            >
              resend
            </button>
          </p>
          
          <Button
            type="button"
            variant="ghost"
            size="small"
            onClick={onGoBack}
            icon={<ArrowLeft size={14} className="mr-1" />}
            iconPosition="left"
          >
            Back to login
          </Button>
        </div>
      ) : (
        <>
          <div className="mb-6 text-center">
            <h2 className="text-lg font-medium text-neutral-800 dark:text-neutral-200 mb-2">
              Reset your password
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Enter your email address and we'll send you a link to reset your password
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <div className={`flex items-center border-b ${
                errors.email
                  ? 'border-red-400'
                  : 'border-neutral-300 dark:border-neutral-600'
                } py-2 transition-colors duration-300 focus-within:border-primary-800 dark:focus-within:border-primary-500`}
              >
                <Mail
                  size={18}
                  className={`${
                    errors.email
                      ? 'text-red-400'
                      : 'text-neutral-400 dark:text-neutral-500'
                  } mr-2`}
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
                  className="appearance-none bg-transparent border-none w-full text-neutral-700 dark:text-neutral-200 mr-3 py-1 px-2 leading-tight focus:outline-none placeholder-neutral-400 dark:placeholder-neutral-500"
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
            
            <div className="flex items-center justify-between">
              <Button
                type="submit"
                variant="primary"
                isLoading={isSubmitting}
                disabled={isSubmitting}
                icon="arrow"
                className="bg-primary-800 hover:bg-primary-900 dark:bg-primary-600 dark:hover:bg-primary-500"
              >
                Send reset link
              </Button>
              
              <Button
                type="button"
                variant="ghost"
                size="small"
                onClick={onGoBack}
              >
                Back to login
              </Button>
            </div>
          </form>
        </>
      )}
    </motion.div>
  );
};

export default ForgotPassword;