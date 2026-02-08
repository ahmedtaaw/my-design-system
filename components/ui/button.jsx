import React from 'react';

export function Button({ 
  children,           // The text inside the button
  variant = 'primary', // Style variant: primary, secondary, outline
  size = 'md',        // Size: sm, md, lg
  className = '',     // Additional custom classes
  onClick,            // Click handler
  disabled = false,   // Disabled state
  ...props            // Other HTML button props
}) {
  
  // Base styles that apply to ALL buttons
  const baseStyles = 'font-semibold rounded-lg transition-all duration-200 shadow-sm inline-flex items-center justify-center';
  
  // Different visual styles (variants)
  const variants = {
    primary: 'bg-primary hover:bg-primary-dark text-white shadow-md hover:shadow-lg disabled:bg-neutral-300',
    secondary: 'bg-secondary hover:bg-secondary-dark text-white shadow-md hover:shadow-lg disabled:bg-neutral-300',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white disabled:border-neutral-300 disabled:text-neutral-400',
    ghost: 'text-primary hover:bg-primary/10 disabled:text-neutral-400',
  };
  
  // Different sizes
  const sizes = {
    sm: 'text-sm px-3 py-1.5',    // Small button
    md: 'text-base px-4 py-2',    // Medium (default)
    lg: 'text-lg px-6 py-3',      // Large button
  };
  
  // Disabled state cursor
  const disabledStyles = disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer';
  
  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${disabledStyles} ${className}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}