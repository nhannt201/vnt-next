'use client';

import { useState } from 'react';
import Image from 'next/image';
import Button from '@/components/atoms/Button';
import type { AirlineTableData } from '@/types/airlineTemplate';
import { getContinentLabel } from '@/utils/countryHelpers';

interface AirlinesTableProps {
  airlines: AirlineTableData[];
  totalPages?: number;
  currentPage?: number;
  totalCount?: number;
  isLoading?: boolean;
  onEdit: (airline: AirlineTableData) => void;
  onDelete: (airline: AirlineTableData) => void;
  onPageChange?: (page: number) => void;
  useExternalPagination?: boolean;
}

const statusColors = {
  active: 'bg-green-100 text-green-800',
  inactive: 'bg-red-100 text-red-800',
  pending: 'bg-yellow-100 text-yellow-800',
};

const statusLabels = {
  active: 'Hoạt động',
  inactive: 'Tạm ngưng',
  pending: 'Chờ duyệt',
};

export default function AirlinesTable({
  airlines,
  totalPages,
  currentPage,
  totalCount,
  isLoading = false,
  onEdit,
  onDelete,
  onPageChange,
  useExternalPagination = true,
}: AirlinesTableProps) {
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const [sortField, setSortField] = useState<keyof AirlineTableData>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [internalCurrentPage, setInternalCurrentPage] = useState(1);

  const itemsPerPage = 20;

  const externalCurrentPage = currentPage;
  const externalTotalPages = totalPages;

  const activePage = useExternalPagination
    ? externalCurrentPage || 1
    : internalCurrentPage;
  const activePageCount = useExternalPagination
    ? externalTotalPages || 1
    : Math.ceil(airlines.length / itemsPerPage);
  const handleImageError = (airlineId: string) => {
    setImageErrors((prev) => ({
      ...prev,
      [airlineId]: true,
    }));
  };
  const handleSort = (field: keyof AirlineTableData) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
    if (useExternalPagination && onPageChange) {
      onPageChange(1);
    } else {
      setInternalCurrentPage(1);
    }
  };

  const handlePageChange = (page: number) => {
    if (useExternalPagination && onPageChange) {
      onPageChange(page);
    } else {
      setInternalCurrentPage(page);
    }
  }; // Sort airlines
  const sortedAirlines = useExternalPagination
    ? airlines
    : [...airlines].sort((a, b) => {
        const aValue = a[sortField];
        const bValue = b[sortField];

        if (aValue === undefined && bValue === undefined) return 0;
        if (aValue === undefined) return 1;
        if (bValue === undefined) return -1;

        // Handle date fields
        if (sortField === 'updatedAt') {
          const aDate = new Date(aValue as string);
          const bDate = new Date(bValue as string);
          return sortDirection === 'asc'
            ? aDate.getTime() - bDate.getTime()
            : bDate.getTime() - aDate.getTime();
        }

        if (typeof aValue === 'string' && typeof bValue === 'string') {
          const comparison = aValue.localeCompare(bValue, 'vi', {
            numeric: true,
            sensitivity: 'base',
          });
          return sortDirection === 'asc' ? comparison : -comparison;
        }

        if (typeof aValue === 'number' && typeof bValue === 'number') {
          return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
        }

        return 0;
      });
  // Paginate airlines (for internal pagination only)
  const startIndex = useExternalPagination
    ? 0
    : (internalCurrentPage - 1) * itemsPerPage;
  const endIndex = useExternalPagination
    ? airlines.length
    : startIndex + itemsPerPage;
  const currentAirlines = useExternalPagination
    ? airlines
    : sortedAirlines.slice(startIndex, endIndex);

  const paginatedAirlines = useExternalPagination
    ? sortedAirlines
    : currentAirlines;
  const getSortIcon = (field: keyof AirlineTableData) => {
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

  if (paginatedAirlines.length === 0 && !isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-8 text-center text-gray-500">
          <p>Không tìm thấy hãng bay nào</p>
        </div>
      </div>
    );
  }

  const totalItems = useExternalPagination
    ? totalCount || airlines.length
    : sortedAirlines.length;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          {' '}
          <thead className="bg-gray-50">
            <tr>
              {' '}
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('name')}
              >
                <div className="flex items-center">
                  Logo & Tên hãng bay
                  <span className="ml-1">{getSortIcon('name')}</span>
                </div>
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('shortName')}
              >
                <div className="flex items-center">
                  Mã hãng
                  <span className="ml-1">{getSortIcon('shortName')}</span>
                </div>
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('continent')}
              >
                <div className="flex items-center">
                  Châu lục & Quốc gia
                  <span className="ml-1">{getSortIcon('continent')}</span>
                </div>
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
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('updatedAt')}
              >
                <div className="flex items-center">
                  Cập nhật
                  <span className="ml-1">{getSortIcon('updatedAt')}</span>
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paginatedAirlines.map((airline) => (
              <tr key={airline.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-12 w-12">
                      {airline.logo && !imageErrors[airline.id] ? (
                        <Image
                          src={airline.logo}
                          alt={`${airline.name} logo`}
                          width={48}
                          height={48}
                          className="h-12 w-12 object-contain rounded-lg border border-gray-200"
                          onError={() => handleImageError(airline.id)}
                        />
                      ) : (
                        <div className="h-12 w-12 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200">
                          <span className="text-gray-400 text-xs font-medium">
                            {airline.name.charAt(0)}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        {airline.name}
                      </div>
                      {airline.description && (
                        <div className="text-sm text-gray-500 truncate max-w-xs">
                          {airline.description}
                        </div>
                      )}
                    </div>
                  </div>
                </td>{' '}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-mono font-medium text-gray-900 bg-gray-100 px-2 py-1 rounded inline-block">
                    {airline.shortName}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    {getContinentLabel(airline.continent)}
                  </div>
                  <div className="text-sm text-gray-500">
                    {airline.countryName}
                  </div>
                </td>{' '}
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      statusColors[airline.status]
                    }`}
                  >
                    {statusLabels[airline.status]}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date(airline.updatedAt).toLocaleDateString('vi-VN', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </td>{' '}
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <Button
                      onClick={() => onEdit(airline)}
                      variant="primary"
                      size="sm"
                    >
                      Sửa
                    </Button>
                    <Button
                      onClick={() => onDelete(airline)}
                      variant="danger"
                      size="sm"
                    >
                      Xóa
                    </Button>
                  </div>
                </td>
              </tr>
            ))}{' '}
          </tbody>
        </table>
      </div>{' '}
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
                Hiển thị{' '}
                <span className="font-medium">
                  {useExternalPagination
                    ? (activePage - 1) * 20 + 1
                    : (activePage - 1) * itemsPerPage + 1}
                </span>{' '}
                đến{' '}
                <span className="font-medium">
                  {Math.min(
                    useExternalPagination
                      ? activePage * 20
                      : activePage * itemsPerPage,
                    totalItems
                  )}
                </span>{' '}
                trong tổng số <span className="font-medium">{totalItems}</span>{' '}
                hãng bay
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
}
