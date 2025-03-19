// src/components/ui/Card.jsx
import React from 'react';
import { motion } from 'framer-motion';

// Card wrapper component
// export const Card = ({ 
//   children, 
//   className = '',
//   animate = false,
//   ...props 
// }) => {
//   const baseClasses = "bg-white dark:bg-neutral-800 border border-neutral-100 dark:border-neutral-700 rounded-card shadow-card";
  
//   return animate ? (
//     <motion.div
//       initial={{ opacity: 0, y: 10 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, y: -10 }}
//       transition={{ duration: 0.3 }}
//       className={`${baseClasses} ${className}`}
//       {...props}
//     >
//       {children}
//     </motion.div>
//   ) : (
//     <div className={`${baseClasses} ${className}`} {...props}>
//       {children}
//     </div>
//   );
// };
export const Card = ({
  children,
  className = '',
  animate = false,
  bordered = true, // Add this parameter
  ...props
}) => {
  const baseClasses = `bg-white dark:bg-neutral-800 ${bordered ? 'border border-neutral-100 dark:border-neutral-700' : ''} rounded-card shadow-card`;
  
  return animate ? (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className={`${baseClasses} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  ) : (
    <div className={`${baseClasses} ${className}`} {...props}>
      {children}
    </div>
  );
};

// Card header component
export const CardHeader = ({ 
  children, 
  className = '',
  ...props 
}) => {
  return (
    <div className={`p-6 ${className}`} {...props}>
      {children}
    </div>
  );
};

// Card title component
export const CardTitle = ({ 
  children, 
  className = '',
  ...props 
}) => {
  return (
    <h3 className={`text-xl font-medium text-neutral-800 dark:text-neutral-200 ${className}`} {...props}>
      {children}
    </h3>
  );
};

// Card description component
export const CardDescription = ({ 
  children, 
  className = '',
  ...props 
}) => {
  return (
    <p className={`text-sm text-neutral-500 dark:text-neutral-400 mt-1 ${className}`} {...props}>
      {children}
    </p>
  );
};

// Card content component
export const CardContent = ({ 
  children, 
  className = '',
  ...props 
}) => {
  return (
    <div className={`p-6 pt-0 ${className}`} {...props}>
      {children}
    </div>
  );
};

// Card footer component
export const CardFooter = ({ 
  children, 
  className = '',
  bordered = true,
  ...props 
}) => {
  return (
    <div 
      className={`
        p-6 
        ${bordered ? 'border-t border-neutral-100 dark:border-neutral-700' : ''} 
        ${className}
      `} 
      {...props}
    >
      {children}
    </div>
  );
};

// Card group for stacking multiple cards with spacing
export const CardGroup = ({ 
  children, 
  className = '',
  spacing = 'medium',
  ...props 
}) => {
  const spacingClasses = {
    small: 'space-y-2',
    medium: 'space-y-4',
    large: 'space-y-6',
  };
  
  return (
    <div className={`${spacingClasses[spacing] || spacingClasses.medium} ${className}`} {...props}>
      {children}
    </div>
  );
};