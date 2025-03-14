import React from 'react';

const Button = ({ primary, secondary, href, text, onClick }) => {
  const baseClasses = "px-6 py-3 rounded-lg text-center font-medium transition-colors";
  
  const buttonClasses = primary
    ? `${baseClasses} bg-red-500 text-white hover:bg-red-600`
    : secondary
      ? `${baseClasses} border border-red-500 text-red-500 hover:bg-red-50`
      : `${baseClasses} bg-gray-200 text-gray-800 hover:bg-gray-300`;
      
  return href ? (
    <a href={href} className={buttonClasses}>
      {text}
    </a>
  ) : (
    <button onClick={onClick} className={buttonClasses}>
      {text}
    </button>
  );
};

export default Button;