import React from 'react';
import { ArticleType, TripType, Continent } from '@/types/ticket-article';
import { ProvinceDocument } from '@/types/province';
import { AirlineDocument } from '@/types/airline';
import { CONTINENTS } from '@/constants/continents';
import { useFormContext } from './FormContext';

export default function CategoryTab() {
  const {
    formData,
    updateFormData,
    countries,
    dynamicProvinces,
    dynamicAirlines,
    dynamicCountries,
    isLoadingProvinces,
    isLoadingAirlines,
    isLoadingCountries,
  } = useFormContext();
  // Debug: Log countries data
  console.log('CategoryTab - FormData:', {
    article_type: formData.article_type,
    continent: formData.continent,
    country: formData.country,
  });

  // Use dynamicCountries for continent-filtered countries, or all countries for fallback
  const filteredCountries = formData.continent ? dynamicCountries : countries; // Show all countries only if no continent selected

  // Debug provinces and airlines data
  console.log('CategoryTab - Provinces Debug:', {
    selectedCountry: formData.country,
    allProvinces: dynamicProvinces,
    provincesCount: dynamicProvinces?.length || 0,
  });

  console.log('CategoryTab - Airlines Debug:', {
    selectedCountry: formData.country,
    allAirlines: dynamicAirlines,
    airlinesCount: dynamicAirlines?.length || 0,
  });

  // Filter provinces based on selected country
  const filteredProvinces = (dynamicProvinces || []).filter((province) => {
    if (!formData.country) return false;

    const provinceCountryId =
      typeof province.country === 'string'
        ? province.country
        : province.country?.documentId || province.country?.id;

    console.log('Province filter check:', {
      provinceName: province.name,
      provinceCountryId,
      selectedCountryId: formData.country,
      match: provinceCountryId === formData.country,
    });

    return provinceCountryId === formData.country;
  });

  // Filter airlines based on selected country
  const filteredAirlines = (dynamicAirlines || []).filter((airline) => {
    if (!formData.country) return false;

    const airlineCountryId =
      typeof airline.country === 'string'
        ? airline.country
        : airline.country?.documentId || airline.country?.id;

    console.log('Airline filter check:', {
      airlineName: airline.name,
      airlineCountryId,
      selectedCountryId: formData.country,
      match: airlineCountryId === formData.country,
    });

    return airlineCountryId === formData.country;
  });

  console.log('CategoryTab - Filtered Results:', {
    filteredProvinces: filteredProvinces.length,
    filteredAirlines: filteredAirlines.length,
  });

  return (
    <div className="p-4 space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Loại bài viết <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.article_type}
              onChange={(e) =>
                updateFormData('article_type', e.target.value as ArticleType)
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            >
              <option value="international">Quốc tế</option>
              <option value="domestic">Nội địa</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Loại chuyến bay
            </label>
            <select
              value={formData.trip_type}
              onChange={(e) =>
                updateFormData('trip_type', e.target.value as TripType)
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            >
              <option value="one-way">Một chiều</option>
              <option value="round-trip">Khứ hồi</option>
            </select>
          </div>{' '}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Châu lục{' '}
              {formData.article_type === 'international' && (
                <span className="text-red-500">*</span>
              )}
            </label>
            <select
              value={formData.continent || ''}
              onChange={(e) =>
                updateFormData('continent', e.target.value as Continent)
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            >
              <option value="">Chọn châu lục</option>
              {CONTINENTS.map((continent) => (
                <option key={continent.value} value={continent.value}>
                  {continent.label}
                </option>
              ))}
            </select>
            {formData.article_type === 'international' && (
              <p className="text-sm text-gray-500 mt-1">
                Bạn phải chọn châu lục trước khi chọn quốc gia
              </p>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quốc gia <span className="text-red-500">*</span>
              </label>{' '}
              <select
                value={formData.country || ''}
                onChange={(e) => updateFormData('country', e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                disabled={isLoadingCountries}
              >
                <option value="">
                  {isLoadingCountries
                    ? 'Đang tải...'
                    : formData.continent
                      ? 'Chọn quốc gia'
                      : 'Vui lòng chọn châu lục trước'}
                </option>
                {filteredCountries?.map((country) => (
                  <option
                    key={String(country.documentId || country.id || '')}
                    value={String(country.documentId || country.id || '')}
                  >
                    {country.name}
                  </option>
                ))}{' '}
              </select>
            </div>
            {!formData.continent && (
              <p className="text-sm text-red-500 mt-1">
                Bạn phải chọn châu lục trước khi chọn quốc gia
              </p>
            )}
          </div>{' '}
          {formData.country && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tỉnh/Thành phố
                </label>
                <select
                  value={formData.province || ''}
                  onChange={(e) => updateFormData('province', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  disabled={isLoadingProvinces}
                >
                  <option value="">
                    {isLoadingProvinces ? 'Đang tải...' : 'Chọn tỉnh/thành phố'}
                  </option>
                  {filteredProvinces.map((province) => (
                    <option
                      key={String(province.documentId || province.id || '')}
                      value={String(province.documentId || province.id || '')}
                    >
                      {(province as ProvinceDocument).name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Hãng hàng không
                </label>
                <select
                  value={formData.airline || ''}
                  onChange={(e) => updateFormData('airline', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  disabled={isLoadingAirlines}
                >
                  <option value="">
                    {isLoadingAirlines ? 'Đang tải...' : 'Chọn hãng hàng không'}
                  </option>
                  {filteredAirlines.map((airline) => (
                    <option
                      key={String(airline.documentId || airline.id || '')}
                      value={String(airline.documentId || airline.id || '')}
                    >
                      {(airline as AirlineDocument).name}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
