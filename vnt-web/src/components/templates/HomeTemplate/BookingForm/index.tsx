'use client';
import { useState } from 'react';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import BookingFormDesktop from "./Desktop";
import BookingFormMobile from "./Mobile";

// Define types for shared state
type PassengerCount = {
  adults: number;
  children: number;
  infants: number;
};

// Define type for the shared booking state
type BookingState = {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  fromLocation: string;
  setFromLocation: (location: string) => void;
  toLocation: string;
  setToLocation: (location: string) => void;
  departureDate: string;
  setDepartureDate: (date: string) => void;
  returnDate: string;
  setReturnDate: (date: string) => void;
  isCombo: boolean;
  setIsCombo: (isCombo: boolean) => void;
  flightType: string;
  setFlightType: (type: string) => void;
  passengerCount: PassengerCount;
  setPassengerCount: (count: PassengerCount) => void;
  seatClass: string;
  setSeatClass: (seatClass: string) => void;
  switchLocations: () => void;
  getPassengerSummary: () => string;
}

function BookingForm() {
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
  const [flightType, setFlightType] = useState('Khứ hồi');
  
  // Passenger and seat class states
  const [passengerCount, setPassengerCount] = useState<PassengerCount>({
    adults: 1,
    children: 0,
    infants: 0
  });
  const [seatClass, setSeatClass] = useState('Phổ thông');
  
  // Function to switch from and to locations
  const switchLocations = () => {
    const temp = fromLocation;
    setFromLocation(toLocation);
    setToLocation(temp);
  };

  // Get total passenger count as a string
  const getPassengerSummary = () => {
    const parts = [];
    
    if (passengerCount.adults > 0) {
      parts.push(`${passengerCount.adults} người lớn`);
    }
    
    if (passengerCount.children > 0) {
      parts.push(`${passengerCount.children} trẻ em`);
    }
    
    if (passengerCount.infants > 0) {
      parts.push(`${passengerCount.infants} trẻ sơ sinh`);
    }
    
    return parts.join(', ');
  };

  // Create shared booking state object
  const bookingState: BookingState = {
    activeTab,
    setActiveTab,
    fromLocation,
    setFromLocation,
    toLocation,
    setToLocation,
    departureDate,
    setDepartureDate,
    returnDate,
    setReturnDate,
    isCombo,
    setIsCombo,
    flightType,
    setFlightType,
    passengerCount,
    setPassengerCount,
    seatClass,
    setSeatClass,
    switchLocations,
    getPassengerSummary
  };
  return (
   <>
    <div className="hidden xss:block">
      <BookingFormDesktop data={bookingState} />
    </div>
    <div className="block xss:hidden">
      <BookingFormMobile data={bookingState} />
    </div>
   </>
  );
}

export default BookingForm;