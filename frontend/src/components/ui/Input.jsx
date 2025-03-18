// src/components/ui/Input.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';

const Input = ({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  helper,
  icon,
  fullWidth = true,
  className = '',
  showPassword,
  toggleShowPassword,
  ...props
}) => {
  // Create internal state if password toggle is needed but not provided
  const [internalShowPassword, setInternalShowPassword] = useState(false);
  
  // Use provided password toggle or internal
  const passwordVisible = showPassword !== undefined ? showPassword : internalShowPassword;
  const togglePasswordVisibility = toggleShowPassword || (() => setInternalShowPassword(prev => !prev));
  
  // Determine input type based on password visibility
  const inputType = type === 'password' && passwordVisible ? 'text' : type;
  
  // Error message animation
  const errorAnimation = {
    initial: { opacity: 0, height: 0 },
    animate: { opacity: 1, height: 'auto' },
    exit: { opacity: 0, height: 0 }
  };
  
  return (
    <div className={`${fullWidth ? 'w-full' : ''} ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
          {label}
        </label>
      )}
      
      <div className={`
        flex items-center 
        ${error ? 'border-error' : 'border-neutral-300 dark:border-neutral-600'} 
        ${type === 'underline' ? 'border-b' : 'border rounded-input'} 
        bg-form-input-bg
        py-2 px-3
        transition-colors duration-300 
        focus-within:border-primary-700 dark:focus-within:border-primary-500
      `}>
        {icon && (
          <span className={`mr-2 ${error ? 'text-error' : 'text-neutral-400 dark:text-neutral-500'}`}>
            {icon}
          </span>
        )}
        
        <input
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="
            appearance-none 
            bg-transparent 
            border-none 
            w-full 
            text-neutral-700 dark:text-neutral-200
            py-1 
            leading-tight 
            focus:outline-none
          "
          {...props}
        />
        
        {type === 'password' && (
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="text-neutral-400 hover:text-neutral-600 dark:text-neutral-500 dark:hover:text-neutral-300 focus:outline-none"
          >
            {passwordVisible ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      
      {(error || helper) && (
        <motion.div
          {...errorAnimation}
          className={`flex items-center text-xs mt-1 ${error ? 'text-error' : 'text-neutral-500 dark:text-neutral-400'}`}
        >
          {error && <AlertCircle size={12} className="mr-1" />}
          <span>{error || helper}</span>
        </motion.div>
      )}
    </div>
  );
};

export default Input;