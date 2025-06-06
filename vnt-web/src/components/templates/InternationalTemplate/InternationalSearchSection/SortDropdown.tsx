'use client';
import { useState, useEffect, useRef } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '@/utils/cn';

interface SortOption {
  value: string;
  label: string;
}

interface SortDropdownProps {
  selectedOption: string;
  onOptionChange: (value: string) => void;
  options?: SortOption[];
}

const defaultOptions = [
  { value: 'newest', label: 'Mới nhất' },
  { value: 'oldest', label: 'Cũ nhất' },
];

const SortDropdown = ({
  selectedOption,
  onOptionChange,
  options = defaultOptions,
}: SortDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleSelect = (value: string) => {
    onOptionChange(value);
    setIsOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Find the label of the selected option
  const selectedLabel =
    options.find((opt) => opt.value === selectedOption)?.label ||
    options[0].label;

  return (
    <div className="relative w-full md:w-[200px]" ref={dropdownRef}>
      <div
        className="flex items-center justify-between h-[45px] px-4 bg-white rounded-[5px] border border-gray-100 cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-black font-medium text-[14px]">
          Sắp xếp theo: {selectedLabel}
        </span>{' '}
        <ChevronDown
          size={16}
          className={cn(
            'text-black transition-transform duration-200',
            isOpen ? 'transform rotate-180' : ''
          )}
        />
      </div>
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-[5px] border border-gray-100 z-20">
          {options.map((option) => (
            <div
              key={option.value}
              className="px-4 py-3 hover:bg-gray-50 cursor-pointer flex items-center justify-between"
              onClick={() => handleSelect(option.value)}
            >
              <span className="text-black font-medium text-[14px]">
                {option.label}
              </span>
              {option.value === selectedOption && (
                <Check size={16} className="text-black" />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SortDropdown;
