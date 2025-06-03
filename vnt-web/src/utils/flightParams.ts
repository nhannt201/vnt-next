// Utils for flight search params conversion

export interface FlightSearchParams {
  fromLocationCode: string;
  toLocationCode: string;
  departureDate: string;
  returnDate?: string;
  passengers: {
    adults: number;
    children: number;
    infants: number;
  };
  flightType: 'round-trip' | 'one-way' | 'multi-city';
  seatClass: 'economy' | 'premium-economy' | 'business' | 'first';
}

// Interface for individual leg in multi-city search (for URL generation)
export interface MultiCitySearchLeg {
  from: string;
  to: string;
  date: string;
}

// Interface for multi-city leg with id (for component state)
export interface MultiCityLeg {
  id: string;
  from: string;
  to: string;
  date: string;
}

export interface MultiCitySearchParams {
  legs: MultiCitySearchLeg[];
  passengers: {
    adults: number;
    children: number;
    infants: number;
  };
  seatClass: 'economy' | 'premium-economy' | 'business' | 'first';
}

/**
 * Format date from display format to URL format (DDMMYYYY)
 * @param dateString - Date in display format (e.g., "CN, 14 Th6", "T7, 6 Th6")
 * @returns Date in URL format (e.g., "06062025")
 */
export const formatDateForUrl = (dateString: string): string => {
  const currentYear = new Date().getFullYear();
  
  // Simple mapping for month abbreviations
  const monthMap: { [key: string]: string } = {
    'Th1': '01', 'Th2': '02', 'Th3': '03', 'Th4': '04',
    'Th5': '05', 'Th6': '06', 'Th7': '07', 'Th8': '08',
    'Th9': '09', 'Th10': '10', 'Th11': '11', 'Th12': '12'
  };
  
  // Try to extract day and month from different formats
  // Format 1: "CN, 14 Th6" or "T7, 6 Th6"
  let match = dateString.match(/[^,]*,\s*(\d+)\s+(Th\d+)/);
  if (match) {
    const day = match[1].padStart(2, '0');
    const month = monthMap[match[2]] || '06'; // Default to June
    return `${day}${month}${currentYear}`;
  }
  
  // Format 2: "14 Th6" (without day of week)
  match = dateString.match(/(\d+)\s+(Th\d+)/);
  if (match) {
    const day = match[1].padStart(2, '0');
    const month = monthMap[match[2]] || '06'; // Default to June
    return `${day}${month}${currentYear}`;
  }
  
  // Fallback - return current date (June 6, 2025)
  return '06062025';
};

/**
 * Convert passenger counts to URL format
 * Format: XYZ where X=adults, Y=children, Z=infants
 * @param passengers - Passenger object
 * @returns String representation (e.g., "100" for 1 adult, 0 children, 0 infants)
 */
export const formatPassengersForUrl = (passengers: {
  adults: number;
  children: number;
  infants: number;
}): string => {
  return `${passengers.adults}${passengers.children}${passengers.infants}`;
};

/**
 * Map seat class to dtcpc parameter value
 * @param seatClass - Seat class selection
 * @returns dtcpc parameter value
 */
export const mapSeatClassToDtcpc = (seatClass: 'economy' | 'premium-economy' | 'business' | 'first'): string => {
  const mapping = {
    'economy': 'ECONOMY',
    'premium-economy': 'PREMIUM_ECONOMY',
    'business': 'BUSINESS',
    'first': 'FIRST'
  };
  return mapping[seatClass];
};

/**
 * Generate flight search URL for round-trip and one-way flights
 * @param params - Flight search parameters
 * @returns URL search params string
 */
export const generateFlightSearchUrl = (params: FlightSearchParams): string => {
  const { fromLocationCode, toLocationCode, departureDate, returnDate, passengers, flightType, seatClass } = params;
  
  const formattedDepartureDate = formatDateForUrl(departureDate);
  const passengerCount = formatPassengersForUrl(passengers);
  const dtcpc = mapSeatClassToDtcpc(seatClass);
  
  if (flightType === 'round-trip' && returnDate) {
    const formattedReturnDate = formatDateForUrl(returnDate);
    const dtcr = `${fromLocationCode}${toLocationCode}${formattedDepartureDate}-${toLocationCode}${fromLocationCode}${formattedReturnDate}`;
    return `/danh-sach-chuyen-bay?dtcr=${dtcr}&dtcp=${passengerCount}&dtcpc=${dtcpc}`;
  } else {
    // One-way flight
    const dtcr = `${fromLocationCode}${toLocationCode}${formattedDepartureDate}`;
    return `/danh-sach-chuyen-bay?dtcr=${dtcr}&dtcp=${passengerCount}&dtcpc=${dtcpc}`;
  }
};

/**
 * Generate multi-city flight search URL
 * @param params - Multi-city search parameters
 * @returns URL search params string
 */
export const generateMultiCitySearchUrl = (params: MultiCitySearchParams): string => {
  const { legs, passengers, seatClass } = params;
  const passengerCount = formatPassengersForUrl(passengers);
  const dtcpc = mapSeatClassToDtcpc(seatClass);
  
  // Format: FROM1TO1DATE1-FROM2TO2DATE2-...
  const dtcr = legs.map(leg => {
    const formattedDate = formatDateForUrl(leg.date);
    return `${leg.from}${leg.to}${formattedDate}`;
  }).join('-');
  
  return `/danh-sach-chuyen-bay?dtcr=${dtcr}&dtcp=${passengerCount}&dtcpc=${dtcpc}`;
};

/**
 * Create default multi-city legs with proper chaining
 * @param startLocation - Starting location code
 * @param defaultDate - Default date for all legs
 * @returns Array of initial multi-city legs
 */
export const createDefaultMultiCityLegs = (
  startLocation: string = 'SGN',
  defaultDate: string
): MultiCityLeg[] => {
  return [
    {
      id: 'leg-1',
      from: startLocation,
      to: 'HAN',
      date: defaultDate
    },
    {
      id: 'leg-2',
      from: 'HAN', // Starts where the previous leg ends
      to: 'ICN',
      date: defaultDate
    }
  ];
};

/**
 * Update multi-city legs to ensure proper chaining
 * @param legs - Current legs
 * @param updatedLegId - ID of the leg that was updated
 * @param field - Field that was updated
 * @param value - New value
 * @returns Updated legs with proper chaining
 */
export const updateMultiCityLegsWithChaining = (
  legs: MultiCityLeg[],
  updatedLegId: string,
  field: keyof MultiCityLeg,
  value: string
): MultiCityLeg[] => {
  const updatedLegs = legs.map(leg => 
    leg.id === updatedLegId ? { ...leg, [field]: value } : leg
  );

  // If 'to' field was updated, update the 'from' field of the next leg
  if (field === 'to') {
    const updatedLegIndex = updatedLegs.findIndex(leg => leg.id === updatedLegId);
    if (updatedLegIndex >= 0 && updatedLegIndex < updatedLegs.length - 1) {
      updatedLegs[updatedLegIndex + 1] = {
        ...updatedLegs[updatedLegIndex + 1],
        from: value
      };
    }
  }

  return updatedLegs;
};

/**
 * Parse passenger count from URL format
 * @param dtcp - Passenger count string (e.g., "100")
 * @returns Passenger object
 */
export const parsePassengersFromUrl = (dtcp: string): {
  adults: number;
  children: number;
  infants: number;
} => {
  if (dtcp.length !== 3) {
    return { adults: 1, children: 0, infants: 0 };
  }
  
  return {
    adults: parseInt(dtcp[0]) || 1,
    children: parseInt(dtcp[1]) || 0,
    infants: parseInt(dtcp[2]) || 0,
  };
};

/**
 * Example usage:
 * 
 * // Round-trip flight: HAN to DAD on 06/06/2025, return on 09/06/2025, 1 adult
 * const roundTripParams: FlightSearchParams = {
 *   fromLocationCode: 'HAN',
 *   toLocationCode: 'DAD',
 *   departureDate: 'T7, 6 Th6',
 *   returnDate: 'T2, 9 Th6',
 *   passengers: { adults: 1, children: 0, infants: 0 },
 *   flightType: 'round-trip',
 *   seatClass: 'economy'
 * };
 * 
 * console.log(generateFlightSearchUrl(roundTripParams));
 * // Output: /danh-sach-chuyen-bay?dtcr=HANDAD06062025-DADHAN09062025&dtcp=100
 * * // Multi-city flight
 * const multiCityParams: MultiCitySearchParams = {
 *   legs: [
 *     { from: 'HAN', to: 'DAD', date: 'T7, 6 Th6' },
 *     { from: 'DAD', to: 'SGN', date: 'T2, 9 Th6' },
 *     { from: 'SGN', to: 'HAN', date: 'T5, 12 Th6' }
 *   ],
 *   passengers: { adults: 2, children: 1, infants: 0 },
 *   seatClass: 'economy'
 * };
 * 
 * console.log(generateMultiCitySearchUrl(multiCityParams));
 * // Output: /danh-sach-chuyen-bay?dtcr=HANDAD06062025-DADSGN09062025-SGNHAN12062025&dtcp=210
 */
