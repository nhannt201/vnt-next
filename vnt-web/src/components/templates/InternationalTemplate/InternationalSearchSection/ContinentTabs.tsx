'use client';
import { cn } from '@/utils/cn';
import { ReactSVG } from 'react-svg';

interface ContinentOption {
  id: string;
  name: string;
}

interface ContinentTabsProps {
  continents: ContinentOption[];
  selectedContinent: string;
  onContinentSelect: (continentId: string) => void;
}

const ContinentTabs = ({ 
  continents, 
  selectedContinent, 
  onContinentSelect 
}: ContinentTabsProps) => {
  return (
    <div className="flex-shrink-0 pr-[20px]" style={{minWidth: "150px"}}>
      {continents.map((continent) => (
        <div key={continent.id} className="flex items-center mb-3">
          {/* First column - Continent name */}
          <button
            className={cn(
              "w-full h-[35px] flex items-center px-4 text-sm font-medium rounded-[5px]",
              selectedContinent === continent.id
                ? "bg-[#3264FF] text-white"
                : "bg-white text-[#3264FF] border border-[#3264FF]"
            )}
            onClick={() => onContinentSelect(continent.id)}
          >
            <span className="flex-grow text-left">{continent.name}</span>
          </button>
          
          {/* Second column - Double dots SVG */}
          <div className="ml-[20px] flex-shrink-0 z-10">
            <ReactSVG src="/images/common/double-dots.svg" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContinentTabs;