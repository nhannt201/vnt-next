'use client';
import { ReactSVG } from 'react-svg';
import DateRangePicker from '@/components/form/DateRangePicker';

interface DateFilterProps {
  dateRange: {
    startDate: Date | null;
    endDate: Date | null;
  };
  onDateChange: (dateRange: {
    startDate: Date | null;
    endDate: Date | null;
  }) => void;
  placeholder?: string;
}

const DateFilter = ({
  dateRange,
  onDateChange,
  placeholder = 'T4, 10 tháng 4 - T5, 11 tháng 4',
}: DateFilterProps) => {
  return (
    <div className="w-full md:w-[250px] relative">
      <ReactSVG
        src="/images/common/calendar.svg"
        className="absolute right-5 top-1/2 transform -translate-y-1/2 z-10 pointer-events-none w-[18px] h-[18px]"
      />{' '}
      <DateRangePicker
        onChange={onDateChange}
        placeholder={placeholder}
        className="w-full h-[45px] bg-white rounded-[5px] shadow-sm font-medium text-[14px] pr-10"
        initialValue={dateRange}
      />
    </div>
  );
};

export default DateFilter;
