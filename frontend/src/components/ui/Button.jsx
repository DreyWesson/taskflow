// src/components/ui/Button.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Button = ({
  children,
  variant = 'primary',
  size = 'medium',
  icon,
  iconPosition = 'right',
  isLoading = false,
  fullWidth = false,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  ...props
}) => {
  // Define base styles
  const baseStyles = 'inline-flex items-center justify-center rounded-button font-medium transition-colors duration-300 focus:outline-none';
  
  // Define variant styles
  const variantStyles = {
    primary: 'bg-primary-800 text-white hover:bg-primary-900 active:bg-primary-950 focus:ring-2 focus:ring-primary-300 dark:bg-primary-700 dark:hover:bg-primary-800',
    secondary: 'bg-white border border-primary-200 text-primary-800 hover:border-primary-300 hover:bg-primary-50 active:bg-primary-100 focus:ring-2 focus:ring-primary-200 dark:bg-neutral-800 dark:border-neutral-700 dark:text-neutral-200',
    outline: 'bg-transparent border border-primary-800 text-primary-800 hover:bg-primary-50 active:bg-primary-100 focus:ring-2 focus:ring-primary-200 dark:border-primary-500 dark:text-primary-400',
    ghost: 'bg-transparent text-primary-700 hover:bg-primary-50 active:bg-primary-100 focus:ring-2 focus:ring-primary-200 dark:text-primary-400 dark:hover:bg-neutral-800',
    link: 'bg-transparent text-primary-800 hover:text-primary-900 hover:underline p-0 focus:ring-0 dark:text-primary-400',
    danger: 'bg-error text-white hover:bg-error-dark focus:ring-2 focus:ring-error-light active:bg-error-dark',
    success: 'bg-success text-white hover:bg-success-dark focus:ring-2 focus:ring-success-light active:bg-success-dark',
  };
  
  // Define size styles
  const sizeStyles = {
    small: 'text-xs px-3 py-1.5',
    medium: 'text-sm px-4 py-2',
    large: 'text-base px-6 py-3',
  };
  
  // Combine all styles
  const buttonStyles = `
    ${baseStyles} 
    ${variantStyles[variant]} 
    ${sizeStyles[size]} 
    ${fullWidth ? 'w-full' : ''} 
    ${disabled || isLoading ? 'opacity-70 cursor-not-allowed' : ''}
    ${className}
  `;
  
  // Define loading spinner
  const LoadingSpinner = () => (
    <svg className="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
  );

  // Define arrow icon with consistent size
  const Arrow = () => <ArrowRight size={size === 'small' ? 14 : size === 'large' ? 20 : 16} className="ml-2" />;
  
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      whileHover={disabled || isLoading ? {} : { scale: 1.02 }}
      whileTap={disabled || isLoading ? {} : { scale: 0.98 }}
      className={buttonStyles}
      {...props}
    >
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <>
          {icon && iconPosition === 'left' && (
            <span className="mr-2">{icon}</span>
          )}
          
          {children}
          
          {icon && iconPosition === 'right' && (
            <span className="ml-2">{icon}</span>
          )}
          
          {icon === 'arrow' && <Arrow />}
        </>
      )}
    </motion.button>
  );
};

export default Button;