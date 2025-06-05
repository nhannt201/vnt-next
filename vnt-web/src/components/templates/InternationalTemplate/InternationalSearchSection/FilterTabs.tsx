'use client';
import { cn } from '@/utils/cn';
import { SlidersHorizontal } from 'lucide-react';

interface FilterTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const FilterTabs = ({ activeTab, onTabChange }: FilterTabsProps) => {
  return (
    <div className="flex items-center h-[45px] bg-white rounded-[5px] md:min-w-[200px] border border-gray-100">      
      <button
        className={cn(
          "h-full px-[20px] rounded-[5px] transition-all font-medium flex items-center justify-center whitespace-nowrap",
          activeTab === "all" 
            ? "text-[#3264FF]" 
            : "text-black"
        )}
        onClick={() => onTabChange("all")}
      >
        Tất cả
      </button>
      <div className="h-[25px] w-[1px] bg-gray-300"></div>      
      <button
        className={cn(
          "h-full px-[20px] rounded-[5px] flex items-center justify-center transition-all font-medium whitespace-nowrap",
          activeTab !== "all" 
            ? "text-[#3264FF]" 
            : "text-black"
        )}
        onClick={() => onTabChange("filter")}
      >        <span className="mr-2">Bộ lọc</span>
        <SlidersHorizontal 
          className={cn(
            "w-4 h-4",
            activeTab !== "all" ? "text-[#3264FF]" : "text-black"
          )}
        />
      </button>
    </div>
  );
};

export default FilterTabs;
