// src/components/ui/Section.jsx
import React from 'react';
import PropTypes from 'prop-types';

const spaces = {
  sm: 'space-y-4',
  md: 'space-y-6',
  lg: 'space-y-8',
  xl: 'space-y-12',
};

const paddings = {
  none: 'p-0',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
  xl: 'p-12',
};

const Section = ({
  children,
  className = '',
  title,
  description,
  spacing = 'md',
  padding = 'md',
  ...props
}) => {
  return (
    <section
      className={`
        ${paddings[padding]}
        ${className}
      `}
      {...props}
    >
      {(title || description) && (
        <div className="mb-6">
          {title && <h2 className="text-2xl font-semibold text-{(title || description) && (
        <div className="mb-6">
          {title && <h2 className="text-2xl font-semibold text-text-primary mb-2">{title}</h2>}
          {description && <p className="text-text-secondary">{description}</p>}
        </div>
      )}
      
      <div className={`${spaces[spacing]}`}>
        {children}
      </div>
    </section>
  );
};

Section.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  title: PropTypes.string,
  description: PropTypes.string,
  spacing: PropTypes.oneOf(Object.keys(spaces)),
  padding: PropTypes.oneOf(Object.keys(paddings)),
};

export default Section;