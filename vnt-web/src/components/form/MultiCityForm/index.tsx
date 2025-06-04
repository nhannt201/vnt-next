'use client';
import { useState } from 'react';
import { X, Plus, RefreshCw } from 'lucide-react';
import LocationSelector from '@/components/form/LocationSelector';
import DateSelector from '@/components/form/DateSelector';
import {
  DEFAULT_LOCATIONS,
  findLocationByCode,
} from '@/components/form/LocationSelector/utils';
import { updateMultiCityLegsWithChaining } from '@/utils/flightParams';

export interface MultiCityLeg {
  id: string;
  from: string;
  to: string;
  date: string;
}

interface MultiCityFormProps {
  legs: MultiCityLeg[];
  onLegsChange: (legs: MultiCityLeg[]) => void;
  isMobile?: boolean;
  onMobileScreenChange?: (screen: string | null) => void;
}

const MultiCityForm = ({
  legs,
  onLegsChange,
  isMobile = false,
  onMobileScreenChange,
}: MultiCityFormProps) => {
  const [openSelectors, setOpenSelectors] = useState<{
    [key: string]: 'from' | 'to' | 'date' | null;
  }>({});
  const addLeg = () => {
    const lastLeg = legs[legs.length - 1];
    const newLeg: MultiCityLeg = {
      id: `leg-${Date.now()}`,
      from: lastLeg ? lastLeg.to : DEFAULT_LOCATIONS.SGN, // Start where the last leg ended
      to: DEFAULT_LOCATIONS.HAN,
      date: lastLeg ? lastLeg.date : 'CN, 14 Th6', // Use same date as last leg
    };
    onLegsChange([...legs, newLeg]);
  };

  const removeLeg = (legId: string) => {
    if (legs.length > 1) {
      onLegsChange(legs.filter((leg) => leg.id !== legId));
    }
  };
  const updateLeg = (
    legId: string,
    field: keyof MultiCityLeg,
    value: string
  ) => {
    const updatedLegs = updateMultiCityLegsWithChaining(
      legs,
      legId,
      field,
      value
    );
    onLegsChange(updatedLegs);
  };

  const switchLocations = (legId: string) => {
    const leg = legs.find((l) => l.id === legId);
    if (leg) {
      updateLeg(legId, 'from', leg.to);
      updateLeg(legId, 'to', leg.from);
    }
  };

  const openSelector = (legId: string, type: 'from' | 'to' | 'date') => {
    setOpenSelectors((prev) => ({ ...prev, [legId]: type }));
  };

  const closeSelector = (legId: string) => {
    setOpenSelectors((prev) => ({ ...prev, [legId]: null }));
  };

  return (
    <div className="space-y-4">
      {legs.map((leg, index) => (
        <div key={leg.id} className="space-y-4">
          {/* Header with leg number and remove button */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">
              Chặng {index + 1}
            </span>
            {legs.length > 1 && (
              <button
                onClick={() => removeLeg(leg.id)}
                className="bg-red-50 hover:bg-red-100 text-red-500 hover:text-red-700 transition-all duration-200 p-2 rounded-full border border-red-200 hover:border-red-300 hover:shadow-sm cursor-pointer"
                title="Xóa chặng bay"
              >
                <X size={16} />
              </button>
            )}
          </div>{' '}
          {isMobile ? (
            // Mobile layout - style giống như BookingFormMobile
            <div className="relative">
              {/* From and To with switch button */}
              <div className="mb-2 relative">
                <div
                  className="border border-gray-300 rounded-xl p-3 mb-2"
                  onClick={() =>
                    onMobileScreenChange &&
                    onMobileScreenChange(`multicity-from-${leg.id}`)
                  }
                >
                  <div className="text-gray-500 text-xs">Từ</div>
                  <div className="font-bold text-base">
                    {findLocationByCode(leg.from)?.cityName || leg.from}
                  </div>
                </div>

                {/* Switch button */}
                <div className="absolute right-1/2 top-[50%] transform translate-x-1/2 -translate-y-1/2 z-10">
                  <button
                    className="bg-[#1D4DE1] rounded-full p-1.5 w-7 h-7 flex items-center justify-center shadow-lg"
                    onClick={() => switchLocations(leg.id)}
                  >
                    <RefreshCw size={14} color="white" />
                  </button>
                </div>

                <div
                  className="border border-gray-300 rounded-xl p-3"
                  onClick={() =>
                    onMobileScreenChange &&
                    onMobileScreenChange(`multicity-to-${leg.id}`)
                  }
                >
                  <div className="text-gray-500 text-xs">Đến</div>
                  <div className="font-bold text-base">
                    {findLocationByCode(leg.to)?.cityName || leg.to}
                  </div>
                </div>
              </div>

              {/* Date */}
              <div
                className="border border-gray-300 rounded-xl p-3"
                onClick={() =>
                  onMobileScreenChange &&
                  onMobileScreenChange(`multicity-date-${leg.id}`)
                }
              >
                <div className="text-gray-500 text-xs">Ngày đi</div>
                <div className="font-bold text-sm">{leg.date}</div>
              </div>
            </div>
          ) : (
            // Desktop layout - giống như Desktop BookingForm
            <div className="space-y-4">
              {' '}
              {/* Row 1: From - To */}
              <div className="flex flex-col md:flex-row justify-between rounded-[20px] overflow-visible relative gap-4 md:gap-0">
                <div
                  className="p-4 border border-gray-300 cursor-pointer h-[75px] rounded-[20px] w-full md:w-[calc(50%-20px)]"
                  onClick={() => openSelector(leg.id, 'from')}
                >
                  <LocationSelector
                    isOpen={openSelectors[leg.id] === 'from'}
                    onClose={() => closeSelector(leg.id)}
                    onSelect={(locationCode) => {
                      updateLeg(leg.id, 'from', locationCode);
                      closeSelector(leg.id);
                    }}
                    currentLocationCode={leg.from}
                    label="Từ"
                  />
                </div>

                <div className="relative self-center z-5 flex md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
                  <button
                    className="bg-[#1D4DE1] hover:bg-[#1640CC] rounded-full p-2 w-10 h-10 flex items-center justify-center shadow-lg cursor-pointer transition-all duration-200 hover:shadow-xl"
                    onClick={() => switchLocations(leg.id)}
                    style={{ boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.15)' }}
                  >
                    <RefreshCw size={20} color="white" />
                  </button>
                </div>

                <div
                  className="p-4 border border-gray-300 cursor-pointer h-[75px] rounded-[20px] w-full md:w-[calc(50%-20px)]"
                  onClick={() => openSelector(leg.id, 'to')}
                >
                  <LocationSelector
                    isOpen={openSelectors[leg.id] === 'to'}
                    onClose={() => closeSelector(leg.id)}
                    onSelect={(locationCode) => {
                      updateLeg(leg.id, 'to', locationCode);
                      closeSelector(leg.id);
                    }}
                    currentLocationCode={leg.to}
                    label="Đến"
                  />
                </div>
              </div>{' '}
              {/* Row 2: Date */}
              <div className="flex flex-col md:flex-row justify-between gap-4 md:gap-0 relative">
                <div
                  className="rounded-[20px] border border-gray-300 p-4 h-[75px] w-full overflow-visible cursor-pointer"
                  onClick={() => openSelector(leg.id, 'date')}
                  style={{ position: 'relative' }}
                >
                  <DateSelector
                    isOpen={openSelectors[leg.id] === 'date'}
                    onClose={() => closeSelector(leg.id)}
                    onSelect={(date) => {
                      updateLeg(leg.id, 'date', date);
                      closeSelector(leg.id);
                    }}
                    selectedDate={leg.date}
                    label="Ngày đi"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      ))}{' '}
      {/* Add leg button */}
      {legs.length < 5 && (
        <button
          onClick={addLeg}
          className={`w-full border border-dashed border-gray-300 text-center hover:border-blue-400 hover:bg-blue-50 transition-colors flex flex-col items-center justify-center cursor-pointer ${
            isMobile
              ? 'rounded-xl p-3 min-h-[50px]'
              : 'rounded-xl p-3 min-h-[50px]'
          }`}
        >
          <Plus size={16} className="mb-1 text-gray-400" />
          <span className={`text-gray-600 ${isMobile ? 'text-xs' : 'text-xs'}`}>
            Thêm chặng bay
          </span>
        </button>
      )}
    </div>
  );
};

export default MultiCityForm;
