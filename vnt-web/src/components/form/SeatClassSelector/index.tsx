'use client';
import { useRef, useEffect } from 'react';
import { X, Check } from 'lucide-react';
import { SEAT_CLASS_OPTIONS } from '../FilterOptions/constants';

type SeatClassSelectorProps = {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (seatClassCode: string) => void;
  currentSeatClass: string; // This should be the code like 'economy', 'business', etc.
};

const SeatClassSelector = ({
  isOpen,
  onClose,
  onSelect,
  currentSeatClass,
}: SeatClassSelectorProps) => {
  const selectorRef = useRef<HTMLDivElement>(null);

  // Handle click outside to close
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        selectorRef.current &&
        !selectorRef.current.contains(event.target as Node) &&
        isOpen
      ) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  const handleSelect = (seatClassCode: string) => {
    onSelect(seatClassCode);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-white transition-opacity duration-300 overflow-hidden"
      style={{ maxWidth: '100vw', overflowX: 'hidden' }}
    >
      {/* Simple header */}
      <div
        className="bg-blue-600 px-4 py-3 flex items-center justify-between overflow-hidden"
        style={{ maxWidth: '100vw' }}
      >
        <h2 className="text-white font-semibold text-lg break-words">
          CHỌN HẠNG GHẾ
        </h2>
        <button
          onClick={onClose}
          className="text-white flex-shrink-0"
          aria-label="Đóng"
        >
          <X size={24} />
        </button>
      </div>

      {/* Content */}
      <div
        className="flex-1 overflow-y-auto px-[20px] pt-[17px] overflow-hidden"
        style={{ maxWidth: '100vw' }}
      >
        <div className="space-y-4">
          {SEAT_CLASS_OPTIONS.map((option) => (
            <div
              key={option.code}
              className="flex items-center justify-between p-4 hover:bg-gray-50 cursor-pointer rounded-md border border-gray-100 overflow-hidden"
              onClick={() => handleSelect(option.code)}
              style={{ maxWidth: '100%' }}
            >
              <span
                className={`text-lg font-medium break-words ${currentSeatClass === option.code ? 'text-[#007BFF]' : ''}`}
              >
                {option.label}
              </span>
              {currentSeatClass === option.code && (
                <div className="flex-shrink-0">
                  <Check size={24} color="#007BFF" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SeatClassSelector;
