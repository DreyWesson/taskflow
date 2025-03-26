import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, MessageCircle } from 'lucide-react';

const AddGuestModal = ({ isOpen, onClose, newGuest, onGuestChange, onAddGuest }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div 
            className="bg-white dark:bg-neutral-900 rounded-xl shadow-xl max-w-md w-full"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 25 }}
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary-600 to-primary-700 dark:from-primary-800 dark:to-primary-900 px-6 py-4 text-white rounded-t-xl">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Add New Guest</h3>
                <motion.button
                  onClick={onClose}
                  className="text-white/80 hover:text-white"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={20} />
                </motion.button>
              </div>
            </div>

            {/* Form */}
            <div className="p-6 space-y-4">
              {/* Name field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
                  Guest Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={newGuest.name}
                  onChange={onGuestChange}
                  placeholder="Enter guest's full name"
                  className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              {/* Relationship dropdown */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
                  Relationship to You
                </label>
                <select
                  name="relationship"
                  value={newGuest.relationship}
                  onChange={onGuestChange}
                  className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-500 focus:border-transparent appearance-none"
                >
                  <option value="" disabled>Select relationship</option>
                  <option value="Spouse/Partner">Spouse/Partner</option>
                  <option value="Child">Child</option>
                  <option value="Parent">Parent</option>
                  <option value="Sibling">Sibling</option>
                  <option value="Extended Family">Extended Family</option>
                  <option value="Close Friend">Close Friend</option>
                  <option value="Friend">Friend</option>
                  <option value="Colleague">Colleague</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Contact Method */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300">
                  Contact Method (Optional)
                </label>
                <div className="flex gap-2">
                  <label className="flex-1 flex items-center gap-2 p-2 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-700/50 transition-colors">
                    <input
                      type="radio"
                      name="contactMethod"
                      value="email"
                      checked={newGuest.contactMethod === 'email'}
                      onChange={onGuestChange}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500"
                    />
                    <Mail size={16} className="text-gray-500 dark:text-neutral-400" />
                    <span className="text-sm text-gray-700 dark:text-neutral-300">Email</span>
                  </label>
                  
                  <label className="flex-1 flex items-center gap-2 p-2 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-700/50 transition-colors">
                    <input
                      type="radio"
                      name="contactMethod"
                      value="whatsapp"
                      checked={newGuest.contactMethod === 'whatsapp'}
                      onChange={onGuestChange}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500"
                    />
                    <MessageCircle size={16} className="text-gray-500 dark:text-neutral-400" />
                    <span className="text-sm text-gray-700 dark:text-neutral-300">WhatsApp</span>
                  </label>
                </div>
              </div>

              {/* Contact Value (conditional) */}
              {newGuest.contactMethod && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
                    {newGuest.contactMethod === 'email' ? 'Email Address' : 'WhatsApp Number'}
                  </label>
                  <input
                    type={newGuest.contactMethod === 'email' ? 'email' : 'tel'}
                    name="contactValue"
                    value={newGuest.contactValue}
                    onChange={onGuestChange}
                    placeholder={newGuest.contactMethod === 'email' ? 'Enter email address' : 'Enter WhatsApp number'}
                    className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-gray-50 dark:bg-neutral-800 flex justify-end space-x-3 rounded-b-xl">
              <motion.button
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 dark:border-neutral-600 text-gray-700 dark:text-neutral-300 rounded-md hover:bg-gray-100 dark:hover:bg-neutral-700 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Cancel
              </motion.button>
              <motion.button
                onClick={onAddGuest}
                className={`px-4 py-2 rounded-md text-white ${
                  newGuest.name.trim() 
                    ? 'bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700' 
                    : 'bg-gray-400 dark:bg-neutral-600 cursor-not-allowed'
                } transition-colors`}
                whileHover={newGuest.name.trim() ? { scale: 1.02 } : {}}
                whileTap={newGuest.name.trim() ? { scale: 0.98 } : {}}
                disabled={!newGuest.name.trim()}
              >
                Add Guest
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AddGuestModal;