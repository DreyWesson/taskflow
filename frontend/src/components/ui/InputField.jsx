import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';

const InputField = ({ 
  id, 
  label, 
  type = "text", 
  value, 
  onChange, 
  error, 
  placeholder, 
  helpText, 
  icon 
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
    {helpText && (
      <div className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">
        {helpText}
      </div>
    )}
    <div
      className={`flex items-center border-b transition-colors duration-300 ${
        error
          ? 'border-red-400'
          : 'border-gray-300 dark:border-neutral-600 focus-within:border-primary-600 dark:focus-within:border-primary-400'
      } py-2`}
    >
      {icon && (
        <span className={`mr-2 ${error ? 'text-red-400' : 'text-gray-400 dark:text-neutral-500'}`}>
          {icon}
        </span>
      )}
      <input
        type={type}
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="appearance-none bg-transparent border-none w-full text-neutral-700 dark:text-neutral-200 py-1 px-2 leading-tight focus:outline-none placeholder-gray-400 dark:placeholder-neutral-500"
      />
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

export default InputField;