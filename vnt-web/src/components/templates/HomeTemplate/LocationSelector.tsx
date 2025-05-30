'use client';
import { useState, useRef, useEffect } from 'react';
import { Search, Check } from 'lucide-react';
import Image from 'next/image';
import debounce from 'lodash/debounce';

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
  label: string;
};

const LocationSelector = ({ isOpen, onClose, onSelect, currentLocation, label }: LocationSelectorProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const selectorRef = useRef<HTMLDivElement>(null);
  
  // Combine all locations into one list
  const allLocations = [
    { code: 'SGN', name: 'Tp.Hồ Chí Minh', flag: '/images/common/vietnam-flag.svg' },
    ...domesticLocations,
    ...internationalLocations
  ];
  
  // Debounced search handler
  const debouncedSearch = useRef(
    debounce((term: string) => {
      setSearchTerm(term);
    }, 300)
  ).current;

  // Handle input change with debounce
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    debouncedSearch(e.target.value);
  };  // Find current selected location
  const currentLocationObject = allLocations.find(location => location.name === currentLocation);
  
  // Filter locations based on search term
  let filteredLocations = allLocations.filter(
    location => 
      location.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      location.code.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  // Always show current location at top, regardless of search term
  if (currentLocationObject) {
    // First remove current location from filtered list if it exists
    filteredLocations = filteredLocations.filter(location => location.name !== currentLocation);
    
    // If there's a search term and current location doesn't match search, don't add it
    if (!searchTerm || 
        currentLocation.toLowerCase().includes(searchTerm.toLowerCase()) || 
        currentLocationObject.code.toLowerCase().includes(searchTerm.toLowerCase())) {
      // Add current location at the beginning
      filteredLocations.unshift(currentLocationObject);
    }
  }

  // Handle click outside to close the selector
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectorRef.current && !selectorRef.current.contains(event.target as Node) && isOpen) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);  const handleSelect = (location: string) => {
    console.log('Location selected:', location);
    onSelect(location);
    console.log('Closing location selector');
    onClose();
  };
  return (
    <div className="relative w-full h-full">
      {/* Location Display */}
      <div className="flex justify-between items-center h-full w-full">
        <div className="flex-grow flex flex-col justify-between">
          <div className="text-gray-500 text-sm">{label}</div>
          <div className="font-bold text-lg">{currentLocation}</div>
        </div>
      </div>
      
      {/* Dropdown Selector */}
      {isOpen && (        <div 
          ref={selectorRef}
          className="absolute top-[calc(100%+8px)] left-0 bg-white rounded-2xl w-full min-w-[420px] z-50 overflow-hidden"
          style={{ 
            boxShadow: '0px 0px 10px 0px rgba(0, 0, 0, 0.15)',
            border: '1px solid #E5E5E5',
            borderRadius: '20px'
          }}
          onClick={(e) => e.stopPropagation()} // Stop clicks from reaching the parent
        >
          <div className="px-5 pb-5">            {/* Search Bar */}
            <div className="mb-4">
              <div className="bg-[#0075DE] -mx-5 px-5 py-4">
                <div className="bg-white rounded-full flex items-center p-2 px-4">
                  <input
                    type="text"
                    placeholder="Tìm kiếm điểm đến..."
                    className="flex-1 outline-none text-base"
                    onChange={handleSearchChange}
                  />
                  <Search size={24} color="#000" />
                </div>
              </div>            </div>
            
            {/* All Locations */}
            <div 
              className="max-h-[300px] overflow-y-auto"
              style={{ 
                scrollbarWidth: 'thin',
                msOverflowStyle: 'none',
              }}
            >
              <style jsx>{`
                div::-webkit-scrollbar {
                  width: 4px;
                }
                div::-webkit-scrollbar-track {
                  background: #f1f1f1;
                }
                div::-webkit-scrollbar-thumb {
                  background: #c1c1c1;
                  border-radius: 10px;
                }
                div::-webkit-scrollbar-thumb:hover {
                  background: #a1a1a1;
                }
              `}</style>
              {filteredLocations.length > 0 ? (
                filteredLocations.map((location) => {
                  let flagSrc = "/images/common/vietnam-flag.svg";
                  
                  if (location.code === "SEL" || location.code === "CJU") {
                    flagSrc = "/images/common/korea-flag.svg";
                  } else if (location.code === "TYO") {
                    flagSrc = "/images/common/japan-flag.svg";
                  }
                  
                  return (                    <div 
                      key={location.code}
                      className="flex items-center justify-between p-2 hover:bg-gray-50 cursor-pointer rounded-md"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelect(location.name);
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center">
                          <Image 
                            src={flagSrc}
                            alt={location.name}
                            width={24} 
                            height={24} 
                          />
                        </div>
                        <div className="flex items-center">
                          <span className="text-xl font-medium">{location.name}</span>
                          <span className="text-gray-400 ml-3">{location.code}</span>
                        </div>
                      </div>
                      {currentLocation === location.name && (
                        <Check size={24} color="#007BFF" />
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="py-4 text-center text-gray-500">
                  Không tìm thấy địa điểm phù hợp
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LocationSelector;
