import Link from 'next/link';
import AdminAirlinesTemplate from '@/components/templates/AdminAirlinesTemplate';
import {
  getAirlines,
  createAirline,
  updateAirline,
  deleteAirline,
} from '@/actions/airlines';

// Force dynamic rendering for admin routes that use cookies/session
export const dynamic = 'force-dynamic';
import { getCountries } from '@/actions/countries';
import {
  adaptAirlineDocumentToAirline,
  adaptCreateAirlineDto,
  adaptUpdateAirlineDto,
} from '@/utils/airlineAdapters';
import type {
  CreateAirlineDto,
  UpdateAirlineDto,
} from '@/types/airlineTemplate';
import type { ContinentEnum } from '@/types/airline';

interface SearchParams {
  page?: string;
  search?: string;
  continent?: string;
  country?: string;
  status?: string;
}

interface PageProps {
  searchParams: Promise<SearchParams>;
}

export default async function AirlinesAdminPage({ searchParams }: PageProps) {
  // Await search parameters
  const params = await searchParams;

  // Parse search parameters
  const page = parseInt(params.page || '1', 10);
  const search = params.search || '';
  const continent = params.continent as ContinentEnum | undefined;
  const country = params.country || '';
  const status = params.status || '';
  try {
    // Fetch data - don't filter by continent server-side, we'll do it client-side
    const [airlinesResult, countriesResult] = await Promise.all([
      getAirlines({
        page,
        pageSize: 20,
        search,
        // Remove continent from server filtering
        country,
        isActive:
          status === 'active'
            ? 'active'
            : status === 'inactive'
              ? 'inactive'
              : undefined,
      }),
      getCountries({
        pageSize: 1000, // Get all countries
      }),
    ]);

    // Map countries data with continent information
    const countries = countriesResult.data.map((countryData) => ({
      id: countryData.documentId,
      name: countryData.name,
      code: countryData.code,
      continent: countryData.continent, // Include continent data
    }));

    // Client-side filtering for continent selection when no specific country is chosen
    let filteredAirlines = airlinesResult.data;
    if (!country && continent) {
      // Filter airlines by countries in the selected continent
      const continentCountries = countries
        .filter((c) => c.continent === continent)
        .map((c) => c.name);

      filteredAirlines = airlinesResult.data.filter((airline) => {
        const countryName =
          typeof airline.country === 'string'
            ? airline.country
            : airline.country.name;

        return continentCountries.includes(countryName);
      });
    }

    // Convert Strapi data to template format
    const airlines = filteredAirlines.map(adaptAirlineDocumentToAirline);

    // Server actions for client components
    const handleCreateAirline = async (data: CreateAirlineDto) => {
      'use server';
      const result = await createAirline(adaptCreateAirlineDto(data));
      if (!result.success || !result.data) {
        throw new Error(result.error || 'Failed to create airline');
      }
      return adaptAirlineDocumentToAirline(result.data);
    };

    const handleUpdateAirline = async (id: string, data: UpdateAirlineDto) => {
      'use server';
      const result = await updateAirline(id, adaptUpdateAirlineDto(data));
      if (!result.success || !result.data) {
        throw new Error(result.error || 'Failed to update airline');
      }
      return adaptAirlineDocumentToAirline(result.data);
    };

    const handleDeleteAirline = async (id: string) => {
      'use server';
      const result = await deleteAirline(id);
      if (!result.success) {
        throw new Error(result.error || 'Failed to delete airline');
      }
    };
    const handlePageChange = async () => {
      'use server';
      // This will be handled by router navigation in the client
    }; // Safe access to pagination data - adjust for client-side filtering
    const totalCount =
      !country && continent
        ? filteredAirlines.length
        : airlinesResult.meta?.pagination?.total || 0;

    const totalPages =
      !country && continent
        ? Math.ceil(filteredAirlines.length / 20)
        : airlinesResult.meta?.pagination?.pageCount || 1;

    const currentPage = airlinesResult.meta?.pagination?.page || 1;
    return (
      <AdminAirlinesTemplate
        initialAirlines={airlines}
        totalCount={totalCount}
        currentPage={currentPage}
        totalPages={totalPages}
        initialSearchTerm={search}
        initialContinent={continent || ''}
        initialCountry={country}
        initialStatus={status}
        countries={countries}
        onCreateAirline={handleCreateAirline}
        onUpdateAirline={handleUpdateAirline}
        onDeleteAirline={handleDeleteAirline}
        onPageChange={handlePageChange}
      />
    );
  } catch (error) {
    console.error('Error loading airlines page:', error);

    // Fallback UI in case of error
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="max-w-md w-full bg-white rounded-lg shadow-sm p-8 text-center">
          <div className="text-red-500 text-4xl mb-4">⚠️</div>
          <h1 className="text-xl font-semibold text-gray-900 mb-2">
            Có lỗi xảy ra
          </h1>
          <p className="text-gray-600 mb-6">
            Không thể tải danh sách hãng bay. Vui lòng thử lại sau.
          </p>{' '}
          <Link
            href="/admin"
            className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Về trang chủ Admin
          </Link>
        </div>
      </div>
    );
  }
}

export const metadata = {
  title: 'Quản lý hãng bay - VNT Admin',
  description: 'Quản lý thông tin hãng bay và dữ liệu liên quan',
};
