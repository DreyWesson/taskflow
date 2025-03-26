import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus } from 'lucide-react';

const EmptyGuests = ({ onAddFirstGuest }) => {
  return (
    <motion.div
      className="text-center py-12 bg-gray-50 dark:bg-neutral-800/50 rounded-lg border-2 border-dashed border-gray-300 dark:border-neutral-700"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <UserPlus size={48} className="mx-auto text-gray-400 dark:text-neutral-500 mb-4" />
      <h3 className="text-lg font-medium text-gray-700 dark:text-neutral-300 mb-2">No guests added yet</h3>
      <p className="text-gray-500 dark:text-neutral-400 max-w-md mx-auto mb-6">
        Add your guests and their details, or send them an invite to fill in their information themselves.
      </p>
      <motion.button
        onClick={onAddFirstGuest}
        className="px-6 py-3 bg-primary-600 text-white rounded-md hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 transition-colors shadow-sm"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Add Your First Guest
      </motion.button>
    </motion.div>
  );
};

export default EmptyGuests;