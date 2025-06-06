'use client';

import { forwardRef } from 'react';

export interface TextAreaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  variant?: 'default' | 'outlined' | 'filled';
  resize?: 'none' | 'vertical' | 'horizontal' | 'both';
}

const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  (
    {
      label,
      error,
      helperText,
      variant = 'outlined',
      resize = 'vertical',
      className = '',
      rows = 4,
      ...props
    },
    ref
  ) => {
    const baseClasses =
      'w-full px-3 py-2 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2';

    const variantClasses = {
      default:
        'border-0 border-b-2 border-gray-300 bg-transparent focus:border-blue-500 rounded-none',
      outlined:
        'border border-gray-300 rounded-md focus:border-blue-500 focus:ring-blue-500',
      filled:
        'border border-gray-300 rounded-md bg-gray-50 focus:bg-white focus:border-blue-500 focus:ring-blue-500',
    };

    const errorClasses = error
      ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
      : '';

    const resizeClasses = {
      none: 'resize-none',
      vertical: 'resize-y',
      horizontal: 'resize-x',
      both: 'resize',
    };

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {label}
          </label>
        )}

        <textarea
          ref={ref}
          rows={rows}
          className={`
            ${baseClasses} 
            ${variantClasses[variant]} 
            ${errorClasses} 
            ${resizeClasses[resize]}
            ${className}
          `}
          {...props}
        />

        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}

        {helperText && !error && (
          <p className="mt-1 text-sm text-gray-500">{helperText}</p>
        )}
      </div>
    );
  }
);

TextArea.displayName = 'TextArea';

export default TextArea;
