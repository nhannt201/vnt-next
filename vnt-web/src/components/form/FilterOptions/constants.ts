// Flight type options
export const FLIGHT_TYPE_OPTIONS = [
  { code: 'round-trip', label: 'Khứ hồi' },
  { code: 'one-way', label: 'Một chiều' },
  { code: 'multi-city', label: 'Nhiều thành phố' },
] as const;

// Seat class options
export const SEAT_CLASS_OPTIONS = [
  { code: 'all', label: 'Tất cả' },
  { code: 'economy', label: 'Phổ thông' },
  { code: 'premium-economy', label: 'Phổ thông đặc biệt' },
  { code: 'business', label: 'Thương gia' },
  { code: 'first', label: 'Hạng nhất' },
] as const;

// Helper functions
export const getFlightTypeLabel = (code: string): string => {
  const option = FLIGHT_TYPE_OPTIONS.find((opt) => opt.code === code);
  return option?.label || code;
};

export const getSeatClassLabel = (code: string): string => {
  const option = SEAT_CLASS_OPTIONS.find((opt) => opt.code === code);
  return option?.label || code;
};

export const getFlightTypeCode = (label: string): string => {
  const option = FLIGHT_TYPE_OPTIONS.find((opt) => opt.label === label);
  return option?.code || 'round-trip';
};

export const getSeatClassCode = (label: string): string => {
  const option = SEAT_CLASS_OPTIONS.find((opt) => opt.label === label);
  return option?.code || 'all';
};
