'use client';

import { forwardRef } from 'react';

export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  size?: 'sm' | 'md';
  className?: string;
  label?: string;
  id?: string;
}

const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  (
    {
      checked,
      onChange,
      disabled = false,
      size = 'md',
      className = '',
      label,
      id,
    },
    ref
  ) => {
    const sizeClasses = {
      sm: {
        track: 'w-8 h-4',
        thumb: 'w-3 h-3',
        thumbPosition: checked ? 'translate-x-4' : 'translate-x-0.5',
      },
      md: {
        track: 'w-10 h-5',
        thumb: 'w-4 h-4',
        thumbPosition: checked ? 'translate-x-5' : 'translate-x-0.5',
      },
    };

    const { track, thumb, thumbPosition } = sizeClasses[size];

    const trackClasses = `
      ${track} 
      ${checked ? 'bg-blue-600' : 'bg-gray-300'} 
      ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} 
      relative inline-flex items-center rounded-full transition-colors duration-200 focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2
    `;

    const thumbClasses = `
      ${thumb} 
      ${thumbPosition} 
      bg-white rounded-full shadow-sm transition-transform duration-200
    `;

    const handleChange = () => {
      if (!disabled) {
        onChange(!checked);
      }
    };

    const switchElement = (
      <div className={`${trackClasses} ${className}`} onClick={handleChange}>
        <input
          ref={ref}
          type="checkbox"
          className="sr-only"
          checked={checked}
          onChange={() => {}} // Handled by onClick
          disabled={disabled}
          id={id}
          aria-checked={checked}
        />
        <div className={thumbClasses} />
      </div>
    );

    if (label) {
      return (
        <div className="flex items-center gap-2">
          {switchElement}
          <label
            htmlFor={id}
            className={`text-sm ${disabled ? 'text-gray-400' : 'text-gray-700'} ${!disabled ? 'cursor-pointer' : 'cursor-not-allowed'}`}
            onClick={handleChange}
          >
            {label}
          </label>
        </div>
      );
    }

    return switchElement;
  }
);

Switch.displayName = 'Switch';

export default Switch;
