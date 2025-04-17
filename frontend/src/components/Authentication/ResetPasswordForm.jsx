// export default ResetPasswordForm;
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Lock, AlertCircle, Check, Eye, EyeOff } from 'lucide-react';
import Logo from '../../../utils/Logo';
import Button from '../ui/Button';
import Input from '../ui/Input';

const ResetPasswordForm = ({ token, onSuccess, showToast }) => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const validatePassword = (value) => {
    if (value.length < 8) {
      return 'Password must be at least 8 characters';
    }
    if (!/[A-Z]/.test(value)) {
      return 'Password must contain at least one uppercase letter';
    }
    if (!/[a-z]/.test(value)) {
      return 'Password must contain at least one lowercase letter';
    }
    if (!/[0-9]/.test(value)) {
      return 'Password must contain at least one number';
    }
    if (!/[^A-Za-z0-9]/.test(value)) {
      return 'Password must contain at least one special character';
    }
    return null;
  };

  const validate = () => {
    const newErrors = {};
    
    const passwordError = validatePassword(password);
    if (passwordError) {
      newErrors.password = passwordError;
    }
    
    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) return;
    
    setIsSubmitting(true);
    
    try {
      // Simulate API call to reset password using the token
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setIsCompleted(true);
      showToast('Your password has been reset successfully', 'success');
    } catch (error) {
      showToast('Failed to reset your password. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Calculate password strength
  const getPasswordStrength = (pwd) => {
    if (!pwd) return 0;
    let strength = 0;
    
    // Length
    if (pwd.length >= 8) strength += 1;
    
    // Uppercase
    if (/[A-Z]/.test(pwd)) strength += 1;
    
    // Lowercase
    if (/[a-z]/.test(pwd)) strength += 1;
    
    // Numbers
    if (/[0-9]/.test(pwd)) strength += 1;
    
    // Special characters
    if (/[^A-Za-z0-9]/.test(pwd)) strength += 1;
    
    return strength;
  };
  
  const passwordStrength = getPasswordStrength(password);
  
  const getStrengthLabel = (strength) => {
    if (strength === 0) return '';
    if (strength === 1) return 'Weak';
    if (strength === 2) return 'Fair';
    if (strength === 3) return 'Good';
    if (strength === 4) return 'Strong';
    return 'Very Strong';
  };
  
  const getStrengthColor = (strength) => {
    if (strength === 0) return 'bg-neutral-200 dark:bg-neutral-700';
    if (strength === 1) return 'bg-red-500';
    if (strength === 2) return 'bg-orange-500';
    if (strength === 3) return 'bg-yellow-500';
    if (strength === 4) return 'bg-green-500';
    return 'bg-green-600';
  };

  if (isCompleted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="text-center"
      >
        <div className="flex flex-col items-center justify-center mb-6">
          <Logo size="lg" />
        </div>
        
        <h2 className="text-lg font-medium text-neutral-800 dark:text-neutral-200 mb-2">
          Password reset complete
        </h2>
        
        <p className="text-neutral-500 dark:text-neutral-400 text-sm mb-8">
          Your password has been reset successfully.<br />
          You can now use your new password to log in.
        </p>
        
        <Button
          type="button"
          variant="primary"
          onClick={onSuccess}
          icon="arrow"
        >
          Go to login
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="w-full"
    >
      <div className="mb-6 text-center">
        <div className="flex justify-center mb-4">
          <Logo size="lg" />
        </div>
        <h2 className="text-lg font-medium text-neutral-800 dark:text-neutral-200 mb-2">
          Create new password
        </h2>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          Your new password must be different from previous passwords
        </p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
            Password
          </label>
          <div className={`flex items-center border-b ${
              errors.password ? 'border-red-400' : 'border-neutral-300 dark:border-neutral-600'
            } py-2 transition-colors duration-300 focus-within:border-primary-700 dark:focus-within:border-primary-500`}>
            <Lock 
              size={18} 
              className={`${
                errors.password ? 'text-red-400' : 'text-neutral-400 dark:text-neutral-500'
              } mr-2`} 
            />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter new password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) {
                  setErrors({...errors, password: null});
                }
                if (confirmPassword && e.target.value !== confirmPassword) {
                  setErrors({...errors, confirmPassword: 'Passwords do not match'});
                } else if (confirmPassword) {
                  setErrors({...errors, confirmPassword: null});
                }
              }}
              className="appearance-none bg-transparent border-none w-full text-neutral-700 dark:text-neutral-200 mr-3 py-1 leading-tight focus:outline-none placeholder-neutral-400 dark:placeholder-neutral-500"
            />
            <button
              type="button"
              className="text-neutral-400 dark:text-neutral-500 hover:text-neutral-600 dark:hover:text-neutral-300 focus:outline-none"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          
          {/* Password strength indicator */}
          <div className="mt-2">
            <div className="flex justify-between items-center mb-1">
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((index) => (
                  <div 
                    key={index}
                    className={`h-1 w-6 rounded-full ${index <= passwordStrength ? getStrengthColor(passwordStrength) : 'bg-neutral-200 dark:bg-neutral-700'}`}
                  ></div>
                ))}
              </div>
              <span className="text-xs text-neutral-500 dark:text-neutral-400">
                {getStrengthLabel(passwordStrength)}
              </span>
            </div>
            
            {errors.password ? (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="flex items-center text-red-500 text-xs mt-1"
              >
                <AlertCircle size={12} className="mr-1" />
                <span>{errors.password}</span>
              </motion.div>
            ) : (
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Use 8+ characters with a mix of uppercase, lowercase, numbers, and symbols
              </p>
            )}
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
            Confirm Password
          </label>
          <div className={`flex items-center border-b ${
              errors.confirmPassword ? 'border-red-400' : 'border-neutral-300 dark:border-neutral-600'
            } py-2 transition-colors duration-300 focus-within:border-primary-700 dark:focus-within:border-primary-500`}>
            <Lock 
              size={18} 
              className={`${
                errors.confirmPassword ? 'text-red-400' : 'text-neutral-400 dark:text-neutral-500'
              } mr-2`}
            />
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                if (errors.confirmPassword && e.target.value === password) {
                  setErrors({...errors, confirmPassword: null});
                }
              }}
              className="appearance-none bg-transparent border-none w-full text-neutral-700 dark:text-neutral-200 mr-3 py-1 leading-tight focus:outline-none placeholder-neutral-400 dark:placeholder-neutral-500"
            />
            <button
              type="button"
              className="text-neutral-400 dark:text-neutral-500 hover:text-neutral-600 dark:hover:text-neutral-300 focus:outline-none"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          
          {errors.confirmPassword && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="flex items-center text-red-500 text-xs mt-1"
            >
              <AlertCircle size={12} className="mr-1" />
              <span>{errors.confirmPassword}</span>
            </motion.div>
          )}
        </div>
        
        <div className="pt-2">
          <Button
            type="submit"
            variant="primary"
            isLoading={isSubmitting}
            disabled={isSubmitting}
            icon="arrow"
            className="w-full"
          >
            Reset password
          </Button>
        </div>
      </form>
    </motion.div>
  );
};

export default ResetPasswordForm;