'use client';
import { format } from 'date-fns';
import { cn } from '@/utils/cn';

interface ResultsCounterProps {
  total: number;
  showing: { start: number; end: number };
  dateRange: {
    startDate: Date | null;
    endDate: Date | null;
  };
  className?: string;
}

const ResultsCounter = ({ total, showing, dateRange, className }: ResultsCounterProps) => {
  return (    
    <div className={cn("text-sm text-gray-500 mb-4 text-right", className)}>
      {dateRange.startDate && dateRange.endDate 
        ? `Hiển thị ${showing.start} - ${showing.end} trên tổng số ${total} kết quả (${format(dateRange.startDate, 'dd/MM')} - ${format(dateRange.endDate, 'dd/MM')})`
        : `Hiển thị ${showing.start} - ${showing.end} trên tổng số ${total} kết quả`
      }
    </div>
  );
};

export default ResultsCounter;
