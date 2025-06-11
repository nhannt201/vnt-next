import { Suspense } from 'react';
import { Toaster } from 'react-hot-toast';
import { redirect } from 'next/navigation';
import {
  getCountries,
  createCountry,
  updateCountry,
  deleteCountry,
} from '@/actions/countries';

// Force dynamic rendering for admin routes that use cookies/session
export const dynamic = 'force-dynamic';
import AdminCountriesTemplate from '@/components/templates/AdminCountriesTemplate';
import {
  Country,
  CreateCountryDto,
  UpdateCountryDto,
} from '@/types/countryTemplate';
import {
  adaptCountryDocumentToCountry,
  adaptCreateCountryDto,
  adaptUpdateCountryDto,
} from '@/utils/countryAdapters';

interface CountriesPageProps {
  searchParams: Promise<{
    page?: string;
    search?: string;
    continent?: string;
    status?: string;
  }>;
}

async function CountriesContent({ searchParams }: CountriesPageProps) {
  // Await search params
  const params = await searchParams;

  // Parse search params
  const page = parseInt(params.page || '1', 10);
  const search = params.search || '';
  const continent = params.continent || '';
  const status = params.status || ''; // Fetch data with pagination and filters
  const initialData = await getCountries({
    page,
    pageSize: 20,
    ...(search && { search }),
    ...(continent && { continent }),
    ...(status && { isActive: status }),
  });

  const initialCountries = initialData.data.map(adaptCountryDocumentToCountry);
  const totalCount = initialData.meta?.pagination?.total || 0;
  const totalPages = initialData.meta?.pagination?.pageCount || 1;
  const currentPage = initialData.meta?.pagination?.page || 1;
  // Handle page change with filters
  const handlePageChange = async (
    page: number,
    search?: string,
    continent?: string,
    status?: string
  ): Promise<void> => {
    'use server';
    try {
      const params = new URLSearchParams();
      params.set('page', page.toString());
      if (search) params.set('search', search);
      if (continent) params.set('continent', continent);
      if (status) params.set('status', status);

      redirect(`/admin/countries?${params.toString()}`);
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

  // Server action wrappers for AdminCountriesTemplate
  const handleCreateCountry = async (
    data: CreateCountryDto
  ): Promise<Country> => {
    'use server';
    const adaptedData = adaptCreateCountryDto(data);
    const result = await createCountry(adaptedData);
    if (result.success && result.data) {
      return adaptCountryDocumentToCountry(result.data);
    }
    throw new Error(result.error || 'Failed to create country');
  };

  const handleUpdateCountry = async (
    documentId: string,
    data: UpdateCountryDto
  ): Promise<Country> => {
    'use server';
    const adaptedData = adaptUpdateCountryDto(data);
    const result = await updateCountry(documentId, adaptedData);
    if (result.success && result.data) {
      return adaptCountryDocumentToCountry(result.data);
    }
    throw new Error(result.error || 'Failed to update country');
  };

  const handleDeleteCountry = async (documentId: string): Promise<void> => {
    'use server';
    const result = await deleteCountry(documentId);
    if (!result.success) {
      throw new Error(result.error || 'Failed to delete country');
    }
  };
  return (
    <>
      <Toaster position="top-right" />{' '}
      <AdminCountriesTemplate
        initialCountries={initialCountries}
        totalCount={totalCount}
        currentPage={currentPage}
        totalPages={totalPages}
        initialSearchTerm={search}
        initialContinent={continent}
        initialStatus={status}
        onCreateCountry={handleCreateCountry}
        onUpdateCountry={handleUpdateCountry}
        onDeleteCountry={handleDeleteCountry}
        onPageChange={handlePageChange}
      />
    </>
  );
}

export default function CountriesPage({ searchParams }: CountriesPageProps) {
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
      <CountriesContent searchParams={searchParams} />
    </Suspense>
  );
}
