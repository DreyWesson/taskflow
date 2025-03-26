import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ChevronDown } from 'lucide-react';

const SelectField = ({ 
  id, 
  label, 
  value, 
  onChange, 
  error, 
  options, 
  placeholder 
}) => (
  <div className="mb-4">
    {label && (
      <label 
        htmlFor={id} 
        className="block mb-2 text-sm font-medium text-neutral-700 dark:text-neutral-300"
      >
        {label}
      </label>
    )}
    <div
      className={`flex items-center border-b transition-colors duration-300 ${
        error
          ? 'border-red-400'
          : 'border-gray-300 dark:border-neutral-600 focus-within:border-primary-600 dark:focus-within:border-primary-400'
      } py-2`}
    >
      <select
        id={id}
        value={value}
        onChange={onChange}
        className="appearance-none bg-transparent border-none w-full text-neutral-700 dark:text-neutral-200 py-1 px-2 leading-tight focus:outline-none"
      >
        <option value="" disabled>{placeholder || "Select an option"}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown size={16} className="text-gray-400 dark:text-neutral-500" />
    </div>
    {error && (
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: "auto" }}
        className="flex items-center text-red-500 text-xs mt-1"
      >
        <AlertCircle size={12} className="mr-1" />
        <span>{error}</span>
      </motion.div>
    )}
  </div>
);

export default SelectField;