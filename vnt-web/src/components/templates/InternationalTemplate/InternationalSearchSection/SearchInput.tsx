'use client';
import { Search } from 'lucide-react';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const SearchInput = ({
  value,
  onChange,
  placeholder = 'Nhập tên thành phố/tỉnh bạn muốn đi...',
}: SearchInputProps) => {
  return (
    <div className="relative flex-1">
      <Search
        className="absolute left-4 top-1/2 transform -translate-y-1/2 text-black"
        size={18}
      />
      <input
        type="text"
        placeholder={placeholder}
        className="w-full h-[45px] pl-12 pr-3 bg-white rounded-[5px] border border-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500 text-black text-[14px]"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};

export default SearchInput;
