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
  onSelect: (locationCode: string) => void;
  currentLocationCode: string;
  label: string;
};

const LocationSelector = ({
  isOpen,
  onClose,
  onSelect,
  currentLocationCode,
  label,
}: LocationSelectorProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const selectorRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 760);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const allLocations = [
    { code: 'SGN', name: 'Tp.Hồ Chí Minh', flag: '/images/common/vietnam-flag.svg' },
    ...domesticLocations,
    ...internationalLocations,
  ];

  const debouncedSearch = useRef(
    debounce((term: string) => {
      setSearchTerm(term);
    }, 300)
  ).current;

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    debouncedSearch(e.target.value);
  };

  const currentLocationObject = allLocations.find(
    (location) => location.code === currentLocationCode
  );

  let filteredLocations = allLocations.filter(
    (location) =>
      location.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      location.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (currentLocationObject) {
    filteredLocations = filteredLocations.filter(
      (location) => location.code !== currentLocationCode
    );

    if (
      !searchTerm ||
      currentLocationObject.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      currentLocationObject.code.toLowerCase().includes(searchTerm.toLowerCase())
    ) {
      filteredLocations.unshift(currentLocationObject);
    }
  }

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

  const handleSelect = (locationCode: string) => {
    onSelect(locationCode);
    onClose();
  };
  // Popup luôn phủ kín màn hình mobile giống MobileMenu
  const popupClass = isMobile
    ? 'fixed inset-0 z-50 flex flex-col bg-white transition-opacity duration-300'
    : 'absolute top-[calc(100%+8px)] left-0 bg-white rounded-2xl w-full min-w-[420px] z-50 overflow-hidden';

  const popupStyle = isMobile
    ? {}
    : {
        boxShadow: '0px 0px 10px 0px rgba(0, 0, 0, 0.15)',
        border: '1px solid #E5E5E5',
        borderRadius: '20px',
        background: '#fff',
      };
  // Header với background image giống MobileMenu
  const renderHeaderAndSearch = () => (
    <>
      {isMobile && (
        <div className="relative w-full overflow-hidden" style={{ minHeight: '208px' }}>
          {/* Background image full area */}
          <Image
            src="/images/common/bg-nav-mobile.png"
            alt="Background"
            width={430}
            height={208}
            priority
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Overlay with 70% opacity */}
          <div
            className="absolute inset-0 z-0"
            style={{
              background: 'rgba(0,54,123,0.7)',
            }}
          />
          {/* Logo top left */}
          <div className="absolute top-[25px] left-[20px] z-10">
            <Image
              src="/images/common/logo-white.svg"
              alt="Vietnam Tickets"
              width={120.3}
              height={28.42}
              priority
              style={{ width: 'auto', height: 'auto' }}
            />
          </div>
          {/* Close button top right */}
          <button
            onClick={onClose}
            className="absolute top-[20px] right-[20px] text-white z-10"
            aria-label="Đóng"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          
          {/* Centered title text */}
          <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 w-full flex justify-center px-4 mt-2">
            <span
              style={{
                fontWeight: 800,
                fontSize: 20.99,
                color: '#fff',
                letterSpacing: 1,
                textTransform: 'uppercase',
                textAlign: 'center',
                textShadow: '0 1px 8px rgba(0,0,0,0.18)',
                width: '100%',
                display: 'block',
              }}
            >
              {label}
            </span>
          </div>
          
          {/* Search input at bottom */}
          <div className="absolute bottom-[25px] left-1/2 -translate-x-1/2 z-10 w-full px-[20px]">
            <div className="bg-white rounded-full flex items-center p-2 px-4">
              <input
                type="text"
                placeholder="Tìm kiếm điểm đến..."
                className="flex-1 outline-none text-base"
                onChange={handleSearchChange}
                style={{
                  background: 'transparent',
                  border: 'none',
                  boxShadow: 'none',
                  padding: 0,
                }}
              />
              <Search size={24} color="#000" />
            </div>
          </div>
        </div>
      )}
      {!isMobile && (
        <div className="sticky top-0 z-20 bg-white">
          <div className="bg-[#0075DE] px-5 py-4">
            <div className="bg-white rounded-full flex items-center p-2 px-4">
              <input
                type="text"
                placeholder="Tìm kiếm điểm đến..."
                className="flex-1 outline-none text-base"
                onChange={handleSearchChange}
                style={{
                  background: 'transparent',
                  border: 'none',
                  boxShadow: 'none',
                  padding: 0,
                }}
              />
              <Search size={24} color="#000" />
            </div>
          </div>
        </div>
      )}
    </>
  );

  return (
    <div className="relative w-full h-full">
      {/* Hiển thị địa điểm hiện tại */}
      <div className="flex justify-between items-center h-full w-full">
        <div className="flex-grow flex flex-col justify-between">
          <div className="text-gray-500 text-sm">{label}</div>
          <div className="font-bold text-lg">
            {currentLocationObject?.name || currentLocationCode}
          </div>
        </div>
      </div>

      {isOpen && (
        <div
          ref={selectorRef}
          className={popupClass}
          style={popupStyle}
          onClick={(e) => e.stopPropagation()}
        >
          {renderHeaderAndSearch()}          {/* Danh sách địa điểm cuộn với padding giống MobileMenu */}
          <div
            className={
              isMobile
                ? 'flex-1 overflow-y-auto px-[20px] pt-[17px]'
                : 'overflow-y-auto max-h-[300px] px-5 pb-5'
            }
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
                let flagSrc = '/images/common/vietnam-flag.svg';
                if (location.code === 'SEL' || location.code === 'CJU') {
                  flagSrc = '/images/common/korea-flag.svg';
                } else if (location.code === 'TYO') {
                  flagSrc = '/images/common/japan-flag.svg';
                }
                return (
                  <div
                    key={location.code}
                    className="flex items-center justify-between p-2 hover:bg-gray-50 cursor-pointer rounded-md"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelect(location.code);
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
                    {currentLocationCode === location.code && (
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
      )}
    </div>
  );
};

export default LocationSelector;