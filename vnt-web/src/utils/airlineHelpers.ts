import type { Airline } from '@/types/airlineTemplate';
import type { ContinentEnum } from '@/types/airline';

// Helper function to get airline display name
export function getAirlineDisplayName(airline: Airline): string {
  return `${airline.name} (${airline.shortName})`;
}

// Helper function to get airline status label
export function getAirlineStatusLabel(status: 'active' | 'inactive'): string {
  return status === 'active' ? 'Hoạt động' : 'Không hoạt động';
}

// Helper function to get continent label
export function getContinentLabel(continent: ContinentEnum): string {
  const continentLabels: Record<ContinentEnum, string> = {
    africa: 'Châu Phi',
    antarctica: 'Nam Cực',
    asia: 'Châu Á',
    europe: 'Châu Âu',
    'north-america': 'Bắc Mỹ',
    oceania: 'Châu Đại Dương',
    'south-america': 'Nam Mỹ',
  };
  return continentLabels[continent] || continent;
}

// Helper function to filter airlines by continent
export function filterAirlinesByContinent(
  airlines: Airline[],
  continent: ContinentEnum
): Airline[] {
  return airlines.filter((airline) => airline.continent === continent);
}

// Helper function to filter airlines by country
export function filterAirlinesByCountry(
  airlines: Airline[],
  countryId: string
): Airline[] {
  return airlines.filter((airline) => airline.country.id === countryId);
}

// Helper function to search airlines
export function searchAirlines(
  airlines: Airline[],
  searchTerm: string
): Airline[] {
  if (!searchTerm.trim()) return airlines;

  const term = searchTerm.toLowerCase();
  return airlines.filter(
    (airline) =>
      airline.name.toLowerCase().includes(term) ||
      airline.shortName.toLowerCase().includes(term) ||
      airline.country.name.toLowerCase().includes(term)
  );
}

// Helper function to sort airlines
export function sortAirlines(
  airlines: Airline[],
  field: keyof Airline,
  direction: 'asc' | 'desc'
): Airline[] {
  return [...airlines].sort((a, b) => {
    let aValue: string | unknown = a[field];
    let bValue: string | unknown = b[field];

    // Handle nested fields
    if (field === 'country') {
      aValue = a.country.name;
      bValue = b.country.name;
    } else if (field === 'continent') {
      aValue = getContinentLabel(a.continent);
      bValue = getContinentLabel(b.continent);
    }

    if (aValue === undefined) aValue = '';
    if (bValue === undefined) bValue = '';

    if (typeof aValue === 'string' && typeof bValue === 'string') {
      const comparison = aValue.localeCompare(bValue, 'vi', {
        numeric: true,
        sensitivity: 'base',
      });
      return direction === 'asc' ? comparison : -comparison;
    }

    // Convert to string for comparison if not already strings
    const aStr = String(aValue);
    const bStr = String(bValue);

    if (aStr < bStr) return direction === 'asc' ? -1 : 1;
    if (aStr > bStr) return direction === 'asc' ? 1 : -1;
    return 0;
  });
}
