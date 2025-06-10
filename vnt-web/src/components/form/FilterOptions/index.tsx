'use client';
import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { ChevronDown, X } from 'lucide-react';
import PassengerSelector from '../PassengerSelector';
import {
  FLIGHT_TYPE_OPTIONS,
  SEAT_CLASS_OPTIONS,
} from '@/constants/flightFilters';

type OptionItem = {
  code: string;
  label: string;
};

type FilterOptionProps = {
  icon: string;
  options: readonly OptionItem[];
  defaultCode: string;
  alt: string;
  onSelect?: (code: string) => void;
};

const FilterOption = ({
  icon,
  options,
  defaultCode,
  alt,
  onSelect,
}: FilterOptionProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCode, setSelectedCode] = useState(defaultCode);
  const [isMobile, setIsMobile] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Sync selectedCode with defaultCode when it changes
  useEffect(() => {
    setSelectedCode(defaultCode);
  }, [defaultCode]);
  // Mobile detection
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        isOpen
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleSelect = (code: string) => {
    setSelectedCode(code);
    setIsOpen(false);
    if (onSelect) {
      onSelect(code);
    }
  };

  // Find the selected option to display its label
  const selectedOption = options.find((option) => option.code === selectedCode);

  return (
    <>
      {' '}
      <div className="relative" ref={dropdownRef}>
        <div
          className="flex items-center gap-2 cursor-pointer px-4 h-[40px] hover:bg-gray-100 rounded-full border border-gray-200"
          onClick={() => setIsOpen(!isOpen)}
        >
          <Image
            src={icon}
            alt={alt}
            width={20}
            height={20}
            style={{ width: 'auto', height: 'auto' }}
            unoptimized
          />
          <span className="text-base font-normal leading-none tracking-[0%]">
            {selectedOption?.label || selectedCode}
          </span>
          <ChevronDown
            size={18}
            className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          />
        </div>

        {isOpen && !isMobile && (
          <div
            className="absolute top-full mt-2 left-0 bg-white rounded-lg shadow-lg p-2 z-20 min-w-[220px] border border-gray-100"
            style={{ boxShadow: '0px 0px 10px 0px rgba(0, 0, 0, 0.15)' }}
          >
            {options.map((option) => (
              <div
                key={option.code}
                className="flex items-center justify-between p-3 hover:bg-gray-50 cursor-pointer rounded-md"
                onClick={() => handleSelect(option.code)}
              >
                <span
                  className={`text-base font-normal leading-none tracking-[0%] ${selectedCode === option.code ? 'text-[#007BFF]' : ''}`}
                >
                  {option.label}
                </span>
                {selectedCode === option.code && (
                  <Image
                    src="/images/common/check.svg"
                    alt="Selected"
                    width={20}
                    height={20}
                    style={{ width: 'auto', height: 'auto' }}
                    unoptimized
                  />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Mobile fullscreen modal */}
      {isOpen && isMobile && (
        <div className="fixed inset-0 z-50 flex flex-col bg-white transition-opacity duration-300">
          {' '}
          {/* Simple header */}
          <div className="bg-blue-600 px-4 py-3 flex items-center justify-between">
            <h2 className="text-white font-semibold text-lg">
              {alt.toUpperCase()}
            </h2>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white"
              aria-label="Đóng"
            >
              <X size={24} />
            </button>
          </div>
          {/* Content với padding giống MobileMenu */}
          <div className="flex-1 overflow-y-auto px-[20px] pt-[17px]">
            <div className="space-y-4">
              {options.map((option) => (
                <div
                  key={option.code}
                  className="flex items-center justify-between p-4 hover:bg-gray-50 cursor-pointer rounded-md border border-gray-100"
                  onClick={() => handleSelect(option.code)}
                >
                  <span
                    className={`text-lg font-medium ${selectedCode === option.code ? 'text-[#007BFF]' : ''}`}
                  >
                    {option.label}
                  </span>{' '}
                  {selectedCode === option.code && (
                    <Image
                      src="/images/common/check.svg"
                      alt="Selected"
                      width={24}
                      height={24}
                      style={{ width: 'auto', height: 'auto' }}
                      unoptimized
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// Define types for PassengerCount
type PassengerCount = {
  adults: number;
  children: number;
  infants: number;
};

type FilterOptionsProps = {
  flightType?: FlightType;
  seatClass?: SeatClass;
  passengerCount?: PassengerCount;
  onFlightTypeChange?: (flightType: FlightType) => void;
  onSeatClassChange?: (seatClass: SeatClass) => void;
  onPassengerChange?: (passengers: PassengerCount) => void;
};

const FilterOptions = ({
  flightType = 'round-trip',
  seatClass = 'all',
  passengerCount = { adults: 1, children: 0, infants: 0 },
  onFlightTypeChange,
  onSeatClassChange,
  onPassengerChange,
}: FilterOptionsProps = {}) => {
  const handleFlightTypeSelect = (code: string) => {
    if (onFlightTypeChange) {
      onFlightTypeChange(code as FlightType);
    }
  };

  const handleSeatClassSelect = (code: string) => {
    if (onSeatClassChange) {
      onSeatClassChange(code as SeatClass);
    }
  };

  return (
    <div className="flex gap-6 items-center flex-wrap">
      <FilterOption
        icon="/images/booking/round-fly.svg"
        options={FLIGHT_TYPE_OPTIONS}
        defaultCode={flightType}
        alt="Loại chuyến bay"
        onSelect={handleFlightTypeSelect}
      />
      <PassengerSelector
        onConfirm={onPassengerChange}
        initialValues={passengerCount}
      />
      <FilterOption
        icon="/images/booking/seat.svg"
        options={SEAT_CLASS_OPTIONS}
        defaultCode={seatClass}
        alt="Hạng ghế"
        onSelect={handleSeatClassSelect}
      />
    </div>
  );
};

export default FilterOptions;

// Export types for use in other components
export type { OptionItem, PassengerCount };
export type FlightType = 'round-trip' | 'one-way' | 'multi-city';
export type SeatClass =
  | 'all'
  | 'economy'
  | 'premium-economy'
  | 'business'
  | 'first';

// Re-export constants and helpers
export {
  FLIGHT_TYPE_OPTIONS,
  SEAT_CLASS_OPTIONS,
  getFlightTypeLabel,
  getSeatClassLabel,
  getFlightTypeCode,
  getSeatClassCode,
} from '@/constants/flightFilters';
