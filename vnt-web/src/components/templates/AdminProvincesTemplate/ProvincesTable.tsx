import { useState } from 'react';
import Image from 'next/image';
import Button from '@/components/atoms/Button';
import { Province } from '@/types/provinceTemplate';
import { getProvinceStatusLabel } from '@/utils/provinceHelpers';
import { CONTINENTS } from '@/constants/continents';

const getContinentLabel = (continentValue: string) => {
  const continent = CONTINENTS.find((c) => c.value === continentValue);
  return continent ? continent.label : continentValue;
};

interface ProvincesTableProps {
  provinces: Province[];
  totalPages?: number;
  currentPage?: number;
  totalCount?: number;
  isLoading?: boolean;
  onEdit: (province: Province) => void;
  onDelete: (province: Province) => void;
  onPageChange?: (page: number) => void;
  useExternalPagination?: boolean;
  countries?: Array<{
    id: string;
    name: string;
    code: string;
    continent?: string;
  }>;
}

const ProvincesTable: React.FC<ProvincesTableProps> = ({
  provinces,
  totalPages,
  currentPage,
  totalCount,
  isLoading = false,
  onEdit,
  onDelete,
  onPageChange,
  useExternalPagination = true,
  countries = [],
}) => {
  // Helper function to get continent for a country
  const getCountryContinent = (countryName: string): string => {
    const country = countries.find((c) => c.name === countryName);
    return country?.continent || '';
  };

  const [sortField, setSortField] = useState<keyof Province>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [internalCurrentPage, setInternalCurrentPage] = useState(1);

  const itemsPerPage = 20;

  // Use external pagination props if provided, otherwise use internal pagination
  const externalCurrentPage = currentPage;
  const externalTotalPages = totalPages;

  const activePage = useExternalPagination
    ? externalCurrentPage || 1
    : internalCurrentPage;
  const activePageCount = useExternalPagination
    ? externalTotalPages || 1
    : Math.ceil(provinces.length / itemsPerPage);

  const handleSort = (field: keyof Province) => {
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
  const sortedProvinces = useExternalPagination
    ? provinces
    : [...provinces].sort((a, b) => {
        const aValue = a[sortField];
        const bValue = b[sortField];

        // Handle undefined values
        if (aValue === undefined && bValue === undefined) return 0;
        if (aValue === undefined) return 1;
        if (bValue === undefined) return -1;

        // Handle country field specially
        if (sortField === 'country') {
          const aCountryName = a.country.name;
          const bCountryName = b.country.name;
          const comparison = aCountryName.localeCompare(bCountryName, 'vi', {
            numeric: true,
            sensitivity: 'base',
          });
          return sortDirection === 'asc' ? comparison : -comparison;
        }

        // Handle string comparison
        if (typeof aValue === 'string' && typeof bValue === 'string') {
          const comparison = aValue.localeCompare(bValue, 'vi', {
            numeric: true,
            sensitivity: 'base',
          });
          return sortDirection === 'asc' ? comparison : -comparison;
        }

        // Handle other types
        if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
        return 0;
      });

  const startIndex = useExternalPagination
    ? 0
    : (internalCurrentPage - 1) * itemsPerPage;
  const endIndex = useExternalPagination
    ? provinces.length
    : startIndex + itemsPerPage;
  const currentProvinces = useExternalPagination
    ? provinces
    : sortedProvinces.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    if (useExternalPagination && onPageChange) {
      onPageChange(page);
    } else {
      setInternalCurrentPage(page);
    }
  };

  const getSortIcon = (field: keyof Province) => {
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

  if (provinces.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-8 text-center text-gray-500">
          <p>Không tìm thấy tỉnh/thành phố nào</p>
        </div>
      </div>
    );
  }

  const totalItems = useExternalPagination
    ? totalCount || provinces.length
    : sortedProvinces.length;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            {' '}
            <tr>
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('name')}
              >
                <div className="flex items-center">
                  Tên tỉnh/thành phố
                  <span className="ml-1">{getSortIcon('name')}</span>
                </div>{' '}
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('country')}
              >
                <div className="flex items-center">
                  Quốc gia
                  <span className="ml-1">{getSortIcon('country')}</span>
                </div>
              </th>{' '}
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <div className="flex items-center">Châu lục</div>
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
            {' '}
            {currentProvinces.map((province) => (
              <tr key={province.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {province.name}
                  </div>
                  {province.description && (
                    <div className="text-sm text-gray-500">
                      {province.description}
                    </div>
                  )}{' '}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    {province.country.name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {province.country.code}
                  </div>
                </td>{' '}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    {getContinentLabel(
                      getCountryContinent(province.country.name)
                    )}
                  </div>
                </td>{' '}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex space-x-1">
                    {province.images?.slice(0, 3).map((image) => (
                      <div key={image.id} className="relative">
                        <Image
                          src={image.url}
                          alt={image.alternativeText || image.name}
                          width={40}
                          height={40}
                          className="w-10 h-10 object-cover rounded border"
                        />
                      </div>
                    ))}
                    {(!province.images || province.images.length === 0) && (
                      <span className="text-sm text-gray-400">Không có</span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      province.status === 'active'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {getProvinceStatusLabel(province.status)}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <Button
                      onClick={() => onEdit(province)}
                      variant="primary"
                      size="sm"
                    >
                      Sửa
                    </Button>
                    <Button
                      onClick={() => onDelete(province)}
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
                      ? startIndex + provinces.length
                      : totalItems
                  )}
                </span>{' '}
                trong tổng số <span className="font-medium">{totalItems}</span>{' '}
                tỉnh/thành phố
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
                    // Show first page, last page, current page, and adjacent pages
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

export default ProvincesTable;
