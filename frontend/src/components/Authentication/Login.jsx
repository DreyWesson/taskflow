import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Lock, AlertCircle } from 'lucide-react';

const Login = ({ onToggleForm, showToast }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};
    
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email address is invalid';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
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
      
      showToast('Successfully logged in!', 'success');
      console.log('Login with:', { email, password });
      
      // Reset form
      setEmail('');
      setPassword('');
    } catch (error) {
      showToast('Failed to login. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, rotateY: -10 }}
      animate={{ opacity: 1, rotateY: 0 }}
      exit={{ opacity: 0, rotateY: 10 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="w-full"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <div className={`flex items-center border-b ${errors.email ? 'border-red-400' : 'border-gray-300'} py-2 transition-colors duration-300`}>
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
        
        <div>
          <div className={`flex items-center border-b ${errors.password ? 'border-red-400' : 'border-gray-300'} py-2 transition-colors duration-300`}>
            <Lock size={18} className={`${errors.password ? 'text-red-400' : 'text-gray-400'} mr-2`} />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) {
                  setErrors({...errors, password: null});
                }
              }}
              className="appearance-none bg-transparent border-none w-full text-gray-700 mr-3 py-1 px-2 leading-tight focus:outline-none"
            />
          </div>
          {errors.password && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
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
            className={`flex items-center justify-center text-white bg-blue-500 px-6 py-2 rounded-full hover:bg-blue-600 transition-colors ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
            disabled={isSubmitting}
            whileHover={{ scale: isSubmitting ? 1 : 1.03 }}
            whileTap={{ scale: isSubmitting ? 1 : 0.97 }}
          >
            {isSubmitting ? (
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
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
            className="text-sm text-gray-500 hover:text-gray-700"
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
          className="text-sm text-blue-500 hover:text-blue-700 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Forgot password?
        </motion.button>
      </div>
    </motion.div>
  );
};

export default Login;