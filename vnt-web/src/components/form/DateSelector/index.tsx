'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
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
  parse,
} from 'date-fns';
import { vi } from 'date-fns/locale';

type DateSelectorProps = {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (date: string) => void;
  selectedDate: string;
  label: string;
};

const DateSelector = ({
  isOpen,
  onClose,
  onSelect,
  selectedDate,
  label,
}: DateSelectorProps) => {
  // Mobile detection state
  const [isMobile, setIsMobile] = useState(false);

  // Reference for click outside handling
  const datePickerRef = useRef<HTMLDivElement>(null);
  const today = new Date();
  const [displayDate, setDisplayDate] = useState<Date>(() => today);
  const [selectedDateObj, setSelectedDateObj] = useState<Date | null>(
    () => today
  );
  const [hoverDate, setHoverDate] = useState<Date | null>(null);
  // Mobile detection effect
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Parse the selected date if possible, otherwise use current date
  const parseDateFromString = useCallback((): Date => {
    try {
      // Try to parse the date format "T5, 4 Thg 4" or similar formats
      const parts = selectedDate.split(',');
      if (parts.length >= 2) {
        const datePart = parts[1].trim(); // e.g. "4 Thg 4"

        // Create a pattern based on Vietnamese locale format
        // This approach uses the parse function from date-fns
        const parsedDate = parse(datePart, 'd MMM', new Date(), { locale: vi });

        if (!isNaN(parsedDate.getTime())) {
          return parsedDate;
        }
      }
    } catch (e) {
      console.error('Error parsing date:', e);
    }

    // Fallback to current date
    return new Date();
  }, [selectedDate]);

  useEffect(() => {
    // Initialize selected date when component mounts or when selectedDate changes
    try {
      const initialDate = parseDateFromString();
      setSelectedDateObj(initialDate);

      // Always set display date based on the selected date
      // This ensures the calendar opens showing the month of the selected date
      setDisplayDate(initialDate);
    } catch (error) {
      console.error('Error initializing date:', error);
    }
  }, [parseDateFromString, selectedDate]);

  // Ensure UI updates when selected date changes
  useEffect(() => {
    // This effect only needs to run when selectedDateObj changes
    // We don't need to update displayDate here as we want to maintain the month view

    // Instead, we can force a component re-render by using a state update that doesn't change the value
    if (selectedDateObj) {
      // This is just to trigger a re-render without changing any values
      setHoverDate(null);
    }
  }, [selectedDateObj]);

  // Handle click outside to close the datepicker
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        datePickerRef.current &&
        !datePickerRef.current.contains(event.target as Node) &&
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

  // Effect to handle calendar open state
  useEffect(() => {
    if (isOpen) {
      // When calendar opens, if there's a selected date, show that month
      // Otherwise show current month
      if (selectedDateObj) {
        // Create a new date with same month/year as the selected date
        const newDisplayDate = new Date(selectedDateObj);
        setDisplayDate(newDisplayDate);
      } else {
        setDisplayDate(new Date()); // Current month
      }
    }
  }, [isOpen, selectedDateObj]);

  // Generate days for the current month view
  const daysInMonth = eachDayOfInterval({
    start: startOfMonth(displayDate),
    end: endOfMonth(displayDate),
  });

  // Get the day of week for the first day of the month (0 = Sunday, 1 = Monday, etc.)
  const firstDayOfMonth = getDay(startOfMonth(displayDate));
  // Adjust for Monday as first day of week (0 = Monday in our UI)
  const adjustedFirstDay = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;

  // Create array for empty cells before the first day of month
  const emptyDays = Array.from({ length: adjustedFirstDay }, (_, i) => i);

  // Handle month navigation
  const prevMonth = () => {
    setDisplayDate((prev) => subMonths(prev, 1));
  };

  const nextMonth = () => {
    setDisplayDate((prev) => addMonths(prev, 1));
  }; // Handle date selection
  const handleSelect = (date: Date) => {
    // Create a new Date object to ensure we're not working with references
    const newSelectedDate = new Date(date);

    // Update the selected date
    setSelectedDateObj(newSelectedDate);

    // No need to update displayDate here, as we want to stay on the same month view
    // This will trigger the useEffect that watches selectedDateObj
  };

  // Handle confirmation button click
  const handleConfirm = () => {
    // Temporarily store the current selected date
    const currentSelectedDate = selectedDateObj;

    // First close the calendar to ensure state update
    onClose();

    // Then update the selected date after a small delay to ensure proper state flow
    if (currentSelectedDate) {
      setTimeout(() => {
        const dayOfWeek = format(currentSelectedDate, 'EEEEEE', {
          locale: vi,
        }).toUpperCase();
        const dayOfMonth = format(currentSelectedDate, 'd', { locale: vi });
        const monthShort = format(currentSelectedDate, 'MMM', { locale: vi });

        // Keep the formatting consistent but don't include the label in the returned value
        const formattedDate = `${dayOfWeek}, ${dayOfMonth} ${monthShort}`;
        onSelect(formattedDate);
      }, 0);
    }
  }; // Format current month display: "Thg4, 2024"
  const formattedMonth = format(displayDate, 'MMM, yyyy', { locale: vi });
  // Day labels - starting with Monday (Vietnam calendar)
  const dayLabels = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  const formatSelectedDate = () => {
    // Make sure we're using the most up-to-date selectedDateObj
    if (selectedDateObj) {
      try {
        // Display the selected date (no additional days)
        const dayOfWeek = format(selectedDateObj, 'EEEEEE', {
          locale: vi,
        }).toUpperCase();
        const dayOfMonth = format(selectedDateObj, 'd', { locale: vi });
        const monthShort = format(selectedDateObj, 'MMM', { locale: vi });

        // Also include year if it's different from the current year
        const currentYear = new Date().getFullYear();
        const selectedYear = selectedDateObj.getFullYear();
        const yearDisplay =
          selectedYear !== currentYear ? `, ${selectedYear}` : '';

        return `${label} ${dayOfWeek}, ${dayOfMonth} ${monthShort}${yearDisplay}`;
      } catch (error) {
        console.error(
          'Error formatting selected date:',
          error,
          selectedDateObj
        );
      }
    }

    // Fallback if no date is selected or error occurred
    const today = new Date();
    const dayOfWeek = format(today, 'EEEEEE', { locale: vi }).toUpperCase();
    const dayOfMonth = format(today, 'd', { locale: vi });
    const monthShort = format(today, 'MMM', { locale: vi });
    return `${label} ${dayOfWeek}, ${dayOfMonth} ${monthShort}`;
  };
  // Render the date display component
  const renderDateDisplay = () => {
    return (
      <div className="flex justify-between items-center h-full w-full cursor-pointer">
        {/* Left section with label and date (takes all available width) */}
        <div className="flex-grow flex flex-col justify-between">
          <div className="text-gray-500 text-xs">{label}</div>
          <div className="font-bold text-base">{selectedDate}</div>
        </div>
        {/* Fixed width calendar icon section */}{' '}
        <div className="w-[50px] flex items-center justify-center h-full">
          <Image
            src="/images/booking/calendar.svg"
            alt="Calendar"
            width={20}
            height={20}
            style={{ width: 'auto', height: 'auto' }}
          />
        </div>
      </div>
    );
  };
  // Return just the display if not open
  if (!isOpen) {
    return renderDateDisplay();
  }

  // Mobile fullscreen modal
  if (isMobile) {
    return (
      <>
        {renderDateDisplay()}
        <div
          className="fixed inset-0 z-50 bg-white overflow-y-auto overflow-hidden"
          style={{ maxWidth: '100vw', overflowX: 'hidden' }}
        >
          {' '}
          {/* Simple header */}
          <div
            className="bg-blue-600 px-4 py-3 flex items-center justify-between overflow-hidden"
            style={{ maxWidth: '100vw' }}
          >
            <h2 className="text-white font-semibold text-lg break-words">
              Chọn ngày khởi hành
            </h2>
            <button onClick={onClose} className="text-white flex-shrink-0">
              <X size={24} />
            </button>
          </div>
          {/* Content */}
          <div
            className="px-[20px] pt-5 pb-5 overflow-hidden"
            style={{ maxWidth: '100vw' }}
          >
            <div className="w-full mb-6">
              <div
                className="flex justify-between items-center px-5 py-3 shadow-[0_2px_4px_rgba(0,0,0,0.05)] w-full bg-white rounded-lg overflow-hidden"
                style={{ maxWidth: '100%' }}
              >
                <div className="pl-1">
                  <button
                    className="w-8 h-8 rounded-full bg-[#F2F2F2] flex items-center justify-center cursor-pointer shadow-sm"
                    onClick={prevMonth}
                    style={{ width: '32px', height: '32px' }}
                  >
                    <ChevronLeft size={16} className="text-gray-600" />
                  </button>
                </div>
                <h3
                  style={{
                    fontWeight: 500,
                    fontSize: '16px',
                    lineHeight: '24px',
                    letterSpacing: '0.38px',
                  }}
                >
                  {formattedMonth}
                </h3>
                <div className="pr-1">
                  <button
                    className="w-8 h-8 rounded-full bg-[#F2F2F2] flex items-center justify-center cursor-pointer shadow-sm"
                    onClick={nextMonth}
                    style={{ width: '32px', height: '32px' }}
                  >
                    <ChevronRight size={16} className="text-gray-600" />
                  </button>
                </div>
              </div>
            </div>

            {/* Days of week header */}
            <div className="grid grid-cols-7 mb-4">
              {dayLabels.map((day, index) => (
                <div
                  key={index}
                  className={`text-center font-semibold ${
                    index >= 5 ? 'text-pink-500' : 'text-blue-500'
                  }`}
                  style={{
                    fontSize: '16px',
                    lineHeight: '24px',
                    letterSpacing: '0.38px',
                  }}
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-1">
              {/* Empty cells for days before start of month */}
              {emptyDays.map((_, index) => (
                <div key={`empty-${index}`} className="aspect-square"></div>
              ))}

              {/* Actual days in month */}
              {daysInMonth.map((day) => {
                const isSelected = selectedDateObj
                  ? isSameDay(day, selectedDateObj)
                  : false;
                const isCurrent = isToday(day);
                const isHovered = hoverDate ? isSameDay(day, hoverDate) : false;

                // Base styles for day cells
                const baseStyle =
                  'flex items-center justify-center cursor-pointer relative';

                let bgColor = 'bg-white';
                let textColor = 'text-[#3E67B2]';

                // Weekend styling - 6 is Saturday (index 5), 0 is Sunday (index 6)
                const dayOfWeek = getDay(day);

                if (dayOfWeek === 6 || dayOfWeek === 0) {
                  // Weekend
                  textColor = 'text-pink-500';
                }

                // Special states
                if (isSelected) {
                  bgColor = 'bg-blue-600';
                  textColor = 'text-white';
                } else if (isHovered) {
                  bgColor = 'bg-blue-100';
                } else if (isCurrent) {
                  bgColor = 'bg-amber-200'; // Current day is yellow/amber
                }

                // Create hover class conditionally - don't apply hover effect to selected date
                const hoverClass = isSelected ? '' : 'hover:bg-blue-100';

                // Fixed day cell styling
                return (
                  <div
                    key={day.toString()}
                    className={`${baseStyle} ${bgColor} ${hoverClass} rounded-md`}
                    onClick={() => handleSelect(day)}
                    onMouseEnter={() => !isSelected && setHoverDate(day)}
                    onMouseLeave={() => !isSelected && setHoverDate(null)}
                    style={{
                      height: '50px',
                      borderRadius: '5px',
                      fontWeight: 600,
                      fontSize: '16px',
                      lineHeight: '24px',
                      letterSpacing: '0.38px',
                    }}
                  >
                    <span className={textColor}>{format(day, 'd')}</span>
                    {isSelected && (
                      <div className="absolute bottom-1 w-1 h-1 rounded-full bg-white"></div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="bg-white rounded-lg mt-6">
              <div
                style={{
                  fontFamily: 'Roboto',
                  fontWeight: 500,
                  fontSize: '16px',
                  lineHeight: '100%',
                  letterSpacing: '0%',
                  paddingTop: '20px',
                }}
              >
                {formatSelectedDate()}
              </div>
              <div
                className="mt-4 text-[#A1A1A1] text-left"
                style={{
                  fontFamily: 'Roboto',
                  fontWeight: 500,
                  fontSize: '14px',
                  lineHeight: '100%',
                  letterSpacing: '0%',
                }}
              >
                Tất cả thời gian đều được tính theo giờ địa phương
              </div>
            </div>
          </div>
          {/* Fixed bottom button */}
          <div
            className="fixed bottom-0 left-0 right-0 p-[20px] bg-white border-t border-gray-200 overflow-hidden"
            style={{ maxWidth: '100vw' }}
          >
            <button
              className="w-full py-4 text-white font-semibold rounded cursor-pointer hover:bg-blue-700 break-words"
              onClick={(e) => {
                e.stopPropagation();
                handleConfirm();
              }}
              style={{
                background: '#3264FF',
                fontWeight: 600,
                fontSize: '18px',
                lineHeight: '100%',
                letterSpacing: '0%',
                borderRadius: '5px',
              }}
            >
              Xác Nhận Ngày Khởi Hành
            </button>
          </div>
        </div>
      </>
    );
  }

  // Desktop dropdown (original design)
  return (
    <>
      {renderDateDisplay()}{' '}
      <div
        ref={datePickerRef}
        className="absolute top-full left-0 mt-2 bg-white rounded-2xl w-full min-w-[320px] max-w-[420px] z-30 overflow-hidden"
        style={{
          fontFamily: 'Roboto',
          boxShadow: '0px 0px 10px 0px #00000026',
        }}
      >
        {' '}
        <div className="px-3 pt-3 pb-3">
          <h3
            className="font-medium text-base mb-3"
            style={{
              fontSize: '16px',
              lineHeight: '100%',
              letterSpacing: '1%',
            }}
          >
            Chọn ngày khởi hành linh hoạt
          </h3>
          <div className="w-[calc(100%+24px)] mb-4 relative -mx-3">
            {' '}
            <div className="w-full h-[1px] bg-gray-200 absolute top-0 left-0"></div>
            <div className="flex justify-between items-center px-3 py-2 shadow-[0_2px_4px_rgba(0,0,0,0.05)] w-full">
              <div className="pl-1">
                <button
                  className="w-7 h-7 rounded-full bg-[#F2F2F2] flex items-center justify-center cursor-pointer shadow-sm"
                  onClick={prevMonth}
                  style={{ width: '28px', height: '28px' }}
                >
                  <ChevronLeft size={14} className="text-gray-600" />
                </button>
              </div>
              <h3
                style={{
                  fontWeight: 500,
                  fontSize: '14px',
                  lineHeight: '20px',
                  letterSpacing: '0.38px',
                }}
              >
                {formattedMonth}
              </h3>
              <div className="pr-1">
                <button
                  className="w-7 h-7 rounded-full bg-[#F2F2F2] flex items-center justify-center cursor-pointer shadow-sm"
                  onClick={nextMonth}
                  style={{ width: '28px', height: '28px' }}
                >
                  {' '}
                  <ChevronRight size={14} className="text-gray-600" />
                </button>
              </div>
            </div>
          </div>

          {/* Days of week header */}
          <div className="grid grid-cols-7 mb-2">
            {dayLabels.map((day, index) => (
              <div
                key={index}
                className={`text-center font-semibold ${
                  index >= 5 ? 'text-pink-500' : 'text-blue-500'
                }`}
                style={{
                  fontSize: '13px',
                  lineHeight: '18px',
                  letterSpacing: '0.38px',
                }}
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar grid */}
          <div className="grid grid-cols-7 gap-1">
            {/* Empty cells for days before start of month */}
            {emptyDays.map((_, index) => (
              <div key={`empty-${index}`} className="aspect-square"></div>
            ))}
            {/* Actual days in month */}
            {daysInMonth.map((day) => {
              const isSelected = selectedDateObj
                ? isSameDay(day, selectedDateObj)
                : false;
              const isCurrent = isToday(day);
              const isHovered = hoverDate ? isSameDay(day, hoverDate) : false;

              // Base styles for day cells
              const baseStyle =
                'flex items-center justify-center cursor-pointer relative';

              let bgColor = 'bg-white';
              let textColor = 'text-[#3E67B2]';

              // Weekend styling - 6 is Saturday (index 5), 0 is Sunday (index 6)
              const dayOfWeek = getDay(day);

              if (dayOfWeek === 6 || dayOfWeek === 0) {
                // Weekend
                textColor = 'text-pink-500';
              }

              // Special states
              if (isSelected) {
                bgColor = 'bg-blue-600';
                textColor = 'text-white';
              } else if (isHovered) {
                bgColor = 'bg-blue-100';
              } else if (isCurrent) {
                bgColor = 'bg-amber-200'; // Current day is yellow/amber
              }
              // Create hover class conditionally - don't apply hover effect to selected date
              const hoverClass = isSelected ? '' : 'hover:bg-blue-100';

              // Fixed day cell styling
              return (
                <div
                  key={day.toString()}
                  className={`${baseStyle} ${bgColor} ${hoverClass} rounded-md`}
                  onClick={() => handleSelect(day)}
                  onMouseEnter={() => !isSelected && setHoverDate(day)}
                  onMouseLeave={() => !isSelected && setHoverDate(null)}
                  style={{
                    height: '35px',
                    borderRadius: '5px',
                    fontWeight: 600,
                    fontSize: '14px',
                    lineHeight: '20px',
                    letterSpacing: '0.38px',
                  }}
                >
                  <span className={textColor}>{format(day, 'd')}</span>
                  {isSelected && (
                    <div className="absolute bottom-1 w-1 h-1 rounded-full bg-white"></div>
                  )}
                </div>
              );
            })}{' '}
          </div>

          <div className="bg-white rounded-lg mt-4">
            <div
              style={{
                fontFamily: 'Roboto',
                fontWeight: 500,
                fontSize: '14px',
                lineHeight: '100%',
                letterSpacing: '0%',
                paddingTop: '16px',
              }}
            >
              {formatSelectedDate()}
            </div>{' '}
            <div
              className="mt-3 text-[#A1A1A1] text-left"
              style={{
                fontFamily: 'Roboto',
                fontWeight: 500,
                fontSize: '12px',
                lineHeight: '100%',
                letterSpacing: '0%',
              }}
            >
              Tất cả thời gian đều được tính theo giờ địa phương
            </div>
            <button
              className="w-full py-3 text-white font-semibold rounded cursor-pointer hover:bg-blue-700 mt-3"
              onClick={(e) => {
                // Stop event propagation to prevent any parent handlers from triggering
                e.stopPropagation();
                handleConfirm();
              }}
              style={{
                background: '#3264FF',
                fontWeight: 600,
                fontSize: '16px',
                lineHeight: '100%',
                letterSpacing: '0%',
                borderRadius: '5px',
              }}
            >
              {' '}
              Xác Nhận Ngày Khởi Hành
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default DateSelector;
