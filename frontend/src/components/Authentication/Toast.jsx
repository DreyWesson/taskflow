import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, X } from 'lucide-react';

const Toast = ({ show, message, type, onClose }) => {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 50, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 20, x: '-50%' }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className={`fixed bottom-6 left-1/2 transform -translate-x-1/2 flex items-center space-x-2 px-4 py-3 rounded-lg shadow-lg ${
            type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'
          }`}
          style={{ minWidth: '300px', maxWidth: '90%' }}
        >
          {type === 'success' ? (
            <CheckCircle size={20} className="text-green-500 flex-shrink-0" />
          ) : (
            <XCircle size={20} className="text-red-500 flex-shrink-0" />
          )}
          <span className="flex-1">{message}</span>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 rounded-full p-1 hover:bg-gray-200 transition-colors flex-shrink-0"
          >
            <X size={16} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;