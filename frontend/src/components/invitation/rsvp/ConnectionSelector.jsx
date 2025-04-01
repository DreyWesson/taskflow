import React from 'react';
import { motion } from 'framer-motion';

const ConnectionSelector = ({ value, onChange }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.05,
        delayChildren: 0.1
      }
    },
    exit: { 
      opacity: 0,
      transition: { 
        staggerChildren: 0.03,
        staggerDirection: -1
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 10, opacity: 0 },
    visible: { 
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 300, damping: 24 }
    },
    exit: { 
      y: -10, 
      opacity: 0,
      transition: { duration: 0.2 }
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium text-gray-600 dark:text-neutral-400 mb-2">
        Who are you connected to?
      </h3>
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-wrap gap-2"
      >
        <motion.button
          onClick={() => onChange('bride')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${
            value === 'bride'
              ? 'bg-pink-100 dark:bg-pink-900/40 border-2 border-pink-300 dark:border-pink-700 text-pink-800 dark:text-pink-300'
              : 'bg-pink-50 dark:bg-pink-900/20 border border-pink-200 dark:border-pink-800 hover:bg-pink-100 dark:hover:bg-pink-900/30 text-pink-800 dark:text-pink-300'
          } transition-colors`}
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="text-lg">👰</span>
          <span className="font-medium">Deborah (Bride)</span>
        </motion.button>
        
        <motion.button
          onClick={() => onChange('groom')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${
            value === 'groom'
              ? 'bg-blue-100 dark:bg-blue-900/40 border-2 border-blue-300 dark:border-blue-700 text-blue-800 dark:text-blue-300'
              : 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/30 text-blue-800 dark:text-blue-300'
          } transition-colors`}
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="text-lg">🤵</span>
          <span className="font-medium">Damilare (Groom)</span>
        </motion.button>
        
        <motion.button
          onClick={() => onChange('both')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${
            value === 'both'
              ? 'bg-purple-100 dark:bg-purple-900/40 border-2 border-purple-300 dark:border-purple-700 text-purple-800 dark:text-purple-300'
              : 'bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 hover:bg-purple-100 dark:hover:bg-purple-900/30 text-purple-800 dark:text-purple-300'
          } transition-colors`}
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="font-medium">Both</span>
        </motion.button>
      </motion.div>
      
      {value && (
        <motion.div
          className="mt-4 p-3 bg-white dark:bg-neutral-800 rounded-lg border border-gray-200 dark:border-neutral-700"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-2">
            <span className="text-sm text-neutral-600 dark:text-neutral-400">Connected to:</span>
            <span className={`px-2 py-0.5 rounded-full text-sm font-medium ${
              value === 'bride' 
                ? 'bg-pink-100 dark:bg-pink-900/30 text-pink-800 dark:text-pink-300' 
                : value === 'groom'
                  ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300'
                  : 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300'
            }`}>
              {value === 'bride' 
                ? 'Deborah (Bride)' 
                : value === 'groom' 
                  ? 'Damilare (Groom)' 
                  : 'Both'
              }
            </span>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ConnectionSelector;