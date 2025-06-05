'use client';
import { cn } from '@/utils/cn';
import Image from 'next/image';

interface CountryOption {
  label: string;
  value: string;
  selected: boolean;
}

interface CountryFilterProps {
  countries: CountryOption[];
  selectedCountries: string[];
  onCountrySelect: (countryValue: string) => void;
}

const CountryFilter = ({ 
  countries, 
  selectedCountries, 
  onCountrySelect 
}: CountryFilterProps) => {  return (
    <div className="flex-1 pl-[20px] h-full overflow-hidden">
      <div className="flex flex-wrap gap-2 max-h-[300px] overflow-y-auto py-1 pr-1">
        {countries.map((country) => (          
          <div key={country.value} className="relative mb-2 mt-1">
            <button
              className={cn(
                "px-4 h-[28px] rounded-[5px] flex items-center font-medium text-[14px]",
                selectedCountries.includes(country.value)
                  ? "bg-[#3264FF] text-white"
                  : "bg-gray-100 text-black hover:bg-gray-200"
              )}
              onClick={() => onCountrySelect(country.value)}
            >
              {country.label}
            </button>
            {selectedCountries.includes(country.value) && (
              <div 
                className="absolute -top-2 -right-2 w-4 h-4 cursor-pointer z-10"
                onClick={(e) => {
                  e.stopPropagation();
                  onCountrySelect(country.value);
                }}
                style={{ overflow: 'visible' }}
              >
                <Image
                  src="/images/common/close.svg"
                  alt="Xóa"
                  width={16}
                  height={16}
                  className="bg-white rounded-full"
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CountryFilter;

