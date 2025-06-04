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
import {
  FlightType,
  SeatClass,
  FLIGHT_TYPE_OPTIONS,
  getSeatClassLabel,
} from '@/components/form/FilterOptions';
import {
  findLocationByCode,
  DEFAULT_LOCATIONS,
} from '@/components/form/LocationSelector/utils';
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

// Define types for PassengerCount
type PassengerCount = {
  adults: number;
  children: number;
  infants: number;
};

// Define props interface
interface BookingFormMobileProps {
  defaultTab?: string;
  showTabs?: boolean;
  title?: string;
}

const BookingFormMobile = ({
  defaultTab = 'flight',
  showTabs = true,
  title = 'Du lịch khắp mọi nơi dễ dàng cùng Vietnam Tickets',
}: BookingFormMobileProps = {}) => {
  const [activeTab, setActiveTab] = useState(defaultTab);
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
  const [flightType, setFlightType] = useState<FlightType>('round-trip');
  const [passengerCount, setPassengerCount] = useState<PassengerCount>({
    adults: 1,
    children: 0,
    infants: 0,
  });
  const [seatClass, setSeatClass] = useState<SeatClass>('all');
  // Multi-city state
  const [multiCityLegs, setMultiCityLegs] = useState<MultiCityLeg[]>(() =>
    createDefaultMultiCityLegs(DEFAULT_LOCATIONS.SGN, formattedCurrentDate)
  );
  // States for fullscreen selectors
  const [activeScreen, setActiveScreen] = useState<string | null>(null);
  // Function to switch from and to locations
  const switchLocations = () => {
    const temp = fromLocationCode;
    setFromLocationCode(toLocationCode);
    setToLocationCode(temp);
  };

  // Function to get passenger summary
  const getPassengerSummary = () => {
    const parts = [];
    if (passengerCount.adults > 0)
      parts.push(`${passengerCount.adults} người lớn`);
    if (passengerCount.children > 0)
      parts.push(`${passengerCount.children} trẻ em`);
    if (passengerCount.infants > 0)
      parts.push(`${passengerCount.infants} em bé`);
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
      {' '}
      {/* Header */}
      <div className="bg-gradient-to-b from-[#1027C5] to-[#192366] text-white p-4 pb-6">
        <h1 className="text-2xl font-bold mb-3">{title}</h1> {/* Tabs */}
        {showTabs && (
          <div className="flex gap-1 overflow-x-auto pb-2 scrollbar-hide">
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
                className={`flex items-center gap-1.5 px-3 py-1.5 whitespace-nowrap rounded-full border text-sm w-auto ${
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
                  width={16}
                  height={16}
                  className={
                    activeTab === tab.key ? '' : 'filter brightness-0 invert'
                  }
                />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>{' '}
      {/* Main Form Content */}
      <div className="p-3 bg-white rounded-t-3xl mt-[-15px]">
        {' '}
        {/* Flight Type Options */}
        <div className="bg-gray-100 rounded-full p-0.5 flex mb-4">
          {FLIGHT_TYPE_OPTIONS.map((type) => (
            <button
              key={type.code}
              className={`flex-1 py-1.5 text-xs font-medium rounded-full ${
                flightType === type.code
                  ? 'bg-white text-[#1D4DE1] shadow-sm'
                  : 'text-gray-700'
              }`}
              onClick={() => setFlightType(type.code as FlightType)}
            >
              {type.label}
            </button>
          ))}
        </div>{' '}
        {/* From/To Selection - only show for non-multi-city flights */}
        {flightType !== 'multi-city' && (
          <div className="mb-3 relative">
            <div
              className="border border-gray-300 rounded-xl p-3 mb-2"
              onClick={() => setActiveScreen('from')}
            >
              <div className="text-gray-500 text-xs">Từ</div>{' '}
              <div className="font-bold text-base">
                {findLocationByCode(fromLocationCode)?.cityName ||
                  fromLocationCode}
              </div>
            </div>

            <div className="absolute right-1/2 top-[50%] transform translate-x-1/2 -translate-y-1/2 z-10">
              <button
                className="bg-[#1D4DE1] rounded-full p-1.5 w-7 h-7 flex items-center justify-center shadow-lg"
                onClick={switchLocations}
              >
                <RefreshCw size={14} color="white" />
              </button>
            </div>

            <div
              className="border border-gray-300 rounded-xl p-3"
              onClick={() => setActiveScreen('to')}
            >
              <div className="text-gray-500 text-xs">Đến</div>
              <div className="font-bold text-base">
                {findLocationByCode(toLocationCode)?.cityName || toLocationCode}
              </div>
            </div>
          </div>
        )}
        {/* Date Selection - only show for non-multi-city flights */}
        {flightType !== 'multi-city' && (
          <div className="flex gap-2 mb-3">
            <div
              className="flex-1 border border-gray-300 rounded-xl p-3"
              onClick={() => setActiveScreen('departureDate')}
            >
              <div className="text-gray-500 text-xs">Ngày đi</div>
              <div className="font-bold text-sm">{departureDate}</div>
            </div>

            {flightType === 'round-trip' && (
              <div
                className="flex-1 border border-gray-300 rounded-xl p-3"
                onClick={() => setActiveScreen('returnDate')}
              >
                <div className="text-gray-500 text-xs">Ngày về</div>
                <div className="font-bold text-sm">{returnDate}</div>
              </div>
            )}
          </div>
        )}{' '}
        {/* Multi-city legs (only shown for multi-city flight type) */}
        {flightType === 'multi-city' && (
          <div className="mb-3">
            <div className="text-xs text-gray-600 mb-2">Các chặng bay</div>{' '}
            <MultiCityForm
              legs={multiCityLegs}
              onLegsChange={setMultiCityLegs}
              isMobile={true}
              onMobileScreenChange={setActiveScreen}
            />
          </div>
        )}
        {/* Passenger & Class Selection */}
        <div className="flex gap-2 mb-4">
          <div
            className="flex-1 border border-gray-300 rounded-xl p-3"
            onClick={() => setActiveScreen('passengers')}
          >
            <div className="text-gray-500 text-xs">Hành khách</div>
            <div className="font-medium text-sm">{getPassengerSummary()}</div>
          </div>

          <div
            className="flex-1 border border-gray-300 rounded-xl p-3"
            onClick={() => setActiveScreen('seatClass')}
          >
            {' '}
            <div className="text-gray-500 text-xs">Hạng ghế</div>
            <div className="font-medium text-sm">
              {getSeatClassLabel(seatClass)}
            </div>
          </div>
        </div>{' '}
        {/* Combo option */}
        <div className="flex items-center gap-2 mb-4">
          <input
            type="checkbox"
            id="combo-mobile"
            className="w-4 h-4 rounded-full"
            checked={isCombo}
            onChange={() => setIsCombo(!isCombo)}
          />
          <label htmlFor="combo-mobile" className="text-sm">
            Combo tiết kiệm
          </label>
          <span className="bg-pink-500 text-white text-xs px-1.5 py-0.5 rounded-full">
            Tiết kiệm hơn
          </span>
        </div>{' '}
        {/* Search button */}
        <button
          className="bg-[#1D4DE1] text-white w-full py-2.5 rounded-full flex items-center justify-center gap-2 hover:bg-[#1640C7] transition-colors duration-200 cursor-pointer"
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
          <Search size={18} color="white" />
          <span className="text-base font-bold">Tìm kiếm</span>
        </button>
      </div>{' '}
      {/* Fullscreen selectors */}
      {activeScreen === 'from' && (
        <div className="fixed inset-0 bg-white z-50">
          <LocationSelector
            isOpen={true}
            onClose={() => setActiveScreen(null)}
            onSelect={(locationCode) => {
              setFromLocationCode(locationCode);
              setActiveScreen(null);
            }}
            currentLocationCode={fromLocationCode}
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
              setToLocationCode(locationCode);
              setActiveScreen(null);
            }}
            currentLocationCode={toLocationCode}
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
      )}{' '}
      {/* Seat Class Selector */}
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
      {/* Multi-City Fullscreen Selectors */}
      {activeScreen?.startsWith('multicity-from-') && (
        <div className="fixed inset-0 bg-white z-50">
          <LocationSelector
            isOpen={true}
            onClose={() => setActiveScreen(null)}
            onSelect={(locationCode) => {
              const legId = activeScreen.replace('multicity-from-', '');
              const updatedLegs = multiCityLegs.map((leg) =>
                leg.id === legId ? { ...leg, from: locationCode } : leg
              );
              setMultiCityLegs(updatedLegs);
              setActiveScreen(null);
            }}
            currentLocationCode={(() => {
              const legId = activeScreen.replace('multicity-from-', '');
              const leg = multiCityLegs.find((l) => l.id === legId);
              return leg?.from || DEFAULT_LOCATIONS.SGN;
            })()}
            label="Từ"
          />
        </div>
      )}
      {activeScreen?.startsWith('multicity-to-') && (
        <div className="fixed inset-0 bg-white z-50">
          <LocationSelector
            isOpen={true}
            onClose={() => setActiveScreen(null)}
            onSelect={(locationCode) => {
              const legId = activeScreen.replace('multicity-to-', '');
              const updatedLegs = multiCityLegs.map((leg) =>
                leg.id === legId ? { ...leg, to: locationCode } : leg
              );
              setMultiCityLegs(updatedLegs);
              setActiveScreen(null);
            }}
            currentLocationCode={(() => {
              const legId = activeScreen.replace('multicity-to-', '');
              const leg = multiCityLegs.find((l) => l.id === legId);
              return leg?.to || DEFAULT_LOCATIONS.ICN;
            })()}
            label="Đến"
          />
        </div>
      )}
      {activeScreen?.startsWith('multicity-date-') && (
        <DateSelector
          isOpen={true}
          onClose={() => setActiveScreen(null)}
          onSelect={(date) => {
            const legId = activeScreen.replace('multicity-date-', '');
            const updatedLegs = multiCityLegs.map((leg) =>
              leg.id === legId ? { ...leg, date } : leg
            );
            setMultiCityLegs(updatedLegs);
            setActiveScreen(null);
          }}
          selectedDate={(() => {
            const legId = activeScreen.replace('multicity-date-', '');
            const leg = multiCityLegs.find((l) => l.id === legId);
            return leg?.date || formattedCurrentDate;
          })()}
          label="Ngày đi"
        />
      )}
    </div>
  );
};

export default BookingFormMobile;
