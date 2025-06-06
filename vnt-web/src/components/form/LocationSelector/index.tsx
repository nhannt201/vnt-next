'use client';
import { useState, useRef, useEffect } from 'react';
import { Search } from 'lucide-react';
import Image from 'next/image';
import Flag from 'react-world-flags';
import debounce from 'lodash/debounce';
import { GeoCodeData, LocationSelectorProps, GeoCodeLocation } from './types';
import geocodeData from './geocode.json';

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
  // Check for mobile screen
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Flatten all locations from geocode data (ensuring no duplicates)
  const allLocations: GeoCodeLocation[] = [];
  const seenCodes = new Set<string>();
  const data = geocodeData as GeoCodeData;

  data.forEach((region) => {
    // Add locations from main dataGeoCode
    region.dataGeoCode.forEach((location) => {
      if (!seenCodes.has(location.code)) {
        allLocations.push(location);
        seenCodes.add(location.code);
      }
    });

    // Add locations from subData
    region.subData.forEach((subRegion) => {
      subRegion.dataGeoCode.forEach((location) => {
        if (!seenCodes.has(location.code)) {
          allLocations.push(location);
          seenCodes.add(location.code);
        }
      });
    });
  });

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

  // Filter locations based on search term
  let filteredLocations = allLocations.filter(
    (location) =>
      location.cityName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      location.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      location.countryName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Move selected location to top of the list if it exists in filtered results
  if (
    currentLocationObject &&
    filteredLocations.some((loc) => loc.code === currentLocationCode)
  ) {
    filteredLocations = [
      currentLocationObject,
      ...filteredLocations.filter((loc) => loc.code !== currentLocationCode),
    ];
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

  // Reset search term whenever selector is opened or closed
  useEffect(() => {
    setSearchTerm('');
    // Reset search input value to empty if it exists
    const searchInput = document.querySelector(
      'input[placeholder="Chọn sân bay khởi hành..."]'
    ) as HTMLInputElement;
    if (searchInput) {
      searchInput.value = '';
    }
  }, [isOpen]);

  const handleSelect = (locationCode: string) => {
    onSelect(locationCode);
    onClose();
  };

  return (
    <div className="relative w-full h-full">
      {' '}
      {/* Display current location */}
      <div className="flex justify-between items-center h-full w-full">
        <div className="flex-grow flex flex-col justify-between">
          <div className="text-gray-500 text-xs">{label}</div>{' '}
          <div className="font-bold text-base">
            {currentLocationObject ? (
              <>
                <span>{currentLocationObject.cityName}</span>{' '}
                <span className="text-gray-500">
                  {currentLocationObject.code}
                </span>
              </>
            ) : (
              currentLocationCode
            )}
          </div>
        </div>
      </div>
      {isOpen && (
        <div
          ref={selectorRef}
          className={
            isMobile
              ? 'fixed inset-0 z-50 flex flex-col bg-white overflow-hidden'
              : 'absolute top-[calc(100%+8px)] left-0 bg-white rounded-2xl w-full min-w-[320px] max-w-[420px] z-50 overflow-hidden'
          }
          style={
            isMobile
              ? { maxWidth: '100vw', overflowX: 'hidden' }
              : {
                  boxShadow: '0px 0px 10px 0px rgba(0, 0, 0, 0.15)',
                  border: '1px solid #E5E5E5',
                  background: '#fff',
                }
          }
          onClick={(e) => e.stopPropagation()}
        >
          {' '}
          {/* Search bar with blue background */}
          {isMobile ? (
            <>
              <div
                className="bg-blue-600 px-4 py-3 flex items-center justify-between overflow-hidden"
                style={{ maxWidth: '100vw' }}
              >
                <h2 className="text-white font-semibold text-lg break-words">
                  {label.toUpperCase()}
                </h2>
                <button
                  onClick={onClose}
                  className="text-white flex-shrink-0"
                  aria-label="Đóng"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M18 6L6 18M6 6L18 18"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
              <div
                className="px-4 py-3 bg-gray-50 overflow-hidden"
                style={{ maxWidth: '100vw' }}
              >
                <div
                  className="bg-white rounded-full flex items-center p-2 px-4 border overflow-hidden"
                  style={{ maxWidth: '100%' }}
                >
                  <input
                    type="text"
                    placeholder="Chọn sân bay khởi hành..."
                    className="flex-1 outline-none text-base break-words"
                    onChange={handleSearchChange}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      boxShadow: 'none',
                      padding: 0,
                    }}
                  />
                  <Search size={20} color="#666" />
                </div>
              </div>
            </>
          ) : (
            <div className="bg-blue-600 px-3 py-2">
              <div className="bg-white rounded-full flex items-center p-1.5 px-3">
                <input
                  type="text"
                  placeholder="Chọn sân bay khởi hành..."
                  className="flex-1 outline-none text-sm"
                  onChange={handleSearchChange}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    boxShadow: 'none',
                    padding: 0,
                  }}
                />
                <Search size={18} color="#666" />
              </div>
            </div>
          )}
          {/* Location list with simplified UI */}{' '}
          <div
            className={
              isMobile
                ? 'flex-1 overflow-y-auto overflow-hidden'
                : 'overflow-y-auto max-h-[300px] overflow-hidden'
            }
            style={{
              scrollbarWidth: 'thin',
              msOverflowStyle: 'none',
              maxWidth: '100%',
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

            {/* Show all locations */}
            {filteredLocations.length > 0 ? (
              filteredLocations.map((location) => (
                <div
                  key={location.code}
                  className="flex items-center justify-between py-2 px-3 hover:bg-gray-50 cursor-pointer overflow-hidden"
                  onClick={() => handleSelect(location.code)}
                  style={{ maxWidth: '100%' }}
                >
                  <div
                    className="flex items-center gap-2.5 overflow-hidden"
                    style={{ maxWidth: '100%' }}
                  >
                    <div className="w-7 h-5">
                      <Flag
                        code={location.countryCode}
                        height="20"
                        fallback={
                          <span className="text-xs">
                            {location.countryCode}
                          </span>
                        }
                      />
                    </div>
                    <div>
                      <span className="font-medium text-sm break-words">
                        {location.cityName}{' '}
                      </span>
                      <span className="text-gray-500 text-sm break-words">
                        {location.code}
                      </span>
                    </div>
                  </div>{' '}
                  {currentLocationCode === location.code && (
                    <Image
                      src="/images/common/check.svg"
                      alt="Selected"
                      width={16}
                      height={16}
                      style={{ width: 'auto', height: 'auto' }}
                    />
                  )}
                </div>
              ))
            ) : (
              <div className="py-3 text-center text-gray-500 text-sm">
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
