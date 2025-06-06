'use client';

import { forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
  options: SelectOption[];
  placeholder?: string;
  variant?: 'default' | 'outlined' | 'filled';
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      error,
      helperText,
      options,
      placeholder,
      variant = 'outlined',
      className = '',
      ...props
    },
    ref
  ) => {
    const baseClasses =
      'w-full px-3 py-2 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 appearance-none bg-white';

    const variantClasses = {
      default:
        'border-0 border-b-2 border-gray-300 focus:border-blue-500 rounded-none',
      outlined:
        'border border-gray-300 rounded-md focus:border-blue-500 focus:ring-blue-500',
      filled:
        'border border-gray-300 rounded-md bg-gray-50 focus:bg-white focus:border-blue-500 focus:ring-blue-500',
    };

    const errorClasses = error
      ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
      : '';

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {label}
          </label>
        )}

        <div className="relative">
          <select
            ref={ref}
            className={`
              ${baseClasses} 
              ${variantClasses[variant]} 
              ${errorClasses} 
              ${className}
            `}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                disabled={option.disabled}
              >
                {option.label}
              </option>
            ))}
          </select>

          {/* Custom dropdown arrow */}
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <ChevronDown className="h-4 w-4 text-gray-400" />
          </div>
        </div>

        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}

        {helperText && !error && (
          <p className="mt-1 text-sm text-gray-500">{helperText}</p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';

export default Select;
