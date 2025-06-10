/**
 * Helper functions for country-related operations
 */

import { CONTINENTS } from '@/constants/continents';
import { getCountries } from '@/actions/countries';

/**
 * Country with continent information
 */
export interface CountryWithContinent {
  id: string;
  name: string;
  code: string;
  continent: string;
}

/**
 * Get all countries with continent information
 */
export async function getAllCountriesWithContinent(): Promise<
  CountryWithContinent[]
> {
  try {
    const countriesData = await getCountries({
      pageSize: 1000, // Get all countries
    });

    return countriesData.data.map((countryData) => ({
      id: countryData.documentId,
      name: countryData.name,
      code: countryData.code,
      continent: countryData.continent,
    }));
  } catch (error) {
    console.error('Error fetching countries:', error);
    return [];
  }
}

/**
 * Filter countries by continent
 */
export function filterCountriesByContinent(
  countries: CountryWithContinent[],
  continent: string
): CountryWithContinent[] {
  if (!continent) return countries;
  return countries.filter((country) => country.continent === continent);
}

/**
 * Get country names by continent
 */
export function getCountryNamesByContinent(
  countries: CountryWithContinent[],
  continent: string
): string[] {
  return filterCountriesByContinent(countries, continent).map(
    (country) => country.name
  );
}

/**
 * Get continent label from continent value
 * @param continentValue - The continent value (e.g., 'asia', 'europe')
 * @returns Continent label in Vietnamese
 */
export function getContinentLabel(continentValue: string): string {
  const continent = CONTINENTS.find((c) => c.value === continentValue);
  return continent?.label || continentValue;
}

/**
 * Get continent by country name (for backward compatibility)
 */
export function getContinentByCountry(
  countries: CountryWithContinent[],
  countryName: string
): string {
  const country = countries.find(
    (c) =>
      c.name.toLowerCase() === countryName.toLowerCase() ||
      c.code.toLowerCase() === countryName.toLowerCase()
  );
  return country?.continent || '';
}

/**
 * Get countries by continent (for backward compatibility)
 */
export function getCountriesByContinent(
  countries: CountryWithContinent[],
  continent: string
): string[] {
  return getCountryNamesByContinent(countries, continent);
}
