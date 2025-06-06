import type { Province } from '@/types/provinceTemplate';

// Helper function to get province display name
export function getProvinceDisplayName(province: Province): string {
  return province.name;
}

// Helper function to get province status label
export function getProvinceStatusLabel(status: 'active' | 'inactive'): string {
  return status === 'active' ? 'Hoạt động' : 'Không hoạt động';
}

// Helper function to filter provinces by country
export function filterProvincesByCountry(
  provinces: Province[],
  countryId: string
): Province[] {
  return provinces.filter((province) => province.country.id === countryId);
}

// Helper function to search provinces
export function searchProvinces(
  provinces: Province[],
  searchTerm: string
): Province[] {
  if (!searchTerm.trim()) return provinces;

  const term = searchTerm.toLowerCase();
  return provinces.filter(
    (province) =>
      province.name.toLowerCase().includes(term) ||
      province.country.name.toLowerCase().includes(term)
  );
}

// Helper function to sort provinces
export function sortProvinces(
  provinces: Province[],
  field: keyof Province,
  direction: 'asc' | 'desc'
): Province[] {
  return [...provinces].sort((a, b) => {
    let aValue: string | unknown = a[field];
    let bValue: string | unknown = b[field];

    // Handle nested country field
    if (field === 'country') {
      aValue = a.country.name;
      bValue = b.country.name;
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
