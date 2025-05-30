'use client';
import { useState } from 'react';
import Image from 'next/image';
import LocationSelector from './LocationSelector';
import DateSelector from './DateSelector';
import { Search, RefreshCw } from 'lucide-react';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';


const BookingForm = () => {
  const [activeTab, setActiveTab] = useState('flight');
  const [fromLocation, setFromLocation] = useState('Tp.Hồ Chí Minh');
  const [toLocation, setToLocation] = useState('Hàn Quốc');
  
  // Initialize dates with current date in the correct format
  const currentDate = new Date();
  const formattedCurrentDate = format(currentDate, 'EEEEEE, d MMM', { locale: vi })
    .replace('.', '')
    .toUpperCase();
  
  const [departureDate, setDepartureDate] = useState(formattedCurrentDate);
  const [returnDate, setReturnDate] = useState(formattedCurrentDate);
  const [isCombo, setIsCombo] = useState(false);
  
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

  return (    <div className="absolute top-[25px] left-[50px] bg-white rounded-2xl shadow-lg px-[49px] py-[35px] w-fullmax-w-[800px] z-10">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold">Du lịch khắp mọi nơi dễ dàng cùng Vietnam Tickets</h1>{/* Tabs */}
          <div className="flex gap-4 mt-4 flex-wrap">
            <button
              className={`flex items-center gap-2 px-6 h-[40px] justify-center rounded-full border ${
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
              className={`flex items-center gap-2 px-6 h-[40px] justify-center rounded-full border ${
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
              className={`flex items-center gap-2 px-6 h-[40px] justify-center rounded-full border ${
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
              className={`flex items-center gap-2 px-6 h-[40px] justify-center rounded-full border ${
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
          </div>
        </div>

        {/* Filter options */}
        <div className="flex gap-4 items-center flex-wrap">
          <div className="flex items-center gap-2 h-[30px]">
            <Image src="/images/booking/round-fly.svg" alt="Khứ hồi" width={20} height={20} className="my-auto" />
            <select className="bg-transparent border-none outline-none">
              <option>Khứ hồi</option>
              <option>Một chiều</option>
            </select>
          </div>
          <div className="flex items-center gap-2 h-[30px]">
            <Image src="/images/booking/passenger.svg" alt="Hành khách" width={20} height={20} className="my-auto" />
            <select className="bg-transparent border-none outline-none">
              <option>1 người lớn</option>
              <option>2 người lớn</option>
              <option>1 người lớn, 1 trẻ em</option>
            </select>
          </div>
          <div className="flex items-center gap-2 h-[30px]">
            <Image src="/images/booking/seat.svg" alt="Hạng ghế" width={20} height={20} className="my-auto" />
            <select className="bg-transparent border-none outline-none">
              <option>Phổ thông</option>
              <option>Thương gia</option>
              <option>Hạng nhất</option>
            </select>
          </div>
        </div>

        {/* Search form */}
        <div className="grid grid-cols-1 gap-4">
          {/* Row 1: From - To */}
          <div className="grid grid-cols-1 sm:grid-cols-2 rounded-xl overflow-hidden relative">
            <div 
              className="p-4 border border-gray-300 cursor-pointer h-[75px] rounded-tl-xl rounded-bl-xl sm:rounded-bl-none sm:rounded-tr-none"
              onClick={() => setFromSelectorOpen(true)}
            >
              <div className="text-gray-500 text-sm">Từ</div>
              <div className="font-bold text-lg">{fromLocation}</div>
              <div className="text-xs bg-[#0D99FF] text-white px-2 py-1 rounded-full w-fit">Tất cả sân bay</div>
              
              {/* From Location Selector */}
              <LocationSelector 
                isOpen={fromSelectorOpen}
                onClose={() => setFromSelectorOpen(false)}
                onSelect={setFromLocation}
                currentLocation={fromLocation}
              />
            </div>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden sm:flex">
              <button 
                className="bg-[#1D4DE1] rounded-full p-2"
                onClick={switchLocations}
              >
                <RefreshCw size={24} color="white" />
              </button>
            </div>
            <div 
              className="p-4 border border-gray-300 border-t-0 sm:border-t sm:border-l-0 cursor-pointer h-[75px] rounded-br-xl rounded-tr-none sm:rounded-tr-xl sm:rounded-bl-none"
              onClick={() => setToSelectorOpen(true)}
            >
              <div className="text-gray-500 text-sm">Đến</div>
              <div className="font-bold text-lg">{toLocation}</div>
              
              {/* To Location Selector */}
              <LocationSelector 
                isOpen={toSelectorOpen}
                onClose={() => setToSelectorOpen(false)}
                onSelect={setToLocation}
                currentLocation={toLocation}
              />
            </div>
          </div>          {/* Row 2: Dates */}          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div 
              className="rounded-[20px] border border-gray-300 p-4 relative h-[75px]"
              onClick={() => setDepartureDateOpen(true)}
              style={{ overflow: 'visible' }}
            >              {/* Departure Date Selector */}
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
              style={{ overflow: 'visible' }}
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


export default BookingForm;
