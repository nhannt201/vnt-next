'use client';
import { useState } from 'react';
import { Search, RefreshCw, Plus } from 'lucide-react';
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
  type FlightSearchParams,
  type MultiCitySearchParams,
} from '@/utils/flightParams';
import { type MultiCityLeg } from '@/components/form/MultiCityForm';
import MultiCityFormHorizontal from '@/components/form/MultiCityForm/HorizontalVariant';

const HorizontalDesktop = () => {
  // State filter
  const [flightType, setFlightType] = useState<FlightType>('round-trip');
  const [seatClass, setSeatClass] = useState<SeatClass>('all');
  // State for passengers
  const [passengerCount, setPassengerCount] = useState<PassengerCount>({
    adults: 1,
    children: 0,
    infants: 0,
  });
  // Multi-city state
  const currentDate = new Date();
  const formattedCurrentDate = format(currentDate, 'EEEEEE, d MMM', {
    locale: vi,
  })
    .replace('.', '')
    .toUpperCase();
  const [multiCityLegs, setMultiCityLegs] = useState<MultiCityLeg[]>([
    {
      id: `leg-${Date.now()}`,
      from: DEFAULT_LOCATIONS.SGN,
      to: DEFAULT_LOCATIONS.ICN,
      date: formattedCurrentDate,
    },
  ]);

  // State open selector
  const [fromSelectorOpen, setFromSelectorOpen] = useState(false);
  const [toSelectorOpen, setToSelectorOpen] = useState(false);
  const [departureDateOpen, setDepartureDateOpen] = useState(false);
  const [returnDateOpen, setReturnDateOpen] = useState(false);

  // State cho location và ngày (giữ lại cho non-multi-city)
  const [fromLocationCode, setFromLocationCode] = useState<string>(
    DEFAULT_LOCATIONS.SGN
  );
  const [toLocationCode, setToLocationCode] = useState<string>(
    DEFAULT_LOCATIONS.HAN
  );
  const [departureDate, setDepartureDate] = useState(formattedCurrentDate);
  const [returnDate, setReturnDate] = useState(formattedCurrentDate);

  // Đảo chiều đi/đến
  const switchLocations = () => {
    setFromLocationCode(toLocationCode);
    setToLocationCode(fromLocationCode);
  };

  // Xử lý ngày đi/về
  const handleDepartureDate = (date: string) => {
    setDepartureDate(date);
    setDepartureDateOpen(false);
  };
  const handleReturnDate = (date: string) => {
    setReturnDate(date);
    setReturnDateOpen(false);
  };
  // Xử lý submit search
  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (flightType === 'multi-city') {
      const multiCityParams: MultiCitySearchParams = {
        legs: multiCityLegs.map((leg) => ({
          from: leg.from,
          to: leg.to,
          date: leg.date,
        })),
        passengers: passengerCount,
        seatClass,
      };
      const searchUrl = generateMultiCitySearchUrl(multiCityParams);
      if (typeof window !== 'undefined') {
        window.location.href = searchUrl;
      }
    } else {
      const params: FlightSearchParams = {
        fromLocationCode,
        toLocationCode,
        departureDate,
        returnDate: flightType === 'round-trip' ? returnDate : undefined,
        passengers: passengerCount,
        flightType,
        seatClass,
      };
      const searchUrl = generateFlightSearchUrl(params);
      if (typeof window !== 'undefined') {
        window.location.href = searchUrl;
      }
    }
  };

  // Thêm chặng bay mới (cho mobile)
  const handleAddLeg = () => {
    const lastLeg = multiCityLegs[multiCityLegs.length - 1];
    setMultiCityLegs([
      ...multiCityLegs,
      {
        id: `leg-${Date.now()}`,
        from: lastLeg ? lastLeg.to : DEFAULT_LOCATIONS.SGN,
        to: DEFAULT_LOCATIONS.HAN,
        date: lastLeg ? lastLeg.date : formattedCurrentDate,
      },
    ]);
  };
  return (
    <section className="w-full py-[30px] min-h-[250px] xss:py-[40px] bg-gradient-to-t from-[#3264FF] to-[#0032CD] [background-image:linear-gradient(0deg, #3264FF, #0032CD)]">
      <div className="w-full max-w-[1260px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        {/* Heading và subheading giữ nguyên */}
        <div className="mb-6 text-start">
          <h2 className="font-extrabold text-3xl md:text-[32px] mb-2 text-white">
            Tìm kiếm vé máy bay giá rẻ và đa dạng khung giờ bay
          </h2>
          <p className="font-semibold text-base text-white">
            Khám phá các hoạt động và địa điểm tham quan mới theo sở thích gu du
            lịch của bạn
          </p>
        </div>{' '}
        {/* Form lọc vé máy bay nằm ngang */}
        <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-5 md:p-6 lg:p-6 relative">
          {/* FilterOptions ngoài form để tránh submit không mong muốn */}
          <FilterOptions
            flightType={flightType}
            seatClass={seatClass}
            passengerCount={passengerCount}
            onFlightTypeChange={setFlightType}
            onSeatClassChange={setSeatClass}
            onPassengerChange={setPassengerCount}
          />

          <form className="flex flex-col gap-3 mt-3" onSubmit={handleSearch}>
            {/* Multi-city form */}
            {flightType === 'multi-city' ? (
              <>
                <MultiCityFormHorizontal
                  legs={multiCityLegs}
                  onLegsChange={setMultiCityLegs}
                />
                <div className="flex justify-end gap-2 mt-4">
                  <button
                    type="button"
                    className="flex items-center gap-1 px-4 py-2 rounded-xl border border-[#1D4DE1] text-[#1D4DE1] font-semibold hover:bg-[#F0F4FF] transition cursor-pointer"
                    onClick={handleAddLeg}
                  >
                    <Plus size={18} />
                    Thêm chặng bay
                  </button>
                  <button
                    type="submit"
                    className="bg-[#1D4DE1] text-white px-6 py-2 rounded-xl flex items-center gap-2 hover:bg-[#1640C7] transition-colors duration-200 font-bold cursor-pointer"
                  >
                    <Search size={20} color="white" />
                    Tìm kiếm
                  </button>
                </div>
              </>
            ) : (
              <div className="relative">
                {/* Container với responsive layout tùy chỉnh */}
                <div className="flex flex-col sm:flex-col md:flex-col xl:flex-row gap-3 w-full items-stretch mt-1">
                  {' '}
                  {/* Location đi */}
                  <div
                    className="flex-1 relative border border-gray-300 rounded-xl p-3 cursor-pointer min-w-[120px] sm:min-w-[140px] md:min-w-[140px] lg:min-w-[130px] xl:min-w-[150px]"
                    onClick={() => setFromSelectorOpen(true)}
                  >
                    <LocationSelector
                      isOpen={fromSelectorOpen}
                      onClose={() => setFromSelectorOpen(false)}
                      onSelect={(locationCode) => {
                        setFromLocationCode(locationCode);
                        setFromSelectorOpen(false);
                      }}
                      currentLocationCode={fromLocationCode}
                      label="Từ"
                    />
                  </div>{' '}
                  {/* Mobile switch button for small tablets */}
                  <div className="flex sm:flex md:flex xl:hidden items-center justify-center">
                    <button
                      type="button"
                      tabIndex={-1}
                      className="bg-[#1D4DE1] rounded-full p-2 w-8 h-8 flex items-center justify-center shadow-md cursor-pointer"
                      onClick={switchLocations}
                    >
                      <RefreshCw size={16} color="white" />
                    </button>
                  </div>
                  {/* Nút đổi chiều cho desktop */}
                  <div className="hidden xl:flex items-center justify-center">
                    <button
                      type="button"
                      tabIndex={-1}
                      className="bg-[#1D4DE1] rounded-full p-2 w-10 h-10 flex items-center justify-center shadow-md cursor-pointer"
                      onClick={switchLocations}
                    >
                      <RefreshCw size={20} color="white" />
                    </button>
                  </div>{' '}
                  {/* Location đến */}
                  <div
                    className="flex-1 relative border border-gray-300 rounded-xl p-3 cursor-pointer min-w-[120px] sm:min-w-[140px] md:min-w-[140px] lg:min-w-[130px] xl:min-w-[150px]"
                    onClick={() => setToSelectorOpen(true)}
                  >
                    <LocationSelector
                      isOpen={toSelectorOpen}
                      onClose={() => setToSelectorOpen(false)}
                      onSelect={(locationCode) => {
                        setToLocationCode(locationCode);
                        setToSelectorOpen(false);
                      }}
                      currentLocationCode={toLocationCode}
                      label="Đến"
                    />
                  </div>{' '}
                  {/* Ngày đi */}
                  <div
                    className="flex-1 relative border border-gray-300 rounded-xl p-3 cursor-pointer min-w-[100px] sm:min-w-[110px] md:min-w-[110px] lg:min-w-[105px] xl:min-w-[120px]"
                    onClick={() => setDepartureDateOpen(true)}
                  >
                    <DateSelector
                      isOpen={departureDateOpen}
                      onClose={() => setDepartureDateOpen(false)}
                      onSelect={handleDepartureDate}
                      selectedDate={departureDate}
                      label="Ngày đi"
                    />
                  </div>{' '}
                  {/* Ngày về chỉ hiện nếu round-trip */}
                  {flightType === 'round-trip' && (
                    <div
                      className="flex-1 relative border border-gray-300 rounded-xl p-3 cursor-pointer min-w-[100px] sm:min-w-[110px] md:min-w-[110px] lg:min-w-[105px] xl:min-w-[120px]"
                      onClick={() => setReturnDateOpen(true)}
                    >
                      <DateSelector
                        isOpen={returnDateOpen}
                        onClose={() => setReturnDateOpen(false)}
                        onSelect={handleReturnDate}
                        selectedDate={returnDate}
                        label="Ngày về"
                      />
                    </div>
                  )}{' '}
                  {/* Nút tìm kiếm cho desktop */}
                  <div className="hidden xl:flex items-stretch min-w-[80px]">
                    <button
                      type="submit"
                      className="bg-[#1D4DE1] text-white w-full h-full rounded-xl flex items-center justify-center hover:bg-[#1640C7] transition-colors duration-200 cursor-pointer min-h-[50px]"
                    >
                      <Search size={20} color="white" />
                    </button>
                  </div>
                </div>

                {/* Nút tìm kiếm cho mobile và tablet - đặt ở bottom right */}
                <div className="flex xl:hidden justify-end mt-3">
                  <button
                    type="submit"
                    className="bg-[#1D4DE1] text-white px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-[#1640C7] transition-colors duration-200 font-bold cursor-pointer"
                  >
                    <Search size={20} color="white" />
                    Tìm kiếm
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default HorizontalDesktop;
