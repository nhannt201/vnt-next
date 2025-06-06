import { Suspense } from 'react';
import { Toaster } from 'react-hot-toast';
import { redirect } from 'next/navigation';
import {
  getProvinces,
  createProvince,
  updateProvince,
  deleteProvince,
} from '@/actions/provinces';
import { getCountries } from '@/actions/countries';
import AdminProvincesTemplate from '@/components/templates/AdminProvincesTemplate';
import {
  Province,
  CreateProvinceDto,
  UpdateProvinceDto,
} from '@/types/provinceTemplate';
import {
  adaptProvinceDocumentToProvince,
  adaptCreateProvinceDto,
  adaptUpdateProvinceDto,
} from '@/utils/provinceAdapters';
import { getCountriesByContinent } from '@/utils/continentCountryMapping';
import type { ContinentValue } from '@/constants/continents';

interface ProvincesPageProps {
  searchParams: Promise<{
    page?: string;
    search?: string;
    country?: string;
    continent?: string;
    status?: string;
  }>;
}

async function ProvincesContent({ searchParams }: ProvincesPageProps) {
  // Parse search params
  const params = await searchParams;
  const page = parseInt(params.page || '1', 10);
  const search = params.search || '';
  const country = params.country || '';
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
  }));

  // Fetch data with pagination and filters
  const initialData = await getProvinces({
    page,
    pageSize: 20,
    ...(search && { search }),
    ...(country && { country }),
    ...(status && { isActive: status }),
  });
  // Client-side filtering for continent selection when no specific country is chosen
  let filteredProvinces = initialData.data;
  if (!country && continent) {
    const continentCountries = getCountriesByContinent(
      continent as ContinentValue
    );
    filteredProvinces = initialData.data.filter((province) => {
      // Handle both cases: country as object or as string
      const countryName =
        typeof province.country === 'string'
          ? province.country
          : province.country.name;

      // Case-insensitive matching to handle Vietnam vs Việt Nam
      return continentCountries.some(
        (mappedCountry) =>
          mappedCountry.toLowerCase() === countryName.toLowerCase() ||
          (mappedCountry === 'Vietnam' &&
            (countryName === 'Việt Nam' || countryName === 'Viet Nam'))
      );
    });
  }

  const initialProvinces = filteredProvinces.map(
    adaptProvinceDocumentToProvince
  );

  // Adjust counts for client-side filtering
  const totalCount =
    !country && continent
      ? filteredProvinces.length
      : initialData.meta?.pagination?.total || 0;
  const totalPages =
    !country && continent
      ? Math.ceil(filteredProvinces.length / 20)
      : initialData.meta?.pagination?.pageCount || 1;
  const currentPage = initialData.meta?.pagination?.page || 1;

  // Handle page change with filters
  const handlePageChange = async (
    page: number,
    search?: string,
    country?: string,
    continent?: string,
    status?: string
  ): Promise<void> => {
    'use server';
    try {
      const params = new URLSearchParams();
      params.set('page', page.toString());
      if (search) params.set('search', search);
      if (country) params.set('country', country);
      if (continent) params.set('continent', continent);
      if (status) params.set('status', status);

      redirect(`/admin/provinces?${params.toString()}`);
    } catch (error) {
      // Ignore NEXT_REDIRECT errors which are part of normal redirect flow
      if (error && typeof error === 'object') {
        const err = error as { digest?: string };
        if (err.digest && err.digest.startsWith('NEXT_REDIRECT')) {
          // This is a normal redirect, not an error
          return;
        }
      }
      // Log other actual errors
      console.error('Error in handlePageChange redirect:', error);
    }
  };

  // Server action wrappers for AdminProvincesTemplate
  const handleCreateProvince = async (
    data: CreateProvinceDto
  ): Promise<Province> => {
    'use server';
    const adaptedData = adaptCreateProvinceDto(data);
    const result = await createProvince(adaptedData);
    if (result.success && result.data) {
      return adaptProvinceDocumentToProvince(result.data);
    }
    throw new Error(result.error || 'Failed to create province');
  };
  const handleUpdateProvince = async (
    documentId: string,
    data: UpdateProvinceDto
  ): Promise<Province> => {
    'use server';
    const adaptedData = adaptUpdateProvinceDto(data);
    const result = await updateProvince(documentId, adaptedData);

    if (result.success && result.data) {
      return adaptProvinceDocumentToProvince(result.data);
    }
    throw new Error(result.error || 'Failed to update province');
  };

  const handleDeleteProvince = async (documentId: string): Promise<void> => {
    'use server';
    const result = await deleteProvince(documentId);
    if (!result.success) {
      throw new Error(result.error || 'Failed to delete province');
    }
  };

  return (
    <>
      <Toaster position="top-right" />{' '}
      <AdminProvincesTemplate
        initialProvinces={initialProvinces}
        totalCount={totalCount}
        currentPage={currentPage}
        totalPages={totalPages}
        initialSearchTerm={search}
        initialCountry={country}
        initialContinent={continent}
        initialStatus={status}
        countries={countries}
        onCreateProvince={handleCreateProvince}
        onUpdateProvince={handleUpdateProvince}
        onDeleteProvince={handleDeleteProvince}
        onPageChange={handlePageChange}
      />
    </>
  );
}

export default function ProvincesPage({ searchParams }: ProvincesPageProps) {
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
      <ProvincesContent searchParams={searchParams} />
    </Suspense>
  );
}
