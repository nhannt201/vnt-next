// HorizontalVariant for MultiCityForm: all fields and remove button on one line
'use client';
import { X, RefreshCw } from 'lucide-react';
import LocationSelector from '@/components/form/LocationSelector';
import DateSelector from '@/components/form/DateSelector';
import { MultiCityLeg } from './index';
import { useState } from 'react';

interface MultiCityFormHorizontalProps {
  legs: MultiCityLeg[];
  onLegsChange: (legs: MultiCityLeg[]) => void;
}

const MultiCityFormHorizontal = ({
  legs,
  onLegsChange,
}: MultiCityFormHorizontalProps) => {
  const [openSelectors, setOpenSelectors] = useState<{
    [key: string]: 'from' | 'to' | 'date' | null;
  }>({});

  const openSelector = (legId: string, type: 'from' | 'to' | 'date') => {
    setOpenSelectors((prev) => ({ ...prev, [legId]: type }));
  };
  const closeSelector = (legId: string) => {
    setOpenSelectors((prev) => ({ ...prev, [legId]: null }));
  };
  const updateLeg = (
    legId: string,
    field: keyof MultiCityLeg,
    value: string
  ) => {
    const updatedLegs = legs.map((leg) =>
      leg.id === legId ? { ...leg, [field]: value } : leg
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
  const removeLeg = (legId: string) => {
    if (legs.length > 1) {
      onLegsChange(legs.filter((leg) => leg.id !== legId));
    }
  };
  return (
    <div className="flex flex-col gap-3">
      {legs.map((leg) => (
        <div
          key={leg.id}
          className="flex flex-col md:flex-row gap-3 w-full items-stretch"
        >
          {' '}
          {/* From */}
          <div
            className="flex-1 relative border border-gray-300 rounded-xl p-3 cursor-pointer min-w-[90px]"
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
          {/* Switch button */}
          <div className="hidden md:flex items-center justify-center">
            <button
              type="button"
              className="bg-[#1D4DE1] rounded-full p-2 w-10 h-10 flex items-center justify-center shadow-md cursor-pointer"
              onClick={() => switchLocations(leg.id)}
              tabIndex={-1}
            >
              <RefreshCw size={20} color="white" />
            </button>
          </div>{' '}
          {/* To */}
          <div
            className="flex-1 relative border border-gray-300 rounded-xl p-3 cursor-pointer min-w-[90px]"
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
          </div>{' '}
          {/* Date */}
          <div
            className="flex-1 relative border border-gray-300 rounded-xl p-3 cursor-pointer min-w-[70px]"
            onClick={() => openSelector(leg.id, 'date')}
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
          </div>{' '}
          {/* Remove button - always show */}
          <div className="flex items-stretch justify-center w-18">
            <button
              type="button"
              className={`transition-all duration-200 rounded-xl border flex items-center justify-center w-full h-full ${
                legs.length > 1
                  ? 'bg-red-50 hover:bg-red-100 text-red-500 hover:text-red-700 border-red-200 hover:border-red-300 hover:shadow-sm cursor-pointer'
                  : 'bg-gray-50 text-gray-300 border-gray-200 cursor-not-allowed'
              }`}
              title={
                legs.length > 1 ? 'Xóa chặng bay' : 'Cần ít nhất 1 chặng bay'
              }
              onClick={() => legs.length > 1 && removeLeg(leg.id)}
              disabled={legs.length <= 1}
            >
              <X size={18} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MultiCityFormHorizontal;
