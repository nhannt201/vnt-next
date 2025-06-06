'use client';
import { useState, useEffect, useRef } from 'react';
import { Calendar } from 'lucide-react';
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameDay,
  isToday,
  getDay,
  isAfter,
  isBefore,
  isWithinInterval,
} from 'date-fns';
import { vi } from 'date-fns/locale';
// Implement cn utility function directly to avoid import issues
function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

type DateRange = {
  startDate: Date | null;
  endDate: Date | null;
};

type DateRangePickerProps = {
  onChange: (dateRange: DateRange) => void;
  initialValue?: DateRange;
  placeholder?: string;
  className?: string;
};

const DateRangePicker = ({
  onChange,
  initialValue = { startDate: null, endDate: null },
  placeholder = 'Chọn ngày',
  className = '',
}: DateRangePickerProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedRange, setSelectedRange] = useState<DateRange>(initialValue);
  const [hoverDate, setHoverDate] = useState<Date | null>(null);
  const calendarRef = useRef<HTMLDivElement>(null); // Format display string
  const displayValue = () => {
    if (selectedRange.startDate && selectedRange.endDate) {
      const startDay = format(selectedRange.startDate, 'ccccc', { locale: vi });
      const endDay = format(selectedRange.endDate, 'ccccc', { locale: vi });
      const startDate = format(selectedRange.startDate, "d 'tháng' M", {
        locale: vi,
      });
      const endDate = format(selectedRange.endDate, "d 'tháng' M", {
        locale: vi,
      });
      return `${startDay}, ${startDate} - ${endDay}, ${endDate}`;
    } else if (selectedRange.startDate) {
      const startDay = format(selectedRange.startDate, 'ccccc', { locale: vi });
      const startDate = format(selectedRange.startDate, "d 'tháng' M", {
        locale: vi,
      });
      return `${startDay}, ${startDate} - Chọn ngày`;
    }
    return placeholder;
  };

  // Generate days for the current month view
  const generateDays = () => {
    const start = startOfMonth(currentMonth);
    const end = endOfMonth(currentMonth);
    const days = eachDayOfInterval({ start, end });

    // Calculate the day of the week (0 - Sunday, 1 - Monday, ...) of the first day
    const firstDayOfMonth = getDay(start);
    // Create empty slots for days before the first of the month
    const daysWithPadding = Array(firstDayOfMonth).fill(null).concat(days);

    return daysWithPadding;
  };

  // Next month handler
  const nextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  // Previous month handler
  const prevMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  // Handle day selection
  const handleDayClick = (day: Date) => {
    if (
      !selectedRange.startDate ||
      (selectedRange.startDate && selectedRange.endDate)
    ) {
      setSelectedRange({ startDate: day, endDate: null });
    } else {
      if (isBefore(day, selectedRange.startDate)) {
        setSelectedRange({ startDate: day, endDate: selectedRange.startDate });
      } else {
        setSelectedRange({ startDate: selectedRange.startDate, endDate: day });
      }
    }
  };

  // Check if a day is in the selected range
  const isDayInRange = (day: Date) => {
    if (selectedRange.startDate && selectedRange.endDate) {
      return isWithinInterval(day, {
        start: selectedRange.startDate,
        end: selectedRange.endDate,
      });
    }
    return false;
  };

  // Check if a day is in the hover range
  const isDayInHoverRange = (day: Date) => {
    if (selectedRange.startDate && !selectedRange.endDate && hoverDate) {
      return (
        (isAfter(day, selectedRange.startDate) && isBefore(day, hoverDate)) ||
        isSameDay(day, hoverDate)
      );
    }
    return false;
  };

  // Close the calendar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        calendarRef.current &&
        !calendarRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Notify when selection changes
  useEffect(() => {
    if (selectedRange.startDate && selectedRange.endDate) {
      onChange(selectedRange);
    }
  }, [selectedRange, onChange]);
  return (
    <div className={`relative ${className}`}>
      {' '}
      <div
        className="flex items-center h-[45px] bg-white rounded-[5px] border border-gray-100 cursor-pointer relative"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="flex-grow text-black text-[14px] px-[20px] pr-[50px] flex items-center h-full">
          {displayValue()}
        </span>
        <div className="absolute right-[20px] flex items-center h-full">
          <Calendar className="w-[18px] h-[18px] text-black" />
        </div>
      </div>
      {isOpen && (
        <div
          ref={calendarRef}
          className="absolute z-20 mt-1 bg-white border border-gray-100 rounded-lg p-4 w-[320px]"
        >
          <div className="flex justify-between items-center mb-4">
            <button
              onClick={prevMonth}
              className="p-1 hover:bg-gray-100 rounded-full"
            >
              <span className="sr-only">Previous month</span>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <h2 className="text-lg font-medium">
              {format(currentMonth, 'MMMM yyyy', { locale: vi })}
            </h2>
            <button
              onClick={nextMonth}
              className="p-1 hover:bg-gray-100 rounded-full"
            >
              <span className="sr-only">Next month</span>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center">
            {['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'].map((day, idx) => (
              <div key={idx} className="text-sm font-medium text-gray-500">
                {day}
              </div>
            ))}
            {generateDays().map((day, idx) =>
              day ? (
                <div
                  key={idx}
                  className={cn(
                    'h-8 w-8 flex items-center justify-center text-sm rounded-full cursor-pointer',
                    isToday(day) && 'border border-blue-300',
                    selectedRange.startDate !== null &&
                      isSameDay(day, selectedRange.startDate) &&
                      'bg-blue-600 text-white',
                    selectedRange.endDate !== null &&
                      isSameDay(day, selectedRange.endDate) &&
                      'bg-blue-600 text-white',
                    isDayInRange(day) &&
                      (selectedRange.startDate !== null
                        ? !isSameDay(day, selectedRange.startDate)
                        : true) &&
                      (selectedRange.endDate !== null
                        ? !isSameDay(day, selectedRange.endDate)
                        : true) &&
                      'bg-blue-100',
                    isDayInHoverRange(day) && 'bg-blue-50',
                    !isDayInRange(day) &&
                      (selectedRange.startDate !== null
                        ? !isSameDay(day, selectedRange.startDate)
                        : true) &&
                      (selectedRange.endDate !== null
                        ? !isSameDay(day, selectedRange.endDate)
                        : true) &&
                      !isDayInHoverRange(day) &&
                      'hover:bg-gray-100'
                  )}
                  onClick={() => handleDayClick(day)}
                  onMouseEnter={() => setHoverDate(day)}
                >
                  {format(day, 'd')}
                </div>
              ) : (
                <div key={idx} />
              )
            )}
          </div>

          <div className="mt-4 flex justify-between">
            <button
              onClick={() => {
                setSelectedRange({ startDate: null, endDate: null });
              }}
              className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded"
            >
              Hủy
            </button>
            <button
              onClick={() => {
                setIsOpen(false);
                if (selectedRange.startDate && !selectedRange.endDate) {
                  // If only start date is selected, make it a single-day selection
                  setSelectedRange({
                    startDate: selectedRange.startDate,
                    endDate: selectedRange.startDate,
                  });
                  onChange({
                    startDate: selectedRange.startDate,
                    endDate: selectedRange.startDate,
                  });
                }
              }}
              className={`px-3 py-1 text-sm text-white rounded ${
                selectedRange.startDate
                  ? 'bg-blue-600 hover:bg-blue-700'
                  : 'bg-gray-400 cursor-not-allowed'
              }`}
            >
              Áp dụng
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DateRangePicker;
