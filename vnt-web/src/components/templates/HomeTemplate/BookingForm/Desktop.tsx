'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Search, RefreshCw } from 'lucide-react';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import FilterOptions, { FlightType, SeatClass } from '@/components/form/FilterOptions';
import LocationSelector from '@/components/form/LocationSelector';
import DateSelector from '@/components/form/DateSelector';

// Define types for Location
type Location = {
  code: string;
  name: string;
};

const BookingFormDesktop = () => {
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
  
  // State for flight options
  const [flightType, setFlightType] = useState<FlightType>('round-trip');
  const [seatClass, setSeatClass] = useState<SeatClass>('economy');
  
  // State for dropdowns
  const [fromSelectorOpen, setFromSelectorOpen] = useState(false);
  const [toSelectorOpen, setToSelectorOpen] = useState(false);
  const [departureDateOpen, setDepartureDateOpen] = useState(false);
  const [returnDateOpen, setReturnDateOpen] = useState(false);
    // Function to switch from and to locations
  const switchLocations = () => {
    const temp = fromLocation;
    setFromLocation(toLocation);
    setToLocation(temp);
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

  return (    <div className="absolute top-[25px] left-[50px] bg-white rounded-2xl shadow-lg px-[49px] py-[35px] w-full max-w-[800px] z-10">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold">Du lịch khắp mọi nơi dễ dàng cùng Vietnam Tickets</h1>{/* Tabs */}
          <div className="flex gap-4 mt-4 flex-wrap">
            <button
              className={`flex items-center gap-2 px-6 h-[40px] justify-center rounded-full border cursor-pointer ${
                activeTab === 'flight' 
                  ? 'bg-[#1D4DE1] text-white border-[#1D4DE1]' 
                  : 'bg-white text-[#1D4DE1] border-[#1D4DE1]'
              }`}
              onClick={() => setActiveTab('flight')}
            >
              <Image 
                src="/images/booking/airline-fly.svg" 
                alt="Vé máy bay" 
                width={24} 
                height={24}
                className={activeTab === 'flight' ? 'filter brightness-0 invert' : ''} 
              />
              <span>Vé máy bay</span>
            </button>
            <button
              className={`flex items-center gap-2 px-6 h-[40px] justify-center rounded-full border cursor-pointer ${
                activeTab === 'tour' 
                  ? 'bg-[#1D4DE1] text-white border-[#1D4DE1]' 
                  : 'bg-white text-[#1D4DE1] border-[#1D4DE1]'
              }`}
              onClick={() => setActiveTab('tour')}
            >
              <Image 
                src="/images/booking/tour.svg" 
                alt="Tour du lịch" 
                width={24} 
                height={24}
                className={activeTab === 'tour' ? 'filter brightness-0 invert' : ''} 
              />
              <span>Tour du lịch</span>
            </button>
            <button
              className={`flex items-center gap-2 px-6 h-[40px] justify-center rounded-full border cursor-pointer ${
                activeTab === 'visa' 
                  ? 'bg-[#1D4DE1] text-white border-[#1D4DE1]' 
                  : 'bg-white text-[#1D4DE1] border-[#1D4DE1]'
              }`}
              onClick={() => setActiveTab('visa')}
            >
              <Image 
                src="/images/booking/passport.svg" 
                alt="Dịch vụ visa" 
                width={24} 
                height={24}
                className={activeTab === 'visa' ? 'filter brightness-0 invert' : ''} 
              />
              <span>Dịch vụ visa</span>
            </button>
            <button
              className={`flex items-center gap-2 px-6 h-[40px] justify-center rounded-full border cursor-pointer ${
                activeTab === 'hotel' 
                  ? 'bg-[#1D4DE1] text-white border-[#1D4DE1]' 
                  : 'bg-white text-[#1D4DE1] border-[#1D4DE1]'
              }`}
              onClick={() => setActiveTab('hotel')}
            >
              <Image 
                src="/images/booking/hotel.svg" 
                alt="Khách sạn" 
                width={24} 
                height={24}
                className={activeTab === 'hotel' ? 'filter brightness-0 invert' : ''} 
              />
              <span>Khách sạn</span>
            </button>
          </div>        </div>        {/* Filter options */}
        <FilterOptions 
          flightType={flightType}
          seatClass={seatClass}
          onFlightTypeChange={setFlightType}
          onSeatClassChange={setSeatClass}
        />

        {/* Search form */}
        <div className="grid grid-cols-1 gap-4">          {/* Row 1: From - To */}
          <div className="flex justify-between rounded-[20px] overflow-visible relative">
            <div 
              className="p-4 border border-gray-300 cursor-pointer h-[75px] rounded-[20px]"
              onClick={() => setFromSelectorOpen(true)}
              style={{ width: '333px', height: '75px', borderWidth: '1px', borderRadius: '20px' }}
            >              {/* From Location Selector */}
              <LocationSelector 
                isOpen={fromSelectorOpen}
                onClose={() => {
                  console.log('Closing from selector');
                  setFromSelectorOpen(false);
                }}
                onSelect={(locationCode) => {
                  console.log('Selected location code:', locationCode);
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
                  setFromSelectorOpen(false);
                }}
                currentLocationCode={fromLocation.code}
                label="Từ"
              />
            </div>
            
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex">
              <button 
                className="bg-[#1D4DE1] rounded-full p-2 w-10 h-10 flex items-center justify-center shadow-lg"
                onClick={switchLocations}
                style={{ boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.15)' }}
              >
                <RefreshCw size={20} color="white" />
              </button>
            </div>
            
            <div 
              className="p-4 border border-gray-300 cursor-pointer h-[75px] rounded-[20px]"
              onClick={() => setToSelectorOpen(true)}
              style={{ width: '333px', height: '75px', borderWidth: '1px', borderRadius: '20px' }}
            >              {/* To Location Selector */}
              <LocationSelector 
                isOpen={toSelectorOpen}
                onClose={() => {
                  console.log('Closing to selector');
                  setToSelectorOpen(false);
                }}
                onSelect={(locationCode) => {
                  console.log('Selected destination code:', locationCode);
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
                  setToSelectorOpen(false);
                }}
                currentLocationCode={toLocation.code}
                label="Đến"
              />
            </div>
          </div>{/* Row 2: Dates */}
          <div className="flex justify-between">
            <div 
              className="rounded-[20px] border border-gray-300 p-4 relative h-[75px]"
              onClick={() => setDepartureDateOpen(true)}
              style={{ width: '333px', height: '75px', borderWidth: '1px', borderRadius: '20px' }}
            >
              {/* Departure Date Selector */}
              <DateSelector
                isOpen={departureDateOpen}
                onClose={() => setDepartureDateOpen(false)}
                onSelect={handleDepartureDate}
                selectedDate={departureDate}
                label="Ngày đi"
              />
            </div>

            <div 
              className="rounded-[20px] border border-gray-300 p-4 relative h-[75px]"
              onClick={() => setReturnDateOpen(true)}
              style={{ width: '333px', height: '75px', borderWidth: '1px', borderRadius: '20px' }}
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
          </div>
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
            <label htmlFor="combo" className="text-lg">Combo tiết kiệm</label>
            <span className="bg-pink-500 text-white text-sm px-3 py-1 rounded-full">
              Tiết kiệm hơn khi đặt cùng nhau
            </span>
          </div>
          
          {/* Search button aligned to the right */}
          <div className="flex justify-end w-full">
            <button className="bg-[#1D4DE1] text-white w-[163px] h-[55px] rounded-full flex items-center gap-2 justify-center">
              <Search size={24} color="white" />
              <span className="text-xl font-bold">Tìm kiếm</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};


export default BookingFormDesktop;
