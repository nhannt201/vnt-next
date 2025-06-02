'use client';
import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import PassengerSelector from '../PassengerSelector';

type FilterOptionProps = {
  icon: string;
  options: string[];
  defaultOption: string;
  alt: string;
}

const FilterOption = ({ icon, options, defaultOption, alt }: FilterOptionProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(defaultOption);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node) && isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleSelect = (option: string) => {
    setSelectedOption(option);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>      <div 
        className="flex items-center gap-2 cursor-pointer py-2 px-4 hover:bg-gray-100 rounded-full border border-gray-200"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Image src={icon} alt={alt} width={20} height={20} />
        <span className="text-base font-normal leading-none tracking-[0%]">{selectedOption}</span>
        <ChevronDown 
          size={18} 
          className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </div>

      {isOpen && (
        <div 
          className="absolute top-full mt-2 left-0 bg-white rounded-lg shadow-lg p-2 z-20 min-w-[220px] border border-gray-100"
          style={{ boxShadow: '0px 0px 10px 0px rgba(0, 0, 0, 0.15)' }}
        >
          {options.map((option, index) => (
            <div              key={index} 
              className="flex items-center justify-between p-3 hover:bg-gray-50 cursor-pointer rounded-md"
              onClick={() => handleSelect(option)}
            >
              <span className={`text-base font-normal leading-none tracking-[0%] ${selectedOption === option ? 'text-[#007BFF]' : ''}`}>
                {option}
              </span>
              {selectedOption === option && (
                <Image 
                  src="/images/common/check.svg" 
                  alt="Selected" 
                  width={20} 
                  height={20} 
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const FilterOptions = () => {
  return (
    <div className="flex gap-6 items-center flex-wrap">
      <FilterOption 
        icon="/images/booking/round-fly.svg" 
        options={['Khứ hồi', 'Một chiều', 'Nhiều thành phố']}
        defaultOption="Khứ hồi"
        alt="Loại chuyến bay"
      />      <PassengerSelector />
      <FilterOption 
        icon="/images/booking/seat.svg" 
        options={['Phổ thông', 'Phổ thông đặc biệt', 'Thương gia', 'Hạng nhất']}
        defaultOption="Phổ thông"
        alt="Hạng ghế"
      />
    </div>
  );
};

export default FilterOptions;
