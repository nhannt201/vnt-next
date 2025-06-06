import { Suspense } from 'react';
import { Toaster } from 'react-hot-toast';
import {
  getCountries,
  createCountry,
  updateCountry,
  deleteCountry,
} from '@/actions/countries';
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

async function CountriesContent() {
  // Fetch initial data
  const initialData = await getCountries();
  const initialCountries = initialData.data.map(adaptCountryDocumentToCountry);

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
      <Toaster position="top-right" />
      <AdminCountriesTemplate
        initialCountries={initialCountries}
        onCreateCountry={handleCreateCountry}
        onUpdateCountry={handleUpdateCountry}
        onDeleteCountry={handleDeleteCountry}
      />
    </>
  );
}

export default function CountriesPage() {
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
      <CountriesContent />
    </Suspense>
  );
}
