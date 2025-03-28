import React from 'react';
import { motion } from 'framer-motion';

// Button variants
const BUTTON_VARIANTS = {
  primary: "bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white",
  secondary: "bg-white dark:bg-neutral-800 text-primary-700 dark:text-primary-300 border border-primary-300 dark:border-primary-700 hover:bg-primary-50 dark:hover:bg-primary-900/20",
  danger: "bg-red-600 hover:bg-red-700 dark:bg-red-600 dark:hover:bg-red-700 text-white",
  icon: "text-gray-500 dark:text-neutral-400 hover:text-primary-700 dark:hover:text-primary-300 hover:bg-white/60 dark:hover:bg-neutral-700/60 rounded-full p-1.5",
  iconDanger: "text-gray-500 dark:text-neutral-400 hover:text-red-500 dark:hover:text-red-400 rounded-full hover:bg-white/60 dark:hover:bg-neutral-700/60 p-1.5",
  link: "text-primary-600 dark:text-primary-400 hover:underline"
};

// Button sizes
const BUTTON_SIZES = {
  xs: "text-xs px-3 py-1.5 font-medium",
  sm: "text-sm px-3 py-2 font-medium",
  md: "text-base px-4 py-2 font-medium",
  lg: "text-lg px-5 py-2.5 font-medium",
  icon: ""
};

// Reusable Button component
export const Button = ({ 
  children, 
  variant = "primary", 
  size = "xs", 
  className = "", 
  icon,
  iconPosition = "left",
  onClick, 
  type = "button",
  disabled = false,
  ...props 
}) => {
  const baseClasses = "rounded-md flex items-center justify-center gap-1";
  const variantClasses = BUTTON_VARIANTS[variant] || BUTTON_VARIANTS.primary;
  const sizeClasses = variant.includes('icon') ? BUTTON_SIZES.icon : (BUTTON_SIZES[size] || BUTTON_SIZES.md);
  
  const buttonContent = (
    <>
      {icon && iconPosition === "left" && <span>{icon}</span>}
      {children && <span>{children}</span>}
      {icon && iconPosition === "right" && <span>{icon}</span>}
    </>
  );
  
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses} ${sizeClasses} ${className} ${disabled ? 'opacity-60 cursor-not-allowed' : ''}`}
      whileHover={disabled ? {} : { scale: 1.03 }}
      whileTap={disabled ? {} : { scale: 0.97 }}
      {...props}
    >
      {buttonContent}
    </motion.button>
  );
};

// Reusable Input component
export const Input = ({
  type = "text",
  name,
  value,
  onChange,
  placeholder = "",
  icon,
  className = "",
  label,
  error,
  ...props
}) => {
  return (
    <div className={className}>
      {label && (
        <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
          {label}
        </label>
      )}
      <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
        {icon && <span className="text-gray-400 dark:text-neutral-500 mr-2">{icon}</span>}
        <input
          type={type}
          name={name}
          value={value || ''}
          onChange={onChange}
          placeholder={placeholder}
          className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500"
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
};

// Reusable Select component
export const Select = ({
  name,
  value,
  onChange,
  options = [],
  placeholder = "Select an option",
  icon,
  className = "",
  label,
  error,
  ...props
}) => {
  return (
    <div className={className}>
      {label && (
        <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
          {label}
        </label>
      )}
      <div className="flex items-center border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-colors">
        {icon && <span className="text-gray-400 dark:text-neutral-500 mr-2">{icon}</span>}
        <select
          name={name}
          value={value || ''}
          onChange={onChange}
          className="flex-1 bg-transparent border-none outline-none text-gray-700 dark:text-neutral-200 appearance-none"
          {...props}
        >
          <option value="" disabled>{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
};

// Reusable TextArea component
export const TextArea = ({
  name,
  value,
  onChange,
  placeholder = "",
  className = "",
  label,
  error,
  rows = 4,
  ...props
}) => {
  return (
    <div className={className}>
      {label && (
        <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
          {label}
        </label>
      )}
      <textarea
        name={name}
        value={value || ''}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-3 py-2 bg-transparent text-gray-700 dark:text-neutral-200 placeholder-gray-400 dark:placeholder-neutral-500 resize-none outline-none"
        {...props}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
};

// Reusable Radio Group component
export const RadioGroup = ({
  name,
  value,
  onChange,
  options = [],
  label,
  className = "",
  error,
  ...props
}) => {
  return (
    <div className={className}>
      {label && (
        <label className="block text-xs font-medium text-gray-500 dark:text-neutral-400 mb-1">
          {label}
        </label>
      )}
      <div className="flex gap-2">
        {options.map((option) => (
          <label 
            key={option.value} 
            className="flex-1 flex items-center gap-2 p-2 border border-gray-300 dark:border-neutral-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-700/50 transition-colors"
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={onChange}
              className="h-4 w-4 text-primary-600 focus:ring-primary-500"
              {...props}
            />
            {option.icon && <span className="text-gray-500 dark:text-neutral-400">{option.icon}</span>}
            <span className="text-sm text-gray-700 dark:text-neutral-300">{option.label}</span>
          </label>
        ))}
      </div>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
};

// InfoItem component for displaying information in view mode
export const InfoItem = ({ 
  label, 
  value, 
  icon,
  className = ""
}) => {
  return (
    <div className={className}>
      <div className="text-xs text-gray-500 dark:text-neutral-400 mb-1">{label}</div>
      <div className="text-sm font-medium text-gray-800 dark:text-neutral-200 flex items-center">
        {icon && <span className="text-primary-500 dark:text-primary-400 mr-1.5">{icon}</span>}
        {value || 'Not specified'}
      </div>
    </div>
  );
};

// Badge component for status indicators
export const Badge = ({
  children,
  variant = "primary",
  icon,
  className = ""
}) => {
  const BADGE_VARIANTS = {
    primary: "bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300",
    success: "bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300",
    warning: "bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300",
    error: "bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300",
    info: "bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300",
    successSolid: "bg-green-500 text-white"
  };

  const variantClass = BADGE_VARIANTS[variant] || BADGE_VARIANTS.primary;
  
  return (
    <div className={`text-xs px-2 py-1 rounded-full flex items-center gap-1 ${variantClass} ${className}`}>
      {icon && <span>{icon}</span>}
      <span>{children}</span>
    </div>
  );
};

// Dropdown menu component
export const Dropdown = ({
  trigger,
  items = [],
  isOpen,
  setIsOpen,
  position = "bottom-left",
  width = "w-56",
  triggerRef,
  menuRef
}) => {
  const POSITIONS = {
    "bottom-left": "left-0 top-full mt-1",
    "bottom-right": "right-0 top-full mt-1",
    "top-left": "left-0 bottom-full mb-1",
    "top-right": "right-0 bottom-full mb-1"
  };
  
  const positionClass = POSITIONS[position] || POSITIONS["bottom-left"];
  
  return (
    <div className="relative">
      <div ref={triggerRef} onClick={() => setIsOpen(!isOpen)}>
        {trigger}
      </div>
      
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-transparent pointer-events-auto" onClick={() => setIsOpen(false)}>
            <motion.div 
              ref={menuRef}
              className={`absolute pointer-events-auto ${width} bg-white dark:bg-neutral-800 rounded-md shadow-lg border border-gray-200 dark:border-neutral-700 py-1`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              style={{
                top: triggerRef.current ? triggerRef.current.getBoundingClientRect().bottom + 5 : 0,
                left: triggerRef.current ? triggerRef.current.getBoundingClientRect().left : 0,
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {items.map((item, index) => (
                <button 
                  key={index}
                  onClick={() => {
                    item.onClick();
                    setIsOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-neutral-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 flex items-center gap-2"
                >
                  {item.icon && <span>{item.icon}</span>}
                  <span>{item.label}</span>
                </button>
              ))}
            </motion.div>
          </div>
        </div>
      )}
    </div>
  );
};