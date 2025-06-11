// Force dynamic rendering for admin routes that use cookies/session
export const dynamic = 'force-dynamic';

import AdminFlightTicketsTemplate from '@/components/templates/AdminFlightTicketsTemplate';
import {
  getFlightTickets,
  createFlightTicket,
  updateFlightTicket,
  deleteFlightTicket,
} from '@/actions/flightTickets';
import { getAirports } from '@/actions/airports';
import { getAirlines } from '@/actions/airlines';
import { getCountries } from '@/actions/countries';
import {
  adaptFlightTicketDocumentToFlightTicket,
  adaptCreateFlightTicketDto,
  adaptUpdateFlightTicketDto,
} from '@/utils/flightTicketAdapters';
import type {
  CreateFlightTicketDto,
  UpdateFlightTicketDto,
} from '@/types/flightTicketTemplate';

interface SearchParams {
  page?: string;
  search?: string;
  departureAirport?: string;
  arrivalAirport?: string;
  airline?: string;
  flightType?: string;
  seatClass?: string;
  status?: string;
  continent?: string;
  country?: string;
}

interface PageProps {
  searchParams: Promise<SearchParams>;
}

export default async function FlightTicketsAdminPage({
  searchParams,
}: PageProps) {
  // Await search parameters
  const params = await searchParams;
  // Parse search parameters
  const page = parseInt(params.page || '1', 10);
  const search = params.search || '';
  const departureAirport = params.departureAirport || '';
  const arrivalAirport = params.arrivalAirport || '';
  const airline = params.airline || '';
  const flightType = params.flightType || '';
  const seatClass = params.seatClass || '';
  const status = params.status || '';
  const continent = params.continent || '';
  const country = params.country || '';
  try {
    // Fetch data
    const [
      flightTicketsResult,
      airportsResult,
      airlinesResult,
      countriesResult,
    ] = await Promise.all([
      getFlightTickets({
        page,
        pageSize: 20,
        search,
        departureAirport,
        arrivalAirport,
        airline,
        flightType,
        seatClass,
        isActive: status,
      }),
      getAirports({
        page: 1,
        pageSize: 1000, // Get all airports
        isActive: 'true',
      }),
      getAirlines({
        page: 1,
        pageSize: 1000, // Get all airlines
        isActive: 'true',
      }),
      getCountries({
        page: 1,
        pageSize: 1000, // Get all countries
      }),
    ]);

    // Check for errors
    if (!flightTicketsResult.data) {
      throw new Error('Failed to fetch flight tickets');
    }
    if (!airportsResult.data) {
      throw new Error('Failed to fetch airports');
    }
    if (!airlinesResult.data) {
      throw new Error('Failed to fetch airlines');
    }

    if (!countriesResult.data) {
      throw new Error('Failed to fetch countries');
    } // Transform data
    const flightTickets = flightTicketsResult.data.map(
      adaptFlightTicketDocumentToFlightTicket
    );
    const airports = airportsResult.data
      .filter(
        (airport) =>
          airport && airport.documentId && airport.code && airport.name
      ) // Filter out invalid airports
      .map((airport) => ({
        id: airport.documentId,
        name: airport.name,
        code: airport.code,
        provinceName:
          typeof airport.province === 'object' && airport.province
            ? airport.province.name
            : 'N/A',
        countryName:
          typeof airport.province === 'object' &&
          airport.province &&
          typeof airport.province.country === 'object' &&
          airport.province.country
            ? airport.province.country.name
            : 'N/A',
      }));
    const airlines = airlinesResult.data
      .filter((airline) => airline && airline.documentId && airline.name) // Filter out invalid airlines
      .map((airline) => ({
        id: airline.documentId,
        name: airline.name,
        short_name: airline.short_name,
        continent: airline.continent,
        country:
          airline.country &&
          typeof airline.country === 'object' &&
          airline.country.documentId
            ? {
                id: airline.country.documentId,
                name: airline.country.name,
                code: airline.country.code,
                continent: airline.continent, // Use airline continent since country might not have it
              }
            : undefined,
      }));
    const countries = countriesResult.data
      .filter(
        (country) =>
          country && country.documentId && country.name && country.code
      ) // Filter out invalid countries
      .map((country) => ({
        id: country.documentId,
        name: country.name,
        code: country.code,
        continent: country.continent,
        // Add airlines from populated data
        airlines: Array.isArray(country.airlines)
          ? country.airlines
              .filter(
                (airline: {
                  documentId?: string;
                  name?: string;
                  short_name?: string;
                }) => airline && airline.documentId && airline.name
              ) // Filter out invalid airlines within countries
              .map(
                (airline: {
                  documentId: string;
                  name: string;
                  short_name: string;
                }) => ({
                  id: airline.documentId,
                  name: airline.name,
                  short_name: airline.short_name,
                })
              )
          : [],
      }));

    // Server actions
    const handleCreateFlightTicket = async (data: CreateFlightTicketDto) => {
      'use server';
      const adaptedData = adaptCreateFlightTicketDto(data);
      const result = await createFlightTicket(adaptedData);
      return adaptFlightTicketDocumentToFlightTicket(result);
    };

    const handleUpdateFlightTicket = async (
      id: string,
      data: UpdateFlightTicketDto
    ) => {
      'use server';
      const adaptedData = adaptUpdateFlightTicketDto(data);
      const result = await updateFlightTicket(id, adaptedData);
      return adaptFlightTicketDocumentToFlightTicket(result);
    };

    const handleDeleteFlightTicket = async (id: string) => {
      'use server';
      await deleteFlightTicket(id);
    };
    const handlePageChange = async (
      newPage: number,
      searchTerm?: string,
      departureAirportId?: string,
      arrivalAirportId?: string,
      airlineId?: string,
      flightTypeValue?: string,
      seatClassValue?: string,
      statusValue?: string,
      continentValue?: string,
      countryValue?: string
    ) => {
      'use server';
      const { redirect } = await import('next/navigation');

      const params = new URLSearchParams();
      params.set('page', newPage.toString());
      if (searchTerm) params.set('search', searchTerm);
      if (departureAirportId)
        params.set('departureAirport', departureAirportId);
      if (arrivalAirportId) params.set('arrivalAirport', arrivalAirportId);
      if (airlineId) params.set('airline', airlineId);
      if (flightTypeValue) params.set('flightType', flightTypeValue);
      if (seatClassValue) params.set('seatClass', seatClassValue);
      if (statusValue) params.set('status', statusValue);
      if (continentValue) params.set('continent', continentValue);
      if (countryValue) params.set('country', countryValue);

      redirect(`/admin/flight-tickets?${params.toString()}`);
    };

    return (
      <AdminFlightTicketsTemplate
        initialFlightTickets={flightTickets}
        totalCount={flightTicketsResult.meta.pagination.total}
        currentPage={flightTicketsResult.meta.pagination.page}
        totalPages={flightTicketsResult.meta.pagination.pageCount}
        initialSearchTerm={search}
        initialDepartureAirport={departureAirport}
        initialArrivalAirport={arrivalAirport}
        initialAirline={airline}
        initialFlightType={flightType}
        initialSeatClass={seatClass}
        initialStatus={status}
        initialContinent={continent}
        initialCountry={country}
        airports={airports}
        airlines={airlines}
        countries={countries}
        onCreateFlightTicket={handleCreateFlightTicket}
        onUpdateFlightTicket={handleUpdateFlightTicket}
        onDeleteFlightTicket={handleDeleteFlightTicket}
        onPageChange={handlePageChange}
      />
    );
  } catch (error) {
    console.error('Error in FlightTicketsAdminPage:', error);

    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="text-red-600 mb-4">
            <svg
              className="mx-auto h-12 w-12"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.098 16.5c-.77.833.192 2.5 1.732 2.5z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Lỗi tải dữ liệu
          </h3>
          <p className="text-gray-500">
            Không thể tải danh sách vé máy bay. Vui lòng thử lại sau.
          </p>
        </div>
      </div>
    );
  }
}
