// src/components/ui/Toast.jsx
import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from 'lucide-react';

const Toast = ({
  show,
  message,
  type = 'success',
  duration = 5000,
  position = 'bottom-center',
  onClose,
}) => {
  // Close toast after duration
  useEffect(() => {
    if (show && duration !== null) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      
      return () => clearTimeout(timer);
    }
  }, [show, duration, onClose]);

  // Toast variants based on type
  const toastVariants = {
    success: {
      icon: <CheckCircle size={20} />,
      classes: 'bg-success-light text-success-dark border-l-4 border-success',
    },
    error: {
      icon: <AlertCircle size={20} />,
      classes: 'bg-error-light text-error-dark border-l-4 border-error',
    },
    warning: {
      icon: <AlertTriangle size={20} />,
      classes: 'bg-warning-light text-warning-dark border-l-4 border-warning',
    },
    info: {
      icon: <Info size={20} />,
      classes: 'bg-info-light text-info-dark border-l-4 border-info',
    },
  };

  // Position classes
  const positionClasses = {
    'top-left': 'top-4 left-4',
    'top-center': 'top-4 left-1/2 -translate-x-1/2',
    'top-right': 'top-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2',
    'bottom-right': 'bottom-4 right-4',
  };

  // Animation variants
  const variants = {
    initial: {
      opacity: 0,
      y: position.includes('top') ? -20 : 20,
    },
    animate: {
      opacity: 1,
      y: 0,
    },
    exit: {
      opacity: 0,
      y: position.includes('top') ? -20 : 20,
    },
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial="initial"
          animate="animate"
          exit="exit"
          variants={variants}
          transition={{ duration: 0.3 }}
          className={`
            fixed z-50 ${positionClasses[position]}
            shadow-lg rounded-md overflow-hidden
            max-w-md w-full md:w-auto
          `}
        >
          <div className={`
            flex items-center p-4
            ${toastVariants[type]?.classes || toastVariants.info.classes}
          `}>
            <div className="flex-shrink-0 mr-3">
              {toastVariants[type]?.icon || toastVariants.info.icon}
            </div>
            
            <div className="flex-1 mr-2">
              {message}
            </div>
            
            <button
              onClick={onClose}
              className="flex-shrink-0 focus:outline-none hover:opacity-75 transition-opacity"
            >
              <X size={18} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;