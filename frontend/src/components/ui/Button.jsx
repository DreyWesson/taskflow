import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Button = ({
  children,
  variant = 'primary',
  size = 'default',
  isLoading = false,
  icon = null,
  iconPosition = 'right',
  className = '',
  ...props
}) => {
  // Define variant classes
  const variants = {
    primary: 'bg-primary-800 hover:bg-primary-900 dark:bg-primary-600 dark:hover:bg-primary-500 text-white',
    secondary: 'bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-700 dark:hover:bg-neutral-600 text-neutral-700 dark:text-neutral-200',
    ghost: 'bg-transparent hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-300',
    danger: 'bg-error hover:bg-error-dark text-white',
  };

  // Define size classes
  const sizes = {
    small: 'px-3 py-1 text-sm',
    default: 'px-6 py-2',
    large: 'px-8 py-3 text-lg',
  };

  // Determine if we should render a custom icon or the default arrow
  const renderIcon = () => {
    if (isLoading) return null;
    
    if (icon === 'arrow') {
      return <ArrowRight size={16} className={iconPosition === 'left' ? 'mr-2' : 'ml-2'} />;
    }
    
    if (icon) {
      return React.cloneElement(icon, {
        className: iconPosition === 'left' ? 'mr-2' : 'ml-2',
      });
    }
    
    return null;
  };

  return (
    <motion.button
      className={`flex items-center justify-center rounded-md transition-colors duration-300 ${variants[variant]} ${sizes[size]} ${className} ${isLoading ? 'opacity-75 cursor-not-allowed' : ''}`}
      whileHover={{ scale: isLoading ? 1 : 1.02 }}
      whileTap={{ scale: isLoading ? 1 : 0.98 }}
      disabled={isLoading}
      {...props}
    >
      {isLoading ? (
        <svg
          className="animate-spin h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
      ) : (
        <>
          {iconPosition === 'left' && renderIcon()}
          <span>{children}</span>
          {iconPosition === 'right' && renderIcon()}
        </>
      )}
    </motion.button>
  );
};

export default Button;