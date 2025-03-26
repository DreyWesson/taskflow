import React from 'react';

const RadioButtonGroup = ({ 
  label, 
  name, 
  options, 
  value, 
  onChange 
}) => (
  <div className="mb-4">
    <label className="block mb-2 text-sm font-medium text-neutral-700 dark:text-neutral-300">
      {label}
    </label>
    <div className="flex space-x-2">
      {options.map((option) => (
        <label 
          key={option.value} 
          className="flex-1 relative cursor-pointer"
        >
          <input 
            type="radio" 
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={onChange}
            className="absolute opacity-0"
          />
          <span 
            className={`block text-center py-2 rounded-md transition-colors duration-300 ${
              value === option.value 
                ? 'bg-primary-600 dark:bg-primary-500 text-white border-primary-600 dark:border-primary-500' 
                : 'border border-gray-300 dark:border-neutral-600 hover:border-primary-500 dark:hover:border-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20'
            }`}
          >
            {option.label}
          </span>
        </label>
      ))}
    </div>
  </div>
);

export default RadioButtonGroup;