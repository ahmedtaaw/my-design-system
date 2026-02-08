import React from 'react';

export function Input({ 
  label,              // Label text above input
  error,              // Error message to display
  helperText,         // Helper text below input
  type = 'text',      // Input type: text, email, password, etc.
  placeholder,        // Placeholder text
  className = '',     // Additional custom classes
  required = false,   // Is this field required?
  disabled = false,   // Is this field disabled?
  ...props 
}) {
  
  // Base input styles
  const baseStyles = 'w-full px-4 py-2 border rounded-lg transition-all duration-200 focus:outline-none focus:ring-2';
  
  // State-based styles
  const stateStyles = error 
    ? 'border-error focus:ring-error/20 focus:border-error' 
    : 'border-neutral-300 focus:ring-primary/20 focus:border-primary';
  
  // Disabled styles
  const disabledStyles = disabled 
    ? 'bg-neutral-100 cursor-not-allowed text-neutral-500' 
    : 'bg-white';
  
  return (
    <div className="w-full">
      {/* Label */}
      {label && (
        <label className="block text-sm font-medium text-neutral-700 mb-2">
          {label}
          {required && <span className="text-error ml-1">*</span>}
        </label>
      )}
      
      {/* Input field */}
      <input
        type={type}
        placeholder={placeholder}
        disabled={disabled}
        className={`${baseStyles} ${stateStyles} ${disabledStyles} ${className}`}
        {...props}
      />
      
      {/* Helper text or error message */}
      {error ? (
        <p className="mt-1 text-sm text-error">{error}</p>
      ) : helperText ? (
        <p className="mt-1 text-sm text-neutral-500">{helperText}</p>
      ) : null}
    </div>
  );
}