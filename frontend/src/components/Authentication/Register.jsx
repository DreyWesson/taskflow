import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Lock, User, AlertCircle } from 'lucide-react';

const Register = ({ onToggleForm, showToast }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};
    
    if (!name) {
      newErrors.name = 'Name is required';
    }
    
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email address is invalid';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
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
      
      showToast('Account created successfully!', 'success');
      console.log('Register with:', { name, email, password });
      
      // Reset form
      setName('');
      setEmail('');
      setPassword('');
    } catch (error) {
      showToast('Failed to create account. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, rotateY: 10 }}
      animate={{ opacity: 1, rotateY: 0 }}
      exit={{ opacity: 0, rotateY: -10 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="w-full"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <div className={`flex items-center border-b ${errors.name ? 'border-red-400' : 'border-gray-300'} py-2 transition-colors duration-300`}>
            <User size={18} className={`${errors.name ? 'text-red-400' : 'text-gray-400'} mr-2`} />
            <input
              type="text"
              placeholder="Full name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) {
                  setErrors({...errors, name: null});
                }
              }}
              className="appearance-none bg-transparent border-none w-full text-gray-700 mr-3 py-1 px-2 leading-tight focus:outline-none"
            />
          </div>
          {errors.name && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="flex items-center text-red-500 text-xs mt-1"
            >
              <AlertCircle size={12} className="mr-1" />
              <span>{errors.name}</span>
            </motion.div>
          )}
        </div>
        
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
          
          <div className="flex items-center justify-between mt-1">
            {errors.password ? (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="flex items-center text-red-500 text-xs"
              >
                <AlertCircle size={12} className="mr-1" />
                <span>{errors.password}</span>
              </motion.div>
            ) : (
              <p className="text-xs text-gray-500">Must be at least 8 characters</p>
            )}
            
            <div className="flex items-center space-x-1 ml-2">
              <div className={`h-1 w-6 rounded-full ${password.length > 0 ? 'bg-red-400' : 'bg-gray-200'}`}></div>
              <div className={`h-1 w-6 rounded-full ${password.length >= 4 ? 'bg-yellow-400' : 'bg-gray-200'}`}></div>
              <div className={`h-1 w-6 rounded-full ${password.length >= 8 ? 'bg-green-400' : 'bg-gray-200'}`}></div>
            </div>
          </div>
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
                <span>Create account</span>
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
            Already have an account?
          </motion.button>
        </div>
      </form>
      
      <div className="mt-6 text-center text-xs text-gray-500">
        <p>By creating an account, you agree to our</p>
        <p className="mt-1">
          <a href="#" className="text-blue-500 hover:underline">Terms of Service</a>
          {' and '}
          <a href="#" className="text-blue-500 hover:underline">Privacy Policy</a>
        </p>
      </div>
    </motion.div>
  );
};

export default Register;