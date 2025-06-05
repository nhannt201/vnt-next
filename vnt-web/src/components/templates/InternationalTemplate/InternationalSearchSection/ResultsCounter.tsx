'use client';
import { format } from 'date-fns';

interface ResultsCounterProps {
  total: number;
  showing: { start: number; end: number };
  dateRange: {
    startDate: Date | null;
    endDate: Date | null;
  };
}

const ResultsCounter = ({ total, showing, dateRange }: ResultsCounterProps) => {
  return (    <div className="text-sm text-gray-500 mb-4 text-right">
      {dateRange.startDate && dateRange.endDate 
        ? `Hiển thị ${showing.start} - ${showing.end} trên tổng số ${total} kết quả (${format(dateRange.startDate, 'dd/MM')} - ${format(dateRange.endDate, 'dd/MM')})`
        : `Hiển thị ${showing.start} - ${showing.end} trên tổng số ${total} kết quả`
      }
    </div>
  );
};

export default ResultsCounter;
