'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Search, RefreshCw } from 'lucide-react';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import LocationSelector from '@/components/form/LocationSelector';
import DateSelector from '@/components/form/DateSelector';
import PassengerSelector from '@/components/form/PassengerSelector';
import SeatClassSelector from '@/components/form/SeatClassSelector';
import { FlightType, SeatClass, FLIGHT_TYPE_OPTIONS, getSeatClassLabel } from '@/components/form/FilterOptions';

// Define types for PassengerCount
type PassengerCount = {
  adults: number;
  children: number;
  infants: number;
};

// Define types for Location
type Location = {
  code: string;
  name: string;
};

const BookingFormMobile = () => {
  const [activeTab, setActiveTab] = useState('flight');
  const [fromLocation, setFromLocation] = useState<Location>({
    code: 'SGN',
    name: 'Tp.Hồ Chí Minh'
  });
  const [toLocation, setToLocation] = useState<Location>({
    code: 'SEL', 
    name: 'Seoul'
  });
  
  // Initialize dates with current date in the correct format
  const currentDate = new Date();
  const formattedCurrentDate = format(currentDate, 'EEEEEE, d MMM', { locale: vi })
    .replace('.', '')
    .toUpperCase();
    const [departureDate, setDepartureDate] = useState(formattedCurrentDate);
  const [returnDate, setReturnDate] = useState(formattedCurrentDate);
  const [isCombo, setIsCombo] = useState(false);
  const [flightType, setFlightType] = useState<FlightType>('round-trip');
  const [passengerCount, setPassengerCount] = useState<PassengerCount>({
    adults: 1,
    children: 0,
    infants: 0
  });  const [seatClass, setSeatClass] = useState<SeatClass>('economy');
  
  // States for fullscreen selectors
  const [activeScreen, setActiveScreen] = useState<string | null>(null);
  
  // Function to switch from and to locations
  const switchLocations = () => {
    const temp = fromLocation;
    setFromLocation(toLocation);
    setToLocation(temp);
  };

  // Function to get passenger summary
  const getPassengerSummary = () => {
    const parts = [];
    if (passengerCount.adults > 0) parts.push(`${passengerCount.adults} người lớn`);
    if (passengerCount.children > 0) parts.push(`${passengerCount.children} trẻ em`);
    if (passengerCount.infants > 0) parts.push(`${passengerCount.infants} em bé`);
    return parts.join(', ');
  };
  
  // Function to handle departure date changes
  const handleDepartureDate = (date: string) => {
    setDepartureDate(date);
    setActiveScreen(null);
  };

  // Function to handle return date changes
  const handleReturnDate = (date: string) => {
    setReturnDate(date);
    setActiveScreen(null);
  };

  return (
    <div className="bg-white w-full overflow-hidden relative">
      {/* Header */}
      <div className="bg-gradient-to-b from-[#1027C5] to-[#192366] text-white p-6 pb-8">
        <h1 className="text-2xl font-bold mb-4">Du lịch khắp mọi nơi dễ dàng cùng Vietnam Tickets</h1>
        
        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {[
            {
              key: 'flight',
              label: 'Vé máy bay',
              icon: '/images/booking/airline-fly.svg',
              alt: 'Vé máy bay',
            },
            {
              key: 'tour',
              label: 'Tour du lịch',
              icon: '/images/booking/tour.svg',
              alt: 'Tour du lịch',
            },
            {
              key: 'visa',
              label: 'Dịch vụ visa',
              icon: '/images/booking/passport.svg',
              alt: 'Dịch vụ visa',
            },
            {
              key: 'hotel',
              label: 'Khách sạn',
              icon: '/images/booking/hotel.svg',
              alt: 'Khách sạn',
            },
          ].map((tab) => (
            <button
              key={tab.key}
              className={`flex items-center gap-2 px-4 py-2 whitespace-nowrap rounded-full border w-auto ${
          activeTab === tab.key
            ? 'bg-white text-[#1D4DE1] border-white'
            : 'bg-transparent text-white border-white/30'
              }`}
              style={{ minWidth: 'fit-content' }}
              onClick={() => setActiveTab(tab.key)}
            >
              <Image
          src={tab.icon}
          alt={tab.alt}
          width={20}
          height={20}
          className={activeTab === tab.key ? '' : 'filter brightness-0 invert'}
              />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Form Content */}
      <div className="p-4 bg-white rounded-t-3xl mt-[-20px]">        {/* Flight Type Options */}
        <div className="bg-gray-100 rounded-full p-1 flex mb-5">
          {FLIGHT_TYPE_OPTIONS.map((type) => (
            <button
              key={type.code}
              className={`flex-1 py-2 text-sm font-medium rounded-full ${
                flightType === type.code 
                  ? 'bg-white text-[#1D4DE1] shadow-sm' 
                  : 'text-gray-700'
              }`}
              onClick={() => setFlightType(type.code as FlightType)}
            >
              {type.label}
            </button>
          ))}
        </div>{/* From/To Selection */}
        <div className="mb-4 relative">
          <div 
            className="border border-gray-300 rounded-2xl p-4 mb-3"
            onClick={() => setActiveScreen('from')}
          >
            <div className="text-gray-500 text-sm">Từ</div>
            <div className="font-bold text-lg">{fromLocation.name}</div>
          </div>
          
          <div className="absolute right-1/2 top-[50%] transform translate-x-1/2 -translate-y-1/2 z-10">
            <button 
              className="bg-[#1D4DE1] rounded-full p-2 w-9 h-9 flex items-center justify-center shadow-lg"
              onClick={switchLocations}
            >
              <RefreshCw size={18} color="white" />
            </button>
          </div>
          
          <div 
            className="border border-gray-300 rounded-2xl p-4"
            onClick={() => setActiveScreen('to')}
          >
            <div className="text-gray-500 text-sm">Đến</div>
            <div className="font-bold text-lg">{toLocation.name}</div>
          </div>
        </div>

        {/* Date Selection */}
        <div className="flex gap-3 mb-4">
          <div 
            className="flex-1 border border-gray-300 rounded-2xl p-4"
            onClick={() => setActiveScreen('departureDate')}
          >
            <div className="text-gray-500 text-sm">Ngày đi</div>
            <div className="font-bold text-base">{departureDate}</div>
          </div>

          {flightType === 'round-trip' && (
            <div 
              className="flex-1 border border-gray-300 rounded-2xl p-4"
              onClick={() => setActiveScreen('returnDate')}
            >
              <div className="text-gray-500 text-sm">Ngày về</div>
              <div className="font-bold text-base">{returnDate}</div>
            </div>
          )}
        </div>

        {/* Passenger & Class Selection */}
        <div className="flex gap-3 mb-5">
          <div 
            className="flex-1 border border-gray-300 rounded-2xl p-4"
            onClick={() => setActiveScreen('passengers')}
          >
            <div className="text-gray-500 text-sm">Hành khách</div>
            <div className="font-medium text-base">{getPassengerSummary()}</div>
          </div>

          <div 
            className="flex-1 border border-gray-300 rounded-2xl p-4"
            onClick={() => setActiveScreen('seatClass')}
          >            <div className="text-gray-500 text-sm">Hạng ghế</div>
            <div className="font-medium text-base">{getSeatClassLabel(seatClass)}</div>
          </div>
        </div>

        {/* Combo option */}
        <div className="flex items-center gap-2 mb-5">
          <input 
            type="checkbox" 
            id="combo-mobile" 
            className="w-5 h-5 rounded-full"
            checked={isCombo}
            onChange={() => setIsCombo(!isCombo)}
          />
          <label htmlFor="combo-mobile" className="text-base">Combo tiết kiệm</label>
          <span className="bg-pink-500 text-white text-xs px-2 py-1 rounded-full">
            Tiết kiệm hơn
          </span>
        </div>
        
        {/* Search button */}
        <button className="bg-[#1D4DE1] text-white w-full py-3 rounded-full flex items-center justify-center gap-2">
          <Search size={20} color="white" />
          <span className="text-lg font-bold">Tìm kiếm</span>
        </button>
      </div>      {/* Fullscreen selectors */}
      {activeScreen === 'from' && (
        <div className="fixed inset-0 bg-white z-50">
          <LocationSelector 
            isOpen={true}
            onClose={() => setActiveScreen(null)}
            onSelect={(locationCode) => {
              // Find the location object from the code
              const selectedLocation = [
                { code: 'SGN', name: 'Tp.Hồ Chí Minh' },
                { code: 'HAN', name: 'Hà Nội' },
                { code: 'DAD', name: 'Đà Nẵng' },
                { code: 'PQC', name: 'Đảo Phú Quốc' },
                { code: 'SEL', name: 'Seoul' },
                { code: 'CJU', name: 'Jeju' },
                { code: 'TYO', name: 'Tokyo' }
              ].find(loc => loc.code === locationCode);
              
              if (selectedLocation) {
                setFromLocation(selectedLocation);
              }
              setActiveScreen(null);
            }}
            currentLocationCode={fromLocation.code}
            label="Từ"
          />
        </div>
      )}
      
      {activeScreen === 'to' && (
        <div className="fixed inset-0 bg-white z-50">
          <LocationSelector 
            isOpen={true}
            onClose={() => setActiveScreen(null)}
            onSelect={(locationCode) => {
              // Find the location object from the code
              const selectedLocation = [
                { code: 'SGN', name: 'Tp.Hồ Chí Minh' },
                { code: 'HAN', name: 'Hà Nội' },
                { code: 'DAD', name: 'Đà Nẵng' },
                { code: 'PQC', name: 'Đảo Phú Quốc' },
                { code: 'SEL', name: 'Seoul' },
                { code: 'CJU', name: 'Jeju' },
                { code: 'TYO', name: 'Tokyo' }
              ].find(loc => loc.code === locationCode);
              
              if (selectedLocation) {
                setToLocation(selectedLocation);
              }
              setActiveScreen(null);
            }}
            currentLocationCode={toLocation.code}
            label="Đến"
          />
        </div>
      )}

      {/* Date Selector */}
      {activeScreen === 'departureDate' && (
        <DateSelector
          isOpen={true}
          onClose={() => setActiveScreen(null)}
          onSelect={handleDepartureDate}
          selectedDate={departureDate}
          label="Ngày đi"
        />
      )}

      {activeScreen === 'returnDate' && (
        <DateSelector
          isOpen={true}
          onClose={() => setActiveScreen(null)}
          onSelect={handleReturnDate}
          selectedDate={returnDate}
          label="Ngày về"
        />
      )}

      {/* Passenger Selector */}
      {activeScreen === 'passengers' && (
        <PassengerSelector
          isOpen={true}
          onClose={() => setActiveScreen(null)}
          onConfirm={(values) => {
            setPassengerCount(values);
            setActiveScreen(null);
          }}
          initialValues={passengerCount}
        />
      )}      {/* Seat Class Selector */}
      {activeScreen === 'seatClass' && (
        <SeatClassSelector
          isOpen={true}
          onClose={() => setActiveScreen(null)}
          onSelect={(seatClassCode) => {
            setSeatClass(seatClassCode as SeatClass);
            setActiveScreen(null);
          }}
          currentSeatClass={seatClass}
        />
      )}
    </div>
  );
};

export default BookingFormMobile;