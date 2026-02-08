import React from 'react';

export function Card({ 
  title,              // Optional title at the top
  children,           // Content inside the card
  className = '',     // Additional custom classes
  variant = 'default', // Visual style
  ...props 
}) {
  
  // Base styles for all cards
  const baseStyles = 'rounded-lg transition-shadow duration-200';
  
  // Different card styles
  const variants = {
    default: 'bg-white shadow-md border border-neutral-200 hover:shadow-lg',
    elevated: 'bg-white shadow-lg hover:shadow-xl',
    outlined: 'bg-white border-2 border-neutral-300',
    flat: 'bg-neutral-50',
  };
  
  // Padding options
  const padding = 'p-6';
  
  return (
    <div 
      className={`${baseStyles} ${variants[variant]} ${padding} ${className}`}
      {...props}
    >
      {/* Title section (if provided) */}
      {title && (
        <h3 className="text-xl font-bold text-neutral-900 mb-3">
          {title}
        </h3>
      )}
      
      {/* Main content */}
      <div className="text-neutral-700">
        {children}
      </div>
    </div>
  );
}
