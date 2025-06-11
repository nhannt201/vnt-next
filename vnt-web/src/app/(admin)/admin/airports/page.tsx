import { Suspense } from 'react';
import { Toaster } from 'react-hot-toast';
import { redirect } from 'next/navigation';

// Force dynamic rendering for admin routes that use cookies/session
export const dynamic = 'force-dynamic';

import {
  getAirports,
  createAirport,
  updateAirport,
  deleteAirport,
} from '@/actions/airports';
import { getCountries } from '@/actions/countries';
import { getProvinces } from '@/actions/provinces';
import AdminAirportsTemplate from '@/components/templates/AdminAirportsTemplate';
import {
  Airport,
  CreateAirportDto,
  UpdateAirportDto,
} from '@/types/airportTemplate';
import {
  adaptAirportDocumentToAirport,
  adaptCreateAirportDto,
  adaptUpdateAirportDto,
} from '@/utils/airportAdapters';

interface AirportsPageProps {
  searchParams: Promise<{
    page?: string;
    search?: string;
    country?: string;
    province?: string;
    continent?: string;
    status?: string;
  }>;
}

async function AirportsContent({ searchParams }: AirportsPageProps) {
  // Parse search params
  const params = await searchParams;
  const page = parseInt(params.page || '1', 10);
  const search = params.search || '';
  const country = params.country || '';
  const province = params.province || '';
  const continent = params.continent || '';
  const status = params.status || '';

  // Fetch all countries for dropdown
  const countriesData = await getCountries({
    pageSize: 1000, // Get all countries
  });
  const countries = countriesData.data.map((countryData) => ({
    id: countryData.documentId,
    name: countryData.name,
    code: countryData.code,
    continent: countryData.continent, // Include continent data
  }));

  // Fetch all provinces for dropdown
  const provincesData = await getProvinces({
    pageSize: 1000, // Get all provinces
  });

  const provinces = provincesData.data.map((provinceData) => {
    const countryId =
      typeof provinceData.country === 'string'
        ? provinceData.country
        : provinceData.country?.documentId || '';

    return {
      id: provinceData.documentId,
      name: provinceData.name,
      countryId: countryId,
    };
  });

  // Fetch data with pagination and filters
  const initialData = await getAirports({
    page,
    pageSize: 20,
    ...(search && { search }),
    ...(country && { country }),
    ...(province && { province }),
    ...(status && { isActive: status }),
  });
  // Client-side filtering for continent selection when no specific country is chosen
  let filteredAirports = initialData.data;
  if (!country && continent) {
    // Filter airports by countries in the selected continent
    const continentCountries = countries
      .filter((c) => c.continent === continent)
      .map((c) => c.name);

    filteredAirports = initialData.data.filter((airport) => {
      const countryName =
        typeof airport.country === 'string'
          ? airport.country
          : airport.country.name;

      return continentCountries.includes(countryName);
    });
  }

  const initialAirports = filteredAirports.map(adaptAirportDocumentToAirport);

  // Adjust counts for client-side filtering
  const totalCount =
    !country && continent
      ? filteredAirports.length
      : initialData.meta?.pagination?.total || 0;
  const totalPages =
    !country && continent
      ? Math.ceil(filteredAirports.length / 20)
      : initialData.meta?.pagination?.pageCount || 1;
  const currentPage = initialData.meta?.pagination?.page || 1;

  // Handle page change with filters
  const handlePageChange = async (
    page: number,
    search?: string,
    country?: string,
    province?: string,
    continent?: string,
    status?: string
  ): Promise<void> => {
    'use server';
    try {
      const params = new URLSearchParams();
      params.set('page', page.toString());
      if (search) params.set('search', search);
      if (country) params.set('country', country);
      if (province) params.set('province', province);
      if (continent) params.set('continent', continent);
      if (status) params.set('status', status);

      redirect(`/admin/airports?${params.toString()}`);
    } catch (error) {
      if (error && typeof error === 'object') {
        const err = error as { digest?: string };
        if (err.digest && err.digest.startsWith('NEXT_REDIRECT')) {
          return;
        }
      }
      console.error('Error in handlePageChange redirect:', error);
    }
  };

  // Server action wrappers for AdminAirportsTemplate
  const handleCreateAirport = async (
    data: CreateAirportDto
  ): Promise<Airport> => {
    'use server';
    const adaptedData = adaptCreateAirportDto(data);
    const result = await createAirport(adaptedData);
    if (result.success && result.data) {
      return adaptAirportDocumentToAirport(result.data);
    }
    throw new Error(result.error || 'Failed to create airport');
  };

  const handleUpdateAirport = async (
    documentId: string,
    data: UpdateAirportDto
  ): Promise<Airport> => {
    'use server';
    const adaptedData = adaptUpdateAirportDto(data);
    const result = await updateAirport(documentId, adaptedData);

    if (result.success && result.data) {
      return adaptAirportDocumentToAirport(result.data);
    }
    throw new Error(result.error || 'Failed to update airport');
  };

  const handleDeleteAirport = async (documentId: string): Promise<void> => {
    'use server';
    const result = await deleteAirport(documentId);
    if (!result.success) {
      throw new Error(result.error || 'Failed to delete airport');
    }
  };

  return (
    <>
      <Toaster position="top-right" />
      <AdminAirportsTemplate
        initialAirports={initialAirports}
        totalCount={totalCount}
        currentPage={currentPage}
        totalPages={totalPages}
        initialSearchTerm={search}
        initialCountry={country}
        initialProvince={province}
        initialContinent={continent}
        initialStatus={status}
        countries={countries}
        provinces={provinces}
        onCreateAirport={handleCreateAirport}
        onUpdateAirport={handleUpdateAirport}
        onDeleteAirport={handleDeleteAirport}
        onPageChange={handlePageChange}
      />
    </>
  );
}

export default function AirportsPage({ searchParams }: AirportsPageProps) {
  return (
    <Suspense
      fallback={
        <div className="p-6">
          <div className="animate-pulse">
            <div className="h-8 w-64 bg-gray-200 rounded mb-4"></div>
            <div className="h-4 w-96 bg-gray-200 rounded mb-8"></div>
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-16 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      }
    >
      <AirportsContent searchParams={searchParams} />
    </Suspense>
  );
}
