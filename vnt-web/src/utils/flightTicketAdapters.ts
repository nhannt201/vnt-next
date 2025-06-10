import type {
  FlightTicketDocument,
  FlightTicket,
  FlightTicketTableData,
  CreateFlightTicketDto,
  UpdateFlightTicketDto,
  CreateFlightTicketData,
  UpdateFlightTicketData,
} from '@/types/flightTicket';

// Adapt Strapi FlightTicketDocument to template FlightTicket
export function adaptFlightTicketDocumentToFlightTicket(
  doc: FlightTicketDocument
): FlightTicket {
  return {
    id: doc.documentId,
    departureAirport: {
      id: doc.departure_airport?.documentId || '',
      name: doc.departure_airport?.name || '',
      code: doc.departure_airport?.code || '',
      provinceName: doc.departure_airport?.province?.name || '',
      countryName: doc.departure_airport?.province?.country?.name || '',
    },
    arrivalAirport: {
      id: doc.arrival_airport?.documentId || '',
      name: doc.arrival_airport?.name || '',
      code: doc.arrival_airport?.code || '',
      provinceName: doc.arrival_airport?.province?.name || '',
      countryName: doc.arrival_airport?.province?.country?.name || '',
    },
    airline: {
      id: doc.airline?.documentId || '',
      name: doc.airline?.name || '',
      shortName: doc.airline?.short_name || '',
      logo: doc.airline?.logo,
    },
    price: doc.price,
    currency: doc.currency,
    flightType: doc.flight_type,
    seatClass: doc.seat_class,
    departureDate: doc.departure_date,
    returnDate: doc.return_date,
    description: doc.description,
    thumbnail: doc.thumbnail,
    isActive: doc.is_active,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

// Adapt FlightTicket to table data
export function adaptFlightTicketToTableData(
  flightTicket: FlightTicket
): FlightTicketTableData {
  return {
    id: flightTicket.id,
    route: `${flightTicket.departureAirport.code} → ${flightTicket.arrivalAirport.code}`,
    departureAirportName: flightTicket.departureAirport.name,
    departureAirportCode: flightTicket.departureAirport.code,
    departureProvinceName: flightTicket.departureAirport.provinceName,
    arrivalAirportName: flightTicket.arrivalAirport.name,
    arrivalAirportCode: flightTicket.arrivalAirport.code,
    arrivalProvinceName: flightTicket.arrivalAirport.provinceName,
    airlineName: flightTicket.airline.name,
    price: flightTicket.price,
    currency: flightTicket.currency,
    flightType: flightTicket.flightType,
    seatClass: flightTicket.seatClass,
    departureDate: flightTicket.departureDate,
    returnDate: flightTicket.returnDate,
    isActive: flightTicket.isActive,
    thumbnail: flightTicket.thumbnail?.url,
    updatedAt: flightTicket.updatedAt,
  };
}

// Adapt CreateFlightTicketDto to CreateFlightTicketData
export function adaptCreateFlightTicketDto(
  dto: CreateFlightTicketDto
): CreateFlightTicketData {
  console.log('Input DTO:', dto);
  
  const result: CreateFlightTicketData = {
    departure_airport: dto.departureAirport,
    arrival_airport: dto.arrivalAirport,
    airline: dto.airline,
    price: dto.price,
    currency: dto.currency || 'VND',
    flight_type: dto.flightType,
    seat_class: dto.seatClass,
    departure_date: dto.departureDate,
    is_active: dto.isActive ?? true,
  };

  // Only add optional fields if they have valid values
  if (dto.returnDate) {
    result.return_date = dto.returnDate;
  }
  
  if (dto.description) {
    result.description = dto.description;
  }
  
  if (dto.thumbnail) {
    result.thumbnail = dto.thumbnail;
  }
  
  console.log('Adapted data:', result);
  return result;
}

// Adapt UpdateFlightTicketDto to UpdateFlightTicketData
export function adaptUpdateFlightTicketDto(
  dto: UpdateFlightTicketDto
): UpdateFlightTicketData {
  const data: UpdateFlightTicketData = {};

  if (dto.departureAirport !== undefined)
    data.departure_airport = dto.departureAirport;
  if (dto.arrivalAirport !== undefined)
    data.arrival_airport = dto.arrivalAirport;
  if (dto.airline !== undefined) data.airline = dto.airline;
  if (dto.price !== undefined) data.price = dto.price;
  if (dto.currency !== undefined) data.currency = dto.currency;
  if (dto.flightType !== undefined) data.flight_type = dto.flightType;
  if (dto.seatClass !== undefined) data.seat_class = dto.seatClass;
  if (dto.departureDate !== undefined) data.departure_date = dto.departureDate;
  if (dto.returnDate !== undefined) data.return_date = dto.returnDate;
  if (dto.description !== undefined) data.description = dto.description;
  if (dto.thumbnail !== undefined) data.thumbnail = dto.thumbnail;
  if (dto.isActive !== undefined) data.is_active = dto.isActive;

  return data;
}
