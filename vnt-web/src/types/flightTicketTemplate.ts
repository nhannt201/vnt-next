// Template-specific flight ticket interfaces that work with our AdminFlightTicketsTemplate
import type { MediaFile } from './media';
import type { FlightType, SeatClass } from './flightTicket';

export type FlightTicketStatus = 'active' | 'inactive';

export interface FlightTicket {
  id: string;
  departureAirport: {
    id: string;
    name: string;
    code: string;
    provinceName: string;
    countryName: string;
  };
  arrivalAirport: {
    id: string;
    name: string;
    code: string;
    provinceName: string;
    countryName: string;
  };
  airline: {
    id: string;
    name: string;
    shortName: string;
    logo?: MediaFile;
  };
  price: number;
  currency: string;
  flightType: FlightType;
  seatClass: SeatClass;
  departureDate: string;
  returnDate?: string;
  description?: string;
  thumbnail?: MediaFile;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Table-specific interface with flattened data
export interface FlightTicketTableData {
  id: string;
  route: string; // "HAN → SGN"
  departureAirportName: string;
  departureAirportCode: string;
  departureProvinceName: string;
  arrivalAirportName: string;
  arrivalAirportCode: string;
  arrivalProvinceName: string;
  airlineName: string;
  price: number;
  currency: string;
  flightType: string;
  seatClass: string;
  departureDate: string;
  returnDate?: string;
  isActive: boolean;
  thumbnail?: string; // URL to thumbnail image
  updatedAt: string;
}

export interface CreateFlightTicketDto {
  departureAirport: string; // Airport ID
  arrivalAirport: string; // Airport ID
  airline: string; // Airline ID
  price: number;
  currency?: string;
  flightType: FlightType;
  seatClass: SeatClass;
  departureDate: string;
  returnDate?: string;
  description?: string;
  thumbnail?: number; // Media file ID for thumbnail
  isActive?: boolean;
}

export interface UpdateFlightTicketDto {
  departureAirport?: string;
  arrivalAirport?: string;
  airline?: string;
  price?: number;
  currency?: string;
  flightType?: FlightType;
  seatClass?: SeatClass;
  departureDate?: string;
  returnDate?: string;
  description?: string;
  thumbnail?: number;
  isActive?: boolean;
}
