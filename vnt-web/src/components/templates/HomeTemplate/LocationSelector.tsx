'use client';
import { useState } from 'react';
import { Search, Check } from 'lucide-react';

type LocationOption = {
  code: string;
  name: string;
  flag?: string;
};

const domesticLocations: LocationOption[] = [
  { code: 'DAD', name: 'Đà Nẵng', flag: '/images/common/vietnam-flag.svg' },
  { code: 'PQC', name: 'Đảo Phú Quốc', flag: '/images/common/vietnam-flag.svg' },
  { code: 'HAN', name: 'Hà Nội', flag: '/images/common/vietnam-flag.svg' },
];

const internationalLocations: LocationOption[] = [
  { code: 'SEL', name: 'Seoul', flag: '/images/common/korea-flag.svg' },
  { code: 'CJU', name: 'Jeju', flag: '/images/common/korea-flag.svg' },
  { code: 'TYO', name: 'Tokyo', flag: '/images/common/japan-flag.svg' },
];

type LocationSelectorProps = {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (location: string) => void;
  currentLocation: string;
};

const LocationSelector = ({ isOpen, onClose, onSelect, currentLocation }: LocationSelectorProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  if (!isOpen) return null;

  const handleSelect = (location: string) => {
    onSelect(location);
    onClose();
  };
  return (
    <div className="absolute top-full left-0 mt-2 bg-white rounded-lg shadow-lg w-full max-w-[400px] z-50 border border-gray-200">
      <div className="p-4">        <div className="flex items-center border border-blue-500 rounded-full p-2 mb-4">
          <Search size={24} color="#1D4DE1" />
          <input
            type="text"
            placeholder="Chọn sân bay khởi hành..."
            className="flex-1 outline-none ml-2"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="mb-4">
          <h3 className="font-semibold text-gray-500">Vị trí hiện tại</h3>
          <div className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded">
            <span className="text-lg font-semibold">Tp. Hồ Chí Minh</span>
            <Check size={20} color="#1D4DE1" />
          </div>
        </div>

        <div className="mb-4">
          <h3 className="font-semibold text-gray-500">Trong nước</h3>
          {domesticLocations.map((location) => (
            <div 
              key={location.code}
              className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded cursor-pointer"
              onClick={() => handleSelect(location.name)}
            >
              <div className="w-6 h-6 flex items-center justify-center">
                <span className="text-red-500 font-bold text-xl">🇻🇳</span>
              </div>
              <span className="text-lg">{location.name}</span>
              <span className="text-gray-400 ml-2">{location.code}</span>
            </div>
          ))}
        </div>

        <div>
          <h3 className="font-semibold text-gray-500">Quốc tế</h3>
          {internationalLocations.map((location) => (
            <div 
              key={location.code}
              className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded cursor-pointer"
              onClick={() => handleSelect(location.name)}
            >
              <div className="w-6 h-6 flex items-center justify-center">
                {location.code === 'SEL' || location.code === 'CJU' ? (
                  <span className="font-bold text-xl">🇰🇷</span>
                ) : (
                  <span className="font-bold text-xl">🇯🇵</span>
                )}
              </div>
              <span className="text-lg">{location.name}</span>
              <span className="text-gray-400 ml-2">{location.code}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LocationSelector;
