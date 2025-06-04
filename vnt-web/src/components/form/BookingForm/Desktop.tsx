'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Search, RefreshCw } from 'lucide-react';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import FilterOptions, {
  FlightType,
  SeatClass,
  PassengerCount,
} from '@/components/form/FilterOptions';
import LocationSelector from '@/components/form/LocationSelector';
import DateSelector from '@/components/form/DateSelector';
import { DEFAULT_LOCATIONS } from '@/components/form/LocationSelector/utils';
import {
  generateFlightSearchUrl,
  generateMultiCitySearchUrl,
  createDefaultMultiCityLegs,
  type FlightSearchParams,
  type MultiCitySearchParams,
} from '@/utils/flightParams';
import MultiCityForm, {
  type MultiCityLeg,
} from '@/components/form/MultiCityForm';

const BookingFormDesktop = () => {
  const [activeTab, setActiveTab] = useState('flight');
  const [fromLocationCode, setFromLocationCode] = useState<string>(
    DEFAULT_LOCATIONS.SGN
  );
  const [toLocationCode, setToLocationCode] = useState<string>(
    DEFAULT_LOCATIONS.ICN
  );

  // Initialize dates with current date in the correct format
  const currentDate = new Date();
  const formattedCurrentDate = format(currentDate, 'EEEEEE, d MMM', {
    locale: vi,
  })
    .replace('.', '')
    .toUpperCase();
  const [departureDate, setDepartureDate] = useState(formattedCurrentDate);
  const [returnDate, setReturnDate] = useState(formattedCurrentDate);
  const [isCombo, setIsCombo] = useState(false);
  // State for flight options
  const [flightType, setFlightType] = useState<FlightType>('round-trip');
  const [seatClass, setSeatClass] = useState<SeatClass>('all');
  // State for passengers
  const [passengerCount, setPassengerCount] = useState<PassengerCount>({
    adults: 1,
    children: 0,
    infants: 0,
  });

  // Multi-city state
  const [multiCityLegs, setMultiCityLegs] = useState<MultiCityLeg[]>(() =>
    createDefaultMultiCityLegs(DEFAULT_LOCATIONS.SGN, formattedCurrentDate)
  );

  // State for dropdowns
  const [fromSelectorOpen, setFromSelectorOpen] = useState(false);
  const [toSelectorOpen, setToSelectorOpen] = useState(false);
  const [departureDateOpen, setDepartureDateOpen] = useState(false);
  const [returnDateOpen, setReturnDateOpen] = useState(false);

  // Function to switch from and to locations
  const switchLocations = () => {
    const temp = fromLocationCode;
    setFromLocationCode(toLocationCode);
    setToLocationCode(temp);
  };

  // Function to handle departure date changes
  const handleDepartureDate = (date: string) => {
    setDepartureDate(date);
    setDepartureDateOpen(false); // Explicitly close the date picker
  };

  // Function to handle return date changes
  const handleReturnDate = (date: string) => {
    setReturnDate(date);
    setReturnDateOpen(false); // Explicitly close the date picker
  };

  return (
    <div className="absolute top-[25px] md:left-[20px] lg:left-[50px] bg-white rounded-2xl shadow-lg px-[25px] md:px-[35px] lg:px-[49px] py-[25px] md:py-[35px] w-[calc(100%-40px)] md:w-[calc(100%-40px)] lg:max-w-[810px] z-10 mx-auto left-0 right-0 md:mx-0 md:right-auto">
      <div className="flex flex-col gap-4 md:gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl md:text-3xl font-bold">
            Du lịch khắp mọi nơi dễ dàng cùng Vietnam Tickets
          </h1>
          {/* Tabs */}
          <div className="flex gap-2 md:gap-4 mt-3 md:mt-4 flex-wrap">
            <button
              className={`flex items-center gap-1 md:gap-2 px-3 md:px-6 h-[40px] justify-center rounded-full border cursor-pointer text-sm md:text-base ${
                activeTab === 'flight'
                  ? 'bg-[#1D4DE1] text-white border-[#1D4DE1]'
                  : 'bg-white text-[#1D4DE1] border-[#1D4DE1]'
              }`}
              onClick={() => setActiveTab('flight')}
            >
              {' '}
              <Image
                src="/images/booking/airline-fly.svg"
                alt="Vé máy bay"
                width={20}
                height={20}
                className={`${activeTab === 'flight' ? 'filter brightness-0 invert' : ''} md:w-6 md:h-6`}
                style={{ width: 'auto', height: 'auto' }}
              />
              <span>Vé máy bay</span>
            </button>
            <button
              className={`flex items-center gap-1 md:gap-2 px-3 md:px-6 h-[40px] justify-center rounded-full border cursor-pointer text-sm md:text-base ${
                activeTab === 'tour'
                  ? 'bg-[#1D4DE1] text-white border-[#1D4DE1]'
                  : 'bg-white text-[#1D4DE1] border-[#1D4DE1]'
              }`}
              onClick={() => setActiveTab('tour')}
            >
              {' '}
              <Image
                src="/images/booking/tour.svg"
                alt="Tour du lịch"
                width={20}
                height={20}
                className={`${activeTab === 'tour' ? 'filter brightness-0 invert' : ''} md:w-6 md:h-6`}
                style={{ width: 'auto', height: 'auto' }}
              />
              <span>Tour du lịch</span>
            </button>
            <button
              className={`flex items-center gap-1 md:gap-2 px-3 md:px-6 h-[40px] justify-center rounded-full border cursor-pointer text-sm md:text-base ${
                activeTab === 'visa'
                  ? 'bg-[#1D4DE1] text-white border-[#1D4DE1]'
                  : 'bg-white text-[#1D4DE1] border-[#1D4DE1]'
              }`}
              onClick={() => setActiveTab('visa')}
            >
              {' '}
              <Image
                src="/images/booking/passport.svg"
                alt="Dịch vụ visa"
                width={20}
                height={20}
                className={`${activeTab === 'visa' ? 'filter brightness-0 invert' : ''} md:w-6 md:h-6`}
                style={{ width: 'auto', height: 'auto' }}
              />
              <span>Dịch vụ visa</span>
            </button>
            <button
              className={`flex items-center gap-1 md:gap-2 px-3 md:px-6 h-[40px] justify-center rounded-full border cursor-pointer text-sm md:text-base ${
                activeTab === 'hotel'
                  ? 'bg-[#1D4DE1] text-white border-[#1D4DE1]'
                  : 'bg-white text-[#1D4DE1] border-[#1D4DE1]'
              }`}
              onClick={() => setActiveTab('hotel')}
            >
              {' '}
              <Image
                src="/images/booking/hotel.svg"
                alt="Khách sạn"
                width={20}
                height={20}
                className={`${activeTab === 'hotel' ? 'filter brightness-0 invert' : ''} md:w-6 md:h-6`}
                style={{ width: 'auto', height: 'auto' }}
              />
              <span>Khách sạn</span>
            </button>
          </div>
        </div>
        {/* Filter options */}{' '}
        <FilterOptions
          flightType={flightType}
          seatClass={seatClass}
          passengerCount={passengerCount}
          onFlightTypeChange={setFlightType}
          onSeatClassChange={setSeatClass}
          onPassengerChange={setPassengerCount}
        />
        {/* Search form */}
        <div className="grid grid-cols-1 gap-4">
          {/* Multi-city form (only shown for multi-city flight type) */}
          {flightType === 'multi-city' ? (
            <div className="mt-4">
              <div className="text-sm text-gray-600 mb-2">Các chặng bay</div>
              <MultiCityForm
                legs={multiCityLegs}
                onLegsChange={setMultiCityLegs}
                isMobile={false}
              />
            </div>
          ) : (
            <>
              {' '}
              {/* Row 1: From - To (only shown for non-multi-city) */}
              <div className="flex flex-col md:flex-row justify-between rounded-[20px] overflow-visible relative gap-4 md:gap-0">
                <div
                  className="p-3 md:p-4 border border-gray-300 cursor-pointer min-h-[60px] md:min-h-[65px] rounded-[20px] w-full md:w-[calc(50%-20px)] flex items-center"
                  onClick={() => setFromSelectorOpen(true)}
                >
                  {/* From Location Selector */}
                  <LocationSelector
                    isOpen={fromSelectorOpen}
                    onClose={() => {
                      console.log('Closing from selector');
                      setFromSelectorOpen(false);
                    }}
                    onSelect={(locationCode) => {
                      console.log('Selected location code:', locationCode);
                      setFromLocationCode(locationCode);
                      setFromSelectorOpen(false);
                    }}
                    currentLocationCode={fromLocationCode}
                    label="Từ"
                  />{' '}
                </div>

                <div className="relative self-center z-10 flex md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
                  <button
                    className="bg-[#1D4DE1] hover:bg-[#1640CC] rounded-full p-2 w-10 h-10 flex items-center justify-center shadow-lg cursor-pointer transition-all duration-200 hover:shadow-xl"
                    onClick={switchLocations}
                    style={{ boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.15)' }}
                  >
                    <RefreshCw size={20} color="white" />
                  </button>
                </div>
                <div
                  className="p-3 md:p-4 border border-gray-300 cursor-pointer min-h-[60px] md:min-h-[65px] rounded-[20px] w-full md:w-[calc(50%-20px)] flex items-center"
                  onClick={() => setToSelectorOpen(true)}
                >
                  {/* To Location Selector */}
                  <LocationSelector
                    isOpen={toSelectorOpen}
                    onClose={() => {
                      setToSelectorOpen(false);
                    }}
                    onSelect={(locationCode) => {
                      setToLocationCode(locationCode);
                      setToSelectorOpen(false);
                    }}
                    currentLocationCode={toLocationCode}
                    label="Đến"
                  />
                </div>
              </div>{' '}
              {/* Row 2: Dates */}
              <div className="flex flex-col md:flex-row justify-between gap-4 md:gap-0">
                <div
                  className={`rounded-[20px] border border-gray-300 p-3 md:p-4 relative min-h-[60px] md:min-h-[65px] flex items-center ${
                    flightType === 'one-way'
                      ? 'w-full'
                      : 'w-full md:w-[calc(50%-20px)]'
                  }`}
                  onClick={() => setDepartureDateOpen(true)}
                >
                  {/* Departure Date Selector */}
                  <DateSelector
                    isOpen={departureDateOpen}
                    onClose={() => setDepartureDateOpen(false)}
                    onSelect={handleDepartureDate}
                    selectedDate={departureDate}
                    label="Ngày đi"
                  />
                </div>{' '}
                {flightType === 'round-trip' && (
                  <div
                    className="rounded-[20px] border border-gray-300 p-3 md:p-4 relative min-h-[60px] md:min-h-[65px] w-full md:w-[calc(50%-20px)] flex items-center"
                    onClick={() => setReturnDateOpen(true)}
                  >
                    {/* Return Date Selector */}
                    <DateSelector
                      isOpen={returnDateOpen}
                      onClose={() => setReturnDateOpen(false)}
                      onSelect={handleReturnDate}
                      selectedDate={returnDate}
                      label="Ngày về"
                    />
                  </div>
                )}
              </div>
            </>
          )}
        </div>
        {/* Combo option & Search button */}
        <div className="flex flex-col gap-4 w-full">
          {/* Combo option on its own line */}
          <div className="flex items-center gap-2 flex-wrap">
            <input
              type="checkbox"
              id="combo"
              className="w-5 h-5 rounded-full"
              checked={isCombo}
              onChange={() => setIsCombo(!isCombo)}
            />
            <label htmlFor="combo" className="text-base md:text-lg">
              Combo tiết kiệm
            </label>
            <span className="bg-pink-500 text-white text-xs md:text-sm px-2 md:px-3 py-1 rounded-full">
              Tiết kiệm hơn khi đặt cùng nhau
            </span>
          </div>{' '}
          {/* Search button aligned to the right */}
          <div className="flex justify-end w-full">
            <button
              className="bg-[#1D4DE1] text-white w-full md:w-[163px] h-[50px] md:h-[55px] rounded-full flex items-center gap-2 justify-center hover:bg-[#1640C7] transition-colors duration-200 cursor-pointer"
              onClick={() => {
                // Generate appropriate search URL based on flight type
                let searchUrl = '';
                if (flightType === 'multi-city') {
                  const multiCityParams: MultiCitySearchParams = {
                    legs: multiCityLegs.map((leg) => ({
                      from: leg.from,
                      to: leg.to,
                      date: leg.date,
                    })),
                    passengers: passengerCount,
                    seatClass: seatClass,
                  };
                  searchUrl = generateMultiCitySearchUrl(multiCityParams);
                } else {
                  const searchParams: FlightSearchParams = {
                    fromLocationCode,
                    toLocationCode,
                    departureDate,
                    returnDate:
                      flightType === 'round-trip' ? returnDate : undefined,
                    passengers: passengerCount,
                    flightType,
                    seatClass,
                  };
                  searchUrl = generateFlightSearchUrl(searchParams);
                }

                // Navigate to search results
                if (typeof window !== 'undefined') {
                  window.location.href = searchUrl;
                }
              }}
            >
              <Search size={20} color="white" className="md:w-6 md:h-6" />
              <span className="text-lg md:text-xl font-bold">Tìm kiếm</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingFormDesktop;
