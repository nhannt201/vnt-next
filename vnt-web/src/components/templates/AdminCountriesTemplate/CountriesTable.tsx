import { useState } from 'react';
import Image from 'next/image';
import { Country } from '@/types/countryTemplate';
import Button from '@/components/atoms/Button';
import Flag from 'react-world-flags';
import { getContinentLabel } from '@/utils/countryHelpers';

interface CountriesTableProps {
  countries: Country[];
  totalPages?: number;
  currentPage?: number;
  totalCount?: number;
  isLoading: boolean;
  onEdit: (country: Country) => void;
  onDelete: (country: Country) => void;
  onPageChange?: (page: number) => void;
}

const CountriesTable: React.FC<CountriesTableProps> = ({
  countries,
  totalPages: externalTotalPages,
  currentPage: externalCurrentPage,
  totalCount,
  isLoading,
  onEdit,
  onDelete,
  onPageChange,
}) => {
  const [sortField, setSortField] = useState<keyof Country>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [internalCurrentPage, setInternalCurrentPage] = useState(1);
  const itemsPerPage = 20;

  // Use external pagination if provided, otherwise use internal pagination
  const useExternalPagination = !!(externalTotalPages && onPageChange);

  // Determine current page and total pages based on pagination mode
  const activePage = useExternalPagination
    ? externalCurrentPage || 1
    : internalCurrentPage;
  const activePageCount = useExternalPagination
    ? externalTotalPages || 1
    : Math.ceil(countries.length / itemsPerPage);

  const handleSort = (field: keyof Country) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
    // Reset to first page when sorting
    if (useExternalPagination && onPageChange) {
      onPageChange(1);
    } else {
      setInternalCurrentPage(1);
    }
  };

  // Sort and paginate for internal pagination only
  const sortedCountries = useExternalPagination
    ? countries
    : [...countries].sort((a, b) => {
        const aValue = a[sortField];
        const bValue = b[sortField];

        // Handle undefined values
        if (aValue == null && bValue == null) return 0;
        if (aValue == null) return sortDirection === 'asc' ? 1 : -1;
        if (bValue == null) return sortDirection === 'asc' ? -1 : 1;

        if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
        return 0;
      });

  // Calculate pagination values
  const startIndex = (activePage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const displayedCountries = useExternalPagination
    ? countries
    : sortedCountries.slice(startIndex, endIndex);
  const totalItems = useExternalPagination
    ? totalCount || 0
    : sortedCountries.length;

  const handlePageChange = (page: number) => {
    if (useExternalPagination && onPageChange) {
      onPageChange(page);
    } else {
      setInternalCurrentPage(page);
    }
  };

  const getSortIcon = (field: keyof Country) => {
    if (sortField !== field) return '↕';
    return sortDirection === 'asc' ? '↑' : '↓';
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-8 text-center text-gray-500">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#3264FF] mx-auto"></div>
          <p className="mt-2">Đang tải...</p>
        </div>
      </div>
    );
  }

  if (countries.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-8 text-center text-gray-500">
          <p>Không tìm thấy quốc gia nào</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Cờ
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('name')}
              >
                <div className="flex items-center">
                  Tên quốc gia
                  <span className="ml-1">{getSortIcon('name')}</span>
                </div>
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('code')}
              >
                <div className="flex items-center">
                  Mã quốc gia
                  <span className="ml-1">{getSortIcon('code')}</span>
                </div>
              </th>{' '}
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('continent')}
              >
                <div className="flex items-center">
                  Châu lục
                  <span className="ml-1">{getSortIcon('continent')}</span>
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Hình ảnh
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('status')}
              >
                <div className="flex items-center">
                  Trạng thái
                  <span className="ml-1">{getSortIcon('status')}</span>
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {displayedCountries.map((country) => (
              <tr key={country.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="w-8 h-6 rounded">
                    <Flag
                      code={country.code}
                      width={32}
                      height={24}
                      fallback={<span className="text-gray-400">🏳️</span>}
                    />
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {country.name}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900 font-mono">
                    {country.code}
                  </div>
                </td>{' '}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    {getContinentLabel(country.continent)}
                  </div>
                </td>{' '}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex space-x-1">
                    {country.images && country.images.length > 0 ? (
                      country.images
                        .slice(0, 3)
                        .map((image) => (
                          <Image
                            key={image.id}
                            src={image.url}
                            alt={image.alternativeText || image.name}
                            width={32}
                            height={32}
                            className="w-8 h-8 object-cover rounded border"
                          />
                        ))
                    ) : (
                      <span className="text-xs text-gray-400">Không có</span>
                    )}
                    {country.images && country.images.length > 3 && (
                      <span className="text-xs text-gray-500">
                        +{country.images.length - 3}
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      country.status === 'active'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {country.status === 'active'
                      ? 'Hoạt động'
                      : 'Không hoạt động'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <Button
                      onClick={() => onEdit(country)}
                      variant="primary"
                      size="sm"
                    >
                      Sửa
                    </Button>
                    <Button
                      onClick={() => onDelete(country)}
                      variant="danger"
                      size="sm"
                    >
                      Xóa
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      {activePageCount > 1 && (
        <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
          <div className="flex-1 flex justify-between sm:hidden">
            <button
              onClick={() => handlePageChange(activePage - 1)}
              disabled={activePage === 1}
              className={`relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md ${
                activePage === 1
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              Trước
            </button>
            <button
              onClick={() => handlePageChange(activePage + 1)}
              disabled={activePage === activePageCount}
              className={`relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md ${
                activePage === activePageCount
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              Sau
            </button>
          </div>
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-700">
                Hiển thị <span className="font-medium">{startIndex + 1}</span>{' '}
                đến{' '}
                <span className="font-medium">
                  {Math.min(
                    endIndex,
                    useExternalPagination
                      ? startIndex + countries.length
                      : totalItems
                  )}
                </span>{' '}
                trong tổng số <span className="font-medium">{totalItems}</span>{' '}
                quốc gia
              </p>
            </div>
            <div>
              <nav
                className="relative z-0 inline-flex rounded-md shadow-sm"
                aria-label="Pagination"
              >
                <button
                  onClick={() => handlePageChange(activePage - 1)}
                  disabled={activePage === 1}
                  className={`relative inline-flex items-center px-3 py-2 rounded-l-md border text-sm font-medium ${
                    activePage === 1
                      ? 'border-gray-300 bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <span className="sr-only">Trang trước</span>
                  <svg
                    className="h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>

                {/* Page numbers */}
                {Array.from({ length: activePageCount }, (_, i) => i + 1).map(
                  (page) => {
                    // Show first page, last page, current page and adjacent pages
                    if (
                      page === 1 ||
                      page === activePageCount ||
                      (page >= activePage - 1 && page <= activePage + 1)
                    ) {
                      return (
                        <button
                          key={page}
                          onClick={() => handlePageChange(page)}
                          className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ml-0.5 ${
                            page === activePage
                              ? 'z-10 bg-blue-50 border-blue-500 text-blue-600 font-semibold'
                              : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                          }`}
                        >
                          {page}
                        </button>
                      );
                    } else if (
                      page === activePage - 2 ||
                      page === activePage + 2
                    ) {
                      return (
                        <span
                          key={page}
                          className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-500 ml-0.5"
                        >
                          ...
                        </span>
                      );
                    }
                    return null;
                  }
                )}

                <button
                  onClick={() => handlePageChange(activePage + 1)}
                  disabled={activePage === activePageCount}
                  className={`relative inline-flex items-center px-3 py-2 rounded-r-md border text-sm font-medium ml-0.5 ${
                    activePage === activePageCount
                      ? 'border-gray-300 bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <span className="sr-only">Trang sau</span>
                  <svg
                    className="h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </nav>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CountriesTable;
