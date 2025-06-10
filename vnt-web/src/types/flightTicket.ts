// Base flight ticket types from Strapi
import type { MediaFile } from './media';

export type FlightType = 'round-trip' | 'one-way' | 'multi-city';
export type SeatClass =
  | 'all'
  | 'economy'
  | 'premium-economy'
  | 'business'
  | 'first';

export interface FlightTicketDocument {
  id: number;
  documentId: string;
  departure_airport?: {
    id: number;
    documentId: string;
    name: string;
    code: string;
    province?: {
      id: number;
      documentId: string;
      name: string;
      country?: {
        id: number;
        documentId: string;
        name: string;
        code: string;
      };
    };
  };
  arrival_airport?: {
    id: number;
    documentId: string;
    name: string;
    code: string;
    province?: {
      id: number;
      documentId: string;
      name: string;
      country?: {
        id: number;
        documentId: string;
        name: string;
        code: string;
      };
    };
  };
  airline?: {
    id: number;
    documentId: string;
    name: string;
    short_name: string;
    logo?: MediaFile;
  };
  price: number;
  currency: string;
  flight_type: FlightType;
  seat_class: SeatClass;
  departure_date: string;
  return_date?: string;
  description?: string;
  thumbnail?: MediaFile;
  is_active: boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  locale?: string;
}

export interface FlightTicketListResponse {
  data: FlightTicketDocument[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface FlightTicketResponse {
  data: FlightTicketDocument;
  meta: Record<string, unknown>;
}

export interface CreateFlightTicketData {
  departure_airport: string; // Airport documentId
  arrival_airport: string; // Airport documentId
  airline: string; // Airline documentId
  price: number;
  currency?: string;
  flight_type: FlightType;
  seat_class: SeatClass;
  departure_date: string;
  return_date?: string;
  description?: string;
  thumbnail?: number; // Media file ID
  is_active?: boolean;
}

export interface UpdateFlightTicketData {
  departure_airport?: string;
  arrival_airport?: string;
  airline?: string;
  price?: number;
  currency?: string;
  flight_type?: FlightType;
  seat_class?: SeatClass;
  departure_date?: string;
  return_date?: string;
  description?: string;
  thumbnail?: number;
  is_active?: boolean;
}

// Template types for Admin UI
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
