'use client';
import { ChevronDown } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { cn } from '@/utils/cn';

interface MobileFilterSelectsProps {
  continents: Array<{ id: string; name: string }>;
  selectedContinent: string;
  onContinentChange: (continentId: string) => void;
  countries: Array<{ label: string; value: string; selected: boolean }>;
  selectedCountries: string[];
  onCountryChange: (countryId: string) => void;
}

const MobileFilterSelects = ({
  continents,
  selectedContinent,
  onContinentChange,
  countries,
  selectedCountries,
  onCountryChange,
}: MobileFilterSelectsProps) => {
  const [continentDropdownOpen, setContinentDropdownOpen] = useState(false);
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const continentRef = useRef<HTMLDivElement>(null);
  const countryRef = useRef<HTMLDivElement>(null);

  // Get the selected continent name
  const selectedContinentName =
    continents.find((c) => c.id === selectedContinent)?.name || 'Châu Á';

  // Get the selected country name (just taking the first one if multiple are selected)
  const selectedCountryName =
    selectedCountries.length > 0
      ? countries.find((c) => c.value === selectedCountries[0])?.label ||
        'Việt Nam'
      : 'Chọn quốc gia';

  // Show multiple countries selection with a counter
  const displayCountryName =
    selectedCountries.length > 1
      ? `${selectedCountryName} +${selectedCountries.length - 1}`
      : selectedCountryName;

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        continentRef.current &&
        !continentRef.current.contains(event.target as Node)
      ) {
        setContinentDropdownOpen(false);
      }
      if (
        countryRef.current &&
        !countryRef.current.contains(event.target as Node)
      ) {
        setCountryDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div>
      <div className="mb-3 text-base font-medium">Bộ lọc</div>
      <div className="w-full flex flex-row gap-4">
        {/* Continent Select */}
        <div className="relative flex-1" ref={continentRef}>
          <div
            className="flex items-center justify-between h-[45px] px-4 bg-white rounded-[5px] border border-gray-100 cursor-pointer"
            onClick={() => setContinentDropdownOpen(!continentDropdownOpen)}
          >
            <div className="text-black font-medium text-[14px]">
              {selectedContinentName}
            </div>
            <ChevronDown
              size={16}
              className={cn(
                'text-black transition-transform duration-200',
                continentDropdownOpen ? 'transform rotate-180' : ''
              )}
            />
          </div>

          {continentDropdownOpen && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-[5px] border border-gray-100 z-30 shadow-sm">
              {continents.map((continent) => (
                <div
                  key={continent.id}
                  className={cn(
                    'px-4 py-3 cursor-pointer hover:bg-gray-50',
                    selectedContinent === continent.id
                      ? 'text-[#3264FF] font-medium'
                      : 'text-black'
                  )}
                  onClick={() => {
                    onContinentChange(continent.id);
                    setContinentDropdownOpen(false);
                  }}
                >
                  <span className="text-[14px]">{continent.name}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Country Select */}
        <div className="relative flex-1" ref={countryRef}>
          <div
            className="flex items-center justify-between h-[45px] px-4 bg-white rounded-[5px] border border-gray-100 cursor-pointer"
            onClick={() => setCountryDropdownOpen(!countryDropdownOpen)}
          >
            <div className="text-black font-medium text-[14px]">
              {displayCountryName}
            </div>
            <ChevronDown
              size={16}
              className={cn(
                'text-black transition-transform duration-200',
                countryDropdownOpen ? 'transform rotate-180' : ''
              )}
            />
          </div>

          {countryDropdownOpen && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-[5px] border border-gray-100 z-30 shadow-sm max-h-60 overflow-y-auto">
              <div className="py-2">
                {/* Selected countries first */}
                {countries
                  .filter((country) =>
                    selectedCountries.includes(country.value)
                  )
                  .map((country) => (
                    <div
                      key={country.value}
                      className="px-4 py-3 cursor-pointer hover:bg-gray-50 flex items-center justify-between text-[#3264FF]"
                      onClick={() => {
                        onCountryChange(country.value);
                        setCountryDropdownOpen(false);
                      }}
                    >
                      <span className="text-[14px] font-medium">
                        {country.label}
                      </span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M13.3332 4L5.99984 11.3333L2.6665 8"
                          stroke="#3264FF"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  ))}

                {/* Divider if there are selected countries */}
                {selectedCountries.length > 0 &&
                  countries.some(
                    (country) => !selectedCountries.includes(country.value)
                  ) && (
                    <div className="mx-4 my-2 border-t border-gray-200"></div>
                  )}

                {/* Unselected countries */}
                {countries
                  .filter(
                    (country) => !selectedCountries.includes(country.value)
                  )
                  .map((country) => (
                    <div
                      key={country.value}
                      className="px-4 py-3 cursor-pointer hover:bg-gray-50 flex items-center justify-between text-black"
                      onClick={() => {
                        onCountryChange(country.value);
                        setCountryDropdownOpen(false);
                      }}
                    >
                      <span className="text-[14px] font-medium">
                        {country.label}
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MobileFilterSelects;
