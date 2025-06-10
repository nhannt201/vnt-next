import type { Airport } from '@/types/airportTemplate';

// Helper function to get airport display name
export function getAirportDisplayName(airport: Airport): string {
  return `${airport.name} (${airport.code})`;
}

// Helper function to get airport status label
export function getAirportStatusLabel(status: 'active' | 'inactive'): string {
  return status === 'active' ? 'Hoạt động' : 'Không hoạt động';
}

// Helper function to filter airports by country
export function filterAirportsByCountry(
  airports: Airport[],
  countryId: string
): Airport[] {
  return airports.filter((airport) => airport.country.id === countryId);
}

// Helper function to filter airports by province
export function filterAirportsByProvince(
  airports: Airport[],
  provinceId: string
): Airport[] {
  return airports.filter((airport) => airport.province.id === provinceId);
}

// Helper function to search airports
export function searchAirports(
  airports: Airport[],
  searchTerm: string
): Airport[] {
  if (!searchTerm.trim()) return airports;

  const term = searchTerm.toLowerCase();
  return airports.filter(
    (airport) =>
      airport.name.toLowerCase().includes(term) ||
      airport.code.toLowerCase().includes(term) ||
      airport.country.name.toLowerCase().includes(term) ||
      airport.province.name.toLowerCase().includes(term)
  );
}

// Helper function to sort airports
export function sortAirports(
  airports: Airport[],
  field: keyof Airport,
  direction: 'asc' | 'desc'
): Airport[] {
  return [...airports].sort((a, b) => {
    let aValue: string | unknown = a[field];
    let bValue: string | unknown = b[field];

    // Handle nested fields
    if (field === 'country') {
      aValue = a.country.name;
      bValue = b.country.name;
    } else if (field === 'province') {
      aValue = a.province.name;
      bValue = b.province.name;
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
