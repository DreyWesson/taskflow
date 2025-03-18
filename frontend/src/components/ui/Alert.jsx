// src/components/ui/Alert.jsx
import React from 'react';
import PropTypes from 'prop-types';
import { CheckCircleIcon, ExclamationCircleIcon, InformationCircleIcon, XCircleIcon } from '@heroicons/react/24/solid';

const variants = {
  success: {
    bg: 'bg-success/10',
    border: 'border-success',
    text: 'text-success',
    icon: CheckCircleIcon,
  },
  warning: {
    bg: 'bg-warning/10',
    border: 'border-warning',
    text: 'text-warning',
    icon: ExclamationCircleIcon,
  },
  error: {
    bg: 'bg-error/10',
    border: 'border-error',
    text: 'text-error',
    icon: XCircleIcon,
  },
  info: {
    bg: 'bg-info/10',
    border: 'border-info',
    text: 'text-info',
    icon: InformationCircleIcon,
  },
};

const Alert = ({
  children,
  variant = 'info',
  className = '',
  onClose,
  ...props
}) => {
  const { bg, border, text, icon: Icon } = variants[variant];
  
  return (
    <div
      className={`
        p-4 rounded-md border-l-4 ${border} ${bg}
        flex items-start gap-3
        transition-all duration-normal
        ${className}
      `}
      {...props}
    >
      <Icon className={`h-5 w-5 ${text} flex-shrink-0 mt-0.5`} />
      <div className="flex-grow">{children}</div>
      {onClose && (
        <button 
          className={`${text} hover:text-opacity-70 transition-colors duration-fast`}
          onClick={onClose}
        >
          <XCircleIcon className="h-5 w-5" />
        </button>
      )}
    </div>
  );
};

Alert.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(Object.keys(variants)),
  className: PropTypes.string,
  onClose: PropTypes.func,
};

export default Alert;